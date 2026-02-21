import CyberpunkLayout from "@/components/CyberpunkLayout";
import ProfileHero from "@/components/ProfileHero";
import TerminalSection from "@/components/TerminalSection";

export default function Home() {
  return (
    <CyberpunkLayout>
      <div className="max-w-6xl mx-auto">
        <ProfileHero />

        {/* Additional Detail Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-neon-cyan italic uppercase tracking-tighter">
              // Mission_Briefing
            </h3>
            <p className="text-foreground/80 leading-relaxed font-medium">
              정보 업무를 담당하는 초등학교 교사이자, 끊임없이 새로운 기술을 탐구하는 개발자입니다.
              미래 교육의 핵심인 정보 문해력을 키우는 동시에, 코드로 실질적인 가치를 만들어내는 일을 즐깁니다.
              기술과 교육의 접점에서 가장 효율적이고 진보적인 해결책을 찾는 것이 저의 지상 목표입니다.
            </p>
            <div className="flex gap-4">
              <div className="h-0.5 flex-1 bg-gradient-to-r from-neon-cyan to-transparent"></div>
              <div className="h-0.5 w-12 bg-neon-pink"></div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-black text-neon-pink italic uppercase tracking-tighter">
              // Skill_Node_Data
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "IT Management", level: "95%" },
                { name: "Frontend Dev", level: "90%" },
                { name: "Backend Logic", level: "85%" },
                { name: "Education Tech", level: "99%" },
              ].map((skill) => (
                <div key={skill.name} className="bg-white/5 p-3 border-l-2 border-neon-cyan">
                  <div className="flex justify-between text-[10px] font-mono mb-1">
                    <span>{skill.name}</span>
                    <span className="text-neon-cyan">{skill.level}</span>
                  </div>
                  <div className="h-1 bg-white/10 overflow-hidden">
                    <div className="h-full bg-neon-cyan animate-[pulse_2s_infinite]" style={{ width: skill.level }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <TerminalSection />

        <div className="mt-20 flex flex-col items-center gap-6">
          <div className="text-[10px] font-mono text-neon-yellow tracking-[.5em] animate-pulse">
            INITIATING_CONNECTION_SEQUENCE
          </div>
          <button className="px-12 py-3 bg-transparent border-2 border-neon-cyan text-neon-cyan font-black uppercase italic tracking-widest hover:bg-neon-cyan hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.6)] group relative overflow-hidden">
            <span className="relative z-10">Connect Now</span>
            <div className="absolute top-0 -left-full w-full h-full bg-neon-cyan group-hover:left-0 transition-all duration-500 skew-x-12"></div>
          </button>
        </div>
      </div>
    </CyberpunkLayout>
  );
}

