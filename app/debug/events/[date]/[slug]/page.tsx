import Link from "next/link";
import { getEvent, getEventSummary } from "@/lib/data/events";
import type { EventShow } from "@/lib/types";

interface DebugEventProps {
  params: Promise<{ date: string; slug: string }>;
}

export default async function DebugEvent({ params }: DebugEventProps) {
  const { date, slug } = await params;

  let name = slug;
  let shows: EventShow[] = [];
  let error: string | null = null;

  try {
    // Try fetching the whole event at once.
    const res = await getEvent(date, slug);
    name = res.data.name;
    shows = res.data.shows ?? [];

    // If the API only returns shows when filtered by breed, fan out per breed.
    if (shows.length === 0) {
      const summary = (await getEventSummary(date, slug)).data;
      name = summary.name;
      const perBreed = await Promise.all(
        summary.breeds.map((b) =>
          getEvent(date, slug, { breed: b.name }).catch(() => null),
        ),
      );
      shows = perBreed.flatMap((r) => r?.data.shows ?? []);
    }
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }

  if (error) {
    return (
      <div>
        <p>
          <Link href="/debug">← events</Link>
        </p>
        <p style={{ color: "#b00" }}>API error: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <p>
        <Link href="/debug">← events</Link>
      </p>
      <h1 style={{ fontSize: 16, margin: "0 0 2px" }}>{name}</h1>
      <p style={{ color: "#666", margin: "0 0 12px" }}>
        {date} · {shows.length} shows
      </p>

      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ background: "#eee", textAlign: "left" }}>
            <th style={cell}>id</th>
            <th style={cell}>breed</th>
            <th style={cell}>type</th>
            <th style={cell}>judge</th>
            <th style={cell}>entries</th>
            <th style={cell}>source</th>
            <th style={cell}></th>
          </tr>
        </thead>
        <tbody>
          {shows.map((s) => (
            <tr key={s.id}>
              <td style={cell}>{s.id}</td>
              <td style={cell}>{s.breed}</td>
              <td style={cell}>{s.show_type}</td>
              <td style={cell}>{s.judge}</td>
              <td style={cell}>{s.entry_count}</td>
              <td style={cell}>
                {s.source_url ? (
                  <a href={s.source_url} target="_blank" rel="noreferrer">
                    source ↗
                  </a>
                ) : (
                  <span style={{ color: "#b00" }}>none</span>
                )}
              </td>
              <td style={cell}>
                <Link href={`/debug/shows/${s.id}`}>compare →</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const cell: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "3px 6px",
  verticalAlign: "top",
};
