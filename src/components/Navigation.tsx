"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-6 flex justify-center pointer-events-none">
      <nav
        className={cn(
          "pointer-events-auto transition-all duration-500 glass-nav squircle flex items-center justify-between px-8 py-3",
          isScrolled ? "w-[90%] md:w-[600px] scale-95" : "w-full md:w-[800px] scale-100"
        )}
      >
        <Link href="/" className="text-xl font-bold tracking-tighter text-foreground font-headline">
          ZENVY
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {["HOME", "ABOUT", "SERVICES", "CONTACT"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[11px] font-semibold tracking-[0.15em] text-foreground/70 hover:text-foreground transition-opacity"
            >
              {item}
            </Link>
          ))}
          <Link 
            href="/hub" 
            className="text-[11px] font-bold text-accent tracking-[0.1em] hover:brightness-125 transition-all"
          >
            HUB
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-xl z-40 md:hidden flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-300 pointer-events-auto">
          {["HOME", "ABOUT", "SERVICES", "CONTACT", "HUB"].map((item) => (
            <Link
              key={item}
              href={item === 'HUB' ? '/hub' : `#${item.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-bold tracking-tighter font-headline hover:text-accent transition-colors"
            >
              {item}
            </Link>
          ))}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-10 right-10 p-4"
          >
            <X size={32} />
          </button>
        </div>
      )}
    </header>
  )
}