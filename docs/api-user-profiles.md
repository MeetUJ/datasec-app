# 用户权限管理模块 - API 接口文档

## 📋 概述

本模块实现基于角色的访问控制（RBAC），提供用户档案管理、角色分配和权限验证功能。

**权限级别**：
- `admin`（系统管理员）：所有权限
- `security_admin`（安全管理员）：查看资产、处置事件、查看报表
- `user`（普通用户）：仅查看有权限数据、上传文件

---

## 🔐 认证要求

所有 API 都需要用户登录。不同接口需要不同的最低角色权限。

**错误响应**：
- `401 Unauthorized`：用户未登录
- `403 Forbidden`：权限不足

---

## 📡 API 接口

### 1. 获取当前用户信息

**接口**：`GET /api/auth/me`

**权限要求**：已登录

**响应示例**：
```json
{
  "id": "usr_abc123",
  "displayName": "张三",
  "primaryEmail": "zhangsan@example.com",
  "role": "admin",
  "department": "技术部"
}
```

**使用场景**：
- 前端页面加载时获取用户信息
- 显示用户头像和名称
- 根据角色显示/隐藏菜单项

---

### 2. 获取所有用户档案列表

**接口**：`GET /api/user-profiles`

**权限要求**：`admin`

**查询参数**：无

**响应示例**：
```json
[
  {
    "userId": "usr_abc123",
    "role": "admin",
    "department": "技术部",
    "avatar": "https://example.com/avatar1.jpg",
    "phone": "13800138000",
    "createdAt": "2026-05-22T10:00:00Z",
    "updatedAt": "2026-05-22T10:00:00Z"
  },
  {
    "userId": "usr_def456",
    "role": "security_admin",
    "department": "安全部",
    "avatar": null,
    "phone": "13900139000",
    "createdAt": "2026-05-22T11:00:00Z",
    "updatedAt": "2026-05-22T11:00:00Z"
  }
]
```

**使用场景**：
- 管理员查看系统所有用户
- 用户管理页面列表展示

---

### 3. 创建或更新用户档案

**接口**：`POST /api/user-profiles`

**权限要求**：`admin`

**请求体**：
```json
{
  "userId": "usr_abc123",
  "role": "security_admin",
  "department": "安全部",
  "avatar": "https://example.com/avatar.jpg",
  "phone": "13800138000"
}
```

**字段说明**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `userId` | string | ✅ | 用户 ID（关联 neon_auth.users_sync.id） |
| `role` | string | ❌ | 用户角色（admin/security_admin/user） |
| `department` | string | ❌ | 所属部门 |
| `avatar` | string | ❌ | 头像 URL |
| `phone` | string | ❌ | 手机号 |

**响应示例**（201 Created）：
```json
{
  "userId": "usr_abc123",
  "role": "security_admin",
  "department": "安全部",
  "avatar": "https://example.com/avatar.jpg",
  "phone": "13800138000",
  "createdAt": "2026-05-22T10:00:00Z",
  "updatedAt": "2026-05-22T12:00:00Z"
}
```

**使用场景**：
- 管理员为新用户分配角色
- 更新用户部门信息
- 批量导入用户时创建档案

---

### 4. 获取单个用户档案

**接口**：`GET /api/user-profiles/:userId`

**权限要求**：`security_admin` 或更高

**路径参数**：
- `userId`：用户 ID

**响应示例**：
```json
{
  "userId": "usr_abc123",
  "role": "admin",
  "department": "技术部",
  "avatar": "https://example.com/avatar.jpg",
  "phone": "13800138000",
  "createdAt": "2026-05-22T10:00:00Z",
  "updatedAt": "2026-05-22T10:00:00Z"
}
```

**错误响应**：
- `404 Not Found`：用户档案不存在

**使用场景**：
- 查看特定用户的详细信息
- 编辑用户前获取当前数据

---

### 5. 更新用户档案

**接口**：`PUT /api/user-profiles/:userId`

**权限要求**：`admin`

**路径参数**：
- `userId`：用户 ID

**请求体**：
```json
{
  "role": "admin",
  "department": "技术部",
  "avatar": "https://example.com/new-avatar.jpg",
  "phone": "13800138001"
}
```

**响应示例**：
```json
{
  "userId": "usr_abc123",
  "role": "admin",
  "department": "技术部",
  "avatar": "https://example.com/new-avatar.jpg",
  "phone": "13800138001",
  "createdAt": "2026-05-22T10:00:00Z",
  "updatedAt": "2026-05-22T13:00:00Z"
}
```

**使用场景**：
- 提升用户角色（如从 user 提升到 security_admin）
- 修改用户部门
- 更新联系方式

---

### 6. 删除用户档案

**接口**：`DELETE /api/user-profiles/:userId`

**权限要求**：`admin`

**路径参数**：
- `userId`：用户 ID

**响应**：
- `204 No Content`：删除成功

**注意**：
- 仅删除 `user_profiles` 表中的记录
- 不会删除 `neon_auth.users_sync` 中的认证信息
- 用户仍可登录，但角色恢复为默认值

**使用场景**：
- 离职员工档案清理
- 撤销用户的所有特殊权限

---

## 🔧 前端集成示例

### 示例 1：获取当前用户并显示

```tsx
'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@stackframe/stack';

export function UserProfile() {
  const stackUser = useUser();
  const [userProfile, setUserProfile] = useState(null);
  
  useEffect(() => {
    if (stackUser) {
      fetch('/api/auth/me')
        .then(res => res.json())
        .then(data => setUserProfile(data));
    }
  }, [stackUser]);
  
  if (!userProfile) return <div>加载中...</div>;
  
  return (
    <div>
      <img src={userProfile.avatar || '/default-avatar.png'} alt="Avatar" />
      <h2>{userProfile.displayName}</h2>
      <p>角色: {userProfile.role}</p>
      <p>部门: {userProfile.department}</p>
    </div>
  );
}
```

### 示例 2：基于角色的菜单控制

```tsx
'use client';

import { useUser } from '@stackframe/stack';

export function NavigationMenu() {
  const user = useUser();
  
  if (!user) return null;
  
  return (
    <nav>
      <a href="/dashboard">首页</a>
      <a href="/assets">数据资产</a>
      
      {/* 安全管理员及以上可见 */}
      {(user.role === 'admin' || user.role === 'security_admin') && (
        <a href="/events">安全事件</a>
      )}
      
      {/* 仅管理员可见 */}
      {user.role === 'admin' && (
        <>
          <a href="/users">用户管理</a>
          <a href="/settings">系统设置</a>
        </>
      )}
    </nav>
  );
}
```

### 示例 3：管理员分配角色

```tsx
'use client';

import { useState } from 'react';

export function UserRoleManager({ userId }) {
  const [role, setRole] = useState('user');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/user-profiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          role,
          department,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update user profile');
      }
      
      alert('用户角色更新成功');
    } catch (error) {
      alert('更新失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>角色:</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">普通用户</option>
          <option value="security_admin">安全管理员</option>
          <option value="admin">系统管理员</option>
        </select>
      </div>
      
      <div>
        <label>部门:</label>
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="请输入部门名称"
        />
      </div>
      
      <button type="submit" disabled={loading}>
        {loading ? '保存中...' : '保存'}
      </button>
    </form>
  );
}
```

### 示例 4：用户列表页面

```tsx
'use client';

import { useEffect, useState } from 'react';

export function UserListPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('/api/user-profiles')
      .then(res => {
        if (!res.ok) {
          throw new Error('Permission denied');
        }
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Failed to fetch users:', error);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>加载中...</div>;
  
  return (
    <div>
      <h1>用户管理</h1>
      <table>
        <thead>
          <tr>
            <th>用户 ID</th>
            <th>角色</th>
            <th>部门</th>
            <th>手机</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.userId}>
              <td>{user.userId}</td>
              <td>{user.role}</td>
              <td>{user.department || '-'}</td>
              <td>{user.phone || '-'}</td>
              <td>
                <button onClick={() => editUser(user.userId)}>
                  编辑
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 🔒 权限验证流程

### 后端验证（API Route）

```typescript
import { requireRole } from '@/lib/auth';

export async function DELETE(request: Request) {
  try {
    // 验证用户角色
    const user = await requireRole('admin');
    
    // 执行删除操作
    // ...
    
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error.message.includes('Unauthorized')) {
      return new NextResponse('Unauthorized', { status: 401 });
    }
    if (error.message.includes('Forbidden')) {
      return new NextResponse('Forbidden', { status: 403 });
    }
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
```

### 前端验证（UI 控制）

```tsx
import { useUser } from '@stackframe/stack';
import { hasRole } from '@/lib/auth';

export function DeleteButton({ assetId }) {
  const user = useUser();
  
  // 仅管理员显示删除按钮
  if (!user || user.role !== 'admin') {
    return null;
  }
  
  return (
    <button onClick={() => deleteAsset(assetId)}>
      删除
    </button>
  );
}
```

---

## 📊 角色权限矩阵

| 功能 | user | security_admin | admin |
|------|------|----------------|-------|
| 查看自己的资产 | ✅ | ✅ | ✅ |
| 查看所有资产 | ❌ | ✅ | ✅ |
| 上传资产 | ✅ | ✅ | ✅ |
| 编辑资产 | ❌ | ✅ | ✅ |
| 删除资产 | ❌ | ❌ | ✅ |
| 标记敏感等级 | ❌ | ✅ | ✅ |
| 查看访问日志 | ❌ | ✅ | ✅ |
| 导出日志 | ❌ | ✅ | ✅ |
| 查看安全事件 | ❌ | ✅ | ✅ |
| 处置安全事件 | ❌ | ✅ | ✅ |
| 创建安全事件 | ❌ | ✅ | ✅ |
| 查看用户列表 | ❌ | ✅ | ✅ |
| 管理用户角色 | ❌ | ❌ | ✅ |
| 删除用户档案 | ❌ | ❌ | ✅ |

---

## ⚠️ 注意事项

1. **双重验证原则**
   - 前端隐藏按钮仅提升用户体验
   - 后端必须验证权限以确保安全性

2. **角色升级谨慎**
   - 仅管理员可以分配角色
   - 建议记录所有角色变更操作到日志

3. **默认角色**
   - 新用户注册后默认角色为 `user`
   - 需管理员手动提升至更高角色

4. **软删除策略**
   - 删除用户档案不删除认证信息
   - 用户仍可登录，但失去所有特殊权限

---

## 🧪 测试用例

### 测试 1：未登录用户访问

```bash
curl http://localhost:3000/api/user-profiles
# 预期响应: 401 Unauthorized
```

### 测试 2：普通用户尝试访问

```bash
curl -H "Authorization: Bearer <user_token>" \
  http://localhost:3000/api/user-profiles
# 预期响应: 403 Forbidden
```

### 测试 3：管理员获取用户列表

```bash
curl -H "Authorization: Bearer <admin_token>" \
  http://localhost:3000/api/user-profiles
# 预期响应: 200 OK + 用户列表
```

### 测试 4：创建用户档案

```bash
curl -X POST \
  -H "Authorization: Bearer <admin_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "usr_test123",
    "role": "security_admin",
    "department": "安全部"
  }' \
  http://localhost:3000/api/user-profiles
# 预期响应: 201 Created + 用户档案
```

---

## 📚 相关文档

- [认证系统配置文档](./auth-setup.md)
- [数据库设计文档](./database-schema.md)

---

## 🚀 下一步

用户权限管理模块完成后，接下来将开发：
1. ✅ **数据库设计与迁移** - 已完成
2. ✅ **认证系统配置** - 已完成
3. ✅ **用户权限管理模块** - 已完成
4. ⏳ **数据资产中心模块** - CRUD API + 前端页面
5. ⏳ **访问行为记录模块** - 自动日志记录 + 查询导出
6. ⏳ **安全事件中心模块** - 事件管理 + 状态流转
7. ⏳ **首页态势看板模块** - 数据统计 + 可视化图表

---

**文档版本**: v1.0  
**最后更新**: 2026-05-22  
**维护者**: DataSec 开发团队
