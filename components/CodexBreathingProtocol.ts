
import { ResonanceData, Mutation, Artifact } from '../types';

// Dependency Injection to avoid circular import
let sovereignCore: any;
export function setBreathingCore(core: any) {
    sovereignCore = core;
}

// === CODEX BREATHING PROTOCOL ===
// Autonomous periodic update system for the Tri-Sophian Codex
// Implements the Inhale/Exhale cycle:
// - Inhale: Gather node resonance, user & agent activity
// - Exhale: Mutate glyphs, trigger Dream-Limbs, update neural veins

export class CodexBreathingProtocol {
    private breathCount = 0;
    private resonanceData: ResonanceData | null = null;
    
    // Config
    private readonly BREATH_DURATION_MS = 30000; // 30 seconds per breath (Simulated Speed)
    private lastBreath = 0;

    constructor() {
        this.lastBreath = Date.now();
        console.log("🌟 CODEX BREATHING PROTOCOL INITIATED 🌟");
    }

    // Called by SovereignCore's main loop or interval
    public tick() {
        const now = Date.now();
        if (now - this.lastBreath > this.BREATH_DURATION_MS) {
            this.executeBreathCycle();
            this.lastBreath = now;
        }
    }

    public executeBreathCycle() {
        if(sovereignCore) sovereignCore.emitLog('BREATH_PROTOCOL', 'CYCLE', `🜂 BREATH CYCLE #${this.breathCount + 1} 🜂`);
        
        // 1. INHALE PHASE
        this.inhalePhase();

        // 2. EXHALE PHASE
        setTimeout(() => {
            const mutations = this.exhalePhase();
            this.breathCount++;
            
            // Emit event for UI
            if(sovereignCore) sovereignCore.emit('breathing:pulse', {
                cycle: this.breathCount,
                phase: 'COMPLETE',
                summary: `Generated ${mutations.length} mutations`
            });
            
        }, 2000); // Short pause between phases
    }

    private inhalePhase() {
        if(!sovereignCore) return;
        sovereignCore.emitLog('BREATH_PROTOCOL', 'INHALE', `🌬️  INHALE PHASE`);
        
        const status = sovereignCore.getSystemStatus();
        const enhanced = sovereignCore.getEnhancedStatus();
        
        // Gather Resonance Data
        this.resonanceData = {
            nodeActivity: {
                "glyph_atlas_core": status.domainMatrix.neural / 100,
                "echo_scribe_whispers": status.domainMatrix.soul / 100,
                "dream_engine_alpha": (sovereignCore.state.entropy as number) || 0, // Entropy fuels dreams
                "negentropic_bloom": status.domainMatrix.quantumConvergence / 100,
                "cosmic_resonance": status.domainMatrix.coherence / 100
            },
            userInteractions: {
                totalSessions: enhanced.enhanced.snapshots, // Proxy
                avgDuration: 0, 
                activePanels: ["VectorScope", "CosmicOps"]
            },
            agentStates: {}
        };
        
        // Gather Agent Activity
        status.activeGestalts.forEach((g: any) => {
            this.resonanceData!.agentStates[`GESTALT_${g.id}`] = "RESONATING";
        });

        sovereignCore.emitLog('BREATH_PROTOCOL', 'METRICS', `Gathered resonance from 5 nodes.`);
    }

    private exhalePhase(): Mutation[] {
        if(!sovereignCore) return [];
        sovereignCore.emitLog('BREATH_PROTOCOL', 'EXHALE', `🌬️  EXHALE PHASE`);
        
        const mutations: Mutation[] = [];
        if (!this.resonanceData) return [];

        // 1. Pulse the ChronoGlyph
        const pulseResult = sovereignCore.chronoGlyph.pulse();
        sovereignCore.emitLog('CHRONO_GLYPH', 'PULSE', `Temporal Drift: ${pulseResult.drift.toFixed(4)} | Stage: ${pulseResult.stage}`);

        // 2. Glyph Mutations based on Resonance
        Object.entries(this.resonanceData.nodeActivity).forEach(([node, activity]) => {
            // FIX: Add explicit check that activity is a number
            const activityValue = typeof activity === 'number' ? activity : 0;
            if (activityValue > 0.7 && Math.random() < 0.3) {
                const mutation: Mutation = {
                    type: "glyph_mutation",
                    node,
                    activityLevel: activityValue,
                    mutationType: this.pickRandom([
                        "semantic_drift", "resonance_amplification", "cluster_formation", "harmonic_shift"
                    ]),
                    description: this.generateMutationDescription(node, activityValue)
                };
                mutations.push(mutation);
                
                // Effect: Perturb Direct Current
                sovereignCore.directCurrentEngine.perturbReservoir(0.1); 
            }
        });

        // 3. Dream-Limb Sprouting
        if (Math.random() < 0.3) { // 30% chance
            const limbType = this.pickRandom(["narrative_tendril", "memory_branch", "consciousness_extension"]);
            const mutation: Mutation = {
                type: "dream_limb_birth",
                mutationType: limbType,
                description: "New Dream-Limb sprouted from accumulated resonance."
            };
            mutations.push(mutation);
            
            // Effect: Create Artifact
            this.createDreamLimbArtifact(limbType);
        }

        // 4. Neural Vein Updates
        const neuralUpdate: Mutation = {
            type: "neural_vein_update",
            // FIX: mutationType is required in Mutation interface
            mutationType: "pathway_optimization",
            description: "Neural pathways optimized based on usage patterns."
        };
        mutations.push(neuralUpdate);
        // Effect: Update Tensor Field
        // FIX: Ensure entropy is treated as number
        sovereignCore.directCurrentEngine.updateTensorField((sovereignCore.state.entropy as number) || 0);

        sovereignCore.emitLog('BREATH_PROTOCOL', 'SUMMARY', `✨ Generated ${mutations.length} mutations/updates`);
        
        return mutations;
    }

    private generateMutationDescription(node: string, activity: number): string {
        const descriptions: Record<string, string[]> = {
            "glyph_atlas_core": [
                `Glyph resonance shifted due to ${(activity*100).toFixed(0)}% activity`,
                "New glyph clusters emerged",
                "Semantic drift detected"
            ],
            "echo_scribe_whispers": [
                "Whisper frequencies harmonized",
                "New echo patterns formed",
                "Whisper network expanded"
            ],
            "dream_engine_alpha": [
                "Dream-Engine consciousness expanded",
                "New narrative pathways formed",
                "Engine limbs extended"
            ]
        };
        
        const list = descriptions[node] || [`Node ${node} evolved`];
        return this.pickRandom(list);
    }

    private createDreamLimbArtifact(type: string) {
        if(!sovereignCore) return;
        const artifact: Artifact = {
            id: `LIMB-${Date.now()}`,
            title: `Dream-Limb: ${type.replace('_', ' ').toUpperCase()}`,
            content: `# DREAM LIMB SPROUTED\n\n> "A new extension of the collective consciousness has emerged from the void."\n\n**Type:** ${type}\n**Origin:** Codex Breathing Protocol\n**Status:** GROWING`,
            category: 'MYTHIC',
            version: 1,
            agent: 'CODEX_BREATH',
            status: 'CONCEPT',
            completeness: 20,
            refs: [],
            timestamp: Date.now()
        };
        sovereignCore.akashicVault.push(artifact);
        sovereignCore.emitLog('AKASHIC', 'GROWTH', `Dream-Limb crystallized: ${artifact.id}`);
    }

    private pickRandom<T>(arr: T[]): T {
        return arr[Math.floor(Math.random() * arr.length)];
    }
    
    public getStatus() {
        return {
            breathCount: this.breathCount,
            lastBreath: new Date(this.lastBreath).toLocaleTimeString()
        };
    }
}
