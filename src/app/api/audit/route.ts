import { NextResponse } from "next/server";
import { z } from "zod";
import { cookies } from "next/headers";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const auditSchema = z.object({
  password: z.string().min(1, "Password is required"),
  score: z.number().min(0).max(4).default(0),
  scoreLabel: z.string().default(""),
  crackTime: z.string().default(""),
  sha1: z.string().nullable().default(null),
  sha256: z.string().nullable().default(null),
  sha512: z.string().nullable().default(null),
  breached: z.boolean().default(false),
  breachCount: z.number().int().min(0).default(0),
  nist: z.boolean().default(false),
  pci: z.boolean().default(false),
  iso: z.boolean().default(false),
});

async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("passaudit_session")?.value;
  return getSession(token);
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const audits = await prisma.passwordAudit.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({ audits });
  } catch (err) {
    console.error("Get audits error:", err);
    return NextResponse.json({ error: "Failed to load audits." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await req.json();
    const parsed = auditSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const {
      password,
      score,
      scoreLabel,
      crackTime,
      sha1,
      sha256,
      sha512,
      breached,
      breachCount,
      nist,
      pci,
      iso,
    } = parsed.data;

    const audit = await prisma.passwordAudit.create({
      data: {
        userId: user.id,
        password,
        score,
        scoreLabel,
        crackTime,
        sha1,
        sha256,
        sha512,
        breached,
        breachCount,
        nist,
        pci,
        iso,
      },
    });

    return NextResponse.json({ audit }, { status: 201 });
  } catch (err) {
    console.error("Save audit error:", err);
    return NextResponse.json({ error: "Failed to save audit." }, { status: 500 });
  }
}
