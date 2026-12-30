import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import { GiftBox } from './illustrations/GiftBox';
import { OrnateFrameCorners, RoyalCrest } from './illustrations/RoyalOrnaments';

interface RoyalWelcomeProps {
  onFirstInteraction: () => void;
  onEnterWorld: () => void;
}

export function RoyalWelcome({ onFirstInteraction, onEnterWorld }: RoyalWelcomeProps) {
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [doorsOpening, setDoorsOpening] = useState(false);

  const handleOpenGift = () => {
    onFirstInteraction();
    if (!isGiftOpen) {
      setIsGiftOpen(true);
    }
  };

  const handleEnter = () => {
    onFirstInteraction();
    setDoorsOpening(true);
    window.setTimeout(() => {
      onEnterWorld();
    }, 900);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-12"
    >
      {/* Grand Royal Palace Doors backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 flex overflow-hidden" aria-hidden="true">
        {/* Left Door */}
        <motion.div
          animate={doorsOpening ? { x: '-102%' } : { x: '0%' }}
          transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
          className="relative h-full w-1/2 border-r border-gold/45"
          style={{
            background:
              'linear-gradient(125deg, #0b0613 0%, #1c0b1a 48%, #2e0d20 100%)',
            boxShadow: 'inset -30px 0 70px rgba(0, 0, 0, 0.7)',
          }}
        >
          {/* Decorative carved arch panels */}
          <div className="absolute inset-y-12 left-6 right-8 rounded-t-[140px] border border-gold/20 sm:left-12 sm:right-14" />
          <div className="absolute inset-y-20 left-10 right-12 rounded-t-[120px] border border-gold/10 sm:left-20 sm:right-20" />
          {/* Door brass ring handle */}
          <div className="absolute right-5 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full border-2 border-gold/45 opacity-45 sm:right-10 sm:h-20 sm:w-20" />
        </motion.div>

        {/* Right Door */}
        <motion.div
          animate={doorsOpening ? { x: '102%' } : { x: '0%' }}
          transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
          className="relative h-full w-1/2 border-l border-gold/45"
          style={{
            background:
              'linear-gradient(235deg, #0b0613 0%, #1c0b1a 48%, #2e0d20 100%)',
            boxShadow: 'inset 30px 0 70px rgba(0, 0, 0, 0.7)',
          }}
        >
          <div className="absolute inset-y-12 left-8 right-6 rounded-t-[140px] border border-gold/20 sm:left-14 sm:right-12" />
          <div className="absolute inset-y-20 left-12 right-10 rounded-t-[120px] border border-gold/10 sm:left-20 sm:right-20" />
          <div className="absolute left-5 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full border-2 border-gold/45 opacity-45 sm:left-10 sm:h-20 sm:w-20" />
        </motion.div>

        {/* Golden seam light when gift opens or doors part */}
        <motion.div
          animate={{
            opacity: doorsOpening ? 1 : isGiftOpen ? 0.55 : 0.2,
            scaleX: doorsOpening ? 8 : 1,
          }}
          transition={{ duration: 0.9 }}
          className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, #D4AF37 35%, #FFF2BF 50%, #D4AF37 65%, transparent 100%)',
            boxShadow: '0 0 40px 8px rgba(212, 175, 55, 0.45)',
          }}
        />
      </div>

      {/* Main content card */}
      <motion.div
        animate={doorsOpening ? { scale: 1.06, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.65 }}
        className="royal-glass relative z-20 mx-auto w-full max-w-2xl rounded-3xl px-6 py-10 text-center sm:px-12 sm:py-14"
      >
        <OrnateFrameCorners />

        <motion.div
          initial={{ y: -14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-3 flex flex-col items-center gap-2"
        >
          <RoyalCrest className="h-12 w-14 drop-shadow-[0_0_16px_rgba(212,175,55,0.55)]" />
          <span className="font-display text-[11px] uppercase tracking-[0.38em] text-gold-light/85">
            Rimon &bull; Sejuti
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-display text-gold-gradient text-2xl font-semibold leading-snug tracking-wide sm:text-4xl"
        >
          Something Beautiful Awaits You...
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mx-auto mt-3 max-w-lg font-serif text-lg italic text-champagne/90 sm:text-2xl"
        >
          Dear Sejuti, A Little Surprise Has Been Prepared Just For You.
        </motion.p>

        {/* Animated Royal Gift Box */}
        <div className="my-5 sm:my-7">
          <GiftBox isOpen={isGiftOpen} onClick={handleOpenGift} />
        </div>

        {/* Action & Reveal area */}
        <div className="min-h-[124px]">
          <AnimatePresence mode="wait">
            {!isGiftOpen ? (
              <motion.div
                key="closed-cta"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center gap-3"
              >
                <button
                  type="button"
                  onClick={handleOpenGift}
                  className="royal-button inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] sm:px-9 sm:py-4 sm:text-sm"
                >
                  <Sparkles className="h-4 w-4 text-gold-light" />
                  <span>OPEN YOUR SPECIAL GIFT ❤️</span>
                </button>
                <span className="text-[11px] tracking-widest text-champagne/55">
                  Tap the gift or button to begin with music
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="open-reveal"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.75, delay: 0.2 }}
                className="flex flex-col items-center gap-5"
              >
                <div className="gold-divider w-full">
                  <Heart className="h-4 w-4 fill-gold text-gold" />
                </div>
                <p className="font-serif text-2xl font-medium leading-snug text-gold-light sm:text-3xl">
                  Welcome to Your Own Little Love Story, Sejuti.
                </p>
                <button
                  type="button"
                  onClick={handleEnter}
                  className="royal-button-gold inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] sm:px-10 sm:py-4 sm:text-sm"
                >
                  <span>ENTER THE ROYAL WORLD</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.section>
  );
}
