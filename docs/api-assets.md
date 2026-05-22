# 数据资产中心模块 - API 接口文档

## 📋 概述

本模块提供数据资产的完整 CRUD 功能，支持搜索、筛选、敏感等级标记和访问日志自动记录。

**核心功能**：
- 资产列表查询（分页、搜索、筛选）
- 资产创建、编辑、删除
- 敏感等级标记
- 自动访问日志记录

---

## 🔐 权限说明

| 操作 | user | security_admin | admin |
|------|------|----------------|-------|
| 查看自己的资产 | ✅ | ✅ | ✅ |
| 查看所有资产 | ❌ | ✅ | ✅ |
| 创建资产 | ✅ | ✅ | ✅ |
| 编辑资产 | ❌ | ✅ | ✅ |
| 删除资产 | ❌ | ❌ | ✅ |
| 标记敏感等级 | ❌ | ✅ | ✅ |

---

## 📡 API 接口

### 1. 获取资产列表

**接口**：`GET /api/assets`

**权限要求**：已登录

**查询参数**：

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `search` | string | ❌ | 文件名搜索（模糊匹配） |
| `category` | string | ❌ | 分类筛选 |
| `sensitivityLevel` | string | ❌ | 敏感等级筛选（high/medium/low） |
| `department` | string | ❌ | 部门筛选 |
| `page` | number | ❌ | 页码（默认 1） |
| `limit` | number | ❌ | 每页数量（默认 20） |

**响应示例**：
```json
{
  "data": [
    {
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
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

**使用场景**：
- 资产列表页面展示
- 支持分页加载
- 多条件组合筛选

**cURL 示例**：
```bash
# 获取第一页，每页 10 条
curl "http://localhost:3000/api/assets?page=1&limit=10"

# 搜索包含"财务"的资产
curl "http://localhost:3000/api/assets?search=财务"

# 筛选高敏感资产
curl "http://localhost:3000/api/assets?sensitivityLevel=high"

# 组合筛选：财务部门的高敏感资产
curl "http://localhost:3000/api/assets?department=财务部&sensitivityLevel=high"
```

---

### 2. 创建新资产

**接口**：`POST /api/assets`

**权限要求**：已登录

**请求体**：
```json
{
  "fileName": "2026年财务报表.xlsx",
  "category": "财务",
  "sensitivityLevel": "high",
  "department": "财务部",
  "description": "2026年度公司财务报表",
  "fileSize": 2048576,
  "filePath": "/uploads/finance/2026_report.xlsx"
}
```

**字段说明**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `fileName` | string | ✅ | 文件名 |
| `category` | string | ❌ | 分类 |
| `sensitivityLevel` | string | ❌ | 敏感等级（默认 low） |
| `department` | string | ❌ | 所属部门 |
| `description` | string | ❌ | 描述 |
| `fileSize` | number | ❌ | 文件大小（字节） |
| `filePath` | string | ❌ | 文件存储路径 |

**响应示例**（201 Created）：
```json
{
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
```

**自动操作**：
- 自动记录上传日志到 `access_logs` 表
- `ownerId` 自动设置为当前用户 ID

**使用场景**：
- 用户上传文件后创建资产记录
- 批量导入资产

---

### 3. 获取单个资产详情

**接口**：`GET /api/assets/:id`

**权限要求**：已登录

**路径参数**：
- `id`：资产 ID

**响应示例**：
```json
{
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
```

**权限检查**：
- 普通用户只能查看自己拥有的资产
- 安全管理员和管理员可以查看所有资产

**自动操作**：
- 自动记录查看日志到 `access_logs` 表

**错误响应**：
- `404 Not Found`：资产不存在
- `403 Forbidden`：无权查看该资产

---

### 4. 更新资产信息

**接口**：`PUT /api/assets/:id`

**权限要求**：`security_admin` 或更高

**路径参数**：
- `id`：资产 ID

**请求体**：
```json
{
  "fileName": "2026年财务报表_修订版.xlsx",
  "category": "财务",
  "sensitivityLevel": "high",
  "department": "财务部",
  "description": "2026年度公司财务报表（修订版）"
}
```

**响应示例**：
```json
{
  "id": 1,
  "fileName": "2026年财务报表_修订版.xlsx",
  "category": "财务",
  "sensitivityLevel": "high",
  "department": "财务部",
  "ownerId": "usr_abc123",
  "description": "2026年度公司财务报表（修订版）",
  "fileSize": 2048576,
  "filePath": "/uploads/finance/2026_report.xlsx",
  "createdAt": "2026-05-22T10:00:00Z",
  "updatedAt": "2026-05-22T12:00:00Z"
}
```

**自动操作**：
- 自动记录编辑日志到 `access_logs` 表
- 自动更新 `updatedAt` 时间戳

**错误响应**：
- `403 Forbidden`：权限不足
- `404 Not Found`：资产不存在

---

### 5. 删除资产

**接口**：`DELETE /api/assets/:id`

**权限要求**：`admin`

**路径参数**：
- `id`：资产 ID

**响应**：
- `204 No Content`：删除成功

**自动操作**：
- 自动记录删除日志到 `access_logs` 表

**错误响应**：
- `403 Forbidden`：权限不足
- `404 Not Found`：资产不存在

**注意**：
- 删除操作不可恢复
- 建议实现软删除机制（可选）

---

### 6. 标记资产敏感等级

**接口**：`POST /api/assets/:id/mark`

**权限要求**：`security_admin` 或更高

**路径参数**：
- `id`：资产 ID

**请求体**：
```json
{
  "sensitivityLevel": "high"
}
```

**字段说明**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `sensitivityLevel` | string | ✅ | 敏感等级（high/medium/low） |

**响应示例**：
```json
{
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
  "updatedAt": "2026-05-22T13:00:00Z"
}
```

**自动操作**：
- 自动记录标记日志到 `access_logs` 表
- 日志中包含旧等级和新等级信息

**错误响应**：
- `400 Bad Request`：无效的敏感等级
- `403 Forbidden`：权限不足
- `404 Not Found`：资产不存在

**使用场景**：
- 安全管理员审核资产后标记敏感等级
- 批量标记工具

---

## 🔧 前端集成示例

### 示例 1：资产列表页面

```tsx
'use client';

import { useEffect, useState } from 'react';

export function AssetListPage() {
  const [assets, setAssets] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    sensitivityLevel: '',
    department: '',
    page: 1,
    limit: 20,
  });
  
  const fetchAssets = async () => {
    setLoading(true);
    
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });
    
    const response = await fetch(`/api/assets?${params}`);
    const data = await response.json();
    
    setAssets(data.data);
    setPagination(data.pagination);
    setLoading(false);
  };
  
  useEffect(() => {
    fetchAssets();
  }, [filters]);
  
  if (loading) return <div>加载中...</div>;
  
  return (
    <div>
      <h1>数据资产</h1>
      
      {/* 筛选器 */}
      <div className="filters">
        <input
          type="text"
          placeholder="搜索文件名"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        
        <select
          value={filters.sensitivityLevel}
          onChange={(e) => setFilters({ ...filters, sensitivityLevel: e.target.value })}
        >
          <option value="">所有等级</option>
          <option value="high">高敏感</option>
          <option value="medium">中敏感</option>
          <option value="low">低敏感</option>
        </select>
      </div>
      
      {/* 资产列表 */}
      <table>
        <thead>
          <tr>
            <th>文件名</th>
            <th>分类</th>
            <th>敏感等级</th>
            <th>部门</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {assets.map(asset => (
            <tr key={asset.id}>
              <td>{asset.fileName}</td>
              <td>{asset.category}</td>
              <td>
                <span className={`badge ${asset.sensitivityLevel}`}>
                  {asset.sensitivityLevel}
                </span>
              </td>
              <td>{asset.department}</td>
              <td>
                <button onClick={() => viewAsset(asset.id)}>查看</button>
                <button onClick={() => editAsset(asset.id)}>编辑</button>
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
```

### 示例 2：创建资产表单

```tsx
'use client';

import { useState } from 'react';

export function CreateAssetForm() {
  const [formData, setFormData] = useState({
    fileName: '',
    category: '',
    sensitivityLevel: 'low',
    department: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/assets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create asset');
      }
      
      alert('资产创建成功');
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
        <label>文件名:</label>
        <input
          type="text"
          required
          value={formData.fileName}
          onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
        />
      </div>
      
      <div>
        <label>分类:</label>
        <input
          type="text"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
      </div>
      
      <div>
        <label>敏感等级:</label>
        <select
          value={formData.sensitivityLevel}
          onChange={(e) => setFormData({ ...formData, sensitivityLevel: e.target.value })}
        >
          <option value="low">低</option>
          <option value="medium">中</option>
          <option value="high">高</option>
        </select>
      </div>
      
      <div>
        <label>部门:</label>
        <input
          type="text"
          value={formData.department}
          onChange={(e) => setFormData({ ...formData, department: e.target.value })}
        />
      </div>
      
      <div>
        <label>描述:</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>
      
      <button type="submit" disabled={loading}>
        {loading ? '创建中...' : '创建'}
      </button>
    </form>
  );
}
```

### 示例 3：标记敏感等级

```tsx
'use client';

import { useState } from 'react';

export function MarkSensitivityButton({ assetId, currentLevel }) {
  const [newLevel, setNewLevel] = useState(currentLevel);
  const [loading, setLoading] = useState(false);
  
  const handleMark = async () => {
    setLoading(true);
    
    try {
      const response = await fetch(`/api/assets/${assetId}/mark`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sensitivityLevel: newLevel }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to mark sensitivity level');
      }
      
      alert('敏感等级标记成功');
    } catch (error) {
      alert('标记失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      <select
        value={newLevel}
        onChange={(e) => setNewLevel(e.target.value)}
        disabled={loading}
      >
        <option value="low">低敏感</option>
        <option value="medium">中敏感</option>
        <option value="high">高敏感</option>
      </select>
      
      <button onClick={handleMark} disabled={loading}>
        {loading ? '标记中...' : '确认标记'}
      </button>
    </div>
  );
}
```

---

## 📊 数据库索引优化

为提升查询性能，建议添加以下索引：

```sql
-- 加速文件名搜索
CREATE INDEX idx_assets_file_name ON assets(file_name);

-- 加速分类筛选
CREATE INDEX idx_assets_category ON assets(category);

-- 加速敏感等级筛选
CREATE INDEX idx_assets_sensitivity ON assets(sensitivity_level);

-- 加速部门筛选
CREATE INDEX idx_assets_department ON assets(department);

-- 加速所有者查询
CREATE INDEX idx_assets_owner ON assets(owner_id);

-- 加速创建时间排序
CREATE INDEX idx_assets_created_at ON assets(created_at DESC);
```

---

## ⚠️ 注意事项

1. **文件上传处理**
   - 当前 API 仅创建资产记录
   - 实际文件上传需单独实现（可使用 Next.js FormData 或云存储）

2. **权限验证**
   - 所有操作都在后端验证权限
   - 普通用户无法越权访问他人资产

3. **日志记录**
   - 所有操作自动记录到 `access_logs` 表
   - 包括查看、编辑、删除、上传、标记等操作

4. **数据一致性**
   - 删除资产时不会删除相关日志
   - 日志中的 `asset_id` 可能指向已删除的资产

---

## 🧪 测试用例

### 测试 1：创建资产

```bash
curl -X POST \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "fileName": "测试文件.txt",
    "category": "测试",
    "sensitivityLevel": "low",
    "department": "技术部"
  }' \
  http://localhost:3000/api/assets
```

### 测试 2：获取资产列表

```bash
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/assets?page=1&limit=10&search=测试"
```

### 测试 3：标记敏感等级

```bash
curl -X POST \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"sensitivityLevel": "high"}' \
  http://localhost:3000/api/assets/1/mark
```

---

## 📚 相关文档

- [数据库设计文档](./database-schema.md)
- [认证系统配置文档](./auth-setup.md)
- [用户权限管理 API](./api-user-profiles.md)

---

## 🚀 下一步

数据资产中心模块完成后，接下来将开发：
1. ✅ **数据库设计与迁移** - 已完成
2. ✅ **认证系统配置** - 已完成
3. ✅ **用户权限管理模块** - 已完成
4. ✅ **数据资产中心模块** - 已完成
5. ⏳ **访问行为记录模块** - 自动日志记录 + 查询导出
6. ⏳ **安全事件中心模块** - 事件管理 + 状态流转
7. ⏳ **首页态势看板模块** - 数据统计 + 可视化图表

---

**文档版本**: v1.0  
**最后更新**: 2026-05-22  
**维护者**: DataSec 开发团队
