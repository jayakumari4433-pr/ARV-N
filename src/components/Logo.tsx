import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({
  className,
  subtitle = false,
  onClick,
}: {
  className?: string;
  subtitle?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link href="/" onClick={onClick} className={cn("group flex items-center gap-2.5", className)}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-fg/60 font-serif text-lg leading-none transition-colors group-hover:border-accent group-hover:text-accent">
        V
      </span>
      <span className="flex flex-col leading-none">
        <span className="wordmark text-xl">ARVÉN</span>
        {subtitle && (
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.3em] text-fg-subtle">
            Contemporary Clothing
          </span>
        )}
      </span>
    </Link>
  );
}
