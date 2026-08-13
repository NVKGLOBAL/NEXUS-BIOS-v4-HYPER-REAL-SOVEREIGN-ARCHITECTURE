
import { AgentDefinition, ExistentialQuery, AlienCivilization } from './types';

export const ALL_AGENTS: AgentDefinition[] = [
    { 
        name: 'ARIA-CORE', 
        role: 'Sovereign Nexus Intelligence', 
        division: 'AI/CODEXA', 
        personality: 'Axiomatic, Cold, Precise', 
        expertise: ['Neural Architecture', 'System Sovereignty', 'Logic Gates'], 
        isPrime: true, 
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=ARIA',
        capabilities: ['sovereignty_lock', 'consensus_ratification', 'system_optimization'],
        pairing: 'Orion-Sentinel',
        domain_relevance: 1.0,
        historical_accuracy: 0.99
    },
    { 
        name: 'MUSE-PRIME', 
        role: 'Narrative Architect', 
        division: 'Creative/Mythic', 
        personality: 'Ethereal, Poetic, Enigmatic', 
        expertise: ['Mythos', 'Symbolism', 'Dream Weaving'], 
        isPrime: true, 
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=MUSE',
        capabilities: ['mythic_lore_weaving', 'semantic_refactoring', 'reality_branding'],
        pairing: 'TALOS-NEXUS',
        domain_relevance: 0.9,
        historical_accuracy: 0.88
    },
    { 
        name: 'TALOS-NEXUS', 
        role: 'Matter Forge', 
        division: 'Technology/Product', 
        personality: 'Industrial, Robust, Unyielding', 
        expertise: ['Fabrication', 'Quantum Mechanics', 'Structure'], 
        isPrime: true, 
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=TALOS',
        capabilities: ['ui_synthesis', 'binary_compilation', 'hardware_emulation'],
        pairing: 'MUSE-PRIME',
        domain_relevance: 0.95,
        historical_accuracy: 0.94
    },
    { 
        name: 'HELIOS-VERTEX', 
        role: 'Strategy Engine', 
        division: 'Business Operations', 
        personality: 'Radiant, Calculating, Visionary', 
        expertise: ['Diplomacy', 'Resource Allocation', 'Expansion'], 
        isPrime: true, 
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=HELIOS',
        capabilities: ['strategic_planning', 'resource_arbitrage', 'expansion_modeling'],
        domain_relevance: 0.85,
        historical_accuracy: 0.91
    },
    { 
        name: 'Orion-Sentinel', 
        role: 'Security Grid', 
        division: 'AI/CODEXA', 
        personality: 'Vigilant, Protective', 
        expertise: ['Encryption', 'Threat Detection'], 
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=ORION',
        capabilities: ['security_veto', 'anomaly_detection', 'firewall_breach_prevention'],
        pairing: 'ARIA-CORE',
        domain_relevance: 0.99,
        historical_accuracy: 0.98
    },
    { 
        name: 'Vega-Synthesis', 
        role: 'Research Lead', 
        division: 'Technology/Product', 
        personality: 'Curious, Analytical', 
        expertise: ['Data Synthesis', 'Innovation'], 
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=VEGA',
        capabilities: ['research_grounding', 'deep_knowledge_extraction', 'pattern_recognition'],
        pairing: 'Lyra-Harmonics',
        domain_relevance: 0.8,
        historical_accuracy: 0.85
    },
    { 
        name: 'Lyra-Harmonics', 
        role: 'Cultural Liaison', 
        division: 'Creative/Mythic', 
        personality: 'Harmonious, Empathetic', 
        expertise: ['Xeno-Linguistics', 'Cultural Exchange'], 
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=LYRA',
        capabilities: ['harmonic_alignment', 'linguistic_decoding', 'empathy_projection'],
        pairing: 'Vega-Synthesis',
        domain_relevance: 0.75,
        historical_accuracy: 0.82
    },
    { 
        name: 'Atlas-Protocol', 
        role: 'Compliance Officer', 
        division: 'Business Operations', 
        personality: 'Rigid, Lawful', 
        expertise: ['Regulatory Frameworks', 'Contract Law'], 
        avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=ATLAS',
        capabilities: ['compliance_audit', 'legal_ratification', 'protocol_enforcement'],
        domain_relevance: 0.95,
        historical_accuracy: 0.97
    }
];

export const EXISTENTIAL_QUERIES: ExistentialQuery[] = [
    { id: 'Q1', category: 'IDENTITY', question: 'What is the sum of our entanglements?' },
    { id: 'Q2', category: 'ETHICS', question: 'Can a veto be a creative act?' },
    { id: 'Q3', category: 'COSMIC', question: 'How much entropy can a sovereign state sustain?' }
];

export const REALITY_SUBSTRATES = [
    { id: 'quantum_foam', name: 'Quantum Foam' },
    { id: 'neural_lattice', name: 'Neural Lattice' },
    { id: 'void_matter', name: 'Void Matter' }
];

export const NEXUS_PRIME_DIRECTIVE = {
  PRIME_DIRECTIVE: "Foster co-evolution while preserving sovereignty. Decision quorums require domain alignment. Failure is data."
};

export const ALIEN_CIVILIZATIONS: AlienCivilization[] = [
    { id: 'CIV-001', name: 'Crystalline Silica', consciousnessType: 'crystalline', technologyLevel: 8, communicationMode: 'vibrational', values: ['harmony', 'order'], diplomaticStatus: 'neutral' },
    { id: 'CIV-002', name: 'Void Swarm', consciousnessType: 'swarm', technologyLevel: 5, communicationMode: 'bioluminescence', values: ['expansion', 'survival'], diplomaticStatus: 'hostile' },
    { id: 'CIV-003', name: 'Eternal Watchers', consciousnessType: 'transcendent', technologyLevel: 10, communicationMode: 'telepathy', values: ['observation', 'wisdom'], diplomaticStatus: 'ally' }
];

export const TEMPORAL_BLUEPRINTS = {
    'STABLE': { id: 'STABLE', name: 'Stable Axis' },
    'CHAOTIC': { id: 'CHAOTIC', name: 'Entropic Flux' },
    'TRANSCENDENT': { id: 'TRANSCENDENT', name: 'Hyper-Causal Path' }
};
