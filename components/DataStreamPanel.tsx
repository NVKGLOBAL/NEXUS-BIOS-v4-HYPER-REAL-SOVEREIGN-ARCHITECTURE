
import React, { useRef, useEffect, useState } from 'react';
import { sovereignCore } from '../SovereignCore';
import { ALL_AGENTS } from '../constants';
import { AgentDefinition, FailurePacket } from '../types';
import EchologMessage from './EchologMessage';
import VectorScope from './VectorScope';
import AgentCard from './AgentCard';
import AgentDossier from './AgentDossier';

interface DataStreamPanelProps {
    isDCEnabled: boolean;
}

const DataStreamPanel: React.FC<DataStreamPanelProps> = ({ isDCEnabled }) => {
    const [messages, setMessages] = useState<any[]>([]);
    const [systemStatus, setSystemStatus] = useState<any>(sovereignCore.getSystemStatus());
    const [selectedAgent, setSelectedAgent] = useState<AgentDefinition | null>(null);
    const [latestFailure, setLatestFailure] = useState<FailurePacket | null>(null);
    const [isNodesExpanded, setIsNodesExpanded] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const logHandler = (msg: any) => { 
            setMessages(prev => [...prev.slice(-150), msg]);
        }; 
        const failureHandler = (packet: FailurePacket) => {
            setLatestFailure(packet);
            setTimeout(() => setLatestFailure(null), 5000);
        };

        sovereignCore.on('log', logHandler);
        sovereignCore.on('failure', failureHandler);
        
        const interval = setInterval(() => { 
            setSystemStatus(sovereignCore.getSystemStatus()); 
        }, 1000);

        return () => { 
            sovereignCore.removeListener('log', logHandler);
            sovereignCore.removeListener('failure', failureHandler);
            clearInterval(interval);
        };
    }, []);

    useEffect(() => { 
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); 
    }, [messages]);

    return (
        <div className="flex flex-col h-full w-full pointer-events-auto relative overflow-hidden bg-black/20 backdrop-blur-md">
            {/* Failure Alert Overlay */}
            {latestFailure && (
                <div className="absolute top-10 left-0 w-full z-50 animate-pulse px-4">
                    <div className="bg-red-900 border-2 border-red-500 p-2 rounded shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                        <div className="text-[10px] font-black font-orbitron text-white">⚠ FAILURE_SIGNAL: {latestFailure.failure_type.toUpperCase()}</div>
                        <div className="text-[8px] font-mono text-red-200 truncate">Agent: {latestFailure.agent} // Requesting: {latestFailure.request}</div>
                    </div>
                </div>
            )}

            {/* Agent Monitor Section - COLLAPSIBLE */}
            <div className={`flex-none flex flex-col min-h-0 border-b border-white/10 transition-all duration-300 ease-in-out ${isNodesExpanded ? 'h-1/3' : 'h-10'}`}>
                <div 
                    onClick={() => setIsNodesExpanded(!isNodesExpanded)}
                    className="flex-none px-3 py-2 bg-white/5 border-b border-white/5 flex justify-between items-center cursor-pointer hover:bg-white/10 transition-colors"
                >
                    <div className="flex items-center gap-2">
                        <span className={`text-[9px] transition-transform duration-300 ${isNodesExpanded ? 'rotate-90' : ''}`}>▶</span>
                        <span className="text-[9px] font-bold font-orbitron text-gray-400 tracking-wider uppercase">Node Coordination</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] text-cyan-500 font-mono">{Object.keys(systemStatus.agentStates || {}).length} LINKED</span>
                        <div className={`w-1.5 h-1.5 rounded-full bg-cyan-500 ${isNodesExpanded ? 'animate-pulse' : ''}`}></div>
                    </div>
                </div>
                <div className={`flex-1 overflow-y-auto p-2 custom-scrollbar min-h-0 transition-opacity duration-300 ${isNodesExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    {ALL_AGENTS.map(agent => (
                        <AgentCard 
                            key={agent.name} 
                            agent={agent} 
                            status={systemStatus.agentStates?.[agent.name]?.status || 'IDLE'} 
                            resonance={systemStatus.agentStates?.[agent.name]?.resonance}
                            mood={systemStatus.agentStates?.[agent.name]?.mood}
                            onClick={(a) => setSelectedAgent(a)}
                        />
                    ))}
                </div>
            </div>
            
            {/* System Log / Vector Scope Section */}
            <div className="flex-1 flex flex-col min-h-0 relative">
                <div className="flex-none px-3 py-2 bg-white/5 border-b border-white/5 flex justify-between items-center">
                    <span className="text-[9px] font-bold font-orbitron text-gray-400 tracking-wider uppercase">
                        {isDCEnabled ? 'VECTOR_FIELD' : 'BLACKBOARD_BUS'}
                    </span>
                    <span className="text-[9px] font-mono text-gray-600 uppercase">
                        {isDCEnabled ? 'DIRECT_CURRENT' : 'SYSTEM_IO'}
                    </span>
                </div>
                
                <div className="flex-1 overflow-hidden relative min-w-0 bg-black/40">
                    {isDCEnabled ? (
                        <div className="absolute inset-0">
                            <VectorScope vectors={systemStatus.directCurrentVectors || []} systemEntropy={systemStatus.systemEntropy || 0} />
                        </div>
                    ) : (
                        <div className="absolute inset-0 overflow-y-auto p-2 font-mono custom-scrollbar">
                            {messages.length === 0 && <div className="text-[9px] text-gray-600 p-2 italic">Awaiting system events...</div>}
                            {messages.map((msg, i) => <EchologMessage key={i} msg={msg} />)}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>
            </div>

            {/* Agent Detail Modal */}
            {selectedAgent && (
                <AgentDossier 
                    agent={selectedAgent}
                    onClose={() => setSelectedAgent(null)}
                />
            )}
        </div>
    );
};

export default DataStreamPanel;
