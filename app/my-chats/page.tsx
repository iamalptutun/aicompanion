"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Star } from "lucide-react";
import { characters } from "@/lib/characters";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

const recentChats = characters.slice(0, 4);

const sampleLastMessages: Record<string, string> = {
  luna: "I'd love to show you my latest piece...",
  zara: "The algorithm is actually quite elegant when you think about it.",
  sofia: "You absolutely deserve the best, darling.",
  nova: "Music says what words cannot...",
};

export default function MyChatsPage() {
  return (
    <div className="page-container">
      <Sidebar />
      <main className="main-content pb-20 md:pb-0">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-xl font-bold text-white mb-1">
              My <span className="gold-text">Chats</span>
            </h1>
            <p className="text-xs text-white/30 mb-6">Your recent conversations</p>
          </motion.div>

          <div className="space-y-3">
            {recentChats.map((char, i) => (
              <motion.div
                key={char.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link href={`/chat/${char.id}`}>
                  <div className="glass-card glass-card-hover rounded-2xl p-4 flex items-center gap-4 cursor-pointer">
                    <div className="relative flex-shrink-0">
                      <div className={`w-13 h-13 w-12 h-12 rounded-full bg-gradient-to-br ${char.avatarColor} flex items-center justify-center text-2xl`}>
                        {char.emoji}
                      </div>
                      {char.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-midnight-900" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-semibold text-white text-sm">{char.name}</span>
                        <span className="text-xs text-white/30">Just now</span>
                      </div>
                      <p className="text-xs text-white/40 truncate">{sampleLastMessages[char.id] || "..."}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                        <span className="text-xs text-gold-400">{char.rating}</span>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-gold-500" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Suggestions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <h2 className="text-sm font-semibold text-white/50 mb-3 uppercase tracking-wider">Discover More</h2>
            <div className="grid grid-cols-2 gap-3">
              {characters.slice(4).map((char, i) => (
                <Link key={char.id} href={`/chat/${char.id}`}>
                  <div className="glass-card glass-card-hover rounded-2xl p-3 flex items-center gap-3 cursor-pointer">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${char.avatarColor} flex items-center justify-center text-xl`}>
                      {char.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-xs">{char.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MessageCircle className="w-3 h-3 text-gold-400" />
                        <span className="text-xs text-gold-400">Chat</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
