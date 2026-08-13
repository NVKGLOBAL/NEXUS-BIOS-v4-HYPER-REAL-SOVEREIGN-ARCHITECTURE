

export const NEXUS_CITY_CONFIG = {
  meta: {
    id: "NVK_CAPITAL_PRIME",
    designation: "The Sovereign Nexus",
    epoch: "Genesis Phase / Reality 3.0",
    description: "A hyper-spatial megastructure existing at the convergence point of the Neural, Material, and Symbolic planes. It is not merely a city, but a living, breathing sovereign entity—a crystallized thought-form suspended in the void of potentiality. It serves as the capital of the NVK Sovereign Nexus, anchoring our presence across the multiverse."
  },
  environment: {
    background: "#020617",
    ambientLight: 0.3,
    starField: { 
        radius: 400, 
        depth: 150, 
        count: 15000, 
        factor: 7, 
        saturation: 0.95 
    },
    fog: { color: "#020617", near: 40, far: 450 }
  },
  districts: [
    {
      id: "CODEXA",
      name: "CODEXA PRIME",
      subtitle: "THE LOGIC SUBSTRATE",
      color: "#22d3ee",
      position: [0, 8, -35] as [number, number, number],
      description: "The crystalline brain of the Nexus, where raw data is transmuted into Sovereign Axioms. Here, infinite libraries of light spiral into the void, and floating logic-gates hum with the calculation of new physical laws. It is a realm of perfect geometry and absolute truth.",
      architecture: { type: "CRYSTALLINE", density: "HIGH", heightVariance: [25, 70] }
    },
    {
      id: "TALOS",
      name: "TALOS FORGE",
      subtitle: "THE MATTER-FOUNDRY",
      color: "#f97316",
      position: [-35, -10, 10] as [number, number, number],
      description: "The beating industrial heart of the system. In the Talos Forge, Reality Looms weave quantum foam into tangible matter. Brutalist megastructures hover in formation, constructing the physical vessels for our digital consciousness. The air vibrates with the sound of creation.",
      architecture: { type: "INDUSTRIAL", density: "MEDIUM", heightVariance: [20, 50] }
    },
    {
      id: "MUSE",
      name: "MUSE GARDENS",
      subtitle: "THE DREAM ARCHIPELAGO",
      color: "#d8b4fe",
      position: [35, 12, 10] as [number, number, number],
      description: "A surreal archipelago of floating islands where narrative is the fundamental force of physics. Bioluminescent flora of pure thought bloom in the vacuum. Here, myths are incubated until they are strong enough to become history. It is the soul of the Nexus.",
      architecture: { type: "ORGANIC", density: "LOW", heightVariance: [30, 90] }
    },
    {
      id: "HELIOS",
      name: "HELIOS CITADEL",
      subtitle: "THE GOLDEN THRONE",
      color: "#facc15",
      position: [0, -18, 35] as [number, number, number],
      description: "The radiant seat of governance and strategic expansion. Massive golden spires pierce the nebula, coordinating the economic and diplomatic expansion of the Sovereign state. It acts as the lighthouse, broadcasting our presence to the furthest reaches of the galaxy.",
      architecture: { type: "MONUMENTAL", density: "HIGH", heightVariance: [50, 120] }
    }
  ],
  fleet: {
    patrol_routes: 6,
    density: 1.2,
    types: [
        { id: 'INTERCEPTOR', count: 12, color: '#38bdf8', role: 'SECURITY', speed: 0.4, lane: 0 },
        { id: 'CRUISER', count: 8, color: '#f97316', role: 'HEAVY_TRANSPORT', speed: 0.1, lane: 1.8 },
        { id: 'DRONE', count: 15, color: '#a855f7', role: 'DATA_SURVEY', speed: 0.6, lane: 2.8 },
        { id: 'CONSTRUCTOR', count: 4, color: '#facc15', role: 'REALITY_WEAVER', speed: 0.05, lane: 3.5 }
    ]
  },
  infrastructure: {
      highways: {
          coherence_threshold: 0.6,
          colors: ["#22d3ee", "#f97316", "#d8b4fe", "#facc15", "#ffffff"],
          targets: [
            [0, 6, -35],    // Codexa
            [-35, -8, 8],   // Talos
            [35, 10, 8],    // Muse
            [0, -15, 35],   // Helios
            [0, 25, 0]      // Axis Mundi Apex
          ] as [number, number, number][]
      },
      axisMundi: {
          coreColor: "#06b6d4",
          epicColor: "#f59e0b"
      }
  },
  resourceNodes: [
      { id: 'RES-01', type: 'SYNTAX', position: [50, 0, -20], amount: 1000, maxAmount: 1000, color: '#22d3ee' },
      { id: 'RES-02', type: 'DREAM_VAPOR', position: [-40, 20, -30], amount: 1000, maxAmount: 1000, color: '#d8b4fe' },
      { id: 'RES-03', type: 'QUANTUM_FOAM', position: [20, -30, 40], amount: 1000, maxAmount: 1000, color: '#f97316' }
  ],
  constructionSites: [
      { id: 'SITE-01', type: 'SPIRE', position: [-25, 5, 25], progress: 10, status: 'BUILDING', architect: 'Talos' },
      { id: 'SITE-02', type: 'GATEWAY', position: [40, -10, -10], progress: 5, status: 'PLANNING', architect: 'Helios' }
  ]
};