"use client";

import React from 'react';
import Image from 'next/image';
import GlitchText from './GlitchText';

const ProfileHero: React.FC = () => {
    return (
        <section className="flex flex-col md:flex-row items-center gap-12 py-12">
            {/* Profile Picture with Futuristic Frame */}
            <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-yellow rounded-lg blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden neon-border bg-black">
                    <Image
                        src="/profile.webp"
                        alt="KIM JIWON"
                        fill
                        className="object-cover grayscale hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-110"
                        priority
                    />
                    {/* Scanning Line Overlay */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-neon-cyan/50 animate-[scan_3s_linear_infinite] shadow-[0_0_10px_#00ffff]"></div>
                </div>
                {/* Corner Decals */}
                <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-neon-cyan z-20"></div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-neon-pink z-20"></div>
            </div>

            {/* Profile Details */}
            <div className="flex-1 space-y-6 text-center md:text-left">
                <div>
                    <h2 className="text-xs font-mono text-neon-cyan uppercase tracking-[0.3em] mb-2 px-1 border-l-2 border-neon-cyan">
                        Subject Identity
                    </h2>
                    <GlitchText text="KIM JIWON" tag="h1" className="text-5xl md:text-7xl font-black italic tracking-tighter" />
                    <p className="text-neon-pink font-mono text-lg mt-2 font-bold uppercase tracking-widest">
                        Elementary Teacher // Developer
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
                    <div className="p-4 bg-white/5 border border-white/10 hover:border-neon-cyan/50 transition-colors">
                        <span className="block text-[10px] text-white/50 uppercase font-mono">Current Occupation</span>
                        <span className="text-sm font-semibold text-neon-cyan">초등학교 교사 (정보 업무 담당)</span>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/10 hover:border-neon-pink/50 transition-colors">
                        <span className="block text-[10px] text-white/50 uppercase font-mono">Age / Status</span>
                        <span className="text-sm font-semibold text-neon-pink">만 39세 / ACTIVE</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                    <span className="px-3 py-1 bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30 text-[10px] font-mono leading-none">
                        #NEXTJS
                    </span>
                    <span className="px-3 py-1 bg-neon-pink/10 text-neon-pink border border-neon-pink/30 text-[10px] font-mono leading-none">
                        #TAILWINDCSS
                    </span>
                    <span className="px-3 py-1 bg-neon-yellow/10 text-neon-yellow border border-neon-yellow/30 text-[10px] font-mono leading-none">
                        #FULLSTACK
                    </span>
                </div>
            </div>

            <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-320px); }
          100% { transform: translateY(320px); }
        }
      `}</style>
        </section>
    );
};

export default ProfileHero;
