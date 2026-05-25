'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  Home,
  Settings,
  Users,
  HelpCircle,
  LogOut,
  Bell,
  Search,
  Shield,
  Database,
  Activity,
} from 'lucide-react';

const menuItems = [
  { title: '概览', url: '/dashboard', icon: Home },
  { title: '数据资产', url: '/assets', icon: Database },
  { title: '访问日志', url: '/access-logs', icon: Activity },
  { title: '安全事件', url: '/security-events', icon: Shield },
  { title: '用户管理', url: '/dashboard/users', icon: Users },
];

const secondaryItems = [
  { title: '设置', url: '/dashboard/settings', icon: Settings },
  { title: '帮助', url: '/dashboard/help', icon: HelpCircle },
];

interface AppShellProps {
  title: string;
  children: React.ReactNode;
  loading?: boolean;
  headerAction?: React.ReactNode;
}

export function AppShell({ title, children, loading, headerAction }: AppShellProps) {
  const pathname = usePathname();

  if (loading) {
    return (
      <SidebarProvider>
        <div className="flex min-h-svh w-full items-center justify-center bg-background">
          <p className="text-muted-foreground">加载中...</p>
        </div>
      </SidebarProvider>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-svh w-full">
        <Sidebar>
          <SidebarHeader className="border-b border-sidebar-border p-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">D</span>
              </div>
              <div>
                <p className="text-sm font-semibold">DataSec</p>
                <p className="text-xs text-muted-foreground">管理后台</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>主要功能</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={pathname === item.url}>
                        <Link href={item.url}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>其他</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {secondaryItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={pathname === item.url}>
                        <Link href={item.url}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-sidebar-border p-4">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <Link href="/login">
                <LogOut className="mr-2 h-4 w-4" />
                退出登录
              </Link>
            </Button>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-1 flex-col">
          <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
            </div>
            <div className="flex items-center gap-4">
              {headerAction}
              <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                  <span className="text-sm font-medium text-primary-foreground">管</span>
                </div>
                <span className="text-sm text-muted-foreground">管理员</span>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-auto bg-muted/30 p-6">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
