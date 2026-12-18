'use client'

import { useState } from 'react'
import { Menu, ShieldCheck, X } from 'lucide-react'

const links = [
  { href: '#intro', label: 'مقدمة' },
  { href: '#tips', label: 'نصائح الحماية' },
  { href: '#threats', label: 'أشهر التهديدات' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <nav
        aria-label="التنقل الرئيسي"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
      >
        <a href="#intro" className="flex items-center gap-2 text-lg font-bold">
          <ShieldCheck className="size-7 text-accent" aria-hidden="true" />
          <span>درع البيانات</span>
        </a>

        <ul className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-4 py-2 font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-lg p-2 transition-colors hover:bg-accent hover:text-accent-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          <span className="sr-only">{open ? 'إغلاق القائمة' : 'فتح القائمة'}</span>
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="flex flex-col gap-1 border-t border-primary-foreground/10 px-5 pb-4 pt-2 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
