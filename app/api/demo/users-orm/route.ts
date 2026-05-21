import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { users, NewUser } from '@/lib/schema';

/**
 * GET /api/demo/users-orm
 * 使用 Drizzle ORM 获取用户列表
 */
export async function GET() {
  try {
    // 使用 Drizzle ORM 查询所有用户
    const allUsers = await db.select().from(users);
    
    return NextResponse.json({
      success: true,
      data: allUsers,
      count: allUsers.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Failed to fetch users:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch users',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/demo/users-orm
 * 使用 Drizzle ORM 创建新用户
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 验证必填字段
    if (!body.name || !body.email) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: name and email',
        },
        { status: 400 }
      );
    }

    // 准备新用户数据
    const newUser: NewUser = {
      name: body.name,
      email: body.email,
      role: body.role || 'user',
      active: body.active !== undefined ? body.active : true,
    };

    // 使用 Drizzle ORM 插入用户
    const result = await db.insert(users).values(newUser).returning();
    
    return NextResponse.json(
      {
        success: true,
        message: 'User created successfully',
        data: result[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Failed to create user:', error);
    
    // 处理唯一约束冲突
    if (error instanceof Error && error.message.includes('unique constraint')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Email already exists',
        },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to create user',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
