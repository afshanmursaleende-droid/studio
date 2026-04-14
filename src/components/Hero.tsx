
"use client"

import * as React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Cinematic Layer */}
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <Image 
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-60 scale-105 animate-in fade-in zoom-in duration-1000"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        {/* Layered Vignettes and Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-black/40 backdrop-grayscale-[0.5]" />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[180px] pointer-events-none z-1" />
      
      <div className="container relative z-10 px-6 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 glass-card squircle mb-8 animate-in slide-in-from-bottom-4 duration-1000">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-[10px] font-bold tracking-widest text-foreground/60 uppercase">The Digital Frontier</span>
        </div>
        
        <h1 className="text-6xl md:text-[140px] font-black leading-[0.8] tracking-tighter font-headline mb-10 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000">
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
