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
    desc: "High-velocity campaign management with data-driven surgical precision."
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
    <section id="services" className="py-32 px-6 bg-white/[0.02]">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-20 scroll-reveal">
          <h2 className="text-sm font-bold tracking-[0.3em] text-accent mb-6">SERVICES</h2>
          <h3 className="text-4xl md:text-5xl font-black font-headline tracking-tighter">
            ARCHITECTING THE <br /> UNCONVENTIONAL.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, idx) => (
            <div 
              key={idx} 
              className="glass-card squircle p-12 group hover:translate-y-[-10px] transition-all duration-500 hover:bg-white/[0.05] scroll-reveal"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/[0.05] flex items-center justify-center mb-8 border border-white/10 group-hover:border-accent/50 transition-colors">
                <s.icon className="w-8 h-8 text-foreground group-hover:text-accent transition-colors" />
              </div>
              <h4 className="text-2xl font-bold font-headline mb-4">{s.title}</h4>
              <p className="text-foreground/50 leading-relaxed max-w-sm">{s.desc}</p>
              <div className="mt-8 h-1 w-0 group-hover:w-full bg-accent transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}