
import React, { useState, useEffect, useRef } from 'react';
import { sovereignCore } from '../SovereignCore';

export interface TutorialStep {
    targetId: string | null; // null for center screen
    title: string;
    content: string;
    position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
    requiredView?: string;
}

interface TutorialOverlayProps {
    steps: TutorialStep[];
    onComplete: () => void;
    onClose: () => void;
    onRequestViewChange: (viewId: string) => void;
}

const TutorialOverlay: React.FC<TutorialOverlayProps> = ({ steps, onComplete, onClose, onRequestViewChange }) => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [coords, setCoords] = useState<{ top: number, left: number, width: number, height: number } | null>(null);
    const step = steps[currentStepIndex];

    useEffect(() => {
        // Play sound on step change
        sovereignCore.audioController.triggerEvent('UI_MODAL');

        // Handle View Switching
        if (step.requiredView) {
            onRequestViewChange(step.requiredView);
        }

        // Calculate Position
        const updatePosition = () => {
            if (step.targetId) {
                const element = document.getElementById(step.targetId);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    setCoords({
                        top: rect.top,
                        left: rect.left,
                        width: rect.width,
                        height: rect.height
                    });
                    return;
                }
            }
            setCoords(null); // Center if no target or target not found
        };

        // Delay slightly to allow DOM/View updates
        const timer = setTimeout(updatePosition, 300);
        window.addEventListener('resize', updatePosition);
        
        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', updatePosition);
        };
    }, [currentStepIndex, step, onRequestViewChange]);

    const handleNext = () => {
        sovereignCore.audioController.triggerEvent('UI_CLICK');
        if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        } else {
            onComplete();
        }
    };

    const handleBack = () => {
        sovereignCore.audioController.triggerEvent('UI_CLICK');
        if (currentStepIndex > 0) {
            setCurrentStepIndex(prev => prev - 1);
        }
    };

    // Determine popover position style
    let style: React.CSSProperties = {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 9999,
        maxWidth: '400px',
        width: '90%'
    };

    let arrowStyle: React.CSSProperties = { display: 'none' };

    if (coords && step.targetId) {
        const offset = 20;
        const popoverWidth = 320; // Approximate width
        const popoverHeight = 200; // Approximate height

        if (step.position === 'bottom') {
            style = {
                position: 'fixed',
                top: coords.top + coords.height + offset,
                left: coords.left + (coords.width / 2) - (popoverWidth / 2),
                zIndex: 9999,
                width: `${popoverWidth}px`
            };
        } else if (step.position === 'top') {
            style = {
                position: 'fixed',
                top: coords.top - popoverHeight - offset, // Estimation, creates margin
                left: coords.left + (coords.width / 2) - (popoverWidth / 2),
                zIndex: 9999,
                width: `${popoverWidth}px`
            };
        } else if (step.position === 'right') {
            style = {
                position: 'fixed',
                top: coords.top + (coords.height / 2) - (popoverHeight / 2),
                left: coords.left + coords.width + offset,
                zIndex: 9999,
                width: `${popoverWidth}px`
            };
        } else if (step.position === 'left') {
            style = {
                position: 'fixed',
                top: coords.top + (coords.height / 2) - (popoverHeight / 2),
                left: coords.left - popoverWidth - offset,
                zIndex: 9999,
                width: `${popoverWidth}px`
            };
        }
        
        // Keep onscreen logic could go here (clamping)
    }

    // Highlighter Box
    const highlighter = coords && step.targetId ? (
        <div 
            className="fixed border-2 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.6)] rounded-md pointer-events-none transition-all duration-300 z-[9998]"
            style={{
                top: coords.top - 4,
                left: coords.left - 4,
                width: coords.width + 8,
                height: coords.height + 8
            }}
        />
    ) : null;

    return (
        <>
            {/* Modal Backdrop */}
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9990]" onClick={onClose} />
            
            {highlighter}

            <div 
                className="bg-gray-900 border-2 border-yellow-500 text-white p-6 rounded-xl shadow-2xl animate-fade-in flex flex-col gap-4 relative overflow-hidden"
                style={style}
            >
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600"></div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="flex justify-between items-start z-10">
                    <div>
                        <h3 className="text-yellow-400 font-orbitron font-bold text-sm tracking-widest uppercase mb-1">
                            PROTOCOL: GUIDANCE
                        </h3>
                        <h2 className="text-xl font-bold text-white font-sans">
                            {step.title}
                        </h2>
                    </div>
                    <div className="text-xs font-mono text-gray-500 bg-black/40 px-2 py-1 rounded border border-white/10">
                        {currentStepIndex + 1} / {steps.length}
                    </div>
                </div>

                <div className="text-sm text-gray-300 font-mono leading-relaxed z-10">
                    {step.content}
                </div>

                <div className="flex justify-between items-center mt-2 pt-4 border-t border-white/10 z-10">
                    <button 
                        onClick={onClose} 
                        className="text-xs text-gray-500 hover:text-white font-mono underline decoration-dotted"
                    >
                        TERMINATE
                    </button>
                    <div className="flex gap-2">
                        <button 
                            onClick={handleBack}
                            disabled={currentStepIndex === 0}
                            className={`px-4 py-2 rounded text-xs font-bold font-orbitron border transition-all ${
                                currentStepIndex === 0 
                                ? 'border-transparent text-gray-600 cursor-not-allowed' 
                                : 'border-gray-600 text-gray-300 hover:border-white hover:text-white'
                            }`}
                        >
                            PREV
                        </button>
                        <button 
                            onClick={handleNext}
                            className="px-6 py-2 bg-yellow-500 hover:bg-yellow-400 text-black rounded text-xs font-bold font-orbitron transition-all shadow-[0_0_15px_rgba(234,179,8,0.4)]"
                        >
                            {currentStepIndex === steps.length - 1 ? 'INITIALIZE' : 'NEXT'}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TutorialOverlay;
