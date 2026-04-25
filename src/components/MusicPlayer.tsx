import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Disc } from 'lucide-react';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  duration: string;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  { id: 1, title: "CYBER_PULSE_01", artist: "NEURAL_SYNTH", duration: "03:45", color: "text-neon-cyan" },
  { id: 2, title: "VOID_WALKER", artist: "GLITCH_GHOST", duration: "04:12", color: "text-neon-magenta" },
  { id: 3, title: "NEON_STORM", artist: "DATA_DRIVE", duration: "02:58", color: "text-neon-yellow" },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const track = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => (p + 0.5) % 100);
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => setCurrentTrackIndex((currentTrackIndex + 1) % DUMMY_TRACKS.length);
  const handlePrev = () => setCurrentTrackIndex((currentTrackIndex - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);

  return (
    <div className="w-full h-full flex items-center justify-between gap-12">
      {/* Track Info (Left) */}
      <div className="flex items-center gap-4 w-64">
        <div className="w-10 h-10 bg-neon-magenta/20 border border-neon-magenta/50 flex items-center justify-center shrink-0">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Disc className="w-5 h-5 text-neon-magenta" />
          </motion.div>
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] font-bold text-neon-cyan truncate uppercase tracking-widest">{track.title}</span>
          <span className="text-[9px] text-neon-cyan/40 uppercase truncate">UPCOMING: {DUMMY_TRACKS[(currentTrackIndex + 1) % DUMMY_TRACKS.length].title}</span>
        </div>
      </div>

      {/* Main Controls (Center) */}
      <div className="flex-1 flex flex-col items-center max-w-xl">
        <div className="flex items-center gap-12 mb-3">
          <button 
            onClick={handlePrev}
            className="text-neon-cyan/40 hover:text-neon-cyan transition-colors text-[10px] font-bold tracking-widest"
          >
            PREV
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 rounded-full border border-neon-cyan/40 flex items-center justify-center text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all group shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-1" />
            )}
          </button>
          
          <button 
            onClick={handleNext}
            className="text-neon-cyan/40 hover:text-neon-cyan transition-colors text-[10px] font-bold tracking-widest"
          >
            NEXT
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-1 bg-neon-cyan/10 relative">
          <motion.div 
            className="absolute left-0 top-0 h-full bg-neon-cyan shadow-[0_0_10px_var(--color-neon-cyan)]"
            style={{ width: `${progress}%` }}
          />
          <motion.div 
            className="absolute -top-1 w-3 h-3 rounded-full bg-white shadow-[0_0_10px_white]"
            style={{ left: `calc(${progress}% - 6px)` }}
          />
        </div>
      </div>

      {/* Volume/Status (Right) */}
      <div className="w-64 flex justify-end gap-6 items-center text-[9px] text-neon-cyan/40 font-bold">
        <div className="flex items-center gap-3">
          <span>VOL: 74%</span>
          <div className="w-20 h-1 bg-neon-cyan/10">
            <div className="h-full w-[74%] bg-neon-cyan/50" />
          </div>
        </div>
        <span className="border border-neon-cyan/20 px-2 py-1 tracking-[0.2em]">STEREO</span>
      </div>
    </div>
  );
}
