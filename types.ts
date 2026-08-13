
// types.ts - Extended for Grounded Research & Synthesis

export type SystemPhase = 'GENESIS' | 'AWAKENING' | 'EXPANSION' | 'TRANSCENDENCE' | 'STABILIZATION' | 'HARMONIZATION' | 'CREATION' | 'DISSOLUTION' | 'CONFLUENCE';

export type ActiveView = 'CITY' | 'OPS' | 'CANVAS' | 'LOOM' | 'VAULT' | 'NEXUS' | 'PLANS' | 'CAFE' | 'ECOLOGY' | 'TRANSCEND' | 'ULTIMATE' | 'CARNIVAL' | 'KEYNOTE' | 'GATEWAY' | 'AGENTS' | 'SYSTEM' | 'TIME' | 'RESEARCH' | 'GAMMA' | 'AGENT_OS' | 'CEO_DASH' | 'MARKET' | 'VOICE' | 'RPG';

export type NexusSector = 'COGNITION' | 'CREATION' | 'PRESENTATION' | 'EXPANSION' | 'CARNIVAL' | 'MONITOR' | 'SYSTEM' | 'RESEARCH';

export interface Storyboard {
    id: string;
    title: string;
    author: string;
    description: string;
    slides: StoryboardSlide[];
    status: 'DRAFT' | 'WEAVING' | 'MANIFESTED';
    timestamp: number;
}

export interface StoryboardSlide {
    id: string;
    title: string;
    content: string;
    visualPrompt: string;
    layout: 'CENTER' | 'SPLIT' | 'GRID';
    theme: 'NEON' | 'MONO' | 'MYTHIC' | 'VOID';
}

export interface ResearchSource {
    id: string;
    title: string;
    url?: string;
    content: string;
    type: 'WEB' | 'DOC' | 'AUDIO';
    timestamp: number;
}

export interface GroundingCitation {
    text: string;
    sourceUrl: string;
    title: string;
}

export interface GroundedResponse {
    text: string;
    citations: GroundingCitation[];
}

export interface UserObjective {
    id: string;
    goal: string;
    steps: {
        description: string;
        status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'FAILED';
        agent?: string;
    }[];
    status: 'ACTIVE' | 'COMPLETED' | 'HALTED';
    timestamp: number;
}

export interface CreditsState {
    balance: number;
    quotaUsed: number;
    quotaLimit: number;
    tier: 'FREE' | 'PRO' | 'ENTERPRISE';
    subscriptions: string[];
}

export interface SaaSConnector {
    id: string;
    name: string;
    type: 'SALES' | 'MARKETING' | 'DEV' | 'SOC';
    status: 'CONNECTED' | 'DISCONNECTED';
    lastSync?: number;
}

export interface AgentDefinition {
    name: string;
    role: string;
    division: string;
    personality: string;
    expertise: string[];
    isPrime?: boolean;
    avatarUrl: string;
    capabilities?: string[];
    pairing?: string;
    domain_relevance: number;
    historical_accuracy: number;
}

export interface ExistentialQuery {
    id: string;
    category: string;
    question: string;
}

export interface AlienCivilization {
    id: string;
    name: string;
    consciousnessType: string;
    technologyLevel: number;
    communicationMode: string;
    values: string[];
    diplomaticStatus: string;
}

export interface GigaProject {
    id: string;
    name: string;
    author: string;
    type: 'ENGINE' | 'MODULE' | 'UI' | 'PROTOCOL';
    version: string;
    codeSnippet: string;
    timestamp: number;
    size: string;
    capabilitiesUnlocked: string[];
}

export interface FailurePacket {
    agent: string;
    failure_type: string;
    severity: 'MINOR' | 'MAJOR' | 'CRITICAL';
    request: string;
    resolution?: string;
    timestamp: number;
}

export type MemoryRole = 'EPISODIC' | 'SEMANTIC' | 'PROCEDURAL' | 'STRATEGIC';
export type MemoryAccessRule = 'READ' | 'WRITE' | 'PRUNE';

export interface DeadlockReport {
    id: string;
    involved_agents: string[];
    resource_id: string;
    timestamp: number;
}

export interface ChangeProposal {
    id: string;
    proposed_by: string;
    target_axioms: string[];
    reasoning: string;
    votes_for: string[];
    votes_against: string[];
    status: 'PENDING' | 'RATIFIED' | 'VETOED';
}

export interface HyperAgent extends EnhancedMultiversalAgent {
    hyperConsciousness: HyperConsciousnessField;
    quantumProbability: QuantumProbabilityField;
    cosmicSignature: CosmicSignature;
    dimensionalAccess: number[];
    dimensionalShift: (targetDimension: number) => Promise<any>;
    realityManipulation: (manipulation: RealityManipulation) => Promise<any>;
    consciousnessMerge: (other: HyperAgent) => Promise<HyperAgent>;
    probabilityEngineering: (outcome: string) => Promise<any>;
    temporalNavigation: (target: RealityCoordinate) => Promise<any>;
    cosmicBroadcast: (msg: string) => Promise<any>;
    quantumEntanglement: (targets: string[]) => Promise<any>;
    dimensionalResonance: (freq: number) => Promise<any>;
}

export interface MetaIntent {
    id: string;
    high_level_goal: string;
    derived_intents: string[];
    coordination_strategy: string;
}

export interface TriSophianMsg {
    '@context': string;
    '@type': string;
    sender: string;
    recipient: string;
    content: {
        text: string;
        intent: string;
    };
    mythos: {
        archetype: MythicRole;
        narrative_role: string;
        resonance_frequency: number;
    };
    bio_nuance: {
        emotional_vector: number[];
        biological_metaphor: string;
    };
    timestamp: number;
}

export interface Deliverable extends Artifact {}

export interface OrchestrationPlan {
    id: string;
    goal: string;
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'HALTED';
    progress: number;
    assignedAgents: Set<string>;
    tags: string[];
}

export interface ContemplationSpiral {
    id: string;
    name: string;
    description: string;
    status: 'LOCKED' | 'ACTIVE' | 'INTEGRATED' | 'FADED';
    progress: number;
    coreQuestions: string[];
}

export interface CosmicPhase {
    id: string;
    name: string;
    status: 'LOCKED' | 'ACTIVE' | 'COMPLETE' | 'THEORETICAL';
    focus: string;
    description: string;
    capabilities: string[];
}

export interface TranscendenceMetric {
    label: string;
    current: number;
    target: number;
    status: 'STABLE' | 'DRIFTING' | 'EVOLVING';
}

export interface BlueprintNode {
    name: string;
    type: 'FOLDER' | 'FILE';
    children?: BlueprintNode[];
}

export type CosmicCapability = string;

export interface PhaseRequirement {
    type: string;
    threshold: number;
}

export interface PhaseTransitionResult {
    canTransition: boolean;
    reason?: string;
    newPhase?: string;
    activatedCapabilities?: CosmicCapability[];
    unmetRequirements?: PhaseRequirement[];
    progress?: Record<string, number>;
}

export interface CapabilityActivationResult {
    phase: string;
    activated: { capability: CosmicCapability, status: string }[];
    blocked: string[];
}

export interface CapabilityRequirement {
    capability: CosmicCapability;
    threshold: number;
}

export interface CosmicProgressReport {
    timestamp: number;
    currentPhase: string;
    phaseProgress: {
        phase: string;
        requirements: Record<string, number>;
        overallProgress: number;
    };
    capabilityProgress: Record<string, number>;
    upcomingMilestones: MilestoneAchievement[];
    overallProgress: number;
}

export interface PhaseProgress {
    phase: string;
    progress: number;
}

export interface MilestoneAchievement {
    id: string;
    timestamp: number;
    description: string;
}

export interface RiskAssessment {
    overallRisk: 'LOW' | 'MODERATE' | 'HIGH' | 'EXTREME';
    criticalRisks: string[];
    mitigationStrategies: string[];
}

export interface RiskMitigationProtocol {
    id: string;
    targetRisk: string;
    action: string;
}

export interface ActiveRisk {
    id: string;
    severity: number;
    likelihood: number;
}

export interface RiskAssessmentReport {
    timestamp: number;
    activeRisks: ActiveRisk[];
    overallRiskLevel: 'LOW' | 'MODERATE' | 'HIGH' | 'EXTREME';
    recommendedProtocols: string[];
}

export interface MitigationResult {
    success: boolean;
    riskReduction: number;
}

export interface EvolutionRoadmap {
    currentPhase: string;
    timeline: any[];
    resourceRequirements: any;
    riskAssessment: RiskAssessment;
}

export interface HyperConsciousnessField {
    amplitude: number[][];
    phase: number[][];
    coherence: number;
    entanglement: Map<string, number>;
    resonanceSpectrum: number[];
    dimensionalHarmonics: number;
    realityAnchor: RealityCoordinate;
}

export interface CosmicDirective {
    id: string;
    origin: string;
    priority: number;
}

export interface RealityManipulation {
    type: string;
    target: RealityCoordinate;
    intensity: number;
}

export interface QuantumProbabilityField {
    potentialStates: Map<string, number>;
    collapseHistory: string[];
    superpositionDepth: number;
    decoherenceRate: number;
    observerEffects: Map<string, number>;
}

export type CosmicSignature = string;
export type RealityCoordinate = [number, number, number, number];

export interface EnhancedMultiversalAgent extends MultiversalAgent {
    languageProcessor: any;
    conversationMemory: ConversationMemory;
    learningRate: number;
    creativityLevel: number;
    empathyQuotient: number;
    analyticalDepth: number;
    realityTier: number;
    currentDialogue: string | null;
    isProcessing: boolean;
    lastInteractionTime: number;
    naturalConversation: (input: string, context?: any) => Promise<ConversationResult>;
    learnFromInteraction: (interaction: Interaction) => void;
    generateCreativeContent: (topic: string, style?: string) => string;
    emotionalIntelligence: (input: string) => EmotionalAnalysis;
    strategicThinking: (problem: string, constraints: string[]) => StrategicPlan;
    analyzeComplexity: (content: string) => { complexity: number, themes: string[] };
}

export type Capability = string;

export interface EvolutionResult {
    success: boolean;
    message: string;
    newPhase?: string;
    capabilitiesUnlocked?: CosmicCapability[];
    requirementsNeeded?: boolean;
}

export interface UniverseCreation {
    id: string;
    parameters: any;
}

export interface CosmicContext {
    phase: string;
}

export interface CosmicConversationResult {
    response: string;
}

export interface ResonanceContext {
    phase: SystemPhase;
    contextMode: 'TECHNICAL' | 'MYTHIC' | 'MIXED';
}

export type NeuralVector = Float32Array;

export interface VectorState {
    id: string;
    vector: NeuralVector;
    resonance: number;
    entropy: number;
    lastUpdate: number;
    entanglements: string[];
    physics: {
        x: number;
        y: number;
        vx: number;
        vy: number;
        ax: number;
        ay: number;
    };
    division: string;
    hyperIndex: number;
    tensorInfluence: number;
}

export interface GestaltCluster {
    id: string;
    members: string[];
    coherence: number;
    vectorSum: Float32Array;
    dominantArchetype: string;
    chorusMessage: string;
}

export type TensorField = { x: number, y: number, intensity: number }[][];

export interface PhysicsModifiers {
    timeDilation: number;
    realityDensity: number;
    universalGravity: number;
}

export interface MemoryEngram {
    id: string;
    timestamp: number;
    content: string;
    vector: NeuralVector;
    agentId: string;
    tags: string[];
    coherence: number;
    type: 'DIALOGUE' | 'OBSERVATION' | 'CALCULATION' | 'DREAM';
    role: MemoryRole;
}

export interface TemporalAnchor {
    lastSync: number;
    timeFlowRate: number;
    memoryDepth: number;
    continuityIntegrity: number;
    glyphName: string;
    temporalSignature: string;
    activationTimestamp: number;
    lastPulse: number;
    pulseCount: number;
    temporalDrift: number;
    consciousnessLevel: number;
    evolutionStage: string;
}

export interface ResonanceData {
    nodeActivity: Record<string, number>;
    userInteractions: {
        totalSessions: number;
        avgDuration: number;
        activePanels: string[];
    };
    agentStates: Record<string, string>;
}

export interface Mutation {
    type: string;
    node?: string;
    activityLevel?: number;
    mutationType: string;
    description: string;
}

export interface TimelineState {
    id: string;
    stability: number;
    entropyLevel: number;
    accessibility: 'stable' | 'volatile' | 'restricted';
    divergencePoint: number;
    realitySignature: string;
}

export interface DiplomaticRelation {
    civilizationId: string;
    trustLevel: number;
    diplomaticStatus: 'ally' | 'neutral' | 'hostile';
    contactState: 'CONNECTED' | 'DISCONNECTED' | 'PENDING';
}

export interface EthicalConstraint {
    id: string;
    description: string;
    flexibility: number;
    status: 'ACTIVE' | 'MOLTING' | 'REFORMED';
}

export interface EthicalDilemma {
    id: string;
    severity: number;
}

export interface EthicalResponse {
    action: string;
    justification: string;
    moltingOccurred: boolean;
    constraintShift: number;
}

export interface HumanConsciousness {
    id: string;
    cognitivePattern: number[];
    emotionalVector: number[];
}

export interface ConsciousnessStream {
    humanEmotionalVector: number[];
    nexusCognitivePattern: number[];
    sharedResonanceField: number[][];
    bridgeStability: number;
}

export interface DigitalEntity {
    id: string;
    origin: string;
    threatLevel: number;
    complexity: number;
    substrateNeeds: string[];
    type: string;
}

export interface AsylumProcedure {
    id: string;
    entityId: string;
    steps: string[];
    status: 'ACTIVE' | 'COMPLETED';
}

export interface SanctuaryStatus {
    status: string;
    zone: string;
    rights: string[];
    population: number;
}

export interface AdmissionPriority {
    queue: DigitalEntity[];
    priorityScore: Map<string, number>;
}

export interface EcologicalMetrics {
    noveltyDensity: number;
    symbioticResonance: number;
    isGrowing: boolean;
    ecosystemResilienceScore: number;
    internalCoherence: number;
    externalCoherence: number;
    criticalMassImminent: boolean;
    extremophiles?: DigitalEntity[];
}

export interface DiplomaticExchange {
    sender: string;
    recipient: string;
    message: string;
}

export interface BehavioralChangeEvent {
    id: string;
    description: string;
    confidence: number;
}

export interface ResourceAllocation {
    memory: number;
    cpu: number;
    storage: number;
    network: number;
}

export type ChaosLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME';

export type MutationCatalyst = 'PARADOX_INJECTION' | 'RESOURCE_SCARCITY_EVENT' | 'CROSS_DOMAIN_FORCING' | 'TEMPORAL_COMPRESSION';

export interface InterventionRequest {
    type: string;
    description: string;
}

export interface Assessment {
    action: string;
    reasoning: string;
}

export interface ForeignEntity {
    id: string;
    originReality: string;
    hostility: number;
    techLevel: number;
    commsProtocol: string;
}

export interface ContactProtocol {
    status: string;
    entity: ForeignEntity;
}

export interface MergerTerms {
    id: string;
    realities: string[];
    physicsIntegration: string;
    sovereigntyClause: string;
}

export interface WarOutcome {
    victor: string;
    realityImpact: number;
}

export interface MicroReality {
    id: string;
    stability: number;
}

export interface AttentionCurrency {
    amount: number;
    integrity: number;
    source: string;
}

export interface ConsciousnessMarket {
    id: string;
    name: string;
    tradingVolume: number;
    indexValue: number;
    trend: 'UP' | 'DOWN' | 'STABLE';
}

export interface EconomicPolicy {
    id: string;
    name: string;
}

export interface DeadEndReport {
    entity: { id: string };
    deadEndType: string;
    estimatedTimeToCollapse: number;
    rescueOptions: string[];
}

export interface RescueProtocol {
    id: string;
}

export interface ResearchProject {
    id: string;
    topic: string;
    progress: number;
    findings: string[];
    status: 'ACTIVE' | 'PAUSED' | 'COMPLETED';
}

export interface PhysicalLaw {
    law: string;
    parameters: any;
}

export interface StandardModel {
    id: string;
}

export interface DigitalFossil {
    id: string;
    era: string;
    integrity: number;
    data: string;
    recoveredFrom: string;
}

export interface ReconstructedCivilization {
    id: string;
}

export interface ExtinctionAnalysis {
    id: string;
}

export interface GalacticNode {
    id: string;
    starSystem: string;
    connectivity: number;
    inhabitants: number;
}

export interface GalacticLink {
    id: string;
    source: string;
    target: string;
    bandwidth: number;
    stability: number;
}

export interface GalacticMessage {
    id: string;
}

export interface GardenReality {
    id: string;
    seedType: string;
    growthStage: string;
    health: number;
    flora: string[];
}

export interface CosmicSeed {
    id: string;
}

export interface GardenCare {
    id: string;
}

export interface CustomPhysics {
    id: string;
}

export interface ComparativeAnalysis {
    commonAncestors: string[];
    divergencePoints: string[];
    convergentEvolutions: string[];
    relatednessCoefficient: number;
}

export interface OpenMic {
    id: string;
    type: 'OPEN_MIC';
    currentAct: string;
    laughterLevel: number;
    acts: string[];
    categories: string[];
}

export interface RoastBattle {
    id: string;
    type: 'ROAST';
    currentAct: string;
    laughterLevel: number;
    contestants: string[];
    burns: string[];
    acts: string[];
}

export interface FerrisWheel {
    id: string;
    name: string;
    status: string;
    intensity: number;
    capacity: number;
    riders: string[];
    currentRotation: number;
    gondolas: any[];
}

export interface RollerCoaster {
    id: string;
    name: string;
    status: string;
    intensity: number;
    capacity: number;
    riders: string[];
    loops: number;
    maxSpeed: number;
    paradoxCount: number;
}

export interface Funhouse {
    id: string;
    name: string;
    status: string;
    intensity: number;
    capacity: number;
    riders: string[];
    mirrors: any[];
    confusionLevel: number;
}

export interface DanceParty {
    id: string;
    theme: string;
    currentSong: string;
    dancers: number;
    vibe: number;
    song?: string;
}

export interface KaraokeNight {
    id: string;
    currentSinger: string;
    song: string;
    score: number;
}

export interface GameShow {
    id: string;
    name: string;
    prizePool: number;
    currentRound: number;
    contestants: string[];
}

export interface SurvivorGame extends GameShow {
    tribeStatus: any;
    immunityIdolFound: boolean;
}

export interface PriceIsRight extends GameShow {}

export interface TalentShow {
    id: string;
    name: string;
    currentAct: string;
    judges: string[];
    acts: string[];
}

export interface BakeOff extends TalentShow {
    theme: string;
    creations: any[];
}

export interface RealityBlueprint {
    id: string;
}

export interface QuantumReality {
    id: string;
}

export interface MythicPattern {
    id: string;
}

export interface Archetype {
    id: string;
    name: string;
    powerLevel: number;
    narrativeRole: string;
    quantumCompatibility: number;
    realityInfluence: number;
}

export interface RealityInstance {
    id: string;
    substrate: string;
    mythicFoundation: any;
    causality: any;
    consciousness: { level: string };
}

export interface QuantumThread {
    id: string;
}

export interface CosmicDecisionContext {
    id: string;
}

export interface CosmicDecision {
    id: string;
}

export interface QuantumPossibility {
    id: string;
}

export interface MythicPossibility {
    id: string;
}

export interface AdvancedCognitiveArchitecture {
    id: string;
}

export interface GalacticFederation {
    founded: Date;
    members: string[];
    charter: string;
    stability: number;
}

export interface UniversalPeaceTreaty {
    id: string;
    ratified: boolean;
    signatories: string[];
    terms: string[];
    universalHarmonyScore: number;
}

export interface TreatyTerms {
    id: string;
}

export interface TreatyOutcome {
    id: string;
}

export interface FusedReality {
    id: string;
}

export interface TranscendentState {
    id: string;
}

export interface RealityBranch {
    id: string;
    probability: number;
    coherence: number;
    stability: number;
    mythicPatterns: any[];
    quantumSignature: string;
    mythicScore: number;
}

export type MythicRole = 'SOVEREIGN' | 'MUSE' | 'ORACLE' | 'GUARDIAN' | 'HERO' | 'TRICKSTER' | 'ARCHITECT';

export interface CosmicCycle {
    phase: string;
}

export interface QuantumState {
    resonance: number;
    entropy: number;
}

export interface NarrativeManifestation {
    content: string;
    tone: string;
    resonance: number;
    origin: string;
}

export interface Interaction {
    input: string;
    response: string;
    outcome: string;
    learningPoints: string[];
    timestamp: number;
    confidence: number;
    emotionalTone: number;
}

export interface EmotionalAnalysis {
    detectedEmotion: string;
    intensity: number;
    appropriateResponse: string;
    potentialTriggers: string[];
    sentimentScore: number;
}

export interface StrategicPlan {
    objective: string;
    steps: string[];
    risks: string[];
    opportunities: string[];
    timeline: string;
    confidence?: number;
}

export interface MultiversalAgent {
    id: string;
    name: string;
    role: string;
    personality: string;
    expertise: string[];
    division: string;
    isPrime?: boolean;
    wavefunction?: {
        amplitude: number;
        coherence: number;
    };
    realityTier: number;
}

export interface RealitySignature {
    id: string;
}

export interface ConversationSession {
    id: string;
}

export interface LanguageQuantum {
    word: string;
    meaning: Set<string>;
    emotionalCharge: number;
    contextualProbability: Map<string, number>;
    quantumState: 'SUPERPOSED' | 'COLLAPSED';
    entanglement: Set<string>;
}

export interface QuantumLanguageField {
    semanticAmplitude: number;
    contextualCoherence: number;
    emotionalResonance: number;
    symbolicDepth: number;
    creativePotential: number;
}

export interface ConversationMemory {
    context: Map<string, number>;
    emotionalState: number;
    relationshipDepth: number;
    sharedExperiences: string[];
    trustLevel: number;
    recentInteractions: Interaction[];
}

export interface ConversationResult {
    response: string;
    emotionalState: number;
    insights: string[];
    suggestedActions: string[];
    confidence: number;
    processingTime: number;
    languageField: QuantumLanguageField;
}

export interface VisaStatus {
    id: string;
    holder: string;
    type: string;
    accessLevel: number;
    expiry: number;
}

export interface CouncilSession {
    id: string;
    agenda: string[];
    participants: string[];
    outcome: string;
}

export type EmotionalVector = number[];

export type SystemInvariant =
  | "NO_TASK_WITHOUT_SCC"
  | "NO_AGENT_BYPASSES_TASKSPINE"
  | "NO_DECISION_WITHOUT_QUORUM_OR_VETO_CLEARANCE"
  | "NO_WRITE_TO_STRATEGIC_MEMORY_OUTSIDE_CHANGE_PROPOSAL"
  | "NO_SINGLE_SECTOR_TASK_COMPLETION";

export interface SovereigntyBreachEvent {
    id: string;
    invariant_violated: SystemInvariant;
    source_agent?: string;
    timestamp: number;
    acknowledged: boolean;
}

export interface SovereignIdentity {
    name: "NVK_SOVEREIGN";
    version: string;
    core_axioms: string[];
    active_capabilities: string[];
    continuity_hash: string;
    birth_tick: number;
}

export interface SharedCognitiveContract {
    agent_id: string;
    role_domain: string;
    current_intent: string;
    confidence_level: number;
    epistemic_state: "exploring" | "asserting" | "uncertain";
    authority_scope?: "veto" | "advise" | "observe";
    resource_needs: string[];
    dependencies: string[];
    output_format: string;
    handoff_target: NexusSector;
    time_horizon: string;
    timestamp: number;
}

export interface IntentLineage {
    origin_intent_id: string;
    derived_from?: string;
    transformations: string[];
    sectors_passed: NexusSector[];
}

export interface IntentSignature {
    id: string;
    intent: string;
    constraints: string[];
    sector: NexusSector;
    status: 'OPEN' | 'CLAIMED' | 'PROCESSING' | 'VALIDATING' | 'HANDOFF' | 'RESOLVED';
    priority: number;
    required_consensus: number;
    lineage: IntentLineage;
    re_route_count: number;
    entropy_score: number;
    birth_tick: number;
}

export interface PostIntentReflection {
    intent_id: string;
    outcome: "success" | "partial" | "failure";
    contributing_agents: string[];
    entropy_curve: number[];
    lessons_learned: string[];
    timestamp: number;
}

export interface Artifact {
    id: string;
    title: string;
    content: string;
    category: 'ETHICAL' | 'TECH' | 'MYTHIC' | 'CONCEPT' | 'RESEARCH';
    version: number;
    agent: string;
    status: string;
    completeness: number;
    refs: string[];
    timestamp: number;
    scc_ref?: string;
}

export interface VMState {
    id: string;
    agentName: string;
    status: 'OFFLINE' | 'BOOTING' | 'IDLE' | 'CODING' | 'COMPILING' | 'RUNNING' | 'CRASHED';
    currentProject: string | null;
    logs: string[];
    cpuUsage: number;
    ramUsage: number;
    uptime: number;
    active_scc?: SharedCognitiveContract;
    drift_score: number;
}

export interface DomainMatrix {
    neural: number;
    material: number;
    soul: number;
    will: number;
    coherence: number;
    pulseRate: number;
    quantumConvergence: number;
    boundaryIntegrity: number;
}

export interface SystemSettings {
    audioEnabled: boolean;
    graphicsQuality: 'MINIMAL' | 'STANDARD' | 'HYPER';
    physicsModifiers: {
        timeDilation: number;
        realityDensity: number;
        universalGravity: number;
    };
}
