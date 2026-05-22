# 首页态势看板模块 - API 接口文档

## 📋 概述

本模块提供数据安全管理平台的首页态势看板，展示核心指标、可视化图表和最新动态。

**核心功能**：
- 核心指标统计（资产总数、敏感数据量、今日访问次数、待处置事件）
- 敏感等级分布图表
- 部门资产分布图表
- 最新访问记录
- 最新安全事件

---

## 📡 API 接口

### 获取态势看板数据

**接口**：`GET /api/dashboard`

**权限要求**：已登录

**查询参数**：无

**响应示例**：
```json
{
  "metrics": {
    "totalAssets": 150,
    "sensitiveAssets": 45,
    "todayAccessCount": 128,
    "pendingEvents": 5
  },
  "charts": {
    "sensitivityDistribution": [
      { "level": "high", "count": 20 },
      { "level": "medium", "count": 25 },
      { "level": "low", "count": 105 }
    ],
    "departmentDistribution": [
      { "department": "技术部", "count": 50 },
      { "department": "财务部", "count": 35 },
      { "department": "人事部", "count": 30 },
      { "department": "市场部", "count": 25 },
      { "department": "运营部", "count": 10 }
    ]
  },
  "recent": {
    "accessLogs": [
      {
        "id": 1,
        "userId": "usr_abc123",
        "assetId": 1,
        "actionType": "view",
        "ipAddress": "192.168.1.100",
        "timestamp": "2026-05-22T14:30:00Z",
        "asset": {
          "id": 1,
          "fileName": "2026年财务报表.xlsx",
          "sensitivityLevel": "high"
        }
      }
    ],
    "events": [
      {
        "id": 1,
        "eventType": "未授权访问",
        "severityLevel": "high",
        "status": "pending",
        "title": "检测到异常访问行为",
        "createdAt": "2026-05-22T13:00:00Z"
      }
    ]
  }
}
```

**字段说明**：

### metrics（核心指标）
| 字段 | 类型 | 说明 |
|------|------|------|
| `totalAssets` | number | 资产总数 |
| `sensitiveAssets` | number | 敏感数据量（高+中敏感） |
| `todayAccessCount` | number | 今日访问次数 |
| `pendingEvents` | number | 待处置事件数 |

### charts（图表数据）

#### sensitivityDistribution（敏感等级分布）
| 字段 | 类型 | 说明 |
|------|------|------|
| `level` | string | 敏感等级（high/medium/low） |
| `count` | number | 该等级的资产数量 |

#### departmentDistribution（部门资产分布）
| 字段 | 类型 | 说明 |
|------|------|------|
| `department` | string | 部门名称 |
| `count` | number | 该部门的资产数量 |

### recent（最新动态）

#### accessLogs（最新访问记录）
最多返回 5 条，包含关联的资产信息。

#### events（最新安全事件）
最多返回 5 条。

---

## 🔧 前端集成示例

### 完整态势看板页面

**注意**：需要先安装 recharts
```bash
npm install recharts
```

```tsx
'use client';

import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// 颜色配置
const SENSITIVITY_COLORS = {
  high: '#ef4444',    // 红色
  medium: '#f59e0b',  // 橙色
  low: '#10b981',     // 绿色
};

export function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Failed to fetch dashboard data:', error);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>加载中...</div>;
  if (!data) return <div>加载失败</div>;
  
  return (
    <div className="dashboard">
      <h1>安全态势看板</h1>
      
      {/* 核心指标卡片 */}
      <div className="metrics-grid">
        <MetricCard
          title="资产总数"
          value={data.metrics.totalAssets}
          icon="📊"
        />
        <MetricCard
          title="敏感数据量"
          value={data.metrics.sensitiveAssets}
          icon="🔒"
          color="warning"
        />
        <MetricCard
          title="今日访问次数"
          value={data.metrics.todayAccessCount}
          icon="👁️"
        />
        <MetricCard
          title="待处置事件"
          value={data.metrics.pendingEvents}
          icon="⚠️"
          color="danger"
        />
      </div>
      
      {/* 图表区域 */}
      <div className="charts-grid">
        {/* 敏感等级分布饼图 */}
        <div className="chart-card">
          <h2>敏感等级分布</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.charts.sensitivityDistribution}
                dataKey="count"
                nameKey="level"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={({ level, count }) => `${level}: ${count}`}
              >
                {data.charts.sensitivityDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={SENSITIVITY_COLORS[entry.level]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {/* 部门资产分布柱状图 */}
        <div className="chart-card">
          <h2>部门资产分布</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.charts.departmentDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* 最新动态 */}
      <div className="recent-section">
        <div className="recent-card">
          <h2>最新访问记录</h2>
          <table>
            <thead>
              <tr>
                <th>时间</th>
                <th>用户</th>
                <th>资产</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.accessLogs.map(log => (
                <tr key={log.id}>
                  <td>{new Date(log.timestamp).toLocaleString()}</td>
                  <td>{log.userId}</td>
                  <td>{log.asset?.fileName || '-'}</td>
                  <td>{getActionLabel(log.actionType)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="recent-card">
          <h2>最新安全事件</h2>
          <table>
            <thead>
              <tr>
                <th>时间</th>
                <th>标题</th>
                <th>等级</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.events.map(event => (
                <tr key={event.id}>
                  <td>{new Date(event.createdAt).toLocaleString()}</td>
                  <td>{event.title}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// 指标卡片组件
function MetricCard({ title, value, icon, color = 'default' }) {
  const colors = {
    default: 'bg-blue-50 border-blue-200',
    warning: 'bg-yellow-50 border-yellow-200',
    danger: 'bg-red-50 border-red-200',
  };
  
  return (
    <div className={`metric-card ${colors[color]}`}>
      <div className="icon">{icon}</div>
      <div className="content">
        <h3>{title}</h3>
        <p className="value">{value}</p>
      </div>
    </div>
  );
}

// 辅助函数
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

---

## 🎨 CSS 样式示例

```css
.dashboard {
  padding: 2rem;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.metric-card {
  display: flex;
  align-items: center;
  padding: 1.5rem;
  border-radius: 0.5rem;
  border: 2px solid;
}

.metric-card .icon {
  font-size: 2.5rem;
  margin-right: 1rem;
}

.metric-card .content h3 {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0 0 0.5rem 0;
}

.metric-card .value {
  font-size: 2rem;
  font-weight: bold;
  margin: 0;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.chart-card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.chart-card h2 {
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
}

.recent-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
}

.recent-card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.recent-card h2 {
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
}

.badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
}

.badge.high, .badge.critical {
  background: #fee2e2;
  color: #991b1b;
}

.badge.medium {
  background: #fef3c7;
  color: #92400e;
}

.badge.low {
  background: #d1fae5;
  color: #065f46;
}

.badge.pending {
  background: #fef3c7;
  color: #92400e;
}

.badge.processing {
  background: #dbeafe;
  color: #1e40af;
}

.badge.resolved {
  background: #d1fae5;
  color: #065f46;
}

.badge.closed {
  background: #f3f4f6;
  color: #374151;
}
```

---

## 📊 数据更新策略

### 实时性要求

态势看板数据不需要实时更新，建议采用以下策略：

1. **页面加载时获取**：用户进入看板页面时请求一次
2. **定时刷新**：每 5-10 分钟自动刷新一次
3. **手动刷新**：提供刷新按钮供用户主动更新

### 缓存优化

```tsx
'use client';

import { useEffect, useState } from 'react';

export function DashboardPage() {
  const [data, setData] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  
  const fetchData = async () => {
    try {
      const response = await fetch('/api/dashboard');
      const newData = await response.json();
      setData(newData);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };
  
  useEffect(() => {
    // 初始加载
    fetchData();
    
    // 定时刷新（每 5 分钟）
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div>
      <div className="header">
        <h1>安全态势看板</h1>
        {lastUpdate && (
          <span className="last-update">
            最后更新: {lastUpdate.toLocaleTimeString()}
          </span>
        )}
        <button onClick={fetchData}>刷新</button>
      </div>
      
      {/* ... 其余内容 ... */}
    </div>
  );
}
```

---

## ⚠️ 注意事项

1. **性能优化**
   - 聚合查询可能较慢，建议添加数据库索引
   - 考虑使用物化视图缓存统计数据
   - 限制图表数据点数（如部门分布最多显示 Top 10）

2. **权限控制**
   - 普通用户可能只能看到自己的资产统计
   - 可根据用户角色返回不同范围的数据

3. **空数据处理**
   - 当没有数据时，图表应显示友好提示
   - 避免除以零等错误

4. **响应式设计**
   - 确保图表在不同屏幕尺寸下正常显示
   - 使用 ResponsiveContainer 自适应容器大小

---

## 🧪 测试用例

### 测试 1：获取看板数据

```bash
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/dashboard
```

### 测试 2：验证数据结构

```javascript
// 在浏览器控制台测试
fetch('/api/dashboard')
  .then(res => res.json())
  .then(data => {
    console.log('Metrics:', data.metrics);
    console.log('Sensitivity Distribution:', data.charts.sensitivityDistribution);
    console.log('Department Distribution:', data.charts.departmentDistribution);
    console.log('Recent Access Logs:', data.recent.accessLogs.length);
    console.log('Recent Events:', data.recent.events.length);
  });
```

---

## 📚 相关文档

- [数据库设计文档](./database-schema.md)
- [数据资产中心 API](./api-assets.md)
- [访问行为记录 API](./api-access-logs.md)
- [安全事件中心 API](./api-security-events.md)

---

## 🚀 下一步

首页态势看板模块完成后，接下来将进行：
1. ✅ **数据库设计与迁移** - 已完成
2. ✅ **认证系统配置** - 已完成
3. ✅ **用户权限管理模块** - 已完成
4. ✅ **数据资产中心模块** - 已完成
5. ✅ **访问行为记录模块** - 已完成
6. ✅ **安全事件中心模块** - 已完成
7. ✅ **首页态势看板模块** - 已完成
8. ⏳ **整体测试与优化** - 功能验证 + 性能优化

---

**文档版本**: v1.0  
**最后更新**: 2026-05-22  
**维护者**: DataSec 开发团队
