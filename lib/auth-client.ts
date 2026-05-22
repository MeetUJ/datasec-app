import { createAuthClient } from 'better-auth/react';

/**
 * Better Auth 客户端实例
 * 用于客户端组件中调用认证 API
 */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
});

// 导出常用的钩子函数
export const { useSession, signIn, signOut, signUp } = authClient;
