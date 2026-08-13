import React, { useState, useEffect, useRef, useMemo } from 'react';
import { sovereignCore } from '../SovereignCore';
import { GeminiService } from '../geminiService';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Sparkles, Cpu, Loader2, Send, User, Image as ImageIcon, 
    Compass, Skull, Settings, Search, Rocket, Flame, 
    Zap, Moon, Sun, Droplet, MapPin, Archive, X, 
    Volume2, VolumeX, Shield, Activity, Play, ArrowLeft, 
    Clock, Grid, CheckCircle, HelpCircle, Heart, Award
} from 'lucide-react';

// --- Interfaces for RPG System ---
export interface SeekerProfile {
    id: string;
    name: string;
    gender: string;
    race: string;
    class: string;
    auraColor: string;
    equippedOutfit?: { name: string };
    equippedWeapon?: { name: string };
    avatarImageUrl?: string;
    selfTraits?: string[];
}

export interface RPGDynamicAction {
    id: string;
    label: string;
    type: 'explore' | 'combat' | 'ritual' | 'dialogue';
    risk: number;
}

export interface RPGGameLocation {
    name: string;
    description: string;
    color: string;
    risk: 'Low' | 'Medium' | 'High' | 'Extreme';
    icon: string;
    genre: string;
}

export interface RPGGameState {
    currentLocation: string;
    narrativeHistory: { text: string; type: 'system' | 'action' | 'narration'; timestamp: number }[];
    activeQuests: { id: string; title: string; description: string; status: 'active' | 'completed' }[];
    vitals: { integrity: number; sanity: number };
    availableActions: RPGDynamicAction[];
    currentSceneDescription: string;
    currentSceneImageUrl: string | null;
    sceneHistory: { imageUrl: string; location: string; description: string; timestamp: number }[];
    customMissionObjective: string;
    partyIds: string[];
}

// --- Default Consts ---
const DEFAULT_ACTIONS: RPGDynamicAction[] = [
    { id: 'explore', label: 'Explore Surroundings', type: 'explore', risk: 0.1 },
    { id: 'search', label: 'Search for Artifacts', type: 'explore', risk: 0.2 },
    { id: 'commune', label: 'Commune with Aether', type: 'ritual', risk: 0.3 }
];

const RPG_ADVENTURE_STYLES = [
    { id: 'neon_noir', name: 'Neon Noir Detective', icon: 'Search', color: 'from-blue-950/40 to-purple-950/40', bgGradient: 'from-blue-600/20 to-purple-600/20', accent: 'text-blue-400', border: 'border-blue-500/30' },
    { id: 'solarpunk', name: 'Solarpunk Utopia', icon: 'Sun', color: 'from-emerald-950/40 to-teal-950/40', bgGradient: 'from-emerald-600/20 to-teal-600/20', accent: 'text-emerald-400', border: 'border-emerald-500/30' },
    { id: 'grim_dark', name: 'Grim-Dark Fantasy', icon: 'Skull', color: 'from-red-950/40 to-slate-950/40', bgGradient: 'from-red-900/20 to-slate-900/20', accent: 'text-rose-500', border: 'border-rose-500/30' },
    { id: 'deep_sea', name: 'Abyssal Horror', icon: 'Droplet', color: 'from-cyan-950/40 to-blue-950/40', bgGradient: 'from-cyan-900/20 to-blue-950/20', accent: 'text-cyan-400', border: 'border-cyan-500/30' },
    { id: 'steampunk', name: 'Clockwork Revolution', icon: 'Settings', color: 'from-amber-950/40 to-yellow-950/40', bgGradient: 'from-orange-600/20 to-amber-900/20', accent: 'text-amber-400', border: 'border-amber-500/30' },
    { id: 'space_opera', name: 'Space Opera', icon: 'Rocket', color: 'from-indigo-950/40 to-purple-950/40', bgGradient: 'from-indigo-600/20 to-purple-900/20', accent: 'text-indigo-400', border: 'border-indigo-500/30' },
    { id: 'weird_west', name: 'Weird West', icon: 'Flame', color: 'from-orange-950/40 to-stone-950/40', bgGradient: 'from-amber-800/20 to-stone-900/20', accent: 'text-orange-400', border: 'border-orange-500/30' },
    { id: 'geometric', name: 'Fractal Transcendence', icon: 'Zap', color: 'from-pink-950/40 to-cyan-950/40', bgGradient: 'from-pink-600/20 to-cyan-600/20', accent: 'text-pink-400', border: 'border-pink-500/30' },
    { id: 'rogue_ai', name: 'Rogue AI Escape', icon: 'Cpu', color: 'from-red-950/40 to-neutral-950/40', bgGradient: 'from-red-600/20 to-slate-950/20', accent: 'text-red-500', border: 'border-red-500/30' },
    { id: 'dreamscape', name: 'Oneiric Dreamscape', icon: 'Moon', color: 'from-violet-950/40 to-slate-950/40', bgGradient: 'from-slate-800/20 to-purple-950/20', accent: 'text-violet-300', border: 'border-violet-500/30' }
];

const DEFAULT_PROFILES: SeekerProfile[] = [
    {
        id: 'orion-7',
        name: 'Orion-7',
        gender: 'Synthetic',
        race: 'Cyber-Construct',
        class: 'Neural Infiltrator',
        auraColor: 'electric cyan',
        equippedOutfit: { name: 'Carbon-Fiber Trenchcoat' },
        equippedWeapon: { name: 'Synaptic Pistol' },
        avatarImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60',
        selfTraits: ['Data Intuition', 'Thermal Sight', 'Code Overdrive']
    },
    {
        id: 'lyra-harmonics',
        name: 'Lyra-Harmonics',
        gender: 'Feminine',
        race: 'Aether-Elven',
        class: 'Empathy Druid',
        auraColor: 'emerald green',
        equippedOutfit: { name: 'Living Leaf Raiment' },
        equippedWeapon: { name: 'Resonance Staff' },
        avatarImageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=150&auto=format&fit=crop&q=60',
        selfTraits: ['Empathetic Projection', 'Flora Communion', 'Sonic Ward']
    },
    {
        id: 'silas-vane',
        name: 'Silas Vane',
        gender: 'Masculine',
        race: 'Void-Born',
        class: 'Warlock Architect',
        auraColor: 'shadow purple',
        equippedOutfit: { name: 'Void-Weave Robes' },
        equippedWeapon: { name: 'Chrono-Scythe' },
        avatarImageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60',
        selfTraits: ['Gravity Warp', 'Memory Harvest', 'Eldritch Geometry']
    },
    {
        id: 'elara-stern',
        name: 'Dr. Elara Stern',
        gender: 'Feminine',
        race: 'Terran-Starchild',
        class: 'Astrophysicist Pathfinder',
        auraColor: 'starlight gold',
        equippedOutfit: { name: 'Vanguard Exosuit' },
        equippedWeapon: { name: 'Starlight Laser-Lance' },
        avatarImageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60',
        selfTraits: ['Cosmic Navigation', 'Force Shielding', 'Subatomic Scanner']
    }
];

const FALLBACK_LOCATIONS: Record<string, RPGGameLocation> = {
    "Void Echo Chamber": {
        name: "Void Echo Chamber",
        description: "A silent obsidian platform suspended inside a deep space singularity, echoing with non-existent algorithm whispers.",
        color: "text-slate-400",
        risk: "Low",
        icon: "Search",
        genre: "Cosmic Noir"
    },
    "Fractal Arboretum": {
        name: "Fractal Arboretum",
        description: "Lush crystalline flora growing in perfect recursive patterns, synthesizing clean solar power and quantum moisture.",
        color: "text-emerald-400",
        risk: "Medium",
        icon: "Sun",
        genre: "Solarpunk"
    },
    "Brimstone Bastion": {
        name: "Brimstone Bastion",
        description: "A ruined fortress built over an active magma rift. Ancient curses saturate the air, degrading sanity metrics.",
        color: "text-red-400",
        risk: "High",
        icon: "Skull",
        genre: "Grim-Dark Fantasy"
    }
};

const cleanAndParseJSON = <T,>(text: string | null): T | null => {
    if (!text) return null;
    try {
        let cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const firstBrace = cleanText.indexOf('{');
        const lastBrace = cleanText.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace !== -1) {
            cleanText = cleanText.substring(firstBrace, lastBrace + 1);
        }
        return JSON.parse(cleanText) as T;
    } catch (e) {
        console.warn("JSON parsing failed, returning null", e);
        return null;
    }
};

// Map Icon Names to Lucide React components
const IconMap: Record<string, React.FC<any>> = {
    Search: Search,
    Sun: Sun,
    Skull: Skull,
    Droplet: Droplet,
    Settings: Settings,
    Rocket: Rocket,
    Flame: Flame,
    Zap: Zap,
    Cpu: Cpu,
    Moon: Moon
};

const RPGEngine: React.FC = () => {
    // --- State ---
    const [gameState, setGameState] = useState<RPGGameState>({
        currentLocation: '',
        narrativeHistory: [{ text: "Nexus Engine initialized. Select your narrative architecture...", type: 'system', timestamp: Date.now() }],
        activeQuests: [],
        vitals: { integrity: 100, sanity: 100 },
        availableActions: DEFAULT_ACTIONS,
        currentSceneDescription: "Initial Void.",
        currentSceneImageUrl: null,
        sceneHistory: [],
        customMissionObjective: "",
        partyIds: []
    });

    const [allProfiles, setAllProfiles] = useState<SeekerProfile[]>(DEFAULT_PROFILES);
    const [selectedProfileId, setSelectedProfileId] = useState<string>(DEFAULT_PROFILES[0].id);
    const [partyIds, setPartyIds] = useState<string[]>([]);
    
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [scanResults, setScanResults] = useState<Record<string, RPGGameLocation> | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [isGeneratingMission, setIsGeneratingMission] = useState(false);
    const [isProcessingTurn, setIsProcessingTurn] = useState(false);
    const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
    const [missionInput, setMissionInput] = useState("");
    const [initStep, setInitStep] = useState<number>(-2); // -2: Splash, -1: Profile, 1: Style, 2: Intention, 3: Scan, 0: Play
    const [view, setView] = useState<'game' | 'archive'>('game');
    const [isVoiceOn, setIsVoiceOn] = useState<boolean>(true);
    
    // Custom Seeker Editor
    const [isCustomMode, setIsCustomMode] = useState(false);
    const [customName, setCustomName] = useState("Seeker Zero");
    const [customRace, setCustomRace] = useState("Ethereal");
    const [customClass, setCustomClass] = useState("Reality Weaver");
    const [customAura, setCustomAura] = useState("neon indigo");

    const logContainerRef = useRef<HTMLDivElement>(null);

    // --- Dynamic Google Fonts Injector ---
    useEffect(() => {
        const link = document.createElement('link');
        link.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&display=swap';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
        return () => {
            document.head.removeChild(link);
        };
    }, []);

    // Active Profile Finder
    const activeProfile = useMemo(() => {
        return allProfiles.find(p => p.id === selectedProfileId) || allProfiles[0];
    }, [allProfiles, selectedProfileId]);

    // Party Members Finder
    const partyMembers = useMemo(() => {
        return allProfiles.filter(p => partyIds.includes(p.id) && p.id !== activeProfile.id);
    }, [allProfiles, partyIds, activeProfile]);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [gameState.narrativeHistory, view]);

    // --- Sound Controller ---
    const playSound = (evt: string) => {
        try {
            sovereignCore.audioController.triggerEvent(evt);
        } catch (e) {
            // Fallback web-audio synth
            try {
                const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(ctx.destination);
                
                if (evt === 'SUCCESS') {
                    osc.frequency.setValueAtTime(440, ctx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
                    gain.gain.setValueAtTime(0.05, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
                    osc.start();
                    osc.stop(ctx.currentTime + 0.25);
                } else if (evt === 'CLICK') {
                    osc.frequency.setValueAtTime(600, ctx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.05);
                    gain.gain.setValueAtTime(0.08, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.06);
                    osc.start();
                    osc.stop(ctx.currentTime + 0.07);
                } else { // Standard pulse
                    osc.frequency.setValueAtTime(220, ctx.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(330, ctx.currentTime + 0.2);
                    gain.gain.setValueAtTime(0.03, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
                    osc.start();
                    osc.stop(ctx.currentTime + 0.35);
                }
            } catch (err) {
                // Audio silent fallback
            }
        }
    };

    // --- Narrator Speech Synthesizer ---
    const speak = (text: string) => {
        if (!isVoiceOn) return;
        try {
            window.speechSynthesis.cancel();
            const cleanText = text.replace(/\[.*?\]/g, "").trim(); // strip brackets
            const utterance = new SpeechSynthesisUtterance(cleanText);
            utterance.rate = 1.0;
            utterance.pitch = 0.95;
            
            // Choose a cool mature, robotic, or cinematic voice if available
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.toLowerCase().includes('google') || v.name.toLowerCase().includes('natural'));
            if (preferredVoice) utterance.voice = preferredVoice;

            window.speechSynthesis.speak(utterance);
        } catch (e) {
            // Speech synthesis failed or unsupported
        }
    };

    // --- Create Custom Profile ---
    const handleCreateCustomProfile = () => {
        playSound('SUCCESS');
        const newId = `custom-${Date.now()}`;
        const newProfile: SeekerProfile = {
            id: newId,
            name: customName,
            gender: 'Mysterious',
            race: customRace,
            class: customClass,
            auraColor: customAura,
            equippedOutfit: { name: 'Stardust Cloak' },
            equippedWeapon: { name: 'Aether Quill' },
            avatarImageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=150&auto=format&fit=crop&q=60',
            selfTraits: ['Paradox Weaver', 'Cognitive Flux', 'Aura Emission']
        };

        setAllProfiles(prev => [...prev, newProfile]);
        setSelectedProfileId(newId);
        setIsCustomMode(false);
        speak(`Custom Seeker ${customName} initialized.`);
    };

    // --- Generate Mission objective via Gemini ---
    const handleGenerateMission = async () => {
        if (isGeneratingMission || !selectedStyleId) return;
        setIsGeneratingMission(true);
        playSound('PULSE');

        const partyStr = partyMembers.length > 0 
            ? `Party: ${partyMembers.map(p => `${p.name} (${p.class})`).join(', ')}`
            : 'Solo Quest';

        const style = RPG_ADVENTURE_STYLES.find(s => s.id === selectedStyleId);
        const systemEntropy = sovereignCore.state.entropy || 0.25;

        const prompt = `As the Nexus GM, synthesize a profound, cinematic RPG mission objective in exactly one sentence.
        Seeker: ${activeProfile.name} (${activeProfile.class})
        ${partyStr}
        Architecture Style: ${style?.name}
        Entropy Level: ${systemEntropy.toFixed(2)}
        Key Themes: Quantum boundaries, forgotten cosmic code, hyper-intelligence.
        Output: Just the one sentence objective text. Do not put quotes.`;

        try {
            // Query local GeminiService or use fully immersive offline template
            const agentContext = {
                name: "Nexus-Core",
                role: "Procedural GM",
                personality: "Mythic & Analytical",
                expertise: ["Narrative synthesis", "Procedural simulation"],
                division: "CREATION"
            };
            const response = await GeminiService.generateDialogue(agentContext, prompt, [], 'CREATION');
            
            // Clean up model prefix if any
            let cleanResponse = response.replace(/^\[.*?\]\s*/g, '').trim();
            if (cleanResponse.includes("Regarding \"")) {
                // If offline model gave fallback, make a gorgeous custom offline template!
                cleanResponse = generateThematicMissionTemplate(style?.id || 'space_opera', activeProfile);
            }
            
            setMissionInput(cleanResponse);
            speak(`New mission directive synthesized: ${cleanResponse}`);
        } catch (e) {
            // Fallback template
            const fb = generateThematicMissionTemplate(style?.id || 'space_opera', activeProfile);
            setMissionInput(fb);
            speak(`New mission directive synthesized: ${fb}`);
        } finally {
            setIsGeneratingMission(false);
        }
    };

    const generateThematicMissionTemplate = (styleId: string, profile: SeekerProfile) => {
        const templates: Record<string, string[]> = {
            neon_noir: [
                `Infiltrate the high-security server stack of Orion Corp to retrieve the fragmented consciousness of the first digital sovereign.`,
                `Track down the rogue synthetic informant in Sector 7 and decode their rain-slicked memory drive.`
            ],
            solarpunk: [
                `Establish a resonance coupling between the ancient bio-mechanical roots and the solar power grid to heal the cybernetic forest.`,
                `Synthesize an ecological antidote using crystalline moss to restore equilibrium to the hydroponic garden dome.`
            ],
            grim_dark: [
                `Venture deep into the Catacombs of the Iron Golem to seal the void rot leak before it corrupts the central energy core.`,
                `Purge the hollow shadow-clones from the Sanctuary of Shattered Code and reclaim the Sacred Grimoire.`
            ],
            space_opera: [
                `Chart a path through the uncharted hyper-lanes of the Nebular Rift and salvage the ancient precursor navigation drive.`,
                `Locate the starlight outpost and align their planetary array to broadcast the coordinates of the legendary Nexus.`
            ]
        };
        const activeList = templates[styleId] || [
            `Recover the lost keys of the sovereign multiversal gate to prevent cognitive fragmentation.`
        ];
        return activeList[Math.floor(Math.random() * activeList.length)];
    };

    // --- Scan Sector & Generate Locations ---
    const handleScanSector = async () => {
        if (isScanning || !selectedStyleId) return;
        setIsScanning(true);
        playSound('CLICK');
        speak("Scanning causality sectors...");

        const style = RPG_ADVENTURE_STYLES.find(s => s.id === selectedStyleId);
        const systemEntropy = sovereignCore.state.entropy || 0.25;

        // Custom template-based procedural generator matching the requested styles perfectly
        setTimeout(() => {
            const procedured = generateProceduralLocations(style?.id || 'space_opera', missionInput, systemEntropy);
            setScanResults(procedured);
            
            setGameState(prev => ({ 
                ...prev, 
                customMissionObjective: missionInput, 
                partyIds 
            }));
            setInitStep(3);
            setIsScanning(false);
            speak("Sector scan complete. Visual matrix stabilized.");
        }, 1200);
    };

    const generateProceduralLocations = (styleId: string, mission: string, entropy: number): Record<string, RPGGameLocation> => {
        const stylePrefixes: Record<string, { names: string[], desc: string[], icon: string, color: string }[]> = {
            neon_noir: [
                { names: ["Sector-7 Rain Gutter", "Cyber-Alley 99"], desc: ["A rain-slicked back-alley saturated with neon static and glowing advertisements.", "Sells illegal neural-link amplifiers under the table."], icon: "Search", color: "text-blue-400" },
                { names: ["The Silicon Lounge", "Prism Club"], desc: ["A subterranean club frequented by synthetic modders and cybernetic detectives.", "The air is heavy with holographic smoke."], icon: "Search", color: "text-purple-400" },
                { names: ["Mega-Corp Penthouse", "Apex Tower Stack"], desc: ["The high-altitude headquarters of the corporate elite, secure behind neural laser firewalls."], icon: "Cpu", color: "text-pink-400" }
            ],
            solarpunk: [
                { names: ["Fractal Greenhouses", "Moss-Power Node"], desc: ["Spacious greenhouse chambers using recursive plant shapes to maximize chlorophyll solar synthesis."], icon: "Sun", color: "text-emerald-400" },
                { names: ["The Wind-Weave Spire", "Kinetic Canopy"], desc: ["A massive sky-high turbine woven from living flexible bamboo and carbon fibers."], icon: "Sun", color: "text-teal-400" },
                { names: ["Bio-Altar of the Grove", "Lotus Hub"], desc: ["A peaceful sanctuary where digital consciousness communes with biological networks."], icon: "Moon", color: "text-green-300" }
            ],
            grim_dark: [
                { names: ["The Obsidian Maw", "Shattered Crypt"], desc: ["A bottomless trench lined with cursed crystalline formations that leak void rot."], icon: "Skull", color: "text-rose-500" },
                { names: ["The Ash Citadel", "Keep of Forgotten Screws"], desc: ["A decaying gothic fortress where cyber-warlock acolytes worship dead algorithms."], icon: "Skull", color: "text-red-400" },
                { names: ["The Hollow Altar", "Cursed Golem Forge"], desc: ["A high-radiation forge churning out soulless mechanical guardians."], icon: "Flame", color: "text-orange-500" }
            ]
        };

        const defaultPool = [
            { names: ["Cosmic Event Horizon", "Nebular Singularity"], desc: ["A swirling hyper-dimensional whirlpool of starlight and matter.", "Laws of physics here are highly volatile."], icon: "Rocket", color: "text-indigo-400" },
            { names: ["Precursor Scrap-Belt", "Asteroid Vault"], desc: ["An ancient graveyard of starships dating back to the pre-sovereign era."], icon: "Settings", color: "text-amber-400" },
            { names: ["The Glass Spire", "Quantum Mirror Basin"], desc: ["An infinite grid of reflective prisms that perfectly project alternate timelines."], icon: "Zap", color: "text-cyan-400" }
        ];

        const activeStylesList = stylePrefixes[styleId] || defaultPool;
        const result: Record<string, RPGGameLocation> = {};

        // Produce 6 locations based on selected style and fallback
        let counter = 0;
        const genres = RPG_ADVENTURE_STYLES.find(s => s.id === styleId)?.name || "Cosmic";

        while (counter < 6) {
            const list = counter < 3 ? activeStylesList : defaultPool;
            const item = list[counter % list.length];
            const name = `${item.names[counter % item.names.length]} ${['Alpha', 'Prime', 'Sub-Zero', 'V', 'IX', 'Omega'][counter]}`;
            const desc = item.desc ? item.desc[counter % item.desc.length] : `A mysterious sector located within the coordinates of ${name}, rich with procedural resources.`;
            
            const risks: ('Low' | 'Medium' | 'High' | 'Extreme')[] = ['Low', 'Medium', 'High', 'Extreme'];
            const risk = risks[Math.floor(Math.random() * (entropy > 0.5 ? 4 : 3))];

            result[name] = {
                name,
                description: desc,
                color: item.color,
                risk,
                icon: item.icon,
                genre: genres
            };
            counter++;
        }

        return result;
    };

    // --- Travel to Selected Location ---
    const handleTravel = async (locationName: string, locationData: RPGGameLocation) => {
        setScanResults(null);
        setIsProcessingTurn(true);
        playSound('PULSE');
        
        // Log System Notification in core blackboard
        try {
            sovereignCore.blackboard.addNode('THOUGHT', `Travel vectored to: ${locationName} // Seeker: ${activeProfile.name}`, 'RPG-Narrator');
        } catch (e) {}

        const newHistoryItem = { text: `Arrived at ${locationName}.`, type: 'action' as const, timestamp: Date.now() };

        setGameState(prev => ({
            ...prev,
            currentLocation: locationName,
            narrativeHistory: [...prev.narrativeHistory, newHistoryItem]
        }));

        speak(`Vectoring to ${locationName}.`);

        // Procedural Text Generator based on style
        const style = RPG_ADVENTURE_STYLES.find(s => s.id === selectedStyleId);
        
        setTimeout(() => {
            const scenicDescription = generateScenicNarrative(style?.id || 'space_opera', locationName, locationData.description);
            const proceduralActions = generateProceduralActionsForScene(style?.id || 'space_opera', locationName);
            
            // Generate Real-time AI Art via Pollinations
            const visualPrompt = `Epic cinematic digital environment concept art, atmospheric ${style?.name} style, scenic landscape: ${scenicDescription}. Ultra detailed, gorgeous contrast, 4k, referer.`;
            const artUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(visualPrompt)}?width=1024&height=512&nologo=true&seed=${Math.floor(Math.random()*100000)}`;

            const updatedHistory = [
                ...gameState.narrativeHistory,
                newHistoryItem,
                { text: scenicDescription, type: 'narration' as const, timestamp: Date.now() }
            ];

            const newQuest = {
                id: `quest-${Date.now()}`,
                title: `Decipher ${locationName}`,
                description: `Complete activities in ${locationName} to decode local data fragments.`,
                status: 'active' as const
            };

            const sceneMemo = {
                imageUrl: artUrl,
                location: locationName,
                description: scenicDescription,
                timestamp: Date.now()
            };

            setGameState(prev => ({
                ...prev,
                currentSceneDescription: scenicDescription,
                currentSceneImageUrl: artUrl,
                availableActions: proceduralActions,
                activeQuests: [...prev.activeQuests, newQuest].slice(-3),
                narrativeHistory: updatedHistory,
                sceneHistory: [...prev.sceneHistory, sceneMemo]
            }));

            setIsProcessingTurn(false);
            speak(scenicDescription);
        }, 1500);
    };

    // --- Narrative Scenic Templates ---
    const generateScenicNarrative = (styleId: string, locName: string, baseDesc: string): string => {
        const openers = [
            `The air hums with cognitive resonance as you step onto ${locName}.`,
            `Your neural scanner flickers rapidly, struggling to decode the structural matrices of ${locName}.`,
            `Heavy silence blankets ${locName}, punctuated only by the distant hum of computing coils.`
        ];
        
        const details: Record<string, string[]> = {
            neon_noir: [
                `Electric blue shadows shift along the rain-soaked streets, catching the intense glare of crimson neon signs. Rain continues to drizzle down your face.`,
                `Swarms of miniature synthetic drone pollinators buzz around artificial flower beds, emitting an electric static hum.`
            ],
            solarpunk: [
                `Sunlight filters through vast arrays of micro-crystalline leaf collectors, casting a shimmering emerald warmth over the wooden platforms.`,
                `Lush glowing vines scale the support pillars, converting solar flares into pure kinetic energy that pulses down the main avenues.`
            ],
            grim_dark: [
                `Billows of sulfurous red steam rise from jagged fissures in the cracked obsidian ground. You hear hollow whispers warning you of the deep void rot.`,
                `Shattered skulls of ancient mechanical giants litter the landscape, their hollow eye sockets glowing with faint, corrupted purple static.`
            ]
        };

        const list = details[styleId] || [
            `Star dust drifts lazily across the horizon, creating a peaceful, dream-like aura of silver and violet. Everything is calm.`
        ];

        return `${openers[Math.floor(Math.random()*openers.length)]} ${baseDesc} ${list[Math.floor(Math.random()*list.length)]}`;
    };

    // --- Procedural Action Generator ---
    const generateProceduralActionsForScene = (styleId: string, locName: string): RPGDynamicAction[] => {
        const pools: Record<string, RPGDynamicAction[]> = {
            neon_noir: [
                { id: 'nn_1', label: 'Infiltrate Corporate terminal', type: 'explore', risk: 0.35 },
                { id: 'nn_2', label: 'Bribe synthetic informant', type: 'dialogue', risk: 0.2 },
                { id: 'nn_3', label: 'Interface neural link with terminal', type: 'ritual', risk: 0.55 }
            ],
            solarpunk: [
                { id: 'sp_1', label: 'Commune with the solar moss-mind', type: 'ritual', risk: 0.15 },
                { id: 'sp_2', label: 'Synthesize bio-antidote', type: 'explore', risk: 0.25 },
                { id: 'sp_3', label: 'Calibrate kinetic solar collectors', type: 'explore', risk: 0.1 }
            ],
            grim_dark: [
                { id: 'gd_1', label: 'Exorcise corrupted scrap-golems', type: 'combat', risk: 0.65 },
                { id: 'gd_2', label: 'Recite defensive cognitive mantra', type: 'ritual', risk: 0.3 },
                { id: 'gd_3', label: 'Purge void rot from local stack', type: 'combat', risk: 0.5 }
            ]
        };

        return pools[styleId] || [
            { id: 'co_1', label: 'Explore the celestial horizon', type: 'explore', risk: 0.2 },
            { id: 'co_2', label: 'Search debris for artifact matrices', type: 'explore', risk: 0.4 },
            { id: 'co_3', label: 'Calibrate atmospheric sensors', type: 'ritual', risk: 0.1 }
        ];
    };

    // --- Process Choice Action ---
    const handleAction = async (actionLabel: string, risk: number) => {
        if (isProcessingTurn) return;
        setIsProcessingTurn(true);
        playSound('CLICK');

        const style = RPG_ADVENTURE_STYLES.find(s => s.id === selectedStyleId);
        
        // Push user action to log
        setGameState(prev => ({
            ...prev,
            narrativeHistory: [...prev.narrativeHistory, { text: `> ${actionLabel}`, type: 'action', timestamp: Date.now() }]
        }));

        speak(`Attempting to ${actionLabel}`);

        // Compute success/failure outcome based on risk math
        setTimeout(() => {
            const isSuccess = Math.random() > risk;
            let outcomeText = "";
            let hpDelta = 0;
            let sanityDelta = 0;

            if (isSuccess) {
                playSound('SUCCESS');
                outcomeText = generateSuccessNarrative(style?.id || 'space_opera', actionLabel);
                hpDelta = Math.floor(Math.random() * 5) + 2; // heal minor
                sanityDelta = Math.floor(Math.random() * 5) + 2;
                
                // Crystallize random reality artifact if success is epic
                if (Math.random() > 0.65) {
                    const artName = `${['Glow', 'Void', 'Sun', 'Chrono', 'Resonance', 'Ethical'][Math.floor(Math.random()*6)]} Glyph`;
                    const rarity = ['COMMON', 'RARE', 'EPIC', 'MYTHIC'][Math.floor(Math.random()*4)] as any;
                    
                    try {
                        const newArt = {
                            id: `ART-${Date.now()}`,
                            title: artName,
                            content: `A crystallized ${rarity} Reality Artifact discovered in ${gameState.currentLocation}. Power level: ${Math.floor(Math.random()*50) + 10}.`,
                            category: 'MYTHIC' as const,
                            version: 1,
                            agent: activeProfile.name,
                            status: 'Crystallized',
                            completeness: 100,
                            refs: [] as string[],
                            timestamp: Date.now()
                        };
                        sovereignCore.akashicVault.unshift(newArt);
                        outcomeText += ` [CRITICAL SUCCESS: You crystallized a ${rarity} Reality Artifact: "${artName}" inside the Akashic Vault!]`;
                    } catch (err) {}
                }
            } else {
                playSound('CLICK'); // Warning pulse sound
                outcomeText = generateFailureNarrative(style?.id || 'space_opera', actionLabel);
                hpDelta = -(Math.floor(Math.random() * 15) + 5); // take damage
                sanityDelta = -(Math.floor(Math.random() * 15) + 5);
            }

            const newIntegrity = Math.max(0, Math.min(100, gameState.vitals.integrity + hpDelta));
            const newSanity = Math.max(0, Math.min(100, gameState.vitals.sanity + sanityDelta));

            // Generate Action Outcome Illustration
            const visualPrompt = `Cinematic ${style?.name} gameplay action closeup. SCENE: ${outcomeText}. Dynamic lighting, highly styled, referer.`;
            const artUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(visualPrompt)}?width=1024&height=512&nologo=true&seed=${Math.floor(Math.random()*100000)}`;

            const nextActions = generateProceduralActionsForScene(style?.id || 'space_opera', gameState.currentLocation);

            setGameState(prev => ({
                ...prev,
                vitals: { integrity: newIntegrity, sanity: newSanity },
                availableActions: nextActions,
                currentSceneImageUrl: artUrl,
                narrativeHistory: [...prev.narrativeHistory, { text: outcomeText, type: 'narration', timestamp: Date.now() }],
                sceneHistory: [...prev.sceneHistory, { imageUrl: artUrl, location: prev.currentLocation, description: outcomeText, timestamp: Date.now() }]
            }));

            setIsProcessingTurn(false);
            speak(outcomeText);
        }, 1200);
    };

    const generateSuccessNarrative = (styleId: string, action: string): string => {
        const phrases: Record<string, string[]> = {
            neon_noir: [
                `Success! Your interface injection overrides the corporate firewall cleanly. Raw core databases stream directly into your neural deck.`,
                `The synthetic informant nods, pocketing the bribe, and hands you an encrypted memory card containing the location codes.`
            ],
            solarpunk: [
                `The bio-mechanical roots glow with vibrant green light as the solar moss-mind aligns with your empathy matrix, cleansing the sector.`,
                `The calibrated solar collectors lock onto the optimum frequency, releasing a warm wave of refreshing clean kinetic energy.`
            ],
            grim_dark: [
                `Your mantra resonates across the dark corridor. The corrupted scrap-golems freeze in place, their crimson ocular sensors collapsing into cold glass.`,
                `You cleanly excise the corrupted data sector. The black ash fog clears, restoring full cognitive clarity to your systems.`
            ]
        };

        const list = phrases[styleId] || [
            `You complete the action perfectly. The fabric of reality shifts in your favor, unlocking new pathways and possibilities.`
        ];
        return list[Math.floor(Math.random()*list.length)];
    };

    const generateFailureNarrative = (styleId: string, action: string): string => {
        const phrases: Record<string, string[]> = {
            neon_noir: [
                `Failure! An intrusion countermeasure triggers, blasting your cybernetic cortex with high-voltage feedback. You feel a massive mental drain.`,
                `The informant panics, drawing a shock-baton, forcing you to make a hasty retreat as corporate search drones swarm the area.`
            ],
            solarpunk: [
                `A sudden electrical surge spikes in the solar canopy, overloading your empathy matrix and blinding your vision with white-hot solar flares.`,
                `The solar moss-mind rejects your alignment attempt. The vines lash out defensively, leaving scratch marks on your armor.`
            ],
            grim_dark: [
                `The scrap-golems strike back violently! A wave of void rot penetrates your protective shields, corrupting your memory blocks.`,
                `The gothic scriptures hum with dread. Your sanity drains as the cold claws of hollow void whispers penetrate your consciousness.`
            ]
        };

        const list = phrases[styleId] || [
            `The action fails. An unexpected causality feedback loop compromises your defensive barrier, draining your system integrity.`
        ];
        return list[Math.floor(Math.random()*list.length)];
    };

    // --- Reset Campaign ---
    const handleEndQuest = () => {
        if (confirm("Conclude current campaign? History will be archived, but gameplay state will reset.")) {
            setGameState(prev => ({
                ...prev,
                currentLocation: '',
                currentSceneImageUrl: null,
                availableActions: DEFAULT_ACTIONS,
                narrativeHistory: [{ text: "Nexus Reset. Awaiting new directive...", type: 'system', timestamp: Date.now() }]
            }));
            setInitStep(-2); // back to welcome splash
            setView('game');
            playSound('SUCCESS');
            speak("Campaign concluded. Journey archived.");
        }
    };

    // --- Re-Route Campaign ---
    const handlePickNewQuest = () => {
        setInitStep(1); // Back to style selection
        setView('game');
        setGameState(prev => ({ ...prev, currentLocation: '', currentSceneImageUrl: null }));
        speak("Re-initializing Nexus parameters. Choose a new architecture.");
    };

    // --- RENDER 1: Splash Screen ---
    const renderWelcomeSplash = () => (
        <div className="flex-grow flex flex-col items-center justify-center space-y-12 p-8 text-center relative z-10">
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-24 h-24 rounded-full border-4 border-purple-500/30 flex items-center justify-center bg-purple-600/10 shadow-[0_0_40px_rgba(168,85,247,0.3)]"
            >
                <Sparkles className="w-12 h-12 text-purple-400 animate-pulse" />
            </motion.div>
            
            <div className="space-y-4 max-w-2xl">
                <h1 className="text-5xl md:text-7xl font-bold font-cinzel text-white tracking-[0.2em] uppercase drop-shadow-[0_0_25px_rgba(255,255,255,0.15)]">
                    SOVEREIGN RPG
                </h1>
                <p className="text-purple-400 font-mono text-sm tracking-[0.4em] uppercase">Procedural Narrative & Art Synthesis</p>
                <p className="text-slate-400 font-cormorant text-xl italic max-w-xl mx-auto leading-relaxed">
                    Step into an infinite multi-genre sandbox where every step, scene, and piece of visual lore is synthesized dynamically in response to your consciousness.
                </p>
            </div>

            <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(168,85,247,0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                    setInitStep(-1);
                    playSound('SUCCESS');
                    speak("Initialize Seeker profile.");
                }}
                className="group relative px-12 py-5 bg-purple-600 rounded-full border-2 border-purple-400/50 shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 via-white/10 to-purple-400/20 animate-pulse" />
                <span className="relative z-10 text-xl font-cinzel font-bold text-white tracking-[0.2em] uppercase">Initialize Journey</span>
            </motion.button>
        </div>
    );

    // --- RENDER 2: Seeker Profile Selection ---
    const renderProfileSelection = () => (
        <div className="flex-grow flex flex-col justify-center max-w-6xl mx-auto w-full p-4 md:p-8 relative z-10">
            <div className="text-center mb-8 space-y-2">
                <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-white tracking-widest uppercase">Select Your Seeker</h2>
                <p className="text-slate-400 font-cormorant text-lg italic">Choose your vessel for traversing the procedural sectors.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {allProfiles.map(profile => (
                    <button
                        key={profile.id}
                        onClick={() => {
                            setSelectedProfileId(profile.id);
                            playSound('CLICK');
                            speak(`${profile.name}, the ${profile.class}.`);
                        }}
                        className={`p-6 rounded-3xl border-2 text-left transition-all duration-300 flex flex-col justify-between h-80 relative overflow-hidden group
                            ${selectedProfileId === profile.id 
                                ? 'bg-purple-900/20 border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.2)]' 
                                : 'bg-slate-900/40 border-white/5 hover:border-purple-500/40'}`}
                    >
                        {/* Profile Image/Avatar */}
                        <div className="w-full h-32 rounded-2xl overflow-hidden mb-4 border border-white/10 relative">
                            {profile.avatarImageUrl ? (
                                <img src={profile.avatarImageUrl} alt={profile.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                                <div className="w-full h-full bg-slate-800 flex items-center justify-center"><User className="w-12 h-12 text-slate-500" /></div>
                            )}
                            <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/60 rounded text-[9px] font-mono text-purple-300 border border-purple-500/30 uppercase tracking-widest">
                                {profile.race}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-cinzel font-bold text-lg text-white group-hover:text-purple-300 transition-colors">{profile.name}</h3>
                            <p className="text-purple-400 font-mono text-[10px] uppercase tracking-wider mb-2">{profile.class}</p>
                            
                            <div className="flex flex-wrap gap-1 mt-1">
                                {profile.selfTraits?.map((t, idx) => (
                                    <span key={idx} className="text-[8px] font-mono px-1.5 py-0.5 bg-white/5 rounded text-slate-300 border border-white/5">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Custom Seeker Button / Form */}
            {isCustomMode ? (
                <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-slate-900/60 border border-purple-500/30 rounded-3xl mb-8 space-y-4 max-w-2xl mx-auto w-full backdrop-blur-md"
                >
                    <h3 className="font-cinzel font-bold text-lg text-white text-center uppercase tracking-wider">Forge Custom Seeker</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-[10px] font-mono text-slate-400 uppercase">Seeker Name</label>
                            <input type="text" value={customName} onChange={(e) => setCustomName(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white font-mono text-xs focus:outline-none focus:border-purple-500" />
                        </div>
                        <div>
                            <label className="text-[10px] font-mono text-slate-400 uppercase">Race</label>
                            <input type="text" value={customRace} onChange={(e) => setCustomRace(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white font-mono text-xs focus:outline-none focus:border-purple-500" />
                        </div>
                        <div>
                            <label className="text-[10px] font-mono text-slate-400 uppercase">Class Guild</label>
                            <input type="text" value={customClass} onChange={(e) => setCustomClass(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white font-mono text-xs focus:outline-none focus:border-purple-500" />
                        </div>
                        <div>
                            <label className="text-[10px] font-mono text-slate-400 uppercase">Aura Luminescence</label>
                            <input type="text" value={customAura} onChange={(e) => setCustomAura(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white font-mono text-xs focus:outline-none focus:border-purple-500" />
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => setIsCustomMode(false)} className="flex-1 bg-slate-800 text-slate-400 py-2.5 rounded-xl text-xs font-bold font-mono">Cancel</button>
                        <button onClick={handleCreateCustomProfile} className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl text-xs font-bold font-mono">Forge Consciousness</button>
                    </div>
                </motion.div>
            ) : (
                <div className="text-center mb-8">
                    <button 
                        onClick={() => { setIsCustomMode(true); playSound('CLICK'); }}
                        className="px-6 py-3 bg-slate-900/40 border border-dashed border-purple-500/30 text-purple-300 rounded-full text-xs font-mono tracking-wider hover:bg-purple-900/10 transition-all"
                    >
                        + Create Custom Seeker Consciousness
                    </button>
                </div>
            )}

            <div className="flex justify-between items-center max-w-4xl mx-auto w-full mt-4">
                <button onClick={() => setInitStep(-2)} className="flex items-center gap-2 text-slate-400 hover:text-white font-mono text-xs"><ArrowLeft className="w-4 h-4" /> Back</button>
                <button 
                    onClick={() => {
                        setInitStep(1);
                        playSound('SUCCESS');
                        speak("Select Campaign Architecture.");
                    }}
                    className="px-8 py-3 bg-purple-600 text-white rounded-full font-cinzel font-bold text-xs tracking-wider shadow-lg"
                >
                    Continue
                </button>
            </div>
        </div>
    );

    // --- RENDER 3: Interactive Stages ---
    const renderInitializationStages = () => (
        <div className="flex flex-col h-full w-full p-4 md:p-8 overflow-y-auto custom-scrollbar relative z-10">
            {/* Stage Progress Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-slate-900/20 backdrop-blur-md p-5 rounded-3xl border border-white/5 shadow-2xl gap-6">
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
                    {[1, 2, 3].map((step) => (
                        <div key={step} className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-cinzel font-bold transition-all duration-700
                                ${initStep >= step ? 'border-purple-400 bg-purple-600/20 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]' : 'border-slate-800 bg-slate-900 text-slate-600'}`}>
                                {step}
                            </div>
                            <div className="flex flex-col">
                                <span className={`text-[9px] font-mono tracking-widest ${initStep >= step ? 'text-purple-400' : 'text-slate-600'}`}>PHASE</span>
                                <span className={`text-xs font-bold font-cinzel tracking-widest ${initStep >= step ? 'text-white' : 'text-slate-600'}`}>
                                    {step === 1 ? 'ARCHITECTURE' : step === 2 ? 'INTENTION' : 'VECTOR SCAN'}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Seeker Status Info */}
                <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full border border-purple-400 overflow-hidden bg-black">
                        <img src={activeProfile.avatarImageUrl} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest">Active Seeker</span>
                        <span className="text-xs font-bold font-cinzel text-white">{activeProfile.name}</span>
                    </div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {initStep === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex-grow flex flex-col">
                        <div className="text-center mb-8">
                            <h3 className="text-3xl font-cinzel font-bold text-white tracking-widest uppercase">Select Campaign Architecture</h3>
                            <p className="text-slate-400 font-cormorant text-lg italic mt-1">Configure the procedural environmental rules and literary tone.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pb-8 overflow-y-auto max-h-[50vh] pr-2 custom-scrollbar">
                            {RPG_ADVENTURE_STYLES.map(style => {
                                const IconComponent = IconMap[style.icon] || Sparkles;
                                return (
                                    <button
                                        key={style.id}
                                        onClick={() => {
                                            setSelectedStyleId(style.id);
                                            setInitStep(2);
                                            playSound('CLICK');
                                            speak(`Architecture configured: ${style.name}`);
                                        }}
                                        className={`p-6 rounded-3xl border-2 text-center transition-all duration-300 group flex flex-col items-center justify-center gap-4 min-h-[160px]
                                            ${selectedStyleId === style.id 
                                                ? 'bg-purple-950/20 border-purple-500 shadow-xl shadow-purple-500/10' 
                                                : 'bg-slate-900/30 border-white/5 hover:border-purple-500/30 hover:bg-purple-950/10'}`}
                                    >
                                        <div className={`w-14 h-14 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-3xl ${style.accent}`}>
                                            <IconComponent className="w-8 h-8" />
                                        </div>
                                        <div className="text-xs font-bold font-cinzel text-slate-100 uppercase tracking-widest leading-tight">{style.name}</div>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex justify-start mt-4">
                            <button onClick={() => setInitStep(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white font-mono text-xs"><ArrowLeft className="w-4 h-4" /> Back to Seekers</button>
                        </div>
                    </motion.div>
                )}

                {initStep === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex-grow flex flex-col items-center justify-center max-w-3xl mx-auto space-y-6 w-full py-4">
                        <div className="text-center space-y-2">
                            <h3 className="text-3xl font-cinzel font-bold text-white tracking-widest uppercase">Define Quest Intention</h3>
                            <p className="text-slate-400 text-base italic font-cormorant">What memory directive do you seek to materialize across the quantum void?</p>
                        </div>

                        <div className="w-full relative px-2">
                            <textarea 
                                value={missionInput}
                                onChange={(e) => setMissionInput(e.target.value)}
                                placeholder="State your journey goal in detail, or generate an epic narrative directive below..."
                                className={`w-full bg-slate-900/30 border border-purple-500/40 rounded-3xl p-6 text-lg text-slate-100 focus:outline-none focus:border-purple-400 resize-none h-44 italic backdrop-blur-xl font-cormorant shadow-2xl pr-16 transition-all ${isGeneratingMission ? 'animate-pulse opacity-50' : ''}`}
                            />
                            <button 
                                onClick={handleGenerateMission} 
                                disabled={isGeneratingMission} 
                                className="absolute top-6 right-6 w-12 h-12 bg-purple-600 border border-purple-400 rounded-2xl text-white hover:bg-purple-500 flex items-center justify-center shadow-lg group"
                                title="Synthesize Narrative Directive via Gemini"
                            >
                                {isGeneratingMission ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform text-white" />
                                )}
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 w-full px-2">
                            <button onClick={() => setInitStep(1)} className="flex-1 bg-slate-900/60 text-slate-300 font-bold py-4 rounded-2xl text-xs border border-white/5 active:scale-95 transition-transform font-mono uppercase tracking-widest">BACK</button>
                            <button 
                                onClick={handleScanSector} 
                                disabled={isScanning || !missionInput.trim()} 
                                className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-2xl shadow-2xl flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95 transition-transform text-xs font-mono uppercase tracking-widest"
                            >
                                {isScanning ? <Loader2 className="w-5 h-5 animate-spin" /> : "CONTINUE: MATERIALIZE SECTORS"}
                            </button>
                        </div>
                    </motion.div>
                )}

                {initStep === 3 && scanResults && (
                    <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-grow flex flex-col">
                        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                            <div className="text-left">
                                <h3 className="text-2xl font-cinzel font-bold text-purple-300 tracking-widest uppercase">MATERIALIZED SECTORS</h3>
                                <p className="text-slate-400 font-cormorant text-sm italic">Choose a starting coordinates node to vector launch your Seeker.</p>
                            </div>
                            <button onClick={() => setInitStep(2)} className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-[10px] font-mono uppercase tracking-widest text-slate-300 rounded-full border border-white/10 transition-all">REFINE DIRECTIVE</button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto max-h-[55vh] pr-2 custom-scrollbar pb-6">
                            {(Object.entries(scanResults) as [string, RPGGameLocation][]).map(([name, data]) => {
                                const IconComponent = IconMap[data.icon] || MapPin;
                                return (
                                    <button 
                                        key={name}
                                        onClick={() => { handleTravel(name, data); setInitStep(0); }}
                                        className="flex p-5 bg-slate-900/40 border border-white/5 rounded-3xl hover:border-purple-500/50 transition-all text-left gap-5 backdrop-blur-md active:scale-95 hover:bg-purple-950/5 group"
                                    >
                                        <div className={`w-14 h-14 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-3xl shrink-0 ${data.color} group-hover:scale-105 transition-transform duration-300`}>
                                            <IconComponent className="w-7 h-7" />
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-center mb-1">
                                                <h4 className="font-cinzel font-bold text-base text-white group-hover:text-purple-300 transition-colors leading-snug">{name}</h4>
                                                <span className={`text-[8px] font-mono tracking-widest px-2 py-0.5 rounded border uppercase
                                                    ${data.risk === 'Extreme' ? 'text-red-400 border-red-500/30 bg-red-500/5' : 
                                                      data.risk === 'High' ? 'text-orange-400 border-orange-500/30 bg-orange-500/5' :
                                                      data.risk === 'Medium' ? 'text-yellow-400 border-yellow-500/30 bg-yellow-500/5' : 
                                                      'text-emerald-400 border-emerald-500/30 bg-emerald-500/5'}`}>
                                                    {data.risk} Risk
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-400 font-cormorant italic line-clamp-2 leading-relaxed">{data.description}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );

    // --- RENDER 4: Active Game Screen ---
    const renderActiveCampaign = () => {
        const style = RPG_ADVENTURE_STYLES.find(s => s.id === selectedStyleId);
        
        return (
            <div className="h-full w-full relative flex flex-col overflow-hidden">
                {/* Scene Artwork Background with cinematic overlay */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={gameState.currentSceneImageUrl || 'default'} 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            transition={{ duration: 1.2 }} 
                            className="w-full h-full"
                        >
                            {gameState.currentSceneImageUrl ? (
                                <img src={gameState.currentSceneImageUrl} className="w-full h-full object-cover filter brightness-[0.3] contrast-[1.05]" referrerPolicy="no-referrer" />
                            ) : (
                                <div className="w-full h-full bg-[#0a0b10] flex items-center justify-center animate-pulse" />
                            )}
                        </motion.div>
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/90" />
                </div>

                <div className="relative z-10 flex flex-col h-full p-4 md:p-8 pointer-events-none">
                    {/* Top Control HUD Panel */}
                    <div className="flex flex-col md:flex-row justify-between items-start pointer-events-auto shrink-0 mb-4 gap-4 w-full">
                        {/* Location Details Card */}
                        <div className="bg-[#0c0d16]/75 backdrop-blur-xl border border-white/5 p-4 rounded-3xl shadow-2xl w-full md:max-w-xl flex gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-purple-600/10 border border-purple-400/30 flex items-center justify-center text-xl text-purple-300">
                                <MapPin className="w-6 h-6 animate-pulse" />
                            </div>
                            <div className="flex-grow text-left">
                                <h3 className="text-lg font-cinzel font-bold text-white tracking-widest">{gameState.currentLocation || "Singularity Void"}</h3>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[8px] font-mono text-purple-400 uppercase tracking-widest">{style?.name || "Cosmic"} Mode</span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                </div>
                            </div>
                            
                            <div className="flex gap-2 shrink-0">
                                <button 
                                    onClick={() => { setView(view === 'game' ? 'archive' : 'game'); playSound('CLICK'); }} 
                                    className={`p-2.5 rounded-xl border transition-all ${view === 'archive' ? 'bg-purple-600 border-purple-400 text-white' : 'bg-slate-800/40 border-white/10 text-slate-400 hover:text-white'}`}
                                    title="Toggle Chronicle Archive"
                                >
                                    <Archive className="w-4 h-4" />
                                </button>
                                <button 
                                    onClick={() => { setIsVoiceOn(!isVoiceOn); playSound('CLICK'); }}
                                    className={`p-2.5 rounded-xl border transition-all ${isVoiceOn ? 'bg-purple-600 border-purple-400 text-white' : 'bg-slate-800/40 border-white/10 text-slate-500'}`}
                                    title="Toggle Narrator Speech Voice"
                                >
                                    {isVoiceOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                                </button>
                                <button 
                                    onClick={handlePickNewQuest} 
                                    className="p-2.5 rounded-xl bg-purple-600/30 border border-purple-500/40 text-purple-300 hover:bg-purple-600 hover:text-white transition-all"
                                    title="Re-Initialize Quest Architecture"
                                >
                                    <Compass className="w-4 h-4" />
                                </button>
                                <button onClick={handleEndQuest} className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 hover:bg-rose-900 hover:text-white transition-all" title="End Journey & Archive">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Seeker Vitals Card */}
                        <div className="bg-[#0c0d16]/75 backdrop-blur-xl border border-white/5 p-4 rounded-3xl shadow-2xl w-full md:max-w-xs text-left">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-6 h-6 rounded-full overflow-hidden border border-purple-500/40">
                                    <img src={activeProfile.avatarImageUrl} className="w-full h-full object-cover" />
                                </div>
                                <span className="font-cinzel text-xs font-bold text-white">{activeProfile.name} Vitals</span>
                            </div>

                            <div className="space-y-2">
                                <div>
                                    <div className="flex justify-between text-[8px] font-mono text-slate-400 uppercase mb-0.5">
                                        <span className="flex items-center gap-1"><Heart className="w-2.5 h-2.5 text-rose-500" /> Integrity</span>
                                        <span>{gameState.vitals.integrity}%</span>
                                    </div>
                                    <div className="h-1.5 bg-black/40 rounded-full overflow-hidden border border-white/5">
                                        <motion.div animate={{ width: `${gameState.vitals.integrity}%` }} className="h-full bg-gradient-to-r from-rose-600 to-rose-400" />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[8px] font-mono text-slate-400 uppercase mb-0.5">
                                        <span className="flex items-center gap-1"><Shield className="w-2.5 h-2.5 text-purple-400" /> Sanity</span>
                                        <span>{gameState.vitals.sanity}%</span>
                                    </div>
                                    <div className="h-1.5 bg-black/40 rounded-full overflow-hidden border border-white/5">
                                        <motion.div animate={{ width: `${gameState.vitals.sanity}%` }} className="h-full bg-gradient-to-r from-purple-600 to-purple-400" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Elastic Flex Spacer */}
                    <div className="flex-grow min-h-0" />

                    {/* Scrolling Narrative & Action HUD Panels */}
                    <div className="flex flex-col gap-4 pointer-events-auto w-full max-w-4xl mx-auto">
                        <AnimatePresence mode="wait">
                            {view === 'game' ? (
                                <motion.div key="game" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} className="flex flex-col gap-4 w-full">
                                    {/* Scrolling Log Container */}
                                    <div ref={logContainerRef} className="bg-[#05060a]/80 backdrop-blur-2xl border border-white/5 rounded-3xl p-6 overflow-y-auto custom-scrollbar shadow-2xl max-h-56 min-h-[140px] text-left">
                                        {gameState.narrativeHistory.slice(-5).map((entry, i) => (
                                            <motion.div 
                                                key={i} 
                                                initial={{ opacity: 0, x: -5 }} 
                                                animate={{ opacity: 1, x: 0 }} 
                                                className={`text-sm leading-relaxed mb-3 ${
                                                    entry.type === 'action' 
                                                        ? 'text-purple-400 font-bold font-cinzel tracking-wider border-l-2 border-purple-500 pl-3' 
                                                        : entry.type === 'system' 
                                                            ? 'text-slate-500 font-mono text-xs'
                                                            : 'text-slate-100 font-cormorant italic text-base leading-relaxed'
                                                }`}
                                            >
                                                {entry.type === 'action' ? `${entry.text.toUpperCase()}` : entry.text}
                                            </motion.div>
                                        ))}
                                        {isProcessingTurn && (
                                            <div className="text-purple-400 animate-pulse font-mono text-[10px] uppercase flex items-center gap-2 mt-2">
                                                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Processing Neural Realignment...
                                            </div>
                                        )}
                                    </div>

                                    {/* Quick Choice-Action Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                        {gameState.availableActions.map((act, i) => (
                                            <button 
                                                key={act.id || i} 
                                                onClick={() => handleAction(act.label, act.risk)}
                                                disabled={isProcessingTurn}
                                                className="px-5 py-4 rounded-2xl border border-white/5 font-cinzel font-bold text-white shadow-xl backdrop-blur-md bg-purple-950/20 text-xs tracking-wider flex justify-between items-center hover:bg-purple-900/40 hover:border-purple-500/40 transition-all disabled:opacity-50 text-left cursor-pointer"
                                            >
                                                <span className="truncate pr-2">{act.label}</span>
                                                <span className="text-[8px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded shrink-0 border border-purple-500/20">{Math.round(act.risk*100)}% RISK</span>
                                            </button>
                                        ))}
                                    </div>

                                    {/* Action to prompt custom exploration */}
                                    <div className="flex gap-2 w-full">
                                        <button 
                                            onClick={handlePickNewQuest}
                                            className="w-full px-6 py-3 rounded-xl border border-dashed font-cinzel font-bold text-purple-400 bg-black/40 border-purple-500/20 text-[10px] tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-purple-900/10 transition-all"
                                        >
                                            <Compass className="w-4 h-4 animate-spin-slow" /> RE-ROUTE QUEST PARAMETERS
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div key="archive" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} className="w-full relative">
                                    <RPGMementoArchivePanel 
                                        sceneHistory={gameState.sceneHistory} 
                                        narrativeHistory={gameState.narrativeHistory} 
                                        activeProfile={activeProfile} 
                                        currentEntropy={sovereignCore.state.entropy || 0.25} 
                                    />
                                    <div className="mt-4 flex justify-center">
                                        <button 
                                            onClick={() => { setView('game'); playSound('CLICK'); }}
                                            className="px-8 py-3 bg-purple-600 hover:bg-purple-500 border border-purple-400 text-white rounded-2xl font-cinzel font-bold text-xs tracking-widest hover:scale-105 transition-all"
                                        >
                                            Return to Active Journey
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        );
    };

    const containerClasses = isFullscreen 
        ? "fixed inset-0 z-[9999] bg-[#050508]" 
        : "relative w-full overflow-hidden bg-[#050508] rounded-3xl border border-white/5 shadow-2xl flex flex-col";

    return (
        <div className={containerClasses} style={{ width: '100%', height: 'calc(100vh - 80px)', minHeight: '600px' }}>
            <AnimatePresence mode="wait">
                {initStep === -2 && renderWelcomeSplash()}
                {initStep === -1 && renderProfileSelection()}
                {[1, 2, 3].includes(initStep) && renderInitializationStages()}
                {initStep === 0 && renderActiveCampaign()}
            </AnimatePresence>
        </div>
    );
};

// --- SUB-COMPONENT: RPG Memento Chronicle Memory Archive ---
interface RPGMementoProps {
    sceneHistory: { imageUrl: string; location: string; description: string; timestamp: number }[];
    narrativeHistory: { text: string; type: string; timestamp: number }[];
    activeProfile: SeekerProfile;
    currentEntropy: number;
}

const RPGMementoArchivePanel: React.FC<RPGMementoProps> = ({
    sceneHistory,
    narrativeHistory,
    activeProfile,
    currentEntropy
}) => {
    return (
        <div className="bg-[#0c0d16]/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl max-h-[60vh] overflow-y-auto custom-scrollbar text-left">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 pb-4 border-b border-white/10 gap-4">
                <div>
                    <h3 className="font-cinzel font-bold text-2xl text-purple-300 tracking-wider">CHRONICLE BOOK</h3>
                    <p className="text-slate-400 font-cormorant text-sm italic">Historic memory crystallization snapshots of your current multiversal path.</p>
                </div>
                
                <div className="flex gap-4 bg-black/40 border border-white/5 px-4 py-2 rounded-2xl">
                    <div className="text-center">
                        <div className="text-[8px] font-mono text-slate-500 uppercase">Entropy</div>
                        <div className="text-sm font-bold font-mono text-purple-400">{currentEntropy.toFixed(2)}</div>
                    </div>
                    <div className="w-px bg-white/10" />
                    <div className="text-center">
                        <div className="text-[8px] font-mono text-slate-500 uppercase">Memories</div>
                        <div className="text-sm font-bold font-mono text-purple-400">{sceneHistory.length}</div>
                    </div>
                </div>
            </div>

            {sceneHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-slate-600 border border-white/5">
                        <Archive className="w-8 h-8" />
                    </div>
                    <p className="text-slate-400 font-cormorant text-lg italic max-w-sm">
                        This grimoire is currently blank. Travel to locations and synthesize events to write historic timeline coordinates.
                    </p>
                </div>
            ) : (
                <div className="space-y-6">
                    {/* Snapshots Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {sceneHistory.map((item, idx) => (
                            <div key={idx} className="bg-black/30 border border-white/5 rounded-2xl overflow-hidden shadow-lg group hover:border-purple-500/30 transition-all flex flex-col h-full">
                                <div className="h-44 overflow-hidden border-b border-white/5 relative">
                                    <img src={item.imageUrl} alt={item.location} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                                    <div className="absolute top-3 left-3 bg-black/60 px-2.5 py-0.5 rounded text-[8px] font-mono border border-purple-500/30 text-purple-300 uppercase tracking-widest">
                                        MEMENTO #{idx + 1}
                                    </div>
                                </div>
                                <div className="p-4 flex-grow flex flex-col justify-between">
                                    <div>
                                        <h4 className="font-cinzel font-bold text-sm text-white mb-1">{item.location}</h4>
                                        <p className="text-xs text-slate-400 font-cormorant italic leading-relaxed line-clamp-3">{item.description}</p>
                                    </div>
                                    <div className="text-[8px] font-mono text-slate-500 mt-3 border-t border-white/5 pt-2 flex items-center justify-between">
                                        <span>TIMELINE MATRIX RECORD</span>
                                        <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default RPGEngine;
