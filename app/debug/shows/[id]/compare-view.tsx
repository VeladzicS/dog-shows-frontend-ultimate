"use client";

import { useState } from "react";
import Link from "next/link";
import type { DogShow, ShowEntry } from "@/lib/types";

const cell: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "3px 6px",
  verticalAlign: "top",
  whiteSpace: "pre-wrap",
};

// Every ShowEntry field, in a sensible verification order.
const COLUMNS: { key: keyof ShowEntry; label: string }[] = [
  { key: "placement", label: "placement" },
  { key: "entry_number", label: "entry#" },
  { key: "class_name", label: "class" },
  { key: "dog_name", label: "dog_name" },
  { key: "registration", label: "registration" },
  { key: "sex", label: "sex" },
  { key: "birth_date", label: "birth_date" },
  { key: "sire_dam", label: "sire_dam" },
  { key: "sire", label: "sire" },
  { key: "dam", label: "dam" },
  { key: "owner", label: "owner" },
  { key: "handler", label: "handler" },
  { key: "breeder", label: "breeder" },
];

export default function CompareView({ show }: { show: DogShow }) {
  const [showFrame, setShowFrame] = useState(true);
  const entries = show.entries ?? [];

  // Hide columns that are entirely empty to reduce noise.
  const activeColumns = COLUMNS.filter((c) =>
    entries.some((e) => e[c.key] != null && e[c.key] !== ""),
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 80px)" }}>
      {/* Header / metadata bar */}
      <div style={{ marginBottom: 8 }}>
        <p style={{ margin: "0 0 4px" }}>
          <Link href="/debug">← events</Link>
        </p>
        <h1 style={{ fontSize: 16, margin: "0 0 2px" }}>
          #{show.id} · {show.breed}{" "}
          <span style={{ color: "#888", fontWeight: "normal" }}>
            ({show.show_type})
          </span>
        </h1>
        <div style={{ color: "#666", display: "flex", gap: 14, flexWrap: "wrap" }}>
          <span>{show.show_date_formatted || show.show_date}</span>
          <span>{show.location}</span>
          <span>judge: {show.judge}</span>
          <span>entries: {show.entry_count}</span>
          {show.data_quality_score != null && (
            <span>quality: {show.data_quality_score}</span>
          )}
          {show.scraped_at && <span>scraped: {show.scraped_at}</span>}
        </div>
        <div style={{ marginTop: 4, display: "flex", gap: 12, alignItems: "center" }}>
          {show.source_url ? (
            <>
              <a href={show.source_url} target="_blank" rel="noreferrer">
                open source ↗
              </a>
              <button onClick={() => setShowFrame((v) => !v)}>
                {showFrame ? "hide" : "show"} source frame
              </button>
              <code style={{ color: "#888", fontSize: 11 }}>{show.source_url}</code>
            </>
          ) : (
            <span style={{ color: "#b00" }}>⚠ no source_url on this show</span>
          )}
        </div>
      </div>

      {/* Split: scraped data (left) vs source page (right) */}
      <div style={{ display: "flex", gap: 8, flex: 1, minHeight: 0 }}>
        <div style={{ flex: 1, overflow: "auto", minWidth: 0 }}>
          <div style={{ color: "#888", marginBottom: 4 }}>
            SCRAPED ({entries.length} rows)
          </div>
          {entries.length === 0 ? (
            <p style={{ color: "#b00" }}>No entries scraped.</p>
          ) : (
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr style={{ background: "#eee", textAlign: "left" }}>
                  {activeColumns.map((c) => (
                    <th key={c.key} style={cell}>
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map((e, i) => (
                  <tr key={i}>
                    {activeColumns.map((c) => (
                      <td key={c.key} style={cell}>
                        {(e[c.key] as string) ?? ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {showFrame && show.source_url && (
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#888", marginBottom: 4 }}>
              SOURCE (live — if blank, the site blocks framing; use “open source ↗”)
            </div>
            <iframe
              src={show.source_url}
              style={{ flex: 1, width: "100%", border: "1px solid #ccc" }}
              sandbox="allow-same-origin allow-scripts allow-popups"
            />
          </div>
        )}
      </div>
    </div>
  );
}
