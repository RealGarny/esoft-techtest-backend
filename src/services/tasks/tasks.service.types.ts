import { TaskCreationInformation } from '@/repositories/tasks/tasks.repository.types';

type CreateTaskDto = Omit<TaskCreationInformation, 'creatorId' | 'dueDate'> & {
  dueDate: string;
};

export type { CreateTaskDto };
