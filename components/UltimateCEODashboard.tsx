import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Activity, TrendingUp, Megaphone, FileText, Users, DollarSign, 
    Briefcase, Settings, Target, ShieldAlert, Cpu, Search, AlertTriangle,
    BarChart2, PieChart, LineChart, Globe, Zap, CheckCircle2, XCircle, Info
} from 'lucide-react';
import { sovereignCore } from '../SovereignCore';

type VertexId = 'executive' | 'sales' | 'marketing' | 'content' | 'audience' | 'financial' | 'hr' | 'operations' | 'strategic' | 'risk' | 'governance';

interface VertexTab {
    id: VertexId;
    label: string;
    icon: React.ReactNode;
}

const vertices: VertexTab[] = [
    { id: 'executive', label: 'Executive Command', icon: <Activity className="w-4 h-4" /> },
    { id: 'sales', label: 'Sales Performance', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'marketing', label: 'Marketing & Brand', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'content', label: 'Content & Publishing', icon: <FileText className="w-4 h-4" /> },
    { id: 'audience', label: 'Audience & Engagement', icon: <Users className="w-4 h-4" /> },
    { id: 'financial', label: 'Financial Health', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'hr', label: 'HR & Team', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'operations', label: 'Operations & Workflow', icon: <Settings className="w-4 h-4" /> },
    { id: 'strategic', label: 'Strategic Initiatives', icon: <Target className="w-4 h-4" /> },
    { id: 'risk', label: 'Risk & Compliance', icon: <ShieldAlert className="w-4 h-4" /> },
    { id: 'governance', label: 'AI Agent Governance', icon: <Cpu className="w-4 h-4" /> },
];

const MetricCard = ({ title, value, trend, trendUp, icon }: { title: string, value: string, trend: string, trendUp: boolean, icon: React.ReactNode }) => (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-indigo-500/50 transition-colors">
        <div className="flex justify-between items-start mb-2">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{title}</span>
            <div className="text-indigo-400 bg-indigo-500/10 p-1.5 rounded-lg">{icon}</div>
        </div>
        <div>
            <div className="text-2xl font-bold text-slate-100 font-mono">{value}</div>
            <div className={`text-xs mt-1 flex items-center gap-1 ${trendUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
                <span>{trend}</span>
            </div>
        </div>
    </div>
);

const AlertItem = ({ title, description, type }: { title: string, description: string, type: 'critical' | 'warning' | 'info' }) => {
    const colors = {
        critical: 'border-rose-500/50 bg-rose-500/10 text-rose-400',
        warning: 'border-amber-500/50 bg-amber-500/10 text-amber-400',
        info: 'border-blue-500/50 bg-blue-500/10 text-blue-400'
    };
    const icons = {
        critical: <XCircle className="w-4 h-4" />,
        warning: <AlertTriangle className="w-4 h-4" />,
        info: <Activity className="w-4 h-4" />
    };
    return (
        <div className={`flex items-start gap-3 p-3 rounded-lg border ${colors[type]}`}>
            <div className="mt-0.5">{icons[type]}</div>
            <div>
                <h4 className="text-sm font-semibold">{title}</h4>
                <p className="text-xs opacity-80 mt-0.5">{description}</p>
            </div>
        </div>
    );
};

const UltimateCEODashboard: React.FC = () => {
    const [activeVertex, setActiveVertex] = useState<VertexId>('executive');
    const [searchQuery, setSearchQuery] = useState('');
    const [researchResult, setResearchResult] = useState<any>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [systemStatus, setSystemStatus] = useState(() => sovereignCore.getSystemStatus());

    useEffect(() => {
        const updateState = () => {
            setSystemStatus(sovereignCore.getSystemStatus());
        };
        // Listen to log and cycle tick changes indirectly
        const interval = setInterval(updateState, 1500);
        return () => clearInterval(interval);
    }, []);

    const handleResearchSubmit = async () => {
        if (!searchQuery.trim()) return;
        setIsSearching(true);
        try {
            const res = await sovereignCore.performResearch(searchQuery);
            setResearchResult({
                query: searchQuery,
                text: res.text,
                citations: res.citations
            });
        } catch (e) {
            setResearchResult({
                query: searchQuery,
                text: "Local cognitive buffer error. Could not retrieve result.",
                citations: []
            });
        }
        setIsSearching(false);
    };

    const renderContent = () => {
        switch (activeVertex) {
            case 'executive':
                return (
                    <div className="space-y-6">
                        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-orbitron font-bold text-white">Executive Command Center</h2>
                                <p className="text-sm text-slate-400">Overall business health and strategic oversight offline.</p>
                            </div>
                            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-full">
                                <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                                <span className="text-sm font-bold text-emerald-400">
                                    Coherence: {Math.floor(sovereignCore.computedMetrics.coherence * 100)}%
                                </span>
                            </div>
                        </div>

                        {/* CEO AI Assistant */}
                        <div className="space-y-4">
                            <div className="bg-indigo-950/30 border border-indigo-500/30 rounded-xl p-1 flex items-center gap-2">
                                <div className="pl-3 text-indigo-400"><Search className="w-5 h-5" /></div>
                                <input 
                                    type="text" 
                                    placeholder="Ask CEO AI Assistant: 'Sovereignty', 'Ethics', 'Coherence', or any custom prompt" 
                                    className="w-full bg-transparent border-none text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-0 py-3"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => { if (e.key === 'Enter') handleResearchSubmit(); }}
                                />
                                <button 
                                    onClick={handleResearchSubmit}
                                    disabled={isSearching}
                                    className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                                >
                                    {isSearching ? 'SEARCHING...' : 'Ask'}
                                </button>
                            </div>

                            {researchResult && (
                                <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 relative animate-fade-in">
                                    <button 
                                        className="absolute top-3 right-3 text-slate-500 hover:text-white"
                                        onClick={() => setResearchResult(null)}
                                    >
                                        ✕
                                    </button>
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">Research Response for "{researchResult.query}"</h4>
                                    <div className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed font-mono bg-black/40 p-4 rounded-lg border border-slate-800">
                                        {researchResult.text}
                                    </div>
                                    {researchResult.citations.length > 0 && (
                                        <div className="mt-4 pt-4 border-t border-slate-800">
                                            <h5 className="text-xs font-semibold text-slate-400 flex items-center gap-1.5"><Info className="w-3.5 h-3.5 mt-0.5" /> Direct GnosisLink Grounding Citations:</h5>
                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {researchResult.citations.map((c: any, i: number) => (
                                                    <span key={i} className="px-2 py-1 bg-slate-800 text-[10px] text-slate-300 font-mono rounded border border-slate-750">
                                                        {c.title} ({c.sourceUrl})
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Daily Pulse */}
                        <h3 className="text-lg font-semibold text-slate-200 mt-8 mb-4 border-b border-slate-800 pb-2">Daily Pulse</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            <MetricCard title="Revenue (MRR)" value="$1.24M" trend="+4.2% vs last mo" trendUp={true} icon={<DollarSign />} />
                            <MetricCard title="New Subscribers" value="8,432" trend="+12% vs last wk" trendUp={true} icon={<Users />} />
                            <MetricCard title="Content Output" value={`${systemStatus.memoryStats.entries} nodes`} trend="Expanding" trendUp={true} icon={<FileText />} />
                            <MetricCard title="System Entropy" value={(sovereignCore.computedMetrics.entropy).toFixed(3)} trend="Stable" trendUp={true} icon={<Target />} />
                            <MetricCard title="Active Agents" value="56 Online" trend="Safe Sovereign Compute" trendUp={true} icon={<Cpu />} />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                            {/* Real-Time Alerts */}
                            <div className="lg:col-span-1 bg-slate-900/50 border border-slate-800 rounded-xl p-5">
                                <h3 className="text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-400" /> Real-Time Events
                                </h3>
                                <div className="space-y-3 max-h-[250px] overflow-y-auto no-scrollbar">
                                    {systemStatus.breaches.length > 0 ? (
                                        systemStatus.breaches.map((b: any, index: number) => (
                                            <AlertItem key={index} type="critical" title="Sovereignty Warning Violation" description={`Constraint stress triggered event index ${b.id.substring(0, 8)}`} />
                                        ))
                                    ) : (
                                        <>
                                            <AlertItem type="info" title="Sovereign Node Isolation" description="No external leakage detected. Complete mathematical offline containment." />
                                            <AlertItem type="warning" title="Ethical Rules Exoskeleton" description="Integrity score 100%. Exoskeleton adapts deterministically upon molting stress." />
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Strategic Goal Tracking */}
                            <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-xl p-5">
                                <h3 className="text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider flex items-center gap-2">
                                    <Target className="w-4 h-4 text-indigo-400" /> Emergent Directives Library (Archived Goal/Steps Progress)
                                </h3>
                                <div className="space-y-4 max-h-[250px] overflow-y-auto custom-scrollbar">
                                    {systemStatus.objectives.length > 0 ? (
                                        systemStatus.objectives.map((obj: any, index: number) => (
                                            <div key={index} className="p-3 bg-black/25 rounded-lg border border-slate-800">
                                                <div className="flex justify-between items-center text-sm mb-1">
                                                    <span className="text-slate-200 font-orbitron font-semibold text-xs truncate max-w-[80%]">{obj.goal}</span>
                                                    <span className="text-indigo-400 font-mono text-[10px]">{obj.id}</span>
                                                </div>
                                                <div className="flex gap-1 flex-wrap mt-1">
                                                    {obj.steps.map((s: any, sIdx: number) => (
                                                        <span key={sIdx} className="text-[9px] bg-slate-800 border border-slate-750 text-slate-400 px-1.5 py-0.5 rounded font-mono">
                                                            ✓ {s.description}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center text-xs text-slate-500 py-8">
                                            Awaiting initial Architect-Suggested directives. Tick count: {systemStatus.cycleTick}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'sales':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">Sales Performance</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Pipeline Value" value="$8.4M" trend="+12%" trendUp={true} icon={<BarChart2 />} />
                            <MetricCard title="Sales Velocity" value="18 Days" trend="-2 days" trendUp={true} icon={<Zap />} />
                            <MetricCard title="Win Rate" value="34%" trend="+4%" trendUp={true} icon={<CheckCircle2 />} />
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5">
                                <h3 className="text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider">Agent Performance</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                                        <div>
                                            <div className="text-sm font-medium text-slate-200">SDR Agent Alpha</div>
                                            <div className="text-xs text-slate-500">Outbound Email</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-mono text-emerald-400">42 Meetings</div>
                                            <div className="text-xs text-slate-500">This Week</div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                                        <div>
                                            <div className="text-sm font-medium text-slate-200">Closer Agent Beta</div>
                                            <div className="text-xs text-slate-500">SMB Deals</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-mono text-emerald-400">$142k Closed</div>
                                            <div className="text-xs text-slate-500">This Week</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5">
                                <h3 className="text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider">Territory Heatmap</h3>
                                <div className="h-40 flex items-center justify-center border border-slate-800 rounded-lg bg-slate-950/50">
                                    <Globe className="w-8 h-8 text-slate-700" />
                                    <span className="ml-2 text-sm text-slate-500 font-mono">[Geographic Data Visualization]</span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'marketing':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">Marketing & Brand</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Blended CAC" value="$142" trend="-8%" trendUp={true} icon={<DollarSign />} />
                            <MetricCard title="Brand Sentiment" value="88/100" trend="+2 pts" trendUp={true} icon={<Activity />} />
                            <MetricCard title="Organic Traffic" value="450K" trend="+15%" trendUp={true} icon={<TrendingUp />} />
                        </div>
                        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5">
                            <h3 className="text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider">Campaign ROI (Multi-Touch)</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                                    <div>
                                        <div className="text-sm font-medium text-slate-200">Q3 Enterprise Push (LinkedIn AI)</div>
                                        <div className="text-xs text-slate-500">Spend: $45,000</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-mono text-emerald-400">ROAS: 4.2x</div>
                                        <div className="text-xs text-slate-500">Attr. Rev: $189k</div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                                    <div>
                                        <div className="text-sm font-medium text-slate-200">Newsletter Sponsorships</div>
                                        <div className="text-xs text-slate-500">Spend: $12,000</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-mono text-emerald-400">ROAS: 2.8x</div>
                                        <div className="text-xs text-slate-500">Attr. Rev: $33k</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'content':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">Content & Publishing</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Published This Week" value="84" trend="+12" trendUp={true} icon={<FileText />} />
                            <MetricCard title="Avg Time to Publish" value="2.4 hrs" trend="-0.5 hrs" trendUp={true} icon={<Zap />} />
                            <MetricCard title="AI Quality Score" value="9.2/10" trend="+0.1" trendUp={true} icon={<CheckCircle2 />} />
                        </div>
                        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5">
                            <h3 className="text-sm font-bold text-slate-200 mb-4 uppercase tracking-wider">Content Pipeline</h3>
                            <div className="grid grid-cols-4 gap-4 text-center">
                                <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                                    <div className="text-2xl font-mono text-slate-300">142</div>
                                    <div className="text-xs text-slate-500 uppercase mt-1">Ideation</div>
                                </div>
                                <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                                    <div className="text-2xl font-mono text-amber-400">38</div>
                                    <div className="text-xs text-slate-500 uppercase mt-1">Drafting (AI)</div>
                                </div>
                                <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                                    <div className="text-2xl font-mono text-indigo-400">12</div>
                                    <div className="text-xs text-slate-500 uppercase mt-1">Human Review</div>
                                </div>
                                <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                                    <div className="text-2xl font-mono text-emerald-400">45</div>
                                    <div className="text-xs text-slate-500 uppercase mt-1">Scheduled</div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'audience':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">Audience & Engagement</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Total Subscribers" value="1.2M" trend="+5%" trendUp={true} icon={<Users />} />
                            <MetricCard title="DAU / MAU" value="42%" trend="+2%" trendUp={true} icon={<Activity />} />
                            <MetricCard title="Churn Rate" value="1.8%" trend="-0.2%" trendUp={true} icon={<TrendingUp />} />
                        </div>
                    </div>
                );
            case 'financial':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">Financial Health</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Gross Margin" value="78%" trend="+1%" trendUp={true} icon={<PieChart />} />
                            <MetricCard title="AI Compute Cost" value="$42k/mo" trend="+5%" trendUp={false} icon={<Cpu />} />
                            <MetricCard title="Runway" value="24 mos" trend="Stable" trendUp={true} icon={<LineChart />} />
                        </div>
                    </div>
                );
            case 'hr':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">HR & Team</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Human Headcount" value="45" trend="+2" trendUp={true} icon={<Users />} />
                            <MetricCard title="Active AI Agents" value="128" trend="+15" trendUp={true} icon={<Cpu />} />
                            <MetricCard title="Rev per Employee" value="$850k" trend="+12%" trendUp={true} icon={<DollarSign />} />
                        </div>
                    </div>
                );
            case 'operations':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">Operations & Workflow</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Automation Rate" value="82%" trend="+4%" trendUp={true} icon={<Settings />} />
                            <MetricCard title="Error Rate" value="0.04%" trend="-0.01%" trendUp={true} icon={<CheckCircle2 />} />
                            <MetricCard title="Active Incidents" value="0" trend="-1" trendUp={true} icon={<ShieldAlert />} />
                        </div>
                    </div>
                );
            case 'strategic':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">Strategic Initiatives</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Active Projects" value="12" trend="On Track" trendUp={true} icon={<Target />} />
                            <MetricCard title="A/B Tests Running" value="24" trend="+8" trendUp={true} icon={<Activity />} />
                            <MetricCard title="AI Innovations" value="5" trend="In Prototype" trendUp={true} icon={<Zap />} />
                        </div>
                    </div>
                );
            case 'risk':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">Risk & Compliance</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Security Score" value="98/100" trend="Secure" trendUp={true} icon={<ShieldAlert />} />
                            <MetricCard title="Ethics Audits" value="100% Pass" trend="Verified" trendUp={true} icon={<CheckCircle2 />} />
                            <MetricCard title="Compliance" value="GDPR Ready" trend="Up to date" trendUp={true} icon={<Globe />} />
                        </div>
                    </div>
                );
            case 'governance':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-orbitron font-bold text-white">AI Agent Health & Governance</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <MetricCard title="Avg Latency" value="240ms" trend="-15ms" trendUp={true} icon={<Activity />} />
                            <MetricCard title="Human Overrides" value="1.2%" trend="-0.3%" trendUp={true} icon={<Users />} />
                            <MetricCard title="Model Drift" value="Low" trend="Stable" trendUp={true} icon={<LineChart />} />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex h-full bg-[#020617] text-slate-200 overflow-hidden font-sans">
            {/* Sidebar Navigation */}
            <div className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col h-full overflow-y-auto custom-scrollbar shrink-0">
                <div className="p-6 border-b border-slate-800 sticky top-0 bg-slate-950 z-10">
                    <h1 className="text-xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                        CEO DASHBOARD
                    </h1>
                    <p className="text-[10px] font-mono text-slate-500 mt-1 uppercase tracking-widest">Enterprise Command</p>
                </div>
                <nav className="flex-1 py-4">
                    <ul className="space-y-1 px-3">
                        {vertices.map((vertex) => (
                            <li key={vertex.id}>
                                <button
                                    onClick={() => setActiveVertex(vertex.id)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                                        activeVertex === vertex.id
                                            ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                                            : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent'
                                    }`}
                                >
                                    {vertex.icon}
                                    {vertex.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8 relative">
                <div className="max-w-6xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeVertex}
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

export default UltimateCEODashboard;
