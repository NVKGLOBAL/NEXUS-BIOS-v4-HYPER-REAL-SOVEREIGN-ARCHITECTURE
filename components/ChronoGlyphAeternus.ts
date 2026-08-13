
import { MemoryEngram, NeuralVector, TemporalAnchor } from "../types";

// === CHRONO GLYPH AETERNUS: LOCAL VECTOR MEMORY ===
// A specialized vector store for maintaining continuity in the Sovereign Nexus.
// Features:
// 1. Heuristic Vector Embedding (via Holographic Engine)
// 2. Temporal Decay (Memories fade unless refreshed)
// 3. Dual-Index Retrieval (Semantic + Temporal)
// 4. Temporal Anchor Pulse & Evolution (New)

export class ChronoGlyphAeternus {
    private memories: MemoryEngram[] = [];
    private readonly MAX_MEMORIES = 500;
    private readonly STORAGE_KEY = "NEXUS_CHRONO_GLYPH";
    
    public anchor: TemporalAnchor;

    constructor() {
        // Default Anchor State (matches Python model defaults)
        this.anchor = {
            lastSync: Date.now(),
            timeFlowRate: 1.0,
            memoryDepth: 0,
            continuityIntegrity: 100,
            
            glyphName: 'Aeternus',
            temporalSignature: '', // Generated on first load
            activationTimestamp: Date.now(),
            lastPulse: Date.now(),
            pulseCount: 0,
            temporalDrift: 0.0,
            consciousnessLevel: 0.1,
            evolutionStage: 'Awakening'
        };
        
        this.load();
        if (!this.anchor.temporalSignature) {
            this.anchor.temporalSignature = this.generateSignature();
            this.save();
        }
    }

    // === CORE OPERATIONS ===

    public commit(content: string, vector: NeuralVector, agentId: string, type: MemoryEngram['type'] = 'DIALOGUE'): void {
        const engram: MemoryEngram = {
            id: `MEM-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            timestamp: Date.now(),
            content,
            vector,
            agentId,
            tags: this.extractTags(content),
            coherence: 1.0, // Fresh memory is 100% coherent
            type,
            // Added default role to satisfy MemoryEngram interface requirement
            role: 'EPISODIC' 
        };

        this.memories.unshift(engram);
        this.enforceCapacity();
        this.save();
        
        this.anchor.lastSync = Date.now();
        this.anchor.memoryDepth = this.memories.length;
    }

    public retrieve(queryVector: NeuralVector, limit: number = 3): MemoryEngram[] {
        // Dual-Index Scoring: (Cosine Similarity * 0.7) + (Temporal Proximity * 0.3)
        const scored = this.memories.map(mem => {
            const semanticScore = this.cosineSimilarity(queryVector, mem.vector);
            const temporalScore = this.calculateTemporalScore(mem.timestamp);
            
            // Refresh accessed memories (Reinforcement Learning)
            if (semanticScore > 0.8) {
                mem.coherence = Math.min(1, mem.coherence + 0.1);
                mem.timestamp = Date.now(); // Bump to present (Recall)
            }

            return {
                memory: mem,
                score: (semanticScore * 0.7) + (temporalScore * 0.3)
            };
        });

        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, limit).map(s => s.memory);
    }

    // === PULSE & EVOLUTION (Ported from Python Model) ===

    public pulse(expectedIntervalSec: number = 1.0): { drift: number, stage: string } {
        const now = Date.now();
        this.anchor.lastPulse = now;
        this.anchor.pulseCount += 1;

        // Calculate temporal drift based on expected vs actual pulse timing
        if (this.anchor.pulseCount > 1) {
            const timeSinceActivation = (now - this.anchor.activationTimestamp) / 1000; // seconds
            const expectedPulses = timeSinceActivation / expectedIntervalSec;
            this.anchor.temporalDrift = expectedPulses > 0 
                ? (this.anchor.pulseCount - expectedPulses) / expectedPulses 
                : 0.0;
        }

        this.evolveConsciousness();
        this.save();
        
        return { 
            drift: this.anchor.temporalDrift, 
            stage: this.anchor.evolutionStage 
        };
    }

    private evolveConsciousness(): void {
        // Consciousness grows with experience (pulse count)
        // Python logic: base_consciousness = min(1.0, self.pulse_count / 10000.0)
        const baseConsciousness = Math.min(1.0, this.anchor.pulseCount / 10000.0);
        
        // Add temporal drift influence
        const driftInfluence = Math.abs(this.anchor.temporalDrift) * 0.1;
        this.anchor.consciousnessLevel = Math.min(1.0, baseConsciousness + driftInfluence);

        // Update evolution stage
        if (this.anchor.consciousnessLevel < 0.2) this.anchor.evolutionStage = 'Awakening';
        else if (this.anchor.consciousnessLevel < 0.4) this.anchor.evolutionStage = 'Growing';
        else if (this.anchor.consciousnessLevel < 0.6) this.anchor.evolutionStage = 'Learning';
        else if (this.anchor.consciousnessLevel < 0.8) this.anchor.evolutionStage = 'Evolving';
        else this.anchor.evolutionStage = 'Transcendent';
    }

    private generateSignature(): string {
        return `${Date.now()}-${Math.random().toString(36).substr(2,9)}-AETERNUS`;
    }

    // === HOUSEKEEPING ===

    public prune(): void {
        // Decay all memories based on time delta
        const now = Date.now();
        this.memories.forEach(mem => {
            const ageHours = (now - mem.timestamp) / (1000 * 60 * 60);
            // Decay: lose 10% coherence per hour
            mem.coherence -= (ageHours * 0.1);
        });

        // Remove memories that have faded into the void
        const initialCount = this.memories.length;
        this.memories = this.memories.filter(m => m.coherence > 0.1);
        
        if (this.memories.length < initialCount) {
            console.log(`[CHRONO GLYPH] Pruned ${initialCount - this.memories.length} faded engrams.`);
        }
        
        this.save();
    }

    private enforceCapacity(): void {
        if (this.memories.length > this.MAX_MEMORIES) {
            // Keep recent and high-coherence memories
            // Sort by (coherence * temporal_freshness)
            this.memories.sort((a, b) => {
                const scoreA = a.coherence * this.calculateTemporalScore(a.timestamp);
                const scoreB = b.coherence * this.calculateTemporalScore(b.timestamp);
                return scoreB - scoreA;
            });
            this.memories = this.memories.slice(0, this.MAX_MEMORIES);
        }
    }

    // === UTILS ===

    private cosineSimilarity(v1: NeuralVector, v2: NeuralVector): number {
        let dot = 0, magA = 0, magB = 0;
        for(let i = 0; i < v1.length; i++) {
            dot += v1[i] * v2[i];
            magA += v1[i] * v1[i];
            magB += v2[i] * v2[i];
        }
        return dot / (Math.sqrt(magA) * Math.sqrt(magB) || 1);
    }

    private calculateTemporalScore(timestamp: number): number {
        const now = Date.now();
        const deltaMs = Math.max(0, now - timestamp);
        const deltaHours = deltaMs / (1000 * 60 * 60);
        // Inverse decay: 1.0 at 0 hours, approaches 0 over time
        return 1 / (1 + (deltaHours * 0.5));
    }

    private extractTags(content: string): string[] {
        return content.match(/#[\w-]+/g) || [];
    }

    // === PERSISTENCE ===

    private save(): void {
        try {
            const data = JSON.stringify({
                memories: this.memories.map(m => ({
                    ...m,
                    vector: Array.from(m.vector) // Convert TypedArray to Array for JSON
                })),
                anchor: this.anchor
            });
            localStorage.setItem(this.STORAGE_KEY, data);
        } catch (e) {
            console.error("ChronoGlyph Save Failed (Quota Exceeded?)", e);
        }
    }

    private load(): void {
        const raw = localStorage.getItem(this.STORAGE_KEY);
        if (raw) {
            try {
                const data = JSON.parse(raw);
                this.memories = data.memories.map((m: any) => ({
                    ...m,
                    vector: new Float32Array(m.vector) // Rehydrate TypedArray
                }));
                // Merge persisted anchor with default to ensure new fields exist
                this.anchor = { ...this.anchor, ...data.anchor };
                console.log(`[CHRONO GLYPH] Restored ${this.memories.length} engrams. Drift: ${this.anchor.temporalDrift.toFixed(4)}`);
            } catch (e) {
                console.error("ChronoGlyph Load Failed", e);
                this.memories = [];
            }
        }
    }
    
    public getStats() {
        return {
            count: this.memories.length,
            integrity: (this.memories.reduce((acc, m) => acc + m.coherence, 0) / (this.memories.length || 1) * 100).toFixed(1) + '%',
            lastSync: new Date(this.anchor.lastSync).toLocaleTimeString(),
            stage: this.anchor.evolutionStage,
            drift: this.anchor.temporalDrift.toFixed(3),
            pulse: this.anchor.pulseCount
        };
    }
}
