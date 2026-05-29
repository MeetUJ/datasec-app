import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { userProfiles } from '@/lib/schema';
import { headers } from 'next/headers';

/**
 * 为当前登录用户创建或更新 admin 角色档案
 */
export async function POST() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    
    if (!session?.user) {
      return NextResponse.json({
        error: '未登录',
      }, { status: 401 });
    }
    
    // 创建或更新用户档案为 admin
    await db
      .insert(userProfiles)
      .values({
        userId: session.user.id,
        role: 'admin',
        department: '系统管理部',
      })
      .onConflictDoUpdate({
        target: userProfiles.userId,
        set: {
          role: 'admin',
        },
      });
    
    return NextResponse.json({
      success: true,
      message: '已成功设置 admin 角色',
      userId: session.user.id,
      userName: session.user.name,
      userEmail: session.user.email,
    });
  } catch (error) {
    console.error('Set admin role error:', error);
    return NextResponse.json({
      error: 'Internal Server Error',
      details: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}
