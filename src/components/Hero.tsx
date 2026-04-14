
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Centered Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[180px] pointer-events-none z-0" />
      
      <div className="container relative z-10 px-6 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 glass-card squircle mb-8 animate-in slide-in-from-bottom-4 duration-1000">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-[10px] font-bold tracking-widest text-foreground/60 uppercase">The Digital Frontier</span>
        </div>
        
        <h1 className="text-6xl md:text-[110px] font-black leading-[0.85] tracking-tighter font-headline mb-10 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000">
          IDEAS TO <br />
          <span className="text-transparent bg-clip-text liquid-titanium-gradient">REALITY.</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-foreground/80 text-lg md:text-2xl font-light mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
          We are a titanium-grade creative agency that transforms your vision into unforgettable digital experiences.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
          <Button size="lg" className="h-16 px-12 squircle text-sm font-bold tracking-widest shimmer-effect bg-white text-black hover:bg-white/90">
            OUR SERVICES <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="h-16 px-12 squircle text-sm font-bold tracking-widest border-white/20 bg-black/40 hover:bg-white/5 backdrop-blur-md">
            GET IN TOUCH
          </Button>
        </div>
      </div>
    </section>
  )
}
