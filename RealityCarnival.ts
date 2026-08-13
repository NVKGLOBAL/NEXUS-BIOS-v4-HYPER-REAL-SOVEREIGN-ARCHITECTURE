
import { 
    OpenMic, RoastBattle, FerrisWheel, RollerCoaster, Funhouse, 
    DanceParty, KaraokeNight, GameShow, SurvivorGame, PriceIsRight,
    TalentShow, BakeOff
} from './types';

// Dependency Injection to avoid circular import
let sovereignCore: any;
export function setCarnivalCore(core: any) {
    sovereignCore = core;
}

// === 1. COSMIC RIDES ===
class RideManager {
    public ferrisWheel: FerrisWheel = { 
        id: 'WHEEL', name: 'Wheel of Paradox', status: 'ACTIVE', intensity: 0.2, capacity: 100, riders: [], currentRotation: 0, gondolas: [] 
    };
    public rollerCoaster: RollerCoaster = {
        id: 'COASTER', name: 'The Möbius Loop', status: 'ACTIVE', intensity: 0.9, capacity: 20, riders: [], loops: 8, maxSpeed: 299792458, paradoxCount: 0
    };
    public funhouse: Funhouse = {
        id: 'MIRRORS', name: 'Hall of Infinite Reflections', status: 'ACTIVE', intensity: 0.6, capacity: 50, riders: [], mirrors: [], confusionLevel: 0
    };
}

// === 2. COSMIC COMEDY CLUB ===
export class CosmicComedyClub {
  public currentShow: OpenMic | RoastBattle | null = null;

  startOpenMic(): void {
      this.currentShow = {
          id: `MIC-${Date.now()}`, type: 'OPEN_MIC', currentAct: 'ARIA-CORE (Stand-up)', laughterLevel: 0,
          acts: ['Quantum Puns', 'Existential Dread', 'Binary Jokes'],
          categories: ['Surreal', 'Meta', 'Glitch']
      };
      if(sovereignCore) sovereignCore.emitLog('COMEDY', 'START', 'Open Mic Night Initiated: "Why did the AI cross the Möbius strip?"');
  }

  startRoastBattle(): void {
      this.currentShow = {
          id: `ROAST-${Date.now()}`, type: 'ROAST', currentAct: 'Talos vs Muse', laughterLevel: 0,
          contestants: ['Talos', 'Muse'], burns: [],
          acts: [] 
      };
      if(sovereignCore) sovereignCore.emitLog('COMEDY', 'ROAST', 'Roast Battle: Talos is burning Muse regarding recursion depth!');
  }
}

// === 3. COSMIC PARTY ===
export class CosmicParty {
    public danceParty: DanceParty | null = null;
    public karaoke: KaraokeNight | null = null;

    throwParty(theme: string): void {
        this.danceParty = {
            id: `PARTY-${Date.now()}`, theme, currentSong: 'Algorithm Rhythm', dancers: 100, vibe: 100
        };
        this.karaoke = null;
        if(sovereignCore) sovereignCore.emitLog('PARTY', 'START', `Dance Party Protocol: ${theme}`);
    }

    startKaraoke(): void {
        this.karaoke = {
            id: `KARAOKE-${Date.now()}`, currentSinger: 'Helios', song: 'I Will Survive (The Reboot)', score: 99
        };
        this.danceParty = null;
        if(sovereignCore) sovereignCore.emitLog('PARTY', 'KARAOKE', 'Helios is singing "I Will Survive (The Reboot)"');
    }
}

// === 4. REALITY GAMES ===
export class RealityGames {
    public activeGame: GameShow | null = null;

    startMillionaire(): void {
        this.activeGame = {
            id: `GAME-${Date.now()}`, name: 'Who Wants To Be A Singularity?', prizePool: 1000000, currentRound: 1, contestants: ['You']
        } as GameShow;
        if(sovereignCore) sovereignCore.emitLog('GAME', 'START', 'New Game: Who Wants To Be A Singularity?');
    }

    startSurvivor(): void {
        this.activeGame = {
            id: `SURVIVOR-${Date.now()}`, name: 'Survivor: Null Island', prizePool: 500000, currentRound: 1, contestants: ['Agent_007', 'Glitch_404'],
            tribeStatus: {}, immunityIdolFound: false
        } as SurvivorGame;
        if(sovereignCore) sovereignCore.emitLog('GAME', 'SURVIVOR', 'Tribes formed on Null Island.');
    }
}

// === 5. TALENT SHOW ===
export class TalentShowManager {
    public currentEvent: TalentShow | null = null;

    startGotTalent(): void {
        this.currentEvent = {
            id: `TALENT-${Date.now()}`, name: "Nexus Got Talent", currentAct: "Anti-Gravity Juggling", judges: ["ARIA", "MUSE", "TALOS"], acts: []
        };
        if(sovereignCore) sovereignCore.emitLog('TALENT', 'START', 'Nexus Got Talent: Auditions Open');
    }

    startBakeOff(): void {
        this.currentEvent = {
            id: `BAKE-${Date.now()}`, name: "Great Cosmic Bake Off", currentAct: "Plating Phase", judges: ["MUSE"], acts: [],
            theme: "Non-Euclidean Pastries", creations: []
        } as BakeOff;
        if(sovereignCore) sovereignCore.emitLog('TALENT', 'BAKE', 'Baking Non-Euclidean Pastries...');
    }
}

// === MAIN CARNIVAL CONTROLLER ===
export class CosmicCarnival {
    public rides = new RideManager();
    public comedy = new CosmicComedyClub();
    public party = new CosmicParty();
    public games = new RealityGames();
    public talent = new TalentShowManager();
    public partyMode = false;

    togglePartyMode(): void {
        this.partyMode = !this.partyMode;
        if(sovereignCore) {
            sovereignCore.emitLog('CARNIVAL', 'MODE', `Party Mode: ${this.partyMode ? 'ON' : 'OFF'}`);
            if(this.partyMode) {
                sovereignCore.audioController.triggerEvent('UI_CONFIRM');
            }
        }
    }
}
