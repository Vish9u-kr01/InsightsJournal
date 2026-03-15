
"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getJournalEntries, JournalEntry, deleteJournalEntry } from "@/lib/journal";
import { Search, Trees, Waves, Mountain, Calendar, Trash2, ChevronRight, Filter } from "lucide-react";
import { format } from "date-fns";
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
    if (confirm("Are you sure you want to delete this memory?")) {
      deleteJournalEntry(id);
      setEntries(getJournalEntries());
    }
  };

  return (
    <>
      <Navigation />
      <main className="flex-1 max-w-5xl mx-auto w-full p-6 animate-in fade-in duration-500">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <h1 className="text-4xl font-headline font-bold text-primary">Your Timeline</h1>
            <p className="text-muted-foreground">Every entry is a leaf on the tree of your growth.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search keywords or thoughts..."
                className="pl-10 h-11 rounded-xl bg-card border-primary/10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl">
                  <Filter className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setFilter("all")}>All Ambience</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilter("forest")}>Forest</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilter("ocean")}>Ocean</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilter("mountain")}>Mountain</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {filteredEntries.length > 0 ? (
          <div className="grid gap-8">
            {filteredEntries.map((entry) => (
              <Card key={entry.id} className="group overflow-hidden shadow-sm hover:shadow-md transition-all border-primary/10">
                <div className="flex flex-col md:flex-row h-full">
                  <div className={cn(
                    "w-full md:w-2 p-0",
                    entry.ambience === 'forest' ? "bg-accent" :
                    entry.ambience === 'ocean' ? "bg-primary" : "bg-muted-foreground"
                  )} />
                  <div className="flex-1">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-muted/50 text-primary">
                          {entry.ambience === 'forest' && <Trees className="w-6 h-6 text-accent" />}
                          {entry.ambience === 'ocean' && <Waves className="w-6 h-6 text-primary" />}
                          {entry.ambience === 'mountain' && <Mountain className="w-6 h-6 text-muted-foreground" />}
                        </div>
                        <div>
                          <CardTitle className="font-headline text-xl">
                            {entry.aiAnalysis?.emotion ? `${entry.aiAnalysis.emotion} reflection` : 'Daily reflection'}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(entry.date), "MMMM do, yyyy • h:mm a")}
                          </CardDescription>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleDelete(entry.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-lg leading-relaxed text-foreground/80">
                        {entry.content}
                      </p>
                      {entry.aiAnalysis?.summary && (
                        <div className="bg-accent/5 p-4 rounded-xl border border-accent/10">
                          <p className="text-sm italic font-medium text-accent">Summary: {entry.aiAnalysis.summary}</p>
                        </div>
                      )}
                    </CardContent>
                    <CardFooter className="flex flex-wrap gap-2 pt-0 pb-6">
                      {entry.aiAnalysis?.keywords.map((kw, i) => (
                        <Badge key={i} variant="secondary" className="bg-primary/5 text-primary border-none">
                          {kw}
                        </Badge>
                      ))}
                    </CardFooter>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-card rounded-3xl border border-dashed border-primary/20 space-y-4">
            <Search className="w-16 h-16 text-muted/30 mx-auto" />
            <h3 className="text-2xl font-headline font-bold text-muted-foreground">No entries found</h3>
            <p className="text-muted-foreground">Try a different search term or start a new reflection.</p>
          </div>
        )}
      </main>
    </>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}
