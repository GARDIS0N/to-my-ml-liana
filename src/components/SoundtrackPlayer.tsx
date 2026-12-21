import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Heart, Music, Pause, Play, X } from 'lucide-react';
import { loveConfig } from '../config/loveConfig';

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          height?: string | number;
          width?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: () => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => {
        playVideo: () => void;
        pauseVideo: () => void;
        destroy: () => void;
      };
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
        BUFFERING: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface SoundtrackPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  onPlayingChange: (playing: boolean) => void;
  onEmbedStatusChange: (available: boolean) => void;
  toggleSignal: number;
}

export const SoundtrackPlayer: React.FC<SoundtrackPlayerProps> = ({
  isOpen,
  onClose,
  onPlayingChange,
  onEmbedStatusChange,
  toggleSignal,
}) => {
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<{
    playVideo: () => void;
    pauseVideo: () => void;
    destroy: () => void;
  } | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [embedUnavailable, setEmbedUnavailable] = useState(false);
  const lastSignalRef = useRef(toggleSignal);
  const pendingPlayRef = useRef(false);

  const { videoId, title, artist, youtubeUrl, appleMusicUrl } = loveConfig.soundtrack;

  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !playerContainerRef.current || !window.YT?.Player) return;
      try {
        playerRef.current = new window.YT.Player(playerContainerRef.current, {
          height: '1',
          width: '1',
          videoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: videoId,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              setIsReady(true);
              setEmbedUnavailable(false);
              onEmbedStatusChange(true);
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                try {
                  playerRef.current?.playVideo();
                } catch {
                  // Ignore autoplay block
                }
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const playing = event.data === 1;
              setIsPlaying(playing);
              onPlayingChange(playing);
            },
            onError: () => {
              if (cancelled) return;
              setEmbedUnavailable(true);
              setIsPlaying(false);
              onPlayingChange(false);
              onEmbedStatusChange(false);
            },
          },
        });
      } catch {
        setEmbedUnavailable(true);
        onEmbedStatusChange(false);
      }
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };

      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        tag.onerror = () => {
          if (!cancelled) {
            setEmbedUnavailable(true);
            onEmbedStatusChange(false);
          }
        };
        document.head.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors
      }
      playerRef.current = null;
    };
  }, [videoId, onPlayingChange, onEmbedStatusChange]);

  const handlePlayPause = () => {
    if (embedUnavailable) return;
    if (!isReady || !playerRef.current) {
      pendingPlayRef.current = true;
      return;
    }
    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
    } catch {
      setEmbedUnavailable(true);
      onEmbedStatusChange(false);
    }
  };

  useEffect(() => {
    if (toggleSignal !== lastSignalRef.current) {
      lastSignalRef.current = toggleSignal;
      handlePlayPause();
    }
  });

  return (
    <>
      {/* Hidden authorized YouTube IFrame container (always mounted so playback stays smooth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-10 -left-10 h-px w-px overflow-hidden opacity-0"
      >
        <div ref={playerContainerRef} />
      </div>

      {/* Discreet romantic mini-player card */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            aria-label="Our Song Soundtrack Player"
            className="rose-gold-border fixed right-3.5 bottom-16 z-40 w-[calc(100vw-1.75rem)] max-w-xs overflow-hidden rounded-3xl bg-[#fffaf7]/98 p-4 shadow-[0_18px_50px_rgba(58,16,32,0.28)] backdrop-blur-md sm:right-6 sm:bottom-20"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7c223f] to-[#b9755d] text-white shadow-sm">
                  <Music className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#b9755d] uppercase">
                    Our Song
                  </p>
                  <p className="font-serif-romantic text-lg leading-tight font-semibold text-[#5c162e]">
                    {title}
                  </p>
                  <p className="text-xs text-[#7c4d5b]">{artist}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Hide song panel"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#f8dce1]/60 text-[#5c162e] hover:bg-[#f8dce1]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {!embedUnavailable ? (
              <div className="mt-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayPause}
                  aria-pressed={isPlaying}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5c162e] to-[#7c223f] px-4 py-2 text-xs font-medium text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause Song</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                      <span>{isReady ? 'Play Our Song ❤️' : 'Loading...'}</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-3.5">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5c162e] to-[#7c223f] px-4 py-2.5 text-xs font-medium text-white shadow-sm hover:opacity-95"
                >
                  <Heart className="h-3.5 w-3.5 fill-[#f3d7c3] text-[#f3d7c3]" aria-hidden="true" />
                  <span>Play our song ❤️</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}

            {/* Official licensed streaming links */}
            <div className="mt-3 flex items-center justify-between border-t border-[#d4967c]/20 pt-2.5 text-[11px] text-[#7c4d5b]">
              <span>Official release:</span>
              <div className="flex items-center gap-3 font-medium text-[#7c223f]">
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
                <a
                  href={appleMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>Apple Music</span>
                  <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
