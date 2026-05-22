import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-white">登录</CardTitle>
          <CardDescription className="text-slate-400">
            输入您的邮箱和密码以登录账户
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">邮箱</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="name@example.com"
                className="bg-slate-900 border-slate-700 text-white"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-white">密码</Label>
                <Link 
                  href="/forgot-password"
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  忘记密码？
                </Link>
              </div>
              <Input 
                id="password" 
                type="password"
                className="bg-slate-900 border-slate-700 text-white"
              />
            </div>
            <Button className="w-full" type="submit">
              登录
            </Button>
          </form>
          
          <div className="mt-6 text-center text-sm">
            <span className="text-slate-400">还没有账户？</span>{" "}
            <Link href="/signup" className="text-blue-400 hover:text-blue-300">
              立即注册
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
