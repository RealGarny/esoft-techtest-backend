import { User } from 'generated/prisma/client';
import { prisma } from '@/lib/prisma';
import { EmployeeRepository } from './employee.repository.types';

class EmployeeRepositoryPrisma implements EmployeeRepository {
  public async isSubordinate(userId: User['id'], otherId: User['id']) {
    const isSubordinate = await prisma.employee.findFirst({
      where: {
        managerId: userId,
        userId: otherId,
      },
    });
    return !!isSubordinate;
  }
  public async get(userId: User['id']) {
    const employee = await prisma.employee.findMany({
      where: { userId },
    });
    return employee;
  }
}

export default EmployeeRepositoryPrisma;
