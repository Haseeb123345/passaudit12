import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

const JWT_SECRET = process.env.JWT_SECRET || "passaudit-dev-secret-change-me";
const JWT_EXPIRES_IN = "7d";
const COOKIE_NAME = "passaudit_session";

export interface JWTPayload {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}

export function getSessionCookieHeader(token: string, expiresAt: Date): string {
  return `${COOKIE_NAME}=${token}; HttpOnly; Path=/; Expires=${expiresAt.toUTCString()}; SameSite=Lax${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
}

export function getClearSessionCookieHeader(): string {
  return `${COOKIE_NAME}=; HttpOnly; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
}

export async function getSession(token: string | null | undefined): Promise<SessionUser | null> {
  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) {
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: session.user.role,
  };
}

export async function createSession(userId: string): Promise<{ user: SessionUser; token: string; cookieHeader: string }> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("User not found");

  const token = generateToken({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await prisma.session.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  });

  const cookieHeader = getSessionCookieHeader(token, expiresAt);

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token,
    cookieHeader,
  };
}

export async function destroySession(token: string): Promise<string> {
  await prisma.session.deleteMany({ where: { token } });
  return getClearSessionCookieHeader();
}

export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 10);
}

export function comparePassword(plain: string, hashed: string): boolean {
  return bcrypt.compareSync(plain, hashed);
}
