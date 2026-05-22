# 数据库设计文档

## 📊 概述

本文档描述数据安全管理平台的数据库表结构设计，包含所有核心业务表、枚举类型和关系定义。

**技术栈**：
- 数据库：Neon PostgreSQL (Serverless)
- ORM：Drizzle ORM
- 认证：Neon Auth (`neon_auth.users_sync`)

---

## 🗂️ 枚举类型

### 1. sensitivity_level（敏感等级）

| 值 | 说明 |
|----|------|
| `high` | 高敏感 |
| `medium` | 中敏感 |
| `low` | 低敏感 |

**使用场景**：数据资产敏感等级标记

### 2. action_type（操作类型）

| 值 | 说明 |
|----|------|
| `view` | 查看 |
| `download` | 下载 |
| `edit` | 编辑 |
| `delete` | 删除 |
| `upload` | 上传 |
| `mark` | 标记等级 |

**使用场景**：访问行为日志记录

### 3. event_status（事件状态）

| 值 | 说明 |
|----|------|
| `pending` | 待处置 |
| `processing` | 处置中 |
| `resolved` | 已处置 |
| `closed` | 已关闭 |

**使用场景**：安全事件状态流转

### 4. event_severity（事件等级）

| 值 | 说明 |
|----|------|
| `critical` | 严重 |
| `high` | 高 |
| `medium` | 中 |
| `low` | 低 |

**使用场景**：安全事件严重程度

### 5. user_role（用户角色）

| 值 | 说明 | 权限范围 |
|----|------|---------|
| `admin` | 系统管理员 | 所有权限 |
| `security_admin` | 安全管理员 | 查看资产、处置事件、查看报表 |
| `user` | 普通用户 | 仅查看有权限数据、上传文件 |

**使用场景**：RBAC 权限控制

---

## 📋 数据表结构

### 1. user_profiles（用户档案表）

**用途**：扩展 Neon Auth 用户信息，存储业务相关的角色和部门信息

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `user_id` | TEXT | PRIMARY KEY | 关联 `neon_auth.users_sync.id` |
| `role` | user_role | DEFAULT 'user' | 用户角色 |
| `department` | VARCHAR(100) | - | 所属部门 |
| `avatar` | TEXT | - | 头像 URL |
| `phone` | VARCHAR(20) | - | 手机号 |
| `created_at` | TIMESTAMP | DEFAULT now() | 创建时间 |
| `updated_at` | TIMESTAMP | DEFAULT now() | 更新时间 |

**关系**：
- 一对一关联 `neon_auth.users_sync`（通过 `user_id`）

**示例数据**：
```json
{
  "user_id": "usr_abc123",
  "role": "admin",
  "department": "技术部",
  "avatar": "https://example.com/avatar.jpg",
  "phone": "13800138000",
  "created_at": "2026-05-22T10:00:00Z",
  "updated_at": "2026-05-22T10:00:00Z"
}
```

---

### 2. assets（数据资产表）

**用途**：存储企业数据资产信息，支持敏感等级标记和分类管理

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `id` | SERIAL | PRIMARY KEY | 资产 ID |
| `file_name` | VARCHAR(255) | NOT NULL | 文件名 |
| `category` | VARCHAR(100) | - | 分类（如：财务、人事、技术） |
| `sensitivity_level` | sensitivity_level | DEFAULT 'low' | 敏感等级 |
| `department` | VARCHAR(100) | - | 所属部门 |
| `owner_id` | TEXT | - | 所有者 ID（关联 neon_auth.users_sync.id） |
| `description` | TEXT | - | 资产描述 |
| `file_size` | INTEGER | - | 文件大小（字节） |
| `file_path` | TEXT | - | 文件存储路径 |
| `created_at` | TIMESTAMP | DEFAULT now() | 创建时间 |
| `updated_at` | TIMESTAMP | DEFAULT now() | 更新时间 |

**索引建议**：
```sql
CREATE INDEX idx_assets_owner ON assets(owner_id);
CREATE INDEX idx_assets_category ON assets(category);
CREATE INDEX idx_assets_sensitivity ON assets(sensitivity_level);
CREATE INDEX idx_assets_department ON assets(department);
```

**示例数据**：
```json
{
  "id": 1,
  "file_name": "2026年财务报表.xlsx",
  "category": "财务",
  "sensitivity_level": "high",
  "department": "财务部",
  "owner_id": "usr_abc123",
  "description": "2026年度公司财务报表",
  "file_size": 2048576,
  "file_path": "/uploads/finance/2026_report.xlsx",
  "created_at": "2026-05-22T10:00:00Z",
  "updated_at": "2026-05-22T10:00:00Z"
}
```

---

### 3. access_logs（访问行为日志表）

**用途**：自动记录用户对数据资产的所有操作行为

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `id` | SERIAL | PRIMARY KEY | 日志 ID |
| `user_id` | TEXT | NOT NULL | 操作用户 ID（关联 neon_auth.users_sync.id） |
| `asset_id` | INTEGER | FOREIGN KEY → assets.id | 操作的资产 ID |
| `action_type` | action_type | NOT NULL | 操作类型 |
| `ip_address` | VARCHAR(45) | - | IP 地址 |
| `user_agent` | TEXT | - | 用户代理字符串 |
| `metadata` | TEXT | - | 额外元数据（JSON 格式） |
| `timestamp` | TIMESTAMP | DEFAULT now() | 操作时间 |

**外键约束**：
- `asset_id` → `assets.id`（ON DELETE NO ACTION）

**索引建议**：
```sql
CREATE INDEX idx_access_logs_user ON access_logs(user_id);
CREATE INDEX idx_access_logs_asset ON access_logs(asset_id);
CREATE INDEX idx_access_logs_timestamp ON access_logs(timestamp);
CREATE INDEX idx_access_logs_action ON access_logs(action_type);
```

**示例数据**：
```json
{
  "id": 1,
  "user_id": "usr_abc123",
  "asset_id": 1,
  "action_type": "view",
  "ip_address": "192.168.1.100",
  "user_agent": "Mozilla/5.0 ...",
  "metadata": "{\"duration\": 30, \"page\": 1}",
  "timestamp": "2026-05-22T10:30:00Z"
}
```

---

### 4. security_events（安全事件表）

**用途**：记录和跟踪数据安全事件的处理流程

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| `id` | SERIAL | PRIMARY KEY | 事件 ID |
| `event_type` | VARCHAR(100) | NOT NULL | 事件类型（如：未授权访问、数据泄露） |
| `severity_level` | event_severity | NOT NULL | 事件等级 |
| `status` | event_status | DEFAULT 'pending' | 事件状态 |
| `title` | VARCHAR(255) | NOT NULL | 事件标题 |
| `description` | TEXT | - | 事件描述 |
| `resolution_note` | TEXT | - | 处置说明 |
| `created_by` | TEXT | - | 创建人 ID（关联 neon_auth.users_sync.id） |
| `resolved_by` | TEXT | - | 处置人 ID（关联 neon_auth.users_sync.id） |
| `resolved_at` | TIMESTAMP | - | 处置时间 |
| `created_at` | TIMESTAMP | DEFAULT now() | 创建时间 |
| `updated_at` | TIMESTAMP | DEFAULT now() | 更新时间 |

**索引建议**：
```sql
CREATE INDEX idx_security_events_status ON security_events(status);
CREATE INDEX idx_security_events_severity ON security_events(severity_level);
CREATE INDEX idx_security_events_created_by ON security_events(created_by);
CREATE INDEX idx_security_events_created_at ON security_events(created_at);
```

**示例数据**：
```json
{
  "id": 1,
  "event_type": "未授权访问",
  "severity_level": "high",
  "status": "processing",
  "title": "检测到异常访问行为",
  "description": "用户 usr_xyz789 尝试访问高敏感资产但未获授权",
  "resolution_note": null,
  "created_by": "usr_admin001",
  "resolved_by": null,
  "resolved_at": null,
  "created_at": "2026-05-22T11:00:00Z",
  "updated_at": "2026-05-22T11:00:00Z"
}
```

---

## 🔗 表关系图

```mermaid
erDiagram
    neon_auth_users_sync ||--o| user_profiles : "1:1"
    neon_auth_users_sync ||--o{ assets : "owns"
    neon_auth_users_sync ||--o{ access_logs : "performs"
    neon_auth_users_sync ||--o{ security_events : "creates/resolves"
    assets ||--o{ access_logs : "logged"
    
    neon_auth_users_sync {
        text id PK
        text name
        text email
        jsonb raw_json
        timestamp deleted_at
    }
    
    user_profiles {
        text user_id PK,FK
        user_role role
        varchar department
        text avatar
        varchar phone
        timestamp created_at
        timestamp updated_at
    }
    
    assets {
        serial id PK
        varchar file_name
        varchar category
        sensitivity_level sensitivity_level
        varchar department
        text owner_id FK
        text description
        integer file_size
        text file_path
        timestamp created_at
        timestamp updated_at
    }
    
    access_logs {
        serial id PK
        text user_id FK
        integer asset_id FK
        action_type action_type
        varchar ip_address
        text user_agent
        text metadata
        timestamp timestamp
    }
    
    security_events {
        serial id PK
        varchar event_type
        event_severity severity_level
        event_status status
        varchar title
        text description
        text resolution_note
        text created_by FK
        text resolved_by FK
        timestamp resolved_at
        timestamp created_at
        timestamp updated_at
    }
```

---

## 📝 数据库迁移

### 迁移文件位置
`drizzle/0001_remarkable_old_lace.sql`

### 执行迁移

```bash
# 生成迁移文件
npx drizzle-kit generate

# 应用迁移到数据库
npx drizzle-kit push
```

### 回滚迁移

如需回滚，手动执行 SQL 回滚语句或重新生成迁移文件。

---

## 🔐 安全注意事项

1. **不修改 `neon_auth.users_sync` 表结构**
   - 该表由 Neon Auth 系统管理
   - 通过外键关联而非直接修改

2. **敏感数据保护**
   - `access_logs.metadata` 可能包含敏感信息，需加密存储
   - 考虑对 `user_profiles.phone` 等字段进行脱敏处理

3. **权限控制**
   - 所有涉及用户 ID 的查询需验证当前用户权限
   - 普通用户只能查看自己创建或有权限的资产

4. **日志保留策略**
   - 建议定期归档 `access_logs` 表的历史数据
   - 保留最近 6 个月的详细日志，更早的日志可聚合统计

---

## 📊 常用查询示例

### 1. 获取用户及其角色信息

```sql
SELECT 
  u.id,
  u.name,
  u.email,
  p.role,
  p.department
FROM neon_auth.users_sync u
LEFT JOIN user_profiles p ON u.id = p.user_id
WHERE u.deleted_at IS NULL;
```

### 2. 统计各部门资产数量

```sql
SELECT 
  department,
  COUNT(*) as asset_count,
  SUM(CASE WHEN sensitivity_level = 'high' THEN 1 ELSE 0 END) as high_sensitivity_count
FROM assets
GROUP BY department;
```

### 3. 查询某用户的最新访问记录

```sql
SELECT 
  al.*,
  a.file_name,
  a.sensitivity_level
FROM access_logs al
LEFT JOIN assets a ON al.asset_id = a.id
WHERE al.user_id = 'usr_abc123'
ORDER BY al.timestamp DESC
LIMIT 10;
```

### 4. 统计今日安全事件

```sql
SELECT 
  status,
  severity_level,
  COUNT(*) as count
FROM security_events
WHERE DATE(created_at) = CURRENT_DATE
GROUP BY status, severity_level;
```

---

## 🚀 下一步

数据库设计完成后，接下来将开发：
1. ✅ **认证系统配置** - 集成 Neon Auth + Stack Auth SDK
2. ⏳ **用户权限管理模块** - RBAC 角色控制 + 中间件
3. ⏳ **数据资产中心模块** - CRUD API + 前端页面
4. ⏳ **访问行为记录模块** - 自动日志记录 + 查询导出
5. ⏳ **安全事件中心模块** - 事件管理 + 状态流转
6. ⏳ **首页态势看板模块** - 数据统计 + 可视化图表

---

**文档版本**: v1.0  
**最后更新**: 2026-05-22  
**维护者**: DataSec 开发团队
