"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, MessageCircle, Image, Sparkles, Settings, Crown } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", icon: Compass, label: "Explore" },
  { href: "/my-chats", icon: MessageCircle, label: "My Chats" },
  { href: "/gallery", icon: Image, label: "Gallery" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen glass-card border-r border-white/5 relative z-10 flex-shrink-0">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold-glow-sm">
            <Sparkles className="w-5 h-5 text-midnight-900" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none gold-text">Velvet AI</h1>
            <p className="text-xs text-white/30 mt-0.5">Premium Companions</p>
          </div>
        </div>
      </div>

      {/* Premium Badge */}
      <div className="mx-4 mt-4 p-3 rounded-xl bg-gradient-to-r from-yellow-500/10 to-amber-500/5 border border-yellow-500/20">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-gold-500" />
          <span className="text-xs font-semibold text-gold-400">Premium Active</span>
        </div>
        <p className="text-xs text-white/30 mt-1">Unlimited conversations</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "nav-active"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5"
              )}
            >
              <Icon className={clsx("w-4 h-4", isActive ? "text-gold-500" : "")} />
              {label}
              {label === "My Chats" && (
                <span className="ml-auto text-xs bg-gold-500 text-midnight-900 rounded-full px-2 py-0.5 font-bold">3</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/5">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-white/40 hover:text-white/70 hover:bg-white/5 transition-all"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
        <div className="mt-3 flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-500 to-amber-600 flex items-center justify-center text-sm font-bold text-midnight-900">
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white/80 truncate">You</p>
            <p className="text-xs text-white/30">Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
