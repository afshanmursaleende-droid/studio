"use client"

import * as React from "react"
import { Layers, Zap, Search, Globe } from "lucide-react"

const services = [
  {
    icon: Layers,
    title: "Brand Architecture",
    desc: "Designing cohesive identity systems that command authority in any marketplace."
  },
  {
    icon: Zap,
    title: "Digital Performance",
    desc: "High-velocity campaign management with data-driven surgical precision.",
    hasProgress: true
  },
  {
    icon: Search,
    title: "Market Intelligence",
    desc: "Advanced research and positioning to identify high-yield growth corridors."
  },
  {
    icon: Globe,
    title: "Ecosystem Design",
    desc: "Building immersive digital platforms that convert through superior UX physics."
  }
]

export function Services() {
  return (
    <section id="services" className="py-40 px-6">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-24 scroll-reveal">
          <h2 className="text-[9px] font-black tracking-[0.3em] text-accent mb-6 uppercase">Services</h2>
          <h3 className="text-4xl md:text-5xl font-black font-headline tracking-tighter leading-[1.1]">
            ARCHITECTING THE <br /> UNCONVENTIONAL.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s, idx) => (
            <div 
              key={idx} 
              className="glass-card squircle p-10 group transition-all duration-500 hover:bg-white/[0.05] scroll-reveal"
            >
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mb-10 border border-white/5 group-hover:border-accent/30 transition-colors">
                <s.icon className="w-5 h-5 text-foreground group-hover:text-accent transition-colors" />
              </div>
              <h4 className="text-xl font-bold font-headline mb-4 tracking-tight">{s.title}</h4>
              <p className="text-foreground/40 text-sm leading-relaxed max-w-xs">{s.desc}</p>
              
              {s.hasProgress && (
                <div className="mt-10 h-[1px] w-full bg-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-accent w-2/3 shadow-[0_0_10px_rgba(70,168,199,0.5)]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}