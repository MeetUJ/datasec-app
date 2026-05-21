# API Routes 快速测试指南

## 🚀 快速开始

确保开发服务器正在运行：
```bash
npm run dev
```

## 📋 API 端点测试

### 1. 获取用户列表

**端点**: `GET /api/demo/users`

#### 使用浏览器
直接访问：http://localhost:3000/api/demo/users

#### 使用 curl
```bash
curl http://localhost:3000/api/demo/users
```

#### 预期响应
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
    },
    // ... 更多用户
  ],
  "count": 5,
  "timestamp": "2026-05-20T10:30:00Z"
}
```

---

### 2. 获取单个用户

**端点**: `GET /api/demo/users/[id]`

#### 使用浏览器
- http://localhost:3000/api/demo/users/1
- http://localhost:3000/api/demo/users/2
- http://localhost:3000/api/demo/users/3

#### 使用 curl
```bash
curl http://localhost:3000/api/demo/users/1
```

#### 成功响应 (200)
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

#### 失败响应 (404)
```json
{
  "success": false,
  "error": "用户不存在"
}
```

---

### 3. 创建新用户

**端点**: `POST /api/demo/users/create`

#### 使用 curl
```bash
curl -X POST http://localhost:3000/api/demo/users/create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "测试用户",
    "email": "test@example.com",
    "role": "user"
  }'
```

#### 使用 PowerShell (Windows)
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/demo/users/create" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"name":"测试用户","email":"test@example.com","role":"user"}'
```

#### 成功响应 (201)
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

#### 失败响应 (400) - 缺少字段
```json
{
  "success": false,
  "error": "缺少必要字段：name 和 email"
}
```

#### 失败响应 (400) - 邮箱格式错误
```json
{
  "success": false,
  "error": "邮箱格式不正确"
}
```

---

## 🧪 测试场景

### 场景 1: 完整流程测试

```bash
# 1. 查看所有用户
curl http://localhost:3000/api/demo/users | jq

# 2. 查看特定用户
curl http://localhost:3000/api/demo/users/1 | jq

# 3. 创建新用户
curl -X POST http://localhost:3000/api/demo/users/create \
  -H "Content-Type: application/json" \
  -d '{"name":"新用户","email":"newuser@example.com"}' | jq

# 4. 尝试查询不存在的用户
curl http://localhost:3000/api/demo/users/999 | jq
```

### 场景 2: 错误处理测试

```bash
# 测试 1: 缺少必填字段
curl -X POST http://localhost:3000/api/demo/users/create \
  -H "Content-Type: application/json" \
  -d '{"name":"只有姓名"}'

# 测试 2: 邮箱格式错误
curl -X POST http://localhost:3000/api/demo/users/create \
  -H "Content-Type: application/json" \
  -d '{"name":"测试","email":"invalid-email"}'

# 测试 3: 无效的 ID
curl http://localhost:3000/api/demo/users/abc

# 测试 4: 不存在的用户
curl http://localhost:3000/api/demo/users/999
```

---

## 🔧 使用 Postman 测试

### 1. GET 请求配置
- **Method**: GET
- **URL**: `http://localhost:3000/api/demo/users`
- **Headers**: 无需特殊设置

### 2. POST 请求配置
- **Method**: POST
- **URL**: `http://localhost:3000/api/demo/users/create`
- **Headers**: 
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "name": "Postman 测试",
  "email": "postman@test.com",
  "role": "user"
}
```

---

## 💻 使用 JavaScript/Fetch 测试

在浏览器控制台中运行：

```javascript
// 测试 1: 获取用户列表
fetch('/api/demo/users')
  .then(res => res.json())
  .then(data => console.log('Users:', data))

// 测试 2: 获取单个用户
fetch('/api/demo/users/1')
  .then(res => res.json())
  .then(data => console.log('User:', data))

// 测试 3: 创建用户
fetch('/api/demo/users/create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'JS 测试用户',
    email: 'js-test@example.com'
  })
})
  .then(res => res.json())
  .then(data => console.log('Created:', data))
```

---

## 🎯 前端页面测试

最直接的方式是访问 Demo 2 页面：

http://localhost:3000/demo2

该页面提供了完整的交互式界面来测试所有 API 端点。

---

## 📊 HTTP 状态码说明

| 状态码 | 含义 | 场景 |
|--------|------|------|
| 200 | OK | GET 请求成功 |
| 201 | Created | POST 创建成功 |
| 400 | Bad Request | 请求参数错误 |
| 404 | Not Found | 资源不存在 |
| 500 | Internal Server Error | 服务器内部错误 |

---

## 🔍 调试技巧

### 1. 查看详细日志
开发服务器会在终端显示所有请求日志：
```
GET /api/demo/users 200 in 45ms
POST /api/demo/users/create 201 in 32ms
```

### 2. 浏览器开发者工具
- 打开 Network 标签
- 筛选 XHR/Fetch 请求
- 查看请求和响应的详细信息

### 3. 添加日志
在 API 路由中添加 console.log：
```typescript
export async function GET() {
  console.log('GET /api/demo/users called')
  // ...
}
```

---

## ⚡ 性能测试

使用 Apache Bench 进行简单压力测试：

```bash
# 发送 100 个请求，并发 10 个
ab -n 100 -c 10 http://localhost:3000/api/demo/users
```

---

## 🐛 常见问题

### Q: 收到 404 错误？
A: 确保：
1. 开发服务器正在运行
2. URL 路径正确
3. API 路由文件存在且命名正确

### Q: POST 请求返回 400？
A: 检查：
1. Content-Type 是否为 `application/json`
2. 请求体是否为有效的 JSON
3. 是否包含所有必填字段

### Q: 数据没有更新？
A: 注意：
1. 本示例使用模拟数据（内存中）
2. 重启服务器后数据会重置
3. 实际项目应连接数据库

---

## 📝 测试清单

- [ ] GET /api/demo/users 返回用户列表
- [ ] GET /api/demo/users/1 返回单个用户
- [ ] GET /api/demo/users/999 返回 404
- [ ] POST 创建用户成功（201）
- [ ] POST 缺少字段返回 400
- [ ] POST 邮箱格式错误返回 400
- [ ] 前端页面可以正常调用所有 API
- [ ] 错误信息清晰易懂

---

**提示**: 推荐使用 Demo 2 页面 (http://localhost:3000/demo2) 进行可视化测试，体验更友好！
