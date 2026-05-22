import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from './db';
import * as schema from './schema';

/**
 * Better Auth 配置
 * 使用 Drizzle ORM 适配器连接 PostgreSQL
 */
export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: schema.users,
      session: schema.sessions,
      account: schema.accounts,
      verification: schema.verifications,
    },
  }),
  
  // 邮箱密码登录
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // 生产环境建议设为 true
  },
  
  // 会话配置
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 天
    updateAge: 60 * 60 * 24, // 每天更新
  },
  
  // 用户配置
  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: false,
        defaultValue: 'user',
        returned: true,
      },
    },
  },
  
  // 安全配置
  trustedOrigins: [
    process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ],
});

/**
 * 导出类型
 */
export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.User;
