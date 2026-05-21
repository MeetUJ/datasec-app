import { NextResponse } from 'next/server'

/**
 * POST /api/demo/users/create
 * 创建新用户 API
 * 
 * 接收用户数据并返回创建结果
 * 在实际项目中，这里应该验证数据并保存到数据库
 */
export async function POST(request: Request) {
  try {
    // 解析请求体中的 JSON 数据
    const body = await request.json()
    
    // 基本验证
    if (!body.name || !body.email) {
      return NextResponse.json(
        {
          success: false,
          error: '缺少必要字段：name 和 email',
        },
        { status: 400 }
      )
    }

    // 邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        {
          success: false,
          error: '邮箱格式不正确',
        },
        { status: 400 }
      )
    }

    // 模拟创建用户（实际项目中应保存到数据库）
    const newUser = {
      id: Math.floor(Math.random() * 1000) + 100, // 生成随机 ID
      name: body.name,
      email: body.email,
      role: body.role || 'user', // 默认角色为 user
      createdAt: new Date().toISOString(),
    }

    // 返回成功响应
    return NextResponse.json(
      {
        success: true,
        message: '用户创建成功',
        data: newUser,
      },
      { status: 201 } // 201 Created
    )
  } catch (error) {
    // 错误处理
    console.error('创建用户失败:', error)
    return NextResponse.json(
      {
        success: false,
        error: '服务器内部错误',
      },
      { status: 500 }
    )
  }
}
