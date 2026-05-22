import { NextResponse } from 'next/server';
import { requireAuth, hasRole } from '@/lib/permissions';
import { db } from '@/lib/db';
import { securityEvents } from '@/lib/schema';
import { eq } from 'drizzle-orm';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

/**
 * 获取单个安全事件详情
 */
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const user = await requireAuth();
    
    // 权限检查：仅安全管理员及以上可查看事件
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const { id } = await params;
    
    const event = await db.query.securityEvents.findFirst({
      where: eq(securityEvents.id, parseInt(id)),
    });
    
    if (!event) {
      return new NextResponse('Event not found', { status: 404 });
    }
    
    return NextResponse.json(event);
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
 * 更新事件状态和处置说明
 */
export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const user = await requireAuth();
    
    // 权限检查：仅安全管理员及以上可更新事件
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const { id } = await params;
    const data = await request.json();
    const { status, resolutionNote } = data;
    
    // 验证状态值
    const validStatuses = ['pending', 'processing', 'resolved', 'closed'];
    if (status && !validStatuses.includes(status)) {
      return new NextResponse('Invalid status', { status: 400 });
    }
    
    // 检查事件是否存在
    const existingEvent = await db.query.securityEvents.findFirst({
      where: eq(securityEvents.id, parseInt(id)),
    });
    
    if (!existingEvent) {
      return new NextResponse('Event not found', { status: 404 });
    }
    
    // 构建更新字段
    const updateData: any = {
      updatedAt: new Date(),
    };
    
    if (status) {
      updateData.status = status;
    }
    
    if (resolutionNote !== undefined) {
      updateData.resolutionNote = resolutionNote;
    }
    
    // 如果状态变为 resolved，记录处置人和处置时间
    if (status === 'resolved') {
      updateData.resolvedBy = user.id;
      updateData.resolvedAt = new Date();
    }
    
    // 更新事件
    const updatedEvent = await db.update(securityEvents)
      .set(updateData)
      .where(eq(securityEvents.id, parseInt(id)))
      .returning();
    
    return NextResponse.json(updatedEvent[0]);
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
 * 删除安全事件（仅管理员）
 */
export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const user = await requireAuth();
    
    // 权限检查：仅管理员可删除事件
    if (user.role !== 'admin') {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const { id } = await params;
    
    // 检查事件是否存在
    const existingEvent = await db.query.securityEvents.findFirst({
      where: eq(securityEvents.id, parseInt(id)),
    });
    
    if (!existingEvent) {
      return new NextResponse('Event not found', { status: 404 });
    }
    
    // 删除事件
    await db.delete(securityEvents).where(eq(securityEvents.id, parseInt(id)));
    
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
