import Link from "next/link"
import { Button } from "@/components/ui/button"

interface NavbarProps {
  title?: string
  backLink?: string
  backText?: string
}

export function Navbar({ 
  title = "DataSec App", 
  backLink = "/", 
  backText = "← 返回首页" 
}: NavbarProps) {
  return (
    <nav className="mb-8">
      <Link href={backLink}>
        <Button variant="ghost" className="text-white hover:bg-slate-700 mb-4">
          {backText}
        </Button>
      </Link>
      {title && (
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">{title}</h1>
        </div>
      )}
    </nav>
  )
}
