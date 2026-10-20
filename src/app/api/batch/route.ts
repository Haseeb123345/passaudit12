import { NextResponse } from "next/server";
import { z } from "zod";
import { cookies } from "next/headers";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const batchSchema = z.object({
  fileName: z.string().min(1, "File name is required"),
  total: z.number().int().min(0).default(0),
  results: z.array(
    z.object({
      pwd: z.string(),
      score: z.number(),
      scoreLabel: z.string(),
      crackTime: z.string(),
    })
  ).default([]),
});

async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("passaudit_session")?.value;
  return getSession(token);
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await req.json();
    const parsed = batchSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { fileName, total, results } = parsed.data;

    const batch = await prisma.batchAudit.create({
      data: {
        userId: user.id,
        fileName,
        total,
        results: JSON.stringify(results),
      },
    });

    return NextResponse.json({ batch }, { status: 201 });
  } catch (err) {
    console.error("Save batch error:", err);
    return NextResponse.json({ error: "Failed to save batch audit." }, { status: 500 });
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const batches = await prisma.batchAudit.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    const batchesParsed = batches.map((b) => ({
      ...b,
      results: b.results ? JSON.parse(b.results) : [],
    }));

    return NextResponse.json({ batches: batchesParsed });
  } catch (err) {
    console.error("Get batches error:", err);
    return NextResponse.json({ error: "Failed to load batches." }, { status: 500 });
  }
}
