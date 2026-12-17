import { pick } from "@/lib/utils";
import type { PetState } from "./types";

const HUNGRY = [
  "El salmón se perdió. Encuéntralo.",
  "Mrrr. Esto no es una sugerencia.",
  "Mi plato tiene una opinión sobre ti.",
  "Cazarías mejor si me dieras de comer.",
];

const TIRED = [
  "Cinco minutos más y me vuelvo leyenda.",
  "El sofá me reclama. Yo también.",
  "Habla más bajo. Estoy negociando con el sueño.",
  "No es pereza. Es criterio.",
];

const MESSY = [
  "Esto no es digno de mí.",
  "Mi pelaje pide audiencia.",
  "Hay nudos. Hay drama.",
  "Cepíllame antes de que lo haga yo. Mal.",
];

const SAD = [
  "Te estaba esperando. Con paciencia. Finita.",
  "Estoy aquí. Todavía.",
  "Un poco de atención no te va a matar.",
  "He visto perros con mejor horario.",
];

const SLEEPING = [
  "…",
  "No existe el mundo. Solo esta manta.",
  "Si me despiertas, será tu problema.",
  "Ronroneo en sueños. No lo arruines.",
];

const BLISS = [
  "Sabes cómo tratar a una reina.",
  "Purrrr. Sigue.",
  "Aprobado. Por ahora.",
  "Quédate. La casa queda mejor con testigo.",
];

const IDLE = [
  "Te observo. Es un honor, más o menos.",
  "Si buscas un perro, la puerta está allá.",
  "Tengo planes. Involucran esa silla.",
  "Mandy. Recuérdalo si vas a presentarme.",
  "El sol se movió. Reorganiza el universo.",
  "Estoy de buen humor. No te acostumbres.",
];

const PETTED = [
  "Eso. Justo ahí.",
  "Más a la izquierda. Mejor.",
  "No soy un perro. Pero sigue.",
  "Tienes manos útiles, al fin.",
];

const FED: Record<string, string[]> = {
  salmon: [
    "Por fin. Civilización.",
    "Salmón. No lo olvides mañana.",
    "Correcto. Continúa existiendo.",
  ],
  kibble: ["Croquetas. Qué original.", "Sirve. No enamora.", "Lo tomaré como un avance."],
  treat: ["Soborno aceptado.", "Bien jugado.", "Otra y firmo la paz."],
  catmilk: ["Tibio. Perfecto.", "El mundo se ordena.", "Mmm. Sigue con eso."],
};

const GROOMED = ["Así se habla.", "Vuelvo a ser yo.", "Mi cuello te lo agradece. Yo también."];

const PLAYED = [
  "El puntero no se esconde de mí.",
  "Gané. Como siempre.",
  "Otra ronda cuando recupere la dignidad.",
];

const HIDING = [
  "Estoy debajo de algo. Averigua qué.",
  "No estoy. Vuelve cuando sepas cuidarme.",
  "Me escondí un rato.",
];

const WELCOME_BACK = [
  "Volviste. Tenía cosas que decirte.",
  "El tiempo pasó. Yo no olvidé el plato.",
  "Te extrañé. Un poco. No lo repitas.",
];

export function isHiding(needs: { hunger: number; mood: number; energy: number; hygiene: number }) {
  return needs.hunger < 8 && needs.mood < 12 && needs.energy < 12 && needs.hygiene < 18;
}

export function pickIdlePhrase(state: PetState): string {
  if (isHiding(state.needs)) return pick(HIDING);
  if (state.sleeping) return pick(SLEEPING);
  const { hunger, mood, energy, hygiene } = state.needs;
  if (hunger < 22) return pick(HUNGRY);
  if (energy < 18) return pick(TIRED);
  if (hygiene < 22) return pick(MESSY);
  if (mood < 24) return pick(SAD);
  if (mood > 82 && hunger > 55) return pick(BLISS);
  return pick(IDLE);
}

export function phraseForFeed(id: string) {
  return pick(FED[id] ?? FED.kibble ?? IDLE);
}

export function phraseForPet() {
  return pick(PETTED);
}

export function phraseForGroom() {
  return pick(GROOMED);
}

export function phraseForPlay() {
  return pick(PLAYED);
}

export function phraseWelcomeBack() {
  return pick(WELCOME_BACK);
}
