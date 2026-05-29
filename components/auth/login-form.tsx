'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { signIn } from '@/lib/auth-client';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/dashboard';

  const [usernameOrEmail, setUsernameOrEmail] = useState(''); // 支持 username 或邮箱
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // 判断输入的是邮箱还是 username
      const isEmail = usernameOrEmail.includes('@');
      
      let result;
      if (isEmail) {
        // 使用邮箱登录
        result = await signIn.email({
          email: usernameOrEmail,
          password,
          callbackURL: redirectTo,
        });
      } else {
        // 使用 username 登录
        console.log('Attempting username login for:', usernameOrEmail);
        result = await signIn.username({
          username: usernameOrEmail,
          password,
          callbackURL: redirectTo,
        });
        console.log('Username login result:', result);
      }

      if (result.error) {
        console.error('Login error details:', JSON.stringify(result.error, null, 2));
        setError(result.error.message || '登录失败，请检查用户名/邮箱和密码');
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      console.error('Login exception:', err);
      setError('登录失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">登录</CardTitle>
        <CardDescription>
          输入您的用户名/邮箱和密码以登录账户
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <p className="text-sm text-destructive rounded-md bg-destructive/10 border border-destructive/20 px-3 py-2">
              {error}
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="usernameOrEmail">用户名或邮箱</Label>
            <Input
              id="usernameOrEmail"
              type="text"
              placeholder="john123 或 name@example.com"
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              required
              autoComplete="username"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">密码</Label>
              <Link
                href="/forgot-password"
                className="text-sm text-primary hover:underline"
              >
                忘记密码？
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? '登录中...' : '登录'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-muted-foreground">还没有账户？</span>{' '}
          <Link href="/signup" className="text-primary hover:underline">
            立即注册
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
