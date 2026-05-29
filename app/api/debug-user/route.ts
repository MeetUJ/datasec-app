import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { userProfiles } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { headers } from 'next/headers';

/**
 * 调试接口：检查当前用户信息和角色
 */
export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    
    if (!session?.user) {
      return NextResponse.json({
        error: '未登录',
        session: null,
      }, { status: 401 });
    }
    
    // 查询用户档案
    const profile = await db.query.userProfiles.findFirst({
      where: eq(userProfiles.userId, session.user.id),
    });
    
    return NextResponse.json({
      session: {
        userId: session.user.id,
        name: session.user.name,
        email: session.user.email,
      },
      profile: profile || null,
      role: profile?.role || 'user (default)',
      message: profile ? '用户档案存在' : '用户档案不存在，需要创建',
    });
  } catch (error) {
    console.error('Debug error:', error);
    return NextResponse.json({
      error: 'Internal Server Error',
      details: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}
