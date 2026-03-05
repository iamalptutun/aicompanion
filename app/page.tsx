"use client";

import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Flame, Stars } from "lucide-react";
import { characters } from "@/lib/characters";
import CharacterCard from "@/components/CharacterCard";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import { useState } from "react";

const filters = ["All", "Online", "Artists", "Tech", "Lifestyle", "Adventure", "Music", "Wellness"];

export default function ExplorePage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = characters.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === "All" ||
      (activeFilter === "Online" && c.online) ||
      c.personality.some(p => p.toLowerCase().includes(activeFilter.toLowerCase())) ||
      c.title.toLowerCase().includes(activeFilter.toLowerCase());
    return matchSearch && matchFilter;
  });

  return (
    <div className="page-container">
      <Sidebar />
      <main className="main-content pb-20 md:pb-0">
        {/* Header */}
        <div className="sticky top-0 z-20 glass-card border-b border-white/5 px-6 py-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            {/* Title row */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-xl font-bold text-white">
                  Discover <span className="gold-text">Companions</span>
                </h1>
                <p className="text-xs text-white/30 mt-0.5">{characters.filter(c => c.online).length} companions online now</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-gold-500/10 border border-gold-500/20 rounded-full px-3 py-1.5">
                  <Flame className="w-3 h-3 text-gold-500" />
                  <span className="text-xs text-gold-400 font-semibold">Trending</span>
                </div>
              </div>
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search companions..."
                className="input-gold w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/30 transition-all"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                <SlidersHorizontal className="w-4 h-4 text-white/40" />
              </button>
            </div>

            {/* Filter pills */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`flex-shrink-0 text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                    activeFilter === filter
                      ? "bg-gold-500 text-midnight-900 shadow-gold-glow-sm"
                      : "bg-white/5 text-white/50 border border-white/10 hover:bg-white/10 hover:text-white/70"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="max-w-4xl mx-auto px-6 py-6">
          {/* Featured banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 rounded-2xl overflow-hidden relative p-6 glass-card border border-gold-500/15"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-violet-500/5" />
            <div className="relative flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Stars className="w-4 h-4 text-gold-400" />
                  <span className="text-xs font-semibold text-gold-400 uppercase tracking-wider">Featured</span>
                </div>
                <h2 className="text-lg font-bold text-white">Meet Our Premium Companions</h2>
                <p className="text-sm text-white/40 mt-1">Sophisticated AI with unique personalities crafted for deep connection</p>
              </div>
              <div className="text-4xl hidden sm:block">✨</div>
            </div>
          </motion.div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-white/30">
              <span className="text-4xl mb-4 block">🔍</span>
              <p>No companions found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((character, i) => (
                <CharacterCard key={character.id} character={character} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
