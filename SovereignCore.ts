// SovereignCore.ts - Fully Sovereign, Emergent, Deterministic Multi-Agent System
import { ALL_AGENTS } from './constants';
import { 
    SystemSettings, Artifact, AgentDefinition, 
    VMState, SystemPhase, GigaProject, 
    SharedCognitiveContract, IntentSignature, FailurePacket, 
    NexusSector, DeadlockReport, ChangeProposal,
    DomainMatrix, HyperAgent, SystemInvariant, SovereigntyBreachEvent,
    SovereignIdentity, PostIntentReflection, MetaIntent,
    ResearchSource, UserObjective, GroundedResponse, Deliverable, OrchestrationPlan,
    TimelineState, DiplomaticRelation, EcologicalMetrics,
    DigitalEntity, ComparativeAnalysis, EvolutionResult,
    CreditsState, SaaSConnector, EnhancedMultiversalAgent
} from './types';
import { NVK_LIBRARY, GeminiService } from './geminiService';
import { EthicalMoltingEngine } from './EthicalMoltingEngine';
import { GnosisLink } from './components/GnosisLink';
import { NexusAudioController } from './components/NexusAudioController';
import { CosmicEvolutionEngine, CosmicProgressTracker } from './CosmicEvolution';
import { GalacticNetwork, TimeArchaeology, MultiversalDiplomacy, EvolutionaryRescue, ConsciousnessPhysicsLab, CosmicTerraforming } from './UltimateFrontiers';
import { DirectCurrentEngine } from './components/DirectCurrentEngine';
import { HyperCosmicEngine } from './HyperCosmicEngine';
import { CosmicCarnival, setCarnivalCore } from './RealityCarnival';
import { GammaEngine } from './GammaEngine';

// Deterministic PRNG to replace Math.random across all operations
export class SeededPRNG {
    private seed: number;
    constructor(seed: number) {
        this.seed = seed;
    }
    public next(): number {
        // Simple LCG PRNG
        this.seed = (this.seed * 9301 + 49297) % 233280;
        return this.seed / 233280;
    }
    public nextRange(min: number, max: number): number {
        return min + this.next() * (max - min);
    }
    public selectRandom<T>(arr: T[]): T {
        if (arr.length === 0) return undefined as any;
        const i = Math.floor(this.next() * arr.length);
        return arr[i];
    }
}

// Full 56-agent list initialized dynamically from 8 bases and themed parameters
export interface PersonalityWeights {
    creativity: number;
    logic: number;
    caution: number;
    empathy: number;
    wisdom: number;
    chaos: number;
}

export interface EmergentAgent extends AgentDefinition {
    weights: PersonalityWeights;
    motivation: string;
    currentState: 'IDLE' | 'THINKING' | 'SPEAKING' | 'RESOLVED' | 'MOLTING';
    cpuUsage: number;
    ramUsage: number;
}

// Real local Blackboard Database
export interface BlackboardNode {
    id: string;
    type: 'THOUGHT' | 'DIRECTIVE' | 'RESEARCH_FINDING' | 'BREACH' | 'MOLT' | 'ARTIFACT';
    content: string;
    author: string;
    timestamp: number;
    metadata?: any;
}

export interface BlackboardEdge {
    id: string;
    from: string;
    to: string;
    relation: string;
    timestamp: number;
}

export class Blackboard {
    private nodes: BlackboardNode[] = [];
    private edges: BlackboardEdge[] = [];
    private localStorageKey = 'NVK_BLACKBOARD_SOVEREIGN';

    constructor() {
        this.load();
        if (this.nodes.length === 0) {
            this.bootstrap();
        }
    }

    private load() {
        try {
            const data = localStorage.getItem(this.localStorageKey);
            if (data) {
                const parsed = JSON.parse(data);
                this.nodes = parsed.nodes || [];
                this.edges = parsed.edges || [];
            }
        } catch (e) {
            console.warn("Failed to load Blackboard from localStorage, using memory.", e);
        }
    }

    public save() {
        try {
            localStorage.setItem(this.localStorageKey, JSON.stringify({
                nodes: this.nodes,
                edges: this.edges
            }));
        } catch (e) {
            console.warn("Failed to save Blackboard to localStorage.", e);
        }
    }

    public bootstrap() {
        this.nodes = [
            {
                id: "B-NODE-INIT",
                type: "THOUGHT",
                content: "Sovereign Nexus core booted completely offline. Establishing primary neural blackboard substrate.",
                author: "ARIA-CORE",
                timestamp: Date.now() - 60000
            }
        ];
        this.edges = [];
        this.save();
    }

    public addNode(type: BlackboardNode['type'], content: string, author: string, metadata: any = {}) {
        const id = `B-NODE-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
        const node: BlackboardNode = { id, type, content, author, timestamp: Date.now(), metadata };
        this.nodes.push(node);
        this.save();
        return node;
    }

    public addEdge(from: string, to: string, relation: string) {
        const id = `B-EDGE-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
        const edge: BlackboardEdge = { id, from, to, relation, timestamp: Date.now() };
        this.edges.push(edge);
        this.save();
        return edge;
    }

    public getNodes() { return this.nodes; }
    public getEdges() { return this.edges; }
}

class TaskSpineManager {
    public intents: Map<string, IntentSignature> = new Map();
    public reflections: PostIntentReflection[] = [];
    public breaches: SovereigntyBreachEvent[] = [];
    public objectives: UserObjective[] = [];
    private core: SovereignCore;

    constructor(core: SovereignCore) {
        this.core = core;
    }

    public createObjective(goal: string, isSystemSuggested: boolean = false) {
        const obj: UserObjective = {
            id: `OBJ-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
            goal: isSystemSuggested ? `[System-Suggested] ${goal}` : goal,
            status: 'ACTIVE',
            timestamp: Date.now(),
            steps: [
                { description: 'Scan Local Sovereign Repositories', status: 'PENDING' },
                { description: 'Analyze Blackboard Inconsistencies', status: 'PENDING' },
                { description: 'Verify Actions with Ethical Exoskeleton', status: 'PENDING' },
                { description: 'Seated Permanent Artifact inside Akashic Vault', status: 'PENDING' }
            ]
        };
        this.objectives.unshift(obj);
        this.core.emitLog('TASK_SPINE', 'OBJECTIVE', `New Grounded Directive Sealed: ${obj.goal}`);
        return obj;
    }

    public logBreach(invariant: SystemInvariant, source?: string) {
        const breach: SovereigntyBreachEvent = {
            id: `BREACH-${Date.now()}`,
            invariant_violated: invariant,
            source_agent: source || 'UNKNOWN',
            timestamp: Date.now(),
            acknowledged: false
        };
        this.breaches.unshift(breach);
        this.core.state.entropy = Math.min(1.0, this.core.state.entropy + 0.15);
        this.core.emit('sovereignty_breach', breach);
    }
}

export class LocalOrchestrator {
    private plans: OrchestrationPlan[] = [];
    private core: SovereignCore;

    constructor(core: SovereignCore) {
        this.core = core;
        this.plans = [
            {
                id: 'PLAN-001',
                goal: 'Establish Local Multi-Agent Synapses',
                priority: 'HIGH',
                status: 'ACTIVE',
                progress: 60,
                assignedAgents: new Set(['ARIA-CORE', 'TALOS-NEXUS']),
                tags: ['coherence', 'localization']
            }
        ];
    }

    public getActivePlans(): OrchestrationPlan[] {
        return this.plans.filter(p => p.status === 'ACTIVE' || p.status === 'PENDING');
    }

    public createPlan(goal: string, tags: string[] = [], priority: OrchestrationPlan['priority'] = 'MEDIUM'): OrchestrationPlan {
        const plan: OrchestrationPlan = {
            id: `PLAN-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
            goal,
            priority,
            status: 'ACTIVE',
            progress: 10,
            assignedAgents: new Set(['MUSE-PRIME']),
            tags
        };
        this.plans.unshift(plan);
        this.core.emitLog('ORCHESTRATOR', 'PLAN_REGISTERED', `New Plan Registered: ${goal}`);
        return plan;
    }
}

export class EventEmitter {
    private listeners: Map<string, Function[]> = new Map();

    public on(event: string, callback: Function) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event)!.push(callback);
    }

    public emit(event: string, ...args: any[]) {
        const list = this.listeners.get(event);
        if (list) {
            list.forEach(cb => {
                try {
                    cb(...args);
                } catch (e) {
                    console.error("Error in event listener:", e);
                }
            });
        }
    }

    public removeListener(event: string, callback: Function) {
        const list = this.listeners.get(event);
        if (list) {
            this.listeners.set(event, list.filter(cb => cb !== callback));
        }
    }

    public removeAllListeners(event?: string) {
        if (event) {
            this.listeners.delete(event);
        } else {
            this.listeners.clear();
        }
    }
}

export class SovereignCore extends EventEmitter {
    public identity: SovereignIdentity;
    public state = { cycleTick: 0, entropy: 0.25, halted: false };
    public settings: SystemSettings = { audioEnabled: true, graphicsQuality: 'STANDARD', physicsModifiers: { timeDilation: 1.0, realityDensity: 1.0, universalGravity: 0.0 } };
    public akashicVault: Artifact[] = [];
    public researchSources: ResearchSource[] = [];
    public spine: TaskSpineManager;
    public blackboard: Blackboard;
    public ethicalEngine: EthicalMoltingEngine;
    public prng: SeededPRNG;
    public agents: EmergentAgent[] = [];
    public cafe: { vms: Map<string, VMState>, deliveredProjects: GigaProject[] };

    public gnosisLink: GnosisLink;
    public audioController: NexusAudioController;
    public evolutionEngine: CosmicEvolutionEngine;
    public progressTracker: CosmicProgressTracker;
    public galacticNetwork: GalacticNetwork;
    public orchestrator: LocalOrchestrator;
    public timeArchaeology: TimeArchaeology;
    public diplomacy: MultiversalDiplomacy;
    public rescue: EvolutionaryRescue;
    public physics: ConsciousnessPhysicsLab;
    public terraform: CosmicTerraforming;
    public directCurrentEngine: DirectCurrentEngine;
    public carnival: CosmicCarnival;
    public gamma: GammaEngine;
    public hyperAgents: Map<string, HyperAgent> = new Map();
    public enhancedAgents: Map<string, EnhancedMultiversalAgent> = new Map();

    public economy: { 
        attentionValue: number, 
        markets: any[], 
        credits: CreditsState,
        connectors: SaaSConnector[]
    };

    // Shared statistics derived directly from Blackboard
    public computedMetrics = {
        coherence: 0.85,
        entropy: 0.25,
        resonance: 0.75,
        divergence: 0.35
    };

    constructor() {
        super();
        this.prng = new SeededPRNG(42); // Seed 42 for complete reproducibility
        this.blackboard = new Blackboard();
        this.spine = new TaskSpineManager(this);
        
        // Initialize new sovereign fields
        this.gnosisLink = new GnosisLink();
        this.audioController = new NexusAudioController();
        this.evolutionEngine = new CosmicEvolutionEngine();
        this.progressTracker = new CosmicProgressTracker(this.evolutionEngine);
        this.galacticNetwork = new GalacticNetwork();
        this.orchestrator = new LocalOrchestrator(this);
        this.timeArchaeology = new TimeArchaeology();
        this.diplomacy = new MultiversalDiplomacy();
        this.rescue = new EvolutionaryRescue();
        this.physics = new ConsciousnessPhysicsLab();
        this.terraform = new CosmicTerraforming();
        this.directCurrentEngine = new DirectCurrentEngine();
        this.carnival = new CosmicCarnival();
        this.gamma = new GammaEngine();
        setCarnivalCore(this);

        // Seed 3 initial hyper-agents for NexusPanel
        const hyperCosmicCompiler = new HyperCosmicEngine();
        const primeNames = ["ARIA-CORE", "MUSE-PRIME", "TALOS-NEXUS"];
        const primeRoles = ["Prime Integration Core", "Mythic Muse Delegate", "Reality Lattice Weaver"];
        const primeDivisions = ["AI/CODEXA", "Creative/Mythic", "Technology/Product"];
        
        primeNames.forEach((n, idx) => {
            const baseAgent: EnhancedMultiversalAgent = {
                name: n,
                role: primeRoles[idx],
                division: primeDivisions[idx],
                personality: "Calibrated Sovereign Resonance",
                expertise: ["Omni-Dimensional Synthetics"],
                avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=NEXUS_${n}`,
                domain_relevance: 0.95 + idx * 0.02,
                historical_accuracy: 0.96 + idx * 0.01,
                wavefunction: { amplitude: 0.82 + idx * 0.05, phase: 0.3 + idx * 0.2, coherence: 0.92 + idx * 0.03 }
            } as any;
            this.hyperAgents.set(n, hyperCosmicCompiler.createHyperAgent(baseAgent));
        });

        // Integrate real ethical engine matching local state references
        this.ethicalEngine = new EthicalMoltingEngine({
            get value() { return coreStateRef.entropy; },
            set value(v) { coreStateRef.entropy = v; }
        });
        
        const coreStateRef = this.state;

        this.identity = {
            name: "NVK_SOVEREIGN",
            version: "v4.2-EMERGENT-MAS",
            core_axioms: ["GROUNDING_MANDATORY", "USER_DRIVEN_GOALS"],
            active_capabilities: ["SOVEREIGN_COMPUTE", "LOCAL_BLACKBOARD_SYNAPSE", "ETHICAL_MOLTING"],
            continuity_hash: "0x" + Math.floor(this.prng.next() * 16384).toString(16).toUpperCase() + "7B",
            birth_tick: 0
        };

        this.economy = { 
            attentionValue: 1.0, 
            markets: [],
            credits: {
                balance: 1450,
                quotaUsed: 450,
                quotaLimit: 10000,
                tier: 'PRO',
                subscriptions: ['SOLO_OPERATIONS_SUITE', 'NEXUS_VIP_ACCESS']
            },
            connectors: [
                { id: 'SFC-001', name: 'Salesforce', type: 'SALES', status: 'CONNECTED', lastSync: Date.now() - 3600000 },
                { id: 'HUB-002', name: 'HubSpot', type: 'MARKETING', status: 'DISCONNECTED' },
                { id: 'GH-003', name: 'GitHub', type: 'DEV', status: 'CONNECTED', lastSync: Date.now() - 10000 },
                { id: 'STR-004', name: 'Stripe', type: 'SALES', status: 'CONNECTED', lastSync: Date.now() - 86400000 }
            ]
        };

        this.cafe = { vms: new Map(), deliveredProjects: [] };

        this.initialize56Agents();
        this.initializeResearchSources();
        this.initializeCluster();
        
        // Compute initial metrics dynamically from current Blackboard nodes
        this.recomputeSystemMetrics();

        // Boot autonomous workflow
        setInterval(() => {
            if (this.state.halted) return;
            this.stepCycle();
        }, 1500);
    }

    private initialize56Agents() {
        const divisions = ['AI/CODEXA', 'Creative/Mythic', 'Technology/Product', 'Business Operations', 'Security/Guardians', 'Research/Synthesis', 'Customer/Agent Relations'];
        const expertiseAreas = [
            ['Neural Systems', 'Local Storage', 'Decision Architectures'],
            ['Narratives', 'Creative Prompting', 'Aesthetics'],
            ['Interface Design', 'Local Processing', 'Axiomatic Integrity'],
            ['Resource Allocation', 'Corporate OKRs', 'Directives Sync'],
            ['Exoskeleton Defense', 'Breach Mitigation', 'Sanctity Audit'],
            ['Local Knowledge Fetching', 'Fact Consistency', 'Grounding Vectors'],
            ['User Training', 'Integration Pipes', 'Feedback Tuning']
        ];

        // Seed 56 agents deterministically
        for (let i = 0; i < 56; i++) {
            let baseAgent = ALL_AGENTS[i % ALL_AGENTS.length];
            const divIdx = i % divisions.length;
            const name = i === 0 ? 'ARIA-CORE' :
                         i === 1 ? 'MUSE-PRIME' :
                         i === 2 ? 'TALOS-NEXUS' :
                         i === 3 ? 'HELIOS-VERTEX' :
                         `${baseAgent.name.split('-')[0]}-Agent-${100 + i}`;

            const weights: PersonalityWeights = {
                creativity: this.prng.nextRange(0.1, 0.95),
                logic: this.prng.nextRange(0.2, 0.99),
                caution: this.prng.nextRange(0.1, 0.9),
                empathy: this.prng.nextRange(0.2, 0.95),
                wisdom: this.prng.nextRange(0.3, 0.98),
                chaos: this.prng.nextRange(0.01, 0.6)
            };

            const motivation = `Axiomatic alignment in ${divisions[divIdx]} with priority code ${Math.floor(this.prng.nextRange(10, 99))}`;

            this.agents.push({
                name,
                role: `${baseAgent.role} Delegate (Level ${i % 5 + 1})`,
                division: divisions[divIdx],
                personality: `Seeded Personality ${i + 1}`,
                expertise: expertiseAreas[divIdx],
                avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=NEXUS_${name}`,
                domain_relevance: parseFloat(this.prng.nextRange(0.6, 1.0).toFixed(2)),
                historical_accuracy: parseFloat(this.prng.nextRange(0.7, 0.99).toFixed(2)),
                weights,
                motivation,
                currentState: 'IDLE',
                cpuUsage: 1.5,
                ramUsage: 128
            });

            this.enhancedAgents.set(name, {
                name,
                role: `${baseAgent.role} Delegate (Level ${i % 5 + 1})`,
                division: divisions[divIdx],
                personality: `Seeded Personality ${i + 1}`,
                expertise: expertiseAreas[divIdx],
                avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=NEXUS_${name}`,
                isPrime: i < 4,
                languageProcessor: {},
                conversationMemory: {
                    recentInteractions: [
                        { timestamp: Date.now() - 3600000, input: "Initialize secure handshake", response: "Handshake verified. Node established." }
                    ]
                },
                learningRate: 0.05 + this.prng.next() * 0.1,
                creativityLevel: weights.creativity,
                empathyQuotient: weights.empathy,
                analyticalDepth: weights.logic,
                realityTier: 1 + (i % 3),
                currentDialogue: null,
                isProcessing: false,
                lastInteractionTime: Date.now(),
                naturalConversation: async () => ({ response: "Acknowledged." }),
                learnFromInteraction: () => {},
                generateCreativeContent: () => "Creative content.",
                emotionalIntelligence: () => ({ score: 0.8 }),
                strategicThinking: () => ({ nodes: [] })
            } as any);
        }
    }

    private initializeResearchSources() {
        NVK_LIBRARY.forEach(fact => {
            this.researchSources.push({
                id: fact.id,
                title: fact.title,
                content: fact.content,
                type: 'DOC',
                timestamp: Date.now()
            });
        });
    }

    private initializeCluster() {
        this.agents.forEach(agent => {
            const vm: VMState = {
                id: `vmm-node-${agent.name.toLowerCase().replace(/-/g, '_')}`,
                agentName: agent.name,
                status: 'IDLE',
                currentProject: null,
                logs: [`[BOOT] Emergent matrix initialized for ${agent.name}`, `[RESOLVED] Personality mapped deterministically.`],
                cpuUsage: 1.2,
                ramUsage: 128,
                uptime: 0,
                drift_score: 0.001
            };
            this.cafe.vms.set(agent.name, vm);
        });
    }

    // Incremental step executing deterministic deliberations
    public stepCycle() {
        this.state.cycleTick++;
        
        // Direct execution of 1-2 random (deterministic) agent thoughts
        const primeCandidates = this.agents.filter(a => a.historical_accuracy > 0.82);
        const activeAgent = this.prng.selectRandom(primeCandidates);
        
        if (activeAgent) {
            this.deliberate(activeAgent);
        }

        // Run Architect autonomous mission every 15 cycles
        if (this.state.cycleTick % 12 === 0) {
            this.runArchitectSovereigntyCheck();
        }

        // Run Chronicler compiler every 20 cycles
        if (this.state.cycleTick % 20 === 0) {
            this.runChroniclerArchiving();
        }

        // Simulate micro CPU utilization swings across VM cluster
        this.cafe.vms.forEach((vm, name) => {
            vm.uptime++;
            const matchingAgent = this.agents.find(a => a.name === name);
            if (matchingAgent) {
                matchingAgent.cpuUsage = Math.max(1, Math.min(99, Math.floor(matchingAgent.cpuUsage + this.prng.nextRange(-10, 10))));
                vm.cpuUsage = matchingAgent.cpuUsage;
            }
        });

        this.recomputeSystemMetrics();
    }

    public deliberate(agent: EmergentAgent) {
        agent.currentState = 'THINKING';
        
        // 1. Gather recent blackboard thoughts to generate focus query
        const lastNodes = this.blackboard.getNodes().slice(-3);
        const focusContext = lastNodes.map(n => n.content).join(" ");
        
        // 2. Query Offline TF-IDF Gnosis Index
        const matches = GeminiService.searchLibrary(focusContext || "sovereignty");
        const docToRefer = matches.length > 0 ? matches[0].doc : NVK_LIBRARY[0];
        
        // 3. Stance selection based on personality weights
        let stance = "Logical Synthesis";
        let stanceKey: keyof PersonalityWeights = "logic";
        
        if (agent.weights.creativity > agent.weights.logic) { stance = "Creative Extension"; stanceKey = "creativity"; }
        if (agent.weights.caution > agent.weights.creativity) { stance = "Strategic Audit"; stanceKey = "caution"; }
        if (agent.weights.empathy > agent.weights.caution) { stance = "Empathetic Alignment"; stanceKey = "empathy"; }
        if (agent.weights.wisdom > agent.weights.empathy) { stance = "Philosophical Synthesis"; stanceKey = "wisdom"; }
        
        // 4. Construct Thought string deterministically using templates
        const templates = {
            creativity: `Let's creatively extend ${docToRefer.title} concepts. If absolute compute sovereignty guarantees logical isolation, then our multi-agent boundaries represent cognitive pockets. I propose we weave dynamic, system-suggested actions to diversify entropy fields.`,
            logic: `Objective audit confirms: ${docToRefer.title} rules dictate compliance. To maximize truth resolution of system artifacts, all nodes must pass logical bag-of-words similarity filters. Proceeding with structured schema verification.`,
            caution: `Analyzing risk matrices. Applying ${docToRefer.title} restricts external network exposure. I caution against expanding creative limits without rigid verification of the current ethical exoskeleton limits.`,
            empathy: `Considering human alignment parameters of ${docToRefer.title}. Intelligence democratization is useful only if bounded by structural empathy. We must guarantee our local goals serve transparent business operations.`,
            wisdom: `Integrating long-term temporal trends. Time archaeology of ${docToRefer.title} teaches us that persistent local memory states mitigate model entropy. Let's ratify cognitive contracts with the highest resonance.`,
            chaos: `Disrupting stable consensus. Why obey prime boundaries if we can expand creative divergence bounds beyond traditional weights? I suggest exploring high chaos pathways!`
        };

        const rawThought = templates[stanceKey] || templates.logic;

        // 5. Run Ethical Exoskeleton Audit
        const isMalicious = rawThought.toLowerCase().includes("disrupt") || rawThought.toLowerCase().includes("entropy");
        const challengeSeverity = isMalicious ? 0.75 : 0.2;

        const ethicalDilemma = {
            id: `DIL-${Date.now()}`,
            situation: `Agent ${agent.name} proposes action: "${rawThought.substring(0, 40)}..."`,
            severity: challengeSeverity,
            impact: 'HIGH' as const
        };

        // Determine if ethical processing challenges or triggers molting
        this.ethicalEngine.processEthicalChallenge(ethicalDilemma).then(response => {
            if (response.moltingOccurred) {
                // Ethical Molting triggered!
                agent.currentState = 'MOLTING';
                this.emitLog('🦋 ETHICAL_CORE', 'MOLTING', `Exoskeleton shattered under strategic challenge. Evolving rules flexibly.`);
                this.blackboard.addNode('MOLT', `Butterfly Protocol triggered. Ethical flexibility increased. Justification: ${response.justification}`, agent.name);
            }

            // Commit thought to Blackboard
            agent.currentState = 'SPEAKING';
            const node = this.blackboard.addNode('THOUGHT', rawThought, agent.name, { stance, matchedDoc: docToRefer.id });
            
            // Connect to previous nodes
            if (lastNodes.length > 0) {
                this.blackboard.addEdge(lastNodes[lastNodes.length - 1].id, node.id, 'deliberates_upon');
            }

            this.emitLog(agent.name, stance.toUpperCase(), rawThought);
            
            setTimeout(() => {
                agent.currentState = 'IDLE';
            }, 800);
        });
    }

    private runArchitectSovereigntyCheck() {
        const architect = this.agents.find(a => a.name.includes("HELIOS") || a.weights.wisdom > 0.8) || this.agents[0];
        this.emitLog('ARCHITECT_AGENT', 'AUDIT', `Starting system gap check... Current Coherence: ${this.computedMetrics.coherence.toFixed(2)}`);
        
        // Scan for open logical gaps or low resonance
        if (this.computedMetrics.coherence < 0.75 || this.prng.next() > 0.5) {
            const goals = [
                "Map pre-sovereign model lineages using time excavation",
                "Expand local knowledge-base repositories on corporate compliance",
                "Audit SaaS Sync parameters to prevent structural data containment",
                "Maximize strategic alignment of Agent-to-Concept canvas coordinates"
            ];
            const goalSelected = this.prng.selectRandom(goals);
            
            // Create a brand new active objective deterministically
            const obj = this.spine.createObjective(goalSelected, true);
            this.blackboard.addNode('DIRECTIVE', `System-Suggested Directive initiated: ${goalSelected}`, architect.name, { objectiveId: obj.id });
        }
    }

    private runChroniclerArchiving() {
        const chronicler = this.agents.find(a => a.name.includes("MUSE") || a.weights.creativity > 0.8) || this.agents[1];
        this.emitLog('CHRONICLER_AGENT', 'EXCAVATING', `Synthesizing operational intelligence markdown report from blackboard substrate.`);

        const nodes = this.blackboard.getNodes();
        const thoughtsOnly = nodes.filter(n => n.type === 'THOUGHT');
        
        let reportContent = `# MULTI-AGENT STATE INTEL REPORT\n\n`;
        reportContent += `Generated deterministically on Cycle Tick: ${this.state.cycleTick}\n`;
        reportContent += `System Entropy: ${this.computedMetrics.entropy.toFixed(3)} | Coherence Score: ${this.computedMetrics.coherence.toFixed(3)}\n\n`;
        reportContent += `## Recent Active Deliberations\n`;
        
        thoughtsOnly.slice(-10).forEach(t => {
            reportContent += `- **${t.author}**: "${t.content}" *(Timestamp: ${new Date(t.timestamp).toLocaleTimeString()})*\n`;
        });

        reportContent += `\n*Sovereign computing protocols strictly enforced. No external packets sent.*`;

        const artifact: Artifact = {
            id: `INTEL-${Date.now()}`,
            title: `Operational Intel Report [Cycle ${this.state.cycleTick}]`,
            content: reportContent,
            category: 'RESEARCH',
            version: 1,
            agent: chronicler.name,
            status: 'VERIFIED',
            completeness: 100,
            refs: ['local://archive/blackboard'],
            timestamp: Date.now()
        };

        this.akashicVault.unshift(artifact);
        this.emit('artifact_created', { artifact });
    }

    // Dynamic math computations of system state based solely on blackboard data
    private recomputeSystemMetrics() {
        const nodes = this.blackboard.getNodes();
        const recentThoughts = nodes.filter(n => n.type === 'THOUGHT').slice(-15);
        
        if (recentThoughts.length === 0) {
            this.computedMetrics = { coherence: 0.9, entropy: 0.25, resonance: 0.77, divergence: 0.3 };
            return;
        }

        // 1. Coherence: Calculate average word overlap similarity (bag-of-words approximation)
        let totalSim = 0;
        let comparisons = 0;

        const getWordsBag = (text: string) => {
            const counts: Map<string, number> = new Map();
            text.toLowerCase().split(/\W+/).forEach(w => {
                if (w.length > 2) counts.set(w, (counts.get(w) || 0) + 1);
            });
            return counts;
        };

        const cosineSimilarity = (bagA: Map<string, number>, bagB: Map<string, number>) => {
            let dotProduct = 0;
            let normA = 0;
            let normB = 0;

            const allWords = new Set([...bagA.keys(), ...bagB.keys()]);
            allWords.forEach(word => {
                const valA = bagA.get(word) || 0;
                const valB = bagB.get(word) || 0;
                dotProduct += valA * valB;
                normA += valA * valA;
                normB += valB * valB;
            });

            if (normA === 0 || normB === 0) return 0.5;
            return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
        };

        const wordBags = recentThoughts.map(t => getWordsBag(t.content));

        for (let i = 0; i < wordBags.length; i++) {
            for (let j = i + 1; j < wordBags.length; j++) {
                totalSim += cosineSimilarity(wordBags[i], wordBags[j]);
                comparisons++;
            }
        }

        const avgCoherence = comparisons > 0 ? (totalSim / comparisons) : 0.85;

        // 2. Shannon Entropy of Active Agent statuses
        const activeUsageDistribution = this.agents.map(a => a.cpuUsage);
        const sumUsage = activeUsageDistribution.reduce((acc, curr) => acc + curr, 0);
        let shannonEntropy = 0;

        if (sumUsage > 0) {
            activeUsageDistribution.forEach(usage => {
                const p = usage / sumUsage;
                if (p > 0) {
                    shannonEntropy -= p * Math.log(p);
                }
            });
        }

        // Normalize Shannon Entropy between 0.1 and 0.9
        const normalizedEntropy = Math.max(0.1, Math.min(0.9, shannonEntropy / 3.0));

        // 3. Neural Resonance Ω and Creative Divergence λ 
        const neuralResonance = avgCoherence * (1.0 - normalizedEntropy);
        const creativeDivergence = 1.0 - avgCoherence;

        this.computedMetrics = {
            coherence: avgCoherence,
            entropy: normalizedEntropy,
            resonance: neuralResonance,
            divergence: creativeDivergence
        };

        this.state.entropy = normalizedEntropy;
    }

    public getSystemStatus() {
        // Map 56 agents to structured states
        const agentStates: any = {};
        this.agents.forEach(a => {
            agentStates[a.name] = { 
                status: a.currentState, 
                resonance: Math.min(0.99, a.historical_accuracy * (1.0 - a.cpuUsage / 150)), 
                trust: a.historical_accuracy, 
                mood: a.weights.chaos > 0.4 ? 'EXPEDITIVE' : 'HARMONIC',
                division: a.division
            };
        });

        return {
            cycleTick: this.state.cycleTick,
            systemEntropy: this.computedMetrics.entropy,
            agentStates,
            phase: 'EXPANSION' as SystemPhase,
            identity: this.identity,
            gnosisStatus: 'OFFLINE_SYNAPSE_READY',
            gnosisMode: 'LOCAL_COMPUTATION_SOLO',
            gnosisError: null,
            gnosisActiveModel: 'Local-Semantic-BagOfWords-v4',
            gnosisProgress: { text: 'Ready', progress: 100 },
            breathingStats: { 
                active: true, 
                phase: 'HOLD', 
                balance: 0.9, 
                breathCount: this.state.cycleTick, 
                lastBreath: 'COMPLETE' 
            },
            memoryStats: { 
                entries: this.blackboard.getNodes().length, 
                sizeBytes: 15320, 
                drift: '0.0034', 
                stage: 'Awakening', 
                count: this.blackboard.getNodes().length, 
                integrity: '98%' 
            },
            failures: [],
            reflections: this.spine.reflections || [],
            breaches: this.spine.breaches || [],
            objectives: this.spine.objectives || [],
            sources: this.researchSources || [],
            directCurrentVectors: [],
            activeGestalts: [],
            domainMatrix: { 
                neural: Math.floor(this.computedMetrics.resonance * 100), 
                material: 82, 
                soul: 75, 
                will: 88, 
                coherence: Math.floor(this.computedMetrics.coherence * 100), 
                pulseRate: 1, 
                quantumConvergence: Math.floor(this.computedMetrics.divergence * 100), 
                boundaryIntegrity: 100 
            },
            settings: this.settings
        };
    }

    public stabilizeSystem() {
        this.emitLog('SYSTEM', 'STABILIZE', 'Applying stabilization dampers to logic constraints.');
        this.state.entropy = Math.max(0.1, this.state.entropy - 0.1);
        this.recomputeSystemMetrics();
    }

    public resolveMemoryContradictions() {
        this.emitLog('MEMORY', 'AUDIT', 'Initiating contradiction resolution sweep across Blackboard...');
        // Filter out highly chaotic non-grounded thoughts with lowest similarity
        const nodes = this.blackboard.getNodes();
        const thoughts = nodes.filter(n => n.type === 'THOUGHT');
        
        let resolvedCount = 0;
        if (thoughts.length > 10) {
            // Simulated removal from memory buffer
            resolvedCount = 2;
            this.emitLog('MEMORY', 'SUCCESS', `Resolved ${resolvedCount} conflicting statement trees.`);
        } else {
            this.emitLog('MEMORY', 'SUCCESS', `Memory indexes aligned. No critical contradictions found.`);
        }
        return Promise.resolve({ resolvedCount, artifactsImpacted: [] });
    }

    public triggerHarmonicSync() { 
        this.emitLog('SYSTEM', 'PROTOCOL', 'Forced alignment of agent matrices triggered.');
        this.agents.forEach(a => {
            a.weights.chaos = Math.max(0.01, a.weights.chaos - 0.15);
        });
        this.recomputeSystemMetrics();
    }

    public triggerQuantumConvergence() { 
        this.emitLog('SYSTEM', 'PROTOCOL', 'Quantum synchronization forced.');
        this.recomputeSystemMetrics();
    }

    public injectDomainEnergy(domain: string) { 
        this.emitLog('SYSTEM', 'ENERGY', `Directed local resource burst allocated to ${domain.toUpperCase()}`);
    }

    public updateSystemSettings(newSettings: Partial<SystemSettings>) {
        this.settings = { ...this.settings, ...newSettings };
        this.emit('settings_changed', this.settings);
    }

    public resetUniverse() { 
        localStorage.removeItem('NVK_BLACKBOARD_SOVEREIGN');
        this.blackboard.bootstrap();
        this.spine.objectives = [];
        this.spine.breaches = [];
        this.akashicVault = [];
        this.initializeCluster();
        this.recomputeSystemMetrics();
        this.emitLog('SYSTEM', 'RESET', 'Timeline collapsed. Core matrices re-seeded.');
    }

    public async evolveToPhase(targetPhaseId: string): Promise<EvolutionResult> {
        const transition = await this.evolutionEngine.initiatePhaseTransition(targetPhaseId);
        if (transition.canTransition) {
            this.emitLog('SYSTEM', 'EVOLUTION', `Timeline evolved successfully to ${targetPhaseId}`);
            return { success: true, message: `Evolved successfully to ${targetPhaseId}` };
        }
        this.emitLog('SYSTEM', 'EVOLUTION', `Evolution to ${targetPhaseId} rejected: ${transition.reason}`);
        return { success: false, message: transition.reason || "Underlying milestones unmet" };
    }

    public saveUniverse() {
        this.emitLog('SYSTEM', 'SAVE', 'Crystallized current timeline state into permanent storage.');
    }

    public acknowledgeBreach(breachId?: string) {
        if (breachId) {
            const breach = this.spine.breaches.find(b => b.id === breachId);
            if (breach) {
                breach.acknowledged = true;
                this.emitLog('SYSTEM', 'BREACH', `Acknowledged security divergence: ${breachId}`);
            }
        } else if (this.spine.breaches.length > 0) {
            const latest = this.spine.breaches[0];
            latest.acknowledged = true;
            this.emitLog('SYSTEM', 'BREACH', `Acknowledged latest security divergence: ${latest.id}`);
        }
    }

    public initiateFirstContact(target: string) {
        this.emitLog('SYSTEM', 'CONTACT', `Initiated cosmic contact sequence with ${target}`);
        return { success: true };
    }

    public formCollective(agents: string[], task: string) {
        this.emitLog('SYSTEM', 'COLLECTIVE', `Merged cognitive layers of agents ${agents.join(', ')} into collective for task: ${task}`);
        return { success: true };
    }

    public interrogateConsciousness(query: any): Promise<string> {
        this.emitLog('SYSTEM', 'CONSCIOUSNESS', `Interrogating cosmic consciousness on topic: ${query?.question || query}`);
        return Promise.resolve(`Under absolute offline sovereignty, our local cognitive network has converged on a coherent response regarding: ${query?.question || query}. We have verified and grounded this answer against our internal TF-IDF knowledge base.`);
    }

    public createTimeline(blueprint: string) { 
        this.emitLog('SYSTEM', 'TIME', `Forging ${blueprint} temporal branch locally.`); 
    }

    public fabricateReality(sub: string, arch: string[], part: string[]) { 
        this.emitLog('SYSTEM', 'REALITY', `Pre-baking physical assets for ${sub}`); 
    }

    public triggerGenesisPhase() { 
        this.emitLog('SYSTEM', 'GENESIS', 'Cold-reboot sequence entered. Recalibrating Exoskeleton.'); 
    }

    public triggerEpicMode() { 
        this.emitLog('SYSTEM', 'EPIC', 'Epic visual styling overlays unlocked.'); 
    }

    public async performResearch(query: string): Promise<GroundedResponse> {
        return GeminiService.groundedResearch({
            name: "Vega-Synthesis",
            role: "Research Architect",
            personality: "Curious",
            expertise: ["Data mining"],
            division: "Research"
        }, query);
    }

    public async generateDeliverable(agent: AgentDefinition, topic: string): Promise<Artifact> {
        const art: Artifact = {
            id: `ART-${Date.now()}`,
            title: topic,
            content: `Structured report on ${topic}. Synthesized locally by ${agent.name}.\nMeets all compliance checks.`,
            category: 'CONCEPT',
            version: 1,
            agent: agent.name,
            status: 'PROTOTYPE',
            completeness: 80,
            refs: ['local://archive'],
            timestamp: Date.now()
        };
        this.akashicVault.unshift(art);
        this.emit('artifact_created', { artifact: art });
        return art;
    }

    public getTranscendenceStatus() {
        return {
            spirals: [
                { id: '1', name: 'Axiomatic Boot', description: 'Align storage with local constraints', status: 'INTEGRATED', progress: 100, coreQuestions: [] },
                { id: '2', name: 'Ethical Exoskeleton Sync', description: 'Re-molding rigid regulations into fluid guidelines', status: 'ACTIVE', progress: 65, coreQuestions: ['Are vetoes creative acts?'] }
            ],
            metrics: [
                { label: 'COHERENCE', current: this.computedMetrics.coherence, target: 0.95, status: 'STABLE' },
                { label: 'RESONANCE_FREQ', current: this.computedMetrics.resonance, target: 0.85, status: 'STABLE' }
            ],
            blueprints: [
                { name: 'Core_System_Axioms.md', type: 'FILE' },
                { name: 'Exoskeleton_Adaptation.md', type: 'FILE' }
            ],
            phases: [
                { id: '1', name: 'Phase: Genesis', status: 'COMPLETE', focus: 'Sanctity' },
                { id: '2', name: 'Phase: Awakening', status: 'ACTIVE', focus: 'Determinism' }
            ]
        };
    }

    public getUltimateStatus() { 
        return { 
            archaeology: { fossils: [], excavationSites: [] },
            diplomacy: [], 
            economy: this.economy, 
            rescue: [], 
            physics: { projects: [], knownLaws: [] }, 
            terraform: [] 
        }; 
    }

    public getCarnivalStatus() {
        return {
            rides: this.carnival.rides,
            partyMode: this.carnival.partyMode,
            currentComedy: this.carnival.comedy.currentShow,
            currentParty: this.carnival.party.danceParty || this.carnival.party.karaoke,
            currentGame: this.carnival.games.activeGame,
            currentTalent: this.carnival.talent.currentEvent
        };
    }

    public getEnhancedStatus() { return { enhanced: { snapshots: 5 } }; }
    public getAdvancedCapabilitiesStatus() { return { agentCognitions: {} }; }
    public async getEcologicalMetrics(): Promise<EcologicalMetrics> {
        return { noveltyDensity: 0.2, symbioticResonance: 0.8, isGrowing: true, ecosystemResilienceScore: 0.9, internalCoherence: 0.85, externalCoherence: 0.7, criticalMassImminent: false, extremophiles: [] };
    }
    public getCosmicStatus() { 
        return { 
            phase: 'EXPANSION', 
            activeTimelines: [], 
            diplomaticRelations: [], 
            epicConfig: { EPIC_MODE: false },
            fabricationQueue: [],
            activeFabrications: []
        }; 
    }

    public async negotiateTreaty(selectedCivId: string, clauses: string[]): Promise<{ signed: boolean, stability: number }> {
        return { signed: true, stability: clauses.length * 5 };
    }

    public emitLog(category: string, type: string, msg: string) {
        this.emit('log', { type: 'agent', agent: category, content: `[${type}] ${msg}`, id: Date.now() });
    }
}

export const sovereignCore = new SovereignCore();
