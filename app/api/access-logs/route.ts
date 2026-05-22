import { NextResponse } from 'next/server';
import { requireAuth, hasRole } from '@/lib/permissions';
import { db } from '@/lib/db';
import { accessLogs, assets } from '@/lib/schema';
import { eq, and, desc, gte, lte } from 'drizzle-orm';

/**
 * 获取访问日志列表（支持筛选）
 */
export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    
    // 权限检查：仅安全管理员及以上可查看日志
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const actionType = searchParams.get('actionType');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    
    // 构建查询条件
    const conditions = [];
    
    // 按用户筛选
    if (userId) {
      conditions.push(eq(accessLogs.userId, userId));
    }
    
    // 按操作类型筛选
    if (actionType) {
      conditions.push(eq(accessLogs.actionType, actionType as any));
    }
    
    // 按时间范围筛选
    if (startDate) {
      conditions.push(gte(accessLogs.timestamp, new Date(startDate)));
    }
    if (endDate) {
      conditions.push(lte(accessLogs.timestamp, new Date(endDate)));
    }
    
    // 执行查询
    const logs = await db.query.accessLogs.findMany({
      where: conditions.length > 0 ? and(...conditions) : undefined,
      orderBy: [desc(accessLogs.timestamp)],
      limit,
      offset: (page - 1) * limit,
      with: {
        asset: true, // 关联资产信息
      },
    });
    
    // 获取总数
    const total = await db.$count(
      accessLogs,
      conditions.length > 0 ? and(...conditions) : undefined
    );
    
    return NextResponse.json({
      data: logs,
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
 * 导出访问日志为 CSV
 */
export async function POST(request: Request) {
  try {
    const user = await requireAuth();
    
    // 权限检查：仅安全管理员及以上可导出
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const actionType = searchParams.get('actionType');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    
    // 构建查询条件
    const conditions = [];
    
    if (userId) {
      conditions.push(eq(accessLogs.userId, userId));
    }
    if (actionType) {
      conditions.push(eq(accessLogs.actionType, actionType as any));
    }
    if (startDate) {
      conditions.push(gte(accessLogs.timestamp, new Date(startDate)));
    }
    if (endDate) {
      conditions.push(lte(accessLogs.timestamp, new Date(endDate)));
    }
    
    // 查询所有符合条件的日志
    const logs = await db.query.accessLogs.findMany({
      where: conditions.length > 0 ? and(...conditions) : undefined,
      orderBy: [desc(accessLogs.timestamp)],
      with: {
        asset: true,
      },
    });
    
    // 转换为 CSV 格式
    const csvHeaders = [
      'ID',
      '用户ID',
      '资产ID',
      '文件名',
      '操作类型',
      'IP地址',
      '操作时间',
    ];
    
    const csvRows = logs.map(log => [
      log.id,
      log.userId,
      log.assetId || '',
      log.asset?.fileName || '',
      log.actionType,
      log.ipAddress || '',
      log.timestamp?.toISOString() || '',
    ]);
    
    // 生成 CSV 内容
    const csvContent = [
      csvHeaders.join(','),
      ...csvRows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');
    
    // 返回 CSV 文件
    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="access_logs_${new Date().toISOString().split('T')[0]}.csv"`,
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
