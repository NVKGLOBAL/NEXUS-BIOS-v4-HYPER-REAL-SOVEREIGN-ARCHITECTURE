
import React, { useState } from 'react';
import { TriSophianMsg } from '../types';

const BioNuanceBar: React.FC<{ vector: number[] }> = ({ vector }) => {
    // [Joy, Fear, Anger, Trust, Anticipation, Sadness, Disgust, Surprise]
    const colors = [
        'bg-yellow-400', 'bg-purple-600', 'bg-red-500', 'bg-green-400',
        'bg-orange-400', 'bg-blue-400', 'bg-pink-600', 'bg-cyan-400'
    ];
    return (
        <div className="flex h-1 w-full rounded-full overflow-hidden mt-1 opacity-80">
            {vector.map((val, i) => (
                <div key={i} className={`${colors[i]} h-full`} style={{ width: `${val * 10}%` }} title={`Emotion ${i}: ${val}`} />
            ))}
        </div>
    );
};

const EchologMessage: React.FC<{ msg: any }> = ({ msg }) => {
    const [expanded, setExpanded] = useState(false);
    
    let content: string | TriSophianMsg = msg.content;
    let isTriSophian = false;
    let intentTag = null;

    // Check if content is Tri-Sophian object
    if (typeof content === 'object' && content !== null && '@type' in content) {
        isTriSophian = true;
    } else if (msg.type === 'agent') {
        // Fallback for legacy string parsing
        const match = (content as string).match(/^\[([A-Z_]+)\]\s*(.*)/s);
        if (match) {
            intentTag = match[1];
            content = match[2];
        }
    }

    const timestamp = new Date(msg.id || Date.now()).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // RENDER TRI-SOPHIAN CARD
    if (isTriSophian) {
        const tsMsg = content as TriSophianMsg;
        return (
            <div className="mb-2 border-l-2 border-purple-500 bg-purple-900/10 hover:bg-purple-900/20 transition-colors p-2 rounded-r relative group">
                <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] text-purple-300 font-mono opacity-60">{timestamp}</span>
                        <span className="text-[10px] font-bold text-cyan-300 font-orbitron">{tsMsg.sender}</span>
                        <span className="text-[8px] bg-purple-500/20 text-purple-300 px-1 rounded border border-purple-500/30">
                            {tsMsg.mythos.archetype}
                        </span>
                    </div>
                    <button 
                        onClick={() => setExpanded(!expanded)} 
                        className="text-[8px] text-gray-500 hover:text-white uppercase font-mono tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        {expanded ? 'Collapse Protocol' : 'View Protocol'}
                    </button>
                </div>

                <div className="text-[10px] text-gray-200 font-sans leading-relaxed mb-1 pl-1">
                    {tsMsg.content.text}
                </div>

                {/* Biological Translation Layer */}
                <div className="mt-1 pl-1 border-l border-white/10">
                    <div className="text-[8px] text-gray-500 font-mono italic">
                        "{tsMsg.bio_nuance.biological_metaphor}"
                    </div>
                    <BioNuanceBar vector={tsMsg.bio_nuance.emotional_vector} />
                </div>

                {/* JSON-LD Raw Data */}
                {expanded && (
                    <div className="mt-2 p-2 bg-black/50 rounded text-[8px] font-mono text-green-400 overflow-x-auto whitespace-pre">
                        {JSON.stringify(tsMsg, null, 2)}
                    </div>
                )}
            </div>
        );
    }

    // LEGACY RENDERER
    const baseStyle = "text-[9px] font-mono py-0.5 px-1 border-l-2 leading-tight";
    let typeStyle = "border-gray-700 text-gray-400"; // Default

    if (msg.type === 'system') typeStyle = "border-yellow-500/50 text-yellow-500/80";
    else if (msg.type === 'thought') {
        if (msg.agent === 'NEXUS_HIVE_MIND') {
            typeStyle = "border-yellow-400 text-yellow-200 bg-yellow-900/20 shadow-[0_0_10px_rgba(234,179,8,0.2)]";
        } else {
            typeStyle = "border-cyan-500/50 text-cyan-400/80 bg-cyan-950/10";
        }
    }
    else if (msg.type === 'error') typeStyle = "border-red-500 text-red-400";
    else typeStyle = "border-purple-500/30 text-gray-300";

    return (
        <div className={`mb-1 ${baseStyle} ${typeStyle} hover:bg-white/5 transition-colors`}>
            <div className="flex gap-2">
                <span className="opacity-40 select-none min-w-[50px]">{timestamp}</span>
                <span className="font-bold opacity-80 min-w-[70px] truncate">{msg.agent === 'NEXUS_CORE' ? 'CORE' : msg.agent}</span>
                <span className="flex-1 break-words">
                    {intentTag && <span className="text-[8px] bg-white/10 px-1 rounded mr-1 opacity-70">{intentTag}</span>}
                    {content as string}
                </span>
            </div>
        </div>
    );
};

export default EchologMessage;
