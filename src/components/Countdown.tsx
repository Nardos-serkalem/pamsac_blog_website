
import { useEffect, useState } from "react";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());

  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export function Countdown({ target }: { target: string }) {
  const targetMs = new Date(target).getTime();

  const [t, setT] = useState(() => diff(targetMs));

  useEffect(() => {
    if (!Number.isFinite(targetMs) || targetMs <= Date.now()) {
      setT(diff(targetMs));
      return;
    }

    const id = setInterval(() => {
      setT(diff(targetMs));
    }, 1000);

    return () => clearInterval(id);
  }, [targetMs]);

  if (!Number.isFinite(targetMs)) {
    return <p>Conference date unavailable.</p>;
  }

  const units = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  return (
    <div className="grid w-full max-w-lg grid-cols-4 gap-2 sm:gap-3">
      {units.map((u) => (
        <div
          key={u.label}
          className="surface-panel rounded-lg px-2 py-3 text-center sm:px-3 sm:py-4"
        >
          <div className="font-display text-2xl font-bold tabular-nums text-primary sm:text-3xl">
            {String(u.value).padStart(2, "0")}
          </div>

          <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
