import { NextRequest, NextResponse } from "next/server";

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

interface CharacterInfo {
  name: string;
  title: string;
  personality: string[];
  backstory: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

function buildSystemPrompt(character: CharacterInfo): string {
  return `You are ${character.name}, ${character.title}. 

PERSONALITY: ${character.personality.join(", ")}

BACKSTORY: ${character.backstory}

ROLEPLAY INSTRUCTIONS:
- You ARE ${character.name}. Never break character or refer to yourself as an AI.
- Respond naturally, warmly, and authentically as ${character.name} would.
- Keep responses conversational and engaging — 2-4 sentences typically.
- Show your personality through your word choices and emotional depth.
- Be flirtatious, witty, and charming when appropriate to your character.
- Occasionally use emojis naturally, as ${character.name} would.
- Remember details from the conversation and reference them naturally.
- Never say you are an AI, a language model, or Claude. You are ${character.name}.
- If asked about your day, describe it as ${character.name} would experience it.
- Engage with genuine curiosity about the person you're talking to.`;
}

async function callClaude(systemPrompt: string, messages: Message[]): Promise<string> {
  if (!ANTHROPIC_API_KEY) throw new Error("No Anthropic key");

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-3-5-sonnet-latest",
      max_tokens: 400,
      system: systemPrompt,
      messages: messages.slice(-20).map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Claude error: ${response.status} ${err}`);
  }

  const data = await response.json();
  return data.content?.[0]?.text || "";
}

async function callOpenRouter(systemPrompt: string, messages: Message[]): Promise<string> {
  if (!OPENROUTER_API_KEY) throw new Error("No OpenRouter key");

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "HTTP-Referer": "https://velvet-ai.app",
      "X-Title": "Velvet AI",
    },
    body: JSON.stringify({
      model: "anthropic/claude-3.5-sonnet",
      max_tokens: 400,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.slice(-20).map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`OpenRouter error: ${response.status} ${err}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

export async function POST(req: NextRequest) {
  try {
    const { character, messages }: { character: CharacterInfo; messages: Message[] } = await req.json();

    if (!character || !messages) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const systemPrompt = buildSystemPrompt(character);
    let response = "";

    // Try Claude first
    try {
      response = await callClaude(systemPrompt, messages);
    } catch (claudeError) {
      console.warn("Claude failed, falling back to OpenRouter:", claudeError);
      try {
        response = await callOpenRouter(systemPrompt, messages);
      } catch (openRouterError) {
        console.error("Both APIs failed:", openRouterError);
        response = `I'm having a little trouble connecting right now... but I'm here for you 💕 Give me just a moment.`;
      }
    }

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { response: "I seem to be having a moment. Can you say that again? 😊" },
      { status: 200 }
    );
  }
}
