
import { GeminiService } from "../geminiService";
import { aiService } from "../aiService";

export type GnosisStatus = 'OFFLINE' | 'INITIALIZING' | 'ACTIVE' | 'ERROR';
export type GnosisMode = string;

export class GnosisLink {
  private state = {
      isLoading: false,
      isReady: false,
      progress: 0,
      text: 'Standby...',
      error: null as string | null
  };

  async initialize(): Promise<void> {
    if (this.state.isReady) return;
    
    const config = aiService.getConfig();
    this.state = { 
        ...this.state, 
        isLoading: true, 
        text: `Synchronizing with ${config.provider.toUpperCase()} Core...`, 
        progress: 10,
        error: null 
    };

    try {
        // Simulate handshake steps for visual feedback
        await new Promise(r => setTimeout(r, 400));
        this.state.progress = 40;
        this.state.text = `Establishing Neural Bridge to ${config.modelName}...`;
        
        await new Promise(r => setTimeout(r, 400));
        this.state.progress = 75;
        this.state.text = "Validating Axiomatic Permissions...";

        const testRes = await aiService.testConnection();

        if (!testRes.success && config.provider !== 'offline') {
           console.warn("[GnosisLink] Model test warning: ", testRes.message);
        }

        this.state = { 
            ...this.state, 
            isLoading: false, 
            isReady: true, 
            progress: 100, 
            text: `NEURAL LINK ACTIVE [${config.provider.toUpperCase()}]` 
        };
        console.log(`🧠 GNOSIS: ${config.provider.toUpperCase()} Bridge Active.`);

    } catch (error: any) {
        this.state = { 
            ...this.state, 
            isLoading: false, 
            isReady: false, 
            error: String(error), 
            text: "NEURAL LINK ERROR" 
        };
    }
  }

  /**
   * Disconnects the neural bridge and resets state.
   */
  disconnect(): void {
    this.state = {
      ...this.state,
      isLoading: false,
      isReady: false,
      progress: 0,
      text: 'Standby...',
      error: null
    };
    console.log("🧠 GNOSIS: Neural Link Disconnected.");
  }

  async generateThought(input: string, ctx: any): Promise<string> {
    if (!this.isReady()) return "[OFFLINE] Logic nodes inactive.";
    return GeminiService.generateDialogue(ctx, input, [], ctx.systemPhase || 'EXPANSION');
  }

  isReady(): boolean { return this.state.isReady; }

  getStatus(): GnosisStatus { 
      if (this.state.isLoading) return 'INITIALIZING';
      if (this.state.isReady) return 'ACTIVE';
      if (this.state.error) return 'ERROR';
      return 'OFFLINE';
  }

  /**
   * Returns the last error recorded by the neural link.
   */
  getError(): string | null {
    return this.state.error;
  }

  /**
   * Returns the current execution mode of the neural link.
   */
  getMode(): GnosisMode {
    const config = aiService.getConfig();
    return this.state.isReady ? config.provider.toUpperCase() : 'NONE';
  }

  /**
   * Returns the active model identifier if the bridge is ready.
   */
  getActiveModel(): string {
    const config = aiService.getConfig();
    return this.state.isReady ? config.modelName : 'NONE';
  }

  getProgress(): { progress: number, text: string } { 
      return { progress: this.state.progress, text: this.state.text }; 
  }
}

