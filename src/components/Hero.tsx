
"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const abstractImage = PlaceHolderImages.find(img => img.id === 'hero-abstract')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[180px] pointer-events-none z-0" />
      
      <div className="container relative z-10 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 glass-card squircle mb-8 animate-in slide-in-from-bottom-4 duration-1000">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-[10px] font-bold tracking-widest text-foreground/60 uppercase">The Digital Frontier</span>
            </div>
            
            <h1 className="text-5xl md:text-[90px] font-black leading-[0.85] tracking-tighter font-headline mb-10 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000">
              IDEAS TO <br />
              <span className="text-transparent bg-clip-text liquid-titanium-gradient">REALITY.</span>
            </h1>
            
            <p className="max-w-2xl mx-auto lg:mx-0 text-foreground/80 text-lg md:text-xl font-light mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
              We are a titanium-grade creative agency that transforms your vision into unforgettable digital experiences.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
              <Button size="lg" className="h-16 px-12 squircle text-sm font-bold tracking-widest shimmer-effect bg-white text-black hover:bg-white/90">
                OUR SERVICES <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-12 squircle text-sm font-bold tracking-widest border-white/20 bg-black/40 hover:bg-white/5 backdrop-blur-md">
                GET IN TOUCH
              </Button>
            </div>
          </div>

          {/* Visual Focal Point - Floating Image Card */}
          <div className="lg:col-span-5 relative flex justify-center items-center py-12 lg:py-0">
             <div className="relative w-full aspect-square max-w-[450px] float-animation">
                <div className="absolute inset-0 glass-card squircle rotate-6 scale-95 opacity-50 z-0" />
                <div className="absolute inset-4 glass-card squircle -rotate-3 z-10 overflow-hidden shadow-2xl border-white/10">
                   {abstractImage && (
                     <Image 
                       src={abstractImage.imageUrl}
                       alt={abstractImage.description}
                       fill
                       className="object-cover transition-transform duration-700 hover:scale-110"
                       data-ai-hint={abstractImage.imageHint}
                     />
                   )}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                   <div className="absolute bottom-6 left-6 flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center backdrop-blur-md border border-accent/30">
                         <Sparkles className="w-4 h-4 text-accent" />
                      </div>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-white/80">TITANIUM-CORE</span>
                   </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-24 h-24 glass-card squircle flex items-center justify-center z-20 animate-pulse">
                   <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center">
                      <div className="w-4 h-4 bg-accent rounded-full" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
