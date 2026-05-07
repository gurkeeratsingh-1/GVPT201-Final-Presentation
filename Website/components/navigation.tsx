"use client"

import Link from "next/link"

interface NavItem {
  href: string
  label: string
}

interface NavigationProps {
  items?: NavItem[]
}

const defaultItems = [
  { href: "#intro", label: "Overview" },
  { href: "#pair1", label: "Topic I — COVID & Asian Discrimination" },
  { href: "#pair2", label: "Topic II — Immigration & Citizenship" },
  { href: "#summary", label: "Tactics Summary" },
]

export function Navigation({ items = defaultItems }: NavigationProps) {
  return (
    <nav 
      className="bg-[#faf8f3] border-b-2 border-[#c8baa8] sticky top-0 z-50 shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
      aria-label="Table of Contents"
    >
      <div className="max-w-[1100px] mx-auto px-8 flex items-center gap-0 overflow-x-auto">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-[#6a6a6a] no-underline py-[0.9rem] px-5 border-b-2 border-transparent transition-all duration-200 whitespace-nowrap hover:text-[#c9a227] hover:border-[#c9a227]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
