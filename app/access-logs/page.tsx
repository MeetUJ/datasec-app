'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Download, Search, Filter } from 'lucide-react';

const FILTER_ALL = 'all';

// 定义访问日志类型
interface AccessLog {
  id: number;
  userId: string;
  assetId: number | null;
  actionType: 'view' | 'download' | 'edit' | 'delete' | 'upload' | 'mark';
  ipAddress: string | null;
  userAgent: string | null;
  metadata: string | null;
  timestamp: string;
  asset?: {
    id: number;
    fileName: string;
    category: string;
    sensitivityLevel: string;
    department: string;
  };
}

// 定义分页信息
interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default function AccessLogsPage() {
  const [logs, setLogs] = useState<AccessLog[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState(FILTER_ALL);
  const [assetFilter, setAssetFilter] = useState('');
  const [page, setPage] = useState(1);
  
  // 获取访问日志列表
  const fetchLogs = async () => {
    setLoading(true);
    
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (actionFilter !== FILTER_ALL) params.append('actionType', actionFilter);
      if (assetFilter) params.append('assetId', assetFilter);
      params.append('page', page.toString());
      params.append('limit', '10');
      
      const response = await fetch(`/api/access-logs?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch access logs');
      }
      
      const data = await response.json();
      setLogs(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error fetching access logs:', error);
    } finally {
      setLoading(false);
    }
  };

  // 初始化加载数据
  useEffect(() => {
    fetchLogs();
  }, [page, searchTerm, actionFilter, assetFilter]);

  // 处理搜索
  const handleSearch = () => {
    setPage(1); // 重置到第一页
    fetchLogs();
  };

  // 处理筛选变化
  const handleFilterChange = (filterType: string, value: string) => {
    setPage(1); // 重置到第一页
    switch (filterType) {
      case 'action':
        setActionFilter(value);
        break;
      case 'asset':
        setAssetFilter(value);
        break;
    }
  };

  // 处理分页
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && (!pagination || newPage <= pagination.totalPages)) {
      setPage(newPage);
    }
  };

  // 导出CSV
  const exportToCSV = async () => {
    try {
      const response = await fetch('/api/access-logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filters: {
            search: searchTerm,
            actionType: actionFilter !== FILTER_ALL ? actionFilter : undefined,
            assetId: assetFilter,
          }
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to export logs');
      }
      
      // 获取CSV数据
      const csvData = await response.text();
      
      // 创建下载链接
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `access_logs_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error exporting logs:', error);
      alert('导出失败');
    }
  };

  // 获取操作类型标签颜色
  const getActionBadgeColor = (action: string) => {
    switch (action) {
      case 'view':
        return 'secondary';
      case 'download':
        return 'default';
      case 'edit':
        return 'outline';
      case 'delete':
        return 'destructive';
      case 'upload':
        return 'default';
      case 'mark':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  // 获取操作类型显示文本
  const getActionLabel = (action: string) => {
    switch (action) {
      case 'view':
        return '查看';
      case 'download':
        return '下载';
      case 'edit':
        return '编辑';
      case 'delete':
        return '删除';
      case 'upload':
        return '上传';
      case 'mark':
        return '标记';
      default:
        return action;
    }
  };

  // 格式化日期时间
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN');
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">访问行为记录</h1>
        <Button onClick={exportToCSV}>
          <Download className="mr-2 h-4 w-4" />
          导出CSV
        </Button>
      </div>

      {/* 搜索和筛选区域 */}
      <Card className="mb-6 bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">搜索与筛选</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="search" className="text-slate-300">搜索用户或资产</Label>
              <div className="flex mt-1">
                <Input
                  id="search"
                  placeholder="输入用户名或文件名关键词..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="bg-slate-700 border-slate-600 text-white"
                />
                <Button onClick={handleSearch} className="ml-2">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div>
              <Label className="text-slate-300">操作类型</Label>
              <Select value={actionFilter} onValueChange={(value) => handleFilterChange('action', value)}>
                <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="选择操作类型" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value={FILTER_ALL}>全部操作</SelectItem>
                  <SelectItem value="view">查看</SelectItem>
                  <SelectItem value="download">下载</SelectItem>
                  <SelectItem value="edit">编辑</SelectItem>
                  <SelectItem value="delete">删除</SelectItem>
                  <SelectItem value="upload">上传</SelectItem>
                  <SelectItem value="mark">标记</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="text-slate-300">资产ID</Label>
              <Input
                placeholder="输入资产ID"
                value={assetFilter}
                onChange={(e) => handleFilterChange('asset', e.target.value)}
                className="mt-1 bg-slate-700 border-slate-600 text-white"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 访问日志列表 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">访问日志列表</CardTitle>
          <CardDescription className="text-slate-400">
            共 {pagination?.total || 0} 条记录，第 {pagination?.page || 1} / {pagination?.totalPages || 1} 页
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <p className="text-slate-400">加载中...</p>
            </div>
          ) : logs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-400">暂无访问日志数据</p>
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700">
                    <TableHead className="text-slate-300">用户ID</TableHead>
                    <TableHead className="text-slate-300">资产</TableHead>
                    <TableHead className="text-slate-300">操作类型</TableHead>
                    <TableHead className="text-slate-300">IP地址</TableHead>
                    <TableHead className="text-slate-300">时间</TableHead>
                    <TableHead className="text-slate-300">详情</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.map((log) => (
                    <TableRow key={log.id} className="border-slate-700">
                      <TableCell className="font-medium text-white">{log.userId}</TableCell>
                      <TableCell className="text-slate-300">
                        {log.asset ? (
                          <div>
                            <div>{log.asset.fileName}</div>
                            <div className="text-xs text-slate-500">
                              {log.asset.category} - {log.asset.department}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-500">N/A</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getActionBadgeColor(log.actionType)}>
                          {getActionLabel(log.actionType)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-300">{log.ipAddress || 'N/A'}</TableCell>
                      <TableCell className="text-slate-300">
                        {formatDateTime(log.timestamp)}
                      </TableCell>
                      <TableCell className="text-slate-300">
                        {log.userAgent ? (
                          <div className="max-w-xs truncate" title={log.userAgent}>
                            {log.userAgent}
                          </div>
                        ) : (
                          'N/A'
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* 分页控件 */}
              {pagination && pagination.totalPages > 1 && (
                <div className="flex justify-center mt-6 space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                    className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                  >
                    上一页
                  </Button>
                  
                  <span className="flex items-center px-4 py-2 bg-slate-700 rounded-md text-white">
                    第 {page} / {pagination.totalPages} 页
                  </span>
                  
                  <Button
                    variant="outline"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === pagination.totalPages}
                    className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                  >
                    下一页
                  </Button>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}