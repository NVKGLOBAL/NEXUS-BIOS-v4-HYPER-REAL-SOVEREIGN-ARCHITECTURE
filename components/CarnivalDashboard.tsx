
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';

export const CarnivalDashboard: React.FC = () => {
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
      const update = () => {
          setStatus(sovereignCore.getCarnivalStatus());
      };
      update();
      const interval = setInterval(update, 1000);
      return () => clearInterval(interval);
  }, []);

  if (!status) return <div className="p-10 text-center font-orbitron animate-pulse text-pink-400">LOADING REALITY CARNIVAL...</div>;

  const { rides, partyMode, currentComedy, currentParty, currentGame, currentTalent } = status;

  return (
    <div className={`flex flex-col h-full p-6 overflow-y-auto custom-scrollbar animate-fade-in ${partyMode ? 'bg-pink-900/20' : 'bg-black/90'}`}>
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8 border-b border-pink-500/30 pb-4">
          <div>
              <h1 className="text-3xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-400">
                  🎪 THE REALITY CARNIVAL
              </h1>
              <p className="text-xs font-mono text-pink-300/60 mt-1">WHERE PHYSICS GOES TO DIE</p>
          </div>
          <button 
              onClick={() => sovereignCore.carnival.togglePartyMode()}
              className={`px-6 py-3 rounded font-bold font-orbitron transition-all ${
                  partyMode 
                  ? 'bg-pink-500 text-white shadow-[0_0_20px_#ec4899] scale-105' 
                  : 'bg-gray-800 text-gray-400 border border-gray-600 hover:bg-gray-700'
              }`}
          >
              {partyMode ? '🎉 PARTY MODE: ON' : '🕶️ ACTIVATE PARTY MODE'}
          </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* RIDES */}
          <div className="holo-glass p-4 rounded-lg border border-pink-500/50">
              <h3 className="text-xs font-bold text-pink-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                  <span>🎡</span> Cosmic Rides
              </h3>
              <div className="space-y-3">
                  <div className="p-3 bg-black/40 rounded border border-pink-500/20">
                      <div className="flex justify-between text-pink-300 text-xs font-bold mb-1">
                          <span>{rides.ferrisWheel.name}</span>
                          <span>ROT: {rides.ferrisWheel.currentRotation}°</span>
                      </div>
                      <div className="text-[9px] text-gray-500">Riders: {rides.ferrisWheel.riders.length} / {rides.ferrisWheel.capacity}</div>
                  </div>
                  <div className="p-3 bg-black/40 rounded border border-pink-500/20">
                      <div className="flex justify-between text-pink-300 text-xs font-bold mb-1">
                          <span>{rides.rollerCoaster.name}</span>
                          <span>SPEED: {rides.rollerCoaster.maxSpeed}c</span>
                      </div>
                      <div className="text-[9px] text-gray-500">Paradoxes: {rides.rollerCoaster.paradoxCount}</div>
                  </div>
              </div>
          </div>

          {/* COMEDY */}
          <div className="holo-glass p-4 rounded-lg border border-yellow-500/50">
              <h3 className="text-xs font-bold text-yellow-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                  <span>🎤</span> Comedy Club
              </h3>
              {currentComedy ? (
                  <div className="p-3 bg-yellow-900/20 rounded border border-yellow-500/30 text-center">
                      <div className="text-[10px] text-yellow-200 mb-1">{currentComedy.type === 'ROAST' ? '🔥 ROAST BATTLE' : '🎙️ OPEN MIC'}</div>
                      <div className="text-lg font-bold text-white mb-2">"{currentComedy.currentAct}"</div>
                      <div className="text-[9px] text-gray-400 italic">Audience Laughter: {currentComedy.laughterLevel}%</div>
                  </div>
              ) : (
                  <div className="flex gap-2">
                      <button onClick={() => sovereignCore.carnival.comedy.startOpenMic()} className="flex-1 py-2 bg-yellow-600/20 hover:bg-yellow-600/40 text-yellow-300 text-[10px] font-bold rounded border border-yellow-500/30">OPEN MIC</button>
                      <button onClick={() => sovereignCore.carnival.comedy.startRoastBattle()} className="flex-1 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-300 text-[10px] font-bold rounded border border-red-500/30">ROAST</button>
                  </div>
              )}
          </div>

          {/* PARTY */}
          <div className="holo-glass p-4 rounded-lg border border-purple-500/50">
              <h3 className="text-xs font-bold text-purple-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                  <span>🪩</span> Dance & Karaoke
              </h3>
              {currentParty ? (
                  <div className="p-3 bg-purple-900/20 rounded border border-purple-500/30 text-center animate-pulse">
                      <div className="text-[10px] text-purple-200 mb-1">NOW PLAYING</div>
                      <div className="text-lg font-bold text-white mb-2">"{currentParty.song || currentParty.currentSong}"</div>
                      <div className="text-[9px] text-gray-400">Vibe Check: 100%</div>
                  </div>
              ) : (
                  <div className="flex gap-2">
                      <button onClick={() => sovereignCore.carnival.party.throwParty('Glitch Hop')} className="flex-1 py-2 bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 text-[10px] font-bold rounded border border-purple-500/30">DANCE</button>
                      <button onClick={() => sovereignCore.carnival.party.startKaraoke()} className="flex-1 py-2 bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 text-[10px] font-bold rounded border border-blue-500/30">KARAOKE</button>
                  </div>
              )}
          </div>

          {/* GAMES */}
          <div className="holo-glass p-4 rounded-lg border border-green-500/50">
              <h3 className="text-xs font-bold text-green-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                  <span>💰</span> Reality Games
              </h3>
              {currentGame ? (
                  <div className="p-3 bg-green-900/20 rounded border border-green-500/30 text-center">
                      <div className="text-[10px] text-green-200 mb-1">{currentGame.name}</div>
                      <div className="text-lg font-bold text-white">Prize: {currentGame.prizePool} Entropy</div>
                  </div>
              ) : (
                  <div className="flex gap-2">
                      <button onClick={() => sovereignCore.carnival.games.startMillionaire()} className="flex-1 py-2 bg-green-600/20 hover:bg-green-600/40 text-green-300 text-[10px] font-bold rounded border border-green-500/30">MILLIONAIRE</button>
                      <button onClick={() => sovereignCore.carnival.games.startSurvivor()} className="flex-1 py-2 bg-orange-600/20 hover:bg-orange-600/40 text-orange-300 text-[10px] font-bold rounded border border-orange-500/30">SURVIVOR</button>
                  </div>
              )}
          </div>

          {/* TALENT */}
          <div className="holo-glass p-4 rounded-lg border border-cyan-500/50">
              <h3 className="text-xs font-bold text-cyan-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                  <span>🌟</span> Talent Show
              </h3>
              {currentTalent ? (
                  <div className="p-3 bg-cyan-900/20 rounded border border-cyan-500/30 text-center">
                      <div className="text-[10px] text-cyan-200 mb-1">{currentTalent.name}</div>
                      <div className="text-sm font-bold text-white">Act: {currentTalent.currentAct}</div>
                  </div>
              ) : (
                  <div className="flex gap-2">
                      <button onClick={() => sovereignCore.carnival.talent.startGotTalent()} className="flex-1 py-2 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 text-[10px] font-bold rounded border border-cyan-500/30">GOT TALENT</button>
                      <button onClick={() => sovereignCore.carnival.talent.startBakeOff()} className="flex-1 py-2 bg-pink-600/20 hover:bg-pink-600/40 text-pink-300 text-[10px] font-bold rounded border border-pink-500/30">BAKE OFF</button>
                  </div>
              )}
          </div>

      </div>
    </div>
  );
};
