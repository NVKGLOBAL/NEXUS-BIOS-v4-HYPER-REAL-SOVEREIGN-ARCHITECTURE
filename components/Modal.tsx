import React from 'react';
import MarkdownRenderer from './MarkdownRenderer';

const Modal: React.FC<{title:string, content:string, onClose: ()=>void}> = ({ title, content, onClose }) => {
    const handleDownload = () => {
        const blob = new Blob([content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-gray-900 border border-purple-500 rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="p-6 border-b border-gray-700 flex justify-between items-center bg-gray-800/80">
                    <h3 className="text-2xl font-bold text-purple-300">{title}</h3>
                    <div className="flex items-center gap-4">
                        <button onClick={handleDownload} className="text-gray-400 hover:text-purple-400 flex items-center gap-2 text-sm font-bold transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 12.75l3 3m0 0l3-3m-3 3V3" />
                            </svg>
                            DOWNLOAD
                        </button>
                        <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">&times;</button>
                    </div>
                </header>
                <main className="p-8 overflow-y-auto bg-gray-900/95">
                    <MarkdownRenderer content={content} />
                </main>
            </div>
        </div>
    );
};

export default Modal;