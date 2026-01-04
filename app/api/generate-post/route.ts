export const runtime = "nodejs";

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { topic, platform } = await req.json();

  if (!topic) {
    return NextResponse.json(
      { error: "Topic is required" },
      { status: 400 }
    );
  }

  // Mock AI generation (deterministic, reliable)
  const templates: Record<string, string> = {
    linkedin: `🚀 ${topic}\n\nHere’s why this matters in today’s professional landscape:\n\n• Innovation is accelerating\n• Teams are adapting quickly\n• Long-term impact is significant\n\nWould love to hear your thoughts!`,
    x: `${topic} is shaping the future.\n\nWhat’s your take? 👇`,
  };

  const text =
    templates[platform] ||
    `${topic} is an important trend worth discussing.`;

  return NextResponse.json({ text });
}