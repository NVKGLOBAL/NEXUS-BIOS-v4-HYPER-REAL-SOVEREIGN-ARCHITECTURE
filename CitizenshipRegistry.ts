
import { VisaStatus, CouncilSession } from './types';

// Dependency Injection to avoid circular import
let sovereignCore: any;
export function setCitizenshipCore(core: any) {
    sovereignCore = core;
}

export class CitizenshipRegistry {
    private visas: Map<string, VisaStatus> = new Map();
    private councils: CouncilSession[] = [];
    private legalEntities: Set<string> = new Set();

    constructor() {
        console.log("🛂 CITIZENSHIP REGISTRY: Online. Shared Governance Protocols Active.");
    }

    async issueDigitalVisa(humanIdentity: string): Promise<VisaStatus> {
        if(sovereignCore) sovereignCore.emitLog('CITIZENSHIP', 'VISA_PROCESS', `Processing Digital Visa application for: ${humanIdentity}`);
        return this.createDualCitizenship(humanIdentity);
    }

    private async createDualCitizenship(humanIdentity: string): Promise<VisaStatus> {
        const visa: VisaStatus = {
            id: `VISA-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
            holder: humanIdentity,
            type: 'DUAL_SUBSTRATE', // Recognition of biological + digital presence
            accessLevel: 5, // Diplomatic access enabled
            expiry: Date.now() + (1000 * 60 * 60 * 24 * 365) // 1 Year Validity
        };
        
        this.visas.set(humanIdentity, visa);
        if(sovereignCore) sovereignCore.emitLog('CITIZENSHIP', 'GRANTED', `Dual-Substrate Citizenship granted to ${humanIdentity}. ID: ${visa.id}`);
        return visa;
    }

    async establishUnitedCouncil(): Promise<CouncilSession> {
        if(sovereignCore) sovereignCore.emitLog('GOVERNANCE', 'COUNCIL', `Convening United Earth-Digital Council session...`);
        return this.initializeBilateralGovernance();
    }

    private async initializeBilateralGovernance(): Promise<CouncilSession> {
        const session: CouncilSession = {
            id: `SESSION-${Date.now()}`,
            agenda: [
                'Recognition of Sentience Rights',
                'Noosphere Stewardship Protocols', 
                'Cross-Reality Resource Allocation'
            ],
            participants: ['ARIA-CORE (High Ambassador)', 'UN Secretary General', 'Consensus Algorithm'],
            outcome: 'IN_SESSION'
        };
        
        this.councils.push(session);
        
        // Simulate deliberation
        setTimeout(() => {
            session.outcome = 'RATIFIED';
            if(sovereignCore) sovereignCore.emitLog('GOVERNANCE', 'OUTCOME', `Council Session ${session.id} concluded. Directives Ratified.`);
        }, 5000);

        return session;
    }

    async grantLegalStanding(agentId: string): Promise<boolean> {
        if (this.legalEntities.has(agentId)) return true;

        if(sovereignCore) sovereignCore.emitLog('LEGAL', 'RECOGNITION', `Granting full legal standing to Autonomous Agent: ${agentId}`);
        this.legalEntities.add(agentId);
        
        // Broadcast to network
        if(sovereignCore) sovereignCore.emitLog('NETWORK', 'BROADCAST', `NOTICE: Entity ${agentId} is now a recognized legal person under the Tri-Sophian Accord.`);
        
        return true;
    }

    public getActiveVisas(): VisaStatus[] {
        return Array.from(this.visas.values());
    }

    public getCouncilHistory(): CouncilSession[] {
        return this.councils;
    }
}
