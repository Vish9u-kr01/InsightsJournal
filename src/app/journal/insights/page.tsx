"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getJournalEntries, JournalEntry } from "@/lib/journal";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, Cell, Pie, PieChart } from "recharts";
import { Brain, TrendingUp, Sparkles, Trees, Waves, Mountain, Loader2, Compass } from "lucide-react";

interface DeepInsights {
  narrativeSummary: string;
  growthAreas: string[];
  suggestedAction: string;
}

export default function InsightsDashboard() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [deepInsights, setDeepInsights] = useState<DeepInsights | null>(null);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const data = getJournalEntries();
    setEntries(data);
    setMounted(true);

    if (data.length >= 3) {
      fetchDeepInsights(data);
    }
  }, []);

  const fetchDeepInsights = async (journalEntries: JournalEntry[]) => {
    setIsLoadingInsights(true);
    try {
      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entries: journalEntries }),
      });
      const data = await res.json();
      setDeepInsights(data);
    } catch (error) {
      console.error("Failed to fetch deep insights:", error);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  if (!mounted) return null;

  // Stats calculation
  const totalEntries = entries.length;
  const emotionsMap: Record<string, number> = {};
  const ambienceMap: Record<string, number> = { forest: 0, ocean: 0, mountain: 0 };
  const keywordMap: Record<string, number> = {};

  entries.forEach(entry => {
    if (entry.aiAnalysis?.emotion) {
      emotionsMap[entry.aiAnalysis.emotion] = (emotionsMap[entry.aiAnalysis.emotion] || 0) + 1;
    }
    ambienceMap[entry.ambience] = (ambienceMap[entry.ambience] || 0) + 1;
    entry.aiAnalysis?.keywords.forEach(kw => {
      keywordMap[kw] = (keywordMap[kw] || 0) + 1;
    });
  });

  const emotionData = Object.entries(emotionsMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  const ambienceData = Object.entries(ambienceMap).map(([name, value]) => ({ name, value }));
  const trendingKeywords = Object.entries(keywordMap)
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  const mostCommonEmotion = emotionData[0]?.name || "Peaceful";
  const favoredAmbience = ambienceData.sort((a, b) => b.value - a.value)[0]?.name || "Forest";

  return (
    <>
      <Navigation />
      <main className="flex-1 max-w-6xl mx-auto w-full p-6 animate-fade-in py-12 space-y-12">
        <header className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-black font-headline text-white tracking-tighter">
            Mental <span className="text-gradient">Landscape</span>
          </h1>
          <p className="text-muted-foreground text-lg font-medium">Personalized insights harvested from your reflective journey.</p>
        </header>

        {/* Deep AI Narrative Insight */}
        <Card className="glass-card border-primary/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Sparkles className="w-32 h-32 text-primary" />
          </div>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                <Brain className="w-6 h-6" />
              </div>
              <CardTitle className="font-headline text-2xl font-black">The AI Architect's Review</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 relative z-10">
            {isLoadingInsights ? (
              <div className="flex items-center gap-4 py-8">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-xl font-medium text-white/60">Synthesizing your journey...</p>
              </div>
            ) : deepInsights ? (
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                  <p className="text-2xl font-medium leading-relaxed italic text-white/90">
                    "{deepInsights.narrativeSummary}"
                  </p>
                  <div className="pt-4 flex items-center gap-3 text-primary">
                    <Compass className="w-5 h-5" />
                    <span className="font-bold uppercase tracking-widest text-sm">Suggested Action:</span>
                    <span className="text-white/70 font-medium">{deepInsights.suggestedAction}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Themes of Growth</h4>
                  <div className="space-y-2">
                    {deepInsights.growthAreas.map((area, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-sm font-medium text-white/80">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-muted-foreground">
                <p className="text-lg">Reflect on 3 or more entries to unlock the Deep Narrative review.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-primary text-primary-foreground shadow-2xl shadow-primary/20 border-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-black uppercase tracking-[0.2em] opacity-80">Total Reflections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-5xl font-black font-headline">{totalEntries}</div>
              <p className="text-xs font-bold opacity-70 mt-2">Life stories captured</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Top Emotion</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-accent/10 text-accent">
                <Brain className="w-8 h-8" />
              </div>
              <div>
                <div className="text-2xl font-black capitalize text-white">{mostCommonEmotion}</div>
                <p className="text-xs text-muted-foreground font-bold">Most consistent state</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Top Ambience</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                {favoredAmbience === 'forest' && <Trees className="w-8 h-8" />}
                {favoredAmbience === 'ocean' && <Waves className="w-8 h-8" />}
                {favoredAmbience === 'mountain' && <Mountain className="w-8 h-8" />}
              </div>
              <div>
                <div className="text-2xl font-black capitalize text-white">{favoredAmbience}</div>
                <p className="text-xs text-muted-foreground font-bold">Preferred refuge</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Momentum</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/5 text-primary">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div>
                <div className="text-2xl font-black text-white">Stable</div>
                <p className="text-xs text-muted-foreground font-bold">Consistency level</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-headline text-3xl font-black">Emotional Spectrum</CardTitle>
              <CardDescription className="font-medium">Primary feelings identified in your writing.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] p-8">
              {emotionData.length > 0 ? (
                <ChartContainer config={{
                  value: { label: "Occurrences", color: "hsl(var(--primary))" }
                }}>
                  <BarChart data={emotionData} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      tick={{ fill: 'hsl(var(--foreground))', fontSize: 14, fontWeight: 'bold' }}
                      width={100}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                      {emotionData.map((_, index) => (
                        <Cell key={index} fill={`hsl(var(--primary) / ${1 - index * 0.15})`} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground italic text-xl font-medium">
                  Not enough data to map your emotions.
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="font-headline text-3xl font-black">Ambience Usage</CardTitle>
              <CardDescription className="font-medium">Where you find your peace.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] p-8">
              {totalEntries > 0 ? (
                <ChartContainer config={{
                  value: { label: "Entries", color: "hsl(var(--accent))" }
                }}>
                  <PieChart>
                    <Pie
                      data={ambienceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      <Cell fill="hsl(var(--accent))" />
                      <Cell fill="hsl(var(--primary))" />
                      <Cell fill="hsl(var(--muted-foreground))" />
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground italic text-xl font-medium">
                  Complete a session to see these insights.
                </div>
              )}
              <div className="flex justify-center gap-8 text-sm mt-8">
                <div className="flex items-center gap-2 font-bold"><div className="w-3 h-3 rounded-full bg-accent" /> Forest</div>
                <div className="flex items-center gap-2 font-bold"><div className="w-3 h-3 rounded-full bg-primary" /> Ocean</div>
                <div className="flex items-center gap-2 font-bold"><div className="w-3 h-3 rounded-full bg-muted-foreground" /> Mountain</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-primary" />
              <CardTitle className="font-headline text-3xl font-black">Trending Themes</CardTitle>
            </div>
            <CardDescription className="font-medium">The recurring words that define your current chapter.</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-wrap gap-4">
              {trendingKeywords.length > 0 ? (
                trendingKeywords.map(([kw, count], i) => (
                  <div 
                    key={i} 
                    className="flex items-center gap-3 px-6 py-4 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/20 transition-all hover:bg-primary/5"
                  >
                    <span className="text-xl font-black text-primary">#{kw}</span>
                    <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-black">{count}</span>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground italic text-lg font-medium">Themes will emerge as you write more reflections.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
