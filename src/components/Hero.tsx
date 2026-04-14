
"use client"

import * as React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroBg = PlaceHolderImages.find(img => img.id === 'hero-bg')
  const heroAbstract = PlaceHolderImages.find(img => img.id === 'hero-abstract')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Layer */}
      <div className="absolute inset-0 z-0">
        {heroBg && (
          <Image 
            src={heroBg.imageUrl}
            alt={heroBg.description}
            fill
            className="object-cover opacity-40 scale-105"
            priority
            data-ai-hint={heroBg.imageHint}
          />
        )}
        {/* Layered Vignettes and Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-black/40 backdrop-grayscale-[0.3]" />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[180px] pointer-events-none z-1" />
      
      <div className="container relative z-10 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 glass-card squircle mb-8 animate-in slide-in-from-bottom-4 duration-1000">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-[10px] font-bold tracking-widest text-foreground/60 uppercase">The Digital Frontier</span>
            </div>
            
            <h1 className="text-6xl md:text-[110px] font-black leading-[0.85] tracking-tighter font-headline mb-10 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000">
              IDEAS TO <br />
              <span className="text-transparent bg-clip-text liquid-titanium-gradient">REALITY.</span>
            </h1>
            
            <p className="max-w-xl text-foreground/80 text-lg md:text-2xl font-light mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
              We are a titanium-grade creative agency that transforms your vision into unforgettable digital experiences.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-start gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
              <Button size="lg" className="h-16 px-12 squircle text-sm font-bold tracking-widest shimmer-effect bg-white text-black hover:bg-white/90">
                OUR SERVICES <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-12 squircle text-sm font-bold tracking-widest border-white/20 bg-black/40 hover:bg-white/5 backdrop-blur-md">
                GET IN TOUCH
              </Button>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="relative w-full aspect-square animate-in fade-in zoom-in duration-1000 delay-500">
              {/* Decorative Glass Layers */}
              <div className="absolute inset-0 glass-card squircle rotate-6 scale-95 opacity-50 blur-sm" />
              <div className="absolute inset-0 glass-card squircle -rotate-3 translate-x-4 translate-y-4" />
              
              {/* Main Image Container */}
              <div className="absolute inset-0 overflow-hidden squircle shadow-2xl border border-white/10 float-animation">
                {heroAbstract && (
                  <Image 
                    src={heroAbstract.imageUrl}
                    alt={heroAbstract.description}
                    fill
                    className="object-cover transition-transform duration-[2000ms] hover:scale-110"
                    data-ai-hint={heroAbstract.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 shimmer-effect opacity-30" />
              </div>

              {/* Float Micro-card */}
              <div className="absolute -bottom-6 -left-6 glass-card squircle p-6 z-20 backdrop-blur-3xl border-white/20 float-animation [animation-delay:-2s]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center">
                    <div className="w-4 h-4 bg-accent rounded-full animate-ping" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black tracking-widest uppercase text-white">Live Render</div>
                    <div className="text-[9px] text-foreground/40 font-bold uppercase">90 FPS Titanium Engine</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
