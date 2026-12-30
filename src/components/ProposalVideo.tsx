import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Maximize2, Minimize2, Film, Play } from 'lucide-react';
import { MEDIA } from '../data/content';
import { OrnateFrameCorners } from './illustrations/RoyalOrnaments';

interface ProposalVideoProps {
  onVideoPlayUnmuted: () => void;
  onVideoStop: () => void;
  onContinue: () => void;
}

interface FullscreenVideoEl extends HTMLVideoElement {
  webkitEnterFullscreen?: () => void;
}

export function ProposalVideo({
  onVideoPlayUnmuted,
  onVideoStop,
  onContinue,
}: ProposalVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<FullscreenVideoEl | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const handlePlay = () => {
    setHasStarted(true);
    const video = videoRef.current;
    if (video && !video.muted) {
      onVideoPlayUnmuted();
    }
  };

  const handleVolumeChange = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused && !video.muted) {
      onVideoPlayUnmuted();
    } else if (video.muted) {
      onVideoStop();
    }
  };

  const handleEnded = () => {
    onVideoStop();
    onContinue();
  };

  const handleContinueClick = () => {
    videoRef.current?.pause();
    onVideoStop();
    onContinue();
  };

  const toggleFullscreen = async () => {
    const video = videoRef.current;
    const container = containerRef.current;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } else if (container?.requestFullscreen) {
        await container.requestFullscreen();
        setIsFullscreen(true);
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch {
      // Fullscreen may be restricted by the browser; native video controls remain available.
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85 }}
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-4 py-16 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-3 flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.35em] text-gold-light/85"
      >
        <Film className="h-3.5 w-3.5 text-gold" />
        <span>A Special Film For You</span>
      </motion.div>

      <h2 className="font-display text-gold-gradient mb-6 text-center text-2xl font-semibold tracking-wide sm:text-4xl">
        From Rimon&rsquo;s Heart
      </h2>

      {/* Soft ambient golden aura around video container */}
      <div className="relative w-full max-w-4xl">
        <div
          className="pointer-events-none absolute -inset-4 rounded-[34px] opacity-60 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(91,16,37,0.38) 55%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        <div
          ref={containerRef}
          className="royal-glass relative overflow-hidden rounded-3xl border-2 border-gold/65 p-2 shadow-gold sm:p-3"
        >
          <OrnateFrameCorners />

          <div className="relative overflow-hidden rounded-2xl bg-black">
            {hasError ? (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 px-6 text-center text-champagne/85">
                <Film className="h-10 w-10 text-gold" />
                <p className="font-serif text-xl sm:text-2xl">
                  The proposal video could not be loaded.
                </p>
                <p className="max-w-md text-xs text-champagne/65 sm:text-sm">
                  Please verify that <code className="text-gold-light">public/assets/vedio.mp4</code> is present and included in your build.
                </p>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  src={MEDIA.video}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={handlePlay}
                  onPause={onVideoStop}
                  onVolumeChange={handleVolumeChange}
                  onEnded={handleEnded}
                  onError={() => setHasError(true)}
                  className="aspect-video max-h-[70vh] w-full bg-black object-contain"
                >
                  Your browser does not support HTML5 video playback.
                </video>

                {!hasStarted && (
                  <button
                    type="button"
                    onClick={() => videoRef.current?.play().catch(() => {})}
                    aria-label="Play proposal video"
                    className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-black/70 via-black/35 to-black/45 transition hover:bg-black/30"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-light bg-burgundy/80 shadow-gold-strong transition group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play className="ml-1 h-7 w-7 fill-gold-light text-gold-light sm:h-8 sm:w-8" />
                    </span>
                    <span className="font-display text-xs uppercase tracking-[0.28em] text-champagne">
                      Play With Sound
                    </span>
                  </button>
                )}
              </>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
            <span className="font-serif text-sm italic text-champagne/75 sm:text-base">
              When the video ends, your next chapter will begin automatically.
            </span>

            {!hasError && (
              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-midnight/70 px-3.5 py-1.5 text-xs tracking-wider text-champagne transition hover:border-gold-light hover:text-gold-light"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Exit Fullscreen</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Fullscreen</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-8"
      >
        <button
          type="button"
          onClick={handleContinueClick}
          className="royal-button inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] sm:text-sm"
        >
          <span>Continue</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>
    </motion.section>
  );
}
