import { Button } from "@/components/ui/button";

type Props = {
  ready: boolean;
  canContinue: boolean;
  onEnter: () => void;
};

export function TitleScreen({ ready, canContinue, onEnter }: Props) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-bg text-fg">
      <img
        src="/mandy.jpg"
        alt="Mandy"
        className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--color-bg) 18%, transparent) 0%, color-mix(in oklab, var(--color-bg) 8%, transparent) 38%, color-mix(in oklab, var(--color-bg) 55%, transparent) 70%, var(--color-bg) 100%)",
        }}
      />
      <div className="grain" />

      <div className="relative z-10 mt-auto flex flex-col items-center px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10 text-center">
        <div className="stagger-in flex max-w-sm flex-col items-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-cream/80">
            Ella vive aquí
          </p>
          <h1 className="mt-3 font-display text-6xl font-medium tracking-[-0.04em] text-fg sm:text-7xl">
            Mandy
          </h1>
          <p className="mt-4 max-w-[18rem] text-sm leading-relaxed text-muted">
            Camina, caza y come. Tócala, llámala, síguele el humor. Ella decide si mereces el ronroneo.
          </p>
          <div className="mt-8">
            <Button onClick={onEnter} disabled={!ready} className="min-w-44">
              {canContinue ? "Continuar" : "Entrar"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
