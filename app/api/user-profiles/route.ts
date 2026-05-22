import { NextResponse } from 'next/server';
import { requireRole, upsertUserProfile } from '@/lib/permissions';
import { db } from '@/lib/db';
import { userProfiles } from '@/lib/schema';
import { eq } from 'drizzle-orm';

/**
 * 获取所有用户档案列表（仅管理员）
 */
export async function GET() {
  try {
    // 要求管理员权限
    await requireRole('admin');
    
    const profiles = await db.query.userProfiles.findMany({
      orderBy: (profiles, { desc }) => [desc(profiles.createdAt)],
    });
    
    return NextResponse.json(profiles);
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
