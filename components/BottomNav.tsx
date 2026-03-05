"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, MessageCircle, Image, Sparkles } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", icon: Compass, label: "Explore" },
  { href: "/my-chats", icon: MessageCircle, label: "Chats" },
  { href: "/gallery", icon: Image, label: "Gallery" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-white/10 px-2 pb-safe">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all duration-200 min-w-[64px]",
                isActive ? "text-gold-500" : "text-white/40 hover:text-white/60"
              )}
            >
              <Icon className={clsx("w-5 h-5", isActive && "drop-shadow-[0_0_6px_rgba(251,191,36,0.8)]")} />
              <span className="text-[10px] font-medium">{label}</span>
              {isActive && <div className="w-1 h-1 rounded-full bg-gold-500" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
