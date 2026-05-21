# Demo 2: Next.js API Routes 完整示例

## 📋 概述

本 Demo 展示了如何在 Next.js 16 App Router 中创建和使用 API Routes，包括 GET、POST 请求处理、动态路由、数据验证和错误处理。

## 🎯 学习目标

1. 掌握 Next.js API Routes 的基本结构
2. 理解 RESTful API 设计原则
3. 学会处理 GET 和 POST 请求
4. 掌握动态路由的使用方法
5. 实现数据验证和错误处理
6. 从前端调用 API 接口

## 🚀 访问方式

启动开发服务器后，访问以下路由：

```
http://localhost:3000/demo2
```

## 📦 API 端点列表

### 1️⃣ GET /api/demo/users
**功能**: 获取所有用户列表

**请求示例**:
```bash
curl http://localhost:3000/api/demo/users
```

**响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "张三",
      "email": "zhangsan@example.com",
      "role": "admin",
      "createdAt": "2024-01-15T08:30:00Z"
    }
  ],
  "count": 5,
  "timestamp": "2026-05-20T10:30:00Z"
}
```

**代码位置**: `app/api/demo/users/route.ts`

---

### 2️⃣ GET /api/demo/users/[id]
**功能**: 根据 ID 获取单个用户（动态路由）

**请求示例**:
```bash
curl http://localhost:3000/api/demo/users/1
```

**成功响应** (200):
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "张三",
    "email": "zhangsan@example.com",
    "role": "admin",
    "createdAt": "2024-01-15T08:30:00Z"
  }
}
```

**失败响应** (404):
```json
{
  "success": false,
  "error": "用户不存在"
}
```

**代码位置**: `app/api/demo/users/[id]/route.ts`

---

### 3️⃣ POST /api/demo/users/create
**功能**: 创建新用户

**请求示例**:
```bash
curl -X POST http://localhost:3000/api/demo/users/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "测试用户",
    "email": "test@example.com",
    "role": "user"
  }'
```

**成功响应** (201):
```json
{
  "success": true,
  "message": "用户创建成功",
  "data": {
    "id": 156,
    "name": "测试用户",
    "email": "test@example.com",
    "role": "user",
    "createdAt": "2026-05-20T10:30:00Z"
  }
}
```

**失败响应** (400):
```json
{
  "success": false,
  "error": "缺少必要字段：name 和 email"
}
```

**代码位置**: `app/api/demo/users/create/route.ts`

---

## 💻 代码详解

### 1. GET 请求处理

```typescript
import { NextResponse } from 'next/server'

export async function GET() {
  // 模拟数据
  const users = [...]
  
  // 返回 JSON 响应
  return NextResponse.json({
    success: true,
    data: users,
    count: users.length,
    timestamp: new Date().toISOString(),
  })
}
```

**关键点**:
- ✅ 使用 `NextResponse.json()` 返回 JSON 数据
- ✅ 自动设置 `Content-Type: application/json`
- ✅ 支持异步操作（数据库查询等）

---

### 2. POST 请求处理与数据验证

```typescript
export async function POST(request: Request) {
  try {
    // 1. 解析请求体
    const body = await request.json()
    
    // 2. 基本验证
    if (!body.name || !body.email) {
      return NextResponse.json(
        { success: false, error: '缺少必要字段' },
        { status: 400 }
      )
    }

    // 3. 邮箱格式验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, error: '邮箱格式不正确' },
        { status: 400 }
      )
    }

    // 4. 处理业务逻辑
    const newUser = { ... }

    // 5. 返回成功响应
    return NextResponse.json(
      { success: true, message: '创建成功', data: newUser },
      { status: 201 }
    )
  } catch (error) {
    // 6. 错误处理
    return NextResponse.json(
      { success: false, error: '服务器内部错误' },
      { status: 500 }
    )
  }
}
```

**关键点**:
- ✅ 使用 `request.json()` 解析请求体
- ✅ 多层次数据验证
- ✅ 适当的 HTTP 状态码（201、400、500）
- ✅ 完整的错误处理

---

### 3. 动态路由处理

```typescript
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  // 1. 获取 URL 参数
  const userId = parseInt(params.id)

  // 2. 验证参数
  if (isNaN(userId)) {
    return NextResponse.json(
      { success: false, error: '无效的用户 ID' },
      { status: 400 }
    )
  }

  // 3. 查找数据
  const user = usersDB.find((u) => u.id === userId)

  // 4. 处理不存在的情况
  if (!user) {
    return NextResponse.json(
      { success: false, error: '用户不存在' },
      { status: 404 }
    )
  }

  // 5. 返回数据
  return NextResponse.json({ success: true, data: user })
}
```

**关键点**:
- ✅ 通过 `params` 对象获取动态参数
- ✅ 参数类型验证
- ✅ 404 状态码处理

---

### 4. 前端调用 API

```typescript
// GET 请求
const fetchUsers = async () => {
  const response = await fetch('/api/demo/users')
  const data = await response.json()
  
  if (data.success) {
    setUsers(data.data)
  }
}

// POST 请求
const createUser = async () => {
  const response = await fetch('/api/demo/users/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: '新用户',
      email: 'new@example.com',
    }),
  })
  
  const data = await response.json()
  // 处理响应...
}
```

**关键点**:
- ✅ 使用原生 `fetch` API
- ✅ 相对路径即可（无需完整 URL）
- ✅ 设置正确的 Content-Type
- ✅ 统一的响应格式处理

---

## 🏗️ 项目结构

```
app/
├── api/                      # API Routes 目录
│   └── demo/
│       └── users/
│           ├── route.ts              # GET /api/demo/users
│           ├── create/
│           │   └── route.ts          # POST /api/demo/users/create
│           └── [id]/
│               └── route.ts          # GET /api/demo/users/[id]
├── demo2/
│   └── page.tsx              # Demo 2 前端页面
└── ...

components/
└── ui/                       # shadcn/ui 组件
```

---

## 🔑 核心概念

### 1. Route Handlers
Next.js App Router 中的 API 路由称为 **Route Handlers**，位于 `app/api` 目录下。

**文件命名规则**:
- `route.ts` - 定义该路径的 HTTP 方法处理器
- `[param]` - 动态路由参数
- 文件夹结构映射到 URL 路径

### 2. 支持的 HTTP 方法

```typescript
export async function GET(request: Request) { }
export async function POST(request: Request) { }
export async function PUT(request: Request) { }
export async function DELETE(request: Request) { }
export async function PATCH(request: Request) { }
export async function HEAD(request: Request) { }
export async function OPTIONS(request: Request) { }
```

### 3. NextResponse 对象

```typescript
// 基本 JSON 响应
return NextResponse.json({ data: 'value' })

// 带状态码的响应
return NextResponse.json({ error: 'Not Found' }, { status: 404 })

// 带自定义 Headers
return NextResponse.json(
  { data: 'value' },
  { 
    status: 200,
    headers: { 'X-Custom-Header': 'value' }
  }
)

// 重定向
return NextResponse.redirect(new URL('/login', request.url))
```

---

## 📊 响应格式规范

本项目采用统一的响应格式：

### 成功响应
```typescript
{
  success: true,
  data: any,           // 响应数据
  message?: string,    // 可选的成功消息
  count?: number,      // 可选的数据数量（列表）
  timestamp?: string   // 可选的时间戳
}
```

### 失败响应
```typescript
{
  success: false,
  error: string        // 错误信息
}
```

---

## 🛡️ 最佳实践

### 1. 数据验证
```typescript
// ✅ 好的做法：多层验证
if (!body.name || !body.email) {
  return NextResponse.json({ error: '缺少必要字段' }, { status: 400 })
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
if (!emailRegex.test(body.email)) {
  return NextResponse.json({ error: '邮箱格式不正确' }, { status: 400 })
}
```

### 2. 错误处理
```typescript
// ✅ 好的做法：try-catch 包裹
export async function POST(request: Request) {
  try {
    // 业务逻辑
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json({ error: '服务器错误' }, { status: 500 })
  }
}
```

### 3. TypeScript 类型定义
```typescript
// ✅ 好的做法：定义类型
interface User {
  id: number
  name: string
  email: string
  role: string
  createdAt: string
}

interface ApiResponse {
  success: boolean
  data?: User | User[]
  error?: string
}
```

### 4. 状态码使用
- `200` - 成功（GET、PUT、PATCH）
- `201` - 创建成功（POST）
- `400` - 请求参数错误
- `404` - 资源不存在
- `500` - 服务器内部错误

---

## 🧪 测试 API

### 使用 curl 测试

```bash
# 1. 获取用户列表
curl http://localhost:3000/api/demo/users

# 2. 获取单个用户
curl http://localhost:3000/api/demo/users/1

# 3. 创建用户
curl -X POST http://localhost:3000/api/demo/users/create \
  -H "Content-Type: application/json" \
  -d '{"name":"测试","email":"test@example.com"}'
```

### 使用浏览器测试

直接访问：
- http://localhost:3000/api/demo/users
- http://localhost:3000/api/demo/users/1

---

## 🔄 实际应用场景

### 连接真实数据库

```typescript
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  // 从数据库查询
  const users = await prisma.user.findMany()
  
  return NextResponse.json({
    success: true,
    data: users,
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  
  // 保存到数据库
  const user = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
    },
  })
  
  return NextResponse.json({
    success: true,
    data: user,
  }, { status: 201 })
}
```

### 添加身份验证

```typescript
import { NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

export async function GET(request: Request) {
  // 获取 token
  const token = request.headers.get('Authorization')?.replace('Bearer ', '')
  
  if (!token) {
    return NextResponse.json({ error: '未授权' }, { status: 401 })
  }
  
  // 验证 token
  const user = verifyToken(token)
  if (!user) {
    return NextResponse.json({ error: '无效的 token' }, { status: 401 })
  }
  
  // 业务逻辑...
}
```

---

## 📚 扩展学习

### 添加更多 API 端点

```bash
# 删除用户
DELETE /api/demo/users/[id]

# 更新用户
PUT /api/demo/users/[id]

# 搜索用户
GET /api/demo/users/search?q=keyword

# 批量创建
POST /api/demo/users/bulk
```

### 添加中间件

创建 `middleware.ts` 实现全局拦截：

```typescript
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // CORS 配置
  const response = NextResponse.next()
  response.headers.set('Access-Control-Allow-Origin', '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  
  return response
}

export const config = {
  matcher: '/api/:path*',
}
```

---

## 🎓 总结

通过本 Demo，您学习了：

1. ✅ Next.js API Routes 的基本结构
2. ✅ GET、POST 请求的处理方法
3. ✅ 动态路由的使用
4. ✅ 数据验证和错误处理
5. ✅ 统一的响应格式
6. ✅ 前端调用 API 的方法
7. ✅ TypeScript 类型安全
8. ✅ RESTful API 设计原则

---

## 🔗 相关资源

- [Next.js Route Handlers 官方文档](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Next.js API Routes 指南](https://nextjs.org/docs/pages/building-your-application/routing/api-routes)
- [HTTP 状态码参考](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Status)
- [RESTful API 设计最佳实践](https://restfulapi.net/)

---

**最后更新**: 2026-05-20  
**版本**: 1.0.0
