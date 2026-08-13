import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Mic, MicOff, Volume2, VolumeX, 
    Headphones, Zap, Clock, Activity, Settings2,
    CheckCircle2, AlertCircle, Sparkles
} from 'lucide-react';
import { sovereignCore } from '../SovereignCore';

export const VoiceConsole: React.FC = () => {
    const [isListening, setIsListening] = useState(false);
    const [isThinking, setIsThinking] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [latency, setLatency] = useState(420);
    const [transcript, setTranscript] = useState<string>('');
    const [response, setResponse] = useState<string>('');
    const waveformRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Simulate real-time latency jitter
        const interval = setInterval(() => {
            setLatency(prev => Math.max(380, Math.min(650, prev + (Math.random() - 0.5) * 50)));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const toggleListening = () => {
        if (!isListening) {
            setIsListening(true);
            setTranscript('Analyzing acoustic vibrations...');
            // Simulate speech recognition
            setTimeout(() => {
                setTranscript('“How is our attention value trending in the last 4 cycles?”');
                setIsListening(false);
                setIsThinking(true);
                // Simulate thinking & response
                setTimeout(() => {
                    setIsThinking(false);
                    setIsSpeaking(true);
                    setResponse('Attention value is stable at 1.0, with a 4% resonance increase in the Cognition sector.');
                    setTimeout(() => setIsSpeaking(false), 3000);
                }, 800);
            }, 2500);
        } else {
            setIsListening(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#020617] text-slate-200 overflow-hidden font-sans relative">
            {/* Background Vibe */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.05)_0%,_transparent_70%)] pointer-events-none" />
            
            {/* Top Bar */}
            <div className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/20 backdrop-blur-md z-10">
                <div className="flex items-center gap-3">
                    <Headphones className="w-5 h-5 text-cyan-400" />
                    <div>
                        <h2 className="text-sm font-bold font-orbitron tracking-widest text-white uppercase">Neural Audio Link</h2>
                        <div className="flex items-center gap-2 mt-0.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-tighter">Hyper-Real Streams Active</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="text-right">
                        <span className="text-[9px] font-mono text-slate-500 uppercase block">Response Latency</span>
                        <span className={`text-xs font-mono font-bold ${latency < 700 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {latency.toFixed(0)}ms
                        </span>
                    </div>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors">
                        <Settings2 className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Main Center Stage */}
            <div className="flex-1 flex flex-col items-center justify-center p-12 relative overflow-hidden">
                <AnimatePresence mode="wait">
                    {isListening && (
                        <motion.div 
                            key="listening"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="flex flex-col items-center gap-8"
                        >
                            <div className="relative">
                                <motion.div 
                                    animate={{ scale: [1, 1.2, 1] }} 
                                    transition={{ repeat: Infinity, duration: 2 }}
                                    className="w-48 h-48 rounded-full bg-cyan-500/10 border-2 border-cyan-500/30 flex items-center justify-center"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="flex gap-1 items-end h-8">
                                        {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((h, i) => (
                                            <motion.div 
                                                key={i}
                                                animate={{ height: [`${h*10}%`, `${h*20}%`, `${h*10}%`] }}
                                                transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                                                className="w-1.5 bg-cyan-400 rounded-full"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <span className="text-sm font-mono text-cyan-400 animate-pulse uppercase tracking-[0.2em]">Listening...</span>
                        </motion.div>
                    )}

                    {isThinking && (
                        <motion.div 
                            key="thinking"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center gap-8"
                        >
                            <div className="flex gap-4">
                                {[0, 1, 2].map(i => (
                                    <motion.div 
                                        key={i}
                                        animate={{ y: [0, -10, 0], opacity: [0.3, 1, 0.3] }}
                                        transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                                        className="w-4 h-4 rounded-full bg-indigo-500"
                                    />
                                ))}
                            </div>
                            <span className="text-sm font-mono text-indigo-400 uppercase tracking-[0.2em]">Synthesizing Context...</span>
                        </motion.div>
                    )}

                    {isSpeaking && (
                        <motion.div 
                            key="speaking"
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            className="flex flex-col items-center gap-12 max-w-2xl text-center"
                        >
                            <div className="flex gap-2 items-center h-24">
                                {[...Array(32)].map((_, i) => (
                                    <motion.div 
                                        key={i}
                                        animate={{ height: [Math.random() * 20 + 20, Math.random() * 80 + 20, Math.random() * 20 + 20] }}
                                        transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.02 }}
                                        className="w-1.5 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-full"
                                    />
                                ))}
                            </div>
                            <p className="text-2xl font-light text-slate-100 leading-relaxed italic">
                                "{response}"
                            </p>
                        </motion.div>
                    )}

                    {!isListening && !isThinking && !isSpeaking && (
                        <motion.div 
                            key="idle"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center gap-6"
                        >
                            <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer group" onClick={toggleListening}>
                                <Mic className="w-12 h-12 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-xl font-bold text-white mb-2">Voice Hub Ready</h3>
                                <p className="text-sm text-slate-500">Tap the mic or say <span className="text-cyan-400 font-mono">"Hey Codexa"</span> to interact.</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Interaction Zone */}
            <div className="h-32 border-t border-white/5 bg-black/40 backdrop-blur-xl px-12 flex items-center gap-8 z-10">
                <div className="flex-1 bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                        <Activity className="w-5 h-5 font-bold" />
                    </div>
                    <div className="flex-1">
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Transcription Stream</div>
                        <div className="text-sm font-mono text-slate-300 truncate">
                            {transcript || 'Awaiting acoustic trigger...'}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                            <Sparkles className="w-4 h-4 text-amber-400" />
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button 
                        onClick={toggleListening}
                        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                            isListening ? 'bg-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.4)]' : 'bg-cyan-500 shadow-[0_0_30px_rgba(34,211,238,0.4)]'
                        } hover:scale-105 active:scale-95`}
                    >
                        {isListening ? <MicOff className="w-7 h-7 text-white" /> : <Mic className="w-7 h-7 text-white" />}
                    </button>
                    <div className="flex flex-col gap-1">
                        <button className="p-2 hover:bg-white/5 rounded-full text-slate-500 hover:text-white transition-colors">
                            <Volume2 className="w-5 h-5" />
                        </button>
                        <button className="p-2 hover:bg-white/5 rounded-full text-slate-500 hover:text-white transition-colors">
                            <Zap className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* AI Diagnostics Rail */}
            <div className="absolute left-8 bottom-40 w-48 space-y-4">
                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-lg backdrop-blur-sm">
                    <div className="text-[9px] text-slate-500 uppercase font-bold mb-2">Acoustic Clarity</div>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-800 h-1 rounded-full overflow-hidden">
                            <motion.div animate={{ width: '85%' }} className="bg-cyan-500 h-full" />
                        </div>
                        <span className="text-[10px] text-cyan-400 font-mono">85%</span>
                    </div>
                </div>
                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-lg backdrop-blur-sm">
                    <div className="text-[9px] text-slate-500 uppercase font-bold mb-2">Neural Coherence</div>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-800 h-1 rounded-full overflow-hidden">
                            <motion.div animate={{ width: '94%' }} className="bg-indigo-500 h-full" />
                        </div>
                        <span className="text-[10px] text-indigo-400 font-mono">94%</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VoiceConsole;
