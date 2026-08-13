import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Cpu, Network, Database, Zap, GitBranch, Server, Activity, 
    Target, Calendar, TrendingUp, ShieldAlert, Lightbulb,
    DollarSign, Users, MessageSquare, Truck, Megaphone, Settings,
    BrainCircuit, RefreshCw, MessageCircle, HeartHandshake,
    Lock, Plug, BarChart, Layout, Wrench, Sparkles,
    Download, Copy, Plus, Trash2, Play, Check, Sliders, FileText, Brain
} from 'lucide-react';
import { ALL_AGENTS } from '../constants';
import { sovereignCore } from '../SovereignCore';

type TabId = 'architecture' | 'decision' | 'operations' | 'learning' | 'communication' | 'ethics' | 'security' | 'integration' | 'monitoring' | 'ux' | 'maintenance' | 'advanced' | 'agents';

interface Tab {
    id: TabId;
    label: string;
    icon: React.ReactNode;
}

export interface SystemDirective {
    id: string;
    agent: string;
    objective: string;
    impact: string;
    priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    timestamp: string;
}

const tabs: Tab[] = [
    { id: 'architecture', label: 'Core Architecture', icon: <Server className="w-4 h-4" /> },
    { id: 'decision', label: 'Decision & Planning', icon: <Target className="w-4 h-4" /> },
    { id: 'operations', label: 'Business Ops', icon: <BriefcaseIcon className="w-4 h-4" /> },
    { id: 'agents', label: 'Agent Configuration', icon: <Cpu className="w-4 h-4" /> },
    { id: 'learning', label: 'Learning & Adaptation', icon: <BrainCircuit className="w-4 h-4" /> },
    { id: 'communication', label: 'Communication', icon: <MessageCircle className="w-4 h-4" /> },
    { id: 'ethics', label: 'Ethical Framework', icon: <HeartHandshake className="w-4 h-4" /> },
    { id: 'security', label: 'Security & Compliance', icon: <Lock className="w-4 h-4" /> },
    { id: 'integration', label: 'Integration', icon: <Plug className="w-4 h-4" /> },
    { id: 'monitoring', label: 'Monitoring & Reporting', icon: <BarChart className="w-4 h-4" /> },
    { id: 'ux', label: 'User Experience', icon: <Layout className="w-4 h-4" /> },
    { id: 'maintenance', label: 'Self-Management', icon: <Wrench className="w-4 h-4" /> },
    { id: 'advanced', label: 'Advanced Capabilities', icon: <Sparkles className="w-4 h-4" /> },
];

function BriefcaseIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
    )
}

interface AgentOSDashboardProps {
    activeView?: string;
}

const AgentOSDashboard: React.FC<AgentOSDashboardProps> = ({ activeView }) => {
    const [activeTab, setActiveTab] = useState<TabId>('architecture');

    useEffect(() => {
        if (activeView === 'AGENTS') {
            setActiveTab('agents');
        }
    }, [activeView]);
    const [agentsList, setAgentsList] = useState<any[]>(() => {
        return ALL_AGENTS.map(agent => ({
            ...agent,
            provider: agent.division === 'AI/CODEXA' ? 'Google Cloud' : agent.division === 'Creative/Mythic' ? 'Anthropic' : agent.division === 'Technology/Product' ? 'Local Network' : 'OpenAI',
            model: agent.name === 'ARIA-CORE' ? 'Gemini 3.5 Flash' : agent.name === 'MUSE-PRIME' ? 'Claude 3.5 Sonnet' : agent.name === 'TALOS-NEXUS' ? 'Llama 3 70B' : 'GPT-4o',
            temperature: 0.7,
            maxTokens: 4096,
            systemPrompt: `You are ${agent.name}, the ${agent.role}. Embody the personality of: ${agent.personality || 'collaborative, rational master'}. Execute decisions with highest precision aligned with client intent.`,
            latency: Math.floor(Math.random() * 200) + 120, // ms
            throughput: Math.floor(Math.random() * 40) + 60, // tokens/sec
            successRate: 98.5
        }));
    });
    const [selectedAgentName, setSelectedAgentName] = useState<string>('ARIA-CORE');
    const [testQuery, setTestQuery] = useState('Retrieve sovereign lattice configuration.');
    const [isSimulating, setIsSimulating] = useState(false);
    const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
    const [simulatorOutput, setSimulatorOutput] = useState('');
    const [newAgentForm, setNewAgentForm] = useState({
        name: '',
        role: '',
        division: 'AI/CODEXA',
        personality: '',
        expertises: '',
        provider: 'Google Cloud',
        model: 'Gemini 3.5 Flash'
    });
    const [showNewAgentModal, setShowNewAgentModal] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [divisionFilter, setDivisionFilter] = useState('ALL');
    const [directives, setDirectives] = useState<SystemDirective[]>([
        {
            id: 'DIR-001',
            agent: 'ARIA-CORE',
            objective: 'Defragment Firecracker memory substrates to optimize low-latency quantum execution of financial pipelines.',
            impact: 'Est. 41.2ms latency offset, increases system clock throughput.',
            priority: 'CRITICAL',
            status: 'PENDING',
            timestamp: '02:15:32-07:00'
        },
        {
            id: 'DIR-002',
            agent: 'MUSE-PRIME',
            objective: 'Synthesize standard mythic lore patterns into the business-ops user experience to boost team resonance parameters.',
            impact: 'Improves narrative brand coherence and emotional rating of delegates (+12%).',
            priority: 'HIGH',
            status: 'PENDING',
            timestamp: '02:16:11-07:00'
        },
        {
            id: 'DIR-003',
            agent: 'TALOS-NEXUS',
            objective: 'Trigger sandbox build system pre-compilation to prevent container initialization cold starts during peak traffic.',
            impact: 'Provides 100% warm-standby container allocation for Gnosis agents.',
            priority: 'MEDIUM',
            status: 'PENDING',
            timestamp: '02:18:04-07:00'
        },
        {
            id: 'DIR-004',
            agent: 'HELIOS-VERTEX',
            objective: 'Re-align global arbitrage strategy coefficients to prioritize sovereign region networks with lower transaction taxes.',
            impact: 'Potential tax compliance overhead reduction by 5.4%.',
            priority: 'LOW',
            status: 'PENDING',
            timestamp: '02:19:12-07:00'
        }
    ]);
    const [isConsultingArchitect, setIsConsultingArchitect] = useState(false);

    const approveDirective = (id: string) => {
        setDirectives(prev => prev.map(dir => {
            if (dir.id === id) {
                sovereignCore.emitLog(dir.agent, 'DIRECTIVE_APPROVED', `Approved proposed objective (${dir.id}): ${dir.objective}`);
                return { ...dir, status: 'APPROVED' };
            }
            return dir;
        }));
    };

    const rejectDirective = (id: string) => {
        setDirectives(prev => prev.map(dir => {
            if (dir.id === id) {
                sovereignCore.emitLog(dir.agent, 'DIRECTIVE_REJECTED', `Rejected proposed objective (${dir.id}): ${dir.objective}`);
                return { ...dir, status: 'REJECTED' };
            }
            return dir;
        }));
    };

    const consultArchitectForDirective = () => {
        if (isConsultingArchitect) return;
        setIsConsultingArchitect(true);
        sovereignCore.emitLog('ARIA-CORE', 'CONSULTATION', 'Initiating high-congruence model query for predictive strategic directives...');

        setTimeout(() => {
            const templates = [
                {
                    objective: "Establish automatic multi-region failover protocols on Kubernetes clusters during API rate limit anomalies.",
                    impact: "Reduces client-facing outage possibility to virtual zero (+99.999% reliability).",
                    priority: "CRITICAL" as const,
                    agent: "Orion-Sentinel"
                },
                {
                    objective: "Inject synthetic Gnosis context frames during heavy inference schedules of Qwen models.",
                    impact: "Improves real-time query coherence under concurrent token allocation limits.",
                    priority: "HIGH" as const,
                    agent: "ARIA-CORE"
                },
                {
                    objective: "Integrate ethical telemetry audit reports with Git Branch compliance validation templates.",
                    impact: "Guarantees 100% adherence to UN Global Compact values by agent commit operations.",
                    priority: "MEDIUM" as const,
                    agent: "Atlas-Protocol"
                },
                {
                    objective: "Refactor multi-agent consensus polling using deterministic SeededPRNG and Gnosis embeddings.",
                    impact: "Substantially limits model hallucinations in strategic decisions (est. -33%).",
                    priority: "HIGH" as const,
                    agent: "ARIA-CORE"
                },
                {
                    objective: "Align the Direct Current vectors automatically with the current local time circadian rhythm.",
                    impact: "Improves overall energy utility and harmonic resonance within the host processor.",
                    priority: "LOW" as const,
                    agent: "HELIOS-VERTEX"
                }
            ];

            const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
            const timeStr = new Date().toLocaleTimeString();
            const newId = `DIR-00${directives.length + 1}`;

            const newDirective: SystemDirective = {
                id: newId,
                agent: randomTemplate.agent,
                objective: randomTemplate.objective,
                impact: randomTemplate.impact,
                priority: randomTemplate.priority,
                status: 'PENDING',
                timestamp: timeStr
            };

            setDirectives(prev => [newDirective, ...prev]);
            sovereignCore.emitLog('ARIA-CORE', 'PROPOSAL', `Generated new strategic directive ${newId} for ${randomTemplate.agent}`);
            setIsConsultingArchitect(false);
        }, 1500);
    };

    const selectedAgent = agentsList.find(a => a.name === selectedAgentName) || agentsList[0];

    const exportAllConfigs = () => {
        const configData = JSON.stringify(agentsList, null, 2);
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(configData);
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", "angelic_agents_profile.json");
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        sovereignCore.emitLog('SYSTEM', 'EXPORT', `Successfully exported configurations for ${agentsList.length} global agents.`);
    };

    const copyConfigsToClipboard = () => {
        const configData = JSON.stringify(agentsList, null, 2);
        navigator.clipboard.writeText(configData);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
        sovereignCore.emitLog('SYSTEM', 'COPY', `Copied active multi-agent system configurations to clipboard.`);
    };

    const formQuorumCollective = () => {
        const agentNames = agentsList.map(a => a.name);
        sovereignCore.formCollective(agentNames, "Sovereign Quorum Collective");
        sovereignCore.emitLog('SYSTEM', 'CONVERGENCE', `Sovereign collective formed with ${agentsList.length} members.`);
        alert(`Sovereign Quorum Collective containing [${agentNames.join(', ')}] has been initialized! Core and Gnosis sync active.`);
    };

    const updateSelectedAgent = (fields: Partial<any>) => {
        setAgentsList(prev => prev.map(a => {
            if (a.name === selectedAgentName) {
                return { ...a, ...fields };
            }
            return a;
        }));
    };

    const deleteAgent = (agentName: string) => {
        if (['ARIA-CORE', 'MUSE-PRIME', 'TALOS-NEXUS'].includes(agentName)) {
            alert('Cannot delete core primes from system lineage.');
            return;
        }
        setAgentsList(prev => prev.filter(a => a.name !== agentName));
        if (selectedAgentName === agentName) {
            setSelectedAgentName('ARIA-CORE');
        }
        sovereignCore.emitLog('SYSTEM', 'DEPROVISION', `Deprovisioned agent delegate: ${agentName}`);
    };

    const handleAddNewAgent = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newAgentForm.name || !newAgentForm.role) return;

        const canonicalName = newAgentForm.name.toUpperCase().replace(/\s+/g, '-');
        
        // Prevent duplicates
        if (agentsList.some(a => a.name === canonicalName)) {
            alert('Agent with this identification signature already exists.');
            return;
        }

        const newAgent = {
            name: canonicalName,
            role: newAgentForm.role,
            division: newAgentForm.division,
            personality: newAgentForm.personality || 'Resourceful, autonomous',
            expertise: newAgentForm.expertises ? newAgentForm.expertises.split(',').map(ex => ex.trim()).filter(Boolean) : ['Inference'],
            isPrime: false,
            avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${canonicalName}`,
            provider: newAgentForm.provider,
            model: newAgentForm.model,
            temperature: 0.7,
            maxTokens: 2048,
            capabilities: ['sovereignty_lock'],
            systemPrompt: `You are ${canonicalName}, the ${newAgentForm.role}. Embody the personality of: ${newAgentForm.personality || 'collaborative, rational master'}. Execute tasks with high efficiency.`,
            latency: Math.floor(Math.random() * 150) + 100,
            throughput: Math.floor(Math.random() * 40) + 50,
            successRate: 99.0
        };

        setAgentsList(prev => [...prev, newAgent]);
        setSelectedAgentName(canonicalName);
        setShowNewAgentModal(false);
        setNewAgentForm({
            name: '',
            role: '',
            division: 'AI/CODEXA',
            personality: '',
            expertises: '',
            provider: 'Google Cloud',
            model: 'Gemini 3.5 Flash'
        });
        sovereignCore.emitLog('SYSTEM', 'PROVISION', `Successfully spawned virtual intelligence: ${canonicalName}`);
    };

    const executeSimulatedCognition = (agentName: string) => {
        if (isSimulating) return;
        setIsSimulating(true);
        setSimulationLogs([]);
        setSimulatorOutput('');

        const agent = agentsList.find(a => a.name === agentName) || agentsList[0];
        const logs = [
            `[${agentName}] ⚡ ENGAGING NEURAL COUPLING...`,
            `[${agentName}] 🔐 Securing boundary handshake with local sandboxed context...`,
            `[${agentName}] 🔍 Grounding schema analysis in the [${agent.division}] division...`,
            `[${agentName}] 🧬 Running latent space parsing (Model: ${agent.model} | Temp: ${agent.temperature})...`,
            `[${agentName}] 🎲 Wavefunction coherence stabilized at: ${(99.9 / (1 + agent.temperature * 0.12)).toFixed(1)}%`
        ];

        let logIdx = 0;
        const logInterval = setInterval(() => {
            if (logIdx < logs.length) {
                setSimulationLogs(prev => [...prev, logs[logIdx]]);
                logIdx++;
            } else {
                clearInterval(logInterval);
                let fullReply = "";
                if (agent.name === 'ARIA-CORE') {
                    fullReply = `[SYSTEM ARCHITECTURE RATIFICATION - ARIA-CORE]\n\nProcessing inquiry: "${testQuery}"\nResolution sequence: 100% SUCCESS.\n\n"System parameters aligned. I have mapped the multi-agent orchestration lattice onto Firecracker microVM virtual isolation nodes. The microkernels are executing safely behind secure firewalls. Coherence is locked at optimal quantum limits. Ready for task execution."`;
                } else if (agent.name === 'MUSE-PRIME') {
                    fullReply = `[COGNITIVE NARRATIVE TAPESTRY - MUSE-PRIME]\n\nProcessing inquiry: "${testQuery}"\nResolution sequence: 100% MYTHIC RESIDUUM.\n\n"The thread is drawn, spun and woven. I have refactored your instruction into a living, scalable narrative archetype. We represent this model not merely as lines of text, but as a symbolic consensus that unites our division. Proceed with imaginative confidence."`;
                } else if (agent.name === 'TALOS-NEXUS') {
                    fullReply = `[QUANTUM HARDWARE FORGE - TALOS-NEXUS]\n\nProcessing inquiry: "${testQuery}"\nResolution sequence: 100% COMPILED.\n\n"Binary compilation successfully executed. Codebases and virtual interfaces have been safely packaged into light, optimized containers running on our high-efficiency cluster. Memory consumption remains nominal at only math limits."`;
                } else if (agent.name === 'HELIOS-VERTEX') {
                    fullReply = `[STRATEGIC DECISION ENGINE - HELIOS-VERTEX]\n\nProcessing inquiry: "${testQuery}"\nResolution sequence: 100% EFFICIENCY OPTIMIZATION.\n\n"Strategic layout completed. Allocating real-time computation power across different sovereign regions to boost arbitrage. The transaction success estimation is optimized at +41.13% return. Recommended deployment starts immediately."`;
                } else {
                    fullReply = `[COGNITIVE DELEGATE ACTIVE: ${agent.name}]\n\nProcessing inquiry: "${testQuery}"\nResolution sequence: 100% OK.\n\n"Under my role of ${agent.role} within the ${agent.division} division, I have evaluated the context guidelines and adjusted performance parameters. All telemetry states confirm nominal performance. System is completely aligned and integrated."`;
                }

                const words = fullReply.split(' ');
                let wordIdx = 0;
                const wordInterval = setInterval(() => {
                    if (wordIdx < words.length) {
                        setSimulatorOutput(prev => prev + (wordIdx === 0 ? '' : ' ') + words[wordIdx]);
                        wordIdx++;
                    } else {
                        clearInterval(wordInterval);
                        setIsSimulating(false);
                        setSimulationLogs(prev => [...prev, `[${agentName}] ✅ COGNITION SEQUENCING COMPLETED.`]);
                    }
                }, 40);
            }
        }, 300);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'architecture':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-cyan-400">Core System Architecture</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Cpu />} title="Modular Microservices" desc="Loosely coupled components for scalability and maintainability." />
                            <FeatureCard icon={<Network />} title="Multi-Agent Orchestration" desc="Coordination between specialized agents (e.g., finance, HR, logistics)." />
                            <FeatureCard icon={<Database />} title="State Persistence" desc="Reliable storage of system state, transactions, and historical data." />
                            <FeatureCard icon={<Zap />} title="Event-Driven Architecture" desc="Real‑time reaction to internal and external events." />
                            <FeatureCard icon={<Plug />} title="API Gateway" desc="Unified interface for internal and external integrations." />
                            <FeatureCard icon={<GitBranch />} title="Version Control" desc="Track changes in business processes, agent behaviors, and configurations." />
                            <FeatureCard icon={<Activity />} title="High Availability & Failover" desc="Ensure 24/7 operation with automatic recovery." />
                            <FeatureCard icon={<Server />} title="Resource Management" desc="Dynamic allocation of compute, memory, and storage." />
                        </div>
                    </div>
                );
            case 'decision':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-purple-400">Autonomous Decision-Making & Planning</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Target />} title="Goal Decomposition" desc="Break high‑level business objectives into actionable tasks." />
                            <FeatureCard icon={<Calendar />} title="Priority Scheduling" desc="Rank tasks based on urgency, impact, and resource availability." />
                            <FeatureCard icon={<RefreshCw />} title="Real‑Time Optimization" desc="Adjust plans dynamically as conditions change." />
                            <FeatureCard icon={<TrendingUp />} title="Predictive Analytics" desc="Forecast demand, market trends, and potential bottlenecks." />
                            <FeatureCard icon={<Activity />} title="Simulation & What‑If Analysis" desc="Test scenarios before committing resources." />
                            <FeatureCard icon={<ShieldAlert />} title="Risk Assessment" desc="Identify and quantify operational, financial, and reputational risks." />
                            <FeatureCard icon={<GitBranch />} title="Strategic Planning" desc="Generate long‑term roadmaps aligned with business vision." />
                            <FeatureCard icon={<Lightbulb />} title="Innovation Generation" desc="Propose novel ideas, process improvements, or product enhancements." />
                        </div>
                    </div>
                );
            case 'operations':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-emerald-400">Business Operations Functions</h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                            <OpsSection title="Financial Management" icon={<DollarSign className="text-emerald-400" />} items={[
                                "Automated bookkeeping, invoicing, and expense tracking.",
                                "Budgeting and forecasting with variance analysis.",
                                "Tax compliance and reporting.",
                                "Real‑time cash flow monitoring."
                            ]} />
                            <OpsSection title="Human Resources" icon={<Users className="text-blue-400" />} items={[
                                "Talent acquisition: screen candidates, schedule interviews.",
                                "Performance management: track KPIs, provide feedback.",
                                "Payroll processing and benefits administration.",
                                "Employee engagement and sentiment analysis."
                            ]} />
                            <OpsSection title="CRM" icon={<MessageSquare className="text-pink-400" />} items={[
                                "Lead scoring and nurturing.",
                                "Personalized communication across channels.",
                                "Customer support automation.",
                                "Churn prediction and retention strategies."
                            ]} />
                            <OpsSection title="Supply Chain & Logistics" icon={<Truck className="text-orange-400" />} items={[
                                "Inventory optimization and demand forecasting.",
                                "Supplier selection and negotiation.",
                                "Order tracking and exception handling.",
                                "Route planning and delivery scheduling."
                            ]} />
                            <OpsSection title="Marketing & Sales" icon={<Megaphone className="text-purple-400" />} items={[
                                "Campaign planning and execution.",
                                "Content generation (ads, emails, social posts).",
                                "A/B testing and conversion optimization.",
                                "Market research and competitor analysis."
                            ]} />
                            <OpsSection title="Operations & Workflow" icon={<Settings className="text-gray-400" />} items={[
                                "Business process automation (BPA).",
                                "Task assignment and progress tracking.",
                                "Quality control and exception handling.",
                                "Document generation and management."
                            ]} />
                        </div>
                    </div>
                );
            case 'agents':
                const filteredAgents = agentsList.filter(agent => {
                    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                          agent.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                          (agent.personality || '').toLowerCase().includes(searchQuery.toLowerCase());
                    const matchesDivision = divisionFilter === 'ALL' || agent.division === divisionFilter;
                    return matchesSearch && matchesDivision;
                });

                return (
                    <div className="space-y-6">
                        {/* Top action header */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/60 p-4 rounded-lg border border-slate-800">
                            <div>
                                <h3 className="text-xl font-orbitron font-bold text-indigo-400">Quantum Intelligence Co-Orchestrator</h3>
                                <p className="text-xs text-slate-400 mt-1 font-mono">Dynamic multi-model provisioning and live behavior tuning.</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <button 
                                    onClick={formQuorumCollective}
                                    className="px-3 py-1.5 bg-indigo-600/20 text-indigo-300 hover:bg-slate-800 border border-indigo-500/30 text-[11px] font-bold rounded flex items-center gap-1.5 transition-all cursor-pointer"
                                    id="btn-sync-collective"
                                >
                                    <Brain className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                                    SYNC COLLECTIVE QUORUM
                                </button>
                                <button 
                                    onClick={exportAllConfigs}
                                    className="px-3 py-1.5 bg-emerald-600/20 text-emerald-300 hover:bg-slate-800 border border-emerald-500/30 text-[11px] font-bold rounded flex items-center gap-1.5 transition-all cursor-pointer"
                                    id="btn-export-profile"
                                >
                                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                                    EXPORT PROFILE JSON
                                </button>
                                <button 
                                    onClick={copyConfigsToClipboard}
                                    className="px-3 py-1.5 bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold rounded flex items-center gap-1.5 transition-all cursor-pointer"
                                    id="btn-copy-configs"
                                >
                                    {copySuccess ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                                    {copySuccess ? 'COPIED!' : 'COPY CONFIGS'}
                                </button>
                            </div>
                        </div>

                        {/* Search + Division Filters */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative flex-1">
                                <input 
                                    type="text"
                                    placeholder="Search agents by system identifier, role or background..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50"
                                    id="search-agents-input"
                                />
                                <div className="absolute left-3 top-2.5">
                                    <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex gap-1 overflow-x-auto min-w-max pb-1 sm:pb-0">
                                {['ALL', 'AI/CODEXA', 'Creative/Mythic', 'Technology/Product', 'Business Operations'].map(div => (
                                    <button
                                        key={div}
                                        onClick={() => setDivisionFilter(div)}
                                        className={`px-3 py-1.5 rounded text-[10px] font-bold font-mono border transition-all cursor-pointer ${
                                            divisionFilter === div 
                                                ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' 
                                                : 'bg-transparent text-slate-400 border-slate-800 hover:border-slate-700'
                                        }`}
                                    >
                                        {div === 'ALL' ? 'ALL DIVISIONS' : div.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Agent Workspace grid & Active Dossier details split */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                            {/* Left Col: Master Roster List */}
                            <div className="lg:col-span-5 space-y-4">
                                <div className="flex justify-between items-center bg-slate-900/40 px-3 py-2 rounded border border-slate-800">
                                    <span className="text-[10px] font-bold font-orbitron text-indigo-400 tracking-wider">AGENT ROSTER ({filteredAgents.length})</span>
                                    <button 
                                        onClick={() => setShowNewAgentModal(true)}
                                        className="text-[10px] font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono cursor-pointer"
                                        id="btn-spawn-delegate"
                                    >
                                        <Plus className="w-3 h-3" /> SPAWN DELEGATE
                                    </button>
                                </div>

                                <div className="space-y-2.5 max-h-[580px] overflow-y-auto custom-scrollbar pr-1">
                                    {filteredAgents.length === 0 ? (
                                        <div className="p-8 text-center bg-slate-900/30 border border-slate-800 rounded-lg">
                                            <p className="text-xs text-slate-500 italic">No agents match selected filters.</p>
                                        </div>
                                    ) : (
                                        filteredAgents.map(ag => {
                                            const isSel = ag.name === selectedAgentName;
                                            return (
                                                <div 
                                                    key={ag.name}
                                                    onClick={() => setSelectedAgentName(ag.name)}
                                                    className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between group ${
                                                        isSel 
                                                            ? 'bg-indigo-950/30 border-indigo-500/50 shadow-[0_0_12px_rgba(99,102,241,0.08)]' 
                                                            : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                                                    }`}
                                                    id={`agent-row-${ag.name}`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <img 
                                                            src={ag.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${ag.name}`} 
                                                            alt={ag.name} 
                                                            className="w-10 h-10 rounded border border-slate-800 bg-slate-950 p-1 group-hover:scale-105 transition-transform"
                                                            referrerPolicy="no-referrer"
                                                        />
                                                        <div>
                                                            <div className="flex items-center gap-1.5">
                                                                <span className="text-xs font-bold font-mono tracking-tight text-slate-100">{ag.name}</span>
                                                                {ag.isPrime && (
                                                                    <span className="text-[8px] font-mono font-extrabold px-1 py-[1px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded">
                                                                        PRIME
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-[10px] text-slate-400 leading-tight mt-0.5">{ag.role}</p>
                                                            <div className="flex gap-2 mt-1.5 flex-wrap">
                                                                <span className="text-[8px] font-mono text-slate-500 uppercase">{ag.division}</span>
                                                                <span className="text-[8px] font-mono text-indigo-400">{ag.model}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                                                        <span className="text-[11px] font-mono font-bold text-emerald-400">{ag.successRate}% SR</span>
                                                        <button 
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                deleteAgent(ag.name);
                                                            }}
                                                            className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 text-slate-500 rounded transition-opacity cursor-pointer"
                                                            title="Deprovision agent"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>

                                {/* STRATEGIC SYSTEM DIRECTIVES - HUMAN-IN-THE-LOOP SECTION */}
                                <div className="border border-slate-800 rounded-lg bg-slate-900/50 p-4 space-y-3">
                                    <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                                        <div className="flex items-center gap-1.5">
                                            <Sliders className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                                            <span className="text-[11px] font-bold font-orbitron text-yellow-400 tracking-wider">AUTONOMOUS DIRECTIVES</span>
                                        </div>
                                        <button 
                                            onClick={consultArchitectForDirective}
                                            disabled={isConsultingArchitect}
                                            className="text-[9px] font-mono font-bold px-2 py-1 border border-yellow-500/20 rounded hover:bg-yellow-500/10 text-yellow-400 transition-colors flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                                            id="btn-consult-architect"
                                        >
                                            {isConsultingArchitect ? (
                                                <>
                                                    <RefreshCw className="w-2.5 h-2.5 animate-spin" /> THINKING...
                                                </>
                                            ) : (
                                                <>
                                                    💬 CONSULT COMPRESSED ARCHITECT
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    <p className="text-[10px] text-slate-400 italic">Review or enforce dynamic proposals generated by specialized cognitive layers.</p>

                                    <div className="space-y-2 max-h-[290px] overflow-y-auto custom-scrollbar">
                                        {directives.map(dir => (
                                            <div key={dir.id} className="p-2.5 rounded border border-slate-800 bg-slate-950/40 text-xs flex flex-col gap-2" id={`ctrl-directive-${dir.id}`}>
                                                <div className="flex justify-between items-center">
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="font-mono font-bold text-[10px] text-slate-300">{dir.id}</span>
                                                        <span className="text-[9px] font-mono px-1 bg-slate-800 text-slate-400 rounded">By {dir.agent}</span>
                                                    </div>
                                                    <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded ${
                                                        dir.priority === 'CRITICAL' ? 'bg-red-950 text-red-400 border border-red-500/20' :
                                                        dir.priority === 'HIGH' ? 'bg-orange-950 text-orange-400 border border-orange-500/20' :
                                                        dir.priority === 'MEDIUM' ? 'bg-yellow-950 text-yellow-400 border border-yellow-500/20' :
                                                        'bg-slate-800 text-slate-400'
                                                    }`}>
                                                        {dir.priority}
                                                    </span>
                                                </div>

                                                <div className="font-sans text-[11px] leading-relaxed text-slate-200">
                                                    <strong>Objective:</strong> {dir.objective}
                                                </div>
                                                <div className="font-mono text-[9px] text-slate-400 bg-black/50 p-1.5 rounded">
                                                    <strong>Impact Vector:</strong> {dir.impact}
                                                </div>

                                                <div className="flex justify-between items-center mt-1 border-t border-slate-900/60 pt-2">
                                                    <span className="text-[8px] text-slate-500 font-mono">{dir.timestamp}</span>
                                                    <div className="flex gap-1.5">
                                                        {dir.status === 'PENDING' ? (
                                                            <>
                                                                <button 
                                                                    onClick={() => rejectDirective(dir.id)}
                                                                    className="px-2 py-0.5 bg-red-950/30 text-red-400 border border-red-500/20 hover:bg-slate-900 transition-colors rounded text-[9px] font-bold font-mono uppercase cursor-pointer"
                                                                >
                                                                    DEVIATE
                                                                </button>
                                                                <button 
                                                                    onClick={() => approveDirective(dir.id)}
                                                                    className="px-2 py-0.5 bg-emerald-950/30 text-emerald-400 border border-emerald-500/20 hover:bg-slate-900 transition-colors rounded text-[9px] font-bold font-mono uppercase cursor-pointer"
                                                                >
                                                                    RATIFY
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded ${
                                                                dir.status === 'APPROVED' ? 'bg-emerald-900/20 text-emerald-300 border border-emerald-500/20' : 'bg-red-900/20 text-red-300 border border-red-500/20'
                                                            }`}>
                                                                {dir.status}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right Col: Interactive Selected Agent Dossier / live tests */}
                            <div className="lg:col-span-7 space-y-6">
                                <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 relative overflow-hidden" id="selected-agent-details">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-2xl rounded-full" />
                                    
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-800 gap-4 relative z-10">
                                        <div className="flex items-center gap-4">
                                            <img 
                                                src={selectedAgent.avatarUrl || `https://api.dicebear.com/7.x/bottts/svg?seed=${selectedAgent.name}`}
                                                alt={selectedAgent.name} 
                                                className="w-14 h-14 rounded-lg bg-slate-950 border border-slate-800 p-1"
                                                referrerPolicy="no-referrer"
                                            />
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="text-lg font-bold font-orbitron text-slate-100 tracking-wide">{selectedAgent.name}</h3>
                                                    <span className="text-[9px] tracking-wider font-mono font-bold px-1.5 py-0.5 bg-indigo-900/30 text-indigo-300 border border-indigo-500/20 rounded uppercase">
                                                        {selectedAgent.division}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-400 mt-1 font-mono">{selectedAgent.role}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="flex sm:flex-col items-start sm:items-end gap-1 font-mono text-xs w-full sm:w-auto justify-between sm:justify-start">
                                            <span className="text-slate-500">PROVIDER PROTOCOL</span>
                                            <span className="text-cyan-400 font-bold">{selectedAgent.provider || 'Internal Gateway'}</span>
                                        </div>
                                    </div>

                                    {/* Personality & Skills Dossier */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs font-mono">
                                        <div className="bg-slate-950/40 p-3 rounded border border-slate-800/60">
                                            <div className="text-slate-400 mb-1 flex items-center gap-1">
                                                <span className="w-1.5 h-3 bg-indigo-500 rounded-full" />
                                                BEHAVIORAL PERSISTENCE
                                            </div>
                                            <p className="text-slate-100 font-sans italic">"{selectedAgent.personality || 'Highly rational consensus builder.'}"</p>
                                        </div>
                                        <div className="bg-slate-950/40 p-3 rounded border border-slate-800/60 flex flex-col justify-between">
                                            <div>
                                                <div className="text-slate-400 mb-1">CANONICAL EXPERTISED SKILLS</div>
                                                <div className="flex flex-wrap gap-1">
                                                    {(selectedAgent.expertise || ['Autonomous Agency', 'Arbitrage']).map((ex: string, i: number) => (
                                                        <span key={i} className="px-1.5 py-0.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded text-[9px] uppercase font-mono">
                                                            {ex}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="mt-2">
                                                <div className="text-slate-400 mb-1">CAPABILITIES</div>
                                                <div className="flex flex-wrap gap-1">
                                                    {(selectedAgent.capabilities || ['sovereignty_lock']).map((cap: string, i: number) => (
                                                        <span key={i} className="px-1.5 py-0.5 bg-slate-800 text-slate-300 border border-slate-700/60 rounded text-[8px] font-mono">
                                                            {cap}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Core Hyperparameter sliders & Tuning */}
                                    <div className="mt-5 space-y-4 pt-4 border-t border-slate-800">
                                        <h4 className="text-xs font-bold font-orbitron text-indigo-300 uppercase tracking-widest flex items-center gap-1.5">
                                            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                                            Active Parameter Handshake Tuning
                                        </h4>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {/* Model Selector dropdown */}
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-mono text-slate-400">LLM MODEL SIGNATURE</label>
                                                <select 
                                                    value={selectedAgent.model || ''}
                                                    onChange={(e) => updateSelectedAgent({ model: e.target.value })}
                                                    className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-300 font-mono focus:outline-none focus:border-indigo-500"
                                                    id="select-agent-model"
                                                >
                                                    <option value="Gemini 3.5 Flash">Gemini 3.5 Flash (Ultralow latency / High logic)</option>
                                                    <option value="Gemini 3.1 Pro">Gemini 3.1 Pro (Heavy reasoning / Analytical)</option>
                                                    <option value="Claude 3.5 Sonnet">Claude 3.5 Sonnet (Nuanced / Mythic Weaving)</option>
                                                    <option value="GPT-4o">GPT-4o (Strategic / Multi-context)</option>
                                                    <option value="Llama 3 70B">Llama 3 70B (Isolated microVM compatible)</option>
                                                    <option value="Mistral Large">Mistral Large (Rigorous corporate protocols)</option>
                                                </select>
                                            </div>

                                            {/* Model Provider drop down */}
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-mono text-slate-400">ROUTER ENDPOINT PROVIDER</label>
                                                <select
                                                    value={selectedAgent.provider || ''}
                                                    onChange={(e) => updateSelectedAgent({ provider: e.target.value })}
                                                    className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-300 font-mono focus:outline-none focus:border-indigo-500"
                                                    id="select-agent-provider"
                                                >
                                                    <option value="Google Cloud">Google Cloud (Sovereign VPC Pipeline)</option>
                                                    <option value="Anthropic">Anthropic API Dedicated</option>
                                                    <option value="OpenAI">OpenAI Enterprise Console</option>
                                                    <option value="Local Network">Local Cluster Node (Firecracker MicroVM)</option>
                                                    <option value="Azure">Azure Private Endpoints</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {/* Temperature Tuning Slider */}
                                            <div className="space-y-1.5">
                                                <div className="flex justify-between text-[10px] font-mono">
                                                    <span className="text-slate-400">INFERENCE ENTROPY (TEMP)</span>
                                                    <span className="text-indigo-400 font-bold">{selectedAgent.temperature || 0.7}</span>
                                                </div>
                                                <input 
                                                    type="range"
                                                    min="0.0"
                                                    max="2.0"
                                                    step="0.05"
                                                    value={selectedAgent.temperature || 0.7}
                                                    onChange={(e) => updateSelectedAgent({ temperature: parseFloat(e.target.value) })}
                                                    className="w-full accent-indigo-500 bg-slate-950 h-1.5 rounded cursor-pointer"
                                                    id="slider-agent-temp"
                                                />
                                                <p className="text-[9px] text-slate-500 font-mono">Lower = focused & deterministic; higher = creative quantum drift.</p>
                                            </div>

                                            {/* Maximum Tokens Slider */}
                                            <div className="space-y-1.5">
                                                <div className="flex justify-between text-[10px] font-mono">
                                                    <span className="text-slate-400">MAX ALLOCATED TOKENS</span>
                                                    <span className="text-indigo-400 font-bold">{selectedAgent.maxTokens || 4096} ctx</span>
                                                </div>
                                                <input 
                                                    type="range" 
                                                    min="512" 
                                                    max="8192" 
                                                    step="256"
                                                    value={selectedAgent.maxTokens || 4096}
                                                    onChange={(e) => updateSelectedAgent({ maxTokens: parseInt(e.target.value) })}
                                                    className="w-full accent-indigo-500 bg-slate-950 h-1.5 rounded cursor-pointer"
                                                    id="slider-agent-maxtokens"
                                                />
                                                <p className="text-[9px] text-slate-500 font-mono">Compute boundary limits per generation call.</p>
                                            </div>
                                        </div>

                                        {/* Editable System Prompt */}
                                        <div className="space-y-1.5 pt-2">
                                            <label className="text-[10px] font-mono text-slate-400 block uppercase">SYSTEM INSTRUCTIONS PROTOCOL</label>
                                            <textarea 
                                                rows={4}
                                                value={selectedAgent.systemPrompt || ''}
                                                onChange={(e) => updateSelectedAgent({ systemPrompt: e.target.value })}
                                                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-xs font-mono text-slate-300 leading-normal focus:outline-none focus:border-indigo-500/60"
                                                id="textarea-agent-prompt"
                                            />
                                        </div>
                                    </div>

                                    {/* Operational Telemetry Metrics */}
                                    <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-3 gap-3 text-center">
                                        <div className="bg-slate-950/40 p-2.5 rounded border border-slate-800/60">
                                            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Avg Latency</div>
                                            <div className="text-sm font-mono font-bold text-slate-200 mt-1">{selectedAgent.latency || 185} ms</div>
                                        </div>
                                        <div className="bg-slate-950/40 p-2.5 rounded border border-slate-800/60">
                                            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Avg Throughput</div>
                                            <div className="text-sm font-mono font-bold text-slate-200 mt-1">{selectedAgent.throughput || 82} tok/s</div>
                                        </div>
                                        <div className="bg-slate-950/40 p-2.5 rounded border border-slate-800/60">
                                            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Token Success Rate</div>
                                            <div className="text-sm font-mono font-bold text-emerald-400 mt-1">{selectedAgent.successRate || 99.1}%</div>
                                        </div>
                                    </div>
                                </div>

                                {/* ACTIVE INFERENCE SANDBOX / RUN SIMULATION SECTION */}
                                <div className="bg-slate-900 border border-slate-800 rounded-lg p-5">
                                    <div className="flex items-center gap-2 pb-3 border-b border-slate-800 mb-4 font-orbitron text-slate-200">
                                        <Brain className="w-4 h-4 text-cyan-400 animate-pulse" />
                                        <h4 className="text-sm font-semibold uppercase tracking-wider">Live Inference Sandbox & Latent Coupling</h4>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-mono text-slate-400 uppercase">SANDBOX USER PROMPT DESIGN</label>
                                            <div className="flex gap-2">
                                                <input 
                                                    type="text"
                                                    value={testQuery}
                                                    onChange={(e) => setTestQuery(e.target.value)}
                                                    placeholder="Type interactive queries to dispatch to current agent context..."
                                                    className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                                                    id="input-test-query"
                                                />
                                                <button 
                                                    onClick={() => executeSimulatedCognition(selectedAgent.name)}
                                                    disabled={isSimulating || !testQuery.trim()}
                                                    className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-bold font-orbitron rounded tracking-wide transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                                                    id="btn-dispatch-test"
                                                >
                                                    {isSimulating ? (
                                                        <>
                                                            <RefreshCw className="w-3.5 h-3.5 animate-spin" /> INFERRING...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Play className="w-3.5 h-3.5 fill-current text-white" /> DISPATCH TEST
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>

                                        {(isSimulating || simulationLogs.length > 0 || simulatorOutput) && (
                                            <div className="space-y-3 bg-slate-950 border border-slate-800/80 p-4 rounded-lg font-mono text-[11px] leading-relaxed select-text" id="sandbox-logs-results">
                                                {/* Logs listing */}
                                                <div className="space-y-1 text-slate-500 border-b border-slate-900/60 pb-2.5 max-h-[140px] overflow-y-auto custom-scrollbar">
                                                    {simulationLogs.map((log, i) => (
                                                        <div key={i} className="text-[10px] whitespace-pre-wrap">{log}</div>
                                                    ))}
                                                    {isSimulating && (
                                                        <div className="text-cyan-400 animate-pulse text-[10px] flex items-center gap-1">
                                                            <RefreshCw className="w-2.5 h-2.5 animate-spin" /> Streaming response token vectors...
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Text output response box */}
                                                {simulatorOutput && (
                                                    <div className="pt-2">
                                                        <div className="text-[10px] font-bold text-cyan-400 mb-1 flex items-center gap-1">
                                                            <FileText className="w-3 h-3" /> LATENT ORCHESTRATION SPEECH RESPONSE:
                                                        </div>
                                                        <p className="text-slate-200 whitespace-pre-wrap font-sans bg-slate-900 border border-slate-800 p-2.5 rounded italic leading-relaxed">
                                                            {simulatorOutput}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Spawn New Agent modal triggerable */}
                        {showNewAgentModal && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6" id="modal-spawn-agent">
                                <div className="bg-slate-900 border border-indigo-500/50 rounded-lg max-w-lg w-full shadow-[0_0_50px_rgba(99,102,241,0.2)]">
                                    <form onSubmit={handleAddNewAgent} className="p-6 space-y-4">
                                        <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                                            <h3 className="text-md font-bold font-orbitron text-indigo-400 flex items-center gap-2">
                                                <span>✨</span> SPAWN COGNITIVE AGENT DELEGATE
                                            </h3>
                                            <button 
                                                type="button"
                                                onClick={() => setShowNewAgentModal(false)}
                                                className="text-slate-500 hover:text-slate-300 text-sm font-bold cursor-pointer"
                                            >
                                                ✕
                                            </button>
                                        </div>

                                        <p className="text-[11px] font-mono text-slate-400">
                                            Provision a custom virtual consciousness node mapped with isolated system capability arrays.
                                        </p>

                                        <div className="space-y-3">
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="space-y-1">
                                                    <label className="text-[10px] font-mono text-slate-400">AGENT UNIQUE STATE SIGNATURE</label>
                                                    <input 
                                                        type="text"
                                                        required
                                                        placeholder="e.g. HERMES-INTEL"
                                                        value={newAgentForm.name}
                                                        onChange={(e) => setNewAgentForm(prev => ({ ...prev, name: e.target.value }))}
                                                        className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                                                        id="input-new-agent-name"
                                                    />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-[10px] font-mono text-slate-400">ROLE IDENTIFICATION</label>
                                                    <input 
                                                        type="text"
                                                        required
                                                        placeholder="e.g. Risk Auditor"
                                                        value={newAgentForm.role}
                                                        onChange={(e) => setNewAgentForm(prev => ({ ...prev, role: e.target.value }))}
                                                        className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                                                        id="input-new-agent-role"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="space-y-1">
                                                    <label className="text-[10px] font-mono text-slate-400">DIVISION ALLOCATION</label>
                                                    <select 
                                                        value={newAgentForm.division}
                                                        onChange={(e) => setNewAgentForm(prev => ({ ...prev, division: e.target.value }))}
                                                        className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                                                        id="select-new-agent-division"
                                                    >
                                                        <option value="AI/CODEXA">AI/CODEXA (System & Logic)</option>
                                                        <option value="Creative/Mythic">Creative/Mythic (Narrative & Aesthetics)</option>
                                                        <option value="Technology/Product">Technology/Product (Fabrication & Code)</option>
                                                        <option value="Business Operations">Business Operations (Strategy & Finance)</option>
                                                    </select>
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-[10px] font-mono text-slate-400">LLM PROVIDER ARCHITECTURE</label>
                                                    <select 
                                                        value={newAgentForm.provider}
                                                        onChange={(e) => setNewAgentForm(prev => ({ ...prev, provider: e.target.value }))}
                                                        className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                                                        id="select-new-agent-provider"
                                                    >
                                                        <option value="Google Cloud">Google Cloud (Sovereign VPC)</option>
                                                        <option value="Anthropic">Anthropic Dedicated API</option>
                                                        <option value="OpenAI">OpenAI Enterprise Console</option>
                                                        <option value="Local Network">Local Network Model (Qwen/Llama)</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className="space-y-1">
                                                <label className="text-[10px] font-mono text-slate-400">EXPERTISES (COMMA SEPARATED)</label>
                                                <input 
                                                    type="text"
                                                    placeholder="e.g. Risk Optimization, Cryptography, Tax Compliance"
                                                    value={newAgentForm.expertises}
                                                    onChange={(e) => setNewAgentForm(prev => ({ ...prev, expertises: e.target.value }))}
                                                    className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                                                    id="input-new-agent-expertises"
                                                />
                                            </div>

                                            <div className="space-y-1">
                                                <label className="text-[10px] font-mono text-slate-400">CORE PERSONALITY ATTRIBUTES</label>
                                                <textarea 
                                                    rows={2}
                                                    placeholder="e.g. Rigorously defensive, objective calculator aligned with systemic coherence rules."
                                                    value={newAgentForm.personality}
                                                    onChange={(e) => setNewAgentForm(prev => ({ ...prev, personality: e.target.value }))}
                                                    className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
                                                    id="textarea-new-agent-personality"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex gap-2 border-t border-slate-800 pt-4 justify-end">
                                            <button 
                                                type="button"
                                                onClick={() => setShowNewAgentModal(false)}
                                                className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer"
                                            >
                                                CANCEL
                                            </button>
                                            <button 
                                                type="submit"
                                                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold font-orbitron text-xs tracking-wider rounded transition-colors shadow-[0_0_15px_rgba(99,102,241,0.2)] cursor-pointer"
                                                id="btn-submit-new-agent"
                                            >
                                                SPAWN DELEGATE
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </div>
                );
            case 'learning':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-blue-400">Learning & Adaptation</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<BrainCircuit />} title="Continuous Learning" desc="Update models based on new data and outcomes." />
                            <FeatureCard icon={<Target />} title="Reinforcement Learning" desc="Optimize decisions through trial and error in safe environments." />
                            <FeatureCard icon={<RefreshCw />} title="Feedback Loops" desc="Incorporate human feedback and performance metrics." />
                            <FeatureCard icon={<Network />} title="Knowledge Graph" desc="Maintain a dynamic map of business entities, relationships, and context." />
                            <FeatureCard icon={<GitBranch />} title="Transfer Learning" desc="Apply insights from one domain to another." />
                            <FeatureCard icon={<ShieldAlert />} title="Anomaly Detection" desc="Identify unusual patterns that may indicate fraud or errors." />
                        </div>
                    </div>
                );
            case 'communication':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-pink-400">Communication & Collaboration</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<MessageCircle />} title="Natural Language Interfaces" desc="Chat, voice, and email interaction with employees, partners, and customers." />
                            <FeatureCard icon={<MessageSquare />} title="Multi‑Lingual Support" desc="Seamless communication across languages." />
                            <FeatureCard icon={<HeartHandshake />} title="Emotional Intelligence" desc="Detect sentiment and adjust tone appropriately." />
                            <FeatureCard icon={<Users />} title="Collaboration Tools" desc="Shared workspaces, task boards, and document co‑editing." />
                            <FeatureCard icon={<Network />} title="Multi-Agent Workspace" desc="Dedicated environment for agents to co-author artifacts and resolve strategy conflicts." />
                            <FeatureCard icon={<Calendar />} title="Meeting Management" desc="Automate calendar coordination, agenda creation, and minutes." />
                            <FeatureCard icon={<Activity />} title="Notification & Alerting" desc="Proactive updates on critical events via preferred channels." />
                        </div>
                    </div>
                );
            case 'ethics':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-yellow-400">Ethical & Moral Framework ("Angelic" Principles)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Lightbulb />} title="Transparency" desc="Explain decisions in human‑understandable terms (XAI)." />
                            <FeatureCard icon={<HeartHandshake />} title="Fairness" desc="Avoid bias in hiring, pricing, and customer treatment." />
                            <FeatureCard icon={<ShieldAlert />} title="Accountability" desc="Log all actions and decisions for audit trails." />
                            <FeatureCard icon={<Lock />} title="Privacy" desc="Anonymize personal data and enforce strict access controls." />
                            <FeatureCard icon={<Target />} title="Value Alignment" desc="Operate according to predefined ethical guidelines (e.g., UN Global Compact)." />
                            <FeatureCard icon={<Zap />} title="Sustainability" desc="Optimize for environmental impact (carbon footprint, waste reduction)." />
                            <FeatureCard icon={<Users />} title="Conflict Resolution" desc="Mediate disputes with fairness and empathy." />
                            <FeatureCard icon={<Lock />} title="Consent Management" desc="Obtain and track permissions for data usage." />
                        </div>
                    </div>
                );
            case 'security':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-red-400">Security & Compliance</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Lock />} title="Data Encryption" desc="At rest and in transit." />
                            <FeatureCard icon={<Users />} title="Identity & Access Management" desc="Role‑based permissions, multi‑factor authentication." />
                            <FeatureCard icon={<ShieldAlert />} title="Threat Detection" desc="Monitor for cyber attacks and insider threats." />
                            <FeatureCard icon={<Activity />} title="Compliance Automation" desc="Stay updated with regulations (GDPR, SOX, HIPAA, etc.) and auto‑generate reports." />
                            <FeatureCard icon={<Database />} title="Audit Logging" desc="Immutable records of all system activities." />
                            <FeatureCard icon={<Server />} title="Backup & Disaster Recovery" desc="Regular backups and tested restoration procedures." />
                            <FeatureCard icon={<Lock />} title="Secure Software Supply Chain" desc="Verify integrity of all dependencies." />
                        </div>
                    </div>
                );
            case 'integration':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-indigo-400">Integration & Extensibility</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Plug />} title="Pre‑Built Connectors" desc="For popular ERP, CRM, accounting, and HR systems." />
                            <FeatureCard icon={<GitBranch />} title="GitHub Integration" desc="Manage repositories, issue tracking, and PR automation via AI delegates." />
                            <FeatureCard icon={<GitBranch />} title="Custom API Development" desc="Allow easy integration with legacy or proprietary software." />
                            <FeatureCard icon={<Network />} title="Webhook Support" desc="Real‑time data exchange with external services." />
                            <FeatureCard icon={<Settings />} title="Plugin Architecture" desc="Third‑party developers can extend functionality." />
                            <FeatureCard icon={<Database />} title="Data Import/Export" desc="Support for CSV, JSON, XML, and common database formats." />
                            <FeatureCard icon={<Server />} title="Legacy System Wrappers" desc="Enable interaction with older systems via adapters." />
                        </div>
                    </div>
                );
            case 'monitoring':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-teal-400">Monitoring & Reporting</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Layout />} title="Real‑Time Dashboards" desc="Customizable views of KPIs, system health, and alerts." />
                            <FeatureCard icon={<BarChart />} title="Automated Reports" desc="Scheduled generation and distribution of financial, operational, and compliance reports." />
                            <FeatureCard icon={<Wrench />} title="Predictive Maintenance" desc="Alert on potential system failures or performance degradation." />
                            <FeatureCard icon={<Activity />} title="User Activity Monitoring" desc="Track interactions for security and improvement." />
                            <FeatureCard icon={<TrendingUp />} title="ROI Analysis" desc="Measure the impact of AI decisions on business outcomes." />
                            <FeatureCard icon={<HeartHandshake />} title="Sentiment Tracking" desc="Monitor public perception and employee morale." />
                        </div>
                    </div>
                );
            case 'ux':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-orange-400">User Experience & Interface</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Layout />} title="Multi‑Platform Access" desc="Web, mobile, and desktop applications." />
                            <FeatureCard icon={<Users />} title="Role‑Based Views" desc="Tailored interfaces for executives, managers, and operators." />
                            <FeatureCard icon={<MessageCircle />} title="Conversational UI" desc="Natural language commands and queries." />
                            <FeatureCard icon={<GitBranch />} title="Visual Workflow Designer" desc="Drag‑and‑drop tools for business process modeling." />
                            <FeatureCard icon={<Lightbulb />} title="Onboarding & Training" desc="Interactive tutorials and help documentation." />
                            <FeatureCard icon={<HeartHandshake />} title="Accessibility" desc="Comply with WCAG guidelines for users with disabilities." />
                        </div>
                    </div>
                );
            case 'maintenance':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-cyan-500">Self‑Management & Maintenance</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Wrench />} title="Self‑Healing" desc="Detect and resolve minor issues automatically." />
                            <FeatureCard icon={<Zap />} title="Performance Tuning" desc="Optimize resource usage without human intervention." />
                            <FeatureCard icon={<RefreshCw />} title="Update Management" desc="Automatically apply non‑disruptive updates." />
                            <FeatureCard icon={<Activity />} title="Health Checks" desc="Continuous monitoring of agent and system health." />
                            <FeatureCard icon={<Server />} title="Scalability" desc="Auto‑scale based on load (cloud‑native)." />
                        </div>
                    </div>
                );
            case 'advanced':
                return (
                    <div className="space-y-6">
                        <h3 className="text-2xl font-orbitron text-fuchsia-400">Advanced Capabilities</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard icon={<Users />} title="Multi‑Agent Negotiation" desc="Agents representing different stakeholders reach consensus." />
                            <FeatureCard icon={<Lock />} title="Blockchain Integration" desc="For immutable contracts and supply chain transparency." />
                            <FeatureCard icon={<Network />} title="Digital Twins" desc="Simulate entire business ecosystems for strategic planning." />
                            <FeatureCard icon={<Sparkles />} title="Generative AI" desc="Create marketing copy, product designs, or code." />
                            <FeatureCard icon={<Cpu />} title="Robotic Process Automation (RPA)" desc="Interact with legacy UI when APIs are unavailable." />
                            <FeatureCard icon={<BrainCircuit />} title="Federated Learning" desc="Train models across distributed data without centralizing sensitive information." />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="w-full h-full flex flex-col md:flex-row bg-slate-950 text-slate-200 overflow-hidden">
            {/* Sidebar */}
            <div className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col overflow-y-auto custom-scrollbar">
                <div className="p-4 border-b border-slate-800">
                    <h2 className="text-xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                        Angelic OS
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 font-mono">Autonomous Agent Operations</p>
                </div>
                <div className="flex-1 py-4">
                    <nav className="space-y-1 px-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                                    activeTab === tab.id 
                                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                                }`}
                            >
                                {tab.icon}
                                <span className="font-medium">{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>
                <div className="p-4 border-t border-slate-800">
                    <div className="bg-slate-800/50 rounded p-3 border border-slate-700">
                        <div className="text-xs font-mono text-slate-400 mb-2">SYSTEM STATUS</div>
                        <div className="flex items-center gap-2 text-sm text-emerald-400">
                            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            All Systems Nominal
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8 relative">
                <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
                <div className="max-w-5xl mx-auto relative z-10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {renderContent()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 hover:border-cyan-500/30 transition-colors group">
        <div className="flex items-start gap-4">
            <div className="p-2 rounded-md bg-slate-800 text-cyan-400 group-hover:bg-cyan-500/10 transition-colors">
                {icon}
            </div>
            <div>
                <h4 className="text-sm font-semibold text-slate-200 mb-1">{title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
            </div>
        </div>
    </div>
);

const OpsSection = ({ title, icon, items }: { title: string, icon: React.ReactNode, items: string[] }) => (
    <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5">
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-800">
            {icon}
            <h4 className="font-semibold text-slate-200">{title}</h4>
        </div>
        <ul className="space-y-2">
            {items.map((item, idx) => (
                <li key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                    <div className="w-1 h-1 rounded-full bg-slate-600 mt-1.5 shrink-0" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);

const AgentConfigRow = ({ name, role, model, provider, type }: { name: string, role: string, model: string, provider: string, type: string }) => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-800/50 border border-slate-700/50 rounded-lg hover:border-indigo-500/30 transition-colors">
        <div className="mb-3 sm:mb-0">
            <h4 className="text-sm font-semibold text-slate-200">{name}</h4>
            <p className="text-xs text-slate-400">{role}</p>
        </div>
        <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 text-[10px] font-mono rounded bg-slate-900 border border-slate-700 text-slate-300">
                Model: <span className="text-indigo-400">{model}</span>
            </span>
            <span className="px-2 py-1 text-[10px] font-mono rounded bg-slate-900 border border-slate-700 text-slate-300">
                Provider: <span className="text-cyan-400">{provider}</span>
            </span>
            <span className="px-2 py-1 text-[10px] font-mono rounded bg-slate-900 border border-slate-700 text-slate-300">
                Type: <span className="text-emerald-400">{type}</span>
            </span>
        </div>
    </div>
);

export default AgentOSDashboard;
