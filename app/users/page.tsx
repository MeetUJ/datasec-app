'use client';

import { useEffect, useState } from 'react';
import { useSession } from '@/lib/auth-client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, UserCog, RefreshCw } from 'lucide-react';
import { AppShell } from '@/components/admin/app-shell';

interface UserProfile {
  userId: string;
  role: string;
  department: string | null;
  avatar: string | null;
  phone: string | null;
  createdAt: string;
  updatedAt: string;
  userName: string | null;
  userEmail: string | null;
  username: string | null; // 添加 username
  userImage: string | null;
}

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department?: string | null;
  image?: string | null;
}

export default function UsersPage() {
  const { data: session } = useSession();
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [userLoading, setUserLoading] = useState(true); // 用户信息加载状态
  const [searchTerm, setSearchTerm] = useState('');
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [saving, setSaving] = useState(false);

  // 表单状态
  const [formData, setFormData] = useState({
    role: 'user',
    department: '',
    phone: '',
  });

  // 获取当前用户信息
  useEffect(() => {
    if (session) {
      setUserLoading(true);
      fetch('/api/auth/me')
        .then(res => res.json())
        .then(data => {
          setCurrentUser(data);
          setUserLoading(false);
        })
        .catch(err => {
          console.error('Failed to fetch current user:', err);
          setUserLoading(false);
        });
    } else {
      setUserLoading(false);
    }
  }, [session]);

  // 获取用户列表
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/user-profiles');
      
      if (!response.ok) {
        console.error('API Response Status:', response.status);
        if (response.status === 401) {
          throw new Error('未登录或会话已过期');
        }
        if (response.status === 403) {
          throw new Error('权限不足，仅管理员可访问');
        }
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`获取用户列表失败 (${response.status})`);
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      if (error instanceof Error) {
        alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 打开编辑对话框
  const handleEdit = (user: UserProfile) => {
    setEditingUser(user);
    setFormData({
      role: user.role,
      department: user.department || '',
      phone: user.phone || '',
    });
    setEditDialogOpen(true);
  };

  // 保存用户信息
  const handleSave = async () => {
    if (!editingUser) return;

    try {
      setSaving(true);
      const response = await fetch(`/api/user-profiles/${editingUser.userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('更新失败');
      }

      // 刷新列表
      await fetchUsers();
      setEditDialogOpen(false);
      setEditingUser(null);
    } catch (error) {
      console.error('Failed to update user:', error);
      alert('更新失败，请重试');
    } finally {
      setSaving(false);
    }
  };

  // 获取角色显示名称
  const getRoleName = (role: string) => {
    const roleMap: Record<string, string> = {
      admin: '系统管理员',
      security_admin: '安全管理员',
      user: '普通用户',
    };
    return roleMap[role] || role;
  };

  // 获取角色徽章颜色
  const getRoleColor = (role: string) => {
    const colorMap: Record<string, string> = {
      admin: 'bg-red-500/20 text-red-400 border-red-500/30',
      security_admin: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      user: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
    };
    return colorMap[role] || 'bg-slate-500/20 text-slate-400';
  };

  // 过滤用户列表
  const filteredUsers = users.filter(user => {
    const searchLower = searchTerm.toLowerCase();
    
    return (
      user.userId.toLowerCase().includes(searchLower) ||
      user.username?.toLowerCase().includes(searchLower) ||
      user.userName?.toLowerCase().includes(searchLower) ||
      user.userEmail?.toLowerCase().includes(searchLower) ||
      user.department?.toLowerCase().includes(searchLower) ||
      user.phone?.toLowerCase().includes(searchLower)
    );
  });

  // 加载中状态（会话或用户信息加载中）
  if (!session || userLoading) {
    return (
      <AppShell title="用户管理" loading>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">加载中...</p>
        </div>
      </AppShell>
    );
  }

  // 未登录状态
  if (!currentUser) {
    return (
      <AppShell title="用户管理">
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground">请先登录</p>
        </div>
      </AppShell>
    );
  }

  // 权限不足状态
  if (currentUser.role !== 'admin') {
    return (
      <AppShell title="用户管理">
        <div className="flex items-center justify-center min-h-[400px]">
          <Card className="max-w-md">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="text-6xl">🔒</div>
                <h2 className="text-xl font-semibold">权限不足</h2>
                <p className="text-muted-foreground">仅系统管理员可以访问用户管理功能</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell 
      title="用户管理"
      headerAction={
        <div className="flex gap-2">
          {/* 调试按钮：设置当前用户为 admin */}
          <Button 
            onClick={async () => {
              try {
                const res = await fetch('/api/set-admin-role', { method: 'POST' });
                const data = await res.json();
                if (data.success) {
                  alert('已成功设置为 admin 角色！请刷新页面。');
                  window.location.reload();
                } else {
                  alert('设置失败: ' + data.error);
                }
              } catch (error) {
                alert('设置失败，请检查控制台');
                console.error(error);
              }
            }}
            variant="outline"
            size="sm"
          >
            🔧 设置 Admin
          </Button>
          <Button onClick={fetchUsers} variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            刷新
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
      {/* 搜索框 */}
      <Card>
        <CardHeader>
          <CardTitle>搜索与筛选</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            <div>
              <Label htmlFor="search">搜索用户</Label>
              <div className="relative mt-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="搜索用户 ID、姓名、邮箱、部门或手机号..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 用户列表 */}
      <Card>
        <CardHeader>
          <CardTitle>用户列表</CardTitle>
          <CardDescription className="text-muted-foreground">
            共 {filteredUsers.length} 个用户
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">加载中...</p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">暂无用户数据</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>用户信息</TableHead>
                    <TableHead>用户名</TableHead>
                    <TableHead>角色</TableHead>
                    <TableHead>部门</TableHead>
                    <TableHead>手机号</TableHead>
                    <TableHead>创建时间</TableHead>
                    <TableHead className="text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => {
                    return (
                      <TableRow key={user.userId}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                              {user.userName?.charAt(0) || user.userId.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-medium">
                                {user.userName || '未设置'}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {user.userEmail || user.userId}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-mono text-sm">
                            {user.username || '-'}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getRoleColor(user.role)}>
                            {getRoleName(user.role)}
                          </Badge>
                        </TableCell>
                        <TableCell>{user.department || '-'}</TableCell>
                        <TableCell>{user.phone || '-'}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(user.createdAt).toLocaleDateString('zh-CN')}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(user)}
                          >
                            编辑
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 编辑对话框 */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>编辑用户信息</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              修改用户角色和基本信息
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {editingUser && (
              <>
                {/* 用户 ID 显示 */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label className="text-right">用户 ID</Label>
                  <div className="col-span-3">
                    <div className="px-3 py-2 bg-muted rounded-md font-mono text-sm">
                      {editingUser.userId}
                    </div>
                  </div>
                </div>

                {/* 角色选择 */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="role" className="text-right">
                    角色
                  </Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value) => setFormData({ ...formData, role: value })}
                  >
                    <SelectTrigger className="col-span-3">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">普通用户</SelectItem>
                      <SelectItem value="security_admin">安全管理员</SelectItem>
                      <SelectItem value="admin">系统管理员</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* 角色说明 */}
                <div className="grid grid-cols-4 items-start gap-4">
                  <div></div>
                  <div className="col-span-3">
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>• 普通用户：仅查看有权限数据、上传文件</p>
                      <p>• 安全管理员：查看资产、处置事件、查看报表</p>
                      <p>• 系统管理员：所有权限</p>
                    </div>
                  </div>
                </div>

                {/* 部门输入 */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="department" className="text-right">
                    部门
                  </Label>
                  <Input
                    id="department"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    placeholder="请输入部门名称"
                    className="col-span-3"
                  />
                </div>

                {/* 手机号输入 */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="phone" className="text-right">
                    手机号
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="请输入手机号"
                    className="col-span-3"
                  />
                </div>
              </>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? '保存中...' : '保存'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      </div>
    </AppShell>
  );
}
