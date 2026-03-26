"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Command, 
  MessageSquare, 
  Bell, 
  Home, 
  Wallet, 
  BarChart2, 
  PieChart, 
  Layers, 
  Settings, 
  HelpCircle,
  Sun,
  Moon,
  Sparkles
} from "lucide-react"

// Define navigation items to match the TradUp image
const mainNavItems = [
  { icon: Home, label: "Dashboard", href: "/dashboard" },
  { icon: Wallet, label: "Goals", href: "/goals" },
  { icon: BarChart2, label: "Insights", href: "/insights" },
  { icon: PieChart, label: "Portfolio", href: "/portfolio", badge: "4" },
  { icon: Layers, label: "Watchlist", href: "/watchlist" },
]

const manageNavItems = [
  { icon: Settings, label: "Settings", href: "/settings" },
  { icon: HelpCircle, label: "Support", href: "/support" },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="flex h-screen bg-[#11111A] text-white overflow-hidden">
      {/* 
        ------------------------------------------------
        LEFT SIDEBAR
        ------------------------------------------------
      */}
      <aside className="w-64 flex flex-col justify-between border-r border-[#2B2B3C] bg-[#141421] shrink-0 p-4 sticky top-0 h-screen overflow-y-auto hidden md:flex">
        <div>
          {/* Logo Area */}
          <div className="flex items-center gap-3 px-2 py-6 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-500 shadow-lg shadow-purple-500/20">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              TradUp
            </span>
          </div>

          {/* Main Navigation */}
          <div className="mb-2 px-2 text-xs font-medium text-[#A1A1AA] uppercase tracking-wider">
            Menu
          </div>
          <nav className="space-y-1 mb-8">
            {mainNavItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600/90 to-indigo-600/90 text-white shadow-lg shadow-purple-500/20"
                      : "text-[#A1A1AA] hover:bg-[#2B2B3C] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={`h-4 w-4 ${isActive ? "text-white" : "text-[#A1A1AA]"}`} />
                    {item.label}
                  </div>
                  {item.badge && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Manage Navigation */}
          <div className="mb-2 px-2 text-xs font-medium text-[#A1A1AA] uppercase tracking-wider">
            Manage
          </div>
          <nav className="space-y-1">
            {manageNavItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#2B2B3C] text-white"
                      : "text-[#A1A1AA] hover:bg-[#2B2B3C] hover:text-white"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Bottom Promotional Widget */}
        {/*
        <div className="mt-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 p-5 shadow-lg shadow-purple-500/20">
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10 blur-xl" />
            <div className="absolute -left-4 -bottom-4 h-24 w-24 rounded-full bg-black/10 blur-xl" />
            
            <div className="relative z-10">
              <div className="mb-3 inline-flex rounded-lg bg-white/20 p-2 backdrop-blur-md">
                <BarChart2 className="h-4 w-4 text-white" />
              </div>
              <h4 className="mb-1 font-semibold text-white">Invest with AI</h4>
              <p className="mb-4 text-xs text-white/80">
                Get accurate market insights
              </p>
              <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-purple-600 transition-colors hover:bg-slate-50">
                <Sparkles className="h-3 w-3" />
                Try AI Now
              </button>
            </div>
          </div>
        </div>
        */}
      </aside>

      {/* 
        ------------------------------------------------
        MAIN CONTENT AREA (Top Nav + Children)
        ------------------------------------------------
      */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="flex h-[88px] items-center justify-between border-b border-[#2B2B3C] bg-[#11111A] px-8 shrink-0">
          <div>
            <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
          </div>

          <div className="flex items-center gap-6">
            {/* Search Bar */}
            <div className="relative hidden w-64 lg:block">
              <Command className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
              <input
                type="text"
                placeholder="Search"
                className="h-10 w-full rounded-full border border-[#2B2B3C] bg-[#1C1C28] pl-10 pr-12 text-sm text-white placeholder-[#A1A1AA] outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 rounded bg-[#2B2B3C] px-1.5 py-0.5 text-[10px] font-bold text-[#A1A1AA]">
                ⌘ F
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-3 gap-x-4">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1C28] text-[#A1A1AA] hover:bg-[#2B2B3C] hover:text-white transition-colors">
                <MessageSquare className="h-4 w-4" />
              </button>
              <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1C28] text-[#A1A1AA] hover:bg-[#2B2B3C] hover:text-white transition-colors">
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-[#11111A]"></span>
              </button>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-3 pl-2 border-l border-[#2B2B3C]">
              <div className="h-10 w-10 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 p-[1px]">
                <div className="h-full w-full rounded-full bg-[#1C1C28] flex items-center justify-center text-sm font-bold">
                  SJ
                </div>
              </div>
              <div className="hidden flex-col md:flex">
                <span className="text-sm font-medium text-white">Samuel Jr</span>
                <span className="text-xs text-[#A1A1AA]">@samjrw</span>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  )
}
