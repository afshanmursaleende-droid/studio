"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none z-1" />
      
      <div className="container relative z-10 px-6 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 glass-card squircle mb-8 animate-in slide-in-from-bottom-4 duration-1000">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-[10px] font-bold tracking-widest text-foreground/60">ESTABLISHED IN VOID</span>
        </div>
        
        <h1 className="text-6xl md:text-[120px] font-black leading-[0.85] tracking-tighter font-headline mb-10 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000">
          REDEFINING <br />
          <span className="text-transparent bg-clip-text liquid-titanium-gradient">PRESENCE</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-foreground/60 text-lg md:text-xl font-light mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
          ZENVY is a full-service marketing agency architecturalizing the digital frontier through liquid design and strategic physics.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
          <Button size="lg" className="h-14 px-10 squircle text-sm font-bold tracking-widest shimmer-effect bg-white text-black hover:bg-white/90">
            START PROJECT <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-10 squircle text-sm font-bold tracking-widest border-white/10 hover:bg-white/5 backdrop-blur-sm">
            OUR PHILOSOPHY
          </Button>
        </div>
      </div>
    </section>
  )
}
