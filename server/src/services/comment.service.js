import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const commentSchema = z.object({
  taskId: z.string().uuid(),
  content: z.string().min(1)
});

export async function addComment (userId, data) {
  const parsed = commentSchema.parse(data);
  return prisma.taskComment.create({ data: { content: parsed.content, taskId: parsed.taskId, userId } });
}

export async function listComments (userId, taskId) {
  // Ensure task belongs to user
  const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
  if (!task) throw new Error('Task not found');
  return prisma.taskComment.findMany({ where: { taskId }, orderBy: { createdAt: 'asc' } });
}

export async function deleteComment (userId, id) {
  // Ensure ownership via join
  const comment = await prisma.taskComment.findFirst({ where: { id, userId } });
  if (!comment) throw new Error('Comment not found');
  return prisma.taskComment.delete({ where: { id } });
}
