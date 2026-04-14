"use client"

import * as React from "react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-32 px-6 border-t border-white/[0.03]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-lg font-black tracking-tighter font-headline mb-8 block">
              ZENVY
            </Link>
            <p className="text-foreground/30 max-w-xs text-[11px] leading-relaxed uppercase tracking-wider">
              An independent creative laboratory specialized in branding and digital transformation for high-velocity companies.
            </p>
          </div>
          
          <div>
            <h4 className="text-[9px] font-black tracking-[0.3em] uppercase text-foreground/20 mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['About', 'Services', 'Philosophy', 'Careers'].map(item => (
                <li key={item}>
                  <Link href="#" className="text-[11px] font-medium text-foreground/40 hover:text-accent transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[9px] font-black tracking-[0.3em] uppercase text-foreground/20 mb-8">Connect</h4>
            <ul className="space-y-4">
              {['LinkedIn', 'Instagram', 'X (Twitter)', 'Behance'].map(item => (
                <li key={item}>
                  <Link href="#" className="text-[11px] font-medium text-foreground/40 hover:text-accent transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/[0.03]">
          <p className="text-[8px] font-bold tracking-[0.3em] text-foreground/20 uppercase">
            © 2024 ZENVY AGENCY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-10 mt-6 md:mt-0">
            <Link href="#" className="text-[8px] font-bold tracking-[0.3em] text-foreground/20 hover:text-accent transition-colors uppercase">Privacy</Link>
            <Link href="#" className="text-[8px] font-bold tracking-[0.3em] text-foreground/20 hover:text-accent transition-colors uppercase">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}