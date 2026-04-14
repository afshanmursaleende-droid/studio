"use client"

import * as React from "react"
import { Navigation } from "@/components/Navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Loader2, Send, Sparkles, FileText, Share2, Lightbulb } from "lucide-react"
import { generateCampaignIdeas } from "@/ai/flows/generate-campaign-ideas"
import { suggestAdCopy } from "@/ai/flows/suggest-ad-copy-flow"
import { draftContentOutlines } from "@/ai/flows/draft-content-outlines"

export default function AIHubPage() {
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<any>(null)

  // Campaign Inputs
  const [industry, setIndustry] = React.useState("")
  const [objectives, setObjectives] = React.useState("")

  // Ad Copy Inputs
  const [productDesc, setProductDesc] = React.useState("")

  // Outline Inputs
  const [topic, setTopic] = React.useState("")
  const [audience, setAudience] = React.useState("")

  const handleCampaignGen = async () => {
    setLoading(true)
    try {
      const res = await generateCampaignIdeas({ industry, marketingObjectives: objectives })
      setResult(res)
    } finally {
      setLoading(false)
    }
  }

  const handleAdCopyGen = async () => {
    setLoading(true)
    try {
      const res = await suggestAdCopy({ 
        productDescription: productDesc, 
        targetPlatforms: ["Google Ads", "Instagram", "LinkedIn"] 
      })
      setResult(res)
    } finally {
      setLoading(false)
    }
  }

  const handleOutlineGen = async () => {
    setLoading(true)
    try {
      const res = await draftContentOutlines({ topic, targetAudience: audience, format: 'blog post' })
      setResult(res)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <Navigation />
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <Badge variant="outline" className="mb-4 squircle text-accent border-accent/20">STAFF INTERNAL TOOL</Badge>
            <h1 className="text-4xl md:text-5xl font-black font-headline tracking-tighter">MARKETING <span className="text-accent">HUB</span></h1>
            <p className="text-foreground/50 mt-2">Augmenting creativity with titanium-grade intelligence.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="h-1 w-24 bg-accent/20 rounded-full overflow-hidden">
              <div className="h-full bg-accent w-2/3 animate-pulse" />
            </div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-foreground/40">AI UPTIME: 99.9%</span>
          </div>
        </div>

        <Tabs defaultValue="campaigns" className="space-y-8">
          <TabsList className="glass-card squircle p-1 bg-white/[0.02]">
            <TabsTrigger value="campaigns" className="squircle px-6 py-2 data-[state=active]:bg-accent data-[state=active]:text-white">
              <Lightbulb className="mr-2 w-4 h-4" /> CAMPAIGNS
            </TabsTrigger>
            <TabsTrigger value="adcopy" className="squircle px-6 py-2 data-[state=active]:bg-accent data-[state=active]:text-white">
              <Share2 className="mr-2 w-4 h-4" /> AD COPY
            </TabsTrigger>
            <TabsTrigger value="outlines" className="squircle px-6 py-2 data-[state=active]:bg-accent data-[state=active]:text-white">
              <FileText className="mr-2 w-4 h-4" /> CONTENT
            </TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-6">
              <Card className="glass-card squircle border-none overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-sm font-bold tracking-[0.1em] uppercase">Input Parameters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <TabsContent value="campaigns" className="space-y-4 m-0">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase">Industry</label>
                      <Input placeholder="e.g. Fintech, Luxury Fashion" value={industry} onChange={(e) => setIndustry(e.target.value)} className="bg-white/5 border-white/10 squircle h-12" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase">Objectives</label>
                      <Textarea placeholder="e.g. Increase brand awareness, high-ticket leads" value={objectives} onChange={(e) => setObjectives(e.target.value)} className="bg-white/5 border-white/10 squircle min-h-[120px]" />
                    </div>
                    <Button onClick={handleCampaignGen} disabled={loading || !industry} className="w-full squircle h-12 bg-white text-black hover:bg-white/90">
                      {loading ? <Loader2 className="animate-spin" /> : <><Sparkles className="mr-2 w-4 h-4" /> GENERATE IDEAS</>}
                    </Button>
                  </TabsContent>

                  <TabsContent value="adcopy" className="space-y-4 m-0">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase">Product Description</label>
                      <Textarea placeholder="Describe the product or service in detail..." value={productDesc} onChange={(e) => setProductDesc(e.target.value)} className="bg-white/5 border-white/10 squircle min-h-[200px]" />
                    </div>
                    <Button onClick={handleAdCopyGen} disabled={loading || !productDesc} className="w-full squircle h-12 bg-white text-black hover:bg-white/90">
                      {loading ? <Loader2 className="animate-spin" /> : <><Sparkles className="mr-2 w-4 h-4" /> SUGGEST COPY</>}
                    </Button>
                  </TabsContent>

                  <TabsContent value="outlines" className="space-y-4 m-0">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase">Topic</label>
                      <Input placeholder="e.g. The Future of SaaS Design" value={topic} onChange={(e) => setTopic(e.target.value)} className="bg-white/5 border-white/10 squircle h-12" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase">Audience</label>
                      <Input placeholder="e.g. CMOs, Senior Developers" value={audience} onChange={(e) => setAudience(e.target.value)} className="bg-white/5 border-white/10 squircle h-12" />
                    </div>
                    <Button onClick={handleOutlineGen} disabled={loading || !topic} className="w-full squircle h-12 bg-white text-black hover:bg-white/90">
                      {loading ? <Loader2 className="animate-spin" /> : <><Sparkles className="mr-2 w-4 h-4" /> DRAFT OUTLINE</>}
                    </Button>
                  </TabsContent>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <div className="glass-card squircle min-h-[600px] p-8 overflow-y-auto">
                {!result ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-40">
                    <div className="w-20 h-20 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center mb-6">
                      <Sparkles className="w-8 h-8 text-foreground/20" />
                    </div>
                    <h3 className="text-xl font-bold font-headline mb-2">Ready for Analysis</h3>
                    <p className="text-foreground/30 text-sm max-w-xs">Enter your project parameters and let Zenvy Intelligence construct your initial draft.</p>
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-2xl font-black font-headline tracking-tighter uppercase">Generated Results</h3>
                      <Button variant="ghost" size="sm" onClick={() => setResult(null)} className="text-[10px] font-bold tracking-widest text-foreground/40 hover:text-accent">CLEAR</Button>
                    </div>

                    {/* Rendering Results based on Content */}
                    {result.campaignIdeas && (
                      <div className="space-y-8">
                        {result.campaignIdeas.map((idea: any, i: number) => (
                          <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                            <h4 className="text-lg font-bold text-accent mb-3">{idea.title}</h4>
                            <p className="text-sm text-foreground/60 leading-relaxed mb-4">{idea.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {idea.suggestedChannels.map((c: string) => <Badge key={c} variant="secondary" className="bg-white/5 text-[9px] tracking-widest">{c}</Badge>)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {result.adCopySuggestions && (
                      <div className="space-y-8">
                        {result.adCopySuggestions.map((ad: any, i: number) => (
                          <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                            <Badge className="mb-4 bg-accent/20 text-accent border-none">{ad.platform}</Badge>
                            <h4 className="text-xl font-bold font-headline mb-2">{ad.headline}</h4>
                            <p className="text-sm text-foreground/60 leading-relaxed mb-6 whitespace-pre-line">{ad.body}</p>
                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                              <span className="text-[10px] font-bold tracking-widest text-foreground/30">CTA: {ad.callToAction}</span>
                              <Button variant="outline" size="sm" className="h-8 squircle text-[10px]">COPY</Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {result.outline && (
                      <div className="space-y-8">
                        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                           <h4 className="text-sm font-bold tracking-widest text-foreground/40 uppercase mb-4">Structure</h4>
                           <div className="prose prose-invert max-w-none text-sm text-foreground/70 leading-relaxed whitespace-pre-line">
                             {result.outline}
                           </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                           <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                              <h4 className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase mb-3">SEO Keywords</h4>
                              <div className="flex flex-wrap gap-2">
                                {result.suggestedKeywords.map((k: string) => <Badge key={k} variant="secondary" className="bg-white/5 text-[9px]">{k}</Badge>)}
                              </div>
                           </div>
                           <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5">
                              <h4 className="text-[10px] font-bold tracking-widest text-foreground/40 uppercase mb-3">CTA Variations</h4>
                              <ul className="space-y-2">
                                {result.callToActionIdeas.map((cta: string, i: number) => <li key={i} className="text-[11px] text-foreground/60">• {cta}</li>)}
                              </ul>
                           </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  )
}