"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Heart, Share2 } from "lucide-react";
import { characters } from "@/lib/characters";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

// Sample gallery items with gradient previews since we don't have real images
const galleryItems = characters.flatMap((char) =>
  [1, 2].map((n) => ({
    id: `${char.id}-${n}`,
    characterId: char.id,
    name: char.name,
    emoji: char.emoji,
    avatarColor: char.avatarColor,
    accentColor: char.accentColor,
    liked: Math.random() > 0.5,
    title: char.title,
  }))
);

export default function GalleryPage() {
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);
  const [liked, setLiked] = useState<Record<string, boolean>>(
    Object.fromEntries(galleryItems.map((g) => [g.id, g.liked]))
  );

  return (
    <div className="page-container">
      <Sidebar />
      <main className="main-content pb-20 md:pb-0">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-xl font-bold text-white mb-1">
              Photo <span className="gold-text">Gallery</span>
            </h1>
            <p className="text-xs text-white/30">Generated photos from your conversations</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="relative cursor-pointer group"
                onClick={() => setSelected(item)}
              >
                <div className={`aspect-square rounded-2xl bg-gradient-to-br ${item.avatarColor} flex items-center justify-center overflow-hidden relative shadow-glass`}>
                  <span className="text-6xl select-none">{item.emoji}</span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                  </div>
                  {/* Like button */}
                  <button
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-all"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLiked((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                    }}
                  >
                    <Heart className={`w-3 h-3 ${liked[item.id] ? "text-red-400 fill-red-400" : "text-white"}`} />
                  </button>
                </div>
              </motion.div>
            ))}

            {/* Empty state CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="aspect-square rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-gold-500/30 transition-colors"
            >
              <span className="text-3xl">📸</span>
              <p className="text-xs text-white/30 text-center px-2">Request photos in chat</p>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Image modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`aspect-square rounded-2xl bg-gradient-to-br ${selected.avatarColor} flex items-center justify-center relative`}>
                <span className="text-9xl">{selected.emoji}</span>
              </div>
              <div className="mt-4 flex items-center justify-between px-2">
                <div>
                  <h3 className="font-bold text-white">{selected.name}</h3>
                  <p className="text-xs text-white/40">{selected.title}</p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setLiked((prev) => ({ ...prev, [selected.id]: !prev[selected.id] }))}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    <Heart className={`w-5 h-5 ${liked[selected.id] ? "text-red-400 fill-red-400" : "text-white"}`} />
                  </button>
                  <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <button
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                onClick={() => setSelected(null)}
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
