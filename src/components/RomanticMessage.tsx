import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Feather } from 'lucide-react';
import { ROMANTIC_PARAGRAPHS } from '../data/content';
import { GoldHeartEmblem, OrnateFrameCorners } from './illustrations/RoyalOrnaments';

interface RomanticMessageProps {
  onContinue: () => void;
}

export function RomanticMessage({ onContinue }: RomanticMessageProps) {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const currentParagraph = ROMANTIC_PARAGRAPHS[visibleIndex];
  const isAllDone = showAll || visibleIndex >= ROMANTIC_PARAGRAPHS.length;

  useEffect(() => {
    if (showAll) return;
    if (visibleIndex >= ROMANTIC_PARAGRAPHS.length) return;

    const text = ROMANTIC_PARAGRAPHS[visibleIndex];
    if (typedChars < text.length) {
      const delay = text.length < 24 ? 48 : 22;
      const t = window.setTimeout(() => {
        setTypedChars((prev) => prev + (text.length > 80 ? 2 : 1));
      }, delay);
      return () => window.clearTimeout(t);
    }

    const pause = window.setTimeout(() => {
      if (visibleIndex < ROMANTIC_PARAGRAPHS.length - 1) {
        setVisibleIndex((prev) => prev + 1);
        setTypedChars(0);
      } else {
        setShowAll(true);
      }
    }, 850);

    return () => window.clearTimeout(pause);
  }, [visibleIndex, typedChars, showAll]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85 }}
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-4 py-16 sm:px-8"
    >
      <div className="royal-glass relative mx-auto w-full max-w-3xl rounded-3xl px-6 py-10 sm:px-14 sm:py-14">
        <OrnateFrameCorners />

        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <Feather className="h-6 w-6 text-gold-light" />
          <span className="font-display text-[11px] uppercase tracking-[0.35em] text-gold-light/85">
            A Letter From The Heart
          </span>
          <div className="gold-divider mt-1 w-full">
            <GoldHeartEmblem className="h-4 w-4" />
          </div>
        </div>

        <div className="space-y-5 font-serif text-xl leading-relaxed text-champagne/95 sm:space-y-6 sm:text-[1.42rem]">
          {ROMANTIC_PARAGRAPHS.map((paragraph, idx) => {
            if (!showAll && idx > visibleIndex) return null;

            const isTypingCurrent = !showAll && idx === visibleIndex;
            const displayText = isTypingCurrent
              ? paragraph.slice(0, Math.min(typedChars, paragraph.length))
              : paragraph;

            const isGreeting = idx === 0;
            const isClosing = idx === ROMANTIC_PARAGRAPHS.length - 1;

            return (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className={
                  isGreeting
                    ? 'font-display text-2xl font-medium tracking-wide text-gold-light sm:text-3xl'
                    : isClosing
                      ? 'border-l-2 border-gold/65 pl-4 italic text-gold-light/95'
                      : 'text-champagne/90'
                }
              >
                {displayText}
                {isTypingCurrent && currentParagraph && typedChars < currentParagraph.length && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    className="ml-0.5 inline-block h-5 w-[2px] bg-gold-light align-middle"
                    aria-hidden="true"
                  />
                )}
              </motion.p>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {!isAllDone && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="royal-button-ghost rounded-full px-6 py-3 font-display text-[11px] uppercase tracking-[0.22em]"
            >
              Read Full Letter
            </button>
          )}
          <button
            type="button"
            onClick={onContinue}
            className={`${
              isAllDone ? 'royal-button-gold' : 'royal-button'
            } inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] sm:text-sm`}
          >
            <span>Step Into The Moment</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
