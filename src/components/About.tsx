"use client"

import * as React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function About() {
  const image = PlaceHolderImages.find(img => img.id === 'about-team')

  return (
    <section id="about" className="py-40 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter mb-10 leading-[1.1]">
              THE <span className="text-accent">TITANIUM</span> <br /> STANDARD.
            </h2>
            <p className="text-foreground/50 text-base leading-relaxed mb-12 max-w-lg">
              In a digital landscape filled with noise, we offer clarity. Zenvy was born from the intersection of high-end aesthetics and performance engineering. We don't just market; we build ecosystems that feel as solid as metal yet as fluid as glass.
            </p>
            
            <div className="grid grid-cols-2 gap-12">
              <div>
                <div className="text-3xl font-black font-headline text-white mb-2 tracking-tighter">98%</div>
                <div className="text-[9px] font-bold tracking-[0.25em] text-foreground/30 uppercase">Retention Rate</div>
              </div>
              <div>
                <div className="text-3xl font-black font-headline text-white mb-2 tracking-tighter">250M+</div>
                <div className="text-[9px] font-bold tracking-[0.25em] text-foreground/30 uppercase">Revenue Driven</div>
              </div>
            </div>
          </div>
          
          <div className="relative w-full max-w-xl h-[650px] scroll-reveal">
            <div className="absolute inset-0 overflow-hidden squircle z-10 shadow-3xl bg-white/[0.02]">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                  data-ai-hint={image.imageHint}
                />
              )}
            </div>
            
            {/* Floating Testimonial Card */}
            <div className="absolute -bottom-8 -left-8 glass-card squircle p-8 z-20 max-w-[280px] float-animation">
              <p className="text-xs font-medium text-white/70 leading-relaxed italic">
                "The precision of their execution is unmatched in the industry."
              </p>
              <div className="mt-6 flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30" />
                <div className="text-[9px] font-bold tracking-widest text-white/40">VP, GLOBAL TECH</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}