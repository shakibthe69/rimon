import { motion } from 'framer-motion';
import { RotateCcw, Heart } from 'lucide-react';
import { OrnateFrameCorners, RoyalCrest } from './illustrations/RoyalOrnaments';

interface FinalScreenProps {
  onReplay: () => void;
}

export function FinalScreen({ onReplay }: FinalScreenProps) {
  return (
    <section className="relative z-20 flex min-h-[75vh] w-full items-center justify-center px-4 pb-24 pt-8 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1 }}
        className="royal-glass relative mx-auto w-full max-w-3xl rounded-3xl px-6 py-14 text-center sm:px-14 sm:py-20"
      >
        <OrnateFrameCorners />

        <RoyalCrest className="mx-auto mb-5 h-12 w-16 drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]" />

        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6 flex justify-center"
        >
          <Heart className="h-9 w-9 fill-rose-400/90 text-gold-light drop-shadow-[0_0_16px_rgba(232,75,110,0.75)]" />
        </motion.div>

        <p className="mx-auto max-w-2xl font-serif text-2xl italic leading-relaxed text-champagne sm:text-4xl">
          &ldquo;Every love story is special. But this one will always be ours.&rdquo;
        </p>

        <div className="gold-divider my-8">
          <span className="h-2 w-2 rotate-45 bg-gold-light" />
        </div>

        <p className="font-display text-gold-gradient text-2xl font-semibold tracking-[0.14em] sm:text-3xl">
          With Love, Rimon ❤️
        </p>

        <div className="mt-12">
          <button
            type="button"
            onClick={onReplay}
            className="royal-button-ghost inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-display text-[11px] uppercase tracking-[0.24em]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Relive From The Beginning</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
