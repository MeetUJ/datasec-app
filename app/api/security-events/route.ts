import { NextResponse } from 'next/server';
import { requireAuth, hasRole } from '@/lib/permissions';
import { db } from '@/lib/db';
import { securityEvents } from '@/lib/schema';
import { eq, and, desc } from 'drizzle-orm';

/**
 * 获取安全事件列表（支持筛选）
 */
export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    
    // 权限检查：仅安全管理员及以上可查看事件
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const severityLevel = searchParams.get('severityLevel');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    
    // 构建查询条件
    const conditions = [];
    
    // 按状态筛选
    if (status) {
      conditions.push(eq(securityEvents.status, status as any));
    }
    
    // 按等级筛选
    if (severityLevel) {
      conditions.push(eq(securityEvents.severityLevel, severityLevel as any));
    }
    
    // 执行查询
    const events = await db.query.securityEvents.findMany({
      where: conditions.length > 0 ? and(...conditions) : undefined,
      orderBy: [desc(securityEvents.createdAt)],
      limit,
      offset: (page - 1) * limit,
    });
    
    // 获取总数
    const total = await db.$count(
      securityEvents,
      conditions.length > 0 ? and(...conditions) : undefined
    );
    
    return NextResponse.json({
      data: events,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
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
 * 创建新安全事件
 */
export async function POST(request: Request) {
  try {
    const user = await requireAuth();
    
    // 权限检查：仅安全管理员及以上可创建事件
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const data = await request.json();
    const { eventType, severityLevel, title, description } = data;
    
    if (!eventType || !severityLevel || !title) {
      return new NextResponse('Missing required fields', { status: 400 });
    }
    
    // 创建事件
    const newEvent = await db.insert(securityEvents).values({
      eventType,
      severityLevel,
      title,
      description,
      createdBy: user.id,
      status: 'pending',
    }).returning();
    
    return NextResponse.json(newEvent[0], { status: 201 });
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
