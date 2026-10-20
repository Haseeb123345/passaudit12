import { NextResponse } from "next/server";
import { z } from "zod";
import { cookies } from "next/headers";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const generatorSchema = z.object({
  password: z.string().min(1, "Password is required"),
  length: z.number().int().min(8).max(64).default(16),
  includeUpper: z.boolean().default(true),
  includeNumbers: z.boolean().default(true),
  includeSymbols: z.boolean().default(true),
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
    const parsed = generatorSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { password, length, includeUpper, includeNumbers, includeSymbols } = parsed.data;

    const gen = await prisma.generatedPassword.create({
      data: {
        userId: user.id,
        password,
        length,
        includeUpper,
        includeNumbers,
        includeSymbols,
      },
    });

    return NextResponse.json({ generated: gen }, { status: 201 });
  } catch (err) {
    console.error("Save generator error:", err);
    return NextResponse.json({ error: "Failed to save generated password." }, { status: 500 });
  }
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const generated = await prisma.generatedPassword.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({ generated });
  } catch (err) {
    console.error("Get generators error:", err);
    return NextResponse.json({ error: "Failed to load generated passwords." }, { status: 500 });
  }
}
