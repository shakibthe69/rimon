import { motion } from 'framer-motion';
import { Compass, Crown, Heart, Infinity as InfinityIcon, Sparkles } from 'lucide-react';
import { FUTURE_DREAMS, type FutureDream } from '../data/content';
import { GoldHeartEmblem } from './illustrations/RoyalOrnaments';

const ICON_MAP: Record<FutureDream['icon'], typeof Sparkles> = {
  sparkles: Sparkles,
  compass: Compass,
  heart: Heart,
  crown: Crown,
  infinity: InfinityIcon,
};

export function FutureTimeline() {
  return (
    <section
      id="our-future"
      className="relative z-20 mx-auto w-full max-w-5xl px-4 py-20 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="mb-14 text-center sm:mb-20"
      >
        <span className="font-display text-[11px] uppercase tracking-[0.38em] text-gold-light/85">
          Dreams Waiting Ahead
        </span>
        <h2 className="font-display text-gold-gradient mt-3 text-3xl font-semibold tracking-wide sm:text-5xl">
          Our Beautiful Future
        </h2>
        <div className="gold-divider mt-4">
          <GoldHeartEmblem className="h-4 w-4" />
        </div>
      </motion.div>

      <div className="relative">
        {/* Vertical golden spine */}
        <div
          className="absolute bottom-2 left-6 top-2 w-[2px] -translate-x-1/2 md:left-1/2"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, #D4AF37 15%, #F6E297 50%, #D4AF37 85%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div className="space-y-10 sm:space-y-14">
          {FUTURE_DREAMS.map((dream, idx) => {
            const Icon = ICON_MAP[dream.icon];
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={dream.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: idx * 0.08 }}
                className={`relative flex items-start md:items-center ${
                  isLeft ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Node medallion */}
                <div className="absolute left-6 top-4 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-gold-light bg-burgundy shadow-gold md:left-1/2 md:top-1/2 md:h-12 md:w-12 md:-translate-y-1/2">
                  <Icon className="h-4 w-4 text-gold-light md:h-5 md:w-5" />
                </div>

                {/* Milestone card */}
                <div
                  className={`royal-glass ml-14 w-full rounded-2xl p-6 transition hover:border-gold-light/70 hover:shadow-gold sm:p-7 md:ml-0 md:w-[44%] ${
                    isLeft ? 'md:text-right' : 'md:text-left'
                  }`}
                >
                  <span className="font-display text-xs uppercase tracking-[0.28em] text-gold-light/75">
                    Chapter 0{dream.id}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-champagne sm:text-[1.7rem]">
                    {dream.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-champagne/75 sm:text-[0.95rem]">
                    {dream.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
