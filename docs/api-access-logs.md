# 访问行为记录模块 - API 接口文档

## 📋 概述

本模块提供访问行为日志的查询、筛选和导出功能。所有对数据资产的操作都会自动记录到 `access_logs` 表。

**核心功能**：
- 自动记录用户操作（查看、下载、编辑、删除、上传、标记）
- 支持多维度筛选（用户、操作类型、时间范围）
- CSV 格式导出
- 分页查询

---

## 🔐 权限说明

| 操作 | user | security_admin | admin |
|------|------|----------------|-------|
| 查看日志 | ❌ | ✅ | ✅ |
| 导出日志 | ❌ | ✅ | ✅ |

**注意**：普通用户无法查看访问日志，仅安全管理员及以上权限可访问。

---

## 📡 API 接口

### 1. 获取访问日志列表

**接口**：`GET /api/access-logs`

**权限要求**：`security_admin` 或更高

**查询参数**：

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `userId` | string | ❌ | 按用户 ID 筛选 |
| `actionType` | string | ❌ | 按操作类型筛选（view/download/edit/delete/upload/mark） |
| `startDate` | string | ❌ | 开始时间（ISO 8601 格式） |
| `endDate` | string | ❌ | 结束时间（ISO 8601 格式） |
| `page` | number | ❌ | 页码（默认 1） |
| `limit` | number | ❌ | 每页数量（默认 50） |

**响应示例**：
```json
{
  "data": [
    {
      "id": 1,
      "userId": "usr_abc123",
      "assetId": 1,
      "actionType": "view",
      "ipAddress": "192.168.1.100",
      "userAgent": "Mozilla/5.0 ...",
      "metadata": null,
      "timestamp": "2026-05-22T10:30:00Z",
      "asset": {
        "id": 1,
        "fileName": "2026年财务报表.xlsx",
        "category": "财务",
        "sensitivityLevel": "high",
        "department": "财务部",
        "ownerId": "usr_abc123",
        "description": "2026年度公司财务报表",
        "fileSize": 2048576,
        "filePath": "/uploads/finance/2026_report.xlsx",
        "createdAt": "2026-05-22T10:00:00Z",
        "updatedAt": "2026-05-22T10:00:00Z"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 1000,
    "totalPages": 20
  }
}
```

**使用场景**：
- 安全审计
- 异常行为检测
- 合规性检查
- 用户行为分析

**cURL 示例**：
```bash
# 获取所有日志
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/access-logs

# 按用户筛选
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/access-logs?userId=usr_abc123"

# 按操作类型筛选
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/access-logs?actionType=view"

# 按时间范围筛选
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/access-logs?startDate=2026-05-01&endDate=2026-05-31"

# 组合筛选
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/access-logs?userId=usr_abc123&actionType=download&startDate=2026-05-01"
```

---

### 2. 导出访问日志为 CSV

**接口**：`POST /api/access-logs`

**权限要求**：`security_admin` 或更高

**查询参数**：
（与 GET 接口相同，用于筛选要导出的数据）

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `userId` | string | ❌ | 按用户 ID 筛选 |
| `actionType` | string | ❌ | 按操作类型筛选 |
| `startDate` | string | ❌ | 开始时间 |
| `endDate` | string | ❌ | 结束时间 |

**请求体**：无

**响应**：
- Content-Type: `text/csv; charset=utf-8`
- Content-Disposition: `attachment; filename="access_logs_2026-05-22.csv"`

**CSV 文件格式**：
```csv
"ID","用户ID","资产ID","文件名","操作类型","IP地址","操作时间"
"1","usr_abc123","1","2026年财务报表.xlsx","view","192.168.1.100","2026-05-22T10:30:00.000Z"
"2","usr_abc123","1","2026年财务报表.xlsx","download","192.168.1.100","2026-05-22T10:35:00.000Z"
```

**使用场景**：
- 离线分析
- 合规报告
- 审计存档
- 数据备份

**cURL 示例**：
```bash
# 导出所有日志
curl -X POST \
  -H "Authorization: Bearer <token>" \
  -o access_logs.csv \
  http://localhost:3000/api/access-logs

# 导出指定用户的日志
curl -X POST \
  -H "Authorization: Bearer <token>" \
  -o user_logs.csv \
  "http://localhost:3000/api/access-logs?userId=usr_abc123"

# 导出指定时间范围的日志
curl -X POST \
  -H "Authorization: Bearer <token>" \
  -o may_logs.csv \
  "http://localhost:3000/api/access-logs?startDate=2026-05-01&endDate=2026-05-31"
```

---

## 🔧 自动日志记录

以下操作会自动记录到 `access_logs` 表：

### 1. 查看资产

**触发位置**：`GET /api/assets/:id`

**记录内容**：
```typescript
await db.insert(accessLogs).values({
  userId: user.id,
  assetId: asset.id,
  actionType: 'view',
  timestamp: new Date(),
});
```

### 2. 上传资产

**触发位置**：`POST /api/assets`

**记录内容**：
```typescript
await db.insert(accessLogs).values({
  userId: user.id,
  assetId: newAsset[0].id,
  actionType: 'upload',
  timestamp: new Date(),
});
```

### 3. 编辑资产

**触发位置**：`PUT /api/assets/:id`

**记录内容**：
```typescript
await db.insert(accessLogs).values({
  userId: user.id,
  assetId: existingAsset.id,
  actionType: 'edit',
  timestamp: new Date(),
});
```

### 4. 删除资产

**触发位置**：`DELETE /api/assets/:id`

**记录内容**：
```typescript
await db.insert(accessLogs).values({
  userId: user.id,
  assetId: existingAsset.id,
  actionType: 'delete',
  timestamp: new Date(),
});
```

### 5. 标记敏感等级

**触发位置**：`POST /api/assets/:id/mark`

**记录内容**：
```typescript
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
```

---

## 🔧 前端集成示例

### 示例 1：访问日志列表页面

```tsx
'use client';

import { useEffect, useState } from 'react';

export function AccessLogsPage() {
  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    userId: '',
    actionType: '',
    startDate: '',
    endDate: '',
    page: 1,
    limit: 50,
  });
  
  const fetchLogs = async () => {
    setLoading(true);
    
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });
    
    const response = await fetch(`/api/access-logs?${params}`);
    const data = await response.json();
    
    setLogs(data.data);
    setPagination(data.pagination);
    setLoading(false);
  };
  
  useEffect(() => {
    fetchLogs();
  }, [filters]);
  
  const handleExport = async () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });
    
    const response = await fetch(`/api/access-logs?${params}`, {
      method: 'POST',
    });
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `access_logs_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };
  
  if (loading) return <div>加载中...</div>;
  
  return (
    <div>
      <h1>访问行为记录</h1>
      
      {/* 筛选器 */}
      <div className="filters">
        <input
          type="text"
          placeholder="用户 ID"
          value={filters.userId}
          onChange={(e) => setFilters({ ...filters, userId: e.target.value })}
        />
        
        <select
          value={filters.actionType}
          onChange={(e) => setFilters({ ...filters, actionType: e.target.value })}
        >
          <option value="">所有操作</option>
          <option value="view">查看</option>
          <option value="download">下载</option>
          <option value="edit">编辑</option>
          <option value="delete">删除</option>
          <option value="upload">上传</option>
          <option value="mark">标记</option>
        </select>
        
        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
        />
        
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
        />
        
        <button onClick={handleExport}>导出 CSV</button>
      </div>
      
      {/* 日志列表 */}
      <table>
        <thead>
          <tr>
            <th>时间</th>
            <th>用户</th>
            <th>资产</th>
            <th>操作</th>
            <th>IP 地址</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(log => (
            <tr key={log.id}>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
              <td>{log.userId}</td>
              <td>{log.asset?.fileName || '-'}</td>
              <td>
                <span className={`badge ${log.actionType}`}>
                  {getActionLabel(log.actionType)}
                </span>
              </td>
              <td>{log.ipAddress || '-'}</td>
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

function getActionLabel(actionType: string) {
  const labels = {
    view: '查看',
    download: '下载',
    edit: '编辑',
    delete: '删除',
    upload: '上传',
    mark: '标记',
  };
  return labels[actionType] || actionType;
}
```

### 示例 2：用户行为统计卡片

```tsx
'use client';

import { useEffect, useState } from 'react';

export function UserActivityStats({ userId }) {
  const [stats, setStats] = useState(null);
  
  useEffect(() => {
    fetch(`/api/access-logs?userId=${userId}&limit=1000`)
      .then(res => res.json())
      .then(data => {
        // 统计各操作类型的数量
        const actionCounts = {};
        data.data.forEach(log => {
          actionCounts[log.actionType] = (actionCounts[log.actionType] || 0) + 1;
        });
        setStats(actionCounts);
      });
  }, [userId]);
  
  if (!stats) return <div>加载中...</div>;
  
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <h3>查看</h3>
        <p>{stats.view || 0}</p>
      </div>
      <div className="stat-card">
        <h3>下载</h3>
        <p>{stats.download || 0}</p>
      </div>
      <div className="stat-card">
        <h3>编辑</h3>
        <p>{stats.edit || 0}</p>
      </div>
      <div className="stat-card">
        <h3>上传</h3>
        <p>{stats.upload || 0}</p>
      </div>
    </div>
  );
}
```

---

## 📊 数据库索引优化

为提升查询性能，建议添加以下索引：

```sql
-- 加速用户筛选
CREATE INDEX idx_access_logs_user_id ON access_logs(user_id);

-- 加速操作类型筛选
CREATE INDEX idx_access_logs_action_type ON access_logs(action_type);

-- 加速时间范围查询
CREATE INDEX idx_access_logs_timestamp ON access_logs(timestamp DESC);

-- 加速资产筛选
CREATE INDEX idx_access_logs_asset_id ON access_logs(asset_id);

-- 复合索引：用户 + 时间
CREATE INDEX idx_access_logs_user_timestamp ON access_logs(user_id, timestamp DESC);
```

---

## ⚠️ 注意事项

1. **隐私保护**
   - `ipAddress` 和 `userAgent` 可能包含敏感信息
   - 考虑对 IP 地址进行脱敏处理（如：192.168.1.xxx）

2. **日志保留策略**
   - 建议定期归档历史日志
   - 保留最近 6 个月的详细日志
   - 更早的日志可聚合统计后删除

3. **性能优化**
   - 大量日志时使用分页查询
   - 避免一次性加载所有日志
   - 导出功能应限制最大导出数量

4. **元数据存储**
   - `metadata` 字段存储 JSON 字符串
   - 可用于记录额外信息（如标记前后的等级变化）

---

## 🧪 测试用例

### 测试 1：获取所有日志

```bash
curl -H "Authorization: Bearer <admin_token>" \
  http://localhost:3000/api/access-logs?page=1&limit=10
```

### 测试 2：按用户筛选

```bash
curl -H "Authorization: Bearer <admin_token>" \
  "http://localhost:3000/api/access-logs?userId=usr_abc123"
```

### 测试 3：导出日志

```bash
curl -X POST \
  -H "Authorization: Bearer <admin_token>" \
  -o logs.csv \
  "http://localhost:3000/api/access-logs?startDate=2026-05-01&endDate=2026-05-31"
```

---

## 📚 相关文档

- [数据库设计文档](./database-schema.md)
- [数据资产中心 API](./api-assets.md)

---

## 🚀 下一步

访问行为记录模块完成后，接下来将开发：
1. ✅ **数据库设计与迁移** - 已完成
2. ✅ **认证系统配置** - 已完成
3. ✅ **用户权限管理模块** - 已完成
4. ✅ **数据资产中心模块** - 已完成
5. ✅ **访问行为记录模块** - 已完成
6. ⏳ **安全事件中心模块** - 事件管理 + 状态流转
7. ⏳ **首页态势看板模块** - 数据统计 + 可视化图表

---

**文档版本**: v1.0  
**最后更新**: 2026-05-22  
**维护者**: DataSec 开发团队
