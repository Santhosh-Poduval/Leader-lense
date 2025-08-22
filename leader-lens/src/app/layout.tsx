
import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from "next/link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ['latin'] })

function Sidebar() {
  const pathname = typeof window !== "undefined" ? window.location.pathname : undefined;
  // For SSR/SSG, fallback to usePathname hook if available
  // In Next.js 13+, usePathname is a client hook, so we need to make Sidebar a client component if using it
  // Here, we use window.location.pathname for simplicity
  return (
    <aside className="hidden md:flex flex-col w-64 bg-background border-r rounded-l-2xl py-8 px-4">
      <div className="mb-8">
        <h2 className="text-lg font-bold">Dashboards</h2>
      </div>
      <nav className="flex-1">
        <Accordion type="single" collapsible className="w-full" defaultValue="all-dashboards">
          <AccordionItem value="all-dashboards">
            <AccordionTrigger className="text-xs text-muted-foreground uppercase mb-2">
              Engineering Analytics
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-1">
                <li>
                  <Link href="/dashboard/quality" className={cn(
                    "block px-2 py-1 rounded hover:bg-muted text-muted-foreground",
                    pathname === "/dashboard/quality" && "font-bold text-primary border-l-2 border-primary bg-primary/10"
                  )}>
                    Quality
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/delivery" className={cn(
                    "block px-2 py-1 rounded hover:bg-muted text-muted-foreground",
                    pathname === "/dashboard/delivery" && "font-bold text-primary border-l-2 border-primary bg-primary/10"
                  )}>
                    Delivery
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/throughput" className={cn(
                    "block px-2 py-1 rounded hover:bg-muted text-muted-foreground",
                    pathname === "/dashboard/throughput" && "font-bold text-primary border-l-2 border-primary bg-primary/10"
                  )}>
                    Throughput 
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/balance" className={cn(
                    "block px-2 py-1 rounded hover:bg-muted text-muted-foreground",
                    pathname === "/dashboard/balance" && "font-bold text-primary border-l-2 border-primary bg-primary/10"
                  )}>
                    Balance 
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/project-management" className={cn(
                    "block px-2 py-1 rounded hover:bg-muted text-muted-foreground",
                    pathname === "/dashboard/project-management" && "font-bold text-primary border-l-2 border-primary bg-primary/10"
                  )}>
                    Project Management 
                  </Link>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </nav>
    </aside>
  )
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-muted flex items-center justify-center p-2 sm:p-4">
          <div className="min-h-screen w-full max-w-[1400px] bg-background rounded-2xl shadow border p-0 flex">
            <Sidebar />
            <main className="flex-1 p-4 sm:p-8">{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
} 