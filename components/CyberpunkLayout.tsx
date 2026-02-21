"use client";

import React from 'react';

const CyberpunkLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="min-h-screen relative flex flex-col text-foreground overflow-hidden">
            {/* Decorative Corner Elements */}
            <div className="fixed top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-neon-cyan z-50 pointer-events-none opacity-50"></div>
            <div className="fixed bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-neon-pink z-50 pointer-events-none opacity-50"></div>

            {/* Moving Light Beam */}
            <div className="fixed top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent animate-[pan-horizontal_5s_linear_infinite] opacity-30 z-40 pointer-events-none"></div>

            <header className="px-8 py-4 border-b border-white/10 flex justify-between items-center relative z-20">
                <div className="text-xl font-black tracking-tighter neon-text-cyan uppercase">
                    SYSTEM_01 // JI-WON
                </div>
                <div className="text-xs font-mono text-neon-pink animate-pulse">
                    STATUS: ONLINE
                </div>
            </header>

            <main className="flex-grow relative z-10 px-4 py-8 md:px-12 md:py-16">
                {children}
            </main>

            <footer className="px-8 py-4 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono opacity-60 relative z-20">
                <div>© 2026 KIM JIWON. ALL RIGHTS RESERVED.</div>
                <div>STRICTLY CONFIDENTIAL // ACCESS CODE: 8552-7385</div>
            </footer>

            <style jsx global>{`
        @keyframes pan-horizontal {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
      `}</style>
        </div>
    );
};

export default CyberpunkLayout;
