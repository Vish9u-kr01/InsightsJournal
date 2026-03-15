"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, PenLine, History, Sparkles, Flame } from "lucide-react";

export function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/", icon: LayoutDashboard },
    { label: "New Entry", href: "/journal/new", icon: PenLine },
    { label: "Timeline", href: "/journal/history", icon: History },
    { label: "Insights", href: "/journal/insights", icon: Sparkles },
  ];

  return (
    <nav className="border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="p-2.5 rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
            <Flame className="w-6 h-6" />
          </div>
          <span className="font-headline text-2xl font-extrabold tracking-tight text-white">
            Insight<span className="text-primary">Journal</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2.5",
                pathname === item.href
                  ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(255,60,60,0.1)]"
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}