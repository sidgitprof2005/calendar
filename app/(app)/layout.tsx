import Link from "next/link";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <aside className="w-60 border-r p-4 space-y-3">
        <h2 className="text-lg font-bold">Scheduler</h2>

        <nav className="flex flex-col gap-2">
          <Link href="/schedule">Schedule Post</Link>
          <Link href="/calendar">Calendar</Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 overflow-auto">
        {children}
      </main>
    </div>
  );
}