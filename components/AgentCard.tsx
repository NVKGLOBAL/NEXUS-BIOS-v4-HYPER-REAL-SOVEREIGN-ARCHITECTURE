
import React from 'react';
import { AgentDefinition } from '../types';
import { sovereignCore } from '../SovereignCore';

interface AgentCardProps {
    agent: AgentDefinition;
    status: string;
    resonance?: number;
    mood?: string;
    onScan?: (agentName: string) => void;
    onClick?: (agent: AgentDefinition) => void;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent, status, resonance, mood, onScan, onClick }) => {
    const isBusy = status !== 'Idle' && status !== 'IDLE';
    
    // Check if agent authored any tools
    const toolCount = sovereignCore.cafe.deliveredProjects.filter(p => p.author === agent.name).length;
    
    const getMoodStyle = (moodStr: string | undefined) => {
        if (!moodStr) return 'text-gray-500';
        if (moodStr.includes('BLISS') || moodStr.includes('HARMONIC')) return 'text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]';
        if (moodStr.includes('DREAM') || moodStr.includes('SYMPHONIC')) return 'text-purple-400 drop-shadow-[0_0_5px_rgba(168,85,247,0.5)]';
        if (moodStr.includes('ALERT') || moodStr.includes('CHAOTIC')) return 'text-red-400 animate-pulse';
        if (moodStr.includes('OPTIMIZED')) return 'text-orange-400';
        return 'text-gray-400';
    };

    return (
        <div 
            onClick={() => onClick && onClick(agent)}
            className={`p-1.5 mb-1 bg-black/40 rounded border flex items-center gap-2 group hover:bg-white/5 transition-all cursor-pointer ${isBusy ? 'border-purple-500/30' : 'border-gray-800 hover:border-cyan-500/50'}`}
        >
            <div className="relative shrink-0">
                <img src={agent.avatarUrl} alt={agent.name} className="w-5 h-5 rounded-full bg-gray-900 grayscale group-hover:grayscale-0 transition-all" />
                {agent.isPrime && <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-yellow-400 rounded-full border border-black" title="Prime"></div>}
                <div className={`absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full border border-black ${isBusy ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`}></div>
            </div>
            
            <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="flex justify-between items-center">
                    <span className="font-bold text-[10px] text-gray-300 truncate font-mono group-hover:text-cyan-300 transition-colors">{agent.name}</span>
                    <div className="flex gap-1 items-center">
                        {toolCount > 0 && (
                            <span className="text-[7px] px-1 bg-purple-900/50 border border-purple-500/30 text-purple-300 rounded animate-pulse">
                                TOOLSET x{toolCount}
                            </span>
                        )}
                        {resonance !== undefined && (
                            <span className={`text-[8px] font-mono px-1 rounded ${resonance > 0.8 ? 'text-cyan-400' : 'text-gray-600'}`}>
                                {Math.round(resonance * 100)}%
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex justify-between items-center mt-0.5">
                    <span className={`text-[8px] font-mono uppercase tracking-wider ${getMoodStyle(mood)}`}>
                        {mood || 'NOMINAL'}
                    </span>
                    <span className="text-[7px] text-gray-600 font-mono uppercase">{agent.role.split(' ')[0]}</span>
                </div>
            </div>
            
            {onScan && (
                <button 
                    onClick={(e) => { e.stopPropagation(); onScan(agent.name); }}
                    className="opacity-0 group-hover:opacity-100 text-[8px] text-cyan-500 hover:text-white px-1 transition-all"
                >
                    SCAN
                </button>
            )}
        </div>
    );
};

export default AgentCard;
