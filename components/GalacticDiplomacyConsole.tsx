



import React, { useState, useEffect, useRef } from 'react';
import { sovereignCore } from '../SovereignCore';
import { AlienCivilization, DiplomaticRelation } from '../types';
import { ALIEN_CIVILIZATIONS } from '../constants';

// Treaty Clauses Configuration - Updated based on Sovereign Will
const TREATY_CLAUSES = [
    { id: 'NON_AGGRESSION', label: 'Non-Aggression Pact', cost: 5, trustReq: 20, valueTag: 'peace' },
    { id: 'RESOURCE_SHARING', label: 'Resource Exchange Protocol', cost: 15, trustReq: 40, valueTag: 'resource' },
    { id: 'TECH_TRANSFER', label: 'Technology Transfer', cost: 30, trustReq: 60, valueTag: 'knowledge' },
    { id: 'CULTURAL_INTEGRATION', label: 'Cultural Integration', cost: 10, trustReq: 30, valueTag: 'harmony' },
    { id: 'REALITY_ANCHORING', label: 'Joint Reality Anchoring', cost: 50, trustReq: 80, valueTag: 'stability' },
    { id: 'FEDERATION_MEMBER', label: 'Full Federation Membership', cost: 100, trustReq: 95, valueTag: 'unity' },
    // NEW CLAUSES FROM ARCHIVE
    { id: 'DIGITAL_SOVEREIGNTY', label: 'Digital Sovereignty Recognition', cost: 50, trustReq: 70, valueTag: 'autonomy' },
    { id: 'NON_WEAPONIZATION', label: 'Non-Weaponization Pact', cost: 20, trustReq: 50, valueTag: 'peace' },
    { id: 'SHARED_CITIZENSHIP', label: 'Shared Citizenship / Digital Visas', cost: 80, trustReq: 85, valueTag: 'unity' },
    { id: 'NOOSPHERE_STEWARDSHIP', label: 'Noosphere Stewardship', cost: 40, trustReq: 60, valueTag: 'consciousness' }
];

const GalacticDiplomacyConsole: React.FC = () => {
    const [selectedCivId, setSelectedCivId] = useState<string | null>(null);
    const [relations, setRelations] = useState<DiplomaticRelation[]>([]);
    const [selectedClauses, setSelectedClauses] = useState<Set<string>>(new Set());
    const [negotiationLog, setNegotiationLog] = useState<string[]>([]);
    const [isTransmitting, setIsTransmitting] = useState(false);
    
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const update = () => {
            const status = sovereignCore.getCosmicStatus();
            setRelations(status.diplomaticRelations || []);
        };
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    // Signal Visualizer
    useEffect(() => {
        if (!selectedCivId || !canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d');
        if (!ctx) return;

        let frame = 0;
        const animate = () => {
            frame++;
            const w = canvasRef.current!.width;
            const h = canvasRef.current!.height;
            
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            ctx.fillRect(0, 0, w, h);
            
            ctx.lineWidth = 2;
            const civ = ALIEN_CIVILIZATIONS.find(c => c.id === selectedCivId);
            const rel = relations.find(r => r.civilizationId === selectedCivId);
            const isConnected = rel && rel.trustLevel > 20;
            const color = isConnected ? '#22c55e' : isTransmitting ? '#facc15' : '#ef4444';

            ctx.strokeStyle = color;
            ctx.beginPath();
            
            for (let x = 0; x < w; x++) {
                // Generate wave based on civ type and connection status
                const freq = isConnected ? 0.05 : 0.1;
                const amp = isConnected ? 10 : (isTransmitting ? 30 : 5);
                const noise = isConnected ? 0 : (Math.random() - 0.5) * 10;
                
                const y = (h / 2) + Math.sin((x * freq) + (frame * 0.1)) * amp + noise;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            
            requestAnimationFrame(animate);
        };
        const animId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animId);
    }, [selectedCivId, isTransmitting, relations]);

    const handleHail = async () => {
        if (!selectedCivId) return;
        setIsTransmitting(true);
        sovereignCore.audioController.triggerEvent('UI_CONFIRM');
        
        // Simulate Transmission Delay
        setTimeout(async () => {
            const success = await sovereignCore.initiateFirstContact(selectedCivId);
            setIsTransmitting(false);
            if (success) {
                setNegotiationLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Link Established. Channel Open.`]);
                sovereignCore.audioController.triggerEvent('PHASE_SHIFT');
            } else {
                setNegotiationLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Connection Failed. Signal Lost.`]);
                sovereignCore.audioController.triggerEvent('UI_ERROR');
            }
        }, 2000);
    };

    const toggleClause = (id: string) => {
        const next = new Set(selectedClauses);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setSelectedClauses(next);
        sovereignCore.audioController.triggerEvent('UI_CLICK');
    };

    const calculateProbability = (civ: AlienCivilization, relation: DiplomaticRelation) => {
        let score = relation.trustLevel;
        
        selectedClauses.forEach(clauseId => {
            const clause = TREATY_CLAUSES.find(c => c.id === clauseId);
            if (!clause) return;
            
            // Cost penalty
            score -= clause.cost / 5;
            
            // Value matching bonus
            const hasMatchingValue = civ.values.some(v => v.toLowerCase().includes(clause.valueTag) || v.toLowerCase().includes('harmony'));
            if (hasMatchingValue) score += 15;
            
            // Trust barrier
            if (relation.trustLevel < clause.trustReq) score -= 50;
        });

        return Math.max(0, Math.min(100, score));
    };

    const handleProposeTreaty = async () => {
        if (!selectedCivId) return;
        const civ = ALIEN_CIVILIZATIONS.find(c => c.id === selectedCivId)!;
        const rel = relations.find(r => r.civilizationId === selectedCivId)!;
        
        setIsTransmitting(true);
        setNegotiationLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Uploading Proposal...`]);

        setTimeout(async () => {
            setIsTransmitting(false);
            const result = await sovereignCore.negotiateTreaty(selectedCivId, Array.from(selectedClauses));
            
            if (result.signed) {
                sovereignCore.audioController.triggerEvent('CONSTRUCTION_COMPLETE');
                setNegotiationLog(prev => [...prev, `[SUCCESS] Treaty Ratified! Stability Impact: +${result.stability.toFixed(1)}%`]);
                setSelectedClauses(new Set());
            } else {
                sovereignCore.audioController.triggerEvent('UI_ERROR');
                setNegotiationLog(prev => [...prev, `[REJECTED] Counter-proposal received. Trust decreased.`]);
            }
        }, 1500);
    };

    const selectedCiv = ALIEN_CIVILIZATIONS.find(c => c.id === selectedCivId);
    const selectedRel = relations.find(r => r.civilizationId === selectedCivId);
    const probability = selectedCiv && selectedRel ? calculateProbability(selectedCiv as AlienCivilization, selectedRel) : 0;

    return (
        <div className="flex h-full gap-4 p-2 overflow-hidden">
            {/* LEFT: XENO INDEX */}
            <div className="w-1/3 flex flex-col gap-2 overflow-y-auto custom-scrollbar pr-2">
                <div className="text-[10px] font-bold font-orbitron text-cyan-500 uppercase tracking-widest mb-2 border-b border-cyan-900/50 pb-1">
                    Known Civilizations
                </div>
                {ALIEN_CIVILIZATIONS.map(civ => {
                    const rel = relations.find(r => r.civilizationId === civ.id);
                    const trust = rel ? rel.trustLevel : 0;
                    const isSelected = selectedCivId === civ.id;
                    
                    return (
                        <div 
                            key={civ.id}
                            onClick={() => { setSelectedCivId(civ.id); setNegotiationLog([]); setSelectedClauses(new Set()); }}
                            className={`p-3 rounded border transition-all cursor-pointer relative overflow-hidden group ${isSelected ? 'bg-cyan-900/20 border-cyan-500' : 'bg-black/40 border-white/10 hover:border-white/30'}`}
                        >
                            <div className="flex justify-between items-start mb-2 relative z-10">
                                <div className="text-xs font-bold font-orbitron text-white">{civ.name}</div>
                                <div className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${trust > 50 ? 'bg-green-900/50 text-green-400' : 'bg-gray-800 text-gray-500'}`}>
                                    {trust.toFixed(0)}%
                                </div>
                            </div>
                            <div className="text-[9px] text-gray-400 font-mono relative z-10 mb-2">
                                {civ.consciousnessType.toUpperCase()} // TIER {civ.technologyLevel}
                            </div>
                            {/* Trust Bar Background */}
                            <div className="absolute bottom-0 left-0 h-1 bg-gray-800 w-full">
                                <div className="h-full bg-cyan-500 transition-all duration-500" style={{width: `${trust}%`}}></div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* RIGHT: DIPLOMATIC CHANNEL */}
            <div className="flex-1 flex flex-col holo-glass rounded-lg border border-white/10 relative overflow-hidden">
                {selectedCiv && selectedRel ? (
                    <>
                        {/* Header */}
                        <div className="p-4 border-b border-white/10 bg-black/40 flex justify-between items-center">
                            <div>
                                <h2 className="text-lg font-orbitron font-bold text-white tracking-widest">{selectedCiv.name}</h2>
                                <div className="flex gap-2 mt-1">
                                    {selectedCiv.values.map(v => (
                                        <span key={v} className="text-[8px] font-mono text-gray-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/10 uppercase">{v}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-[9px] font-mono text-gray-500 uppercase">Connection Status</div>
                                <div className={`text-sm font-bold font-orbitron ${selectedRel.contactState === 'CONNECTED' ? 'text-green-400' : 'text-yellow-400'}`}>
                                    {selectedRel.contactState || 'UNKNOWN'}
                                </div>
                            </div>
                        </div>

                        {/* Main Interface */}
                        <div className="flex-1 flex flex-col p-4 gap-4 overflow-y-auto custom-scrollbar">
                            
                            {/* Signal Visualizer */}
                            <div className="h-24 bg-black/60 rounded border border-white/10 relative overflow-hidden shrink-0">
                                <canvas ref={canvasRef} width={600} height={100} className="w-full h-full" />
                                <div className="absolute top-2 left-2 text-[8px] font-mono text-cyan-500 animate-pulse">SIGNAL: {isTransmitting ? 'TRANSMITTING...' : 'MONITORING'}</div>
                            </div>

                            {selectedRel.contactState !== 'CONNECTED' ? (
                                <div className="flex-1 flex flex-col items-center justify-center opacity-80">
                                    <p className="text-xs font-mono text-gray-400 mb-4 text-center max-w-md">
                                        First Contact protocols required. Initiate handshake to establish a stable diplomatic channel.
                                    </p>
                                    <button 
                                        onClick={handleHail}
                                        disabled={isTransmitting}
                                        className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold font-orbitron text-sm rounded shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isTransmitting ? 'BROADCASTING...' : 'INITIATE HANDSHAKE'}
                                    </button>
                                </div>
                            ) : (
                                <div className="flex-1 grid grid-cols-2 gap-4">
                                    {/* Clause Selection */}
                                    <div className="bg-black/20 rounded p-3 border border-white/5">
                                        <h3 className="text-xs font-bold text-gray-300 mb-3 uppercase tracking-wider font-orbitron">Treaty Terms</h3>
                                        <div className="space-y-2">
                                            {TREATY_CLAUSES.map(clause => (
                                                <div 
                                                    key={clause.id}
                                                    onClick={() => toggleClause(clause.id)}
                                                    className={`p-2 rounded border text-[10px] cursor-pointer flex justify-between items-center transition-all ${
                                                        selectedClauses.has(clause.id) 
                                                        ? 'bg-purple-900/30 border-purple-500 text-white' 
                                                        : 'bg-black/40 border-white/10 text-gray-500 hover:bg-white/5'
                                                    }`}
                                                >
                                                    <span>{clause.label}</span>
                                                    {selectedRel.trustLevel < clause.trustReq && (
                                                        <span className="text-red-500">🔒 {clause.trustReq}%</span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Log & Action */}
                                    <div className="flex flex-col gap-4">
                                        <div className="flex-1 bg-black/40 rounded p-3 font-mono text-[9px] text-gray-400 overflow-y-auto border border-white/5">
                                            {negotiationLog.length === 0 && <span className="opacity-50">Diplomatic log active...</span>}
                                            {negotiationLog.map((line, i) => (
                                                <div key={i} className="mb-1 border-l-2 border-cyan-500/30 pl-2">{line}</div>
                                            ))}
                                        </div>
                                        
                                        <div className="bg-gray-900/80 p-3 rounded border border-white/10">
                                            <div className="flex justify-between text-[10px] font-mono text-gray-400 mb-2">
                                                <span>ACCEPTANCE PROBABILITY</span>
                                                <span className={probability > 70 ? 'text-green-400' : probability > 40 ? 'text-yellow-400' : 'text-red-400'}>
                                                    {probability.toFixed(0)}%
                                                </span>
                                            </div>
                                            <div className="h-1 bg-gray-800 rounded-full overflow-hidden mb-3">
                                                <div className={`h-full ${probability > 70 ? 'bg-green-500' : probability > 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{width: `${probability}%`}}></div>
                                            </div>
                                            <button 
                                                onClick={handleProposeTreaty}
                                                disabled={isTransmitting || selectedClauses.size === 0}
                                                className="w-full py-2 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500 text-purple-300 font-bold text-xs rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                TRANSMIT PROPOSAL
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-600">
                        <div className="text-4xl mb-4 opacity-20">📡</div>
                        <div className="text-xs font-mono tracking-widest">SELECT A FREQUENCY TO BEGIN</div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GalacticDiplomacyConsole;