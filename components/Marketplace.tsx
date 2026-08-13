import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ShoppingBag, CreditCard, PieChart, ExternalLink, 
    Link, Globe, ShieldCheck, Zap, Layers, Server,
    CheckCircle2, AlertCircle, RefreshCw, Plus
} from 'lucide-react';
import { sovereignCore } from '../SovereignCore';
import { CreditsState, SaaSConnector } from '../types';

export const Marketplace: React.FC = () => {
    const [economy, setEconomy] = useState(sovereignCore.economy);
    const [activeTab, setActiveTab] = useState<'CREDITS' | 'CONNECTORS' | 'SOLUTIONS'>('CREDITS');

    useEffect(() => {
        const interval = setInterval(() => {
            setEconomy({ ...sovereignCore.economy });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const toggleConnector = (id: string) => {
        const connector = sovereignCore.economy.connectors.find(c => c.id === id);
        if (connector) {
            connector.status = connector.status === 'CONNECTED' ? 'DISCONNECTED' : 'CONNECTED';
            if (connector.status === 'CONNECTED') connector.lastSync = Date.now();
            sovereignCore.emitLog('ECONOMY', 'CONNECTOR', `${connector.name} status changed to ${connector.status}`);
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#020617] p-6 lg:p-8 overflow-y-auto custom-scrollbar">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-white/5 pb-6">
                <div>
                    <h1 className="text-2xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                        SOVEREIGN MARKETPLACE
                    </h1>
                    <p className="text-xs font-mono text-slate-500 mt-1 uppercase tracking-widest">Grounded Economy & Integration Suite</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-lg flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-amber-400" />
                        <span className="text-sm font-mono text-amber-200 font-bold">{economy.credits.balance.toLocaleString()} CR</span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-2 mb-8 bg-slate-900/40 p-1 rounded-lg self-start">
                {[
                    { id: 'CREDITS', label: 'Credits & Plans', icon: <CreditCard className="w-4 h-4" /> },
                    { id: 'CONNECTORS', label: 'SaaS Connectors', icon: <Link className="w-4 h-4" /> },
                    { id: 'SOLUTIONS', label: 'Sovereign Apps', icon: <Layers className="w-4 h-4" /> }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                            activeTab === tab.id 
                                ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)]' 
                                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                        }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'CREDITS' && (
                    <motion.div 
                        key="credits"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                    >
                        {/* Status Card */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4">
                                    <div className="bg-amber-500/10 text-amber-400 text-[10px] font-bold px-2 py-1 rounded border border-amber-500/20">
                                        {economy.credits.tier} ACCESS
                                    </div>
                                </div>
                                <h3 className="text-lg font-semibold text-slate-200 mb-6">Usage Analytics</h3>
                                
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-slate-400">Total API Quota Used</span>
                                            <span className="text-slate-200 font-mono">
                                                {economy.credits.quotaUsed.toLocaleString()} / {economy.credits.quotaLimit.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="w-full bg-slate-800 rounded-full h-2.5">
                                            <div 
                                                className="bg-amber-500 h-2.5 rounded-full transition-all duration-1000" 
                                                style={{ width: `${(economy.credits.quotaUsed / economy.credits.quotaLimit) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                                        <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                                            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Compute Score</div>
                                            <div className="text-lg font-mono text-slate-200">92.4%</div>
                                        </div>
                                        <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                                            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Response Latency</div>
                                            <div className="text-lg font-mono text-emerald-400">0.42s</div>
                                        </div>
                                        <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                                            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Data Storage</div>
                                            <div className="text-lg font-mono text-slate-200">1.2 GB</div>
                                        </div>
                                        <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                                            <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Agent Count</div>
                                            <div className="text-lg font-mono text-indigo-400">12</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Active Subscriptions</h4>
                                    <div className="space-y-3">
                                        {economy.credits.subscriptions.map(sub => (
                                            <div key={sub} className="flex items-center justify-between p-3 bg-slate-950/50 border border-slate-800 rounded-lg">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded bg-amber-500/10 flex items-center justify-center">
                                                        <ShieldCheck className="w-4 h-4 text-amber-500" />
                                                    </div>
                                                    <span className="text-sm font-mono text-slate-200">{sub.replace(/_/g, ' ')}</span>
                                                </div>
                                                <span className="text-[10px] text-emerald-400 font-bold">RENEWING</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Recharge Options</h4>
                                    <div className="space-y-2">
                                        <button className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
                                            <CreditCard className="w-4 h-4" /> Add 5,000 Credits
                                        </button>
                                        <button className="w-full py-3 border border-slate-800 hover:bg-white/5 text-slate-300 font-bold rounded-lg transition-colors">
                                            Manage Billing
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Plans */}
                        <div className="space-y-4">
                            {[
                                { name: 'Sovereign Core', price: 'Free', features: ['3 Standard Agents', 'Basic Web Search', '500MB Memory'], current: false },
                                { name: 'Hyper-Real Plus', price: '$49/mo', features: ['12 Advanced Agents', 'Grounded Research+', 'Gnosis Link Pro', 'Private Canvas'], current: true },
                                { name: 'Nexus Enterprise', price: 'Custom', features: ['Unlimited Sovereignty', 'Custom Model Integration', 'SLA Guarantee', 'Dedicated Node'], current: false }
                            ].map(plan => (
                                <div 
                                    key={plan.name}
                                    className={`p-6 rounded-xl border transition-all ${
                                        plan.current 
                                            ? 'bg-amber-500/10 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.1)]' 
                                            : 'bg-slate-900/50 border-slate-800 opacity-60'
                                    }`}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h4 className="text-lg font-bold text-white">{plan.name}</h4>
                                            <span className="text-sm text-slate-400">{plan.price}</span>
                                        </div>
                                        {plan.current && (
                                            <div className="bg-amber-500 text-black text-[9px] font-bold px-2 py-0.5 rounded">CURRENT</div>
                                        )}
                                    </div>
                                    <ul className="space-y-2 mb-6">
                                        {plan.features.map(f => (
                                            <li key={f} className="text-xs text-slate-300 flex items-center gap-2">
                                                <CheckCircle2 className={`w-3 h-3 ${plan.current ? 'text-amber-400' : 'text-slate-500'}`} /> {f}
                                            </li>
                                        ))}
                                    </ul>
                                    {!plan.current && (
                                        <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded font-bold text-xs transition-colors">
                                            {plan.price === 'Custom' ? 'Contact Solutions' : 'Select Plan'}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'CONNECTORS' && (
                    <motion.div 
                        key="connectors"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                    >
                        {economy.connectors.map(connector => (
                            <div key={connector.id} className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-indigo-500/30 transition-all group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-lg ${
                                        connector.status === 'CONNECTED' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'
                                    }`}>
                                        {connector.type === 'SALES' && <PieChart className="w-6 h-6" />}
                                        {connector.type === 'MARKETING' && <Globe className="w-6 h-6" />}
                                        {connector.type === 'DEV' && <Server className="w-6 h-6" />}
                                        {connector.type === 'SOC' && <ShieldCheck className="w-6 h-6" />}
                                    </div>
                                    <button 
                                        onClick={() => toggleConnector(connector.id)}
                                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                                            connector.status === 'CONNECTED' 
                                                ? 'bg-emerald-500 text-black' 
                                                : 'bg-indigo-600 text-white hover:bg-indigo-500'
                                        }`}
                                    >
                                        {connector.status === 'CONNECTED' ? 'Connected' : 'Connect'}
                                    </button>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-1">{connector.name}</h4>
                                <p className="text-xs text-slate-500 mb-4">{connector.type} Connector Integration</p>
                                
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                                    {connector.status === 'CONNECTED' ? (
                                        <>
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                                <span className="text-[10px] text-slate-400 font-mono">Sync Active</span>
                                            </div>
                                            <span className="text-[10px] text-slate-600 font-mono">
                                                {new Date(connector.lastSync!).toLocaleTimeString()}
                                            </span>
                                        </>
                                    ) : (
                                        <div className="flex items-center gap-1.5 opacity-40">
                                            <AlertCircle className="w-3 h-3 text-slate-500" />
                                            <span className="text-[10px] text-slate-500 font-mono">Offline</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        <div className="bg-slate-950/30 border border-dashed border-slate-800 rounded-xl p-5 flex flex-col items-center justify-center gap-3 group cursor-pointer hover:border-slate-600 transition-all">
                            <div className="w-12 h-12 rounded-full border border-dashed border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Plus className="w-6 h-6 text-slate-600" />
                            </div>
                            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Add Custom Hook</span>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'SOLUTIONS' && (
                    <motion.div 
                        key="solutions"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {[
                            { title: 'Neural Ad-Placer', developer: 'Nexus Labs', rating: 4.8, type: 'AGENT_UPGRADE', desc: 'Auto-optimize ad spend across 12 platforms.' },
                            { title: 'Semantic SEO Weaver', developer: 'Aria Systems', rating: 4.9, type: 'CONTENT_TOOLS', desc: 'Real-time SEO grounding for all published content.' },
                            { title: 'Multiversal Firewall', developer: 'Sovereign Sec', rating: 5.0, type: 'SECURITY', desc: 'Anomaly detection for multiversal entity breaches.' },
                            { title: 'Grounded Podcast Engine', developer: 'Vega-Synthesis', rating: 4.7, type: 'MEDIA', desc: 'Convert text research into high-fidelity audio streams.' }
                        ].map(solution => (
                            <div key={solution.title} className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:border-amber-500/30 transition-all">
                                <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center p-8 relative">
                                    <Layers className="w-12 h-12 text-slate-700" />
                                    <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 px-2 py-1 rounded">
                                        <Zap className="w-3 h-3 text-amber-400" />
                                        <span className="text-[10px] text-white font-bold">{solution.rating}</span>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-slate-100">{solution.title}</h4>
                                        <span className="text-[9px] px-2 py-0.5 bg-slate-800 text-slate-400 rounded uppercase">{solution.type}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 line-clamp-2 mb-4">{solution.desc}</p>
                                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                        <span className="text-[10px] text-slate-600 font-mono">by {solution.developer}</span>
                                        <button className="text-[10px] text-amber-400 font-bold flex items-center gap-1 hover:text-amber-300 transition-colors">
                                            INSTAL <ExternalLink className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* MCP / Advanced Services Footer */}
            <div className="mt-auto pt-12">
                <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                            <RefreshCw className="w-6 h-6 text-indigo-400 animate-spin-slow" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Model Context Protocol (MCP) Interface</h3>
                            <p className="text-xs text-slate-500 mt-1">Grounding external data lakes via secure server-to-server handshake.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2 mr-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 overflow-hidden flex items-center justify-center">
                                    <div className={`w-3 h-3 rounded-full ${i % 2 === 0 ? 'bg-emerald-500' : 'bg-indigo-500'}`}></div>
                                </div>
                            ))}
                        </div>
                        <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)]">
                            CONFIGURE MCP NODES
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Marketplace;
