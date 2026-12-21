import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { surpriseLoveNotes } from './config/loveConfig';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { OpeningScreen } from './components/OpeningScreen';
import { Navbar } from './components/Navbar';
import { RelationshipCounter } from './components/RelationshipCounter';
import { HowWeBeganSection } from './components/HowWeBeganSection';
import { JourneyTimelineSection } from './components/JourneyTimelineSection';
import { MemoriesSection } from './components/MemoriesSection';
import { LittleThingsSection } from './components/LittleThingsSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { DreamsFutureSection } from './components/DreamsFutureSection';
import { EnvelopeSurpriseSection } from './components/EnvelopeSurpriseSection';
import { SurpriseNoteModal } from './components/SurpriseNoteModal';
import { FinalHeartScreen } from './components/FinalHeartScreen';
import { SoundtrackPlayer } from './components/SoundtrackPlayer';

export function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [soundtrackOpen, setSoundtrackOpen] = useState(false);
  const [embedAvailable, setEmbedAvailable] = useState(true);
  const [toggleSignal, setToggleSignal] = useState(0);
  const [surpriseModalOpen, setSurpriseModalOpen] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);

  // Music stays paused on open — visitor starts playback by tapping the music button
  const handleOpenHeart = useCallback(() => {
    setHasOpened(true);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setSoundtrackOpen(true);
    if (embedAvailable) {
      setToggleSignal((prev) => prev + 1);
    }
  }, [embedAvailable]);

  const pickRandomNote = useCallback((excludeIndex?: number) => {
    if (surpriseLoveNotes.length <= 1) return 0;
    let next = Math.floor(Math.random() * surpriseLoveNotes.length);
    if (next === excludeIndex) {
      next = (next + 1) % surpriseLoveNotes.length;
    }
    return next;
  }, []);

  const handleOpenSurpriseNote = useCallback(() => {
    setNoteIndex((prev) => pickRandomNote(prev));
    setSurpriseModalOpen(true);
  }, [pickRandomNote]);

  const handleNextNote = useCallback(() => {
    setNoteIndex((prev) => pickRandomNote(prev));
  }, [pickRandomNote]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-dvh w-full">
        <AnimatePresence mode="wait">
          {!hasOpened ? (
            <OpeningScreen key="opening" onOpen={handleOpenHeart} />
          ) : (
            <motion.div
              key="main-experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative min-h-dvh"
            >
              <AmbientBackdrop variant="light" />

              <Navbar
                isMusicPlaying={isMusicPlaying}
                onToggleMusic={handleToggleMusic}
                onOpenSurpriseNote={handleOpenSurpriseNote}
              />

              <main>
                {/* Live Counter Since November 1, 2026 */}
                <RelationshipCounter />

                {/* 2. How Our Story Began */}
                <HowWeBeganSection />

                {/* 3. Our Journey — Chronological Timeline */}
                <JourneyTimelineSection />

                {/* 4. Our Beautiful Memories — Actual Photographs */}
                <MemoriesSection />

                {/* 5. Little Things That Make Us Special */}
                <LittleThingsSection />

                {/* 6. A Personal Love Letter to Liana */}
                <LoveLetterSection />

                {/* 7. Our Dreams & Future (+ When You Miss Me) */}
                <DreamsFutureSection />

                {/* 8. A Surprise Final Message (Animated Envelope) */}
                <EnvelopeSurpriseSection />
              </main>

              {/* Closing Glowing Animated Heart Screen */}
              <FinalHeartScreen />

              {/* Official Licensed Soundtrack Player: "Love Somebody" by Rotimi */}
              <SoundtrackPlayer
                isOpen={soundtrackOpen}
                onClose={() => setSoundtrackOpen(false)}
                onPlayingChange={setIsMusicPlaying}
                onEmbedStatusChange={setEmbedAvailable}
                toggleSignal={toggleSignal}
              />

              {/* Random Surprise Love Note Modal */}
              <SurpriseNoteModal
                isOpen={surpriseModalOpen}
                note={surpriseLoveNotes[noteIndex]}
                onClose={() => setSurpriseModalOpen(false)}
                onNextNote={handleNextNote}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
