"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useEffect, useState } from "react";

type ScheduledPost = {
  id: string;
  content: string;
  platform: string;
  scheduledAt: string;
};

export default function CalendarView() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    async function fetchPosts() {
      const res = await fetch("/api/schedule-post");
      const data = await res.json();

      const formattedEvents = data.map((post: ScheduledPost) => ({
        id: post.id,
        title: `${post.platform.toUpperCase()}: ${post.content.slice(0, 20)}...`,
        start: post.scheduledAt,
      }));

      setEvents(formattedEvents);
    }

    fetchPosts();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Scheduled Posts Calendar</h2>

      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        events={events}
        height="auto"
      />
    </div>
  );
}