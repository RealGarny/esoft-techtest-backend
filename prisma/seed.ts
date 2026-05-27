import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcryptjs';
import { PrismaClient } from 'generated/prisma/client';
import {
  EmployeeRole,
  Priority,
  TaskStatus,
  UserStatus,
} from 'generated/prisma/enums';
import { Pool } from 'pg';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding...');

  const passwordHash = await hash('password123', 10);

  // ─── Пользователи ────────────────────────────────────────────────────────────

  const alice = await prisma.user.create({
    data: {
      firstName: 'Алиса',
      lastName: 'Петрова',
      middleName: 'Ивановна',
      login: 'alice',
      passwordHash,
      status: UserStatus.ACTIVE,
    },
  });

  const bob = await prisma.user.create({
    data: {
      firstName: 'Борис',
      lastName: 'Смирнов',
      middleName: 'Олегович',
      login: 'bob',
      passwordHash,
      status: UserStatus.ACTIVE,
    },
  });

  const carol = await prisma.user.create({
    data: {
      firstName: 'Карина',
      lastName: 'Козлова',
      login: 'carol',
      passwordHash,
      status: UserStatus.ACTIVE,
    },
  });

  const dan = await prisma.user.create({
    data: {
      firstName: 'Даниил',
      lastName: 'Новиков',
      middleName: 'Сергеевич',
      login: 'dan',
      passwordHash,
      status: UserStatus.ACTIVE,
    },
  });

  const eva = await prisma.user.create({
    data: {
      firstName: 'Евгения',
      lastName: 'Морозова',
      login: 'eva',
      passwordHash,
      status: UserStatus.ACTIVE,
    },
  });

  const frank = await prisma.user.create({
    data: {
      firstName: 'Фёдор',
      lastName: 'Волков',
      login: 'frank',
      passwordHash,
      status: UserStatus.DELETED,
    },
  });

  // ─── Сотрудники (иерархия) ───────────────────────────────────────────────────

  // Сначала менеджеры — без managerId
  await prisma.employee.create({
    data: {
      userId: alice.id,
      role: EmployeeRole.MANAGER,
    },
  });

  await prisma.employee.create({
    data: {
      userId: bob.id,
      role: EmployeeRole.MANAGER,
    },
  });

  // Подчинённые Алисы
  await prisma.employee.create({
    data: {
      userId: carol.id,
      role: EmployeeRole.EMPLOYEE,
      managerId: alice.id,
    },
  });

  await prisma.employee.create({
    data: {
      userId: dan.id,
      role: EmployeeRole.EMPLOYEE,
      managerId: alice.id,
    },
  });

  // Подчинённые Боба
  await prisma.employee.create({
    data: {
      userId: eva.id,
      role: EmployeeRole.EMPLOYEE,
      managerId: bob.id,
    },
  });

  await prisma.employee.create({
    data: {
      userId: frank.id,
      role: EmployeeRole.EMPLOYEE,
      managerId: bob.id,
    },
  });

  // ─── Задачи ──────────────────────────────────────────────────────────────────

  const now = new Date();
  const yesterday = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000);
  const tomorrow = new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000);
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  await prisma.task.createMany({
    data: [
      // Просроченные (не завершены) — красные
      {
        title: 'Подготовить квартальный отчёт',
        description: 'Собрать данные по всем отделам за Q1',
        dueDate: yesterday,
        priority: Priority.HIGH,
        status: TaskStatus.IN_PROGRESS,
        creatorId: alice.id,
        assigneeId: carol.id,
      },
      {
        title: 'Обновить документацию API',
        description: null,
        dueDate: yesterday,
        priority: Priority.MEDIUM,
        status: TaskStatus.TODO,
        creatorId: alice.id,
        assigneeId: dan.id,
      },

      // На сегодня
      {
        title: 'Провести код-ревью PR #42',
        description: 'Ревью фичи авторизации',
        dueDate: now,
        priority: Priority.HIGH,
        status: TaskStatus.TODO,
        creatorId: alice.id,
        assigneeId: carol.id,
      },
      {
        title: 'Созвон с командой',
        description: 'Ежедневный стендап 10:00',
        dueDate: now,
        priority: Priority.LOW,
        status: TaskStatus.DONE,
        creatorId: bob.id,
        assigneeId: eva.id,
      },

      // На неделю
      {
        title: 'Написать тесты для модуля задач',
        description: 'Unit и integration тесты',
        dueDate: tomorrow,
        priority: Priority.MEDIUM,
        status: TaskStatus.TODO,
        creatorId: alice.id,
        assigneeId: dan.id,
      },
      {
        title: 'Настроить CI/CD пайплайн',
        description: 'GitHub Actions для деплоя на Vercel',
        dueDate: nextWeek,
        priority: Priority.HIGH,
        status: TaskStatus.IN_PROGRESS,
        creatorId: bob.id,
        assigneeId: eva.id,
      },
      {
        title: 'Провести онбординг нового сотрудника',
        description: null,
        dueDate: nextWeek,
        priority: Priority.MEDIUM,
        status: TaskStatus.TODO,
        creatorId: bob.id,
        assigneeId: frank.id,
      },

      // На будущее (> недели)
      {
        title: 'Мигрировать БД на новый сервер',
        description: 'Перенос с текущего хостинга на выделенный сервер',
        dueDate: nextMonth,
        priority: Priority.HIGH,
        status: TaskStatus.TODO,
        creatorId: alice.id,
        assigneeId: carol.id,
      },
      {
        title: 'Разработать модуль аналитики',
        description: 'Дашборд с метриками по задачам',
        dueDate: nextMonth,
        priority: Priority.LOW,
        status: TaskStatus.TODO,
        creatorId: bob.id,
        assigneeId: eva.id,
      },

      // Завершённые — зелёные
      {
        title: 'Настроить Prisma ORM',
        description: 'Схема, миграции, seed',
        dueDate: yesterday,
        priority: Priority.HIGH,
        status: TaskStatus.DONE,
        creatorId: alice.id,
        assigneeId: dan.id,
      },
      {
        title: 'Вёрстка страницы авторизации',
        description: null,
        dueDate: yesterday,
        priority: Priority.MEDIUM,
        status: TaskStatus.DONE,
        creatorId: bob.id,
        assigneeId: frank.id,
      },

      // Отменённые
      {
        title: 'Интеграция со Slack',
        description: 'Уведомления о новых задачах',
        dueDate: nextMonth,
        priority: Priority.LOW,
        status: TaskStatus.CANCELLED,
        creatorId: alice.id,
        assigneeId: carol.id,
      },
    ],
  });

  console.log('✅ Done');
  console.log('');
  console.log('Логины (пароль у всех: password123):');
  console.log('  alice  — менеджер (подчинённые: carol, dan)');
  console.log('  bob    — менеджер (подчинённые: eva, frank)');
  console.log('  carol  — сотрудник');
  console.log('  dan    — сотрудник');
  console.log('  eva    — сотрудник');
  console.log('  frank  — сотрудник (статус DELETED)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
