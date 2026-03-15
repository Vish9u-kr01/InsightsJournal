"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Trees, Waves, Mountain, Send, Loader2, Sparkles } from "lucide-react";
import { AmbienceType, saveJournalEntry } from "@/lib/journal";
import { analyzeJournalEntry } from "@/ai/flows/analyze-journal-entry";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export default function NewEntry() {
  const router = useRouter();
  const { toast } = useToast();
  const [content, setContent] = useState("");
  const [ambience, setAmbience] = useState<AmbienceType>("forest");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ambiences = [
    { id: "forest", icon: Trees, label: "Forest Whispers", desc: "Rustling leaves and birdsong.", image: "forest-ambience" },
    { id: "ocean", icon: Waves, label: "Ocean Depths", desc: "Rhythmic waves and salty air.", image: "ocean-ambience" },
    { id: "mountain", icon: Mountain, label: "Mountain Peaks", desc: "Crisp air and silent stone.", image: "mountain-ambience" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    try {
      // AI Analysis
      const analysis = await analyzeJournalEntry({ entryText: content });

      // Save to localStorage
      saveJournalEntry({
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        content,
        ambience,
        aiAnalysis: analysis,
      });

      toast({
        title: "Journey Captured",
        description: "Your reflection has been preserved with nature's wisdom.",
      });

      router.push("/journal/history");
    } catch (error) {
      console.error(error);
      toast({
        title: "Analysis Failed",
        description: "We couldn't analyze your entry, but it has been saved.",
        variant: "destructive",
      });
      // Save anyway if AI fails
      saveJournalEntry({
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        content,
        ambience,
      });
      router.push("/journal/history");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedAmbience = ambiences.find(a => a.id === ambience);
  const ambienceImg = PlaceHolderImages.find(img => img.id === selectedAmbience?.image);

  return (
    <>
      <Navigation />
      <main className="flex-1 max-w-4xl mx-auto w-full p-6 animate-in fade-in duration-500">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-3 space-y-6">
            <header>
              <h1 className="text-3xl font-headline font-bold text-primary mb-2">Preserve a Moment</h1>
              <p className="text-muted-foreground">Let your thoughts flow freely. Nature is listening.</p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="reflection" className="text-lg font-headline">Your Reflection</Label>
                <Textarea
                  id="reflection"
                  placeholder="Today, I felt..."
                  className="min-h-[300px] text-lg resize-none p-6 rounded-2xl border-primary/20 focus-visible:ring-accent"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent" /> AI analysis will reveal your emotional landscape.
                </p>
                <Button
                  type="submit"
                  disabled={isSubmitting || !content.trim()}
                  className="h-12 px-8 rounded-full text-lg gap-2"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>Submit Reflection <Send className="w-4 h-4" /></>
                  )}
                </Button>
              </div>
            </form>
          </div>

          <aside className="md:col-span-2 space-y-6">
            <Card className="overflow-hidden shadow-lg border-primary/10">
              <div className="relative h-40">
                <Image
                  src={ambienceImg?.imageUrl || "https://picsum.photos/seed/forest/600/400"}
                  alt={ambience}
                  fill
                  className="object-cover transition-all duration-700"
                  data-ai-hint={ambience}
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-headline text-xl font-bold">{selectedAmbience?.label}</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <Label className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4 block">
                  Select Ambience
                </Label>
                <RadioGroup
                  value={ambience}
                  onValueChange={(v) => setAmbience(v as AmbienceType)}
                  className="grid gap-3"
                >
                  {ambiences.map((a) => (
                    <div key={a.id}>
                      <RadioGroupItem
                        value={a.id}
                        id={a.id}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={a.id}
                        className="flex items-center gap-4 p-4 rounded-xl border-2 border-transparent bg-muted/50 cursor-pointer peer-data-[state=checked]:border-accent peer-data-[state=checked]:bg-card transition-all"
                      >
                        <div className={cn(
                          "p-2 rounded-lg",
                          ambience === a.id ? "bg-accent text-accent-foreground" : "bg-primary/10 text-primary"
                        )}>
                          <a.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold">{a.label}</p>
                          <p className="text-xs text-muted-foreground">{a.desc}</p>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-none">
              <CardContent className="p-6">
                <h4 className="font-headline font-bold text-primary mb-2">Writer&apos;s Tip</h4>
                <p className="text-sm text-primary/80">
                  Focus on sensory details—what you heard, saw, and felt in your heart. Let the chosen nature ambience guide your rhythm.
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </>
  );
}
