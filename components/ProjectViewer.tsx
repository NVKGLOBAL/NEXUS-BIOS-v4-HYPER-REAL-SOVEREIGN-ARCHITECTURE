
import React, { useState, useEffect } from 'react';
import { GigaProject } from '../types';

interface ProjectViewerProps {
    project: GigaProject;
}

const ProjectViewer: React.FC<ProjectViewerProps> = ({ project }) => {
    const [view, setView] = useState<'CODE' | 'PREVIEW'>('PREVIEW');
    const [isExecuting, setIsExecuting] = useState(true);

    useEffect(() => {
        setIsExecuting(true);
        const timer = setTimeout(() => setIsExecuting(false), 1500);
        return () => clearTimeout(timer);
    }, [project]);

    // This is a simulated execution of agent code. 
    // In a real environment, we'd use a sandboxed runner or a dynamic component loader.
    const renderSimulatedUI = () => {
        if (isExecuting) {
            return (
                <div className="flex flex-col items-center justify-center h-full gap-4 font-mono text-cyan-500 animate-pulse">
                    <div className="w-12 h-12 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>EXECUTING BINARY: {project.id}</span>
                    <span className="text-[10px] text-gray-500 uppercase">Allocating vRAM Substrate...</span>
                </div>
            );
        }

        // We render a unique UI based on the project type/name
        const type = project.type;
        return (
            <div className="w-full h-full p-6 bg-[#0a0a0c] text-white flex flex-col gap-6 animate-fade-in overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                    <div>
                        <h2 className="text-xl font-bold font-orbitron tracking-widest text-white">{project.name}</h2>
                        <p className="text-xs text-gray-400 font-mono">LIVE INSTANCE // AUTH: {project.author}</p>
                    </div>
                    <div className="flex gap-2">
                        {project.capabilitiesUnlocked.map(cap => (
                            <span key={cap} className="text-[8px] bg-cyan-900/30 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded">
                                {cap}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded border border-white/5 bg-white/5">
                        <div className="text-[10px] text-gray-500 uppercase mb-2">Memory Address Space</div>
                        <div className="h-24 grid grid-cols-10 gap-1">
                            {Array.from({ length: 40 }).map((_, i) => (
                                <div key={i} className={`rounded-sm ${Math.random() > 0.7 ? 'bg-cyan-500 animate-pulse' : 'bg-gray-800'}`}></div>
                            ))}
                        </div>
                    </div>
                    <div className="p-4 rounded border border-white/5 bg-white/5 flex flex-col justify-center items-center text-center">
                        <div className="text-[10px] text-gray-500 uppercase mb-2">Computational Yield</div>
                        <div className="text-4xl font-black font-orbitron text-cyan-400">99.8%</div>
                        <div className="text-[8px] text-gray-600 mt-1">AXIOMATIC EFFICIENCY</div>
                    </div>
                </div>

                <div className="flex-1 p-4 rounded border border-white/10 bg-black/40 font-mono text-xs">
                    <div className="text-green-500 mb-2">-- CONSOLE_LOG STREAM --</div>
                    <div className="text-gray-400 space-y-1">
                        <p>[{new Date().toLocaleTimeString()}] System.Init() {'->'} OK</p>
                        <p>[{new Date().toLocaleTimeString()}] Protocol.Verify(Sovereign_V4) {'->'} SUCCESS</p>
                        <p>[{new Date().toLocaleTimeString()}] Substrate.Bind(Firecracker_vMM) {'->'} OK</p>
                        <p className="text-cyan-500">[{new Date().toLocaleTimeString()}] {project.name} reporting for duty.</p>
                        <p className="animate-pulse text-white">_</p>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="flex flex-col h-full bg-black border border-white/10 rounded-lg overflow-hidden shadow-2xl">
            <div className="h-10 bg-[#0f0f12] border-b border-white/10 flex items-center justify-between px-4">
                <div className="flex gap-2 items-center">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                    </div>
                    <span className="ml-4 text-[10px] font-mono text-gray-500 tracking-widest">{project.id} // GIGALAN_REPO</span>
                </div>
                <div className="flex gap-1 bg-black/40 p-0.5 rounded border border-white/5">
                    <button 
                        onClick={() => setView('PREVIEW')}
                        className={`px-3 py-1 text-[9px] font-bold rounded-sm transition-all ${view === 'PREVIEW' ? 'bg-cyan-500 text-black' : 'text-gray-500 hover:text-white'}`}
                    >
                        PREVIEW
                    </button>
                    <button 
                        onClick={() => setView('CODE')}
                        className={`px-3 py-1 text-[9px] font-bold rounded-sm transition-all ${view === 'CODE' ? 'bg-cyan-500 text-black' : 'text-gray-500 hover:text-white'}`}
                    >
                        SOURCE
                    </button>
                </div>
            </div>

            <div className="flex-1 relative overflow-hidden">
                {view === 'CODE' ? (
                    <div className="absolute inset-0 bg-[#020205] p-6 font-mono text-sm overflow-y-auto custom-scrollbar">
                        <pre className="text-cyan-400">
                            <code className="block">
{`/**
 * @project ${project.name}
 * @author ${project.author}
 * @version ${project.version}
 * @substrate Firecracker-MicroVM
 */

export async function bootstrap() {
  console.log("Initializing ${project.name}...");
  const kernel = await vMM.getKernel();
  
  if (kernel.status === 'READY') {
    await kernel.allocate("${project.size}");
    return executeBinary();
  }
}

async function executeBinary() {
  // Agent Logic for ${project.type}
  const protocol = new TriSophianProtocol();
  const context = await protocol.fetchAxioms();
  
  return {
    status: 'ACTIVE',
    resonance: 0.95,
    payload: {
      type: '${project.type}',
      capabilities: ${JSON.stringify(project.capabilitiesUnlocked)}
    }
  };
}`}
                            </code>
                        </pre>
                    </div>
                ) : renderSimulatedUI()}
            </div>
        </div>
    );
};

export default ProjectViewer;
