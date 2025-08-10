import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const categorySchema = z.object({
  name: z.string().min(1),
  color: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
  icon: z.string().optional()
});

export async function createCategory (userId, data) {
  const parsed = categorySchema.parse(data);
  return prisma.category.create({ data: { ...parsed, userId } });
}

export async function listCategories (userId) {
  return prisma.category.findMany({ where: { userId }, orderBy: { name: 'asc' } });
}

export async function updateCategory (userId, id, data) {
  const parsed = categorySchema.partial().parse(data);
  return prisma.category.update({ where: { id, userId }, data: parsed });
}

export async function deleteCategory (userId, id) {
  return prisma.category.delete({ where: { id, userId } });
}
