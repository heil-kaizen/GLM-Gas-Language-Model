class AudioService {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isMuted: boolean = false;

  private init() {
    if (!this.context) {
      this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.context.createGain();
      this.masterGain.connect(this.context.destination);
      this.masterGain.gain.value = 0.15; // Global volume
    }
    if (this.context.state === 'suspended') {
      this.context.resume();
    }
  }

  // Generic oscillator builder
  private playTone(freq: number, type: OscillatorType, duration: number, startTime: number = 0, vol: number = 1) {
    if (this.isMuted || !this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.context.currentTime + startTime);
    
    gain.gain.setValueAtTime(vol, this.context.currentTime + startTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(this.context.currentTime + startTime);
    osc.stop(this.context.currentTime + startTime + duration);
  }

  // Standard Button Click - crisp, short, high-tech
  public playClick() {
    this.init();
    // High frequency blip
    this.playTone(800, 'sine', 0.05);
  }

  // Mode Switch - Mechanical click
  public playSwitch() {
    this.init();
    this.playTone(400, 'square', 0.03, 0, 0.5);
    this.playTone(600, 'square', 0.03, 0.04, 0.3);
  }

  // Success / Copy / Download - Harmonious chime
  public playSuccess() {
    this.init();
    const now = 0;
    this.playTone(880, 'sine', 0.1, now); // A5
    this.playTone(1108.73, 'sine', 0.2, now + 0.05); // C#6
  }

  // Start Generation - Low power-up hum
  public playDeploy() {
    this.init();
    if (!this.context || !this.masterGain) return;

    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(100, this.context.currentTime);
    osc.frequency.linearRampToValueAtTime(300, this.context.currentTime + 0.3);
    
    gain.gain.setValueAtTime(0, this.context.currentTime);
    gain.gain.linearRampToValueAtTime(0.5, this.context.currentTime + 0.1);
    gain.gain.linearRampToValueAtTime(0, this.context.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start();
    osc.stop(this.context.currentTime + 0.3);
  }

  // Clear / Reset - Descending wash
  public playClear() {
    this.init();
    if (!this.context || !this.masterGain) return;
    
    // White noise buffer for "air" sound would be better, but simple sine slide works for lightweight
    this.playTone(400, 'sine', 0.15);
    setTimeout(() => this.playTone(200, 'sine', 0.15), 50);
  }
}

export const audio = new AudioService();