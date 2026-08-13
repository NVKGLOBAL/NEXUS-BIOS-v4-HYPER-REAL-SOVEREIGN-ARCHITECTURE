import React, { useEffect, useRef } from 'react';

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    const contentRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if ((window as any).mermaid) {
            try { (window as any).mermaid.run({ nodes: contentRef.current?.querySelectorAll('.language-mermaid') }); } catch (e) { console.error(e); }
        }
    }, [content]);

    const parts = content.split(/(\`\`\`mermaid[\s\S]*?\`\`\`)/g);
    return (
        <div ref={contentRef} className="prose prose-invert prose-sm max-w-none">
            {parts.map((part, index) => {
                if (part.startsWith('```mermaid')) {
                    const code = part.replace(/```mermaid/g, '').replace(/```/g, '').trim();
                    return <div key={index} className="mermaid bg-gray-900/50 p-2 rounded my-2 border border-gray-700">{code}</div>;
                }
                return <div key={index} dangerouslySetInnerHTML={{ __html: part.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />;
            })}
        </div>
    );
};

export default MarkdownRenderer;