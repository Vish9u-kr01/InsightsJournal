"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getJournalEntries, JournalEntry } from "@/lib/journal";
import { PenLine, History, Sparkles, Flame, ChevronRight, Quote } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEntries(getJournalEntries());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const latestEntry = entries[0];

  return (
    <>
      <Navigation />
      <main className="flex-1 max-w-6xl mx-auto w-full p-6 space-y-16 animate-fade-in py-12">
        <section className="text-center space-y-8 py-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold animate-pulse">
            <Badge variant="default" className="bg-primary hover:bg-primary h-5 px-1.5 text-[10px]">NEW</Badge>
            Experience the Future of Reflection
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-3xl bg-primary shadow-2xl shadow-primary/40">
                <Flame className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-black font-headline tracking-tighter leading-none">
              Insight<span className="text-gradient">Journal</span>
            </h1>
            <p className="text-primary text-xl md:text-2xl font-bold tracking-[0.2em] uppercase">
              The AI that actually hears you.
            </p>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
              Transform your daily noise into clarity. We analyze, summarize, and map your emotional journey so you don't have to.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link href="/journal/new">
              <Button size="lg" className="h-14 px-10 rounded-2xl text-lg font-bold bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 gap-3">
                <PenLine className="w-6 h-6" /> Start Writing
              </Button>
            </Link>
            <Link href="/journal/history">
              <Button size="lg" variant="outline" className="h-14 px-10 rounded-2xl text-lg font-bold border-white/10 hover:bg-white/5 gap-3">
                View Timeline <ChevronRight className="w-6 h-6" />
              </Button>
            </Link>
          </div>
        </section>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="md:col-span-2 glass-card hover:border-primary/30 transition-all group">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-3xl font-extrabold flex items-center gap-3">
                    <Quote className="w-6 h-6 text-primary" /> Recent Chapter
                  </CardTitle>
                  <CardDescription className="text-muted-foreground font-medium">Your last deep reflection</CardDescription>
                </div>
                <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                  <Sparkles className="w-6 h-6" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {latestEntry ? (
                <div className="space-y-6">
                  <p className="text-xl md:text-2xl font-medium text-white/90 leading-relaxed italic">
                    "{latestEntry.content}"
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {latestEntry.aiAnalysis?.keywords.map((kw, i) => (
                      <Badge key={i} variant="secondary" className="bg-white/5 hover:bg-white/10 text-primary-foreground border-white/5 py-1 px-3">
                        #{kw}
                      </Badge>
                    ))}
                  </div>
                  <div className="pt-6 flex items-center justify-between border-t border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent" />
                      <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                        {new Date(latestEntry.date).toLocaleDateString(undefined, { dateStyle: 'long' })}
                      </span>
                    </div>
                    <Link href="/journal/history">
                      <Button variant="ghost" className="gap-2 font-bold hover:text-primary transition-colors">
                        View Full History <ChevronRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 space-y-6 border-2 border-dashed border-white/5 rounded-3xl">
                  <Quote className="w-16 h-16 text-white/10 mx-auto" />
                  <p className="text-muted-foreground font-medium text-xl">The pages of your legacy are waiting.</p>
                  <Link href="/journal/new">
                    <Button variant="outline" className="rounded-xl font-bold border-primary/20 text-primary hover:bg-primary/10">
                      Write Your First Entry
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="glass-card flex flex-col justify-between hover:border-accent/30 transition-all">
            <CardHeader>
              <CardTitle className="font-headline text-3xl font-extrabold">Insights</CardTitle>
              <CardDescription className="text-muted-foreground">What your mind says.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/journal/insights" className="block group">
                <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/5 group-hover:border-primary/40 transition-all">
                  <Sparkles className="w-8 h-8 text-primary mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">Mental Map</h4>
                  <p className="text-sm text-muted-foreground">Visualize your recurring emotional landscapes.</p>
                </div>
              </Link>
              <Link href="/journal/history" className="block group">
                <div className="p-6 rounded-3xl bg-white/5 border border-white/5 group-hover:border-white/20 transition-all">
                  <History className="w-8 h-8 text-white/60 mb-4" />
                  <h4 className="text-xl font-bold text-white mb-2">Deep Archive</h4>
                  <p className="text-sm text-muted-foreground">Search through every thought you've ever had.</p>
                </div>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}