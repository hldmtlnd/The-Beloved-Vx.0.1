import { Brush, Fish, Hand, Moon, Sun, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePetStore } from "@/lib/game/store";
import { cn } from "@/lib/utils";

export function ActionDock() {
  const sleeping = usePetStore((s) => s.sleeping);
  const energy = usePetStore((s) => s.needs.energy);
  const setOverlay = usePetStore((s) => s.setOverlay);
  const beginPlay = usePetStore((s) => s.beginPlay);
  const groom = usePetStore((s) => s.groom);
  const toggleSleep = usePetStore((s) => s.toggleSleep);
  const setPetting = usePetStore((s) => s.setPetting);
  const say = usePetStore((s) => s.say);

  return (
    <nav
      className="px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-2"
      aria-label="Cuidar a Mandy"
    >
      <div className="grid grid-cols-5 gap-1 rounded-[28px] border border-border bg-surface/85 p-1.5 shadow-soft">
        <Button variant="dock" onClick={() => setOverlay("feed")}>
          <Fish className="size-5" strokeWidth={1.7} />
          <span className="text-[10px] font-medium tracking-wide">Comer</span>
        </Button>
        <Button
          variant="dock"
          disabled={energy < 16}
          onClick={() => beginPlay()}
        >
          <Target className="size-5" strokeWidth={1.7} />
          <span className="text-[10px] font-medium tracking-wide">Jugar</span>
        </Button>
        <Button
          variant="dock"
          onPointerDown={() => {
            setPetting(true);
            say("Eso. Justo ahí.");
          }}
          onPointerUp={() => setPetting(false)}
          onPointerLeave={() => setPetting(false)}
          onPointerCancel={() => setPetting(false)}
        >
          <Hand className="size-5" strokeWidth={1.7} />
          <span className="text-[10px] font-medium tracking-wide">Mimar</span>
        </Button>
        <Button variant="dock" onClick={() => groom()}>
          <Brush className="size-5" strokeWidth={1.7} />
          <span className="text-[10px] font-medium tracking-wide">Cepillar</span>
        </Button>
        <Button
          variant="dock"
          onClick={toggleSleep}
          className={cn(sleeping && "text-accent")}
        >
          {sleeping ? (
            <Sun className="size-5" strokeWidth={1.7} />
          ) : (
            <Moon className="size-5" strokeWidth={1.7} />
          )}
          <span className="text-[10px] font-medium tracking-wide">
            {sleeping ? "Despertar" : "Dormir"}
          </span>
        </Button>
      </div>
    </nav>
  );
}
