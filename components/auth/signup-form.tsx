'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { signUp } from '@/lib/auth-client';

export function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    if (password.length < 8) {
      setError('密码至少需要 8 个字符');
      return;
    }

    setLoading(true);

    try {
      const result = await signUp.email({
        email,
        password,
        name,
        callbackURL: '/dashboard',
      });

      if (result.error) {
        setError(result.error.message || '注册失败，请稍后重试');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('注册失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md bg-slate-800 border-slate-700">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-white">创建账户</CardTitle>
        <CardDescription className="text-slate-400">
          输入您的信息以注册新账户
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <p className="text-sm text-red-400 rounded-md bg-red-950/50 border border-red-900 px-3 py-2">
              {error}
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white">姓名</Label>
            <Input
              id="name"
              placeholder="张三"
              className="bg-slate-900 border-slate-700 text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">邮箱</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              className="bg-slate-900 border-slate-700 text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-white">密码</Label>
            <Input
              id="password"
              type="password"
              className="bg-slate-900 border-slate-700 text-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
            <p className="text-xs text-slate-500">密码至少需要 8 个字符</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-white">确认密码</Label>
            <Input
              id="confirmPassword"
              type="password"
              className="bg-slate-900 border-slate-700 text-white"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </div>
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? '注册中...' : '创建账户'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-slate-400">已有账户？</span>{' '}
          <Link href="/login" className="text-blue-400 hover:text-blue-300">
            立即登录
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
