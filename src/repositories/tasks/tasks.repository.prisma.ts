import { Task } from 'generated/prisma/client';
import { prisma } from '@/lib/prisma';
import UserPrismaUtils from '@/lib/user/userPrismaUtils';
import {
  JoinedTask,
  TaskCreationInformation,
  TaskGetWhereInformation,
  TaskPatchInformation,
  TasksRepository,
} from './tasks.repository.types';

class TasksRepositoryPrisma implements TasksRepository {
  public async getVisibleToUser(userId: string): Promise<JoinedTask[]> {
    const res = await prisma.task.findMany({
      where: {
        OR: [
          { creatorId: userId },
          { assigneeId: userId },
          { assignee: { employee: { managerId: userId } } },
        ],
      },
      include: UserPrismaUtils.taskWithUsersInclude,
      omit: { creatorId: true, assigneeId: true },
      orderBy: { updatedAt: 'desc' },
    });
    return res;
  }

  public async getWhere(data: TaskGetWhereInformation): Promise<JoinedTask[]> {
    const res = await prisma.task.findMany({
      where: data,
      include: UserPrismaUtils.taskWithUsersInclude,
      omit: {
        creatorId: true,
        assigneeId: true,
      },
    });
    return res;
  }

  public async getFirstWhere(
    data: TaskGetWhereInformation
  ): Promise<JoinedTask | null> {
    const res = await prisma.task.findFirst({
      where: data,
      include: UserPrismaUtils.taskWithUsersInclude,
      omit: {
        creatorId: true,
        assigneeId: true,
      },
    });
    if (!res) return null;
    return res;
  }

  public async add(data: TaskCreationInformation) {
    return prisma.task.create({ data });
  }

  public async patch({ taskId, data }: TaskPatchInformation) {
    const result = await prisma.task.update({
      where: { id: taskId },
      data,
    });
    return result ? true : false;
  }

  public async delete(id: Task['id']) {
    const result = await prisma.task.delete({
      where: { id },
    });
    return result ? true : false;
  }
}

export default TasksRepositoryPrisma;
