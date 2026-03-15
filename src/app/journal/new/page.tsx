"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Trees, Waves, Mountain, Send, Loader2, Sparkles, Flame } from "lucide-react";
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
    { id: "forest", icon: Trees, label: "Forest", desc: "Rustling leaves", image: "forest-ambience" },
    { id: "ocean", icon: Waves, label: "Ocean", desc: "Rhythmic waves", image: "ocean-ambience" },
    { id: "mountain", icon: Mountain, label: "Mountain", desc: "Crisp peaks", image: "mountain-ambience" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    try {
      const analysis = await analyzeJournalEntry({ entryText: content });
      saveJournalEntry({
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        content,
        ambience,
        aiAnalysis: analysis,
      });

      toast({
        title: "Thought Preserved",
        description: "Your journey has been analyzed and stored.",
      });

      router.push("/journal/history");
    } catch (error) {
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
      <main className="flex-1 max-w-5xl mx-auto w-full p-6 animate-fade-in py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <header className="space-y-3">
              <h1 className="text-5xl font-black font-headline text-white tracking-tight">Capture Your <span className="text-gradient">Legacy</span></h1>
              <p className="text-muted-foreground text-lg font-medium">Write without filters. Our AI will handle the meaning.</p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <Textarea
                  id="reflection"
                  placeholder="Speak your truth..."
                  className="min-h-[450px] text-xl font-medium leading-relaxed resize-none p-8 rounded-3xl bg-white/5 border-white/5 focus-visible:ring-primary focus-visible:bg-white/[0.08] transition-all placeholder:text-white/20"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>

              <div className="flex items-center justify-between p-6 glass-card rounded-3xl">
                <p className="text-sm text-muted-foreground flex items-center gap-3 font-medium">
                  <Sparkles className="w-5 h-5 text-primary" /> AI analysis active
                </p>
                <Button
                  type="submit"
                  disabled={isSubmitting || !content.trim()}
                  className="h-14 px-10 rounded-2xl text-lg font-bold bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 gap-3"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>Submit Reflection <Send className="w-5 h-5" /></>
                  )}
                </Button>
              </div>
            </form>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <Card className="glass-card overflow-hidden group">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={ambienceImg?.imageUrl || "https://picsum.photos/seed/forest/800/600"}
                  alt={ambience}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60"
                  data-ai-hint={ambience}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-headline text-3xl font-black text-white">{selectedAmbience?.label}</h3>
                  <p className="text-primary font-bold uppercase tracking-widest text-xs">Environment</p>
                </div>
              </div>
              <CardContent className="p-8">
                <RadioGroup
                  value={ambience}
                  onValueChange={(v) => setAmbience(v as AmbienceType)}
                  className="grid gap-4"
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
                        className={cn(
                          "flex items-center gap-4 p-5 rounded-2xl border border-white/5 bg-white/5 cursor-pointer transition-all hover:bg-white/10 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10",
                          ambience === a.id && "shadow-[0_0_20px_rgba(255,60,60,0.05)]"
                        )}
                      >
                        <div className={cn(
                          "p-3 rounded-xl",
                          ambience === a.id ? "bg-primary text-white" : "bg-white/5 text-white/40"
                        )}>
                          <a.icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-white">{a.label}</p>
                          <p className="text-xs text-muted-foreground font-medium">{a.desc}</p>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Flame className="w-6 h-6 text-primary" />
                <h4 className="font-headline font-black text-xl text-primary">Creator's Wisdom</h4>
              </div>
              <p className="text-muted-foreground font-medium leading-relaxed italic">
                "The truth is often found between the lines. Don't think, just breathe and let the gradient of your mind reveal itself."
              </p>
            </Card>
          </aside>
        </div>
      </main>
    </>
  );
}