import { NextResponse } from 'next/server';
import { requireRole, upsertUserProfile } from '@/lib/permissions';
import { db } from '@/lib/db';
import { userProfiles } from '@/lib/schema';
import { eq } from 'drizzle-orm';

interface RouteParams {
  params: Promise<{
    userId: string;
  }>;
}

/**
 * 获取单个用户档案（安全管理员及以上）
 */
export async function GET(request: Request, { params }: RouteParams) {
  try {
    // 要求安全管理员权限
    await requireRole('security_admin');
    
    const { userId } = await params;
    
    const profile = await db.query.userProfiles.findFirst({
      where: eq(userProfiles.userId, userId),
    });
    
    if (!profile) {
      return new NextResponse('Profile not found', { status: 404 });
    }
    
    return NextResponse.json(profile);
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
 * 更新用户档案（仅管理员）
 */
export async function PUT(request: Request, { params }: RouteParams) {
  try {
    // 要求管理员权限
    await requireRole('admin');
    
    const { userId } = await params;
    const data = await request.json();
    
    const { role, department, avatar, phone } = data;
    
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
    
    return NextResponse.json(profile);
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
 * 删除用户档案（仅管理员）
 */
export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    // 要求管理员权限
    await requireRole('admin');
    
    const { userId } = await params;
    
    await db.delete(userProfiles).where(eq(userProfiles.userId, userId));
    
    return new NextResponse(null, { status: 204 });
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
