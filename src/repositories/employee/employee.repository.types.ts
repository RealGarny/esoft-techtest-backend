import { Employee, User } from 'generated/prisma/client';

interface EmployeeRepository {
  isSubordinate(userId: User['id'], otherId: User['id']): Promise<boolean>;
  get(userId: User['id']): Promise<Employee[]>;
}

export type { EmployeeRepository };
