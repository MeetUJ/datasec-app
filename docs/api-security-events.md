# 安全事件中心模块 - API 接口文档

## 📋 概述

本模块提供安全事件的完整管理功能，包括事件创建、状态流转、处置说明填写和事件归档。

**核心功能**：
- 事件 CRUD 操作
- 状态流转（待处置 → 处置中 → 已处置 → 已关闭）
- 处置说明填写
- 按状态和等级筛选
- 事件归档

---

## 🔐 权限说明

| 操作 | user | security_admin | admin |
|------|------|----------------|-------|
| 查看事件 | ❌ | ✅ | ✅ |
| 创建事件 | ❌ | ✅ | ✅ |
| 更新状态 | ❌ | ✅ | ✅ |
| 填写处置说明 | ❌ | ✅ | ✅ |
| 删除事件 | ❌ | ❌ | ✅ |

---

## 📊 事件状态流转

```
pending (待处置)
    ↓
processing (处置中)
    ↓
resolved (已处置)
    ↓
closed (已关闭)
```

**状态说明**：
- `pending`：新创建的事件，等待处置
- `processing`：正在处置中
- `resolved`：已处置完成，需填写处置说明
- `closed`：事件已关闭归档

---

## 📡 API 接口

### 1. 获取安全事件列表

**接口**：`GET /api/security-events`

**权限要求**：`security_admin` 或更高

**查询参数**：

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `status` | string | ❌ | 按状态筛选（pending/processing/resolved/closed） |
| `severityLevel` | string | ❌ | 按等级筛选（critical/high/medium/low） |
| `page` | number | ❌ | 页码（默认 1） |
| `limit` | number | ❌ | 每页数量（默认 20） |

**响应示例**：
```json
{
  "data": [
    {
      "id": 1,
      "eventType": "未授权访问",
      "severityLevel": "high",
      "status": "processing",
      "title": "检测到异常访问行为",
      "description": "用户 usr_xyz789 尝试访问高敏感资产但未获授权",
      "resolutionNote": null,
      "createdBy": "usr_admin001",
      "resolvedBy": null,
      "resolvedAt": null,
      "createdAt": "2026-05-22T11:00:00Z",
      "updatedAt": "2026-05-22T11:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 50,
    "totalPages": 3
  }
}
```

**使用场景**：
- 安全事件列表页面
- 按状态筛选待处置事件
- 按等级优先处理严重事件

**cURL 示例**：
```bash
# 获取所有事件
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/security-events

# 筛选待处置事件
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/security-events?status=pending"

# 筛选高严重等级事件
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/security-events?severityLevel=high"

# 组合筛选：待处置的高严重等级事件
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/security-events?status=pending&severityLevel=critical"
```

---

### 2. 创建新安全事件

**接口**：`POST /api/security-events`

**权限要求**：`security_admin` 或更高

**请求体**：
```json
{
  "eventType": "未授权访问",
  "severityLevel": "high",
  "title": "检测到异常访问行为",
  "description": "用户 usr_xyz789 尝试访问高敏感资产但未获授权"
}
```

**字段说明**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `eventType` | string | ✅ | 事件类型 |
| `severityLevel` | string | ✅ | 事件等级（critical/high/medium/low） |
| `title` | string | ✅ | 事件标题 |
| `description` | string | ❌ | 事件描述 |

**响应示例**（201 Created）：
```json
{
  "id": 1,
  "eventType": "未授权访问",
  "severityLevel": "high",
  "status": "pending",
  "title": "检测到异常访问行为",
  "description": "用户 usr_xyz789 尝试访问高敏感资产但未获授权",
  "resolutionNote": null,
  "createdBy": "usr_admin001",
  "resolvedBy": null,
  "resolvedAt": null,
  "createdAt": "2026-05-22T11:00:00Z",
  "updatedAt": "2026-05-22T11:00:00Z"
}
```

**自动设置**：
- `status` 自动设置为 `pending`
- `createdBy` 自动设置为当前用户 ID

**使用场景**：
- 手动创建安全事件
- 系统检测到异常时自动创建
- 从日志分析中发现可疑行为

---

### 3. 获取单个事件详情

**接口**：`GET /api/security-events/:id`

**权限要求**：`security_admin` 或更高

**路径参数**：
- `id`：事件 ID

**响应示例**：
```json
{
  "id": 1,
  "eventType": "未授权访问",
  "severityLevel": "high",
  "status": "processing",
  "title": "检测到异常访问行为",
  "description": "用户 usr_xyz789 尝试访问高敏感资产但未获授权",
  "resolutionNote": null,
  "createdBy": "usr_admin001",
  "resolvedBy": null,
  "resolvedAt": null,
  "createdAt": "2026-05-22T11:00:00Z",
  "updatedAt": "2026-05-22T12:00:00Z"
}
```

**错误响应**：
- `404 Not Found`：事件不存在

---

### 4. 更新事件状态和处置说明

**接口**：`PUT /api/security-events/:id`

**权限要求**：`security_admin` 或更高

**路径参数**：
- `id`：事件 ID

**请求体**：
```json
{
  "status": "resolved",
  "resolutionNote": "已联系相关人员确认，该用户为误操作，已进行安全教育"
}
```

**字段说明**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `status` | string | ❌ | 新状态（pending/processing/resolved/closed） |
| `resolutionNote` | string | ❌ | 处置说明 |

**响应示例**：
```json
{
  "id": 1,
  "eventType": "未授权访问",
  "severityLevel": "high",
  "status": "resolved",
  "title": "检测到异常访问行为",
  "description": "用户 usr_xyz789 尝试访问高敏感资产但未获授权",
  "resolutionNote": "已联系相关人员确认，该用户为误操作，已进行安全教育",
  "createdBy": "usr_admin001",
  "resolvedBy": "usr_security001",
  "resolvedAt": "2026-05-22T14:00:00Z",
  "createdAt": "2026-05-22T11:00:00Z",
  "updatedAt": "2026-05-22T14:00:00Z"
}
```

**自动操作**：
- 当状态变为 `resolved` 时，自动记录 `resolvedBy` 和 `resolvedAt`
- 自动更新 `updatedAt` 时间戳

**状态流转规则**：
- 可以从任意状态流转到后续状态
- 建议按顺序流转：pending → processing → resolved → closed
- 不允许回退到之前的状态（前端应控制）

**错误响应**：
- `400 Bad Request`：无效的状态值
- `404 Not Found`：事件不存在

**使用场景**：
- 开始处置事件（pending → processing）
- 完成处置并填写说明（processing → resolved）
- 归档事件（resolved → closed）

---

### 5. 删除安全事件

**接口**：`DELETE /api/security-events/:id`

**权限要求**：`admin`

**路径参数**：
- `id`：事件 ID

**响应**：
- `204 No Content`：删除成功

**错误响应**：
- `403 Forbidden`：权限不足
- `404 Not Found`：事件不存在

**注意**：
- 仅管理员可删除事件
- 删除操作不可恢复
- 建议仅删除测试数据或错误创建的事件

---

## 🔧 前端集成示例

### 示例 1：安全事件列表页面

```tsx
'use client';

import { useEffect, useState } from 'react';

export function SecurityEventsPage() {
  const [events, setEvents] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    severityLevel: '',
    page: 1,
    limit: 20,
  });
  
  const fetchEvents = async () => {
    setLoading(true);
    
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });
    
    const response = await fetch(`/api/security-events?${params}`);
    const data = await response.json();
    
    setEvents(data.data);
    setPagination(data.pagination);
    setLoading(false);
  };
  
  useEffect(() => {
    fetchEvents();
  }, [filters]);
  
  if (loading) return <div>加载中...</div>;
  
  return (
    <div>
      <h1>安全事件</h1>
      
      {/* 筛选器 */}
      <div className="filters">
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">所有状态</option>
          <option value="pending">待处置</option>
          <option value="processing">处置中</option>
          <option value="resolved">已处置</option>
          <option value="closed">已关闭</option>
        </select>
        
        <select
          value={filters.severityLevel}
          onChange={(e) => setFilters({ ...filters, severityLevel: e.target.value })}
        >
          <option value="">所有等级</option>
          <option value="critical">严重</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
      </div>
      
      {/* 事件列表 */}
      <table>
        <thead>
          <tr>
            <th>标题</th>
            <th>类型</th>
            <th>等级</th>
            <th>状态</th>
            <th>创建时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {events.map(event => (
            <tr key={event.id}>
              <td>{event.title}</td>
              <td>{event.eventType}</td>
              <td>
                <span className={`badge ${event.severityLevel}`}>
                  {getSeverityLabel(event.severityLevel)}
                </span>
              </td>
              <td>
                <span className={`badge ${event.status}`}>
                  {getStatusLabel(event.status)}
                </span>
              </td>
              <td>{new Date(event.createdAt).toLocaleString()}</td>
              <td>
                <button onClick={() => viewEvent(event.id)}>查看</button>
                <button onClick={() => updateStatus(event.id)}>更新状态</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* 分页 */}
      {pagination && (
        <div className="pagination">
          <button
            disabled={pagination.page === 1}
            onClick={() => setFilters({ ...filters, page: pagination.page - 1 })}
          >
            上一页
          </button>
          <span>第 {pagination.page} / {pagination.totalPages} 页</span>
          <button
            disabled={pagination.page === pagination.totalPages}
            onClick={() => setFilters({ ...filters, page: pagination.page + 1 })}
          >
            下一页
          </button>
        </div>
      )}
    </div>
  );
}

function getSeverityLabel(level: string) {
  const labels = {
    critical: '严重',
    high: '高',
    medium: '中',
    low: '低',
  };
  return labels[level] || level;
}

function getStatusLabel(status: string) {
  const labels = {
    pending: '待处置',
    processing: '处置中',
    resolved: '已处置',
    closed: '已关闭',
  };
  return labels[status] || status;
}
```

### 示例 2：创建事件表单

```tsx
'use client';

import { useState } from 'react';

export function CreateEventForm() {
  const [formData, setFormData] = useState({
    eventType: '',
    severityLevel: 'medium',
    title: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/security-events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create event');
      }
      
      alert('事件创建成功');
      // 刷新列表或跳转
    } catch (error) {
      alert('创建失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>事件类型:</label>
        <input
          type="text"
          required
          value={formData.eventType}
          onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
          placeholder="如：未授权访问、数据泄露"
        />
      </div>
      
      <div>
        <label>严重等级:</label>
        <select
          value={formData.severityLevel}
          onChange={(e) => setFormData({ ...formData, severityLevel: e.target.value })}
        >
          <option value="critical">严重</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
      </div>
      
      <div>
        <label>标题:</label>
        <input
          type="text"
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
      </div>
      
      <div>
        <label>描述:</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
        />
      </div>
      
      <button type="submit" disabled={loading}>
        {loading ? '创建中...' : '创建'}
      </button>
    </form>
  );
}
```

### 示例 3：更新事件状态

```tsx
'use client';

import { useState } from 'react';

export function UpdateEventStatus({ eventId, currentStatus, onStatusUpdated }) {
  const [newStatus, setNewStatus] = useState(currentStatus);
  const [resolutionNote, setResolutionNote] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch(`/api/security-events/${eventId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          resolutionNote: newStatus === 'resolved' ? resolutionNote : undefined,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update event');
      }
      
      alert('状态更新成功');
      onStatusUpdated?.();
    } catch (error) {
      alert('更新失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>新状态:</label>
        <select
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value)}
          disabled={loading}
        >
          <option value="pending">待处置</option>
          <option value="processing">处置中</option>
          <option value="resolved">已处置</option>
          <option value="closed">已关闭</option>
        </select>
      </div>
      
      {newStatus === 'resolved' && (
        <div>
          <label>处置说明:</label>
          <textarea
            required
            value={resolutionNote}
            onChange={(e) => setResolutionNote(e.target.value)}
            rows={4}
            placeholder="请填写处置过程和结果"
          />
        </div>
      )}
      
      <button type="submit" disabled={loading}>
        {loading ? '更新中...' : '确认更新'}
      </button>
    </form>
  );
}
```

---

## 📊 数据库索引优化

为提升查询性能，建议添加以下索引：

```sql
-- 加速状态筛选
CREATE INDEX idx_security_events_status ON security_events(status);

-- 加速等级筛选
CREATE INDEX idx_security_events_severity ON security_events(severity_level);

-- 加速创建时间排序
CREATE INDEX idx_security_events_created_at ON security_events(created_at DESC);

-- 加速创建人查询
CREATE INDEX idx_security_events_created_by ON security_events(created_by);

-- 复合索引：状态 + 等级
CREATE INDEX idx_security_events_status_severity ON security_events(status, severity_level);
```

---

## ⚠️ 注意事项

1. **状态流转控制**
   - 后端不强制状态流转顺序
   - 前端应根据业务逻辑限制可选状态
   - 建议在 UI 中显示推荐的状态流转路径

2. **处置说明必填**
   - 当状态变为 `resolved` 时，处置说明应为必填
   - 前端和后端都应验证此规则

3. **事件归档**
   - `closed` 状态表示事件已归档
   - 归档后的事件不应再被修改
   - 可考虑添加只读标记

4. **通知机制**
   - 创建高严重等级事件时，可触发通知
   - 状态变更时，可通知相关人员

---

## 🧪 测试用例

### 测试 1：创建事件

```bash
curl -X POST \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "数据泄露",
    "severityLevel": "critical",
    "title": "发现敏感数据外泄",
    "description": "监控系统检测到大量数据下载行为"
  }' \
  http://localhost:3000/api/security-events
```

### 测试 2：更新事件状态

```bash
curl -X PUT \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "resolved",
    "resolutionNote": "已确认是正常业务操作，非恶意行为"
  }' \
  http://localhost:3000/api/security-events/1
```

### 测试 3：筛选待处置事件

```bash
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/security-events?status=pending"
```

---

## 📚 相关文档

- [数据库设计文档](./database-schema.md)
- [认证系统配置文档](./auth-setup.md)

---

## 🚀 下一步

安全事件中心模块完成后，接下来将开发：
1. ✅ **数据库设计与迁移** - 已完成
2. ✅ **认证系统配置** - 已完成
3. ✅ **用户权限管理模块** - 已完成
4. ✅ **数据资产中心模块** - 已完成
5. ✅ **访问行为记录模块** - 已完成
6. ✅ **安全事件中心模块** - 已完成
7. ⏳ **首页态势看板模块** - 数据统计 + 可视化图表

---

**文档版本**: v1.0  
**最后更新**: 2026-05-22  
**维护者**: DataSec 开发团队
