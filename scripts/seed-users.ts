/**
 * 创建测试账号并设置角色
 * 运行: npm run seed:users
 */
import dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(process.cwd(), '.env.local') });

import type { UserRole } from '../lib/permissions';

const ACCOUNTS: Array<{
  email: string;
  password: string;
  name: string;
  role: UserRole;
  department: string;
}> = [
  {
    email: 'admin@datasec.local',
    password: '123456',
    name: '系统管理员',
    role: 'admin',
    department: '管理部',
  },
  {
    email: 'security@datasec.local',
    password: '123456',
    name: '安全管理员',
    role: 'security_admin',
    department: '安全部',
  },
  {
    email: 'user1@datasec.local',
    password: '123456',
    name: '普通用户',
    role: 'user',
    department: '业务部',
  },
];

async function main() {
  const { eq } = await import('drizzle-orm');
  const { auth } = await import('../lib/auth');
  const { db } = await import('../lib/db');
  const { users } = await import('../lib/schema');
  const { upsertUserProfile } = await import('../lib/permissions');

  console.log('开始创建测试账号...\n');

  for (const account of ACCOUNTS) {
    console.log(`[${account.name}] ${account.email}`);

    const existing = await db.query.users.findFirst({
      where: eq(users.email, account.email),
    });

    let userId: string;

    if (existing) {
      userId = existing.id;
      console.log(`  用户已存在: ${account.email} (${userId})`);
    } else {
      const result = await auth.api.signUpEmail({
        body: {
          email: account.email,
          password: account.password,
          name: account.name,
        },
      });

      if (!result?.user?.id) {
        throw new Error(`注册失败: ${account.email}`);
      }

      userId = result.user.id;
      console.log(`  已注册: ${account.email} (${userId})`);
    }

    await upsertUserProfile(userId, {
      role: account.role,
      department: account.department,
    });

    console.log(`  角色已设置: ${account.role}\n`);
  }

  console.log('完成。登录说明（密码均为 123456）：');
  for (const a of ACCOUNTS) {
    console.log(`  - ${a.name}: ${a.email}`);
  }
}

main().catch((err) => {
  console.error('种子脚本失败:', err);
  process.exit(1);
});
