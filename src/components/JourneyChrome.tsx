import React from 'react';
import { ArrowLeft, Music, Pause } from 'lucide-react';

export interface SceneMeta {
  id: string;
  label: string;
  theme: 'dark' | 'light';
}

interface JourneyChromeProps {
  scenes: SceneMeta[];
  currentIndex: number;
  maxReachedIndex: number;
  isMusicPlaying: boolean;
  onBack: () => void;
  onGoToScene: (index: number) => void;
  onToggleMusic: () => void;
}

export const JourneyChrome: React.FC<JourneyChromeProps> = ({
  scenes,
  currentIndex,
  maxReachedIndex,
  isMusicPlaying,
  onBack,
  onGoToScene,
  onToggleMusic,
}) => {
  const isDark = scenes[currentIndex]?.theme === 'dark';

  return (
    <header
      className={`relative z-30 flex w-full shrink-0 items-center justify-between px-4 py-3 sm:px-6 sm:py-4 ${
        isDark ? 'text-[#fff8f5]' : 'text-[#5c162e]'
      }`}
    >
      {/* Left: Back button */}
      <div className="flex w-24 items-center sm:w-32">
        {currentIndex > 0 ? (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back to previous surprise"
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all focus-visible:ring-2 focus-visible:ring-[#d4967c] focus-visible:outline-none ${
              isDark
                ? 'border-[#f3d7c3]/30 bg-white/10 text-[#fff8f5] hover:bg-white/20'
                : 'border-[#d4967c]/40 bg-white/80 text-[#5c162e] hover:bg-[#fdf0ed]'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>
        ) : (
          <span className="font-script-romantic text-xl text-[#f3d7c3]/90">ML ❤️</span>
        )}
      </div>

      {/* Center: Subtle Progress Indicator */}
      <nav aria-label="Surprise journey progress" className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {scenes.map((scene, idx) => {
            const isActive = idx === currentIndex;
            const isUnlocked = idx <= maxReachedIndex;
            return (
              <button
                key={scene.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => isUnlocked && onGoToScene(idx)}
                aria-label={`Surprise ${idx + 1}: ${scene.label}`}
                aria-current={isActive ? 'step' : undefined}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#d4967c] focus-visible:outline-none ${
                  isActive
                    ? isDark
                      ? 'w-7 bg-[#f3d7c3]'
                      : 'w-7 bg-[#7c223f]'
                    : isUnlocked
                      ? isDark
                        ? 'w-2 cursor-pointer bg-[#f3d7c3]/45 hover:bg-[#f3d7c3]/75'
                        : 'w-2 cursor-pointer bg-[#b9755d]/45 hover:bg-[#7c223f]/70'
                      : isDark
                        ? 'w-2 cursor-default bg-white/15'
                        : 'w-2 cursor-default bg-[#d4967c]/25'
                }`}
              />
            );
          })}
        </div>
        <span
          className={`text-[10px] font-medium tracking-[0.18em] uppercase ${
            isDark ? 'text-[#f3d7c3]/75' : 'text-[#8c5a67]'
          }`}
        >
          {currentIndex + 1} / {scenes.length} • {scenes[currentIndex].label}
        </span>
      </nav>

      {/* Right: Discreet Music Control (Rotimi - Love Somebody) */}
      <div className="flex w-24 justify-end sm:w-32">
        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={isMusicPlaying}
          aria-label={
            isMusicPlaying ? 'Pause Love Somebody by Rotimi' : 'Play Love Somebody by Rotimi'
          }
          title="Love Somebody — Rotimi"
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all focus-visible:ring-2 focus-visible:ring-[#d4967c] focus-visible:outline-none ${
            isMusicPlaying
              ? isDark
                ? 'border-[#f3d7c3]/60 bg-[#b83b5e] text-white shadow-sm'
                : 'border-[#9e3053]/40 bg-[#5c162e] text-[#fff8f5] shadow-sm'
              : isDark
                ? 'border-[#f3d7c3]/30 bg-white/10 text-[#fff8f5] hover:bg-white/20'
                : 'border-[#d4967c]/45 bg-white/85 text-[#5c162e] hover:bg-[#fdf0ed]'
          }`}
        >
          {isMusicPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Playing</span>
              <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                <span className="animate-music-bar h-3 w-0.5 rounded-full bg-[#f3d7c3]" />
                <span
                  className="animate-music-bar h-2 w-0.5 rounded-full bg-[#f3d7c3]"
                  style={{ animationDelay: '0.25s' }}
                />
                <span
                  className="animate-music-bar h-3 w-0.5 rounded-full bg-[#f3d7c3]"
                  style={{ animationDelay: '0.5s' }}
                />
              </span>
            </>
          ) : (
            <>
              <Music className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Our Song</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
