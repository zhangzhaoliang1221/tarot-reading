// ============================================================
// Web Audio API sound synthesis for Gothic Tarot
// All sounds are generated from oscillators and noise - zero audio files
// ============================================================

class TarotSounds {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.ambientOsc = null;
    this.ambientGain = null;
  }

  _ensureContext() {
    try {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (!val) this.stopAmbient();
  }

  // --- Card shuffle (paper rustle bursts) ---
  playShuffle() {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    for (let i = 0; i < 8; i++) {
      const t = now + i * 0.12 + Math.random() * 0.08;
      this._noiseBurst(ctx, t, 0.08 + Math.random() * 0.06, 800 + Math.random() * 2000, 0.06);
    }
  }

  // --- Card flip ---
  playFlip() {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.08);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  // --- Card placed on table ---
  playCardPlace() {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  // --- Deck cut thump ---
  playCut() {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(60, now);
    osc.frequency.exponentialRampToValueAtTime(25, now + 0.25);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);

    // Second lighter thump
    setTimeout(() => {
      const ctx2 = this._ensureContext();
      if (!ctx2) return;
      const n = ctx2.currentTime;
      const o2 = ctx2.createOscillator();
      const g2 = ctx2.createGain();
      o2.type = 'sine';
      o2.frequency.setValueAtTime(50, n);
      o2.frequency.exponentialRampToValueAtTime(20, n + 0.18);
      g2.gain.setValueAtTime(0.1, n);
      g2.gain.exponentialRampToValueAtTime(0.001, n + 0.2);
      o2.connect(g2).connect(ctx2.destination);
      o2.start(n);
      o2.stop(n + 0.2);
    }, 150);
  }

  // --- Church bell (for reveal) ---
  playBell(delay = 0) {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;

    // Bell frequencies: fundamental + harmonics
    const freqs = [262, 330, 392, 523]; // C4, E4, G4, C5
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'sine' : 'sine';
      osc.frequency.value = freq * (1 + Math.random() * 0.02);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06 / (i + 1), now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5 + i * 0.3);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.5 + i * 0.3);
    });

    // Strike sound
    this._noiseBurst(ctx, now, 0.1, 3000, 0.04);
  }

  // --- Whisper (during spread) ---
  playWhisper() {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._noiseBurst(ctx, now, 0.8, 400 + Math.random() * 800, 0.02);
    setTimeout(() => {
      this._noiseBurst(ctx, ctx.currentTime, 0.6, 500 + Math.random() * 600, 0.015);
    }, 500);
  }

  // --- Ambient organ drone ---
  startAmbient() {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    if (!ctx) return;
    this.stopAmbient();
    const now = ctx.currentTime;

    this.ambientOsc = ctx.createOscillator();
    this.ambientGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    this.ambientOsc.type = 'sawtooth';
    this.ambientOsc.frequency.value = 55; // A1 - deep drone
    filter.type = 'lowpass';
    filter.frequency.value = 200;
    filter.Q.value = 2;
    this.ambientGain.gain.setValueAtTime(0, now);
    this.ambientGain.gain.linearRampToValueAtTime(0.025, now + 2);
    this.ambientOsc.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(ctx.destination);
    this.ambientOsc.start(now);

    // Add a slightly detuned second oscillator for richness
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.value = 110; // A2
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.linearRampToValueAtTime(0.02, now + 2);
    osc2.connect(gain2).connect(ctx.destination);
    osc2.start(now);
    this.ambientOsc2 = osc2;
  }

  stopAmbient() {
    if (this.ambientOsc) {
      try { this.ambientOsc.stop(); } catch {}
      this.ambientOsc = null;
    }
    if (this.ambientOsc2) {
      try { this.ambientOsc2.stop(); } catch {}
      this.ambientOsc2 = null;
    }
  }

  // --- Noise burst helper ---
  _noiseBurst(ctx, startTime, duration, freq, volume) {
    try {
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = 0.5;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(volume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      source.connect(filter).connect(gain).connect(ctx.destination);
      source.start(startTime);
    } catch {}
  }
}

export const sounds = new TarotSounds();
