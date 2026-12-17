import { usePetStore } from "@/lib/game/store";

export function SpeechBubble() {
  const phrase = usePetStore((s) => s.phrase);
  if (!phrase) return null;

  return (
    <div className="pointer-events-none px-4 pt-3">
      <div
        key={phrase}
        aria-live="polite"
        className="mx-auto w-[min(100%,20rem)] rounded-2xl rounded-bl-md border border-border bg-surface/90 px-4 py-3 text-center text-sm leading-snug text-fg shadow-soft backdrop-blur-sm"
        style={{ animation: "enter-up 280ms cubic-bezier(0.22, 1, 0.36, 1) both" }}
      >
        {phrase}
      </div>
    </div>
  );
}
