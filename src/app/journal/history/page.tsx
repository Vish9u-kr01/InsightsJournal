"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getJournalEntries, JournalEntry, deleteJournalEntry } from "@/lib/journal";
import { Search, Trees, Waves, Mountain, Calendar, Trash2, Filter, Sparkles, Quote } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function JournalHistory() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEntries(getJournalEntries());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const filteredEntries = entries.filter((entry) => {
    const matchesSearch = entry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.aiAnalysis?.keywords.some(kw => kw.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filter === "all" || entry.ambience === filter;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id: string) => {
    if (confirm("Delete this legacy entry?")) {
      deleteJournalEntry(id);
      setEntries(getJournalEntries());
    }
  };

  return (
    <>
      <Navigation />
      <main className="flex-1 max-w-6xl mx-auto w-full p-6 animate-fade-in py-12 space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-black font-headline text-white tracking-tighter">Your <span className="text-gradient">Timeline</span></h1>
            <p className="text-muted-foreground text-lg font-medium">Every thought is a coordinate in your history.</p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
              <Input
                placeholder="Find a memory..."
                className="pl-12 h-14 rounded-2xl bg-white/5 border-white/10 text-lg font-medium focus:bg-white/10 transition-all placeholder:text-white/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-white/10 hover:bg-white/10">
                  <Filter className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-card/90 backdrop-blur-xl border-white/10">
                <DropdownMenuItem className="focus:bg-primary/20" onClick={() => setFilter("all")}>All Timelines</DropdownMenuItem>
                <DropdownMenuItem className="focus:bg-primary/20" onClick={() => setFilter("forest")}>Forest</DropdownMenuItem>
                <DropdownMenuItem className="focus:bg-primary/20" onClick={() => setFilter("ocean")}>Ocean</DropdownMenuItem>
                <DropdownMenuItem className="focus:bg-primary/20" onClick={() => setFilter("mountain")}>Mountain</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {filteredEntries.length > 0 ? (
          <div className="grid gap-12">
            {filteredEntries.map((entry) => (
              <Card key={entry.id} className="glass-card group overflow-hidden hover:border-primary/20 transition-all">
                <div className="flex flex-col md:flex-row h-full">
                  <div className={cn(
                    "w-full md:w-3 p-0",
                    entry.ambience === 'forest' ? "bg-accent" :
                    entry.ambience === 'ocean' ? "bg-primary" : "bg-white/10"
                  )} />
                  <div className="flex-1">
                    <CardHeader className="flex flex-row items-start justify-between p-8">
                      <div className="flex items-center gap-6">
                        <div className="p-4 rounded-2xl bg-white/5 text-primary border border-white/5 group-hover:bg-primary/10 transition-colors">
                          {entry.ambience === 'forest' && <Trees className="w-8 h-8 text-accent" />}
                          {entry.ambience === 'ocean' && <Waves className="w-8 h-8 text-primary" />}
                          {entry.ambience === 'mountain' && <Mountain className="w-8 h-8 text-white/40" />}
                        </div>
                        <div className="space-y-1">
                          <CardTitle className="font-headline text-3xl font-black text-white capitalize tracking-tight">
                            {entry.aiAnalysis?.emotion || 'Reflection'}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2 text-muted-foreground font-bold uppercase tracking-widest text-xs">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(entry.date), "MMMM do, yyyy • h:mm a")}
                          </CardDescription>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl"
                        onClick={() => handleDelete(entry.id)}
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </CardHeader>
                    <CardContent className="px-8 pb-8 space-y-8">
                      <p className="text-2xl font-medium leading-relaxed text-white/90 italic">
                        "{entry.content}"
                      </p>
                      {entry.aiAnalysis?.summary && (
                        <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 relative">
                          <Sparkles className="absolute -top-3 -left-3 w-8 h-8 text-primary/40" />
                          <p className="text-sm font-bold text-primary mb-2 uppercase tracking-widest">AI Summary</p>
                          <p className="text-lg text-white/70 font-medium italic">{entry.aiAnalysis.summary}</p>
                        </div>
                      )}
                    </CardContent>
                    <CardFooter className="px-8 pb-8 flex flex-wrap gap-3">
                      {entry.aiAnalysis?.keywords.map((kw, i) => (
                        <Badge key={i} variant="secondary" className="bg-white/5 text-primary border-white/5 hover:bg-white/10 py-1.5 px-4 rounded-full font-bold">
                          #{kw}
                        </Badge>
                      ))}
                    </CardFooter>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-40 glass-card rounded-[3rem] border-dashed border-white/5 space-y-8">
            <Quote className="w-24 h-24 text-white/5 mx-auto" />
            <div className="space-y-2">
              <h3 className="text-4xl font-black font-headline text-white">No Echoes Found</h3>
              <p className="text-muted-foreground text-xl font-medium">Try a different search or begin a new journey.</p>
            </div>
            <Link href="/journal/new">
              <Button className="h-14 px-10 rounded-2xl text-lg font-bold bg-primary shadow-xl shadow-primary/20">
                New Reflection
              </Button>
            </Link>
          </div>
        )}
      </main>
    </>
  );
}