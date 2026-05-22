import { auth } from './auth';
import { db } from './db';
import { userProfiles } from './schema';
import { eq } from 'drizzle-orm';
import { headers } from 'next/headers';

/**
 * 用户角色类型
 */
export type UserRole = 'admin' | 'security_admin' | 'user';

/**
 * 扩展用户信息（包含角色）
 */
export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string | null;
  image?: string | null;
}

/**
 * 获取当前认证用户及其角色信息
 * @returns 用户信息或 null（未登录）
 */
export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    
    if (!session?.user) {
      return null;
    }
    
    // 从 user_profiles 表获取角色信息
    const profile = await db.query.userProfiles.findFirst({
      where: eq(userProfiles.userId, session.user.id),
    });
    
    return {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      role: (profile?.role as UserRole) || 'user',
      department: profile?.department,
      image: session.user.image,
    };
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
}

/**
 * 要求用户必须登录，否则抛出错误
 * @returns 当前用户信息
 */
export async function requireAuth(): Promise<AuthenticatedUser> {
  const user = await getCurrentUser();
  
  if (!user) {
    throw new Error('Unauthorized: User not authenticated');
  }
  
  return user;
}

/**
 * 检查用户是否具有指定角色或更高权限
 * @param userRole 用户角色
 * @param requiredRole 所需最低角色
 * @returns 是否有权限
 */
export function hasRole(userRole: UserRole, requiredRole: UserRole): boolean {
  const roleHierarchy: Record<UserRole, number> = {
    admin: 3,
    security_admin: 2,
    user: 1,
  };
  
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

/**
 * 要求用户具有指定角色或更高权限
 * @param requiredRole 所需最低角色
 * @returns 当前用户信息
 */
export async function requireRole(requiredRole: UserRole): Promise<AuthenticatedUser> {
  const user = await requireAuth();
  
  if (!hasRole(user.role, requiredRole)) {
    throw new Error(`Forbidden: Requires ${requiredRole} role or higher`);
  }
  
  return user;
}

/**
 * 检查用户是否为管理员
 * @param userRole 用户角色
 * @returns 是否为管理员
 */
export function isAdmin(userRole: UserRole): boolean {
  return userRole === 'admin';
}

/**
 * 检查用户是否为安全管理员或更高权限
 * @param userRole 用户角色
 * @returns 是否为安全管理员或以上
 */
export function isSecurityAdminOrHigher(userRole: UserRole): boolean {
  return hasRole(userRole, 'security_admin');
}

/**
 * 创建或更新用户档案
 * @param userId 用户 ID
 * @param data 用户档案数据
 */
export async function upsertUserProfile(
  userId: string,
  data: {
    role?: UserRole;
    department?: string;
    avatar?: string;
    phone?: string;
  }
): Promise<void> {
  await db
    .insert(userProfiles)
    .values({
      userId,
      ...data,
    })
    .onConflictDoUpdate({
      target: userProfiles.userId,
      set: data,
    });
}
