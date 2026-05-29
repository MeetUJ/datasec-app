import { NextResponse } from 'next/server';
import { requireRole, upsertUserProfile } from '@/lib/permissions';
import { db } from '@/lib/db';
import { userProfiles, users } from '@/lib/schema';
import { eq } from 'drizzle-orm';

/**
 * 获取所有用户档案列表（仅管理员）
 */
export async function GET() {
  try {
    // 要求管理员权限
    await requireRole('admin');
    
    // 查询所有用户档案
    const profiles = await db.query.userProfiles.findMany({
      orderBy: (profiles, { desc }) => [desc(profiles.createdAt)],
    });
    
    // 关联查询用户基本信息
    const result = await Promise.all(
      profiles.map(async (profile) => {
        const user = await db.query.users.findFirst({
          where: eq(users.id, profile.userId),
        });
        
        return {
          ...profile,
          userName: user?.name || null,
          userEmail: user?.email || null,
          username: user?.username || null, // 添加 username
          userImage: user?.image || null,
        };
      })
    );
    
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('Unauthorized')) {
        return new NextResponse('Unauthorized', { status: 401 });
      }
      if (error.message.includes('Forbidden')) {
        return new NextResponse('Forbidden', { status: 403 });
      }
    }
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

/**
 * 创建或更新用户档案（仅管理员）
 */
export async function POST(request: Request) {
  try {
    // 要求管理员权限
    await requireRole('admin');
    
    const data = await request.json();
    const { userId, role, department, avatar, phone } = data;
    
    if (!userId) {
      return new NextResponse('User ID is required', { status: 400 });
    }
    
    await upsertUserProfile(userId, {
      role,
      department,
      avatar,
      phone,
    });
    
    // 返回更新后的档案
    const profile = await db.query.userProfiles.findFirst({
      where: eq(userProfiles.userId, userId),
    });
    
    return NextResponse.json(profile, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('Unauthorized')) {
        return new NextResponse('Unauthorized', { status: 401 });
      }
      if (error.message.includes('Forbidden')) {
        return new NextResponse('Forbidden', { status: 403 });
      }
    }
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
