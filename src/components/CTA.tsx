"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 blur-[150px] pointer-events-none" />
      <div className="container mx-auto relative z-10 text-center">
        <div className="max-w-4xl mx-auto glass-card squircle p-16 md:p-24 overflow-hidden shimmer-effect">
          <h2 className="text-4xl md:text-7xl font-black font-headline tracking-tighter mb-8 leading-[0.9]">
            READY TO BE <br /> <span className="text-accent">LEGENDARY?</span>
          </h2>
          <p className="text-foreground/60 text-lg mb-12 max-w-lg mx-auto">
            Our systems are currently operating at peak capacity. We only accept 2 new clients per quarter to maintain precision.
          </p>
          <Button size="lg" className="h-16 px-12 squircle text-md font-bold tracking-[0.2em] bg-white text-black hover:bg-white/90">
            APPLY NOW
          </Button>
          
          <div className="mt-16 flex items-center justify-center space-x-12 opacity-30 grayscale invert">
            {/* Simple logo placeholders */}
            <div className="font-black text-2xl tracking-tighter">APPLE</div>
            <div className="font-black text-2xl tracking-tighter">TESLA</div>
            <div className="font-black text-2xl tracking-tighter">NIKE</div>
          </div>
        </div>
      </div>
    </section>
  )
}