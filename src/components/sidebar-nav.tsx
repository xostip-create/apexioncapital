"use client"

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { Logo } from "@/components/logo"
import {
  LayoutDashboard,
  PieChart,
  ArrowLeftRight,
  Users,
  Settings,
  HelpCircle,
} from "lucide-react"
import { useUser } from "@/firebase"

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/portfolio", label: "Portfolio", icon: PieChart },
  { href: "/trading", label: "Trading", icon: ArrowLeftRight },
]

const adminLinks = [
  { href: "/management", label: "Management", icon: Users },
]

const bottomLinks = [
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help", icon: HelpCircle },
]

// For demo purposes, we'll hardcode an admin UID.
// In a real app, this would be managed via custom claims or a database role.
const ADMIN_UID = "gHZ9n7s2b9X8fJ2kP3s5t8YxVOE2"; // Replace with an actual admin UID from your Firebase project

export function SidebarNav() {
  const pathname = usePathname()
  const { user } = useUser();
  
  const isAdmin = user?.uid === ADMIN_UID;

  const visibleLinks = isAdmin ? [...links, ...adminLinks] : links;

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Logo />
          <span className="text-xl font-semibold">Apexion</span>
        </div>
      </SidebarHeader>
      <Separator />
      <SidebarContent className="p-2">
        <SidebarMenu>
          {visibleLinks.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} className="w-full">
                <SidebarMenuButton
                  isActive={pathname === link.href}
                  tooltip={link.label}
                  asChild={false} 
                >
                  <link.icon />
                  <span>{link.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <Separator />
      <SidebarFooter>
        <SidebarMenu>
          {bottomLinks.map((link) => (
             <SidebarMenuItem key={link.href}>
              <Link href={link.href} className="w-full">
                 <SidebarMenuButton
                  isActive={pathname === link.href}
                  tooltip={link.label}
                  className="text-sidebar-foreground/80 hover:text-sidebar-foreground"
                  asChild={false}
                >
                  <link.icon />
                  <span>{link.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </>
  )
}
