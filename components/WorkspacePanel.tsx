import React from 'react';
import { Deliverable } from '../types';
import MarkdownRenderer from './MarkdownRenderer';

const WorkspacePanel: React.FC<{ title: string, artifact: Deliverable | null, icon: string, color: string }> = ({ title, artifact, icon, color }) => {
    const handleDownload = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!artifact) return;
        const blob = new Blob([artifact.content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${artifact.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    // Map abstract color names to Tailwind colors for borders/text
    const getColorClass = (c: string) => {
        if (c === 'green') return 'text-green-400 border-green-500';
        if (c === 'blue') return 'text-blue-400 border-blue-500';
        if (c === 'purple') return 'text-purple-400 border-purple-500';
        if (c === 'yellow') return 'text-yellow-400 border-yellow-500';
        return 'text-gray-400 border-gray-500';
    }
    const colorClasses = getColorClass(color);
    const baseColor = colorClasses.split(' ')[0];

    return (
        <div className={`flex flex-col h-full holo-glass rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,0,0,0.4)] group border-t-0 border-b-0 border-r-0 border-l-2 ${getColorClass(color).split(' ')[1]}`}>
            {/* Header */}
            <div className={`px-4 py-2 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-black/40 to-transparent`}>
                <div className="flex flex-col">
                    <h3 className={`text-xs font-orbitron font-bold uppercase tracking-widest flex items-center gap-2 ${baseColor} text-glow`}>
                        <span className="opacity-80 text-sm">{icon}</span> {title}
                    </h3>
                    {artifact && artifact.refs && artifact.refs.length > 0 && (
                        <span className="text-[8px] text-gray-500 font-mono flex items-center gap-1 mt-0.5 opacity-60">
                            ↳ REF: {artifact.refs[0]}
                        </span>
                    )}
                </div>
                {artifact && (
                    <div className="flex items-center gap-3">
                        <span className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold border bg-black/60 backdrop-blur-sm ${
                            artifact.status === 'OPTIMIZED' ? 'text-green-400 border-green-500/30' : 
                            artifact.status === 'PROTOTYPE' ? 'text-blue-400 border-blue-500/30' :
                            'text-yellow-400 border-yellow-500/30'
                        }`}>
                            {artifact.status}
                        </span>
                        <button 
                            onClick={handleDownload}
                            className={`p-1 rounded border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-colors`}
                            title="Download Artifact"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 12.75l3 3m0 0l3-3m-3 3V3" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
            
            {/* Progress Bar */}
            {artifact && (
                <div className="h-0.5 w-full bg-gray-900">
                    <div 
                        className={`h-full transition-all duration-1000 ease-out shadow-[0_0_10px_currentColor] ${baseColor}`} 
                        style={{ width: `${artifact.completeness}%`, backgroundColor: 'currentColor' }}
                    />
                </div>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-5 relative custom-scrollbar bg-black/20">
                {!artifact ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-600 text-xs font-mono opacity-50">
                        <div className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center mb-3 animate-pulse">
                            <span className="text-2xl grayscale opacity-30">{icon}</span>
                        </div>
                        <span className="tracking-widest uppercase">Awaiting Output Stream...</span>
                    </div>
                ) : (
                    <div className="animate-fade-in">
                        <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/5">
                            <div className="text-[9px] text-gray-500 font-mono tracking-wider">ID: {artifact.id}</div>
                            <div className={`text-[9px] font-mono font-bold ${baseColor}`}>SOURCE: {artifact.agent}</div>
                        </div>
                        <div className="prose prose-invert prose-sm max-w-none font-sans text-gray-300 leading-relaxed">
                            <MarkdownRenderer content={artifact.content} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WorkspacePanel;