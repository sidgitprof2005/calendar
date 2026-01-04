"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PostEditor() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("linkedin");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // 🔹 Generate post (mock AI)
  async function generatePost() {
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/generate-post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic, platform }),
      });

      const data = await res.json();
      setContent(data.text || "");
    } catch (err) {
      console.error(err);
      setMessage("Failed to generate post");
    } finally {
      setLoading(false);
    }
  }

  // 🔹 Schedule post
  async function schedulePost() {
    setMessage("");

    if (!date || !time) {
      setMessage("Please select date and time");
      return;
    }

    try {
      const scheduledAt = new Date(`${date}T${time}`).toISOString();

      const res = await fetch("/api/schedule-post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content,
          platform,
          scheduledAt,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to schedule");
      }

      setMessage("Post scheduled successfully ✅");
      setContent("");
      setTopic("");
    } catch (err) {
      console.error(err);
      setMessage("Failed to schedule post");
    }
  }

  return (
    <div className="space-y-4 max-w-xl">
      <Input
        placeholder="Post topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <select
        className="border rounded p-2 w-full"
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      >
        <option value="linkedin">LinkedIn</option>
        <option value="twitter">X (Twitter)</option>
      </select>

      <Button onClick={generatePost} disabled={loading}>
        {loading ? "Generating..." : "Generate Post"}
      </Button>

      {content && (
        <textarea
          className="w-full border rounded p-2"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      )}

      <div className="flex gap-2">
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <Input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      <Button onClick={schedulePost}>Schedule Post</Button>

      {message && <p className="text-sm">{message}</p>}
    </div>
  );
}