'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Bell, User, LogOut, LayoutDashboard, Calendar, Users, Sparkles, Image, Star, BarChart3, Settings } from 'lucide-react'
import { signOut } from '@/actions/auth'
import { cn } from '@/lib/utils'

const PAGE_TITLES: Record<string, string> = {
  '/admin': 'Dashboard',
  '/admin/bookings': 'Bookings',
  '/admin/customers': 'Customers',
  '/admin/services': 'Services',
  '/admin/gallery': 'Gallery',
  '/admin/reviews': 'Reviews',
  '/admin/analytics': 'Analytics',
  '/admin/settings': 'Settings',
  '/admin/profile': 'Profile',
}

const MOB_NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/services', label: 'Services', icon: Sparkles },
  { href: '/admin/gallery', label: 'Gallery', icon: Image },
  { href: '/admin/reviews', label: 'Reviews', icon: Star },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

interface TopbarProps {
  adminEmail?: string
}

export function AdminTopbar({ adminEmail }: TopbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const pathname = usePathname()

  const title = Object.entries(PAGE_TITLES).find(([key]) => pathname.startsWith(key) && key !== '/admin')?.[1]
    ?? (pathname === '/admin' ? 'Dashboard' : 'Admin')

  return (
    <>
      <header className="h-16 bg-white dark:bg-brand-black border-b border-gray-200 dark:border-white/10 flex items-center justify-between px-4 md:px-6 sticky top-0 z-30">
        {/* Mobile menu button + page title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="font-bold text-gray-900 dark:text-white">{title}</h1>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:block text-sm text-gray-500 mr-2">{adminEmail}</span>
          <Link
            href="/admin/profile"
            className="w-8 h-8 rounded-full bg-brand-yellow flex items-center justify-center hover:ring-2 hover:ring-brand-yellow/50 transition-all"
          >
            <User className="w-4 h-4 text-brand-black" />
          </Link>
        </div>
      </header>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-brand-black flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 gradient-yellow rounded-lg flex items-center justify-center">
                  <span className="text-brand-black font-black text-xs">AW</span>
                </div>
                <span className="text-white font-bold text-sm">Auto Wäsche</span>
              </div>
              <button onClick={() => setMobileOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
              {MOB_NAV.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    pathname === href || (href !== '/admin' && pathname.startsWith(href))
                      ? 'bg-brand-yellow text-brand-black'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  )}
                >
                  <Icon className="w-4 h-4" /> {label}
                </Link>
              ))}
            </nav>
            <div className="p-3 border-t border-white/10">
              <form action={signOut}>
                <button type="submit" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
