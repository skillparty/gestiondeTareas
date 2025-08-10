import { PrismaClient, TaskStatus } from '@prisma/client';
import { z } from 'zod';
import { Parser } from 'json2csv';
import PDFDocument from 'pdfkit';

const prisma = new PrismaClient();

const baseTaskSelect = {
  id: true,
  title: true,
  description: true,
  status: true,
  priority: true,
  dueDate: true,
  category: { select: { id: true, name: true, color: true } },
  createdAt: true,
  updatedAt: true
};

const createTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  categoryId: z.string().uuid().optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']).optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
  dueDate: z.string().datetime().optional(),
  tagIds: z.array(z.string().uuid()).optional()
});

export async function createTask (userId, data) {
  const parsed = createTaskSchema.parse(data);
  const { tagIds = [], ...rest } = parsed;
  const task = await prisma.task.create({
    data: { 
      ...rest, 
      userId, 
      dueDate: rest.dueDate ? new Date(rest.dueDate) : undefined,
      tags: tagIds.length ? { create: tagIds.map(id => ({ tag: { connect: { id } } })) } : undefined
    },
    select: baseTaskSelect
  });
  return task;
}

export async function listTasks (userId, query) {
  const { status, categoryId, from, to, search, tagId, priority, overdue } = query;
  const where = { userId };
  if (status) where.status = status;
  if (categoryId) where.categoryId = categoryId;
  if (from || to) where.dueDate = {
    gte: from ? new Date(from) : undefined,
    lte: to ? new Date(to) : undefined
  };
  if (search) where.OR = [
    { title: { contains: search, mode: 'insensitive' } },
    { description: { contains: search, mode: 'insensitive' } }
  ];
  if (tagId) where.tags = { some: { tagId } };
  if (priority) where.priority = priority;
  if (overdue === 'true') where.AND = [...(where.AND || []), { dueDate: { lt: new Date() }, status: { not: TaskStatus.completed } }];
  const tasks = await prisma.task.findMany({ where, orderBy: { createdAt: 'desc' }, select: baseTaskSelect });
  return tasks;
}

const updateTaskSchema = createTaskSchema.partial();

export async function updateTask (userId, id, data) {
  const parsed = updateTaskSchema.parse(data);
  const { tagIds, ...rest } = parsed;
  const task = await prisma.task.update({ 
    where: { id, userId }, 
    data: { 
      ...rest, 
      dueDate: rest.dueDate ? new Date(rest.dueDate) : undefined,
      ...(tagIds ? { tags: { deleteMany: {}, create: tagIds.map(tid => ({ tag: { connect: { id: tid } } })) } } : {})
    }, 
    select: baseTaskSelect 
  });
  return task;
}

export async function deleteTask (userId, id) {
  await prisma.task.delete({ where: { id, userId } });
}

export async function getStats (userId) {
  const total = await prisma.task.count({ where: { userId } });
  const byStatus = await prisma.task.groupBy({ by: ['status'], where: { userId }, _count: { status: true } });
  const overdue = await prisma.task.count({ where: { userId, dueDate: { lt: new Date() }, status: { not: TaskStatus.completed } } });
  return { total, byStatus, overdue };
}

const bulkStatusSchema = z.object({
  ids: z.array(z.string().uuid()),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled'])
});

export async function bulkStatus (userId, data) {
  const parsed = bulkStatusSchema.parse(data);
  const result = await prisma.task.updateMany({ where: { id: { in: parsed.ids }, userId }, data: { status: parsed.status } });
  return { updated: result.count };
}

export async function exportTasks (userId, format, query) {
  const tasks = await listTasks(userId, query);
  if (format === 'csv') {
    const parser = new Parser();
    return parser.parse(tasks.map(t => ({
      id: t.id,
      title: t.title,
      description: t.description || '',
      status: t.status,
      priority: t.priority,
      dueDate: t.dueDate || '',
      category: t.category?.name || ''
    })));
  } else if (format === 'pdf') {
    const doc = new PDFDocument({ margin: 36 });
    doc.fontSize(16).text('Listado de Tareas', { underline: true });
    doc.moveDown();
    tasks.forEach(t => {
      doc.fontSize(10).text(`${t.title} [${t.status}]`);
      if (t.category) doc.text(`Categoría: ${t.category.name}`, { indent: 10 });
      if (t.dueDate) doc.text(`Vence: ${new Date(t.dueDate).toLocaleDateString()}`, { indent: 10 });
      if (t.description) doc.text(t.description, { indent: 10 });
      doc.moveDown(0.5);
    });
    return doc;
  }
  throw new Error('Formato no soportado');
}
