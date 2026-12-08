// Web Audio API contemplative instrumental synthesizer (Nihavend / Hicaz inspired Ney, Piano & Warm Strings)
// Produces a calm, atmospheric poetic background soundtrack without external audio dependencies.

export class PoeticAmbientPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackGain: GainNode | null = null;
  private isPlaying = false;
  private stepTimer: number | null = null;
  private stepIndex = 0;
  private volume = 0.45;
  private onStateChange?: (playing: boolean, blocked: boolean) => void;

  // D minor / Nihavend-Hicaz contemplative frequencies (Hz)
  // D4=293.66, Eb4=311.13, E4=329.63, F4=349.23, F#4=369.99, G4=392.00, A4=440.00, Bb4=466.16, C5=523.25, D5=587.33
  private readonly melodyPattern: Array<{ freq: number | null; dur: number }> = [
    { freq: 440.0, dur: 2.2 }, // A4
    { freq: 466.16, dur: 1.6 }, // Bb4
    { freq: 440.0, dur: 2.4 }, // A4
    { freq: 392.0, dur: 1.8 }, // G4
    { freq: 369.99, dur: 2.6 }, // F#4 (Hicaz colour)
    { freq: 349.23, dur: 1.6 }, // F4
    { freq: 329.63, dur: 2.0 }, // E4
    { freq: 293.66, dur: 3.4 }, // D4
    { freq: null, dur: 1.4 },
    { freq: 587.33, dur: 2.2 }, // D5
    { freq: 523.25, dur: 1.8 }, // C5
    { freq: 466.16, dur: 2.2 }, // Bb4
    { freq: 440.0, dur: 2.8 }, // A4
    { freq: 392.0, dur: 1.8 }, // G4
    { freq: 369.99, dur: 2.4 }, // F#4
    { freq: 440.0, dur: 3.2 }, // A4
    { freq: null, dur: 1.6 },
  ];

  private readonly bassRoots = [146.83, 146.83, 116.54, 130.81, 146.83]; // D3, D3, Bb2, C3, D3

  constructor(onStateChange?: (playing: boolean, blocked: boolean) => void) {
    this.onStateChange = onStateChange;
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      // Warm echo / hall ambience
      this.delayNode = this.ctx.createDelay(2.0);
      this.delayNode.delayTime.value = 0.42;

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.34;

      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 1800;

      this.delayNode.connect(wetFilter);
      wetFilter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      wetFilter.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public async start(): Promise<boolean> {
    if (this.isPlaying) return true;

    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        this.onStateChange?.(false, true);
        return false;
      }
    }

    if (ctx.state !== 'running') {
      this.onStateChange?.(false, true);
      return false;
    }

    this.isPlaying = true;
    this.onStateChange?.(true, false);
    this.scheduleNext();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
      window.setTimeout(() => {
        if (!this.isPlaying && this.masterGain && this.ctx) {
          this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
        }
      }, 600);
    }
    this.onStateChange?.(false, false);
  }

  public setVolume(nextVolume: number): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.masterGain && this.ctx && this.isPlaying) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }

  private scheduleNext(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain || !this.delayNode) {
      return;
    }

    if (this.masterGain.gain.value < 0.01 && this.volume > 0) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.2);
    }

    const note = this.melodyPattern[this.stepIndex % this.melodyPattern.length];
    const now = this.ctx.currentTime;

    // Every 4 steps, play a warm low string pad chord root
    if (this.stepIndex % 4 === 0) {
      const rootIdx = Math.floor(this.stepIndex / 4) % this.bassRoots.length;
      const rootFreq = this.bassRoots[rootIdx];
      this.playWarmPad(rootFreq, now, 7.5);
      this.playWarmPad(rootFreq * 1.5, now + 0.15, 7.2); // fifth
    }

    if (note.freq !== null) {
      // Soft ney-like flute lead
      this.playNeyVoice(note.freq, now, note.dur);
      // Soft harp/piano arpeggio touch
      this.playPianoTouch(note.freq * 0.5, now + 0.05, Math.min(2.6, note.dur));
    }

    this.stepIndex += 1;
    this.stepTimer = window.setTimeout(() => {
      this.scheduleNext();
    }, note.dur * 1000);
  }

  private playNeyVoice(freq: number, startTime: number, duration: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;

    const osc = this.ctx.createOscillator();
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 0.985, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.18);

    vibrato.type = 'sine';
    vibrato.frequency.value = 4.6;
    vibratoGain.gain.value = freq * 0.006;

    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);

    filter.type = 'lowpass';
    filter.frequency.value = 1350;
    filter.Q.value = 1.2;

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.14, startTime + 0.45);
    env.gain.exponentialRampToValueAtTime(0.08, startTime + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(startTime);
    vibrato.start(startTime);
    osc.stop(startTime + duration + 0.05);
    vibrato.stop(startTime + duration + 0.05);
  }

  private playPianoTouch(freq: number, startTime: number, duration: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.11, startTime + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  private playWarmPad(freq: number, startTime: number, duration: number): void {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq * 0.997, startTime);
    osc2.frequency.setValueAtTime(freq * 1.003, startTime);

    filter.type = 'lowpass';
    filter.frequency.value = 420;

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.055, startTime + 2.0);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.delayNode);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.1);
    osc2.stop(startTime + duration + 0.1);
  }
}
