import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Rating({
  value,
  reviews,
  size = 14,
  className,
}: {
  value: number;
  reviews?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="relative inline-flex">
        <div className="flex text-fg-subtle/40">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} width={size} height={size} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <div
          className="absolute inset-0 flex overflow-hidden text-accent"
          style={{ width: `${(value / 5) * 100}%` }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              width={size}
              height={size}
              fill="currentColor"
              strokeWidth={0}
              className="shrink-0"
            />
          ))}
        </div>
      </div>
      <span className="text-xs font-semibold text-fg-muted">{value.toFixed(1)}</span>
      {reviews !== undefined && (
        <span className="text-xs text-fg-subtle">({reviews.toLocaleString()})</span>
      )}
    </div>
  );
}
