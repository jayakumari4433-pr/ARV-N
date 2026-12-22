"use client";

import { useEffect, useState } from "react";

function nextMidnight() {
  const d = new Date();
  d.setHours(24, 0, 0, 0);
  return d.getTime();
}

export default function Countdown() {
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    const target = nextMidnight();
    const tick = () => setMs(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (ms === null) {
    return <span className="font-mono text-sm font-bold text-fg-subtle">--:--:--</span>;
  }

  const h = Math.floor(ms / 3.6e6);
  const m = Math.floor((ms % 3.6e6) / 6e4);
  const s = Math.floor((ms % 6e4) / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center gap-1.5 font-mono text-sm font-extrabold">
      {[pad(h), pad(m), pad(s)].map((v, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <span className="rounded-lg bg-brand/15 px-2 py-1 text-brand">{v}</span>
          {i < 2 && <span className="text-fg-subtle">:</span>}
        </span>
      ))}
    </div>
  );
}
