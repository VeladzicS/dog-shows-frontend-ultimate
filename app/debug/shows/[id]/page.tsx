import Link from "next/link";
import { getShow } from "@/lib/data/shows";
import CompareView from "./compare-view";
import type { DogShow } from "@/lib/types";

interface DebugShowProps {
  params: Promise<{ id: string }>;
}

export default async function DebugShow({ params }: DebugShowProps) {
  const { id } = await params;

  let show: DogShow | null = null;
  let error: string | null = null;

  try {
    const res = await getShow(id);
    show = res.data;
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }

  if (error || !show) {
    return (
      <div>
        <p>
          <Link href="/debug">← events</Link>
        </p>
        <p style={{ color: "#b00" }}>
          API error loading show #{id}: {error}
        </p>
      </div>
    );
  }

  return <CompareView show={show} />;
}
