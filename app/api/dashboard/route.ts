import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/permissions';
import { db } from '@/lib/db';
import { assets, accessLogs, securityEvents } from '@/lib/schema';
import { eq, count, desc, gte, or } from 'drizzle-orm';

/**
 * 获取态势看板数据
 */
export async function GET() {
  try {
    const user = await requireAuth();
    
    // 1. 核心指标统计
    
    // 资产总数
    const totalAssets = await db.$count(assets);
    
    // 敏感数据量（高 + 中敏感）
    const sensitiveAssets = await db.$count(
      assets,
      or(
        eq(assets.sensitivityLevel, 'high'),
        eq(assets.sensitivityLevel, 'medium')
      )
    );
    
    // 今日访问次数
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayAccessCount = await db.$count(accessLogs, 
      gte(accessLogs.timestamp, today)
    );
    
    // 待处置事件
    const pendingEvents = await db.$count(securityEvents, 
      eq(securityEvents.status, 'pending')
    );
    
    // 2. 敏感等级分布
    const sensitivityDistribution = await db.select({
      level: assets.sensitivityLevel,
      count: count(),
    })
    .from(assets)
    .groupBy(assets.sensitivityLevel);
    
    // 3. 部门资产分布
    const departmentDistribution = await db.select({
      department: assets.department,
      count: count(),
    })
    .from(assets)
    .groupBy(assets.department)
    .orderBy(desc(count()));
    
    // 4. 最新访问记录（5条）
    const recentAccessLogs = await db.query.accessLogs.findMany({
      orderBy: [desc(accessLogs.timestamp)],
      limit: 5,
      with: {
        asset: true,
      },
    });
    
    // 5. 最新安全事件（5条）
    const recentEvents = await db.query.securityEvents.findMany({
      orderBy: [desc(securityEvents.createdAt)],
      limit: 5,
    });
    
    return NextResponse.json({
      metrics: {
        totalAssets,
        sensitiveAssets,
        todayAccessCount,
        pendingEvents,
      },
      charts: {
        sensitivityDistribution,
        departmentDistribution,
      },
      recent: {
        accessLogs: recentAccessLogs,
        events: recentEvents,
      },
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('Unauthorized')) {
        return new NextResponse('Unauthorized', { status: 401 });
      }
    }
    console.error('Dashboard data fetch error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
