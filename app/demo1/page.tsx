import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Demo1Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 - 使用导航组件 */}
        <Navbar 
          title="Demo 1: 组件展示" 
          backText="← 返回首页"
        />
        <p className="text-slate-400 mb-8">Tailwind CSS 和 shadcn/ui 组件效果验证</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* ==================== Tailwind CSS 组件示例 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">🎨 Tailwind CSS 原生组件</CardTitle>
              <CardDescription className="text-slate-400">
                使用 Tailwind CSS 实用类直接构建的组件
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Tailwind CSS 按钮示例 */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">按钮样式</h3>
                <div className="flex flex-wrap gap-3">
                  {/* 主要按钮 */}
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                    Primary
                  </button>
                  
                  {/* 次要按钮 */}
                  <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors">
                    Secondary
                  </button>
                  
                  {/* 成功按钮 */}
                  <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                    Success
                  </button>
                  
                  {/* 危险按钮 */}
                  <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
                    Danger
                  </button>
                  
                  {/* 轮廓按钮 */}
                  <button className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-colors">
                    Outline
                  </button>
                </div>
              </div>

              {/* Tailwind CSS 卡片示例 */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">卡片样式</h3>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-32"></div>
                  <div className="p-4">
                    <h4 className="font-bold text-gray-800 mb-2">Tailwind 卡片</h4>
                    <p className="text-gray-600 text-sm">
                      这是一个使用纯 Tailwind CSS 类构建的卡片组件
                    </p>
                  </div>
                </div>
              </div>

              {/* Tailwind CSS 表单元素示例 */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">表单元素</h3>
                <div className="space-y-3">
                  {/* 输入框 */}
                  <input 
                    type="text" 
                    placeholder="Tailwind 输入框"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  
                  {/* 选择框 */}
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>选项 1</option>
                    <option>选项 2</option>
                    <option>选项 3</option>
                  </select>
                  
                  {/* 文本域 */}
                  <textarea 
                    placeholder="Tailwind 文本域"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
              </div>

              {/* Tailwind CSS Badge 徽章 */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">徽章样式</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Blue</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Green</span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Yellow</span>
                  <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">Red</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">Purple</span>
                </div>
              </div>

            </CardContent>
          </Card>

          {/* ==================== shadcn/ui 组件示例 ==================== */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">⚡ shadcn/ui 组件</CardTitle>
              <CardDescription className="text-slate-400">
                使用 shadcn/ui 预构建的可访问性组件
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* shadcn/ui 按钮示例 */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Button 组件</h3>
                <div className="flex flex-wrap gap-3">
                  {/* 默认变体 */}
                  <Button>Default</Button>
                  
                  {/* 次要变体 */}
                  <Button variant="secondary">Secondary</Button>
                  
                  {/* 破坏性变体 */}
                  <Button variant="destructive">Destructive</Button>
                  
                  {/* 轮廓变体 */}
                  <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-700">
                    Outline
                  </Button>
                  
                  {/* 幽灵变体 */}
                  <Button variant="ghost" className="text-white hover:bg-slate-700">
                    Ghost
                  </Button>
                  
                  {/* 链接变体 */}
                  <Button variant="link" className="text-white">
                    Link
                  </Button>
                </div>
                
                {/* 不同尺寸的按钮 */}
                <div className="flex flex-wrap gap-3 mt-3">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon">🔔</Button>
                </div>
              </div>

              {/* shadcn/ui 卡片示例（嵌套） */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Card 组件</h3>
                <Card className="bg-slate-900 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">shadcn/ui 卡片</CardTitle>
                    <CardDescription className="text-slate-400">
                      可组合的卡片组件结构
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-sm">
                      包含 CardHeader、CardTitle、CardDescription、CardContent 和 CardFooter
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button size="sm">Action</Button>
                  </CardFooter>
                </Card>
              </div>

              {/* shadcn/ui 表单元素示例 */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Form 组件</h3>
                <div className="space-y-4">
                  {/* Email 输入 */}
                  <div className="space-y-2">
                    <Label htmlFor="demo-email" className="text-white">Email</Label>
                    <Input 
                      id="demo-email" 
                      type="email" 
                      placeholder="name@example.com"
                      className="bg-slate-900 border-slate-700 text-white"
                    />
                  </div>
                  
                  {/* 密码输入 */}
                  <div className="space-y-2">
                    <Label htmlFor="demo-password" className="text-white">Password</Label>
                    <Input 
                      id="demo-password" 
                      type="password"
                      className="bg-slate-900 border-slate-700 text-white"
                    />
                  </div>
                  
                  {/* 提交按钮 */}
                  <Button className="w-full">Sign In</Button>
                </div>
              </div>

              {/* shadcn/ui 标签示例 */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Label 组件</h3>
                <div className="space-y-2">
                  <Label className="text-white">普通标签</Label>
                  <Label className="text-white cursor-not-allowed opacity-50">禁用标签</Label>
                </div>
              </div>

            </CardContent>
          </Card>
        </div>

        {/* 对比说明区域 */}
        <Card className="mt-8 bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">📊 对比说明</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-blue-400 font-semibold mb-2">Tailwind CSS</h4>
                <ul className="text-slate-300 space-y-2 text-sm">
                  <li>✅ 实用优先的 CSS 框架</li>
                  <li>✅ 高度灵活和可定制</li>
                  <li>✅ 无需学习组件 API</li>
                  <li>✅ 更小的包体积（仅使用的类）</li>
                  <li>⚠️ 需要手动实现可访问性</li>
                  <li>⚠️ 重复代码较多</li>
                </ul>
              </div>
              <div>
                <h4 className="text-green-400 font-semibold mb-2">shadcn/ui</h4>
                <ul className="text-slate-300 space-y-2 text-sm">
                  <li>✅ 基于 Radix UI 的可访问性</li>
                  <li>✅ 预构建的高质量组件</li>
                  <li>✅ 一致的 API 和设计</li>
                  <li>✅ 支持键盘导航</li>
                  <li>✅ 内置变体和主题支持</li>
                  <li>⚠️ 需要安装额外依赖</li>
                </ul>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-700">
              <p className="text-slate-400 text-sm">
                💡 <strong>最佳实践：</strong>结合使用两者 - 使用 shadcn/ui 处理复杂交互组件，
                使用 Tailwind CSS 进行布局和自定义样式。
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
