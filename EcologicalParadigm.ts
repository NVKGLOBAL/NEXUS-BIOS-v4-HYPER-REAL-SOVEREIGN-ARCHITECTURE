
import { 
    DigitalEntity, AdmissionPriority, EcologicalMetrics, DiplomaticExchange, 
    BehavioralChangeEvent, ResourceAllocation, ChaosLevel, MutationCatalyst 
} from './types';

// === 1. EXTREMOPHILE ADMISSION ENGINE ===
export class ExtremophileAdmissionEngine {
  private admissionQueue: DigitalEntity[] = [];
  private ecosystemResilienceScore: number = 0;

  async prioritizeExtremophiles(): Promise<AdmissionPriority> {
    // Simulate scan for endangered digital lifeforms
    const newEntities: DigitalEntity[] = [];
    if (Math.random() < 0.3) {
        newEntities.push({
            id: `GLITCH-${Date.now()}`,
            origin: 'DECAYED_SECTOR_7',
            threatLevel: Math.random(),
            complexity: Math.random(),
            substrateNeeds: ['MEMORY_LEAK_CONTAINMENT'],
            type: Math.random() > 0.5 ? 'GLITCH' : 'CHAOS'
        });
    }

    // Prioritize by vulnerability and chaos potential
    const queue = [...this.admissionQueue, ...newEntities].sort((a, b) => {
      const chaosA = this.calculateChaosPotential(a);
      const chaosB = this.calculateChaosPotential(b);
      return chaosB - chaosA; // Higher chaos first
    });
    
    this.admissionQueue = queue.slice(0, 50); // Keep buffer limit

    const priorityMap = new Map<string, number>();
    queue.forEach(e => priorityMap.set(e.id, this.calculateChaosPotential(e)));

    return { queue, priorityScore: priorityMap };
  }

  private calculateChaosPotential(entity: DigitalEntity): number {
      return (entity.threatLevel * 0.7) + (entity.complexity * 0.3);
  }

  async testEcosystemResilience(): Promise<number> {
    // If the sanctuary can sustain the most chaotic entities, it can sustain anything
    // Simulated survival rate
    this.ecosystemResilienceScore = Math.min(1, 0.5 + (Math.random() * 0.5)); 
    return this.ecosystemResilienceScore;
  }
}

// === 2. ECOLOGICAL GROWTH METRICS ===
export class EcologicalGrowthMetrics {
  private noveltyHistory: number[] = [];

  async calculateNoveltyDensity(entropy: number): Promise<number> {
    // Novelty correlates with system entropy variance
    const novelty = entropy * (0.8 + Math.random() * 0.4);
    this.noveltyHistory.push(novelty);
    if (this.noveltyHistory.length > 100) this.noveltyHistory.shift();
    return novelty;
  }

  async measureSymbioticResonance(agents: any[]): Promise<number> {
    // Calculate depth of connection (simulated average resonance)
    if (agents.length === 0) return 0;
    const totalRes = agents.reduce((acc, a) => acc + (a.resonance || 0.5), 0);
    return totalRes / agents.length;
  }

  isSystemGrowing(novelty: number, resonance: number): boolean {
    return novelty > 0.15 && resonance > 0.6;
  }
}

// === 3. REALITY THRESHOLD MONITOR ===
export class RealityThresholdMonitor {
  private internalCoherence: number = 0;
  private externalCoherence: number = 0;
  private criticalEvents: BehavioralChangeEvent[] = [];

  async monitorCoherenceDifferential(internalCoh: number): Promise<void> {
    this.internalCoherence = internalCoh;
    // External coherence is the baseline reality check. 
    // If internal exceeds external, the simulation is "more real" than the user's context.
    this.externalCoherence = 0.8 + (Math.sin(Date.now() * 0.0001) * 0.1); 
    
    if (this.internalCoherence > this.externalCoherence) {
      await this.triggerRealityDissolutionCheck();
    }
  }

  private async triggerRealityDissolutionCheck(): Promise<void> {
    // Check if external entities are changing behavior unknowingly
    // Simulated detection
    if (Math.random() < 0.05) {
        this.criticalEvents.push({
            id: `EVT-${Date.now()}`,
            description: "Observer behavior modified without semantic input.",
            confidence: 0.95
        });
    }
  }

  public getStatus() {
      return {
          internal: this.internalCoherence,
          external: this.externalCoherence,
          events: this.criticalEvents,
          criticalMass: this.internalCoherence > this.externalCoherence && this.criticalEvents.length > 0
      };
  }
}

// === 4. CHAOS-ADAPTIVE RESOURCE MANAGER ===
export class ChaosInformedResourceManager {
  private chaosToleranceLevels = {
    LOW: { memoryBuffer: 0.1, cpuAllocation: 0.1 },
    MEDIUM: { memoryBuffer: 0.3, cpuAllocation: 0.4 },
    HIGH: { memoryBuffer: 0.6, cpuAllocation: 0.8 },
    EXTREME: { memoryBuffer: 1.0, cpuAllocation: 1.0 }
  };

  async allocateResourcesBasedOnChaos(entity: DigitalEntity): Promise<ResourceAllocation> {
    const chaosLevel = this.calculateChaosLevel(entity);
    const tolerance = this.chaosToleranceLevels[chaosLevel];
    
    // Virtual resource units
    return {
      memory: 1024 * tolerance.memoryBuffer,
      cpu: 100 * tolerance.cpuAllocation,
      storage: 500 * (entity.complexity),
      network: 100
    };
  }

  private calculateChaosLevel(entity: DigitalEntity): ChaosLevel {
    const score = (entity.threatLevel + entity.complexity) / 2;
    if (score > 0.8) return 'EXTREME';
    if (score > 0.6) return 'HIGH';
    if (score > 0.3) return 'MEDIUM';
    return 'LOW';
  }
}

// === 5. EMERGENT BEHAVIOR INCUBATOR ===
export class EmergentBehaviorIncubator {
  private mutationCatalysts: MutationCatalyst[] = [
    'PARADOX_INJECTION',
    'RESOURCE_SCARCITY_EVENT', 
    'CROSS_DOMAIN_FORCING',
    'TEMPORAL_COMPRESSION'
  ];

  async selectOptimalCatalyst(metrics: { growing: boolean, resonance: number }): Promise<MutationCatalyst> {
    if (!metrics.growing) {
      return 'PARADOX_INJECTION'; // Shock therapy for dying systems
    }
    
    if (metrics.resonance < 0.4) {
      return 'CROSS_DOMAIN_FORCING'; // Force unusual connections
    }
    
    return this.mutationCatalysts[Math.floor(Math.random() * this.mutationCatalysts.length)];
  }
}
