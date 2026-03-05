"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Star, Users } from "lucide-react";
import { Character } from "@/lib/characters";

interface CharacterCardProps {
  character: Character;
  index: number;
}

function formatNumber(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return n.toString();
}

export default function CharacterCard({ character, index }: CharacterCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      className="group relative"
    >
      <div className="glass-card glass-card-hover rounded-2xl overflow-hidden cursor-pointer shadow-glass">
        {/* Avatar Area */}
        <div className={`relative h-52 bg-gradient-to-br ${character.avatarColor} overflow-hidden`}>
          {/* Abstract pattern overlay */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id={`pattern-${character.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="20" cy="20" r="8" fill="rgba(255,255,255,0.3)" />
                  <circle cx="0" cy="0" r="4" fill="rgba(255,255,255,0.2)" />
                  <circle cx="40" cy="40" r="4" fill="rgba(255,255,255,0.2)" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#pattern-${character.id})`} />
            </svg>
          </div>

          {/* Big emoji avatar */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-8xl filter drop-shadow-lg select-none">{character.emoji}</span>
          </div>

          {/* Online status */}
          <div className="absolute top-3 left-3">
            {character.online ? (
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1">
                <div className="w-2 h-2 rounded-full bg-emerald-400 online-pulse" />
                <span className="text-xs font-medium text-emerald-300">Online</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1">
                <div className="w-2 h-2 rounded-full bg-white/30" />
                <span className="text-xs font-medium text-white/50">Offline</span>
              </div>
            )}
          </div>

          {/* Rating */}
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1">
            <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
            <span className="text-xs font-semibold text-white">{character.rating}</span>
          </div>

          {/* Gradient bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-midnight-900/90 to-transparent" />
        </div>

        {/* Info Area */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-bold text-lg text-white leading-none">{character.name}</h3>
              <p className="text-xs text-gold-400 mt-0.5 font-medium">{character.title}</p>
            </div>
            <span className="text-sm text-white/40 font-medium">{character.age}y</span>
          </div>

          {/* Personality tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {character.personality.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{
                  background: `${character.accentColor}18`,
                  border: `1px solid ${character.accentColor}35`,
                  color: character.accentColor,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-3 mb-4 text-xs text-white/30">
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{formatNumber(character.messages)} chats</span>
            </div>
          </div>

          {/* CTA Button */}
          <Link href={`/chat/${character.id}`}>
            <button className="btn-gold w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 animate-pulse-gold group-hover:animate-none">
              <span className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Chat Now
              </span>
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
