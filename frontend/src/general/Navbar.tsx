"use client"

import { FloatingDock } from "@/components/ui/floating-dock"
import {
  IconHome,
  IconCategory,
  IconChartLine,
  IconUser,
  IconSettings,
} from "@tabler/icons-react"
import { ExpandingSearchDock } from "@/components/ui/expanding-search-dock-shadcnui"
import { useSearch } from "@/context/SearchContext"

export default function Navbar() {
  const { setSearchQuery } = useSearch()

  const links = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/",
    },
    {
      title: "Categories",
      icon: (
        <IconCategory className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/category",
    },
    {
      title: "Food Tracking",
      icon: (
        <IconChartLine className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/tracker",
    },
    {
      title: "Profile",
      icon: (
        <IconUser className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/user-login",
    },
    {
      title: "Settings",
      icon: (
        <IconSettings className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/settings",
    },
  ]

  return (
    <div className="fixed bottom-10 left-0 right-0 z-[10000] flex flex-col items-center gap-4 pointer-events-none">
      <div className="pointer-events-auto">
        <ExpandingSearchDock 
          onSearch={(query) => setSearchQuery(query)} 
          placeholder="Filter by calories..." 
        />
      </div>
      <div className="pointer-events-auto">
        <FloatingDock items={links} />
      </div>
    </div>
  )
}
