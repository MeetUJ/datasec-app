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
 * 获取单个资产详情
 */
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const user = await requireAuth();
    const { id } = await params;
    
    const asset = await db.query.assets.findFirst({
      where: eq(assets.id, parseInt(id)),
    });
    
    if (!asset) {
      return new NextResponse('Asset not found', { status: 404 });
    }
    
    // 权限检查：普通用户只能查看自己的资产
    if (user.role === 'user' && asset.ownerId !== user.id) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    // 记录访问日志
    await db.insert(accessLogs).values({
      userId: user.id,
      assetId: asset.id,
      actionType: 'view',
      timestamp: new Date(),
    });
    
    return NextResponse.json(asset);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('Unauthorized')) {
        return new NextResponse('Unauthorized', { status: 401 });
      }
    }
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

/**
 * 更新资产信息
 */
export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const user = await requireAuth();
    const { id } = await params;
    
    // 权限检查：仅安全管理员及以上可编辑
    if (!hasRole(user.role, 'security_admin')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    const data = await request.json();
    const { fileName, category, sensitivityLevel, department, description } = data;
    
    // 检查资产是否存在
    const existingAsset = await db.query.assets.findFirst({
      where: eq(assets.id, parseInt(id)),
    });
    
    if (!existingAsset) {
      return new NextResponse('Asset not found', { status: 404 });
    }
    
    // 更新资产
    const updatedAsset = await db.update(assets)
      .set({
        fileName: fileName || existingAsset.fileName,
        category: category || existingAsset.category,
        sensitivityLevel: sensitivityLevel || existingAsset.sensitivityLevel,
        department: department || existingAsset.department,
        description: description !== undefined ? description : existingAsset.description,
        updatedAt: new Date(),
      })
      .where(eq(assets.id, parseInt(id)))
      .returning();
    
    // 记录访问日志
    await db.insert(accessLogs).values({
      userId: user.id,
      assetId: existingAsset.id,
      actionType: 'edit',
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

/**
 * 删除资产
 */
export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const user = await requireAuth();
    const { id } = await params;
    
    // 权限检查：仅管理员可删除
    if (user.role !== 'admin') {
      return new NextResponse('Forbidden', { status: 403 });
    }
    
    // 检查资产是否存在
    const existingAsset = await db.query.assets.findFirst({
      where: eq(assets.id, parseInt(id)),
    });
    
    if (!existingAsset) {
      return new NextResponse('Asset not found', { status: 404 });
    }
    
    // 删除资产
    await db.delete(assets).where(eq(assets.id, parseInt(id)));
    
    // 记录访问日志
    await db.insert(accessLogs).values({
      userId: user.id,
      assetId: existingAsset.id,
      actionType: 'delete',
      timestamp: new Date(),
    });
    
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
