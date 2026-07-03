"use client"

import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"

const navLinks = [
  ["About",    "/about"],
  ["Services", "/services"],
  ["Barbers",  "/barbers"],
  ["Contact",  "/contact"],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const onHero = usePathname() === "/"

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${
      onHero ? "bg-transparent" : "bg-white/95 backdrop-blur shadow-[0_1px_0_rgba(26,23,20,0.06)]"
    }`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        <Link href="/" className={`font-display text-sm uppercase tracking-[0.25em] ${onHero ? "text-white" : "text-ink"}`}>
          Union Haus
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map(([label, href]) => (
            <Link key={href} href={href}
              className={`text-[11px] uppercase tracking-[0.2em] transition ${
                onHero ? "text-white/60 hover:text-white" : "text-muted hover:text-ink"
              }`}>
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/book"
          className={`hidden rounded-full px-5 py-2 text-[10px] uppercase tracking-[0.2em] transition md:block ${
            onHero
              ? "border border-white/40 text-white hover:bg-white hover:text-ink"
              : "bg-ink text-white hover:bg-goldmuted"
          }`}>
          Book Now
        </Link>

        <button onClick={() => setOpen(!open)} aria-label="Menu"
          className={`flex flex-col gap-1.5 md:hidden ${onHero ? "text-white" : "text-ink"}`}>
          <span className={`block h-px w-6 bg-current transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-current transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="bg-white px-6 py-6 shadow-sm md:hidden">
          {[...navLinks, ["Book Now", "/book"]].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className="block py-3 text-[11px] uppercase tracking-[0.2em] text-ink">
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
