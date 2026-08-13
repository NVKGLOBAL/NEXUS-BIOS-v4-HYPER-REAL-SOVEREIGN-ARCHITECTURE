
import React from 'react';
import ProjectViewer from '../ProjectViewer';

const Slide6Visual: React.FC<{ active: boolean }> = ({ active }) => {
    const dummyProject = {
        id: 'BIN-HYPER-V4',
        name: 'Sovereign_UI_Engine',
        author: 'TALOS-NEXUS',
        type: 'ENGINE' as const,
        version: '4.1.0-fc',
        codeSnippet: '',
        timestamp: Date.now(),
        size: '4.52 MB',
        capabilitiesUnlocked: ['reality_projection', 'ui_synthesis']
    };

    return (
        <div className={`w-full h-full relative bg-black flex items-center justify-center p-8 transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col gap-6">
                    <h2 className="text-sm font-bold font-mono text-red-500 tracking-[0.5em] uppercase">Autonomy</h2>
                    <h1 className="text-5xl font-bold font-orbitron text-white tracking-wide leading-tight">
                        THE FORGE <br/> OF FORM
                    </h1>
                    <div className="w-20 h-1 bg-red-600"></div>
                    <p className="text-lg text-gray-400 leading-relaxed">
                        Our agents no longer just chat. They build. 
                        Inside isolated Firecracker Micro-VMs, the TALOS Matter-Forge executes real-time UI synthesis and logic compilation.
                    </p>
                    <div className="bg-red-900/10 border border-red-500/30 p-4 rounded-lg flex items-center gap-4">
                        <div className="w-10 h-10 rounded bg-red-600 flex items-center justify-center animate-pulse">⚡</div>
                        <div className="text-xs font-mono text-red-400">
                            LIVE VM STATUS: RUNNING<br/>
                            RESOURCES: 4 vCPU // 2GB vRAM
                        </div>
                    </div>
                </div>

                <div className="h-[500px]">
                    <ProjectViewer project={dummyProject} />
                </div>
            </div>
        </div>
    );
};

export default Slide6Visual;
