/** Tiny Web Audio bed — purr, taps, and a couple of cues. Unlocks on first gesture. */

class PetAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  enabled = true;

  unlock() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(on ? 0.55 : 0, this.ctx.currentTime, 0.05);
    }
  }

  private tone(freq: number, dur: number, type: OscillatorType, gain = 0.08, start = 0) {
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
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  tap() {
    this.tone(740, 0.05, "triangle", 0.04);
  }

  eat() {
    this.tone(220, 0.09, "sine", 0.07);
    this.tone(180, 0.08, "sine", 0.05, 0.07);
    this.tone(260, 0.07, "triangle", 0.04, 0.14);
  }

  success() {
    this.tone(523, 0.12, "sine", 0.06);
    this.tone(784, 0.16, "sine", 0.05, 0.1);
  }

  miss() {
    this.tone(160, 0.1, "sine", 0.05);
  }

  purr(seconds = 1.15) {
    if (!this.enabled) return;
    this.unlock();
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    const t0 = ctx.currentTime;
    const make = (freq: number) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      filter.type = "lowpass";
      filter.frequency.value = 90;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.045, t0 + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
      osc.connect(filter);
      filter.connect(g);
      g.connect(master);
      osc.start(t0);
      osc.stop(t0 + seconds + 0.05);
    };
    make(24);
    make(27);
  }
}

export const petAudio = new PetAudio();
