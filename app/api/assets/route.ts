import { NextResponse } from 'next/server';
import { requireAuth, hasRole } from '@/lib/permissions';
import { db } from '@/lib/db';
import { assets, accessLogs } from '@/lib/schema';
import { eq, like, or, and, desc } from 'drizzle-orm';

/**
 * 获取资产列表（支持搜索和筛选）
 */
export async function GET(request: Request) {
  try {
    const user = await requireAuth();
    
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const sensitivityLevel = searchParams.get('sensitivityLevel');
    const department = searchParams.get('department');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    
    // 构建查询条件
    const conditions = [];
    
    // 普通用户只能查看自己的资产
    if (user.role === 'user') {
      conditions.push(eq(assets.ownerId, user.id));
    }
    
    // 搜索条件
    if (search) {
      conditions.push(like(assets.fileName, `%${search}%`));
    }
    
    // 分类筛选
    if (category) {
      conditions.push(eq(assets.category, category));
    }
    
    // 敏感等级筛选
    if (sensitivityLevel) {
      conditions.push(eq(assets.sensitivityLevel, sensitivityLevel as any));
    }
    
    // 部门筛选
    if (department) {
      conditions.push(eq(assets.department, department));
    }
    
    // 执行查询
    const assetList = await db.query.assets.findMany({
      where: conditions.length > 0 ? and(...conditions) : undefined,
      orderBy: [desc(assets.createdAt)],
      limit,
      offset: (page - 1) * limit,
    });
    
    // 获取总数
    const total = await db.$count(
      assets,
      conditions.length > 0 ? and(...conditions) : undefined
    );
    
    return NextResponse.json({
      data: assetList,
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
    }
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

/**
 * 创建新资产
 */
export async function POST(request: Request) {
  try {
    const user = await requireAuth();
    
    const data = await request.json();
    const { fileName, category, sensitivityLevel, department, description, fileSize, filePath } = data;
    
    if (!fileName) {
      return new NextResponse('File name is required', { status: 400 });
    }
    
    // 创建资产
    const newAsset = await db.insert(assets).values({
      fileName,
      category,
      sensitivityLevel: sensitivityLevel || 'low',
      department,
      ownerId: user.id,
      description,
      fileSize,
      filePath,
    }).returning();
    
    // 记录访问日志
    await db.insert(accessLogs).values({
      userId: user.id,
      assetId: newAsset[0].id,
      actionType: 'upload',
      timestamp: new Date(),
    });
    
    return NextResponse.json(newAsset[0], { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('Unauthorized')) {
        return new NextResponse('Unauthorized', { status: 401 });
      }
    }
    console.error('Create asset error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
