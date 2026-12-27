// Short, non-musical synthesized effects. No network loads or autoplay.
export class CourtAudio {
  private context?: AudioContext;
  private lastLift = -1;

  async enable() {
    this.context ??= new AudioContext();
    await this.context.resume();
    this.lift();
  }

  private rustle(duration: number, frequency: number, volume: number) {
    const context = this.context;
    if (!context || context.state !== 'running') return;
    const now = context.currentTime;
    const buffer = context.createBuffer(
      1,
      Math.ceil(duration * context.sampleRate),
      context.sampleRate,
    );
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const source = context.createBufferSource();
    source.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(frequency, now);
    filter.frequency.exponentialRampToValueAtTime(
      frequency * 0.32,
      now + duration,
    );
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    source.connect(filter).connect(gain).connect(context.destination);
    source.start(now);
  }
  lift() {
    if (!this.context || this.context.currentTime - this.lastLift < 0.65)
      return;
    this.lastLift = this.context.currentTime;
    this.rustle(0.28, 2100, 0.066);
  }
  impact(model: string, reduced: boolean) {
    const context = this.context;
    if (!context || context.state !== 'running') return;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(115, now);
    oscillator.frequency.exponentialRampToValueAtTime(42, now + 0.28);
    gain.gain.setValueAtTime(reduced ? 0.035 : 0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.31);
    const cutoff = (
      {
        consul: 1700,
        warden: 6900,
        strategist: 3500,
        duchess: 800,
        herald: 2750,
      } as Record<string, number>
    )[model];
    if (!reduced) this.rustle(0.61, cutoff ?? 2000, 0.14);
  }

  disable() {
    const context = this.context;
    this.lastLift = -1;
    this.context = undefined;
    if (context) void context.close();
  }
}
