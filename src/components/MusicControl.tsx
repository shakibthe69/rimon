import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicControlProps {
  isPlaying: boolean;
  isMuted: boolean;
  onToggle: () => void;
}

export function MusicControl({ isPlaying, isMuted, onToggle }: MusicControlProps) {
  const active = isPlaying && !isMuted;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      aria-label={isMuted ? 'Unmute royal background music' : 'Mute royal background music'}
      title={isMuted ? 'Unmute music' : 'Mute music'}
      className="fixed right-4 top-4 z-50 flex items-center gap-2 rounded-full border border-gold/50 bg-midnight/75 px-3.5 py-2 text-xs font-medium tracking-wider text-champagne backdrop-blur-md transition hover:border-gold-light hover:shadow-gold sm:right-6 sm:top-6"
    >
      {isMuted ? (
        <VolumeX className="h-4 w-4 text-gold/80" />
      ) : (
        <Volume2 className="h-4 w-4 text-gold-light" />
      )}
      <span className="hidden sm:inline font-display uppercase text-[10px] tracking-[0.2em]">
        {isMuted ? 'Sound Off' : active ? 'Playing' : 'Music'}
      </span>
      <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[0, 1, 2].map((bar) => (
          <motion.span
            key={bar}
            className="w-[2px] rounded-full bg-gold-light"
            animate={
              active
                ? { height: ['4px', bar === 1 ? '12px' : '9px', '4px'] }
                : { height: '3px', opacity: 0.4 }
            }
            transition={
              active
                ? {
                    duration: 0.8 + bar * 0.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0.3 }
            }
          />
        ))}
      </span>
    </motion.button>
  );
}
