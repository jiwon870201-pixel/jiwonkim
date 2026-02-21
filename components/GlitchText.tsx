"use client";

import React from 'react';

interface GlitchTextProps {
    text: string;
    className?: string;
    tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className = "", tag = 'span' }) => {
    const Tag = tag;

    return (
        <div className={`relative inline-block ${className}`}>
            <Tag className="relative z-10 glitch-effect">
                {text}
            </Tag>
            <Tag className="absolute top-0 left-0 -z-10 text-neon-pink opacity-70 animate-pulse" aria-hidden="true" style={{ clipPath: 'inset(45% 0 30% 0)' }}>
                {text}
            </Tag>
            <Tag className="absolute top-0 left-0 -z-10 text-neon-cyan opacity-70 animate-pulse" aria-hidden="true" style={{ clipPath: 'inset(10% 0 60% 0)' }}>
                {text}
            </Tag>
        </div>
    );
};

export default GlitchText;
