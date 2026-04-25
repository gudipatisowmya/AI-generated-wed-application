import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame.tsx';
import MusicPlayer from './components/MusicPlayer.tsx';
import { motion } from 'motion/react';
import { Terminal, Cpu, Radio, ShieldAlert } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <main className="flex flex-col h-screen w-full bg-glitch-bg overflow-hidden border-4 border-black selection:bg-neon-cyan selection:text-black">
      {/* Top Status Bar */}
      <header className="h-12 border-b border-neon-cyan/20 bg-black/80 flex items-center justify-between px-6 shrink-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-2.5 h-2.5 rounded-full bg-neon-cyan shadow-[0_0_8px_var(--color-neon-cyan)] animate-pulse"></div>
          <h1 className="text-[10px] font-press-start tracking-[0.2em] text-neon-cyan/80">
            SIGNAL_FEED // PROTOCOL_01
          </h1>
        </div>
        <div className="flex gap-8 text-[10px] text-neon-cyan/40 font-bold tracking-tighter uppercase">
          <span className="hidden sm:inline">Latency: 14ms</span>
          <span className="hidden sm:inline">Sync: Ready</span>
          <span className="text-neon-cyan/90 border border-neon-cyan/30 px-2 py-0.5">Encrypted_Line</span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Playlist & Controls */}
        <aside className="w-72 border-r border-neon-cyan/10 bg-black/40 flex flex-col p-4 shrink-0 hidden lg:flex">
          <div className="mb-6">
            <h2 className="text-[10px] text-neon-magenta uppercase mb-4 tracking-[0.3em] font-black italic border-b border-neon-magenta/20 pb-2">
              Archive_Feed
            </h2>
            <div className="space-y-2">
              {['CYBER_PULSE', 'VOID_WALKER', 'NEON_STORM'].map((track, i) => (
                <div key={track} className={`p-3 border ${i === 0 ? 'bg-neon-cyan/5 border-neon-cyan/40' : 'border-neutral-900'} flex flex-col gap-1 cursor-pointer hover:border-neon-cyan/30 transition-all`}>
                  <span className={`text-[10px] font-bold ${i === 0 ? 'text-neon-cyan' : 'text-neutral-500'}`}>0{i+1}. {track}</span>
                  <span className="text-[9px] text-neutral-600 uppercase tracking-widest">AI_GENERATED // {i === 1 ? 'GLITCH' : 'SYNTH'}</span>
                  {i === 0 && <div className="mt-2 h-0.5 bg-neon-cyan w-[65%] shadow-[0_0_5px_var(--color-neon-cyan)]" />}
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-auto pt-4 border-t border-neon-cyan/10">
            <div className="p-4 border-2 border-dashed border-neon-magenta/20 space-y-3">
              <div className="text-[9px] text-neon-magenta/60 uppercase tracking-[0.2em]">Protocol_Rules</div>
              <ul className="text-[10px] text-neutral-500 space-y-1 lowercase">
                <li>* follow_light_path</li>
                <li>* avoid_collision</li>
                <li>* ingest_data</li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Main Game Arena */}
        <main className="flex-1 bg-black relative flex flex-col items-center justify-center p-4">
          <div className="absolute inset-0 grid-bg opacity-10" />
          
          <div className="relative group p-2 bg-black border border-neon-cyan/30 shadow-[0_0_50px_rgba(6,182,212,0.05)]">
            {/* Visual Brackets */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-neon-cyan" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-neon-cyan" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-neon-cyan" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-neon-cyan" />
            
            <SnakeGame onScoreChange={setScore} />
            
            <div className="absolute top-4 left-4 text-[9px] text-neon-cyan/30 tracking-widest font-bold">MODE: SURVIVAL</div>
            <div className="absolute bottom-4 right-4 text-[9px] text-neon-magenta/30 tracking-widest font-bold uppercase">Signal_Gate: active</div>
          </div>
        </main>

        {/* Right Sidebar: Metrics */}
        <aside className="w-72 border-l border-neon-cyan/10 bg-black/40 flex flex-col p-6 shrink-0 hidden xl:flex">
          <div className="mb-10">
             <h2 className="text-[10px] text-neon-cyan/40 uppercase mb-2 tracking-widest">Active_Session</h2>
             <div className="text-4xl font-black text-neon-cyan tracking-tighter font-press-start">
               {score.toString().padStart(6, '0')}
             </div>
             <div className="text-[9px] text-neutral-600 mt-2 uppercase tracking-[0.1em]">Total_Bits_Recovered</div>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-[9px] text-neon-magenta/70 uppercase mb-3 tracking-widest border-l-2 border-neon-magenta/40 pl-2">Vitals</h3>
              <div className="space-y-3">
                {[
                  { label: "Length", value: "18 Units" },
                  { label: "Velocity", value: "2.4 ms" },
                  { label: "Feed", value: "Stable" }
                ].map(item => (
                  <div key={item.label} className="flex justify-between items-center text-[10px] border-b border-white/5 pb-1.5">
                    <span className="text-neutral-500 uppercase">{item.label}</span>
                    <span className="text-neon-cyan/80">{item.value}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-[9px] text-neon-cyan/50 uppercase mb-2 tracking-widest">Historical_Best</h3>
              <div className="text-xl font-bold text-neutral-600 font-press-start">002150</div>
              <div className="text-[8px] text-neutral-700 uppercase mt-1">Last Sync: 2024.05.12</div>
            </section>
          </div>

          <div className="mt-auto bg-neon-cyan/5 border border-neon-cyan/10 p-4 flex flex-col items-center">
            <div className="text-[9px] text-neon-cyan/40 mb-3 tracking-[0.3em]">GATE_GEOMETRY</div>
            <div className="grid grid-cols-4 gap-1">
              {[...Array(12)].map((_, i) => (
                <div key={i} className={`w-3 h-3 ${Math.random() > 0.5 ? 'bg-neon-cyan/20' : 'bg-transparent border border-neon-cyan/10'}`} />
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Heavy Footer Music Bar */}
      <footer className="h-24 border-t border-neon-cyan/20 bg-black flex items-center px-8 gap-12 shrink-0 z-50">
        <div className="flex items-center gap-6 flex-1 max-w-7xl mx-auto">
          <MusicPlayer />
        </div>
      </footer>
    </main>
  );
}

