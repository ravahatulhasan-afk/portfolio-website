// Procedural Web Audio API Dark Cathedral Sound Engine (Zero external audio files)
// Inspired by Dark Souls cursor hover, confirm click, item inspect, and fog/stone transitions
// Uses a stereo Cathedral ConvolverNode IR + filtered noise transients + inharmonic iron/bronze bell partials

const STORAGE_KEY = 'portfolio-sound-enabled';

interface AudioBus {
  ctx: AudioContext;
  dry: GainNode;
  reverb: GainNode;
  noiseBuffer: AudioBuffer;
}

class CyberAudioEngine {
  private ctx: AudioContext | null = null;
  private dryBus: GainNode | null = null;
  private reverbBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private lastHoverAt = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'false') {
        this.enabled = false;
      }
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    }
    if (next) {
      this.playClick();
    }
  }

  private createCathedralImpulse(ctx: AudioContext, duration = 1.45): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const progress = i / length;
        // Steep early reflection cluster + long warm stone cathedral decay
        const env = Math.pow(1 - progress, 2.75);
        const white = Math.random() * 2 - 1;
        // One-pole lowpass inside IR so reverb sounds like heavy dark stone, never bright hiss
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env;
      }
    }

    return buffer;
  }

  private createNoiseBuffer(ctx: AudioContext, duration = 0.35): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private ensureAudioGraph(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        const ctx = new AudioCtx();
        this.ctx = ctx;

        // Master compressor to keep heavy stone impacts + cathedral bells lush without clipping
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-13, ctx.currentTime);
        compressor.knee.setValueAtTime(14, ctx.currentTime);
        compressor.ratio.setValueAtTime(4.5, ctx.currentTime);
        compressor.attack.setValueAtTime(0.003, ctx.currentTime);
        compressor.release.setValueAtTime(0.22, ctx.currentTime);

        const master = ctx.createGain();
        master.gain.setValueAtTime(0.92, ctx.currentTime);
        compressor.connect(master);
        master.connect(ctx.destination);

        // Dry path
        const dryBus = ctx.createGain();
        dryBus.gain.setValueAtTime(1.0, ctx.currentTime);
        dryBus.connect(compressor);
        this.dryBus = dryBus;

        // Cathedral Stone Chamber Reverb + Subtle Pre-Delay Echo
        const reverbInput = ctx.createGain();
        reverbInput.gain.setValueAtTime(1.0, ctx.currentTime);

        const preDelay = ctx.createDelay(0.5);
        preDelay.delayTime.setValueAtTime(0.032, ctx.currentTime);

        const convolver = ctx.createConvolver();
        convolver.buffer = this.createCathedralImpulse(ctx, 1.45);

        const reverbTone = ctx.createBiquadFilter();
        reverbTone.type = 'lowpass';
        reverbTone.frequency.setValueAtTime(2200, ctx.currentTime);

        const reverbWet = ctx.createGain();
        reverbWet.gain.setValueAtTime(0.62, ctx.currentTime);

        // Secondary distant stone wall echo tap
        const slapDelay = ctx.createDelay(0.5);
        slapDelay.delayTime.setValueAtTime(0.145, ctx.currentTime);

        const slapFilter = ctx.createBiquadFilter();
        slapFilter.type = 'lowpass';
        slapFilter.frequency.setValueAtTime(1500, ctx.currentTime);

        const slapWet = ctx.createGain();
        slapWet.gain.setValueAtTime(0.24, ctx.currentTime);

        reverbInput.connect(preDelay);
        preDelay.connect(convolver);
        convolver.connect(reverbTone);
        reverbTone.connect(reverbWet);
        reverbWet.connect(compressor);

        reverbInput.connect(slapDelay);
        slapDelay.connect(slapFilter);
        slapFilter.connect(slapWet);
        slapWet.connect(compressor);

        this.reverbBus = reverbInput;
        this.noiseBuffer = this.createNoiseBuffer(ctx, 0.35);
      } catch {
        return null;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore browser autoplay block prior to gesture
      });
    }

    return this.ctx;
  }

  private getBus(allowResumePending = false): AudioBus | null {
    const ctx = this.ensureAudioGraph();
    if (!ctx || !this.dryBus || !this.reverbBus || !this.noiseBuffer) return null;
    if (!allowResumePending && ctx.state !== 'running') return null;
    return {
      ctx,
      dry: this.dryBus,
      reverb: this.reverbBus,
      noiseBuffer: this.noiseBuffer,
    };
  }

  // Must be called inside user gestures (click/keydown/pointerdown) to unlock AudioContext
  public unlock(): void {
    this.ensureAudioGraph();
  }

  // Dark Souls menu cursor tick: subtle crisp bone/parchment click + whispered stone chamber tail
  public playHover(): void {
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 65) return;
    this.lastHoverAt = nowMs;

    const bus = this.getBus(false);
    if (!bus) return;

    const { ctx, dry, reverb, noiseBuffer } = bus;
    const t = ctx.currentTime;

    // 1. Short carved-stone/wood cursor tick
    const tickOsc = ctx.createOscillator();
    const tickFilter = ctx.createBiquadFilter();
    const tickGain = ctx.createGain();
    const reverbSend = ctx.createGain();

    tickOsc.type = 'triangle';
    tickOsc.frequency.setValueAtTime(640, t);
    tickOsc.frequency.exponentialRampToValueAtTime(340, t + 0.026);

    tickFilter.type = 'bandpass';
    tickFilter.frequency.setValueAtTime(820, t);
    tickFilter.Q.setValueAtTime(1.4, t);

    tickGain.gain.setValueAtTime(0.0001, t);
    tickGain.gain.exponentialRampToValueAtTime(0.085, t + 0.003);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);

    reverbSend.gain.setValueAtTime(0.32, t);

    tickOsc.connect(tickFilter);
    tickFilter.connect(tickGain);
    tickGain.connect(dry);
    tickGain.connect(reverbSend);
    reverbSend.connect(reverb);

    tickOsc.start(t);
    tickOsc.stop(t + 0.038);

    // 2. Soft parchment/metallic brush transient
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    const noiseFilter = ctx.createBiquadFilter();
    const noiseGain = ctx.createGain();

    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1650, t);
    noiseFilter.Q.setValueAtTime(1.9, t);

    noiseGain.gain.setValueAtTime(0.0001, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.042, t + 0.002);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);

    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(dry);
    noiseGain.connect(reverbSend);

    noiseSrc.start(t);
    noiseSrc.stop(t + 0.028);
  }

  // Dark Souls menu confirm/select: heavy stone-iron impact + hollow cathedral chime echoing in hall
  public playClick(): void {
    this.unlock();
    const bus = this.getBus(true);
    if (!bus) return;

    const { ctx, dry, reverb, noiseBuffer } = bus;
    const t = ctx.currentTime + 0.004;

    // Layer 1: Heavy stone & iron seal thud
    const stoneOsc = ctx.createOscillator();
    const stoneGain = ctx.createGain();
    const stoneVerbSend = ctx.createGain();

    stoneOsc.type = 'sine';
    stoneOsc.frequency.setValueAtTime(215, t);
    stoneOsc.frequency.exponentialRampToValueAtTime(76, t + 0.095);

    stoneGain.gain.setValueAtTime(0.0001, t);
    stoneGain.gain.exponentialRampToValueAtTime(0.24, t + 0.005);
    stoneGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.125);

    stoneVerbSend.gain.setValueAtTime(0.55, t);

    stoneOsc.connect(stoneGain);
    stoneGain.connect(dry);
    stoneGain.connect(stoneVerbSend);
    stoneVerbSend.connect(reverb);

    stoneOsc.start(t);
    stoneOsc.stop(t + 0.135);

    // Layer 2: Crisp metallic blade/seal latch transient
    const latchSrc = ctx.createBufferSource();
    latchSrc.buffer = noiseBuffer;
    const latchFilter = ctx.createBiquadFilter();
    const latchGain = ctx.createGain();

    latchFilter.type = 'bandpass';
    latchFilter.frequency.setValueAtTime(1150, t);
    latchFilter.Q.setValueAtTime(1.5, t);

    latchGain.gain.setValueAtTime(0.0001, t);
    latchGain.gain.exponentialRampToValueAtTime(0.11, t + 0.003);
    latchGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);

    latchSrc.connect(latchFilter);
    latchFilter.connect(latchGain);
    latchGain.connect(dry);
    latchGain.connect(stoneVerbSend);

    latchSrc.start(t);
    latchSrc.stop(t + 0.055);

    // Layer 3: Iconic Dark Cathedral Inharmonic Iron Bell Chime ringing into reverb
    const bellFilter = ctx.createBiquadFilter();
    bellFilter.type = 'lowpass';
    bellFilter.frequency.setValueAtTime(2400, t);

    const bellVerbSend = ctx.createGain();
    bellVerbSend.gain.setValueAtTime(1.0, t);

    bellFilter.connect(dry);
    bellFilter.connect(bellVerbSend);
    bellVerbSend.connect(reverb);

    const partials = [
      { freq: 528, gain: 0.11, dur: 0.36, type: 'triangle' as OscillatorType },
      { freq: 798, gain: 0.075, dur: 0.3, type: 'sine' as OscillatorType },
      { freq: 1165, gain: 0.048, dur: 0.24, type: 'sine' as OscillatorType },
      { freq: 1640, gain: 0.028, dur: 0.18, type: 'sine' as OscillatorType },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(p.freq, t);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.985, t + p.dur);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(p.gain, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + p.dur);

      osc.connect(g);
      g.connect(bellFilter);
      osc.start(t);
      osc.stop(t + p.dur + 0.02);
    });
  }

  // Dark Souls item / bonfire inspect resonance
  public playInspect(): void {
    this.unlock();
    const bus = this.getBus(true);
    if (!bus) return;

    const { ctx, dry, reverb } = bus;
    const t = ctx.currentTime + 0.004;
    const notes = [494, 740, 1110];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const verbSend = ctx.createGain();
      const start = t + idx * 0.032;

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.095 : 0.055, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);

      verbSend.gain.setValueAtTime(0.95, start);

      osc.connect(gain);
      gain.connect(dry);
      gain.connect(verbSend);
      verbSend.connect(reverb);

      osc.start(start);
      osc.stop(start + 0.36);
    });
  }

  // Atmospheric fog-gate / heavy stone door slide for up/down section transitions
  public playTransition(direction: 1 | -1): void {
    const bus = this.getBus(true);
    if (!bus) return;

    const { ctx, dry, reverb, noiseBuffer } = bus;
    const t = ctx.currentTime + 0.004;

    // Breath of mist / fog gate drift
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuffer;
    const windFilter = ctx.createBiquadFilter();
    const windGain = ctx.createGain();
    const windVerb = ctx.createGain();

    windFilter.type = 'bandpass';
    windFilter.frequency.setValueAtTime(direction > 0 ? 320 : 780, t);
    windFilter.frequency.exponentialRampToValueAtTime(direction > 0 ? 820 : 280, t + 0.24);
    windFilter.Q.setValueAtTime(1.6, t);

    windGain.gain.setValueAtTime(0.0001, t);
    windGain.gain.exponentialRampToValueAtTime(0.11, t + 0.045);
    windGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);

    windVerb.gain.setValueAtTime(0.8, t);

    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(dry);
    windGain.connect(windVerb);
    windVerb.connect(reverb);

    windSrc.start(t);
    windSrc.stop(t + 0.3);

    // Subtle deep stone shift undertone
    const stoneOsc = ctx.createOscillator();
    const stoneGain = ctx.createGain();
    stoneOsc.type = 'sine';
    stoneOsc.frequency.setValueAtTime(direction > 0 ? 155 : 220, t);
    stoneOsc.frequency.exponentialRampToValueAtTime(direction > 0 ? 225 : 140, t + 0.22);

    stoneGain.gain.setValueAtTime(0.0001, t);
    stoneGain.gain.exponentialRampToValueAtTime(0.075, t + 0.03);
    stoneGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);

    stoneOsc.connect(stoneGain);
    stoneGain.connect(dry);
    stoneGain.connect(windVerb);

    stoneOsc.start(t);
    stoneOsc.stop(t + 0.25);
  }

  // Distinct Hades (Dark Abyssal Toll) vs Apollo (Sunlit Bronze Cathedral Bell)
  public playThemeSwitch(mode: 'dark' | 'light'): void {
    this.unlock();
    const bus = this.getBus(true);
    if (!bus) return;

    const { ctx, dry, reverb } = bus;
    const t = ctx.currentTime + 0.004;
    const notes = mode === 'dark' ? [440, 330, 220] : [523, 784, 1046];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const verbSend = ctx.createGain();
      const start = t + idx * 0.045;

      osc.type = mode === 'dark' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.09, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);

      verbSend.gain.setValueAtTime(0.95, start);

      osc.connect(gain);
      gain.connect(dry);
      gain.connect(verbSend);
      verbSend.connect(reverb);

      osc.start(start);
      osc.stop(start + 0.36);
    });
  }
}

export const cyberAudio = new CyberAudioEngine();
