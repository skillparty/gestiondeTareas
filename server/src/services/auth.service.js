import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const prisma = new PrismaClient();

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1)
});

export async function register (data) {
  const parsed = registerSchema.parse(data);
  const existing = await prisma.user.findUnique({ where: { email: parsed.email } });
  if (existing) throw new Error('Email already registered');
  const passwordHash = await bcrypt.hash(parsed.password, 10);
  const user = await prisma.user.create({ data: { email: parsed.email, passwordHash, name: parsed.name } });
  return { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt };
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

export async function login (data) {
  const parsed = loginSchema.parse(data);
  const user = await prisma.user.findUnique({ where: { email: parsed.email } });
  if (!user) throw new Error('Invalid credentials');
  const match = await bcrypt.compare(parsed.password, user.passwordHash);
  if (!match) throw new Error('Invalid credentials');
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });
  return { token, user: { id: user.id, email: user.email, name: user.name } };
}

export async function me (userId) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, email: true, name: true, createdAt: true, avatarUrl: true } });
  return user;
}
