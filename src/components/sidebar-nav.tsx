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
  Settings,
  HelpCircle,
} from "lucide-react"
import { useTranslation } from "@/context/translation-context"

export function SidebarNav() {
  const pathname = usePathname()
  const { t } = useTranslation();

  const links = [
    { href: "/", label: t("Dashboard"), icon: LayoutDashboard },
    { href: "/portfolio", label: t("Portfolio"), icon: PieChart },
    { href: "/trading", label: t("Trading"), icon: ArrowLeftRight },
  ]
  
  const bottomLinks = [
    { href: "/settings", label: t("Settings"), icon: Settings },
    { href: "/help", label: t("Help"), icon: HelpCircle },
  ]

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
          {links.map((link) => (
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
