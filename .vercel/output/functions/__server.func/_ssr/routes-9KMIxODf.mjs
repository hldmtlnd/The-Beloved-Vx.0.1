import { i as __toESM } from "../_runtime.mjs";
import { L as require_react, v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Settings, c as Hand, d as Brush, i as Sun, l as Fish, o as Moon, r as Target, s as Heart, t as Utensils, u as Droplets } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-9KMIxODf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function clamp(n, min = 0, max = 100) {
	return Math.max(min, Math.min(max, n));
}
function pick(list) {
	return list[Math.floor(Math.random() * list.length)];
}
function formatTime(ms) {
	return new Date(ms).toLocaleTimeString("es-CL", {
		hour: "2-digit",
		minute: "2-digit"
	});
}
/** Frame-rate independent smoothing. */
function damp(current, target, lambda, dt) {
	return current + (target - current) * (1 - Math.exp(-lambda * dt));
}
var variants = {
	primary: "min-h-11 px-6 rounded-full bg-fg text-bg font-medium tracking-tight shadow-soft",
	secondary: "min-h-11 px-5 rounded-full bg-surface text-fg border border-border font-medium",
	ghost: "min-h-11 px-3 rounded-full text-fg/90 hover:bg-surface-2/80",
	dock: "flex flex-col items-center justify-center gap-1 min-h-14 rounded-[18px] text-cream/90 hover:bg-surface-2/70"
};
function Button({ variant = "primary", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex items-center justify-center gap-2 transition-[transform,background-color,opacity] duration-150 ease-out", "active:enabled:scale-[0.96] disabled:opacity-40 disabled:pointer-events-none", variants[variant], className),
		...props
	});
}
var SAVE_KEY = "mandy.pet.v1";
var DEFAULT_STATE = {
	version: 1,
	started: false,
	bornAt: 0,
	lastTickAt: 0,
	needs: {
		hunger: 58,
		mood: 72,
		energy: 78,
		hygiene: 86
	},
	bond: 120,
	coins: 18,
	sleeping: false,
	sound: true,
	log: []
};
/** Decay / recovery per real second. ~3–6 hours for a full bar. */
var AWAKE_RATES = {
	hunger: 100 / 11520,
	mood: 100 / (4.4 * 3600),
	energy: 100 / 18e3,
	hygiene: 100 / 23400
};
var SLEEP_RATES = {
	hunger: 100 / 19800,
	mood: 100 / 32400,
	energy: -.03968253968253968,
	hygiene: 100 / 28800
};
var MAX_OFFLINE_SEC = 28800;
var MAX_BOND = 1e3;
var FOODS = [
	{
		id: "salmon",
		name: "Salmón",
		desc: "Lo único que reconoce como cena.",
		cost: 8,
		hunger: 42,
		mood: 14,
		energy: 6,
		hygiene: -4
	},
	{
		id: "kibble",
		name: "Croquetas",
		desc: "Aceptable. Con reservas.",
		cost: 4,
		hunger: 28,
		mood: 4,
		energy: 2,
		hygiene: 0
	},
	{
		id: "treat",
		name: "Premio",
		desc: "No es comida. Es política.",
		cost: 6,
		hunger: 10,
		mood: 24,
		energy: 4,
		hygiene: 0
	},
	{
		id: "milk",
		name: "Leche tibia",
		desc: "Un sorbo y el mundo mejora.",
		cost: 3,
		hunger: 12,
		mood: 10,
		energy: 8,
		hygiene: 0
	}
];
var BOND_TITLES = [
	{
		min: 0,
		title: "Distante"
	},
	{
		min: 90,
		title: "Curiosa"
	},
	{
		min: 220,
		title: "Cariñosa"
	},
	{
		min: 420,
		title: "Compañera"
	},
	{
		min: 700,
		title: "Familia"
	}
];
function bondTitle(bond) {
	let title = BOND_TITLES[0].title;
	for (const row of BOND_TITLES) if (bond >= row.min) title = row.title;
	return title;
}
function daysTogether(bornAt, now) {
	if (!bornAt) return 1;
	return Math.floor((now - bornAt) / 864e5) + 1;
}
var HUNGRY = [
	"El salmón se perdió. Encuéntralo.",
	"Mrrr. Esto no es una sugerencia.",
	"Mi plato tiene una opinión sobre ti.",
	"Cazarías mejor si me dieras de comer."
];
var TIRED = [
	"Cinco minutos más y me vuelvo leyenda.",
	"El sofá me reclama. Yo también.",
	"Habla más bajo. Estoy negociando con el sueño.",
	"No es pereza. Es criterio."
];
var MESSY = [
	"Esto no es digno de mí.",
	"Mi pelaje pide audiencia.",
	"Hay nudos. Hay drama.",
	"Cepíllame antes de que lo haga yo. Mal."
];
var SAD = [
	"Te estaba esperando. Con paciencia. Finita.",
	"Estoy aquí. Todavía.",
	"Un poco de atención no te va a matar.",
	"He visto perros con mejor horario."
];
var SLEEPING = [
	"…",
	"No existe el mundo. Solo esta manta.",
	"Si me despiertas, será tu problema.",
	"Ronroneo en sueños. No lo arruines."
];
var BLISS = [
	"Sabes cómo tratar a una reina.",
	"Purrrr. Sigue.",
	"Aprobado. Por ahora.",
	"Quédate. La casa queda mejor con testigo."
];
var IDLE = [
	"Te observo. Es un honor, más o menos.",
	"Si buscas un perro, la puerta está allá.",
	"Tengo planes. Involucran esa silla.",
	"Mandy. Recuérdalo si vas a presentarme.",
	"El sol se movió. Reorganiza el universo.",
	"Estoy de buen humor. No te acostumbres."
];
var PETTED = [
	"Eso. Justo ahí.",
	"Más a la izquierda. Mejor.",
	"No soy un perro. Pero sigue.",
	"Tienes manos útiles, al fin."
];
var FED = {
	salmon: [
		"Por fin. Civilización.",
		"Salmón. No lo olvides mañana.",
		"Correcto. Continúa existiendo."
	],
	kibble: [
		"Croquetas. Qué original.",
		"Sirve. No enamora.",
		"Lo tomaré como un avance."
	],
	treat: [
		"Soborno aceptado.",
		"Bien jugado.",
		"Otra y firmo la paz."
	],
	milk: [
		"Tibio. Perfecto.",
		"El mundo se ordena.",
		"Mmm. Sigue con eso."
	]
};
var GROOMED = [
	"Así se habla.",
	"Vuelvo a ser yo.",
	"Mi cuello te lo agradece. Yo también."
];
var PLAYED = [
	"El puntero no se esconde de mí.",
	"Gané. Como siempre.",
	"Otra ronda cuando recupere la dignidad."
];
var HIDING = [
	"Estoy debajo de algo. Averigua qué.",
	"No estoy. Vuelve cuando sepas cuidarme.",
	"Me escondí un rato."
];
var WELCOME_BACK = [
	"Volviste. Tenía cosas que decirte.",
	"El tiempo pasó. Yo no olvidé el plato.",
	"Te extrañé. Un poco. No lo repitas."
];
function isHiding(needs) {
	return needs.hunger < 8 && needs.mood < 12 && needs.energy < 12 && needs.hygiene < 18;
}
function pickIdlePhrase(state) {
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
function phraseForFeed(id) {
	return pick(FED[id] ?? FED.kibble ?? IDLE);
}
function phraseForPet() {
	return pick(PETTED);
}
function phraseForGroom() {
	return pick(GROOMED);
}
function phraseForPlay() {
	return pick(PLAYED);
}
function phraseWelcomeBack() {
	return pick(WELCOME_BACK);
}
function isNeeds(value) {
	if (!value || typeof value !== "object") return false;
	const n = value;
	return typeof n.hunger === "number" && typeof n.mood === "number" && typeof n.energy === "number" && typeof n.hygiene === "number";
}
function migrate(raw) {
	const base = structuredClone(DEFAULT_STATE);
	if (!raw || typeof raw !== "object") return base;
	const s = raw;
	return {
		...base,
		...s,
		version: 1,
		needs: isNeeds(s.needs) ? {
			...base.needs,
			...s.needs
		} : base.needs,
		log: Array.isArray(s.log) ? s.log.slice(-12) : []
	};
}
function loadSave() {
	if (typeof window === "undefined") return structuredClone(DEFAULT_STATE);
	try {
		const raw = window.localStorage.getItem(SAVE_KEY);
		if (!raw) return structuredClone(DEFAULT_STATE);
		return migrate(JSON.parse(raw));
	} catch {
		return structuredClone(DEFAULT_STATE);
	}
}
function writeSave(state) {
	if (typeof window === "undefined") return;
	try {
		const payload = {
			version: 1,
			started: state.started,
			bornAt: state.bornAt,
			lastTickAt: state.lastTickAt,
			needs: state.needs,
			bond: state.bond,
			coins: state.coins,
			sleeping: state.sleeping,
			sound: state.sound,
			log: state.log.slice(-12)
		};
		window.localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
	} catch {}
}
function clearSave() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(SAVE_KEY);
	} catch {}
}
/** Tiny Web Audio bed — purr, taps, and a couple of cues. Unlocks on first gesture. */
var PetAudio = class {
	ctx = null;
	master = null;
	enabled = true;
	unlock() {
		if (typeof window === "undefined") return;
		if (!this.ctx) {
			const Ctx = window.AudioContext || window.webkitAudioContext;
			this.ctx = new Ctx();
			this.master = this.ctx.createGain();
			this.master.gain.value = .55;
			this.master.connect(this.ctx.destination);
		}
		if (this.ctx.state === "suspended") this.ctx.resume();
	}
	setEnabled(on) {
		this.enabled = on;
		if (this.master && this.ctx) this.master.gain.setTargetAtTime(on ? .55 : 0, this.ctx.currentTime, .05);
	}
	tone(freq, dur, type, gain = .08, start = 0) {
		if (!this.enabled) return;
		this.unlock();
		const ctx = this.ctx;
		const master = this.master;
		if (!ctx || !master) return;
		const t0 = ctx.currentTime + start;
		const osc = ctx.createOscillator();
		const g = ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, t0);
		g.gain.setValueAtTime(1e-4, t0);
		g.gain.exponentialRampToValueAtTime(gain, t0 + .02);
		g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
		osc.connect(g);
		g.connect(master);
		osc.start(t0);
		osc.stop(t0 + dur + .02);
	}
	tap() {
		this.tone(740, .05, "triangle", .04);
	}
	eat() {
		this.tone(220, .09, "sine", .07);
		this.tone(180, .08, "sine", .05, .07);
		this.tone(260, .07, "triangle", .04, .14);
	}
	success() {
		this.tone(523, .12, "sine", .06);
		this.tone(784, .16, "sine", .05, .1);
	}
	miss() {
		this.tone(160, .1, "sine", .05);
	}
	purr(seconds = 1.15) {
		if (!this.enabled) return;
		this.unlock();
		const ctx = this.ctx;
		const master = this.master;
		if (!ctx || !master) return;
		const t0 = ctx.currentTime;
		const make = (freq) => {
			const osc = ctx.createOscillator();
			const filter = ctx.createBiquadFilter();
			const g = ctx.createGain();
			osc.type = "sawtooth";
			osc.frequency.value = freq;
			filter.type = "lowpass";
			filter.frequency.value = 90;
			g.gain.setValueAtTime(1e-4, t0);
			g.gain.exponentialRampToValueAtTime(.045, t0 + .12);
			g.gain.exponentialRampToValueAtTime(1e-4, t0 + seconds);
			osc.connect(filter);
			filter.connect(g);
			g.connect(master);
			osc.start(t0);
			osc.stop(t0 + seconds + .05);
		};
		make(24);
		make(27);
	}
};
var petAudio = new PetAudio();
var saveTimer = null;
function scheduleSave(state) {
	if (saveTimer) return;
	saveTimer = setTimeout(() => {
		saveTimer = null;
		writeSave(state);
	}, 3500);
}
function applyDecay(needs, sleeping, dt) {
	const rates = sleeping ? SLEEP_RATES : AWAKE_RATES;
	return {
		hunger: clamp(needs.hunger - rates.hunger * dt),
		mood: clamp(needs.mood - rates.mood * dt),
		energy: clamp(needs.energy - rates.energy * dt),
		hygiene: clamp(needs.hygiene - rates.hygiene * dt)
	};
}
function pushLog(log, event) {
	return [...log, event].slice(-12);
}
function persistable(s) {
	return {
		version: 1,
		started: s.started,
		bornAt: s.bornAt,
		lastTickAt: s.lastTickAt,
		needs: s.needs,
		bond: s.bond,
		coins: s.coins,
		sleeping: s.sleeping,
		sound: s.sound,
		log: s.log
	};
}
var usePetStore = create((set, get) => ({
	...structuredClone(DEFAULT_STATE),
	overlay: "none",
	phrase: "",
	phraseAt: 0,
	clock: 0,
	hydrated: false,
	busyUntil: 0,
	petting: false,
	acting: "none",
	actingUntil: 0,
	hydrate: () => {
		const loaded = loadSave();
		const now = Date.now();
		let needs = loaded.needs;
		let sleeping = loaded.sleeping;
		if (loaded.started && loaded.lastTickAt) {
			const elapsed = Math.min(MAX_OFFLINE_SEC, Math.max(0, (now - loaded.lastTickAt) / 1e3));
			needs = applyDecay(loaded.needs, sleeping, elapsed);
			if (sleeping && needs.energy >= 96) sleeping = false;
		}
		const merged = {
			...loaded,
			needs,
			sleeping,
			lastTickAt: now
		};
		const awayHours = loaded.lastTickAt ? (now - loaded.lastTickAt) / 36e5 : 0;
		const phrase = loaded.started && awayHours > 1 ? phraseWelcomeBack() : pickIdlePhrase(merged);
		petAudio.setEnabled(merged.sound);
		set({
			...merged,
			hydrated: true,
			clock: now,
			phrase,
			phraseAt: now,
			overlay: "none"
		});
		if (merged.started) writeSave(merged);
	},
	start: () => {
		const now = Date.now();
		const next = {
			...structuredClone(DEFAULT_STATE),
			started: true,
			bornAt: now,
			lastTickAt: now
		};
		petAudio.unlock();
		petAudio.tap();
		set({
			...next,
			hydrated: true,
			clock: now,
			phrase: "Te estaba esperando.",
			phraseAt: now,
			overlay: "none"
		});
		writeSave(next);
	},
	tick: (dt) => {
		const s = get();
		if (!s.started || !s.hydrated) return;
		const now = Date.now();
		const needs = applyDecay(s.needs, s.sleeping, dt);
		let sleeping = s.sleeping;
		if (sleeping && needs.energy >= 99) sleeping = false;
		let phrase = s.phrase;
		let phraseAt = s.phraseAt;
		if (now - phraseAt > 14e3 && s.overlay === "none" && !s.petting) {
			phrase = pickIdlePhrase({
				...s,
				needs,
				sleeping
			});
			phraseAt = now;
		}
		const acting = s.actingUntil && now > s.actingUntil ? "none" : s.acting;
		const actingUntil = acting === "none" ? 0 : s.actingUntil;
		set({
			needs,
			sleeping,
			lastTickAt: now,
			clock: now,
			phrase,
			phraseAt,
			acting,
			actingUntil
		});
		scheduleSave(persistable({ ...get() }));
	},
	setOverlay: (overlay) => set({ overlay }),
	feed: (id) => {
		const s = get();
		if (Date.now() < s.busyUntil) return false;
		const food = FOODS.find((f) => f.id === id);
		if (!food) return false;
		if (s.coins < food.cost) return false;
		petAudio.unlock();
		petAudio.eat();
		const now = Date.now();
		set({
			needs: {
				hunger: clamp(s.needs.hunger + food.hunger),
				mood: clamp(s.needs.mood + food.mood),
				energy: clamp(s.needs.energy + food.energy),
				hygiene: clamp(s.needs.hygiene + food.hygiene)
			},
			coins: s.coins - food.cost,
			bond: clamp(s.bond + 10, 0, MAX_BOND),
			sleeping: false,
			overlay: "none",
			phrase: phraseForFeed(id),
			phraseAt: now,
			lastTickAt: now,
			busyUntil: now + 700,
			acting: "eat",
			actingUntil: now + 5200,
			log: pushLog(s.log, {
				at: now,
				kind: "feed",
				detail: food.name
			})
		});
		writeSave(persistable(get()));
		return true;
	},
	beginPlay: () => {
		if (get().needs.energy < 16) {
			set({
				phrase: "Más tarde. Ahora, el sofá.",
				phraseAt: Date.now()
			});
			return false;
		}
		petAudio.unlock();
		petAudio.tap();
		set({
			overlay: "play",
			sleeping: false
		});
		return true;
	},
	endPlay: (hits, rounds) => {
		const s = get();
		const now = Date.now();
		const coins = 2 + hits * 2;
		const mood = hits * 5;
		const energy = -(8 + hits * 2);
		const bond = 8 + hits * 3;
		set({
			overlay: "none",
			coins: s.coins + coins,
			bond: clamp(s.bond + bond, 0, MAX_BOND),
			needs: {
				hunger: clamp(s.needs.hunger - hits * 1.2),
				mood: clamp(s.needs.mood + mood),
				energy: clamp(s.needs.energy + energy),
				hygiene: clamp(s.needs.hygiene - 3)
			},
			phrase: hits === 0 ? "El puntero ganó. Inaceptable." : phraseForPlay(),
			phraseAt: now,
			lastTickAt: now,
			log: pushLog(s.log, {
				at: now,
				kind: "play",
				detail: `${hits}/${rounds} capturas`
			})
		});
		if (hits > 0) petAudio.success();
		writeSave(persistable(get()));
	},
	pulsePet: () => {
		const s = get();
		const now = Date.now();
		petAudio.purr(.9);
		set({
			needs: {
				...s.needs,
				mood: clamp(s.needs.mood + 4.2),
				energy: clamp(s.needs.energy - .6)
			},
			bond: clamp(s.bond + 5, 0, MAX_BOND),
			phrase: phraseForPet(),
			phraseAt: now,
			lastTickAt: now,
			sleeping: false
		});
	},
	setPetting: (on) => set({ petting: on }),
	groom: () => {
		const s = get();
		const now = Date.now();
		if (now < s.busyUntil) return false;
		petAudio.unlock();
		petAudio.purr(1.1);
		const bonus = s.needs.hygiene < 35 ? 12 : 0;
		set({
			needs: {
				hunger: s.needs.hunger,
				mood: clamp(s.needs.mood + 10 + bonus),
				energy: clamp(s.needs.energy - 3),
				hygiene: clamp(s.needs.hygiene + 46)
			},
			bond: clamp(s.bond + 12, 0, MAX_BOND),
			sleeping: false,
			phrase: phraseForGroom(),
			phraseAt: now,
			lastTickAt: now,
			busyUntil: now + 900,
			acting: "groom",
			actingUntil: now + 1800,
			log: pushLog(s.log, {
				at: now,
				kind: "groom",
				detail: "Cepillado"
			})
		});
		writeSave(persistable(get()));
		return true;
	},
	toggleSleep: () => {
		const s = get();
		const now = Date.now();
		petAudio.unlock();
		petAudio.tap();
		const sleeping = !s.sleeping;
		set({
			sleeping,
			overlay: "none",
			phrase: sleeping ? "No existe el mundo. Solo esta manta." : "Ya. Estoy. No exageres.",
			phraseAt: now,
			lastTickAt: now,
			log: pushLog(s.log, {
				at: now,
				kind: sleeping ? "sleep" : "wake",
				detail: sleeping ? "A dormir" : "Despertó"
			})
		});
		writeSave(persistable(get()));
	},
	setSound: (on) => {
		petAudio.setEnabled(on);
		set({ sound: on });
		writeSave(persistable(get()));
	},
	reset: () => {
		clearSave();
		const now = Date.now();
		set({
			...structuredClone(DEFAULT_STATE),
			hydrated: true,
			overlay: "none",
			phrase: "",
			phraseAt: 0,
			clock: now,
			busyUntil: 0,
			petting: false,
			acting: "none",
			actingUntil: 0
		});
	},
	flushSave: () => {
		const s = get();
		if (s.started) writeSave(persistable(s));
	},
	say: (text) => set({
		phrase: text,
		phraseAt: Date.now()
	})
}));
function ActionDock() {
	const sleeping = usePetStore((s) => s.sleeping);
	const energy = usePetStore((s) => s.needs.energy);
	const setOverlay = usePetStore((s) => s.setOverlay);
	const beginPlay = usePetStore((s) => s.beginPlay);
	const groom = usePetStore((s) => s.groom);
	const toggleSleep = usePetStore((s) => s.toggleSleep);
	const setPetting = usePetStore((s) => s.setPetting);
	const say = usePetStore((s) => s.say);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-2",
		"aria-label": "Cuidar a Mandy",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-5 gap-1 rounded-[28px] border border-border bg-surface/85 p-1.5 shadow-soft",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "dock",
					onClick: () => setOverlay("feed"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
						className: "size-5",
						strokeWidth: 1.7
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-medium tracking-wide",
						children: "Comer"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "dock",
					disabled: energy < 16,
					onClick: () => beginPlay(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, {
						className: "size-5",
						strokeWidth: 1.7
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-medium tracking-wide",
						children: "Jugar"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "dock",
					onPointerDown: () => {
						setPetting(true);
						say("Eso. Justo ahí.");
					},
					onPointerUp: () => setPetting(false),
					onPointerLeave: () => setPetting(false),
					onPointerCancel: () => setPetting(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, {
						className: "size-5",
						strokeWidth: 1.7
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-medium tracking-wide",
						children: "Mimar"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "dock",
					onClick: () => groom(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brush, {
						className: "size-5",
						strokeWidth: 1.7
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-medium tracking-wide",
						children: "Cepillar"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "dock",
					onClick: toggleSleep,
					className: cn(sleeping && "text-accent"),
					children: [sleeping ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
						className: "size-5",
						strokeWidth: 1.7
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
						className: "size-5",
						strokeWidth: 1.7
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-medium tracking-wide",
						children: sleeping ? "Despertar" : "Dormir"
					})]
				})
			]
		})
	});
}
function FeedSheet() {
	const coins = usePetStore((s) => s.coins);
	const feed = usePetStore((s) => s.feed);
	const setOverlay = usePetStore((s) => s.setOverlay);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-40 flex items-end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "absolute inset-0 bg-bg/50",
			"aria-label": "Cerrar",
			onClick: () => setOverlay("none")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full rounded-t-[32px] border border-border bg-surface px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-soft",
			style: { animation: "sheet-in 280ms cubic-bezier(0.22, 1, 0.36, 1)" },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-3 h-1 w-10 rounded-full bg-border-strong" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-end justify-between px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-medium tracking-tight",
						children: "Cocina"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Ella tiene estándares."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 text-sm tabular-nums text-cream",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
							className: "size-4 text-accent",
							strokeWidth: 1.75
						}), coins]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-2 gap-2",
					children: FOODS.map((food) => {
						const locked = coins < food.cost;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: locked,
							onClick: () => feed(food.id),
							className: "flex h-full min-h-[7.5rem] w-full flex-col items-start rounded-[22px] border border-border bg-surface-2 px-3.5 py-3 text-left transition-transform duration-150 ease-out active:enabled:scale-[0.96] disabled:opacity-40",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-fg",
									children: food.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 text-xs leading-snug text-muted",
									children: food.desc
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-auto flex w-full items-center justify-between pt-3 text-xs text-cream",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums text-muted",
										children: [
											"+",
											food.hunger,
											" hambre"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
											className: "size-3.5 text-accent",
											strokeWidth: 1.75
										}), food.cost]
									})]
								})
							]
						}) }, food.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "mt-2 w-full",
					onClick: () => setOverlay("none"),
					children: "Cerrar"
				})
			]
		})]
	});
}
var ROUNDS = 10;
function rand(min, max) {
	return min + Math.random() * (max - min);
}
function LaserGame({ onTilt, onLaser }) {
	const endPlay = usePetStore((s) => s.endPlay);
	const hunger = usePetStore((s) => s.needs.hunger);
	const [round, setRound] = (0, import_react.useState)(0);
	const [hits, setHits] = (0, import_react.useState)(0);
	const [pos, setPos] = (0, import_react.useState)({
		x: 50,
		y: 58
	});
	const [live, setLive] = (0, import_react.useState)(true);
	const hitsRef = (0, import_react.useRef)(0);
	const roundRef = (0, import_react.useRef)(0);
	const windowMs = hunger < 24 ? 1600 : 1300;
	(0, import_react.useEffect)(() => {
		setPos({
			x: rand(18, 82),
			y: rand(48, 70)
		});
	}, []);
	(0, import_react.useEffect)(() => {
		onTilt({
			x: (pos.x - 50) / 7,
			y: (pos.y - 55) / 10
		});
		onLaser(pos);
	}, [
		pos,
		onTilt,
		onLaser
	]);
	(0, import_react.useEffect)(() => {
		return () => onLaser(null);
	}, [onLaser]);
	(0, import_react.useEffect)(() => {
		if (!live) return;
		const t = window.setTimeout(() => {
			advance(false);
		}, windowMs);
		return () => window.clearTimeout(t);
	}, [
		round,
		live,
		windowMs
	]);
	function finish(finalHits) {
		setLive(false);
		onTilt({
			x: 0,
			y: 0
		});
		onLaser(null);
		endPlay(finalHits, ROUNDS);
	}
	function advance(hit) {
		if (!live) return;
		const nextHits = hitsRef.current + (hit ? 1 : 0);
		const nextRound = roundRef.current + 1;
		hitsRef.current = nextHits;
		roundRef.current = nextRound;
		setHits(nextHits);
		if (nextRound >= ROUNDS) {
			finish(nextHits);
			return;
		}
		setRound(nextRound);
		setPos({
			x: rand(16, 84),
			y: rand(46, 72)
		});
	}
	function onCatch() {
		petAudio.tap();
		advance(true);
	}
	function bail() {
		petAudio.miss();
		finish(hitsRef.current);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-30",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-bg/15" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute left-0 right-0 top-[max(0.6rem,env(safe-area-inset-top))] z-40 flex items-center justify-between px-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-cream",
					children: ["El puntero", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-2 tabular-nums text-muted",
						children: [
							Math.min(round + 1, ROUNDS),
							"/",
							ROUNDS
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs tabular-nums text-fg",
					children: [hits, " capturas"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Capturar el puntero",
				className: "absolute z-30 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full",
				style: {
					left: `${pos.x}%`,
					top: `${pos.y}%`
				},
				onPointerDown: (e) => {
					e.stopPropagation();
					onCatch();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-laser",
					style: {
						animation: "pulse-laser 0.7s ease-in-out infinite",
						boxShadow: "0 0 10px 4px color-mix(in oklab, var(--color-laser) 70%, transparent), 0 0 28px 10px color-mix(in oklab, var(--color-laser) 35%, transparent)"
					}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-0 right-0 z-40 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					onClick: bail,
					children: "Listo"
				})
			})
		]
	});
}
function seq(folder, count) {
	return Array.from({ length: count }, (_, i) => `/avatar/${folder}/${String(i).padStart(2, "0")}.webp`);
}
var SPRITES = {
	sit: {
		frames: seq("sit", 24),
		fps: 12,
		loop: "pingpong",
		height: "min(32dvh, 255px)"
	},
	walk: {
		frames: seq("walk", 16),
		fps: 14,
		loop: "wrap",
		height: "min(20dvh, 168px)"
	},
	sleep: {
		frames: seq("sleep", 24),
		fps: 8,
		loop: "pingpong",
		height: "min(16dvh, 140px)"
	},
	eat: {
		frames: seq("eat", 6),
		fps: 10,
		loop: "pingpong",
		height: "min(26dvh, 210px)"
	},
	play: {
		frames: seq("play", 16),
		fps: 14,
		loop: "wrap",
		height: "min(20dvh, 168px)"
	},
	happy: {
		frames: ["/avatar/happy.webp"],
		fps: 1,
		loop: "wrap",
		height: "min(32dvh, 255px)"
	},
	blink: {
		frames: ["/avatar/blink.webp"],
		fps: 1,
		loop: "wrap",
		height: "min(32dvh, 255px)"
	}
};
var ALL_FRAME_URLS = Object.values(SPRITES).flatMap((c) => c.frames);
function initialMotion() {
	return {
		x: 50,
		vx: 0,
		facing: 1,
		anim: "sit",
		lookX: 0,
		lookY: 0,
		hiding: false,
		petting: false,
		blink: false
	};
}
function reducedMotion() {
	return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}
function MandyCharacter({ motion }) {
	const rootRef = (0, import_react.useRef)(null);
	const poseRef = (0, import_react.useRef)(null);
	const sizerRef = (0, import_react.useRef)(null);
	const aRef = (0, import_react.useRef)(null);
	const bRef = (0, import_react.useRef)(null);
	const overlayRef = (0, import_react.useRef)(null);
	const shadowRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		ALL_FRAME_URLS.forEach((src) => {
			const img = new Image();
			img.src = src;
		});
	}, []);
	(0, import_react.useEffect)(() => {
		const calm = reducedMotion();
		let raf = 0;
		let last = performance.now();
		let displayX = motion.current.x;
		let displayLookX = 0;
		let displayLookY = 0;
		let displayScale = 1;
		let land = 0;
		let idx = 0;
		let dir = 1;
		let acc = 0;
		let anim = motion.current.anim;
		let frontIsA = true;
		let shown = "";
		const frontImg = () => frontIsA ? aRef.current : bRef.current;
		const backImg = () => frontIsA ? bRef.current : aRef.current;
		function paint(url, fade) {
			if (url === shown) return;
			const back = backImg();
			const front = frontImg();
			if (!back || !front) return;
			const ms = fade ? "140ms" : "0ms";
			back.style.transition = `opacity ${ms} linear`;
			front.style.transition = `opacity ${ms} linear`;
			if (back.getAttribute("data-url") !== url) {
				back.src = url;
				back.setAttribute("data-url", url);
			}
			if (sizerRef.current && sizerRef.current.getAttribute("data-url") !== url) {
				sizerRef.current.src = url;
				sizerRef.current.setAttribute("data-url", url);
			}
			back.style.opacity = "1";
			front.style.opacity = "0";
			frontIsA = !frontIsA;
			shown = url;
		}
		const first = SPRITES[anim].frames[0] ?? "";
		if (aRef.current) {
			aRef.current.src = first;
			aRef.current.setAttribute("data-url", first);
			aRef.current.style.opacity = "1";
		}
		shown = first;
		const tick = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			const m = motion.current;
			const clip = SPRITES[m.anim];
			const sitLike = m.anim === "sit" || m.anim === "happy" || m.anim === "blink";
			if (m.anim !== anim) {
				if (anim === "walk" && (m.anim === "sit" || m.anim === "sleep" || m.anim === "happy")) land = 1;
				anim = m.anim;
				idx = 0;
				dir = 1;
				acc = 0;
				paint(clip.frames[0] ?? "", m.anim !== "walk" && m.anim !== "play");
			}
			const fps = calm ? Math.max(4, clip.fps * .45) : clip.fps;
			if (clip.frames.length > 1) {
				acc += dt;
				const spf = 1 / fps;
				while (acc >= spf) {
					acc -= spf;
					if (clip.loop === "pingpong") {
						if (clip.frames.length === 2) idx = idx ? 0 : 1;
						else {
							idx += dir;
							if (idx >= clip.frames.length - 1) {
								idx = clip.frames.length - 1;
								dir = -1;
							} else if (idx <= 0) {
								idx = 0;
								dir = 1;
							}
						}
					} else idx = (idx + 1) % clip.frames.length;
				}
				paint(clip.frames[idx] ?? clip.frames[0] ?? "", false);
			}
			displayX = calm ? m.x : damp(displayX, m.x, m.anim === "walk" || m.anim === "play" ? 16 : 11, dt);
			displayLookX = calm ? m.lookX : damp(displayLookX, m.lookX, 10, dt);
			displayLookY = calm ? m.lookY : damp(displayLookY, m.lookY, 10, dt);
			land = damp(land, 0, 13, dt);
			const hideY = m.hiding ? 18 : 0;
			const petScale = m.petting ? 1.05 : 1;
			displayScale = damp(displayScale, petScale, 12, dt);
			const squashY = 1 - land * .08;
			const squashX = 1 + land * .07;
			const hideScale = m.hiding ? .78 : 1;
			const root = rootRef.current;
			if (root) {
				root.style.left = `${displayX}%`;
				root.style.opacity = m.hiding ? "0.4" : "1";
				root.style.transform = `translate3d(-50%, ${hideY}px, 0) scale(${hideScale})`;
				root.setAttribute("data-mandy-anim", m.anim);
				root.setAttribute("data-mandy-x", displayX.toFixed(1));
			}
			const pose = poseRef.current;
			if (pose) {
				pose.style.height = clip.height;
				const rot = sitLike ? Math.max(-9, Math.min(9, displayLookX * 8)) : 0;
				const lift = sitLike ? Math.max(-7, Math.min(6, -displayLookY * 5)) : 0;
				pose.style.transform = `scaleX(${m.facing * squashX}) scaleY(${squashY * displayScale}) rotate(${rot}deg) translateY(${lift}px)`;
			}
			const overlay = overlayRef.current;
			if (overlay) overlay.style.opacity = m.blink && m.anim === "sit" ? "1" : "0";
			const shadow = shadowRef.current;
			if (shadow) {
				const wide = m.anim === "sleep" || m.anim === "play" || m.anim === "walk";
				shadow.style.width = wide ? "70%" : "56%";
			}
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [motion]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		className: "pointer-events-none absolute z-10 will-change-transform",
		"data-mandy-anim": "sit",
		"data-mandy-x": "50.0",
		style: {
			left: "50%",
			bottom: "52%",
			transform: "translate3d(-50%, 0, 0)"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: poseRef,
			className: "relative origin-bottom",
			style: {
				height: SPRITES.sit.height,
				transition: "height 180ms cubic-bezier(0.22, 1, 0.36, 1)"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					ref: sizerRef,
					src: SPRITES.sit.frames[0],
					alt: "",
					draggable: false,
					"data-url": SPRITES.sit.frames[0],
					className: "h-full w-auto max-w-none opacity-0"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					ref: aRef,
					src: SPRITES.sit.frames[0],
					alt: "Mandy",
					draggable: false,
					className: "mandy-frame",
					"data-url": SPRITES.sit.frames[0],
					style: { opacity: 1 }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					ref: bRef,
					alt: "",
					draggable: false,
					className: "mandy-frame",
					style: { opacity: 0 }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					ref: overlayRef,
					src: "/avatar/blink.webp",
					alt: "",
					draggable: false,
					className: "mandy-frame",
					style: {
						opacity: 0,
						transition: "opacity 50ms linear"
					}
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: shadowRef,
			className: "absolute bottom-0 left-1/2 h-3 w-[56%] -translate-x-1/2 rounded-full",
			style: { background: "radial-gradient(ellipse at center, color-mix(in oklab, #000 50%, transparent), transparent 72%)" }
		})]
	});
}
function PetStage({ tilt = {
	x: 0,
	y: 0
}, laser = null }) {
	const sleeping = usePetStore((s) => s.sleeping);
	const needs = usePetStore((s) => s.needs);
	const petting = usePetStore((s) => s.petting);
	const overlay = usePetStore((s) => s.overlay);
	const acting = usePetStore((s) => s.acting);
	const pulsePet = usePetStore((s) => s.pulsePet);
	const setPetting = usePetStore((s) => s.setPetting);
	const hiding = isHiding(needs);
	const playing = overlay === "play";
	const stageRef = (0, import_react.useRef)(null);
	const look = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const wanderTo = (0, import_react.useRef)(null);
	const motion = (0, import_react.useRef)(initialMotion());
	const world = (0, import_react.useRef)({
		sleeping,
		acting,
		playing,
		petting,
		hiding,
		hunger: needs.hunger,
		laser,
		tiltX: tilt.x,
		tiltY: tilt.y
	});
	world.current = {
		sleeping,
		acting,
		playing,
		petting,
		hiding,
		hunger: needs.hunger,
		laser,
		tiltX: tilt.x,
		tiltY: tilt.y
	};
	const [hearts, setHearts] = (0, import_react.useState)([]);
	const lastPulse = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		if (!petting) return;
		const id = window.setInterval(() => pulsePet(), 420);
		pulsePet();
		return () => window.clearInterval(id);
	}, [petting, pulsePet]);
	(0, import_react.useEffect)(() => {
		if (sleeping || playing || acting !== "none") {
			motion.current.blink = false;
			return;
		}
		let timeout = 0;
		let flash = 0;
		const loop = () => {
			timeout = window.setTimeout(() => {
				if (motion.current.anim === "sit") motion.current.blink = true;
				flash = window.setTimeout(() => {
					motion.current.blink = false;
					loop();
				}, 140);
			}, 2400 + Math.random() * 2800);
		};
		loop();
		return () => {
			window.clearTimeout(timeout);
			window.clearTimeout(flash);
			motion.current.blink = false;
		};
	}, [
		sleeping,
		playing,
		acting
	]);
	(0, import_react.useEffect)(() => {
		if (sleeping || playing || petting || acting !== "none" || hiding) {
			wanderTo.current = null;
			return;
		}
		const id = window.setInterval(() => {
			if (Math.random() > .5) return;
			wanderTo.current = 22 + Math.random() * 56;
		}, 8e3 + Math.random() * 5e3);
		return () => window.clearInterval(id);
	}, [
		sleeping,
		playing,
		petting,
		acting,
		hiding
	]);
	(0, import_react.useEffect)(() => {
		let raf = 0;
		let last = performance.now();
		const tick = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			const w = world.current;
			const m = motion.current;
			if (w.playing) {
				look.current.x = w.tiltX / 8;
				look.current.y = w.tiltY / 6;
			}
			m.lookX = damp(m.lookX, look.current.x, 10, dt);
			m.lookY = damp(m.lookY, look.current.y, 10, dt);
			m.hiding = w.hiding;
			m.petting = w.petting;
			let target = m.x;
			if (w.hiding) target = 16;
			else if (w.sleeping) target = 22;
			else if (w.acting === "eat") target = 78;
			else if (w.playing && w.laser) target = clamp(w.laser.x, 14, 86);
			else if (w.petting || w.acting === "groom") target = m.x;
			else if (w.hunger < 22) target = 70;
			else if (wanderTo.current != null) target = wanderTo.current;
			target = clamp(target, 14, 86);
			const dx = target - m.x;
			const dist = Math.abs(dx);
			const maxSpeed = w.playing ? 46 : w.hiding ? 14 : 24;
			const arrive = w.playing ? 6.5 : 1.8;
			let desired = 0;
			if (dist > arrive) desired = Math.sign(dx) * Math.min(maxSpeed, Math.max(7, dist * 3.1));
			m.vx = damp(m.vx, desired, w.playing ? 11 : 8, dt);
			m.x = clamp(m.x + m.vx * dt, 14, 86);
			if (Math.abs(m.vx) > 2.4) m.facing = m.vx > 0 ? 1 : -1;
			const moving = Math.abs(m.vx) > 3.4 || dist > arrive + 1.2;
			let anim = "sit";
			if (w.playing && dist < 12) anim = "play";
			else if (moving) {
				anim = "walk";
				m.blink = false;
			} else {
				if (wanderTo.current != null && dist < 3) wanderTo.current = null;
				m.vx = damp(m.vx, 0, 16, dt);
				if (w.sleeping) anim = "sleep";
				else if (w.acting === "eat") anim = "eat";
				else if (w.playing) anim = "play";
				else if (w.petting || w.acting === "groom") anim = "happy";
				else anim = "sit";
			}
			m.anim = anim;
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, []);
	function pointFromEvent(clientX, clientY) {
		const box = stageRef.current?.getBoundingClientRect();
		if (!box) return {
			x: 0,
			y: 0,
			px: 50
		};
		const x = (clientX - box.left) / box.width * 2 - 1;
		const y = (clientY - box.top) / box.height * 2 - 1;
		const px = (clientX - box.left) / box.width * 100;
		look.current = {
			x: Math.max(-1, Math.min(1, x)),
			y: Math.max(-1, Math.min(1, y))
		};
		return {
			x,
			y,
			px
		};
	}
	function spawnHeart(clientX, clientY) {
		const box = stageRef.current?.getBoundingClientRect();
		if (!box) return;
		const heart = {
			id: Date.now() + Math.random(),
			x: (clientX - box.left) / box.width * 100,
			y: (clientY - box.top) / box.height * 100
		};
		setHearts((prev) => [...prev.slice(-8), heart]);
		window.setTimeout(() => {
			setHearts((prev) => prev.filter((h) => h.id !== heart.id));
		}, 900);
	}
	function onPointerDown(e) {
		if (playing) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		const p = pointFromEvent(e.clientX, e.clientY);
		if (Math.abs(p.px - motion.current.x) < 16) {
			setPetting(true);
			spawnHeart(e.clientX, e.clientY);
			lastPulse.current = Date.now();
		} else if (!sleeping) wanderTo.current = clamp(p.px, 14, 86);
	}
	function onPointerMove(e) {
		pointFromEvent(e.clientX, e.clientY);
		if (!petting) return;
		if (Date.now() - lastPulse.current > 180) {
			spawnHeart(e.clientX, e.clientY);
			lastPulse.current = Date.now();
		}
	}
	function onPointerUp() {
		setPetting(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: stageRef,
		className: "absolute inset-0 overflow-hidden select-none",
		onPointerDown,
		onPointerMove,
		onPointerUp,
		onPointerCancel: onPointerUp,
		style: { touchAction: "none" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0",
				style: { background: "radial-gradient(ellipse 80% 55% at 50% 18%, var(--color-studio) 0%, var(--color-surface) 46%, var(--color-bg) 78%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 h-[42%]",
				style: { background: "radial-gradient(ellipse 50% 80% at 18% 0%, color-mix(in oklab, var(--color-cream) 14%, transparent), transparent 70%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-x-0",
				style: {
					bottom: playing ? "max(2.5rem, env(safe-area-inset-bottom))" : "max(13.25rem, calc(11.75rem + env(safe-area-inset-bottom)))",
					height: "38%"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-x-0 bottom-0 h-[54%]",
						style: {
							background: "linear-gradient(180deg, var(--color-studio) 0%, var(--color-surface) 55%, var(--color-bg) 100%)",
							boxShadow: "0 -1px 0 color-mix(in oklab, var(--color-cream) 10%, transparent)"
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-[52%] left-[12%] h-9 w-[22%] -rotate-6 rounded-[40%] bg-accent/35",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-[54%] left-[14%] h-7 w-[18%] -rotate-6 rounded-[40%] bg-cream/25",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute bottom-[52%] right-[14%] size-11",
						"aria-hidden": true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 rounded-full border-[5px] border-cream/55 bg-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full",
							style: { background: needs.hunger < 40 ? "color-mix(in oklab, var(--color-accent) 70%, transparent)" : "color-mix(in oklab, var(--color-bg) 80%, transparent)" }
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MandyCharacter, { motion })
				]
			}),
			sleeping && !hiding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute left-[28%] top-[34%] z-20 font-display text-2xl italic text-cream/70",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute",
						style: { animation: "zzz 2.4s ease-out infinite" },
						children: "z"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute left-3",
						style: { animation: "zzz 2.4s ease-out 0.5s infinite" },
						children: "z"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute left-6",
						style: { animation: "zzz 2.4s ease-out 1s infinite" },
						children: "z"
					})
				]
			}) : null,
			hearts.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pointer-events-none absolute z-30 size-3 rounded-full bg-accent",
				style: {
					left: `${h.x}%`,
					top: `${h.y}%`,
					animation: "heart-pop 900ms ease-out forwards",
					boxShadow: "0 0 0 3px color-mix(in oklab, var(--color-accent) 35%, transparent)"
				}
			}, h.id))
		]
	});
}
function SettingsSheet() {
	const sound = usePetStore((s) => s.sound);
	const setSound = usePetStore((s) => s.setSound);
	const setOverlay = usePetStore((s) => s.setOverlay);
	const reset = usePetStore((s) => s.reset);
	const log = usePetStore((s) => s.log);
	const bond = usePetStore((s) => s.bond);
	const bornAt = usePetStore((s) => s.bornAt);
	const clock = usePetStore((s) => s.clock);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-40 flex items-end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "absolute inset-0 bg-bg/50",
			"aria-label": "Cerrar",
			onClick: () => setOverlay("none")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative max-h-[82dvh] w-full overflow-y-auto rounded-t-[32px] border border-border bg-surface px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-soft",
			style: { animation: "sheet-in 280ms cubic-bezier(0.22, 1, 0.36, 1)" },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-3 h-1 w-10 rounded-full bg-border-strong" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-medium tracking-tight",
					children: "Casa"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						"Día ",
						daysTogether(bornAt, clock || Date.now()),
						" · ",
						bondTitle(bond)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex items-center justify-between rounded-[20px] border border-border bg-surface-2 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: "Sonido"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Ronroneo y toques suaves"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "switch",
						"aria-checked": sound,
						onClick: () => setSound(!sound),
						className: "relative h-7 w-12 rounded-full border border-border-strong transition-colors duration-200",
						style: { background: sound ? "var(--color-accent)" : "var(--color-bg)" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-0.5 size-5 rounded-full bg-fg transition-transform duration-200",
							style: { transform: sound ? "translateX(22px)" : "translateX(3px)" }
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-6 text-xs font-medium uppercase tracking-[0.2em] text-subtle",
					children: "Diario"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 space-y-1.5",
					children: log.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted",
						children: "Aún no hay historia. Empieza a cuidarla."
					}) : [...log].reverse().map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-baseline justify-between gap-3 rounded-[14px] px-1 py-1 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-fg",
							children: event.detail
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 tabular-nums text-xs text-subtle",
							children: formatTime(event.at)
						})]
					}, `${event.at}-${event.kind}`))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 border-t border-border pt-4",
					children: confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[20px] border border-border bg-surface-2 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg",
							children: "Mandy olvidará todo. Vuelve a día uno."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								className: "flex-1",
								onClick: () => setConfirm(false),
								children: "Cancelar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "flex-1 bg-danger text-fg",
								onClick: () => {
									reset();
									setConfirm(false);
								},
								children: "Empezar de nuevo"
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						className: "w-full text-muted",
						onClick: () => setConfirm(true),
						children: "Reiniciar historia"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "mt-1 w-full",
					onClick: () => setOverlay("none"),
					children: "Cerrar"
				})
			]
		})]
	});
}
function SpeechBubble() {
	const phrase = usePetStore((s) => s.phrase);
	if (!phrase) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none px-4 pt-3",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-live": "polite",
			className: "mx-auto w-[min(100%,20rem)] rounded-2xl rounded-bl-md border border-border bg-surface/90 px-4 py-3 text-center text-sm leading-snug text-fg shadow-soft backdrop-blur-sm",
			style: { animation: "enter-up 280ms cubic-bezier(0.22, 1, 0.36, 1) both" },
			children: phrase
		}, phrase)
	});
}
var ROWS = [
	{
		key: "hunger",
		label: "Hambre",
		Icon: Utensils
	},
	{
		key: "mood",
		label: "Ánimo",
		Icon: Heart
	},
	{
		key: "energy",
		label: "Energía",
		Icon: Moon
	},
	{
		key: "hygiene",
		label: "Aseo",
		Icon: Droplets
	}
];
function tone(value) {
	if (value < 18) return "bg-danger";
	if (value < 40) return "bg-warn";
	return "bg-accent";
}
function StatsPanel() {
	const needs = usePetStore((s) => s.needs);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "px-4",
		"aria-label": "Necesidades",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-2",
			children: ROWS.map(({ key, label, Icon }) => {
				const value = Math.round(needs[key]);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[20px] border border-border bg-surface/75 px-3 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5 text-xs font-medium text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-3.5",
								strokeWidth: 1.75
							}), label]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums text-xs text-cream",
							children: value
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 h-1.5 overflow-hidden rounded-full bg-bg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("h-full rounded-full transition-[width] duration-500 ease-out", tone(value)),
							style: { width: `${value}%` }
						})
					})]
				}, key);
			})
		})
	});
}
function TitleScreen({ ready, canContinue, onEnter }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative isolate flex min-h-dvh flex-col overflow-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/mandy.jpg",
				alt: "Mandy",
				className: "absolute inset-0 h-full w-full object-cover object-[center_22%]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				style: { background: "linear-gradient(180deg, color-mix(in oklab, var(--color-bg) 18%, transparent) 0%, color-mix(in oklab, var(--color-bg) 8%, transparent) 38%, color-mix(in oklab, var(--color-bg) 55%, transparent) 70%, var(--color-bg) 100%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grain" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 mt-auto flex flex-col items-center px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stagger-in flex max-w-sm flex-col items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium uppercase tracking-[0.28em] text-cream/80",
							children: "Ella vive aquí"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-6xl font-medium tracking-[-0.04em] text-fg sm:text-7xl",
							children: "Mandy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-[18rem] text-sm leading-relaxed text-muted",
							children: "Camina, caza y come. Tócala, llámala, síguele el humor. Ella decide si mereces el ronroneo."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: onEnter,
								disabled: !ready,
								className: "min-w-44",
								children: canContinue ? "Continuar" : "Entrar"
							})
						})
					]
				})
			})
		]
	});
}
function TopBar() {
	const bond = usePetStore((s) => s.bond);
	const coins = usePetStore((s) => s.coins);
	const bornAt = usePetStore((s) => s.bornAt);
	const clock = usePetStore((s) => s.clock);
	const setOverlay = usePetStore((s) => s.setOverlay);
	const day = daysTogether(bornAt, clock || Date.now());
	const title = bondTitle(bond);
	const pct = Math.min(100, Math.round(bond / 1e3 * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex items-center justify-between gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] font-medium uppercase tracking-[0.22em] text-subtle",
					children: [
						"Día ",
						day,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mx-1.5 text-border-strong",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: formatTime(clock || Date.now())
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 truncate font-display text-lg font-medium tracking-tight text-fg",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1.5 h-1 w-28 overflow-hidden rounded-full bg-surface-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-accent transition-[width] duration-500 ease-out",
						style: { width: `${pct}%` }
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3 text-sm text-cream",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
					className: "size-4 text-accent",
					strokeWidth: 1.75
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tabular-nums font-medium",
					children: coins
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "size-11 p-0",
				"aria-label": "Ajustes",
				onClick: () => setOverlay("settings"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {
					className: "size-5",
					strokeWidth: 1.75
				})
			})]
		})]
	});
}
function GameApp() {
	const hydrate = usePetStore((s) => s.hydrate);
	const hydrated = usePetStore((s) => s.hydrated);
	const started = usePetStore((s) => s.started);
	const overlay = usePetStore((s) => s.overlay);
	const start = usePetStore((s) => s.start);
	const tick = usePetStore((s) => s.tick);
	const flushSave = usePetStore((s) => s.flushSave);
	const [tilt, setTilt] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [laser, setLaser] = (0, import_react.useState)(null);
	const onTilt = (0, import_react.useCallback)((next) => setTilt(next), []);
	const onLaser = (0, import_react.useCallback)((next) => setLaser(next), []);
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	(0, import_react.useEffect)(() => {
		if (!started) return;
		let raf = 0;
		let last = performance.now();
		let acc = 0;
		const loop = (now) => {
			const dt = Math.min(.1, (now - last) / 1e3);
			last = now;
			acc += dt;
			if (acc >= 1) {
				tick(acc);
				acc = 0;
			}
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		const onVis = () => {
			if (document.hidden) flushSave();
			else last = performance.now();
		};
		document.addEventListener("visibilitychange", onVis);
		window.addEventListener("pagehide", flushSave);
		return () => {
			cancelAnimationFrame(raf);
			document.removeEventListener("visibilitychange", onVis);
			window.removeEventListener("pagehide", flushSave);
			flushSave();
		};
	}, [
		started,
		tick,
		flushSave
	]);
	if (!hydrated || !started) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TitleScreen, {
		ready: hydrated,
		canContinue: false,
		onEnter: () => {
			petAudio.unlock();
			start();
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative isolate min-h-dvh overflow-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PetStage, {
				tilt: overlay === "play" ? tilt : {
					x: 0,
					y: 0
				},
				laser: overlay === "play" ? laser : null
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none relative z-10 mx-auto flex min-h-dvh max-w-lg flex-col",
				children: [
					overlay === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[max(0.5rem,env(safe-area-inset-top))]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeechBubble, {})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-0 flex-1" }),
					overlay === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto relative z-20 space-y-3 pb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatsPanel, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionDock, {})]
					})
				]
			}),
			overlay === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LaserGame, {
				onTilt,
				onLaser
			}) : null,
			overlay === "feed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedSheet, {}) : null,
			overlay === "settings" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsSheet, {}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "grain" })
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GameApp, {});
}
//#endregion
export { Home as component };
