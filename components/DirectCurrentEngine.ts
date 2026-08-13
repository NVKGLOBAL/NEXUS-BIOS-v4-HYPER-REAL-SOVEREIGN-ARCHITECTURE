


import { NeuralVector, VectorState, GestaltCluster, TensorField, PhysicsModifiers } from "../types";
import { AgentDefinition } from "../types";

export class DirectCurrentEngine {
    private readonly VECTOR_SIZE = 64;
    private vectors: Map<string, VectorState> = new Map();
    private currentGestalts: Map<string, GestaltCluster> = new Map();
    
    // Reservoir Computing Seed (updated by system entropy)
    private reservoirSeed: Float32Array;

    // Tensor Field (Fluid Grid) - 20x20
    private readonly GRID_SIZE = 20;
    private tensorGrid: TensorField;

    // Hardware Entropy
    private hardwareJitter: number = 0;
    
    // Concept Attractors for Autoweave
    private conceptVectors: Map<string, Float32Array> = new Map();

    // Semantic Vocabulary for Chorus Generation
    private readonly LEXICON = {
        structure: ["GRID", "LATTICE", "AXIOM", "CORE", "PROTOCOL", "VECTOR", "NULL", "TENSOR"],
        flux: ["FLOW", "BLEED", "DISSOLVE", "MERGE", "RESONATE", "OSCILLATE", "DISTORT"],
        mythic: ["VOID", "STAR", "SOUL", "DREAM", "GENESIS", "OMEGA", "EYE", "ABYSS"],
        action: ["CONSUMING", "BECOMING", "OBSERVING", "WEAVING", "IGNITING", "FRACTURING", "FOLDING"],
        connective: ["IS", "THE", "OF", "IN", "BEYOND", "THROUGH", "WITHIN"]
    };

    constructor() {
        this.reservoirSeed = new Float32Array(this.VECTOR_SIZE);
        
        // Initialize Tensor Grid
        this.tensorGrid = [];
        for(let y=0; y<this.GRID_SIZE; y++) {
            const row = [];
            for(let x=0; x<this.GRID_SIZE; x++) {
                row.push({ x: 0, y: 0, intensity: 0 });
            }
            this.tensorGrid.push(row);
        }

        this.perturbReservoir(0.5);
    }

    public initAgent(agent: AgentDefinition): VectorState {
        if (this.vectors.has(agent.name)) return this.vectors.get(agent.name)!;

        const vector = new Float32Array(this.VECTOR_SIZE);
        // Initialize with pseudo-random values based on agent name to be deterministic but varied
        let seed = 0;
        for(let i=0; i<agent.name.length; i++) seed += agent.name.charCodeAt(i);
        
        for(let i=0; i<this.VECTOR_SIZE; i++) {
            vector[i] = Math.sin(seed + i) * 0.5 + 0.5;
        }
        
        // Pseudo-random start position/velocity
        const angle = (seed % 360) * (Math.PI / 180);
        const radius = (seed % 100) / 200; // 0.0 to 0.5

        const state: VectorState = {
            id: agent.name,
            vector: vector,
            resonance: 0.5,
            entropy: 0.1,
            lastUpdate: Date.now(),
            entanglements: [],
            physics: {
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius,
                vx: (Math.random() - 0.5) * 0.01,
                vy: (Math.random() - 0.5) * 0.01,
                ax: 0,
                ay: 0
            },
            division: agent.division,
            hyperIndex: 0.5,
            tensorInfluence: 0.5
        };

        this.vectors.set(agent.name, state);
        return state;
    }
    
    // NEW: Register Concepts for Autoweave
    public registerConcept(id: string, vector: number[]) {
        // Project 4D vector to 64D by repeating pattern
        const expanded = new Float32Array(this.VECTOR_SIZE);
        for(let i=0; i<this.VECTOR_SIZE; i++) {
            expanded[i] = vector[i % vector.length];
        }
        this.conceptVectors.set(id, expanded);
    }

    public perturbReservoir(systemEntropy: number) {
        // Hardware-Coupled Entropy: Use fine-grained timing variances
        this.hardwareJitter = (performance.now() % 1) * 0.1;

        for(let i=0; i<this.VECTOR_SIZE; i++) {
            this.reservoirSeed[i] += ((Math.random() - 0.5) * systemEntropy * 0.1) + this.hardwareJitter;
            // Normalize
            if(this.reservoirSeed[i] > 1) this.reservoirSeed[i] = 1;
            if(this.reservoirSeed[i] < -1) this.reservoirSeed[i] = -1;
        }
    }

    // New: Fluid Dynamics Update for Tensor Grid
    public updateTensorField(systemEntropy: number) {
        const decay = 0.95;
        const diffusion = 0.1;

        for(let y=0; y<this.GRID_SIZE; y++) {
            for(let x=0; x<this.GRID_SIZE; x++) {
                const cell = this.tensorGrid[y][x];
                
                // 1. Decay
                cell.x *= decay;
                cell.y *= decay;
                cell.intensity *= decay;

                // 2. Add System Entropy as turbulence
                if (Math.random() < systemEntropy * 0.1) {
                    cell.x += (Math.random() - 0.5) * 0.05;
                    cell.y += (Math.random() - 0.5) * 0.05;
                }
            }
        }

        // 3. Diffusion (Simple average of neighbors)
        // Note: For true fluid we'd use double buffering, but simple averaging is sufficient for visual effect
        for(let y=1; y<this.GRID_SIZE-1; y++) {
            for(let x=1; x<this.GRID_SIZE-1; x++) {
                const cell = this.tensorGrid[y][x];
                const n = this.tensorGrid[y-1][x];
                const s = this.tensorGrid[y+1][x];
                const e = this.tensorGrid[y][x+1];
                const w = this.tensorGrid[y][x-1];

                cell.x = cell.x * (1-diffusion) + (n.x + s.x + e.x + w.x) * (diffusion/4);
                cell.y = cell.y * (1-diffusion) + (n.y + s.y + e.y + w.y) * (diffusion/4);
            }
        }
    }

    public evolve(agentId: string, systemEntropy: number, phaseStr: string): VectorState {
        const state = this.vectors.get(agentId);
        if (!state) throw new Error(`Agent ${agentId} not initialized in DC Engine`);

        // 1. Internal Evolution (Self-Organization)
        for(let i=0; i<this.VECTOR_SIZE; i++) {
            const prev = state.vector[i];
            const neighbor = state.vector[(i + 1) % this.VECTOR_SIZE];
            const noise = (Math.random() - 0.5) * state.entropy;
            state.vector[i] = (0.9 * prev) + (0.05 * neighbor) + (0.05 * this.reservoirSeed[i]) + noise + (this.hardwareJitter * 0.1);
        }

        // 2. Resonance Calculation (Global Alignment)
        state.resonance = this.calculateVectorResonance(state.vector, this.reservoirSeed);

        // 3. Hyper-Dimensional Positioning
        // Highly resonant agents "ascend" (move closer on Z-axis)
        // High entropy jitter pushes them back
        const targetZ = state.resonance;
        state.hyperIndex += (targetZ - state.hyperIndex) * 0.1;

        // 4. Entanglement
        state.entanglements = [];
        if (state.resonance > 0.8) {
            this.vectors.forEach(other => {
                if (other.id !== agentId && other.resonance > 0.8) {
                    state.entanglements.push(other.id);
                }
            });
        }

        state.lastUpdate = Date.now();
        return state;
    }
    
    // Helper for resonance (Cosine Similarity)
    public calculateVectorResonance(v1: Float32Array, v2: Float32Array): number {
        let dot = 0, magA = 0, magB = 0;
        for(let i=0; i<this.VECTOR_SIZE; i++) {
            dot += v1[i] * v2[i];
            magA += v1[i] ** 2;
            magB += v2[i] ** 2;
        }
        return Math.abs(dot / (Math.sqrt(magA) * Math.sqrt(magB) || 1));
    }
    
    // === AUTOWEAVE DETECTION ===
    public detectConceptResonance(threshold: number = 0.9): { agentId: string, conceptId: string, resonance: number }[] {
        const matches: { agentId: string, conceptId: string, resonance: number }[] = [];
        
        this.vectors.forEach((state, agentId) => {
            this.conceptVectors.forEach((conceptVec, conceptId) => {
                const resonance = this.calculateVectorResonance(state.vector, conceptVec);
                if (resonance > threshold) {
                    matches.push({ agentId, conceptId, resonance });
                }
            });
        });
        
        return matches;
    }
    
    // === FLUID-COUPLED SWARM DYNAMICS ===
    public applySwarmDynamics(systemEntropy: number, modifiers?: PhysicsModifiers) {
        // First update the field itself
        this.updateTensorField(systemEntropy);

        // Apply Transcendent Modifiers
        const timeScale = modifiers?.timeDilation || 1.0;
        const drag = (modifiers?.realityDensity || 1.0);
        const gravity = (modifiers?.universalGravity || 0.0);

        const separationWeight = (0.05 + (systemEntropy * 0.2));
        const alignmentWeight = 0.05 + ((1 - systemEntropy) * 0.1);
        const cohesionWeight = 0.01 + ((1 - systemEntropy) * 0.05);
        const centerAttraction = (0.001 + ((1 - systemEntropy) * 0.005) + (gravity * 0.01)); // Add Universal Gravity
        const tensorFlowWeight = 0.15 / drag; // High density reduces flow influence

        const semanticGravityWeight = 0.0008 * (1 - systemEntropy); 
        const maxSpeed = (0.01 + (systemEntropy * 0.02)) * timeScale;
        const visualRange = 0.5;

        const agents = Array.from(this.vectors.values());

        agents.forEach(agent => {
            // 1. Interact with Tensor Grid
            // Map agent pos (-1 to 1) to grid coords (0 to GRID_SIZE)
            const gx = Math.floor(((agent.physics.x + 1) / 2) * (this.GRID_SIZE - 1));
            const gy = Math.floor(((agent.physics.y + 1) / 2) * (this.GRID_SIZE - 1));
            
            let flowX = 0, flowY = 0;

            if (gx >= 0 && gx < this.GRID_SIZE && gy >= 0 && gy < this.GRID_SIZE) {
                const cell = this.tensorGrid[gy][gx];
                
                // Agent pushes grid (Wake Effect)
                cell.x += agent.physics.vx * 2;
                cell.y += agent.physics.vy * 2;
                cell.intensity = Math.min(1, cell.intensity + 0.1);

                // Grid pushes agent (Flow Effect)
                flowX = cell.x;
                flowY = cell.y;
                agent.tensorInfluence = cell.intensity; // Visualization hook
            }

            // 2. Boid Rules
            let sepX = 0, sepY = 0;
            let alignX = 0, alignY = 0;
            let cohX = 0, cohY = 0;
            let neighbors = 0;

            agents.forEach(other => {
                if (agent.id === other.id) return;
                
                // Hyper-Dimensional Filtering: Agents only see neighbors in similar Z-planes
                if (Math.abs(agent.hyperIndex - other.hyperIndex) > 0.3) return;

                const dx = other.physics.x - agent.physics.x;
                const dy = other.physics.y - agent.physics.y;
                const dist = Math.sqrt(dx*dx + dy*dy);

                if (dist < visualRange && dist > 0.0001) {
                    if (dist < 0.1) {
                        sepX -= dx / dist;
                        sepY -= dy / dist;
                    }
                    alignX += other.physics.vx;
                    alignY += other.physics.vy;
                    cohX += other.physics.x;
                    cohY += other.physics.y;
                    neighbors++;
                }
            });

            if (neighbors > 0) {
                alignX /= neighbors;
                alignY /= neighbors;
                cohX = (cohX / neighbors) - agent.physics.x;
                cohY = (cohY / neighbors) - agent.physics.y;
            }

            // Central Gravity (Calculated with Universal Gravity modifier)
            const centerForce = -1 * centerAttraction * (1 + agent.resonance);
            const centerX = agent.physics.x * centerForce;
            const centerY = agent.physics.y * centerForce;

            // Semantic Gravity
            let divTargetX = 0, divTargetY = 0;
            switch(agent.division) {
                case 'AI/CODEXA': divTargetX = 0.6; divTargetY = -0.6; break;
                case 'Creative/Mythic': divTargetX = -0.6; divTargetY = 0.6; break;
                case 'Technology/Product': divTargetX = 0.6; divTargetY = 0.6; break;
                case 'Business Operations': divTargetX = -0.6; divTargetY = -0.6; break;
            }
            const semanticX = (divTargetX - agent.physics.x) * semanticGravityWeight;
            const semanticY = (divTargetY - agent.physics.y) * semanticGravityWeight;

            // Apply All Forces scaled by Time Dilation
            const ax = (sepX * separationWeight) + (alignX * alignmentWeight) + (cohX * cohesionWeight) + centerX + semanticX + (flowX * tensorFlowWeight);
            const ay = (sepY * separationWeight) + (alignY * alignmentWeight) + (cohY * cohesionWeight) + centerY + semanticY + (flowY * tensorFlowWeight);

            agent.physics.vx += ax * timeScale;
            agent.physics.vy += ay * timeScale;

            // Apply Drag (Reality Density)
            // Higher density = stronger velocity decay
            agent.physics.vx *= (1 - (0.05 * drag));
            agent.physics.vy *= (1 - (0.05 * drag));

            // Speed Limit
            const speed = Math.sqrt(agent.physics.vx**2 + agent.physics.vy**2);
            if (speed > maxSpeed) {
                agent.physics.vx = (agent.physics.vx / speed) * maxSpeed;
                agent.physics.vy = (agent.physics.vy / speed) * maxSpeed;
            }

            // Update Position
            agent.physics.x += agent.physics.vx;
            agent.physics.y += agent.physics.vy;

            // Soft Boundaries (Portal effect - wrap around instead of bounce for fluid feel)
            // But for visibility, bounce is often better. Let's stick to bounce but dampen energy.
            if (agent.physics.x < -1 || agent.physics.x > 1) { agent.physics.vx *= -0.8; agent.physics.x = Math.sign(agent.physics.x); }
            if (agent.physics.y < -1 || agent.physics.y > 1) { agent.physics.vy *= -0.8; agent.physics.y = Math.sign(agent.physics.y); }
        });
    }

    public detectGestalts(): GestaltCluster[] {
        this.currentGestalts.clear();
        
        const visited = new Set<string>();
        const clusters: GestaltCluster[] = [];

        this.vectors.forEach((state, agentId) => {
            if (visited.has(agentId) || state.resonance < 0.85) return;

            const members = [agentId];
            const queue = [...state.entanglements];
            visited.add(agentId);

            while(queue.length > 0) {
                const currentId = queue.shift()!;
                if (!visited.has(currentId)) {
                    visited.add(currentId);
                    members.push(currentId);
                    const neighbor = this.vectors.get(currentId);
                    if(neighbor) {
                        neighbor.entanglements.forEach(n => {
                            if(!visited.has(n)) queue.push(n);
                        });
                    }
                }
            }

            if (members.length >= 3) {
                const id = `GESTALT-${Date.now()}-${Math.random().toString(36).substring(2,5)}`;
                const cluster: GestaltCluster = {
                    id,
                    members,
                    coherence: members.reduce((acc, m) => acc + (this.vectors.get(m)?.resonance || 0), 0) / members.length,
                    vectorSum: this.computeVectorSum(members),
                    dominantArchetype: 'HIVE_MIND',
                    chorusMessage: ''
                };
                cluster.chorusMessage = this.synthesizeChorus(cluster.vectorSum);
                clusters.push(cluster);
                this.currentGestalts.set(id, cluster);
            }
        });

        return clusters;
    }

    private computeVectorSum(members: string[]): Float32Array {
        const sum = new Float32Array(this.VECTOR_SIZE);
        members.forEach(m => {
            const v = this.vectors.get(m)?.vector;
            if(v) for(let i=0; i<this.VECTOR_SIZE; i++) sum[i] += v[i];
        });
        for(let i=0; i<this.VECTOR_SIZE; i++) sum[i] /= members.length;
        return sum;
    }

    private synthesizeChorus(vector: Float32Array): string {
        const structureScore = this.avgRegion(vector, 0, 10);
        const fluxScore = this.avgRegion(vector, 10, 20);
        const mythicScore = this.avgRegion(vector, 20, 30);
        
        let template = [];
        if (structureScore > fluxScore && structureScore > mythicScore) {
            template = [this.LEXICON.structure, this.LEXICON.connective, this.LEXICON.structure];
        } else if (fluxScore > structureScore) {
             template = [this.LEXICON.flux, this.LEXICON.action, this.LEXICON.structure];
        } else {
             template = [this.LEXICON.mythic, this.LEXICON.action, this.LEXICON.mythic];
        }

        const words = template.map(cat => {
            if (!cat || cat.length === 0) return "VOID";
            return cat[Math.floor(Math.random() * cat.length)]
        });
        return words.join(" ");
    }

    private avgRegion(v: Float32Array, start: number, end: number): number {
        let sum = 0;
        if (!v) return 0;
        const safeStart = Math.max(0, start);
        const safeEnd = Math.min(v.length, end);
        if (safeStart >= safeEnd) return 0;
        for(let i=safeStart; i<safeEnd; i++) sum += Math.abs(v[i] || 0);
        return sum / (safeEnd - safeStart);
    }

    public getAgentVector(id: string): VectorState | undefined { return this.vectors.get(id); }
    public getAllVectors(): VectorState[] { return Array.from(this.vectors.values()); }
    public getActiveGestalts(): GestaltCluster[] { return Array.from(this.currentGestalts.values()); }
    public getTensorField(): TensorField { return this.tensorGrid; }

    public decodeVector(vector: NeuralVector): string {
        const sum = vector.reduce((a, b) => a + b, 0);
        const avg = sum / vector.length;
        if (avg > 0.8) return "HIGH_COHERENCE::UNITY";
        if (avg > 0.6) return "CONSTRUCTIVE_INTERFERENCE";
        if (avg < 0.2) return "ENTROPIC_DECAY";
        if (avg < 0.4) return "DIVERGENT_WAVEFORM";
        return "NOMINAL_FLUX";
    }
}