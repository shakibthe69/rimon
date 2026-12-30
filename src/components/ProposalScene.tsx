import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { ProposalBallroomSvg } from './illustrations/ProposalBallroomSvg';
import { GoldHeartEmblem, RoyalCrest } from './illustrations/RoyalOrnaments';

interface ProposalSceneProps {
  onAccept: () => void;
  onNeedMoment: () => void;
}

export function ProposalScene({ onAccept, onNeedMoment }: ProposalSceneProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.95 }}
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-4 py-16 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-4 flex flex-col items-center gap-1"
      >
        <RoyalCrest className="h-11 w-14 drop-shadow-[0_0_16px_rgba(212,175,55,0.65)]" />
        <span className="flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.38em] text-gold-light/85">
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          <span>The Question Of A Lifetime</span>
          <Sparkles className="h-3.5 w-3.5 text-gold" />
        </span>
      </motion.div>

      {/* Candlelit ballroom proposal scene with kneeling Rimon & glowing ring */}
      <ProposalBallroomSvg />

      {/* Main Proposal Text */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.55 }}
        className="mt-8 max-w-3xl text-center"
      >
        <div className="gold-divider mb-4">
          <GoldHeartEmblem className="h-5 w-5" />
        </div>

        <h1 className="font-display text-gold-gradient text-3xl font-bold leading-tight tracking-[0.06em] sm:text-5xl md:text-6xl">
          SEJUTI, WILL YOU BE MINE?
        </h1>

        <p className="mx-auto mt-5 max-w-2xl font-serif text-xl italic leading-relaxed text-champagne/95 sm:text-2xl">
          Will you allow Rimon to be a part of your today, tomorrow, and all the beautiful days waiting ahead?
        </p>

        {/* Two respectful, honest interactive choices */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <motion.button
            type="button"
            onClick={onAccept}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="royal-button-gold inline-flex w-full items-center justify-center gap-2.5 rounded-full px-9 py-4 font-display text-xs font-bold uppercase tracking-[0.2em] sm:w-auto sm:text-sm"
          >
            <span>💍 YES, I ACCEPT!</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onNeedMoment}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="royal-button-ghost inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 font-display text-xs font-medium uppercase tracking-[0.2em] sm:w-auto sm:text-sm"
          >
            <Heart className="h-4 w-4 text-rose-400" />
            <span>I NEED A MOMENT</span>
          </motion.button>
        </div>

        <p className="mt-5 text-xs tracking-wide text-champagne/55">
          Take all the time your heart needs — your honesty always comes first.
        </p>
      </motion.div>
    </motion.section>
  );
}
