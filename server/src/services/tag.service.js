import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const tagSchema = z.object({
  name: z.string().min(1),
  color: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/)
});

export async function createTag (userId, data) {
  const parsed = tagSchema.parse(data);
  return prisma.tag.create({ data: { ...parsed, userId } });
}

export async function listTags (userId) {
  return prisma.tag.findMany({ where: { userId }, orderBy: { name: 'asc' } });
}

export async function updateTag (userId, id, data) {
  const parsed = tagSchema.partial().parse(data);
  return prisma.tag.update({ where: { id, userId }, data: parsed });
}

export async function deleteTag (userId, id) {
  return prisma.tag.delete({ where: { id, userId } });
}
