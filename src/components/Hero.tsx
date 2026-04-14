"use client"

import * as React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const bgImage = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image Layer */}
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImage.imageUrl}
            alt={bgImage.description}
            fill
            priority
            className="object-cover opacity-20 grayscale brightness-[0.7]"
            data-ai-hint={bgImage.imageHint}
          />
          {/* Deep gradient overlays to ensure text pop and premium feel */}
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,hsl(var(--background))_100%)] opacity-80" />
        </div>
      )}

      <div className="container relative z-10 px-6 text-center">
        {/* Established Badge */}
        <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.02] mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <span className="w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_rgba(70,168,199,0.8)]" />
          <span className="text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase">Established in Void</span>
        </div>
        
        {/* Main Headline */}
        <h1 className="text-[12vw] md:text-[110px] font-black leading-[0.9] tracking-tighter font-headline mb-10 text-white animate-in fade-in slide-in-from-bottom-8 duration-1000">
          REDEFINING <br />
          <span className="titanium-text-gradient">PRESENCE.</span>
        </h1>
        
        {/* Description */}
        <p className="max-w-2xl mx-auto text-white/40 text-sm md:text-base font-medium leading-relaxed mb-14 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200 uppercase tracking-wider">
          ZENVY is a full-service marketing agency architecturalizing <br className="hidden md:block" />
          the digital frontier through liquid design and strategic physics.
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
          <Button size="lg" className="h-14 px-10 rounded-full text-[10px] font-bold tracking-[0.2em] bg-white text-black hover:bg-white/90 transition-all duration-300">
            START PROJECT <ArrowRight className="ml-2 w-3.5 h-3.5" />
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-10 rounded-full text-[10px] font-bold tracking-[0.2em] border-white/10 bg-transparent hover:bg-white/[0.03] text-white transition-all duration-300">
            OUR PHILOSOPHY
          </Button>
        </div>
      </div>

      {/* Background Ambience / Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05)_0%,transparent_50%)] pointer-events-none -z-10" />
    </section>
  )
}
