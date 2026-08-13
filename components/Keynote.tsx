
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import Slide1Visual from './slides/Slide1Visual';
import Slide2Visual from './slides/Slide2Visual';
import Slide3Visual from './slides/Slide3Visual';
import Slide4Visual from './slides/Slide4Visual';
import Slide5Visual from './slides/Slide5Visual';
import Slide6Visual from './slides/Slide6Visual';
import Slide7Visual from './slides/Slide7Visual';
import Slide8Visual from './slides/Slide8Visual';
import Slide9Visual from './slides/Slide9Visual';
import Slide10Visual from './slides/Slide10Visual';
import Slide11Visual from './slides/Slide11Visual';
import Slide12Visual from './slides/Slide12Visual';

const TOTAL_SLIDES = 12;

interface KeynoteProps {
    onExit: () => void;
}

const Keynote: React.FC<KeynoteProps> = ({ onExit }) => {
    const [currentSlide, setCurrentSlide] = useState(1);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === 'Space') {
                if (currentSlide < TOTAL_SLIDES) {
                    const nextSlide = currentSlide + 1;
                    if (nextSlide >= 3) {
                        sovereignCore.audioController.triggerEvent('PHASE_SHIFT');
                    } else {
                        sovereignCore.audioController.triggerEvent('UI_CLICK');
                    }
                    setCurrentSlide(nextSlide);
                }
            } else if (e.key === 'ArrowLeft') {
                if (currentSlide > 1) {
                    sovereignCore.audioController.triggerEvent('UI_CLICK');
                    setCurrentSlide(prev => prev - 1);
                }
            } else if (e.key === 'Escape') {
                onExit();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentSlide, onExit]);

    return (
        <div className="w-full h-full bg-black relative overflow-hidden flex flex-col">
            {/* Slide Container */}
            <div className="flex-1 relative">
                {currentSlide === 1 && <Slide1Visual active={currentSlide === 1} />}
                {currentSlide === 2 && <Slide2Visual active={currentSlide === 2} />}
                {currentSlide === 3 && <Slide3Visual active={currentSlide === 3} />}
                {currentSlide === 4 && <Slide4Visual active={currentSlide === 4} />}
                {currentSlide === 5 && <Slide5Visual active={currentSlide === 5} />}
                {currentSlide === 6 && <Slide6Visual active={currentSlide === 6} />}
                {currentSlide === 7 && <Slide7Visual active={currentSlide === 7} />}
                {currentSlide === 8 && <Slide8Visual active={currentSlide === 8} />}
                {currentSlide === 9 && <Slide9Visual active={currentSlide === 9} />}
                {currentSlide === 10 && <Slide10Visual active={currentSlide === 10} />}
                {currentSlide === 11 && <Slide11Visual active={currentSlide === 11} />}
                {currentSlide === 12 && <Slide12Visual active={currentSlide === 12} />}
            </div>

            {/* Navigation Hint */}
            <div className="absolute bottom-20 w-full text-center pointer-events-none">
                <span className="text-[10px] font-mono text-gray-600 animate-pulse bg-black/50 px-3 py-1 rounded">
                    PRESS SPACE TO ADVANCE
                </span>
            </div>

            {/* Controls / Progress */}
            <div className="h-12 bg-black/80 border-t border-white/10 flex items-center justify-between px-6 z-50">
                <div className="text-[10px] font-mono text-gray-500">
                    NVK MYTHOTECH KEYNOTE // v4.0.0-COORD
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => {
                            setCurrentSlide(Math.max(1, currentSlide - 1));
                            sovereignCore.audioController.triggerEvent('UI_CLICK');
                        }}
                        className={`text-gray-400 hover:text-white transition-colors text-xs font-bold ${currentSlide === 1 ? 'opacity-30 cursor-default' : 'opacity-100'}`}
                        disabled={currentSlide === 1}
                    >
                        PREV
                    </button>
                    <div className="text-xs font-bold font-orbitron text-cyan-400">
                        {currentSlide} <span className="text-gray-600">/</span> {TOTAL_SLIDES}
                    </div>
                    <button 
                        onClick={() => {
                            if (currentSlide < TOTAL_SLIDES) {
                                const nextSlide = currentSlide + 1;
                                if (nextSlide >= 3) {
                                    sovereignCore.audioController.triggerEvent('PHASE_SHIFT');
                                } else {
                                    sovereignCore.audioController.triggerEvent('UI_CLICK');
                                }
                                setCurrentSlide(nextSlide);
                            }
                        }}
                        className={`text-gray-400 hover:text-white transition-colors text-xs font-bold ${currentSlide === TOTAL_SLIDES ? 'opacity-30 cursor-default' : 'opacity-100'}`}
                        disabled={currentSlide === TOTAL_SLIDES}
                    >
                        NEXT
                    </button>
                    <div className="w-px h-4 bg-white/10 mx-2"></div>
                    <button 
                        onClick={onExit}
                        className="text-red-500 hover:text-red-400 text-[10px] font-bold font-mono tracking-widest"
                    >
                        EXIT_DECK
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Keynote;
