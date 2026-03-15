
"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getJournalEntries, JournalEntry } from "@/lib/journal";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell, Pie, PieChart } from "recharts";
import { Brain, TrendingUp, Sparkles, Trees, Waves, Mountain } from "lucide-react";

export default function InsightsDashboard() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEntries(getJournalEntries());
    setMounted(true);
  }, []);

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
      <main className="flex-1 max-w-6xl mx-auto w-full p-6 animate-in fade-in duration-500 space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-headline font-bold text-primary">Mental Landscape</h1>
          <p className="text-muted-foreground">Personalized insights harvested from your reflective journey.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium uppercase tracking-widest opacity-80">Total Reflections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{totalEntries}</div>
              <p className="text-xs opacity-70 mt-1">Life stories captured</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Top Emotion</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <Brain className="w-8 h-8 text-accent" />
              <div>
                <div className="text-2xl font-bold capitalize">{mostCommonEmotion}</div>
                <p className="text-xs text-muted-foreground">Most consistent state</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Top Ambience</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              {favoredAmbience === 'forest' && <Trees className="w-8 h-8 text-accent" />}
              {favoredAmbience === 'ocean' && <Waves className="w-8 h-8 text-primary" />}
              {favoredAmbience === 'mountain' && <Mountain className="w-8 h-8 text-muted-foreground" />}
              <div>
                <div className="text-2xl font-bold capitalize">{favoredAmbience}</div>
                <p className="text-xs text-muted-foreground">Preferred refuge</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Momentum</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-primary" />
              <div>
                <div className="text-2xl font-bold">Stable</div>
                <p className="text-xs text-muted-foreground">Reflection consistency</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="shadow-sm border-primary/10">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Emotional Spectrum</CardTitle>
              <CardDescription>Primary feelings identified in your writing.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              {emotionData.length > 0 ? (
                <ChartContainer config={{
                  value: { label: "Occurrences", color: "hsl(var(--primary))" }
                }}>
                  <BarChart data={emotionData} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
                      width={100}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {emotionData.map((_, index) => (
                        <Cell key={index} fill={`hsl(var(--primary) / ${1 - index * 0.15})`} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground italic">
                  Not enough data to map your emotions yet.
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm border-primary/10">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Ambience Usage</CardTitle>
              <CardDescription>Where you find your peace.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              {totalEntries > 0 ? (
                <ChartContainer config={{
                  value: { label: "Entries", color: "hsl(var(--accent))" }
                }}>
                  <PieChart>
                    <Pie
                      data={ambienceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="hsl(var(--accent))" />
                      <Cell fill="hsl(var(--primary))" />
                      <Cell fill="hsl(var(--muted-foreground))" />
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground italic">
                  Complete a nature session to see these insights.
                </div>
              )}
              <div className="flex justify-center gap-6 text-sm mt-4">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-accent" /> Forest</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary" /> Ocean</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-muted-foreground" /> Mountain</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm border-primary/10">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              <CardTitle className="font-headline text-2xl">Trending Themes</CardTitle>
            </div>
            <CardDescription>The recurring words that define your current chapter.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {trendingKeywords.length > 0 ? (
                trendingKeywords.map(([kw, count], i) => (
                  <div 
                    key={i} 
                    className="flex items-center gap-2 px-6 py-3 bg-muted/50 rounded-2xl border border-primary/5 hover:bg-primary/5 transition-colors"
                  >
                    <span className="text-lg font-bold text-primary">#{kw}</span>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{count}</span>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground italic">Themes will emerge as you write more reflections.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
