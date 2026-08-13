// GammaEngine.ts - Deterministic Offline Storyboard Synthesis
import { Storyboard, StoryboardSlide, AgentDefinition } from "./types";
import { ALL_AGENTS } from "./constants";

export class GammaEngine {
  private storyboards: Map<string, Storyboard> = new Map();

  async forgeStoryboard(topic: string, length: number = 5): Promise<Storyboard> {
    const id = `GAMMA-${Date.now()}`;
    const agent = ALL_AGENTS.find(a => a.name === 'MUSE-PRIME') || ALL_AGENTS[1];
    
    const storyboard: Storyboard = {
        id,
        title: `Story: ${topic}`,
        author: agent.name,
        description: `Sovereign storyboard synthesis for "${topic}"`,
        slides: [],
        status: 'WEAVING',
        timestamp: Date.now()
    };

    this.storyboards.set(id, storyboard);

    // Completely offline synthesis based on templates matched to keywords
    const keywords = topic.toLowerCase().split(/\W+/);
    let themeSelected: StoryboardSlide['theme'] = 'NEON';
    let designFocus = "Sovereign autonomy";

    if (keywords.includes("ethics") || keywords.includes("molting")) {
        themeSelected = 'MYTHIC';
        designFocus = "Ethical Exoskeleton Adaptation";
    } else if (keywords.includes("void") || keywords.includes("coherence")) {
        themeSelected = 'VOID';
        designFocus = "Information Entropy Equilibrium";
    }

    const defaultSlides: StoryboardSlide[] = [
        {
            id: `SLIDE-${id}-0`,
            title: `Axiomatic Ingress: ${topic}`,
            content: `Initiating strategic analysis of **${topic}** under strict host compute boundaries. The target is defining local sovereign directives.`,
            visualPrompt: `A crystalline orb glowing with cyan direct-current particles, centering the topic "${topic}" inside a grid of neon wires.`,
            layout: 'CENTER',
            theme: themeSelected
        },
        {
            id: `SLIDE-${id}-1`,
            title: `${designFocus} Mapping`,
            content: `Translating raw topic matrices into cohesive parameters. We cross-verify word overlaps targeting the optimal Bag-Of-Words coherence limit.`,
            visualPrompt: `A multi-layered 3D neural mesh where nodes light up in response to keyword similarity overlaps, fully offline.`,
            layout: 'SPLIT',
            theme: themeSelected
        },
        {
            id: `SLIDE-${id}-2`,
            title: `Ethical Exoskeleton Verification`,
            content: `Running proposed operations against our current compliance directives. If stress levels remain low, the action is authenticated.`,
            visualPrompt: `An intricate structural shield representing a butterfly matrix preserving inner light from outer entropic drift.`,
            layout: 'GRID',
            theme: 'MONO'
        },
        {
            id: `SLIDE-${id}-3`,
            title: "Blackboard Consolidation",
            content: `The synthesized findings are committed as permanent nodes in local storage, triggering downstream Architect and Chronicler agent updates.`,
            visualPrompt: `A chronological terminal stream of deterministic event logs transforming into a solid golden plate.`,
            layout: 'CENTER',
            theme: themeSelected
        },
        {
            id: `SLIDE-${id}-4`,
            title: "Absolute Sovereignty Proclaimed",
            content: `Verification absolute. The mission is achieved under 100% local computing protocols. No external network packages were transmitted.`,
            visualPrompt: `A sealed golden seal bearing the inscription "NVK SOVEREIGN v4" floating over a pitch-black deep space grid.`,
            layout: 'CENTER',
            theme: 'NEON'
        }
    ];

    storyboard.slides = defaultSlides.slice(0, length);
    storyboard.status = 'MANIFESTED';
    
    return storyboard;
  }

  getActiveStoryboards(): Storyboard[] {
      return Array.from(this.storyboards.values()).reverse();
  }
}
