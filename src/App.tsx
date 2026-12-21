import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { JourneyChrome, type SceneMeta } from './components/JourneyChrome';
import { SoundtrackPlayer } from './components/SoundtrackPlayer';
import { ConfettiBurst } from './components/ConfettiBurst';
import { WelcomeScene } from './components/scenes/WelcomeScene';
import { LetterScene } from './components/scenes/LetterScene';
import { MemoriesScene } from './components/scenes/MemoriesScene';
import { ReasonsScene } from './components/scenes/ReasonsScene';
import { DreamsScene } from './components/scenes/DreamsScene';
import { FinaleScene } from './components/scenes/FinaleScene';

const SCENES: SceneMeta[] = [
  { id: 'welcome', label: 'Welcome', theme: 'dark' },
  { id: 'letter', label: 'The Letter', theme: 'light' },
  { id: 'memories', label: 'Our Memories', theme: 'light' },
  { id: 'reasons', label: 'Why I Adore You', theme: 'light' },
  { id: 'dreams', label: 'Our Dreams', theme: 'light' },
  { id: 'finale', label: 'Grand Finale', theme: 'dark' },
];

export function App() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [maxReachedIndex, setMaxReachedIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [confettiKey, setConfettiKey] = useState(0);

  // Soundtrack starts paused — visitor taps "Our Song" to play Rotimi - Love Somebody
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [soundtrackOpen, setSoundtrackOpen] = useState(false);
  const [embedAvailable, setEmbedAvailable] = useState(true);
  const [toggleSignal, setToggleSignal] = useState(0);

  const currentScene = SCENES[sceneIndex];
  const isDark = currentScene.theme === 'dark';

  const goToScene = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(SCENES.length - 1, nextIdx));
      if (clamped === sceneIndex) return;
      setDirection(clamped > sceneIndex ? 1 : -1);
      setSceneIndex(clamped);
      setMaxReachedIndex((prev) => Math.max(prev, clamped));
      if (clamped === SCENES.length - 1) {
        setConfettiKey((k) => k + 1);
      }
    },
    [sceneIndex]
  );

  const handleNext = useCallback(() => {
    goToScene(sceneIndex + 1);
  }, [goToScene, sceneIndex]);

  const handleBack = useCallback(() => {
    goToScene(sceneIndex - 1);
  }, [goToScene, sceneIndex]);

  const handleReplay = useCallback(() => {
    setDirection(-1);
    setSceneIndex(0);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setSoundtrackOpen(true);
    if (embedAvailable) {
      setToggleSignal((prev) => prev + 1);
    }
  }, [embedAvailable]);

  // Accessible keyboard navigation (ArrowLeft / ArrowRight)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' && sceneIndex < maxReachedIndex) {
        handleNext();
      } else if (e.key === 'ArrowLeft' && sceneIndex > 0) {
        handleBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sceneIndex, maxReachedIndex, handleNext, handleBack]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative flex h-dvh w-full flex-col overflow-hidden transition-colors duration-700 ${
          isDark ? 'burgundy-velvet text-[#fff8f5]' : 'bg-[#fff8f5] text-[#3a1623]'
        }`}
      >
        <AmbientBackdrop variant={isDark ? 'dark' : 'light'} />

        <ConfettiBurst triggerKey={confettiKey} />

        {/* Persistent discreet top chrome: Back • Progress • Our Song */}
        <JourneyChrome
          scenes={SCENES}
          currentIndex={sceneIndex}
          maxReachedIndex={maxReachedIndex}
          isMusicPlaying={isMusicPlaying}
          onBack={handleBack}
          onGoToScene={goToScene}
          onToggleMusic={handleToggleMusic}
        />

        {/* Full-screen single-surprise stage (no vertical page scrolling required) */}
        <main className="relative z-10 flex flex-1 items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={currentScene.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 36, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -36, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-label={currentScene.label}
              className="h-full w-full"
            >
              {sceneIndex === 0 && <WelcomeScene onNext={handleNext} />}
              {sceneIndex === 1 && <LetterScene onNext={handleNext} />}
              {sceneIndex === 2 && <MemoriesScene onNext={handleNext} />}
              {sceneIndex === 3 && <ReasonsScene onNext={handleNext} />}
              {sceneIndex === 4 && <DreamsScene onNext={handleNext} />}
              {sceneIndex === 5 && (
                <FinaleScene
                  onCelebrate={() => setConfettiKey((k) => k + 1)}
                  onReplay={handleReplay}
                />
              )}
            </motion.section>
          </AnimatePresence>
        </main>

        {/* Official Licensed Soundtrack Player: Rotimi - Love Somebody */}
        <SoundtrackPlayer
          isOpen={soundtrackOpen}
          onClose={() => setSoundtrackOpen(false)}
          onPlayingChange={setIsMusicPlaying}
          onEmbedStatusChange={setEmbedAvailable}
          toggleSignal={toggleSignal}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
