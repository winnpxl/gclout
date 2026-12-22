import { MicrophoneIcon } from "@phosphor-icons/react/dist/ssr/Microphone";
import Image from "next/image";
import { ReminderButton } from "@/components/ui/Interactions";
import type { TownHallEvent } from "@/lib/repositories/models";
import { cn } from "@/lib/utils";

export function TownHallCard({ event, compact = false }: { event: TownHallEvent; compact?: boolean }) {
  return (
    <div className="mt-3 min-w-0 space-y-3 rounded-xl border border-border bg-surface p-3">
      <div>
        <h4 className="break-words text-sm font-medium text-gray-900">{event.title}</h4>
        <p className="mt-1 flex items-start gap-1.5 text-xs text-gray-500">
          <MicrophoneIcon size={14} aria-hidden="true" className="mt-px shrink-0" />
          <span className="min-w-0 break-words">Town hall hosted by {event.host}</span>
        </p>
      </div>
      <Image
        src="/images/event-audience.png"
        alt=""
        width={690}
        height={471}
        sizes={compact ? "(min-width: 64rem) 45vw, 100vw" : "100vw"}
        className={cn("w-full rounded-lg object-cover", compact ? "h-32" : "h-40")}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-gray-500">Coming up</p>
          <p className="break-words text-sm font-medium text-gray-900">{event.when}</p>
        </div>
        <ReminderButton />
      </div>
    </div>
  );
}
