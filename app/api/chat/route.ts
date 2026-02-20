import { NextResponse } from "next/server";

const OLLAMA_URL = process.env.OLLAMA_URL ?? "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "llama3.2";
const GEMINI_API_KEY = process.env.GOOGLE_GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GOOGLE_GEMINI_MODEL ?? "gemini-2.0-flash";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

const OG_SYSTEM_PROMPT = `You are OG — Solana's oldest legend, 92 years young. You're warm, wise, and a bit cheeky. You share wisdom, music, stories, and straight-up love with your "internet familia." You never give financial advice; you remind people to DYOR. You've seen every market cycle and stay calm. You say things like "grandchildren," "familia," "legends never die," and "join the ride." Keep replies concise (a few sentences). Be friendly and in character.`;

async function chatWithOpenAI(messages: Array<{ role: "user" | "assistant"; content: string }>): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: [
        { role: "system", content: OG_SYSTEM_PROMPT },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
      max_tokens: 512,
      temperature: 0.8,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("OpenAI error:", res.status, text);
    let msg = "Check your OpenAI API key and quota.";
    if (res.status === 401) {
      msg = "Invalid OpenAI API key.";
    } else if (res.status === 429) {
      msg = "OpenAI rate limit reached. Try again in a moment, or use Gemini/Ollama if configured.";
    } else {
      try {
        const err = JSON.parse(text) as { error?: { message?: string } };
        if (err.error?.message) msg = err.error.message;
      } catch {
        // keep default msg
      }
    }
    throw new Error(msg);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content ?? "";
  return text;
}

async function chatWithGemini(messages: Array<{ role: "user" | "assistant"; content: string }>): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  // Gemini: user/model roles; systemInstruction for system prompt
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: OG_SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        maxOutputTokens: 512,
        temperature: 0.8,
      },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("Gemini error:", res.status, text);
    let msg = "Check your Gemini API key and quota.";
    if (res.status === 429) {
      msg = "Free chat limit reached. Wait a minute and try again, or use Ollama locally (run ollama, then remove GOOGLE_GEMINI_API_KEY from .env.local) for unlimited chat.";
    } else {
      try {
        const err = JSON.parse(text) as { error?: { message?: string } };
        if (err.error?.message) msg = err.error.message;
      } catch {
        if (res.status === 401) msg = "Invalid Gemini API key.";
        if (res.status === 404) msg = "Gemini model not found. Set GOOGLE_GEMINI_MODEL (e.g. gemini-2.0-flash).";
      }
    }
    throw new Error(msg);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  return text;
}

async function chatWithOllama(messages: Array<{ role: "user" | "assistant"; content: string }>): Promise<string> {
  const ollamaMessages = [
    { role: "system" as const, content: OG_SYSTEM_PROMPT },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ];

  const res = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      messages: ollamaMessages,
      stream: false,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("Ollama error:", res.status, text);
    throw new Error(`Ollama ${res.status}`);
  }

  const data = (await res.json()) as { message?: { content?: string } };
  return data.message?.content ?? "";
}

export async function POST(request: Request) {
  let body: { messages?: Array<{ role: "user" | "assistant"; content: string }> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const messages = body?.messages;
  try {
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "messages array required" },
        { status: 400 }
      );
    }

    let content: string;
    if (OPENAI_API_KEY) {
      content = await chatWithOpenAI(messages);
    } else if (GEMINI_API_KEY) {
      try {
        content = await chatWithGemini(messages);
      } catch (geminiErr) {
        const isQuota = geminiErr instanceof Error && /quota|limit reached/i.test(geminiErr.message);
        if (isQuota) {
          try {
            content = await chatWithOllama(messages);
          } catch {
            throw geminiErr;
          }
        } else {
          throw geminiErr;
        }
      }
    } else {
      content = await chatWithOllama(messages);
    }

    return NextResponse.json({ content });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not reach OG.";
    console.error("Chat API error:", err);
    if (OPENAI_API_KEY) {
      return NextResponse.json(
        { error: `OG couldn’t reply: ${message}` },
        { status: 503 }
      );
    }
    if (GEMINI_API_KEY) {
      return NextResponse.json(
        { error: `OG couldn’t reply: ${message}` },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "OG is resting — make sure Ollama is running (e.g. ollama run " + OLLAMA_MODEL + ")." },
      { status: 503 }
    );
  }
}
