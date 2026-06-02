import Link from "next/link";
import { getEvents } from "@/lib/data/events";
import type { DogShowEvent, PaginationMeta } from "@/lib/types";

interface DebugHomeProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function DebugHome({ searchParams }: DebugHomeProps) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  let events: DogShowEvent[] = [];
  let meta: PaginationMeta = {
    current_page: 1,
    last_page: 1,
    per_page: 50,
    total: 0,
  };
  let error: string | null = null;

  try {
    const res = await getEvents({ per_page: 50, page: currentPage });
    events = res.data;
    meta = res.meta;
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }

  if (error) {
    return <p style={{ color: "#b00" }}>API error: {error}</p>;
  }

  // Group events by date so the scraped run reads chronologically.
  const byDate = new Map<string, DogShowEvent[]>();
  for (const ev of events) {
    const list = byDate.get(ev.date) ?? [];
    list.push(ev);
    byDate.set(ev.date, list);
  }

  return (
    <div>
      <p style={{ color: "#666" }}>
        {meta.total} events · page {meta.current_page}/{meta.last_page}
      </p>

      {Array.from(byDate.entries()).map(([date, evs]) => (
        <section key={date} style={{ marginBottom: 20 }}>
          <h2
            style={{
              fontSize: 14,
              margin: "0 0 4px",
              background: "#eee",
              padding: "2px 6px",
            }}
          >
            {date}
          </h2>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {evs.map((ev) => (
              <li key={ev.slug} style={{ marginBottom: 2 }}>
                <Link href={`/debug/events/${ev.date}/${ev.slug}`}>
                  {ev.name}
                </Link>{" "}
                <span style={{ color: "#888" }}>
                  — {ev.location} · {ev.show_count} shows · {ev.total_entries}{" "}
                  entries
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
        {meta.current_page > 1 && (
          <Link href={`/debug?page=${meta.current_page - 1}`}>← prev</Link>
        )}
        {meta.current_page < meta.last_page && (
          <Link href={`/debug?page=${meta.current_page + 1}`}>next →</Link>
        )}
      </div>
    </div>
  );
}
