# ✨ Velvet AI — Premium AI Companion Platform

A high-end AI companion platform with Claude-powered chat, Novita AI image generation, and a stunning glassmorphism UI.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

---

## 🔑 API Keys

API keys are already configured in `.env.local`. If you need to update them:

| Variable | Service |
|----------|---------|
| `ANTHROPIC_API_KEY` | Claude AI chat engine |
| `NOVITA_API_KEY` | Image generation |
| `OPENROUTER_API_KEY` | Claude fallback |

---

## 🌐 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Add environment variables from `.env.local`
4. Deploy!

### Other Node.js hosts
- Requires Node.js 18+
- Run `npm run build` then `npm start`
- Port: 3000 (configurable with `PORT` env var)

---

## 🏗️ Tech Stack

- **Next.js 14** — App Router, API Routes
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Smooth animations
- **Claude 3.5 Sonnet** — AI chat engine
- **Novita AI** — Image generation
- **OpenRouter** — API fallback

---

## 📁 Structure

```
app/
  page.tsx          → Explore / Discovery
  my-chats/         → Chat history
  gallery/          → Photo gallery
  chat/[id]/        → Chat interface
  api/
    chat/           → Claude API route
    image/          → Novita AI image route
components/
  Sidebar.tsx       → Desktop navigation
  BottomNav.tsx     → Mobile navigation
  CharacterCard.tsx → Character display card
lib/
  characters.ts     → Character database
```
