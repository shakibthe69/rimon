import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { STORY_LINES } from '../data/content';
import { RoyalGardenSvg } from './illustrations/RoyalGardenSvg';

interface LoveStorySceneProps {
  onComplete: () => void;
}

export function LoveStoryScene({ onComplete }: LoveStorySceneProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= STORY_LINES.length - 1) return;
    const timer = window.setTimeout(() => {
      setStep((prev) => Math.min(prev + 1, STORY_LINES.length - 1));
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [step]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-4 py-16 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-5 flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.35em] text-gold-light/80"
      >
        <Sparkles className="h-3.5 w-3.5 text-gold" />
        <span>The Royal Garden</span>
        <Sparkles className="h-3.5 w-3.5 text-gold" />
      </motion.div>

      {/* Cinematic moonlit palace garden */}
      <RoyalGardenSvg step={step} />

      {/* Narrative caption */}
      <div className="mt-8 flex min-h-[110px] max-w-3xl flex-col items-center justify-center px-2 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -14, filter: 'blur(3px)' }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            className="font-serif text-2xl italic leading-relaxed text-champagne sm:text-4xl"
          >
            &ldquo;{STORY_LINES[step]}&rdquo;
          </motion.p>
        </AnimatePresence>

        {/* Story chapter dots */}
        <div className="mt-6 flex items-center gap-3" role="tablist" aria-label="Story moments">
          {STORY_LINES.map((line, idx) => (
            <button
              key={line}
              type="button"
              role="tab"
              aria-selected={step === idx}
              aria-label={`Story scene ${idx + 1}`}
              onClick={() => setStep(idx)}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                step === idx
                  ? 'w-9 bg-gold-light shadow-[0_0_14px_rgba(243,220,134,0.85)]'
                  : idx < step
                    ? 'w-2.5 bg-gold/70 hover:bg-gold-light'
                    : 'w-2.5 bg-champagne/25 hover:bg-champagne/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Continue action */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="mt-6"
      >
        <button
          type="button"
          onClick={onComplete}
          className={`${
            step === STORY_LINES.length - 1 ? 'royal-button-gold' : 'royal-button-ghost'
          } inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] transition-all duration-500 sm:text-sm`}
        >
          <span>{step === STORY_LINES.length - 1 ? 'Continue to the Video' : 'Skip Ahead'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>
    </motion.section>
  );
}
