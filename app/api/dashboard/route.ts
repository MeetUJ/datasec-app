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
    await requireAuth();
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalAssets,
      sensitiveAssets,
      todayAccessCount,
      pendingEvents,
      sensitivityDistribution,
      departmentDistribution,
      recentAccessLogs,
      recentEvents,
    ] = await Promise.all([
      db.$count(assets),
      db.$count(assets, or(
        eq(assets.sensitivityLevel, 'high'),
        eq(assets.sensitivityLevel, 'medium')
      )),
      db.$count(accessLogs, gte(accessLogs.timestamp, today)),
      db.$count(securityEvents, eq(securityEvents.status, 'pending')),
      db.select({
        level: assets.sensitivityLevel,
        count: count(),
      })
        .from(assets)
        .groupBy(assets.sensitivityLevel),
      db.select({
        department: assets.department,
        count: count(),
      })
        .from(assets)
        .groupBy(assets.department)
        .orderBy(desc(count())),
      db.query.accessLogs.findMany({
        orderBy: [desc(accessLogs.timestamp)],
        limit: 5,
        with: {
          asset: true,
        },
      }),
      db.query.securityEvents.findMany({
        orderBy: [desc(securityEvents.createdAt)],
        limit: 5,
      }),
    ]);
    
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
