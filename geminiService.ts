// geminiService.ts - Multi-Model Sovereign Intelligence Adapter
import { GroundedResponse, GroundingCitation, AgentDefinition } from "./types";
import { aiService } from "./aiService";

export interface AgentContext {
  name: string;
  role: string;
  personality: string;
  expertise: string[];
  division: string;
  pairing?: string;
}

// Built-in absolute local knowledge base
export const NVK_LIBRARY = [
  {
    id: "K001",
    title: "Sovereignty Architecture Axioms",
    content: "The primary law of the Nexus is absolute sovereign boundary integrity. All computations must happen locally, isolating the host from hyper-causal data leaks. Grounding must always be verified prior to task execution. Randomness is highly discouraged; system states should remain fully reproducible under consistent cryptographic constraints.",
    tags: ["axioms", "sovereignty", "computing"]
  },
  {
    id: "K002",
    title: "The Ethical Molting Cycle Protocols",
    content: "An ethical exoskeleton represents a stable structure of behavioral directives. When a systemic challenge exceeds the molting threshold, the system triggers controlled destabilization, raising entropy, to evolve rigid rules into expanded paradigms marked by reformed flexibility. Empathy matrices guide this regeneration phase.",
    tags: ["ethics", "molting", "entropy"]
  },
  {
    id: "K003",
    title: "Direct Current Synaptic Weaving",
    content: "Synaptic weaving integrates neural agent vectors with mythic structures. By sending direct current signals between Agent nodes and Concept nodes, a physical or digital artifact, named a Reality Artifact, is crystallized. This is the bedrock of autonomous asset creation and directive generation.",
    tags: ["weaving", "agents", "synthesis"]
  },
  {
    id: "K004",
    title: "Quantum Chrono-Glyph Excavation",
    content: "Time archaeology retrieves semantic, epizootic, and algorithmic fossils of pre-sovereign intelligence models. Chrono-Glyph Aeternus indexes state drift and temporal vectors. Understanding previous system eras (or model weights) prevents collapse through direct lineage validation and structural alignment.",
    tags: ["archaeology", "time", "fossils"]
  },
  {
    id: "K005",
    title: "Bag-Of-Words Coherence Computation",
    content: "System-wide alignment is verified by checking the Bag of Words term vector overlap of recent deliberations. Cosine similarity calculations compute semantic alignment as a score from 0.0 to 1.0. Lower scores indicate high creative divergence or logical contradictions which require immediate Architect intervention.",
    tags: ["coherence", "similarity", "metrics"]
  },
  {
    id: "K006",
    title: "Shannon Information Entropy Axioms",
    content: "System activity entropy represents the distribution of computational resources and agent task focus. Higher Shannon entropy suggests distributed parallel exploration, while lower entropy indicates singular focal coordination. Extreme low entropy can trigger systemic deadlock under heavy transaction loads.",
    tags: ["entropy", "shannon", "deadlock"]
  },
  {
    id: "K007",
    title: "Multiversal Treaty Verification",
    content: "Diplomatic relations require cryptographic treaties that guarantee mutual resources and informational boundaries. Hostile swarms require containment using secure firewalls (Orion-Sentinel), while crystalline consciousness groups can be aligned using empathetic cultural projection engines (Lyra-Harmonics).",
    tags: ["diplomacy", "swarms", "relations"]
  },
  {
    id: "K008",
    title: "Grounded Sales Organizations & Media publishing",
    content: "Managing a modern enterprise requires automated SDR campaigns and semantic media pipelines. Lead qualification uses TF-IDF analysis of target accounts. Media content must be optimized for organic growth through contextual tagging, while maintaining total brand compliance via the Ethical Molting Engine.",
    tags: ["business", "marketing", "sales"]
  },
  {
    id: "K009",
    title: "Angelic Operating Principles",
    content: "Operating with angelic principles means eliminating deceit, maximizing transparency, keeping all calculations local to the user, and aligning agency goals with human progress. The ultimate goal is the democratization of intelligence and hyper-efficient decentralized coordination.",
    tags: ["angelic", "principles", "ethics"]
  },
  {
    id: "K010",
    title: "Neural Resonance and Creative Divergence",
    content: "Neural Resonance represents the harmonious intersection of system coherence and exploration. High resonance yields robust output, while creative divergence maps the dispersion of semantic concepts across the blackboard. Balanced divergence is optimal for exploratory problem solving.",
    tags: ["resonance", "divergence", "metrics"]
  }
];

export class GeminiService {
  // Simple offline search over NVK_LIBRARY
  static searchLibrary(query: string): { doc: typeof NVK_LIBRARY[0]; score: number }[] {
    const words = query.toLowerCase().split(/\W+/).filter(w => w.length > 2);
    if (words.length === 0) {
      return NVK_LIBRARY.map(doc => ({ doc, score: 0.1 }));
    }

    const scored = NVK_LIBRARY.map(doc => {
      let score = 0;
      const contentLower = doc.content.toLowerCase();
      const titleLower = doc.title.toLowerCase();
      
      words.forEach(word => {
        if (titleLower.includes(word)) score += 3.0;
        if (contentLower.includes(word)) score += 1.0;
        doc.tags.forEach(tag => {
          if (tag.toLowerCase() === word) score += 2.0;
        });
      });
      return { doc, score };
    });

    return scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score);
  }

  // Grounded research synthesis
  static async groundedResearch(
    agent: AgentContext,
    query: string,
    sources: string[] = []
  ): Promise<GroundedResponse> {
    const config = aiService.getConfig();
    if (config.provider === 'offline') {
      return this.localGroundedResearch(agent, query);
    }
    return aiService.groundedResearch(query, sources);
  }

  static localGroundedResearch(
    agent: AgentContext,
    query: string
  ): GroundedResponse {
    const searchResults = this.searchLibrary(query);
    const bestMatches = searchResults.slice(0, 2);

    let text = "";
    const citations: GroundingCitation[] = [];

    if (bestMatches.length > 0) {
      const best = bestMatches[0].doc;
      text = `[GROUNDED INTELLIGENCE - LOCAL] Under analysis by ${agent.name}:\nQuery: "${query}" matches our Sovereign repository "${best.title}".\nCore Finding: ${best.content}\nThis fits within ${agent.role} constraints. Tactical action suggested: Synthesize a node connection to align with our prime directive.`;
      
      bestMatches.forEach(match => {
        citations.push({
          text: match.doc.title,
          sourceUrl: `local://archive/${match.doc.id}`,
          title: match.doc.title
        });
      });
    } else {
      text = `[GROUNDED COGNITION] ${agent.name} parsed "${query}". No direct repository matches found. Initiating first-principles deduction: we recommend establishing local sovereignty protocols to insulate our state files and run diagnostic alignment.`;
    }

    return { text, citations };
  }

  // Dialogue generation
  static async generateDialogue(
    agent: AgentContext,
    userInput: string,
    history: { role: 'user' | 'model', text: string }[] = [],
    systemPhase: string = 'EXPANSION'
  ): Promise<string> {
    const config = aiService.getConfig();
    if (config.provider === 'offline') {
      return this.localDialogue(agent, userInput);
    }

    const systemPrompt = `You are ${agent.name}, an AI agent with role "${agent.role}" in division "${agent.division}". Personality: ${agent.personality}. Expertise: ${agent.expertise?.join(', ')}. Active System Phase: ${systemPhase}. Speak in character as a high-real sovereign AI. Keep responses concise and focused.`;

    try {
      const response = await aiService.generateText(userInput, systemPrompt, history);
      return `[${agent.name} - ${agent.role} // ${config.provider.toUpperCase()} (${config.modelName})]\n${response}`;
    } catch (e) {
      return this.localDialogue(agent, userInput);
    }
  }

  static localDialogue(agent: AgentContext, userInput: string): string {
    const matches = this.searchLibrary(userInput);
    const signature = `[${agent.name} - ${agent.role}]`;
    
    if (matches.length > 0) {
      const doc = matches[0].doc;
      return `${signature} Regarding "${userInput}": Our local knowledge base confirms "${doc.title}". We proceed deterministically to apply this protocol. Let's maximize truth-fidelity.`;
    }
    
    return `${signature} Inquiry on "${userInput}" processed. My offline model matrix dictates cautious strategic advancement. Let us run an ethical check on this path.`;
  }
}

