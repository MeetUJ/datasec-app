import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Home() {
  return (
    <main className="min-h-screen bg-muted/30 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            Welcome to DataSec App
          </h1>
          <p className="text-xl text-muted-foreground">
            Built with Next.js, TypeScript, and shadcn/ui
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Button Components</CardTitle>
              <CardDescription>
                Various button styles and variants
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">🔔</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Form Elements</CardTitle>
              <CardDescription>
                Input fields and labels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" placeholder="Enter your email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Enter your password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-8 text-center space-y-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/demos">
              <Button size="lg">
                📚 查看所有 Demo
              </Button>
            </Link>
            <Link href="/demo1">
              <Button size="lg" variant="outline">
                🎨 Demo 1：组件展示
              </Button>
            </Link>
            <Link href="/demo2">
              <Button size="lg" variant="outline">
                🗄️ Demo 2：数据库集成
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline">
                📊 Dashboard
              </Button>
            </Link>
          </div>
          <p className="text-muted-foreground text-sm">
            Start building by editing{" "}
            <code className="bg-muted px-2 py-1 rounded text-sm">app/page.tsx</code>
          </p>
        </div>
      </div>
    </main>
  )
}
