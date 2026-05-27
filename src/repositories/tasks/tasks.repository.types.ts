import { Task, User } from 'generated/prisma/client';
import { UserPublic } from '@/types/user';

type TaskGetWhereInformation = Partial<Task>;

type RequiredCreationInformationFieds = Pick<
  Task,
  'creatorId' | 'assigneeId' | 'title' | 'dueDate'
>;
type OptionalCreationInformationFields = Partial<
  Pick<Task, 'priority' | 'description'>
>;
type TaskCreationInformation = RequiredCreationInformationFieds &
  OptionalCreationInformationFields;

type TaskPatchDto = Omit<TaskCreationInformation, 'creatorId'>;
type TaskPatchInformation = {
  taskId: Task['id'];
  data: TaskPatchDto;
};
type JoinedTask = Omit<Task, 'assigneeId' | 'creatorId'> & {
  assignee: UserPublic;
  creator: UserPublic;
};
type ReturnedTask = Omit<Task, 'assigneeId' | 'creatorId'> & {
  assignee: { user: UserPublic };
  creator: { user: UserPublic };
};

interface TasksRepository {
  getWhere(data: TaskGetWhereInformation): Promise<JoinedTask[]>;
  getFirstWhere(data: TaskGetWhereInformation): Promise<JoinedTask | null>;
  getVisibleToUser(userId: User['id']): Promise<JoinedTask[]>;
  add(data: TaskCreationInformation): Promise<Task>;
  patch(data: TaskPatchInformation): Promise<boolean>;
  delete(id: Task['id']): Promise<boolean>;
}

export type {
  JoinedTask,
  ReturnedTask,
  TaskCreationInformation,
  TaskGetWhereInformation,
  TaskPatchDto,
  TaskPatchInformation,
  TasksRepository,
};
