import { useCallback, useEffect, useRef, useState } from 'react';
import { MEDIA } from '../data/content';

export interface AudioController {
  isPlaying: boolean;
  isMuted: boolean;
  hasInteracted: boolean;
  isDuckedByVideo: boolean;
  startMusic: () => void;
  toggleMute: () => void;
  pauseForVideo: () => void;
  resumeAfterVideo: () => void;
}

export function useAudioPlayer(): AudioController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wasPlayingBeforeVideoRef = useRef(false);
  const isMutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isDuckedByVideo, setIsDuckedByVideo] = useState(false);

  useEffect(() => {
    const audio = new Audio(MEDIA.music);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0.55;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audioRef.current = audio;

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    setHasInteracted(true);
    if (!audio || !audio.paused) return;

    audio.muted = isMutedRef.current;
    audio.play().catch(() => {
      // Browser blocked autoplay or media still loading — user can unmute/play anytime.
    });
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    setHasInteracted(true);
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (!audio) return;
    audio.muted = nextMuted;
    if (!nextMuted && audio.paused && !isDuckedByVideo) {
      audio.play().catch(() => {});
    }
  }, [isDuckedByVideo]);

  const pauseForVideo = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setIsDuckedByVideo(true);
    if (!audio.paused) {
      wasPlayingBeforeVideoRef.current = true;
      audio.pause();
    }
  }, []);

  const resumeAfterVideo = useCallback(() => {
    const audio = audioRef.current;
    setIsDuckedByVideo(false);
    if (!audio) return;
    if (wasPlayingBeforeVideoRef.current && !isMutedRef.current) {
      wasPlayingBeforeVideoRef.current = false;
      audio.play().catch(() => {});
    }
  }, []);

  return {
    isPlaying,
    isMuted,
    hasInteracted,
    isDuckedByVideo,
    startMusic,
    toggleMute,
    pauseForVideo,
    resumeAfterVideo,
  };
}
