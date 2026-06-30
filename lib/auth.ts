import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { username } from 'better-auth/plugins';
import { db } from './db';
import * as schema from './schema';

const appUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.BETTER_AUTH_URL;
const devTrustedOrigins =
  process.env.NODE_ENV === 'production'
    ? []
    : [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3002',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:3001',
        'http://127.0.0.1:3002',
      ];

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
    minPasswordLength: 6,
  },
  
  // 会话配置
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 天
    updateAge: 60 * 60 * 24, // 每天更新
  },
  
  // 安全配置
  trustedOrigins: Array.from(
    new Set([appUrl, ...devTrustedOrigins].filter(Boolean) as string[])
  ),

  // 启用 username 插件
  plugins: [
    username({
      // username 只能包含数字和英文字符
      validator: (username: string) => {
        return /^[a-zA-Z0-9]+$/.test(username);
      },
    }),
  ],
});

/**
 * 导出类型
 */
export type Session = typeof auth.$Infer.Session;
export type User = Session['user'];
