"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Camera, MoreVertical, Phone, Video, Info, Smile, Paperclip, X, ZoomIn } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { getCharacter } from "@/lib/characters";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  imageUrl?: string;
  isImage?: boolean;
}

export default function ChatPage() {
  const { id } = useParams();
  const router = useRouter();
  const character = getCharacter(id as string);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [viewImage, setViewImage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!character) return;
    // Initial greeting
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages([
        {
          id: "0",
          role: "assistant",
          content: `Hi there! I'm ${character.name}. ${character.description.split(".")[0]}. I'm so glad you're here — what would you like to talk about? 💫`,
          timestamp: new Date(),
        },
      ]);
    }, 1500);
  }, [character]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (!character) {
    return (
      <div className="page-container items-center justify-center">
        <div className="text-center">
          <p className="text-white/50 mb-4">Character not found</p>
          <Link href="/" className="text-gold-400 underline">Back to Explore</Link>
        </div>
      </div>
    );
  }

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          character: {
            name: character.name,
            title: character.title,
            personality: character.personality,
            backstory: character.backstory,
          },
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + "_ai",
          role: "assistant",
          content: data.response || "I'm here with you. Tell me more...",
          timestamp: new Date(),
        },
      ]);
    } catch {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + "_err",
          role: "assistant",
          content: "I seem to be having trouble connecting. Give me just a moment...",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const requestPhoto = async () => {
    if (isGeneratingImage) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: "Can I see a photo of you? 📸",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsGeneratingImage(true);

    try {
      const res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visualPrompt: character.visualPrompt, characterName: character.name }),
      });
      const data = await res.json();
      setIsGeneratingImage(false);
      if (data.imageUrl) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString() + "_img",
            role: "assistant",
            content: `Here's a photo for you 😊`,
            imageUrl: data.imageUrl,
            isImage: true,
            timestamp: new Date(),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString() + "_noimg",
            role: "assistant",
            content: data.fallback || "I couldn't send a photo right now, but I'm right here with you 💕",
            timestamp: new Date(),
          },
        ]);
      }
    } catch {
      setIsGeneratingImage(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + "_err",
          role: "assistant",
          content: "I couldn't send a photo right now, but imagine me smiling at you 😊",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const formatTime = (d: Date) =>
    d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="page-container">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Chat Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card border-b border-white/5 px-4 py-3 flex items-center gap-3 flex-shrink-0"
        >
          <Link href="/" className="md:hidden p-2 rounded-xl hover:bg-white/10 text-white/60 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>

          {/* Avatar */}
          <div className="relative">
            <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${character.avatarColor} flex items-center justify-center text-2xl shadow-lg`}>
              {character.emoji}
            </div>
            {character.online && (
              <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-midnight-900 online-pulse" />
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-white text-sm leading-none">{character.name}</h2>
            <p className="text-xs text-white/40 mt-0.5 truncate">{character.title}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-xl hover:bg-white/10 text-white/40 hover:text-white/70 transition-colors">
              <Phone className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-xl hover:bg-white/10 text-white/40 hover:text-white/70 transition-colors">
              <Video className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-xl hover:bg-white/10 text-white/40 hover:text-white/70 transition-colors">
              <Info className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 pb-4">
          {/* Character intro card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-xs text-center mb-6"
          >
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${character.avatarColor} flex items-center justify-center text-4xl mx-auto mb-3 shadow-lg`}>
              {character.emoji}
            </div>
            <h3 className="font-bold text-white">{character.name}, {character.age}</h3>
            <p className="text-xs text-gold-400 mb-2">{character.title}</p>
            <p className="text-xs text-white/40 leading-relaxed">{character.description}</p>
            <div className="flex flex-wrap gap-1.5 justify-center mt-3">
              {character.personality.map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/50">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}
              >
                {msg.role === "assistant" && (
                  <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${character.avatarColor} flex items-center justify-center text-base flex-shrink-0 mt-auto mb-1`}>
                    {character.emoji}
                  </div>
                )}
                <div className={`max-w-[75%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  {msg.isImage && msg.imageUrl ? (
                    <div className="bubble-ai rounded-2xl overflow-hidden p-2 cursor-pointer" onClick={() => setViewImage(msg.imageUrl!)}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={msg.imageUrl}
                        alt="Generated"
                        className="rounded-xl max-w-[200px] max-h-[200px] object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                      />
                      <p className="text-xs text-white/60 mt-1 px-1">{msg.content}</p>
                      <div className="flex items-center gap-1 text-xs text-white/30 mt-1 px-1">
                        <ZoomIn className="w-3 h-3" />
                        <span>Tap to expand</span>
                      </div>
                    </div>
                  ) : (
                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bubble-user rounded-br-sm font-medium"
                        : "bubble-ai text-white/90 rounded-bl-sm"
                    }`}>
                      {msg.content}
                    </div>
                  )}
                  <span className="text-xs text-white/20 px-1">{formatTime(msg.timestamp)}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          <AnimatePresence>
            {(isTyping || isGeneratingImage) && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="flex items-end gap-2"
              >
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${character.avatarColor} flex items-center justify-center text-base flex-shrink-0`}>
                  {character.emoji}
                </div>
                <div className="bubble-ai px-4 py-3 rounded-2xl rounded-bl-sm">
                  {isGeneratingImage ? (
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="typing-dot w-2 h-2 rounded-full bg-gold-400" />
                        <div className="typing-dot w-2 h-2 rounded-full bg-gold-400" />
                        <div className="typing-dot w-2 h-2 rounded-full bg-gold-400" />
                      </div>
                      <span className="text-xs text-white/40">Taking a photo...</span>
                    </div>
                  ) : (
                    <div className="flex gap-1">
                      <div className="typing-dot w-2 h-2 rounded-full bg-white/50" />
                      <div className="typing-dot w-2 h-2 rounded-full bg-white/50" />
                      <div className="typing-dot w-2 h-2 rounded-full bg-white/50" />
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card border-t border-white/5 px-4 py-3 flex-shrink-0 mb-16 md:mb-0"
        >
          <div className="flex items-end gap-2 max-w-4xl mx-auto">
            {/* Left icons */}
            <div className="flex items-center gap-1 pb-1">
              <button
                onClick={requestPhoto}
                disabled={isGeneratingImage}
                className="p-2.5 rounded-xl hover:bg-gold-500/10 text-white/40 hover:text-gold-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-transparent hover:border-gold-500/20"
                title="Request a photo"
              >
                <Camera className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-xl hover:bg-white/10 text-white/40 hover:text-white/70 transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-xl hover:bg-white/10 text-white/40 hover:text-white/70 transition-colors">
                <Smile className="w-5 h-5" />
              </button>
            </div>

            {/* Text input */}
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder={`Message ${character.name}...`}
                rows={1}
                className="input-gold w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/30 resize-none max-h-32 transition-all"
                style={{ scrollbarWidth: "none" }}
              />
            </div>

            {/* Send */}
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim()}
              className="pb-1 p-2.5 rounded-xl btn-gold disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <span>
                <Send className="w-5 h-5" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Image viewer modal */}
      <AnimatePresence>
        {viewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setViewImage(null)}
          >
            <button className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={viewImage}
              alt="Full size"
              className="max-w-full max-h-full rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
