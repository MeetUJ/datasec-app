'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Plus, Eye, Edit, Trash2 } from 'lucide-react';

const FILTER_ALL = 'all';

// 定义安全事件类型
interface SecurityEvent {
  id: number;
  eventType: string;
  severityLevel: 'critical' | 'high' | 'medium' | 'low';
  status: 'pending' | 'processing' | 'resolved' | 'closed';
  title: string;
  description: string;
  resolutionNote: string | null;
  createdBy: string;
  resolvedBy: string | null;
  resolvedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// 定义分页信息
interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default function SecurityEventsPage() {
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(FILTER_ALL);
  const [severityFilter, setSeverityFilter] = useState(FILTER_ALL);
  const [page, setPage] = useState(1);
  
  // 表单状态
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<SecurityEvent | null>(null);
  const [formData, setFormData] = useState({
    eventType: '',
    severityLevel: 'medium' as 'critical' | 'high' | 'medium' | 'low',
    title: '',
    description: '',
  });
  
  const [updateData, setUpdateData] = useState({
    status: '' as 'pending' | 'processing' | 'resolved' | 'closed',
    resolutionNote: '',
  });

  // 获取安全事件列表
  const fetchEvents = async () => {
    setLoading(true);
    
    try {
      const params = new URLSearchParams();
      if (statusFilter !== FILTER_ALL) params.append('status', statusFilter);
      if (severityFilter !== FILTER_ALL) params.append('severityLevel', severityFilter);
      params.append('page', page.toString());
      params.append('limit', '10');
      
      const response = await fetch(`/api/security-events?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch security events');
      }
      
      const data = await response.json();
      setEvents(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error fetching security events:', error);
    } finally {
      setLoading(false);
    }
  };

  // 初始化加载数据
  useEffect(() => {
    fetchEvents();
  }, [page, statusFilter, severityFilter]);

  // 处理筛选变化
  const handleFilterChange = (filterType: string, value: string) => {
    setPage(1); // 重置到第一页
    switch (filterType) {
      case 'status':
        setStatusFilter(value);
        break;
      case 'severity':
        setSeverityFilter(value);
        break;
    }
  };

  // 处理分页
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && (!pagination || newPage <= pagination.totalPages)) {
      setPage(newPage);
    }
  };

  // 打开创建对话框
  const openCreateDialog = () => {
    setFormData({
      eventType: '',
      severityLevel: 'medium',
      title: '',
      description: '',
    });
    setIsCreateDialogOpen(true);
  };

  // 打开查看对话框
  const openViewDialog = (event: SecurityEvent) => {
    setCurrentEvent(event);
    setIsViewDialogOpen(true);
  };

  // 打开编辑对话框
  const openEditDialog = (event: SecurityEvent) => {
    setCurrentEvent(event);
    setUpdateData({
      status: event.status,
      resolutionNote: event.resolutionNote || '',
    });
    setIsEditDialogOpen(true);
  };

  // 创建事件
  const createEvent = async () => {
    try {
      const response = await fetch('/api/security-events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create event');
      }
      
      setIsCreateDialogOpen(false);
      fetchEvents(); // 刷新列表
    } catch (error) {
      console.error('Error creating event:', error);
      alert('创建事件失败');
    }
  };

  // 更新事件状态
  const updateEvent = async () => {
    if (!currentEvent) return;
    
    try {
      const response = await fetch(`/api/security-events/${currentEvent.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update event');
      }
      
      setIsEditDialogOpen(false);
      fetchEvents(); // 刷新列表
    } catch (error) {
      console.error('Error updating event:', error);
      alert('更新事件失败');
    }
  };

  // 删除事件
  const deleteEvent = async (id: number) => {
    if (!confirm('确定要删除这个安全事件吗？此操作不可恢复。')) {
      return;
    }
    
    try {
      const response = await fetch(`/api/security-events/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete event');
      }
      
      fetchEvents(); // 刷新列表
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('删除事件失败');
    }
  };

  // 获取严重等级标签颜色
  const getSeverityBadgeColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'destructive';
      case 'high':
        return 'default';
      case 'medium':
        return 'secondary';
      case 'low':
        return 'outline';
      default:
        return 'outline';
    }
  };

  // 获取严重等级显示文本
  const getSeverityLabel = (level: string) => {
    switch (level) {
      case 'critical':
        return '严重';
      case 'high':
        return '高';
      case 'medium':
        return '中';
      case 'low':
        return '低';
      default:
        return level;
    }
  };

  // 获取状态标签颜色
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'destructive';
      case 'processing':
        return 'default';
      case 'resolved':
        return 'secondary';
      case 'closed':
        return 'outline';
      default:
        return 'outline';
    }
  };

  // 获取状态显示文本
  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return '待处置';
      case 'processing':
        return '处置中';
      case 'resolved':
        return '已处置';
      case 'closed':
        return '已关闭';
      default:
        return status;
    }
  };

  // 格式化日期时间
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN');
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">安全事件中心</h1>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          新建事件
        </Button>
      </div>

      {/* 筛选区域 */}
      <Card className="mb-6 bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">筛选条件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-slate-300">事件状态</Label>
              <Select value={statusFilter} onValueChange={(value) => handleFilterChange('status', value)}>
                <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="选择状态" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value={FILTER_ALL}>全部状态</SelectItem>
                  <SelectItem value="pending">待处置</SelectItem>
                  <SelectItem value="processing">处置中</SelectItem>
                  <SelectItem value="resolved">已处置</SelectItem>
                  <SelectItem value="closed">已关闭</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="text-slate-300">严重等级</Label>
              <Select value={severityFilter} onValueChange={(value) => handleFilterChange('severity', value)}>
                <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="选择等级" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value={FILTER_ALL}>全部等级</SelectItem>
                  <SelectItem value="critical">严重</SelectItem>
                  <SelectItem value="high">高</SelectItem>
                  <SelectItem value="medium">中</SelectItem>
                  <SelectItem value="low">低</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 安全事件列表 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">安全事件列表</CardTitle>
          <CardDescription className="text-slate-400">
            共 {pagination?.total || 0} 个事件，第 {pagination?.page || 1} / {pagination?.totalPages || 1} 页
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <p className="text-slate-400">加载中...</p>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-400">暂无安全事件数据</p>
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700">
                    <TableHead className="text-slate-300">标题</TableHead>
                    <TableHead className="text-slate-300">类型</TableHead>
                    <TableHead className="text-slate-300">严重等级</TableHead>
                    <TableHead className="text-slate-300">状态</TableHead>
                    <TableHead className="text-slate-300">创建时间</TableHead>
                    <TableHead className="text-slate-300">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.map((event) => (
                    <TableRow key={event.id} className="border-slate-700">
                      <TableCell className="font-medium text-white">{event.title}</TableCell>
                      <TableCell className="text-slate-300">{event.eventType}</TableCell>
                      <TableCell>
                        <Badge variant={getSeverityBadgeColor(event.severityLevel)}>
                          {getSeverityLabel(event.severityLevel)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeColor(event.status)}>
                          {getStatusLabel(event.status)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-300">
                        {formatDateTime(event.createdAt)}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm" onClick={() => openViewDialog(event)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => openEditDialog(event)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => deleteEvent(event.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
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

      {/* 创建事件对话框 */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>创建新安全事件</DialogTitle>
            <DialogDescription className="text-slate-400">
              填写以下信息以创建新的安全事件
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right text-slate-300">
                标题
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
                required
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="eventType" className="text-right text-slate-300">
                事件类型
              </Label>
              <Input
                id="eventType"
                value={formData.eventType}
                onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
                required
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="severityLevel" className="text-right text-slate-300">
                严重等级
              </Label>
              <Select 
                value={formData.severityLevel} 
                onValueChange={(value: 'critical' | 'high' | 'medium' | 'low') => 
                  setFormData({...formData, severityLevel: value})
                }
              >
                <SelectTrigger className="col-span-3 bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="critical">严重</SelectItem>
                  <SelectItem value="high">高</SelectItem>
                  <SelectItem value="medium">中</SelectItem>
                  <SelectItem value="low">低</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right text-slate-300">
                描述
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
                rows={4}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)} className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
              取消
            </Button>
            <Button onClick={createEvent} className="bg-blue-600 hover:bg-blue-700">
              创建
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 查看事件详情对话框 */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-3xl">
          <DialogHeader>
            <DialogTitle>事件详情</DialogTitle>
            <DialogDescription className="text-slate-400">
              {currentEvent?.title}
            </DialogDescription>
          </DialogHeader>
          
          {currentEvent && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-400">事件ID</Label>
                  <p className="text-white">{currentEvent.id}</p>
                </div>
                <div>
                  <Label className="text-slate-400">事件类型</Label>
                  <p className="text-white">{currentEvent.eventType}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-400">严重等级</Label>
                  <div>
                    <Badge variant={getSeverityBadgeColor(currentEvent.severityLevel)}>
                      {getSeverityLabel(currentEvent.severityLevel)}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-slate-400">状态</Label>
                  <div>
                    <Badge variant={getStatusBadgeColor(currentEvent.status)}>
                      {getStatusLabel(currentEvent.status)}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div>
                <Label className="text-slate-400">描述</Label>
                <p className="text-white mt-1 whitespace-pre-wrap">{currentEvent.description}</p>
              </div>
              
              {currentEvent.resolutionNote && (
                <div>
                  <Label className="text-slate-400">处置说明</Label>
                  <p className="text-white mt-1 whitespace-pre-wrap">{currentEvent.resolutionNote}</p>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-slate-400">创建人</Label>
                  <p className="text-white">{currentEvent.createdBy}</p>
                </div>
                <div>
                  <Label className="text-slate-400">创建时间</Label>
                  <p className="text-white">{formatDateTime(currentEvent.createdAt)}</p>
                </div>
              </div>
              
              {currentEvent.resolvedBy && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-slate-400">处置人</Label>
                    <p className="text-white">{currentEvent.resolvedBy}</p>
                  </div>
                  <div>
                    <Label className="text-slate-400">处置时间</Label>
                    <p className="text-white">{currentEvent.resolvedAt ? formatDateTime(currentEvent.resolvedAt) : 'N/A'}</p>
                  </div>
                </div>
              )}
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)} className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
              关闭
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 编辑事件状态对话框 */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>更新事件状态</DialogTitle>
            <DialogDescription className="text-slate-400">
              修改事件状态和处置说明
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status" className="text-right text-slate-300">
                状态
              </Label>
              <Select 
                value={updateData.status} 
                onValueChange={(value: 'pending' | 'processing' | 'resolved' | 'closed') => 
                  setUpdateData({...updateData, status: value})
                }
              >
                <SelectTrigger className="col-span-3 bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="pending">待处置</SelectItem>
                  <SelectItem value="processing">处置中</SelectItem>
                  <SelectItem value="resolved">已处置</SelectItem>
                  <SelectItem value="closed">已关闭</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="resolutionNote" className="text-right text-slate-300">
                处置说明
              </Label>
              <Textarea
                id="resolutionNote"
                value={updateData.resolutionNote}
                onChange={(e) => setUpdateData({...updateData, resolutionNote: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
                rows={4}
                placeholder="请输入处置说明..."
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)} className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
              取消
            </Button>
            <Button onClick={updateEvent} className="bg-blue-600 hover:bg-blue-700">
              保存
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}