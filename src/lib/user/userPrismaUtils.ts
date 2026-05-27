import { Prisma } from 'generated/prisma/client';

class UserPrismaUtils {
  public static userPublicSelect = {
    id: true,
    firstName: true,
    lastName: true,
    middleName: true,
    login: true,
    employee: {
      select: { role: true },
    },
  } satisfies Prisma.UserSelect;

  public static taskWithUsersInclude = {
    creator: { select: UserPrismaUtils.userPublicSelect },
    assignee: { select: UserPrismaUtils.userPublicSelect },
  } satisfies Prisma.TaskInclude;
}

export default UserPrismaUtils;
