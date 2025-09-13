"use client"

import type React from "react"

import { useState } from "react"
import { Link, Outlet, useLocation } from "@tanstack/react-router"
import { Button } from "./ui/button"
import { Card } from "./ui/card"
import { Home, UserPlus, ClipboardList, Menu, X, GraduationCap } from "lucide-react"

export function DashboardLayout({ children }: { children?: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    {
      name: "Dashboard",
      href: "/",
      icon: Home,
      current: location.pathname === "/" || location.pathname === "/",
    },
    {
      name: "Tambah Absensi",
      href: "/tambahAbsen",
      icon: UserPlus,
      current: location.pathname === "/tambahAbsen",
    },
    {
      name: "Cek Absensi",
      href: "/checkAbsen",
      icon: ClipboardList,
      current: location.pathname === "/checkAbsen",
    },
  ]

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:relative lg:flex
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border">
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-sidebar-border flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-lg font-semibold text-sidebar-foreground">Dashboard Dosen</h1>
            </div>
            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${
                      item.current
                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }
                  `}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border flex-shrink-0">
            <Card className="p-4 bg-accent/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Dr. Ahmad Santoso</p>
                  <p className="text-xs text-muted-foreground">Dosen Informatika</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <div className="flex h-16 items-center gap-x-4 border-b border-border bg-background px-4 shadow-sm lg:hidden flex-shrink-0">
          <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">Dashboard Dosen</h1>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">{children || <Outlet />}</main>
      </div>
    </div>
  )
}
