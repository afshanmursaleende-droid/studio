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
    <header className="fixed top-8 left-0 right-0 z-50 px-6 flex justify-center pointer-events-none">
      <nav
        className={cn(
          "pointer-events-auto transition-all duration-700 glass-nav flex items-center justify-between px-10 py-4 shadow-2xl",
          isScrolled ? "w-full md:w-[850px] opacity-95" : "w-full md:w-[920px]"
        )}
      >
        <Link href="/" className="text-lg font-black tracking-tighter text-white font-headline">
          ZENVY
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {["HOME", "ABOUT", "SERVICES", "CONTACT"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[10px] font-extrabold tracking-[0.25em] text-white/60 hover:text-white transition-all duration-300"
            >
              {item}
            </Link>
          ))}
          <Link 
            href="/hub" 
            className="text-[10px] font-extrabold text-accent bg-accent/10 px-4 py-1.5 rounded-full tracking-[0.25em] hover:bg-accent hover:text-white transition-all"
          >
            HUB
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background/98 backdrop-blur-3xl z-40 md:hidden flex flex-col items-center justify-center space-y-10 animate-in fade-in zoom-in duration-300 pointer-events-auto">
          {["HOME", "ABOUT", "SERVICES", "CONTACT", "HUB"].map((item) => (
            <Link
              key={item}
              href={item === 'HUB' ? '/hub' : `#${item.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-black tracking-tighter font-headline text-white hover:text-accent transition-colors"
            >
              {item}
            </Link>
          ))}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-10 right-10 p-4 text-white"
          >
            <X size={32} />
          </button>
        </div>
      )}
    </header>
  )
}