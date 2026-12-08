import { Heart, Stethoscope } from "lucide-react";
import { cn } from "@/lib/cn";
import { APP, IS_GENERAL } from "@/lib/perfil";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={cn("inline-flex size-9 items-center justify-center rounded-[12px] bg-accent text-accent-ink", IS_GENERAL && "border-2 border-[var(--sticker)] text-[#c9f04a] shadow-[2px_2px_0_var(--sticker)]")}>
        {IS_GENERAL ? <Stethoscope aria-hidden className="size-[18px]" strokeWidth={2.5} /> : <Heart aria-hidden className="size-[18px]" strokeWidth={2.5} />}
      </span>
      <span className="font-display text-xl font-bold tracking-[-0.03em]">{APP.name}</span>
    </span>
  );
}
