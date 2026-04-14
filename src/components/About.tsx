"use client"

import * as React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function About() {
  const image = PlaceHolderImages.find(img => img.id === 'about-team')

  return (
    <section id="about" className="py-32 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter mb-8">
              THE <span className="text-accent">TITANIUM</span> <br /> STANDARD.
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-10">
              In a digital landscape filled with noise, we offer clarity. Zenvy was born from the intersection of high-end aesthetics and performance engineering. We don't just market; we build ecosystems that feel as solid as metal yet as fluid as glass.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-black font-headline text-white mb-1">98%</div>
                <div className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase">Retention Rate</div>
              </div>
              <div>
                <div className="text-3xl font-black font-headline text-white mb-1">250M+</div>
                <div className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase">Revenue Driven</div>
              </div>
            </div>
          </div>
          
          <div className="relative lg:ml-auto w-full max-w-lg h-[600px] scroll-reveal">
            <div className="absolute inset-0 glass-card squircle rotate-3 scale-105 z-0" />
            <div className="absolute inset-0 overflow-hidden squircle z-10 shadow-2xl">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover transition-transform duration-1000 hover:scale-110"
                  data-ai-hint={image.imageHint}
                />
              )}
            </div>
            <div className="absolute -bottom-10 -left-10 glass-card squircle p-8 z-20 max-w-xs float-animation">
              <p className="text-sm font-medium italic">"The precision of their execution is unmatched in the industry."</p>
              <div className="mt-4 flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30" />
                <div className="text-[10px] font-bold tracking-widest">VP, GLOBAL TECH</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}