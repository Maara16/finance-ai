"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  Briefcase,
  Globe2,
  Star,
  BrainCircuit,
  Target,
  LogOut,
} from "lucide-react"
import { NotificationDropdown } from "./NotificationDropdown"
import { useAuthStore } from "@/store/useAuthStore"

export function Sidebar() {
  const pathname = usePathname()
  const { logout, user } = useAuthStore()

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Portfolio", href: "/portfolio", icon: Briefcase },
    { name: "Market Data", href: "/market", icon: Globe2 },
    { name: "Watchlists", href: "/watchlist", icon: Star },
    { name: "AI Insights", href: "/insights", icon: BrainCircuit },
    { name: "Goals", href: "/goals", icon: Target },
  ]

  return (
    <div className="w-64 border-r bg-muted/20 hidden md:flex flex-col h-full">
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
          <BrainCircuit className="h-6 w-6" />
          <span>
            Finance<span className="text-foreground">AI</span>
          </span>
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="flex items-center justify-between p-2 rounded-lg bg-background border shadow-sm">
          <div className="flex items-center gap-2 overflow-hidden w-full">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {user?.name?.[0] || "U"}
            </div>
            <div className="truncate text-sm flex-1">
              <p className="font-semibold truncate">
                {user?.name || "Investor"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.email || "Pro Plan"}
              </p>
            </div>
          </div>
          <NotificationDropdown />
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4 overflow-y-auto mt-2">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
          Platform
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-auto">
        <button
          onClick={() => {
            logout()
            window.location.href = "/login"
          }}
          className="flex w-full items-center gap-3 px-3 py-2.5 rounded-md text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </div>
  )
}
