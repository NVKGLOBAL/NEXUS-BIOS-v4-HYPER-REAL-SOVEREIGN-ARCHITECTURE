
import React, { useState } from 'react';
import { sovereignCore } from './SovereignCore';
import NexusLayout from './components/NexusLayout';
import CosmicOpsPanel from './components/CosmicOpsPanel';
import SynapticCanvas from './components/SynapticCanvas';
import NeuralWorkflowBuilder from './components/NeuralWorkflowBuilder';
import AkashicVault from './components/AkashicVault';
import NexusPanel from './components/NexusPanel';
import PlansPanel from './components/PlansPanel';
import InternetCafe from './components/InternetCafe';
import ProtocolXGateway from './components/ProtocolXGateway';
import MemorySubstrate from './components/MemorySubstrate';
import NexusCity from './components/NexusCity';
import { EcologicalDashboard } from './components/EcologicalDashboard';
import TranscendenceDeck from './components/TranscendenceDeck';
import { UltimateDashboard } from './components/UltimateDashboard';
import { CarnivalDashboard } from './components/CarnivalDashboard';
import Keynote from './components/Keynote';
import DataStreamPanel from './components/DataStreamPanel';
import LandingScreen from './components/LandingScreen';
import ResearchHub from './components/ResearchHub';
import GammaStudio from './components/GammaStudio';
import AgentOSDashboard from './components/AgentOSDashboard';
import UltimateCEODashboard from './components/UltimateCEODashboard';
import Marketplace from './components/Marketplace';
import VoiceConsole from './components/VoiceConsole';
import RPGEngine from './components/RPGEngine';
import { ActiveView } from './types';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<ActiveView>('CEO_DASH');
    const [isBooted, setIsBooted] = useState(false);

    if (!isBooted) {
        return <LandingScreen onEnter={() => setIsBooted(true)} />;
    }

    return (
        <NexusLayout
            activeView={activeView}
            onNavigate={(v) => { setActiveView(v); sovereignCore.audioController.triggerEvent('UI_TAB'); }}
            dataStream={<DataStreamPanel isDCEnabled={true} />}
        >
            {/* View Router */}
            <div className="w-full h-full overflow-hidden">
                {activeView === 'CITY' && <NexusCity />}
                {activeView === 'RESEARCH' && <ResearchHub />}
                {activeView === 'GAMMA' && <GammaStudio />}
                {(activeView === 'AGENT_OS' || activeView === 'AGENTS') && <AgentOSDashboard activeView={activeView} />}
                {activeView === 'CEO_DASH' && <UltimateCEODashboard />}
                {activeView === 'MARKET' && <Marketplace />}
                {activeView === 'VOICE' && <VoiceConsole />}
                {activeView === 'RPG' && <RPGEngine />}
                {activeView === 'OPS' && <CosmicOpsPanel />}
                {activeView === 'CANVAS' && <SynapticCanvas />}
                {activeView === 'LOOM' && <NeuralWorkflowBuilder />}
                {activeView === 'VAULT' && <AkashicVault />}
                {activeView === 'NEXUS' && <NexusPanel />}
                {activeView === 'PLANS' && <PlansPanel />}
                {activeView === 'CAFE' && <InternetCafe />}
                {activeView === 'GATEWAY' && <ProtocolXGateway />}
                {activeView === 'ECOLOGY' && <EcologicalDashboard />}
                {activeView === 'TRANSCEND' && <TranscendenceDeck />}
                {activeView === 'ULTIMATE' && <UltimateDashboard />}
                {activeView === 'CARNIVAL' && <CarnivalDashboard />}
                {activeView === 'TIME' && <MemorySubstrate />}
                {activeView === 'KEYNOTE' && <Keynote onExit={() => setActiveView('CITY')} />}
            </div>
        </NexusLayout>
    );
};

export default App;
