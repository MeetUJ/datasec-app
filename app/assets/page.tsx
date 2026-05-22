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
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Search, Plus, Edit, Trash2, Eye, Download } from 'lucide-react';

/** Select 占位值：表示“不筛选”（不可使用空字符串） */
const FILTER_ALL = 'all';

// 定义资产类型
interface Asset {
  id: number;
  fileName: string;
  category: string;
  sensitivityLevel: 'high' | 'medium' | 'low';
  department: string;
  ownerId: string;
  description: string;
  fileSize: number;
  filePath: string;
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

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(FILTER_ALL);
  const [sensitivityFilter, setSensitivityFilter] = useState(FILTER_ALL);
  const [departmentFilter, setDepartmentFilter] = useState(FILTER_ALL);
  const [page, setPage] = useState(1);
  
  // 表单状态
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentAsset, setCurrentAsset] = useState<Asset | null>(null);
  const [formData, setFormData] = useState({
    fileName: '',
    category: '',
    sensitivityLevel: 'low' as 'high' | 'medium' | 'low',
    department: '',
    description: '',
    fileSize: 0,
    filePath: '',
  });

  // 获取资产列表
  const fetchAssets = async () => {
    setLoading(true);
    
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (categoryFilter !== FILTER_ALL) params.append('category', categoryFilter);
      if (sensitivityFilter !== FILTER_ALL) params.append('sensitivityLevel', sensitivityFilter);
      if (departmentFilter !== FILTER_ALL) params.append('department', departmentFilter);
      params.append('page', page.toString());
      params.append('limit', '10');
      
      const response = await fetch(`/api/assets?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch assets');
      }
      
      const data = await response.json();
      setAssets(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error fetching assets:', error);
    } finally {
      setLoading(false);
    }
  };

  // 初始化加载数据
  useEffect(() => {
    fetchAssets();
  }, [page, searchTerm, categoryFilter, sensitivityFilter, departmentFilter]);

  // 处理搜索
  const handleSearch = () => {
    setPage(1); // 重置到第一页
    fetchAssets();
  };

  // 处理筛选变化
  const handleFilterChange = (filterType: string, value: string) => {
    setPage(1); // 重置到第一页
    switch (filterType) {
      case 'category':
        setCategoryFilter(value);
        break;
      case 'sensitivity':
        setSensitivityFilter(value);
        break;
      case 'department':
        setDepartmentFilter(value);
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
      fileName: '',
      category: '',
      sensitivityLevel: 'low',
      department: '',
      description: '',
      fileSize: 0,
      filePath: '',
    });
    setIsCreateDialogOpen(true);
  };

  // 打开编辑对话框
  const openEditDialog = (asset: Asset) => {
    setCurrentAsset(asset);
    setFormData({
      fileName: asset.fileName,
      category: asset.category,
      sensitivityLevel: asset.sensitivityLevel,
      department: asset.department,
      description: asset.description,
      fileSize: asset.fileSize,
      filePath: asset.filePath,
    });
    setIsEditDialogOpen(true);
  };

  // 创建资产
  const createAsset = async () => {
    try {
      const response = await fetch('/api/assets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create asset');
      }
      
      setIsCreateDialogOpen(false);
      fetchAssets(); // 刷新列表
    } catch (error) {
      console.error('Error creating asset:', error);
      alert('创建资产失败');
    }
  };

  // 更新资产
  const updateAsset = async () => {
    if (!currentAsset) return;
    
    try {
      const response = await fetch(`/api/assets/${currentAsset.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update asset');
      }
      
      setIsEditDialogOpen(false);
      fetchAssets(); // 刷新列表
    } catch (error) {
      console.error('Error updating asset:', error);
      alert('更新资产失败');
    }
  };

  // 删除资产
  const deleteAsset = async (id: number) => {
    if (!confirm('确定要删除这个资产吗？此操作不可恢复。')) {
      return;
    }
    
    try {
      const response = await fetch(`/api/assets/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete asset');
      }
      
      fetchAssets(); // 刷新列表
    } catch (error) {
      console.error('Error deleting asset:', error);
      alert('删除资产失败');
    }
  };

  // 格式化文件大小
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // 获取敏感等级标签颜色
  const getSensitivityBadgeColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      case 'low':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  // 获取敏感等级显示文本
  const getSensitivityLabel = (level: string) => {
    switch (level) {
      case 'high':
        return '高敏感';
      case 'medium':
        return '中敏感';
      case 'low':
        return '低敏感';
      default:
        return level;
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">数据资产中心</h1>
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          新建资产
        </Button>
      </div>

      {/* 搜索和筛选区域 */}
      <Card className="mb-6 bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">搜索与筛选</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="search" className="text-slate-300">搜索文件名</Label>
              <div className="flex mt-1">
                <Input
                  id="search"
                  placeholder="输入文件名关键词..."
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
              <Label className="text-slate-300">分类</Label>
              <Select value={categoryFilter} onValueChange={(value) => handleFilterChange('category', value)}>
                <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="选择分类" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value={FILTER_ALL}>全部分类</SelectItem>
                  <SelectItem value="财务">财务</SelectItem>
                  <SelectItem value="人事">人事</SelectItem>
                  <SelectItem value="技术">技术</SelectItem>
                  <SelectItem value="市场">市场</SelectItem>
                  <SelectItem value="运营">运营</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="text-slate-300">敏感等级</Label>
              <Select value={sensitivityFilter} onValueChange={(value) => handleFilterChange('sensitivity', value)}>
                <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="选择等级" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value={FILTER_ALL}>全部等级</SelectItem>
                  <SelectItem value="high">高敏感</SelectItem>
                  <SelectItem value="medium">中敏感</SelectItem>
                  <SelectItem value="low">低敏感</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="text-slate-300">部门</Label>
              <Select value={departmentFilter} onValueChange={(value) => handleFilterChange('department', value)}>
                <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="选择部门" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value={FILTER_ALL}>全部部门</SelectItem>
                  <SelectItem value="财务部">财务部</SelectItem>
                  <SelectItem value="人事部">人事部</SelectItem>
                  <SelectItem value="技术部">技术部</SelectItem>
                  <SelectItem value="市场部">市场部</SelectItem>
                  <SelectItem value="运营部">运营部</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 资产列表 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">资产列表</CardTitle>
          <CardDescription className="text-slate-400">
            共 {pagination?.total || 0} 个资产，第 {pagination?.page || 1} / {pagination?.totalPages || 1} 页
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <p className="text-slate-400">加载中...</p>
            </div>
          ) : assets.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-400">暂无资产数据</p>
            </div>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700">
                    <TableHead className="text-slate-300">文件名</TableHead>
                    <TableHead className="text-slate-300">分类</TableHead>
                    <TableHead className="text-slate-300">敏感等级</TableHead>
                    <TableHead className="text-slate-300">部门</TableHead>
                    <TableHead className="text-slate-300">大小</TableHead>
                    <TableHead className="text-slate-300">创建时间</TableHead>
                    <TableHead className="text-slate-300">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assets.map((asset) => (
                    <TableRow key={asset.id} className="border-slate-700">
                      <TableCell className="font-medium text-white">{asset.fileName}</TableCell>
                      <TableCell className="text-slate-300">{asset.category}</TableCell>
                      <TableCell>
                        <Badge variant={getSensitivityBadgeColor(asset.sensitivityLevel)}>
                          {getSensitivityLabel(asset.sensitivityLevel)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-300">{asset.department}</TableCell>
                      <TableCell className="text-slate-300">{formatFileSize(asset.fileSize)}</TableCell>
                      <TableCell className="text-slate-300">
                        {new Date(asset.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm" onClick={() => openEditDialog(asset)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => deleteAsset(asset.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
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

      {/* 创建资产对话框 */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>创建新资产</DialogTitle>
            <DialogDescription className="text-slate-400">
              填写以下信息以创建新的数据资产
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="fileName" className="text-right text-slate-300">
                文件名
              </Label>
              <Input
                id="fileName"
                value={formData.fileName}
                onChange={(e) => setFormData({...formData, fileName: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
                required
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right text-slate-300">
                分类
              </Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="sensitivityLevel" className="text-right text-slate-300">
                敏感等级
              </Label>
              <Select 
                value={formData.sensitivityLevel} 
                onValueChange={(value: 'high' | 'medium' | 'low') => 
                  setFormData({...formData, sensitivityLevel: value})
                }
              >
                <SelectTrigger className="col-span-3 bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="low">低敏感</SelectItem>
                  <SelectItem value="medium">中敏感</SelectItem>
                  <SelectItem value="high">高敏感</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="department" className="text-right text-slate-300">
                部门
              </Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right text-slate-300">
                描述
              </Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)} className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
              取消
            </Button>
            <Button onClick={createAsset} className="bg-blue-600 hover:bg-blue-700">
              创建
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 编辑资产对话框 */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>编辑资产</DialogTitle>
            <DialogDescription className="text-slate-400">
              修改资产信息
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-fileName" className="text-right text-slate-300">
                文件名
              </Label>
              <Input
                id="edit-fileName"
                value={formData.fileName}
                onChange={(e) => setFormData({...formData, fileName: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
                required
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-category" className="text-right text-slate-300">
                分类
              </Label>
              <Input
                id="edit-category"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-sensitivityLevel" className="text-right text-slate-300">
                敏感等级
              </Label>
              <Select 
                value={formData.sensitivityLevel} 
                onValueChange={(value: 'high' | 'medium' | 'low') => 
                  setFormData({...formData, sensitivityLevel: value})
                }
              >
                <SelectTrigger className="col-span-3 bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="low">低敏感</SelectItem>
                  <SelectItem value="medium">中敏感</SelectItem>
                  <SelectItem value="high">高敏感</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-department" className="text-right text-slate-300">
                部门
              </Label>
              <Input
                id="edit-department"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
              />
            </div>
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-description" className="text-right text-slate-300">
                描述
              </Label>
              <Input
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="col-span-3 bg-slate-700 border-slate-600 text-white"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)} className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
              取消
            </Button>
            <Button onClick={updateAsset} className="bg-blue-600 hover:bg-blue-700">
              保存
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}