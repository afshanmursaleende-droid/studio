"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent opacity-80" />
      </div>

      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none z-1" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none z-1" />
      
      <div className="container relative z-10 px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 glass-card squircle mb-8 animate-in slide-in-from-bottom-4 duration-1000">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest text-foreground/60">ESTABLISHED IN VOID</span>
          </div>
          
          <h1 className="text-5xl md:text-[100px] font-black leading-[0.9] tracking-tighter font-headline mb-10 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000">
            REDEFINING <br />
            <span className="text-transparent bg-clip-text liquid-titanium-gradient">PRESENCE</span>
          </h1>
          
          <p className="max-w-xl text-foreground/60 text-lg md:text-xl font-light mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            ZENVY is a full-service marketing agency architecturalizing the digital frontier through liquid design and strategic physics.
          </p>
          
          <div className="flex flex-col md:flex-row items-start gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
            <Button size="lg" className="h-14 px-10 squircle text-sm font-bold tracking-widest shimmer-effect bg-white text-black hover:bg-white/90">
              START PROJECT <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 squircle text-sm font-bold tracking-widest border-white/10 hover:bg-white/5 backdrop-blur-sm">
              OUR PHILOSOPHY
            </Button>
          </div>
        </div>

        <div className="relative hidden lg:block animate-in fade-in zoom-in duration-1000 delay-500">
          <div className="relative w-full aspect-square max-w-[450px] mx-auto float-animation">
            {/* Multi-layered decorative frames */}
            <div className="absolute inset-0 glass-card squircle rotate-6 scale-95 opacity-50 bg-gradient-to-br from-white/5 to-transparent" />
            <div className="absolute inset-0 glass-card squircle -rotate-3 scale-105 opacity-30 border-accent/20 bg-gradient-to-tr from-accent/10 to-transparent" />
            
            <div className="absolute inset-0 overflow-hidden squircle z-10 shadow-2xl border border-white/10 bg-white/[0.02] flex items-center justify-center">
              <div className="text-center p-12">
                <div className="text-accent/20 font-black text-6xl tracking-tighter opacity-20 mb-4 select-none">
                  ZENVY
                </div>
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-accent/30 to-transparent mx-auto" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-background/40 to-transparent pointer-events-none" />
            </div>

            {/* Floating indicator */}
            <div className="absolute -top-6 -right-6 glass-card squircle p-4 z-20 flex items-center gap-3 backdrop-blur-3xl border-white/20 animate-bounce">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase">AESTHETIC</div>
                <div className="text-xs font-black">TITANIUM V3</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
