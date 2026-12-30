import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { AtmosphericLayer } from './components/AtmosphericLayer';
import { MusicControl } from './components/MusicControl';
import { RoyalWelcome } from './components/RoyalWelcome';
import { LoveStoryScene } from './components/LoveStoryScene';
import { ProposalVideo } from './components/ProposalVideo';
import { RomanticMessage } from './components/RomanticMessage';
import { ProposalScene } from './components/ProposalScene';
import { CelebrationScene } from './components/CelebrationScene';
import { NeedMomentScene } from './components/NeedMomentScene';
import { FutureTimeline } from './components/FutureTimeline';
import { FinalScreen } from './components/FinalScreen';

type Scene =
  | 'welcome'
  | 'story'
  | 'video'
  | 'message'
  | 'proposal'
  | 'celebration'
  | 'moment';

export default function App() {
  const [scene, setScene] = useState<Scene>('welcome');
  const futureRef = useRef<HTMLDivElement | null>(null);
  const audio = useAudioPlayer();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [scene]);

  const scrollToFuture = () => {
    futureRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const atmosphereIntensity =
    scene === 'celebration' ? 'celebration' : scene === 'video' ? 'subtle' : 'normal';

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-midnight text-champagne">
      {/* Subtle royal radial vignette backdrop */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(91,16,37,0.34) 0%, rgba(19,9,28,0.65) 45%, #090611 100%)',
        }}
        aria-hidden="true"
      />

      {/* Ambient golden dust, rose petals, floating hearts */}
      <AtmosphericLayer
        intensity={atmosphereIntensity}
        showPetals={scene !== 'video'}
        showHearts={scene !== 'video'}
        showGoldDust
      />

      {/* Persistent audio mute/unmute toggle */}
      <MusicControl
        isPlaying={audio.isPlaying}
        isMuted={audio.isMuted}
        onToggle={audio.toggleMute}
      />

      {/* Main animated stage */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {scene === 'welcome' && (
            <RoyalWelcome
              key="welcome"
              onFirstInteraction={audio.startMusic}
              onEnterWorld={() => setScene('story')}
            />
          )}

          {scene === 'story' && (
            <LoveStoryScene
              key="story"
              onComplete={() => setScene('video')}
            />
          )}

          {scene === 'video' && (
            <ProposalVideo
              key="video"
              onVideoPlayUnmuted={audio.pauseForVideo}
              onVideoStop={audio.resumeAfterVideo}
              onContinue={() => setScene('message')}
            />
          )}

          {scene === 'message' && (
            <RomanticMessage
              key="message"
              onContinue={() => setScene('proposal')}
            />
          )}

          {scene === 'proposal' && (
            <ProposalScene
              key="proposal"
              onAccept={() => setScene('celebration')}
              onNeedMoment={() => setScene('moment')}
            />
          )}

          {scene === 'celebration' && (
            <div key="celebration">
              <CelebrationScene onContinueToFuture={scrollToFuture} />
              <div ref={futureRef}>
                <FutureTimeline />
                <FinalScreen onReplay={() => setScene('welcome')} />
              </div>
            </div>
          )}

          {scene === 'moment' && (
            <NeedMomentScene
              key="moment"
              onBackToProposal={() => setScene('proposal')}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
