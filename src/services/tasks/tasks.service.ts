import { User } from 'generated/prisma/client';
import ServiceError from '@/lib/serviceError';
import EmployeeRepositoryPrisma from '@/repositories/employee/employee.repository';
import {
  TaskPatchDto,
  TasksRepository,
} from '@/repositories/tasks/tasks.repository.types';
import { CreateTaskDto } from './tasks.service.types';

class TasksService {
  public constructor(
    private tasksRepository: TasksRepository,
    private employeeRepository: EmployeeRepositoryPrisma
  ) {}

  public async getVisibleTasks(userId: User['id']) {
    return this.tasksRepository.getVisibleToUser(userId);
  }

  public async createTask(dto: CreateTaskDto, creatorId: string) {
    if (dto.assigneeId !== creatorId) {
      const isSubordinate = await this.employeeRepository.isSubordinate(
        creatorId,
        dto.assigneeId
      );

      if (!isSubordinate) {
        throw new ServiceError(
          'Нельзя назначить задачу пользователю, который не является вашим подчинённым'
        );
      }
    }
    return this.tasksRepository.add({
      ...dto,
      dueDate: new Date(dto.dueDate),
      creatorId: creatorId,
    });
  }

  async updateTask(
    taskId: number,
    dto: TaskPatchDto,
    userId: string
  ): Promise<boolean> {
    const task = await this.tasksRepository.getFirstWhere({ id: taskId });

    if (!task) throw new ServiceError('Задача не найдена');

    const isCreator = task.creator.id === userId;

    if (!isCreator) {
      // Не создатель — проверяем, была ли задача создана руководителем
      const createdByManager = await this.employeeRepository.isSubordinate(
        task.creator.id,
        userId
      );
      if (createdByManager) {
        // Разрешаем менять только статус
        const forbiddenKeys = Object.keys(dto).filter((k) => k !== 'status');
        if (forbiddenKeys.length > 0) {
          throw new ServiceError(
            'Вы можете изменить только статус задачи, созданной вашим руководителем'
          );
        }
      }

      // Ответственный не может менять assigneeId
      if (dto.assigneeId) {
        throw new ServiceError(
          'Только создатель задачи может менять ответственного'
        );
      }
    }

    // Если создатель меняет ответственного — проверяем, что тот является подчинённым
    if (dto.assigneeId && dto.assigneeId !== userId) {
      const ok = await this.employeeRepository.isSubordinate(
        userId,
        dto.assigneeId
      );
      if (!ok) {
        throw new ServiceError(
          'Нельзя назначить задачу пользователю, который не является вашим подчинённым'
        );
      }
    }

    return this.tasksRepository.patch({ taskId, data: dto });
  }
}

export default TasksService;
