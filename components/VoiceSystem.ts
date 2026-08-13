
export class VoiceSystem {
    private recognition: any | null = null;
    private synthesis: SpeechSynthesis | null = null;
    private isListening: boolean = false;
    private voice: SpeechSynthesisVoice | null = null;
    private onResultCallback: ((text: string) => void) | null = null;
    private onStateChangeCallback: ((isListening: boolean) => void) | null = null;

    constructor() {
        if (typeof window !== 'undefined') {
            // Initialize Synthesis
            this.synthesis = window.speechSynthesis;
            
            // Initialize Recognition
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (SpeechRecognition) {
                this.recognition = new SpeechRecognition();
                this.recognition.continuous = false;
                this.recognition.interimResults = false;
                this.recognition.lang = 'en-US';

                this.recognition.onresult = (event: any) => {
                    const text = event.results[0][0].transcript;
                    console.log("🎤 VOICE INPUT:", text);
                    if (this.onResultCallback) this.onResultCallback(text);
                };

                this.recognition.onend = () => {
                    this.isListening = false;
                    if (this.onStateChangeCallback) this.onStateChangeCallback(false);
                };

                this.recognition.onerror = (event: any) => {
                    console.error("Voice Error:", event.error);
                    this.isListening = false;
                    if (this.onStateChangeCallback) this.onStateChangeCallback(false);
                };
            }
        }
    }

    public startListening(onResult: (text: string) => void) {
        if (!this.recognition) {
            console.warn("Speech Recognition not supported.");
            return;
        }
        if (this.isListening) return;

        this.onResultCallback = onResult;
        this.isListening = true;
        if (this.onStateChangeCallback) this.onStateChangeCallback(true);
        
        try {
            this.recognition.start();
        } catch (e) {
            console.error("Failed to start recognition:", e);
            this.isListening = false;
        }
    }

    public stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
            this.isListening = false;
            if (this.onStateChangeCallback) this.onStateChangeCallback(false);
        }
    }

    public subscribeToState(cb: (isListening: boolean) => void) {
        this.onStateChangeCallback = cb;
    }

    public speak(text: string) {
        if (!this.synthesis) return;
        
        // Clean text of markdown/system tokens
        const cleanText = text.replace(/[*#_`\[\]]/g, '').replace(/https?:\/\/\S+/g, '');
        
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 1.0;
        utterance.pitch = 0.9; // Slightly lower for ARIA/Nexus feel
        
        // Try to find a "tech" sounding voice
        if (!this.voice) {
            const voices = this.synthesis.getVoices();
            this.voice = voices.find(v => v.name.includes('Google US English')) || 
                         voices.find(v => v.name.includes('Samantha')) || 
                         voices[0];
        }
        if (this.voice) utterance.voice = this.voice;

        this.synthesis.speak(utterance);
    }

    public cancelSpeech() {
        if (this.synthesis) this.synthesis.cancel();
    }
}
