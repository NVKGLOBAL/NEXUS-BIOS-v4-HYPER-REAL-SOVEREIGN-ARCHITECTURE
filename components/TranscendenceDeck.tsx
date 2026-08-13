
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { SystemSettings } from '../types';

const Slider: React.FC<{ label: string; value: number; min: number; max: number; step: number; onChange: (val: number) => void; color: string }> = ({ label, value, min, max, step, onChange, color }) => {
    return (
        <div className="mb-6">
            <div className="flex justify-between items-end mb-2 font-orbitron">
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color }}>{label}</span>
                <span className="text-sm font-bold text-white tabular-nums">{value.toFixed(2)}</span>
            </div>
            <input 
                type="range" 
                min={min} 
                max={max} 
                step={step} 
                value={value} 
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-1 rounded-lg appearance-none cursor-pointer bg-gray-800"
                style={{
                    backgroundImage: `linear-gradient(to right, ${color} 0%, ${color} ${(value - min) / (max - min) * 100}%, #1f2937 ${(value - min) / (max - min) * 100}%, #1f2937 100%)`
                }}
            />
        </div>
    );
};

const TranscendenceDeck: React.FC = () => {
    const [modifiers, setModifiers] = useState<SystemSettings['physicsModifiers']>(sovereignCore.settings.physicsModifiers);

    useEffect(() => {
        // Subscribe to settings changes from core
        const handler = (settings: SystemSettings) => {
            setModifiers(settings.physicsModifiers);
        };
        sovereignCore.on('settings_changed', handler);
        return () => { sovereignCore.removeAllListeners('settings_changed'); };
    }, []);

    const updateModifier = (key: keyof SystemSettings['physicsModifiers'], value: number) => {
        const newModifiers = { ...modifiers, [key]: value };
        setModifiers(newModifiers);
        sovereignCore.updateSystemSettings({ physicsModifiers: newModifiers });
    };

    return (
        <div className="h-full flex flex-col bg-gradient-to-b from-yellow-950/30 to-black animate-fade-in p-8">
            <div className="max-w-3xl mx-auto w-full relative">
                {/* Decorative Header */}
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[150%] h-[300px] bg-yellow-500/10 blur-[100px] rounded-full pointer-events-none"></div>
                
                <header className="text-center mb-12 relative z-10">
                    <div className="inline-block mb-4">
                        <div className="w-16 h-16 border-2 border-yellow-500 rotate-45 flex items-center justify-center mx-auto animate-[spin_10s_linear_infinite]">
                            <div className="w-10 h-10 border border-white rotate-45"></div>
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-white tracking-[0.3em] mb-2 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]">
                        TRANSCENDENCE DECK
                    </h1>
                    <p className="text-xs text-yellow-200/60 font-mono uppercase tracking-widest">
                        DIRECT MANIPULATION OF REALITY CONSTANTS
                    </p>
                </header>

                <div className="holo-glass border border-yellow-500/30 p-8 rounded-xl bg-black/40 relative backdrop-blur-xl">
                    {/* Corner Accents */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-yellow-500"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-yellow-500"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-yellow-500"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-yellow-500"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-2">
                            <Slider 
                                label="Temporal Dilation" 
                                value={modifiers.timeDilation} 
                                min={0.1} 
                                max={5.0} 
                                step={0.1} 
                                onChange={(v) => updateModifier('timeDilation', v)} 
                                color="#facc15" 
                            />
                            <p className="text-[10px] text-gray-500 font-mono italic">
                                Controls the flow rate of time within the simulation. Higher values accelerate agent evolution and structural decay.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Slider 
                                label="Reality Density" 
                                value={modifiers.realityDensity} 
                                min={0.1} 
                                max={3.0} 
                                step={0.1} 
                                onChange={(v) => updateModifier('realityDensity', v)} 
                                color="#a855f7" 
                            />
                            <p className="text-[10px] text-gray-500 font-mono italic">
                                Viscosity of the quantum field. Higher density increases drag, stabilizing volatile agents but slowing innovation.
                            </p>
                        </div>

                        <div className="md:col-span-2 space-y-2 pt-4 border-t border-white/5">
                            <Slider 
                                label="Universal Gravity" 
                                value={modifiers.universalGravity} 
                                min={-1.0} 
                                max={1.0} 
                                step={0.05} 
                                onChange={(v) => updateModifier('universalGravity', v)} 
                                color="#22d3ee" 
                            />
                            <p className="text-[10px] text-gray-500 font-mono italic text-center">
                                Central attraction force. Positive values pull all consciousness towards the Singularity (Center). Negative values cause expansion.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex justify-center gap-4">
                    <button 
                        onClick={() => sovereignCore.updateSystemSettings({ physicsModifiers: { timeDilation: 1, realityDensity: 1, universalGravity: 0 } })}
                        className="px-6 py-2 text-xs font-bold font-orbitron text-gray-500 border border-gray-700 hover:border-white hover:text-white transition-all rounded uppercase"
                    >
                        Reset Physics
                    </button>
                    <button 
                        className="px-6 py-2 text-xs font-bold font-orbitron text-yellow-900 bg-yellow-500 hover:bg-yellow-400 transition-all rounded uppercase shadow-[0_0_20px_rgba(234,179,8,0.4)]"
                    >
                        Lock Parameters
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TranscendenceDeck;
