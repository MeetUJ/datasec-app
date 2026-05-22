import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-white">创建账户</CardTitle>
          <CardDescription className="text-slate-400">
            输入您的信息以注册新账户
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-white">姓</Label>
                <Input 
                  id="firstName" 
                  placeholder="张"
                  className="bg-slate-900 border-slate-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-white">名</Label>
                <Input 
                  id="lastName" 
                  placeholder="三"
                  className="bg-slate-900 border-slate-700 text-white"
                />
              </div>
            </div>
            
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
              <Label htmlFor="password" className="text-white">密码</Label>
              <Input 
                id="password" 
                type="password"
                className="bg-slate-900 border-slate-700 text-white"
              />
              <p className="text-xs text-slate-500">
                密码至少需要 8 个字符
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-white">确认密码</Label>
              <Input 
                id="confirmPassword" 
                type="password"
                className="bg-slate-900 border-slate-700 text-white"
              />
            </div>
            
            <Button className="w-full" type="submit">
              创建账户
            </Button>
          </form>
          
          <div className="mt-6 text-center text-sm">
            <span className="text-slate-400">已有账户？</span>{" "}
            <Link href="/login" className="text-blue-400 hover:text-blue-300">
              立即登录
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
