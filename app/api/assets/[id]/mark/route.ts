import { NextResponse } from 'next/server';
import { requireAuth, hasRole } from '@/lib/permissions';
import { db } from '@/lib/db';
import { assets, accessLogs } from '@/lib/schema';
import { eq } from 'drizzle-orm';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

/**
 * 标记资产敏感等级
 */
export async function POST(request: Request, { params }: RouteParams) {
  try {
    const user = await requireAuth();
    const { id } = await params;
    
    // 权限检查：仅安全管理员及以上可标记
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const data = await request.json();
    const { sensitivityLevel } = data;
    
    if (!sensitivityLevel || !['high', 'medium', 'low'].includes(sensitivityLevel)) {
      return new NextResponse('Invalid sensitivity level', { status: 400 });
    }
    
    // 检查资产是否存在
    const existingAsset = await db.query.assets.findFirst({
      where: eq(assets.id, parseInt(id)),
    });
    
    if (!existingAsset) {
      return new NextResponse('Asset not found', { status: 404 });
    }
    
    // 更新敏感等级
    const updatedAsset = await db.update(assets)
      .set({
        sensitivityLevel: sensitivityLevel as any,
        updatedAt: new Date(),
      })
      .where(eq(assets.id, parseInt(id)))
      .returning();
    
    // 记录访问日志
    await db.insert(accessLogs).values({
      userId: user.id,
      assetId: existingAsset.id,
      actionType: 'mark',
      metadata: JSON.stringify({
        oldLevel: existingAsset.sensitivityLevel,
        newLevel: sensitivityLevel,
      }),
      timestamp: new Date(),
    });
    
    return NextResponse.json(updatedAsset[0]);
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
