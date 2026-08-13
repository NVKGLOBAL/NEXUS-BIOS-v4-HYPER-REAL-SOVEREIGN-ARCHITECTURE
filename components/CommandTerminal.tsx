
import React, { useState, useEffect, useRef } from 'react';
import { sovereignCore } from '../SovereignCore';

const CommandTerminal: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<string[]>(['> SOVEREIGN TERMINAL v1.0 ONLINE', '> Type "help" for commands']);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === '`' || e.key === '~') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (isOpen && inputRef.current) inputRef.current.focus();
    }, [isOpen]);

    const executeCommand = async (cmd: string) => {
        const parts = cmd.trim().split(' ');
        const command = parts[0].toLowerCase();
        
        let response = '';

        try {
            switch(command) {
                case 'help':
                    response = `
AVAILABLE COMMANDS:
  set entropy [0-100]       - Force system entropy
  spawn [count] [type]      - Spawn fleet ships (e.g., spawn 5 DRONE)
  audio [low|medium|epic]   - Set audio profile
  mute                      - Toggle audio
  gnosis init               - Initialize Local LLM
  vault export              - Export Universe State
  clear                     - Clear terminal
                    `;
                    break;
                case 'set':
                    if (parts[1] === 'entropy') {
                        // This would need a setter in core, for now we simulate
                        response = `System entropy set to ${parts[2]} (Simulated)`;
                    }
                    break;
                case 'spawn':
                    // Mock spawn command
                    response = `Spawning ${parts[1]} units of type ${parts[2]}...`;
                    break;
                case 'audio':
                    if (sovereignCore.audioController) {
                         sovereignCore.audioController.setProfile(parts[1].toUpperCase() as any);
                         response = `Audio profile set to ${parts[1].toUpperCase()}`;
                    } else {
                        response = "Audio Controller not active.";
                    }
                    break;
                case 'mute':
                    if (sovereignCore.audioController) {
                        const muted = sovereignCore.audioController.toggleMute();
                        response = `Audio ${muted ? 'MUTED' : 'UNMUTED'}`;
                    }
                    break;
                case 'gnosis':
                    if (parts[1] === 'init') {
                        if (sovereignCore.gnosisLink) {
                            sovereignCore.gnosisLink.initialize();
                            response = "Initializing Gnosis Link (Check Console)...";
                        }
                    }
                    break;
                case 'vault':
                    if (parts[1] === 'export') {
                        sovereignCore.saveUniverse();
                        response = "Universe crystallized to Akashic Record.";
                    }
                    break;
                case 'clear':
                    setHistory([]);
                    return;
                default:
                    response = `Unknown command: ${command}`;
            }
        } catch (e) {
            response = `Error: ${e}`;
        }

        setHistory(prev => [...prev, `> ${cmd}`, response]);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        executeCommand(input);
        setInput('');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed top-0 left-0 w-full h-1/2 bg-black/95 border-b-2 border-green-500 z-[9999] font-mono text-sm text-green-400 p-4 shadow-2xl flex flex-col animate-fade-in">
            <div className="flex-1 overflow-y-auto custom-scrollbar mb-2 space-y-1">
                {history.map((line, i) => (
                    <div key={i} className="whitespace-pre-wrap">{line}</div>
                ))}
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2 items-center border-t border-green-500/30 pt-2">
                <span className="text-green-600">admin@nexus:~$</span>
                <input 
                    ref={inputRef}
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none text-green-300 placeholder-green-800"
                    placeholder="Enter command..."
                    autoFocus
                />
            </form>
        </div>
    );
};

export default CommandTerminal;
