import { motion } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
import { OrnateFrameCorners } from './illustrations/RoyalOrnaments';

interface NeedMomentSceneProps {
  onBackToProposal: () => void;
}

export function NeedMomentScene({ onBackToProposal }: NeedMomentSceneProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-20 flex min-h-screen w-full items-center justify-center px-4 py-16 sm:px-8"
    >
      <motion.div
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="royal-glass relative mx-auto w-full max-w-2xl rounded-3xl px-7 py-12 text-center sm:px-14 sm:py-16"
      >
        <OrnateFrameCorners />

        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/45 bg-burgundy/45 shadow-gold">
          <Heart className="h-7 w-7 fill-rose-300/60 text-rose-300" />
        </div>

        <h2 className="font-serif text-3xl font-medium leading-snug text-gold-light sm:text-4xl">
          That&rsquo;s absolutely okay, Sejuti. ❤️
        </h2>

        <div className="gold-divider my-6">
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
        </div>

        <div className="space-y-4 font-serif text-xl leading-relaxed text-champagne/90 sm:text-2xl">
          <p>Some answers deserve time, and your feelings deserve respect.</p>
          <p className="italic text-champagne/80">
            Whatever your answer is, your happiness matters.
          </p>
        </div>

        <div className="mt-10">
          <button
            type="button"
            onClick={onBackToProposal}
            className="royal-button-ghost inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 font-display text-xs font-medium uppercase tracking-[0.22em] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>BACK TO THE PROPOSAL</span>
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
}
