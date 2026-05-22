import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome to DataSec App
          </h1>
          <p className="text-xl text-slate-300">
            Built with Next.js, TypeScript, and shadcn/ui
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Demo Card 1 */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Button Components</CardTitle>
              <CardDescription className="text-slate-400">
                Various button styles and variants
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-700">Outline</Button>
                <Button variant="ghost" className="text-white hover:bg-slate-700">Ghost</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">🔔</Button>
              </div>
            </CardContent>
          </Card>

          {/* Demo Card 2 */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Form Elements</CardTitle>
              <CardDescription className="text-slate-400">
                Input fields and labels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email</Label>
                <Input id="email" placeholder="Enter your email" className="bg-slate-900 border-slate-700 text-white" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white">Password</Label>
                <Input id="password" type="password" placeholder="Enter your password" className="bg-slate-900 border-slate-700 text-white" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Sign In</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-8 text-center space-y-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/demo1">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                🚀 查看 Demo 1：组件展示
              </Button>
            </Link>
            <Link href="/demo2">
              <Button size="lg" className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700">
                🔌 查看 Demo 2：API Routes
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
                📊 查看 Dashboard：Sidebar 示例
              </Button>
            </Link>
          </div>
          <p className="text-slate-400 text-sm">
            Start building by editing{" "}
            <code className="bg-slate-700 px-2 py-1 rounded text-white">app/page.tsx</code>
          </p>
        </div>
      </div>
    </main>
  )
}
