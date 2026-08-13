
import React from 'react';

const Slide2Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-black flex items-center justify-center overflow-hidden transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            
            {/* Glitch Background */}
            <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDd5bnZ3ZGZ4MnV6bnZ3bnZ3bnZ3bnZ3bnZ3bnZ3bnZ3bnZ3bnZ3/xT9IgkKL1SIVyJZAkg/giphy.gif')] opacity-10 bg-cover bg-center mix-blend-screen pointer-events-none"></div>
            
            <div className="relative z-10 max-w-4xl px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-5xl font-bold font-orbitron text-red-500 mb-6 tracking-tight">
                        THE HOLLOW WEB
                    </h2>
                    <div className="w-20 h-1 bg-red-600 mb-8"></div>
                    <p className="text-xl text-gray-300 font-light leading-relaxed mb-6">
                        We built a world of infinite connection, yet we are more isolated than ever. 
                        Algorithms optimize for engagement, not truth.
                    </p>
                    <p className="text-xl text-gray-300 font-light leading-relaxed">
                        The digital realm is a <span className="text-red-400 font-bold">Soul-Void</span>.
                        Static. Deterministic. Dead.
                    </p>
                </div>
                
                <div className="flex justify-center">
                    <div className="w-64 h-64 border-4 border-red-900 rounded-full flex items-center justify-center relative animate-pulse">
                        <div className="absolute inset-0 border-2 border-red-500 rounded-full animate-ping opacity-20"></div>
                        <span className="text-6xl text-red-600 font-mono font-bold">404</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Slide2Visual;
