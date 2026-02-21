"use client";

import React from 'react';

const TerminalSection: React.FC = () => {
    return (
        <div className="mt-12 space-y-8">
            {/* Interests Section */}
            <div className="bg-black/40 border border-neon-yellow/30 p-6 relative">
                <div className="absolute top-0 left-0 bg-neon-yellow text-black text-[10px] font-bold px-2 py-0.5 uppercase">
                    Data_Entry: Favorites
                </div>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
                    <div className="space-y-2">
                        <span className="text-neon-yellow">{">>"} FOOD:</span>
                        <div className="text-sm border-l-2 border-neon-yellow/50 pl-2">돼지국밥 (Pork Soup)</div>
                    </div>
                    <div className="space-y-2">
                        <span className="text-neon-yellow">{">>"} MUSIC:</span>
                        <div className="text-sm border-l-2 border-neon-yellow/50 pl-2">하드코어 음악 (Hardcore)</div>
                    </div>
                    <div className="space-y-2">
                        <span className="text-neon-yellow">{">>"} PASSION:</span>
                        <div className="text-sm border-l-2 border-neon-yellow/50 pl-2">프로그래밍 (Programming)</div>
                    </div>
                </div>
            </div>

            {/* Contact Section - styled as a terminal */}
            <div className="bg-dark-accent/80 border-t-2 border-neon-cyan p-6 font-mono text-sm leading-relaxed">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="ml-2 text-white/40 text-[10px]">superiorz1@terminal:~</span>
                </div>
                <div className="space-y-1">
                    <p><span className="text-neon-green">admin@jiwon-kim</span>:<span className="text-neon-cyan">~</span>$ contact --view</p>
                    <p className="text-white/80">[INF] RETRIEVING ENCRYPTED DATA...</p>
                    <p className="text-white/80">[OK] DECRYPTED SUCCESSFULLY.</p>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 bg-white/5 p-3 rounded">
                            <span className="text-neon-pink">TEL:</span>
                            <span className="text-neon-cyan hover:underline cursor-pointer">010-8552-7385</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 p-3 rounded">
                            <span className="text-neon-pink">MAIL:</span>
                            <span className="text-neon-cyan hover:underline cursor-pointer">superiorz1@yu.ac.kr</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TerminalSection;
