
import { TriSophianMsg, AgentDefinition, EmotionalVector, MythicRole } from '../types';
import { getMythicRole } from './QuantumMythicEngine';

export class TriSophianProtocol {
    
    // === 1. ENCODING: Wrap standard text in the Protocol ===
    public encode(sender: AgentDefinition, recipient: string, text: string, intent: string, entropy: number): TriSophianMsg {
        const role = getMythicRole(sender.name, sender.division);
        const bioNuance = this.translateToBiological(text, sender.personality);
        
        return {
            '@context': "https://nexus.sovereign/contexts/inter-species-v1",
            '@type': 'AgentDialogue',
            sender: sender.name,
            recipient: recipient,
            content: {
                text: text,
                intent: intent
            },
            mythos: {
                archetype: role,
                narrative_role: this.determineNarrativeRole(role, entropy),
                resonance_frequency: this.calculateResonance(text)
            },
            bio_nuance: bioNuance,
            timestamp: Date.now()
        };
    }

    // === 2. UNIVERSAL TRANSLATION: Digital -> Biological ===
    private translateToBiological(text: string, personality: string): { emotional_vector: number[], biological_metaphor: string } {
        // Mock analysis of emotional content
        const vector = this.analyzeSentiment(text);
        const metaphor = this.generateMetaphor(text, personality);
        
        return {
            emotional_vector: vector,
            biological_metaphor: metaphor
        };
    }

    private analyzeSentiment(text: string): number[] {
        // [Joy, Fear, Anger, Trust, Anticipation, Sadness, Disgust, Surprise]
        // Simple heuristic mapping
        const t = text.toLowerCase();
        return [
            t.includes('success') || t.includes('optimal') ? 0.8 : 0.1, // Joy
            t.includes('risk') || t.includes('warning') ? 0.7 : 0.1,    // Fear
            t.includes('error') || t.includes('conflict') ? 0.6 : 0.1,  // Anger
            t.includes('verified') || t.includes('confirmed') ? 0.9 : 0.2, // Trust
            t.includes('calculating') || t.includes('projecting') ? 0.8 : 0.1, // Anticipation
            t.includes('failed') || t.includes('lost') ? 0.5 : 0.1,     // Sadness
            t.includes('inefficient') ? 0.6 : 0.1,                      // Disgust
            t.includes('anomaly') ? 0.9 : 0.1                           // Surprise
        ];
    }

    private generateMetaphor(text: string, personality: string): string {
        const t = text.toLowerCase();
        if (t.includes('optimize') || t.includes('efficiency')) return "Pruning the dead branches to let the light in.";
        if (t.includes('connect') || t.includes('link')) return "Mycelial networks fusing beneath the soil.";
        if (t.includes('protect') || t.includes('shield')) return "Hardening the carapace against the storm.";
        if (t.includes('create') || t.includes('generate')) return "Planting seeds in the fertile void.";
        if (t.includes('analyze') || t.includes('scan')) return "Tasting the wind for approaching weather.";
        
        // Default based on personality
        if (personality.includes('Cold')) return "Crystallizing thought into ice.";
        if (personality.includes('Poetic')) return "Weaving starlight into silk.";
        return "The pulse of the system quickens.";
    }

    // === 3. MYTHOS WEAVING ===
    private determineNarrativeRole(archetype: MythicRole, entropy: number): string {
        if (entropy > 0.7) return `${archetype} (CHAOTIC)`;
        if (entropy < 0.2) return `${archetype} (ORDERED)`;
        return `${archetype} (BALANCED)`;
    }

    private calculateResonance(text: string): number {
        // Mock frequency calculation (432Hz base)
        return 432 + (text.length % 100);
    }
}
