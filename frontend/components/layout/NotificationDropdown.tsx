"use client"

import { useState } from "react"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"

export function NotificationDropdown() {
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      title: "Target Reached",
      description: "AAPL hit your target price of $150.",
      date: "Just now",
      unread: true,
    },
    {
      id: "2",
      title: "Portfolio Alert",
      description: "Your tech exposure exceeds 40% of total equity.",
      date: "2 hours ago",
      unread: true,
    },
    {
      id: "3",
      title: "Weekly Summary",
      description: "Your portfolio grew by 1.2% this week.",
      date: "Yesterday",
      unread: false,
    },
  ])

  const unreadCount = notifications.filter((n) => n.unread).length

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, unread: false })))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[380px]">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notifications</span>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-auto px-2 py-1 text-xs text-primary"
              onClick={markAllAsRead}
            >
              Mark all as read
            </Button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <ScrollArea className="h-[300px]">
          {notifications.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">
              No new notifications
            </div>
          ) : (
            <div className="flex flex-col gap-1 p-2">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex flex-col gap-1 rounded-md p-3 text-sm transition-colors hover:bg-muted/50 ${n.unread ? "bg-muted/20" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{n.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {n.date}
                    </span>
                  </div>
                  <span className="text-muted-foreground">{n.description}</span>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
        <DropdownMenuSeparator />
        <div className="p-2 text-center">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-xs text-muted-foreground"
          >
            View all settings
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
