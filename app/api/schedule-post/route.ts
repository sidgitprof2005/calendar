import { NextResponse } from "next/server";

let scheduledPosts: {
  id: string;
  content: string;
  platform: string;
  scheduledAt: string;
}[] = [];

// ✅ GET — used by Calendar
export async function GET() {
  return NextResponse.json(scheduledPosts);
}

// ✅ POST — used by PostEditor
export async function POST(req: Request) {
  const body = await req.json();

  const newPost = {
    id: Date.now().toString(),
    content: body.content,
    platform: body.platform,
    scheduledAt: body.scheduledAt,
  };

  scheduledPosts.push(newPost);

  return NextResponse.json({ success: true });
}