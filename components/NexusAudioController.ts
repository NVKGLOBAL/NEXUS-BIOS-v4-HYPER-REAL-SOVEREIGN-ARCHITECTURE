
import * as Tone from 'tone';

export class NexusAudioController {
  private isInitialized: boolean = false;
  private isMuted: boolean = true;

  // Generators
  private ambientPad: Tone.PolySynth | null = null;
  private glassSynth: Tone.FMSynth | null = null;
  private pulseBass: Tone.MonoSynth | null = null;

  // SFX
  private clickSynth: Tone.MembraneSynth | null = null;
  private tickSynth: Tone.MetalSynth | null = null;
  private chimeSynth: Tone.PolySynth | null = null;

  // Master Bus (The "Glue")
  private masterVolume: Tone.Volume | null = null;
  private masterCompressor: Tone.Compressor | null = null;
  private masterLimiter: Tone.Limiter | null = null;
  private masterReverb: Tone.Reverb | null = null;
  private masterFilter: Tone.Filter | null = null;
  private lowCut: Tone.Filter | null = null;

  // Loops
  private padLoop: Tone.Loop | null = null;
  private rhythmicPulse: Tone.Loop | null = null;
  private shimmerLoop: Tone.Loop | null = null;

  async init(): Promise<void> {
    if (this.isInitialized) return;
    await Tone.start();

    console.log("🔊 AUDIO: Initializing Immersive Audio Engine...");

    // === MASTER CHAIN (Prevents "Crunching") ===
    this.masterLimiter = new Tone.Limiter(-3).toDestination();
    
    this.masterVolume = new Tone.Volume(-6).connect(this.masterLimiter);

    this.masterCompressor = new Tone.Compressor({
      threshold: -30,
      ratio: 4,
      attack: 0.05,
      release: 0.1
    }).connect(this.masterVolume);

    this.masterReverb = new Tone.Reverb({
      decay: 10,
      wet: 0.4,
      preDelay: 0.2
    }).connect(this.masterCompressor);

    // Filter out harsh highs and muddy subs
    this.masterFilter = new Tone.Filter(1800, "lowpass").connect(this.masterReverb);
    this.lowCut = new Tone.Filter(60, "highpass").connect(this.masterFilter);

    // === SYNTH ENGINES ===
    
    // 1. Lush Ambient Pad
    this.ambientPad = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "fatsine", count: 3, spread: 30 },
      envelope: { attack: 4, decay: 4, sustain: 0.8, release: 5 },
      volume: -42 // Very low to prevent clipping
    }).connect(this.lowCut);

    // 2. Glassy Arpeggiator (FM)
    this.glassSynth = new Tone.FMSynth({
      harmonicity: 3.01,
      modulationIndex: 14,
      oscillator: { type: "sine" },
      envelope: { attack: 0.2, decay: 0.3, sustain: 0.1, release: 1.2 },
      volume: -45
    }).connect(this.masterReverb);

    // 3. Deep Cinematic Pulse
    this.pulseBass = new Tone.MonoSynth({
      oscillator: { type: "fatsawtooth", count: 3, spread: 20 },
      envelope: { attack: 0.1, decay: 0.4, sustain: 0.1, release: 0.5 },
      filterEnvelope: { attack: 0.1, decay: 0.2, sustain: 0.1, baseFrequency: 50, octaves: 2 },
      volume: -38
    }).connect(this.lowCut);

    // === UI SFX ===
    this.clickSynth = new Tone.MembraneSynth({
      pitchDecay: 0.008,
      octaves: 2,
      envelope: { attack: 0.001, decay: 0.1, release: 0.1 },
      volume: -20
    }).connect(this.masterCompressor);

    this.tickSynth = new Tone.MetalSynth({
      envelope: { attack: 0.001, decay: 0.01, release: 0.01 },
      harmonicity: 5.1,
      resonance: 8000,
      volume: -40
    }).connect(this.masterReverb);
    this.tickSynth.frequency.value = 250;

    this.chimeSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "triangle" },
      envelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 3 },
      volume: -30
    }).connect(this.masterReverb);

    // === GENERATIVE LOGIC ===
    const scale = ["A2", "C3", "E3", "G3", "B3", "D4", "F#4"];
    
    // Ambient Pad Loop
    this.padLoop = new Tone.Loop((time) => {
        const chords = [
            ["A2", "E3", "G3", "C4"],
            ["F2", "C3", "E3", "A3"],
            ["D2", "A2", "C3", "F3"],
            ["G2", "D3", "F#3", "B3"]
        ];
        const chord = chords[Math.floor(Math.random() * chords.length)];
        this.ambientPad?.triggerAttackRelease(chord, "4n", time);
    }, "2n").start(0);

    // Cinematic Pulse Heartbeat
    this.rhythmicPulse = new Tone.Loop((time) => {
        this.pulseBass?.triggerAttackRelease("A1", "16n", time);
    }, "4n").start(0);

    // Shimmering Highs
    this.shimmerLoop = new Tone.Loop((time) => {
        if (Math.random() > 0.6) {
            const note = scale[Math.floor(Math.random() * scale.length)];
            this.glassSynth?.triggerAttackRelease(note, "16n", time, 0.1);
        }
    }, "8n").start(0);

    Tone.Transport.bpm.value = 52; // Slow, cinematic tempo
    Tone.Transport.start();

    this.isInitialized = true;
    this.isMuted = false;
    console.log("🔊 AUDIO: Nexus Cinematic Engine Online");
  }

  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    Tone.Destination.mute = this.isMuted;
    if (this.isMuted) Tone.Transport.pause();
    else if (this.isInitialized) Tone.Transport.start();
    return this.isMuted;
  }

  triggerEvent(name: string): void {
    if (!this.isInitialized || this.isMuted) return;

    try {
      switch (name) {
        case 'UI_HOVER':
          this.tickSynth?.triggerAttackRelease("C6", "64n", undefined, 0.2);
          break;
        case 'UI_CLICK':
          this.clickSynth?.triggerAttackRelease("C1", "32n", undefined, 0.4);
          break;
        case 'UI_CONFIRM':
          this.chimeSynth?.triggerAttackRelease(["E5", "A5", "B5"], "4n", undefined, 0.3);
          break;
        case 'UI_TAB':
          this.tickSynth?.triggerAttackRelease("E6", "32n", undefined, 0.3);
          break;
        case 'UI_ERROR':
          const noise = new Tone.NoiseSynth({ volume: -30 }).connect(this.masterFilter!);
          noise.triggerAttackRelease("16n");
          setTimeout(() => noise.dispose(), 1000);
          break;
        case 'PHASE_SHIFT':
          this.chimeSynth?.triggerAttackRelease(["A3", "E4", "A4", "C5", "E5"], "1n", undefined, 0.6);
          this.masterFilter?.frequency.rampTo(4000, 2);
          setTimeout(() => this.masterFilter?.frequency.rampTo(1800, 4), 3000);
          break;
        case 'CONSTRUCTION_COMPLETE':
          this.chimeSynth?.triggerAttackRelease(["C5", "G5", "C6"], "8n", undefined, 0.4);
          break;
      }
    } catch (e) {
      console.warn("Audio trigger failure:", e);
    }
  }

  setProfile(profile: "LOW" | "MEDIUM" | "EPIC"): void {
      if (!this.isInitialized) return;
      const vol = profile === "EPIC" ? -2 : profile === "LOW" ? -12 : -6;
      this.masterVolume?.volume.rampTo(vol, 2);
  }
}
