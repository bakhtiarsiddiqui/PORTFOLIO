export class CourtAudio {
  private context?: AudioContext;

  async enable() {
    this.context ??= new AudioContext();
    await this.context.resume();
  }

  impact() {
    const context = this.context;
    if (!context || context.state !== 'running') return;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(115, now);
    oscillator.frequency.exponentialRampToValueAtTime(42, now + .28);
    gain.gain.setValueAtTime(.09, now);
    gain.gain.exponentialRampToValueAtTime(.001, now + .3);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + .31);
  }

  disable() {
    const context = this.context;
    this.context = undefined;
    if (context) void context.close();
  }
}
