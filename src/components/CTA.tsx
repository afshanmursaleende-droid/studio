"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="py-40 px-6 relative">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto glass-card squircle p-20 md:p-32 text-center shimmer-effect">
          <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter mb-10 leading-[1.1]">
            READY TO BE <br /> <span className="text-accent">LEGENDARY?</span>
          </h2>
          <p className="text-foreground/40 text-sm mb-12 max-w-md mx-auto leading-relaxed uppercase tracking-widest">
            Our systems are currently operating at peak capacity. We only accept 2 new clients per quarter.
          </p>
          <Button size="lg" className="h-14 px-12 rounded-full text-[10px] font-extrabold tracking-[0.25em] bg-white text-black hover:bg-white/90 shadow-2xl mb-20">
            APPLY NOW
          </Button>
          
          <div className="flex items-center justify-center space-x-12 opacity-20 grayscale brightness-200">
            <div className="font-black text-xl tracking-tighter">APPLE</div>
            <div className="font-black text-xl tracking-tighter">TESLA</div>
            <div className="font-black text-xl tracking-tighter">NIKE</div>
          </div>
        </div>
      </div>
    </section>
  )
}