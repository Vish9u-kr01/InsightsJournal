"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getJournalEntries, JournalEntry } from "@/lib/journal";
import { PenLine, History, Sparkles, Trees, Waves, Mountain, Quote } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Dashboard() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEntries(getJournalEntries());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const latestEntry = entries[0];
  const heroImage = PlaceHolderImages.find(img => img.id === 'journal-hero');

  return (
    <>
      <Navigation />
      <main className="flex-1 max-w-5xl mx-auto w-full p-6 space-y-8 animate-in fade-in duration-500">
        <section className="relative h-[300px] rounded-3xl overflow-hidden shadow-xl border bg-card">
          <Image
            src={heroImage?.imageUrl || "https://picsum.photos/seed/journal/1200/600"}
            alt="InsightJournal AI"
            fill
            className="object-cover opacity-80"
            priority
            data-ai-hint="minimalist journal"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-8 text-primary-foreground">
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">Welcome to InsightJournal AI.</h1>
            <p className="text-lg opacity-90 max-w-lg">A tranquil space to capture your thoughts amidst the whispers of nature.</p>
          </div>
        </section>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 shadow-sm border-primary/10 hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-2xl">Recent Reflection</CardTitle>
                  <CardDescription>Your last journey into mindfulness</CardDescription>
                </div>
                {latestEntry?.ambience === 'forest' && <Trees className="w-8 h-8 text-accent" />}
                {latestEntry?.ambience === 'ocean' && <Waves className="w-8 h-8 text-primary" />}
                {latestEntry?.ambience === 'mountain' && <Mountain className="w-8 h-8 text-muted-foreground" />}
              </div>
            </CardHeader>
            <CardContent>
              {latestEntry ? (
                <div className="space-y-4">
                  <p className="text-lg italic text-muted-foreground line-clamp-3">
                    &quot;{latestEntry.content}&quot;
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {latestEntry.aiAnalysis?.keywords.map((kw, i) => (
                      <span key={i} className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium">#{kw}</span>
                    ))}
                  </div>
                  <div className="pt-4 flex items-center justify-between border-t">
                    <span className="text-sm text-muted-foreground">
                      Captured on {new Date(latestEntry.date).toLocaleDateString(undefined, { dateStyle: 'long' })}
                    </span>
                    <Link href="/journal/history">
                      <Button variant="ghost" size="sm" className="gap-2">
                        Read More <History className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <Quote className="w-12 h-12 text-muted/30 mx-auto" />
                  <p className="text-muted-foreground">The pages are waiting for your first story.</p>
                  <Link href="/journal/new">
                    <Button variant="outline" className="gap-2">
                      Begin Journey <PenLine className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-sm border-primary/10 hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/journal/new" className="block">
                <Button className="w-full justify-start h-14 text-lg gap-4" variant="default">
                  <PenLine className="w-6 h-6" /> Write Entry
                </Button>
              </Link>
              <Link href="/journal/history" className="block">
                <Button className="w-full justify-start h-14 text-lg gap-4" variant="secondary">
                  <History className="w-6 h-6" /> Browse History
                </Button>
              </Link>
              <Link href="/journal/insights" className="block">
                <Button className="w-full justify-start h-14 text-lg gap-4" variant="outline">
                  <Sparkles className="w-6 h-6 text-accent" /> View Insights
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
