import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RefreshCw, Sparkles, X } from 'lucide-react';

interface SurpriseNoteModalProps {
  isOpen: boolean;
  note: string;
  onClose: () => void;
  onNextNote: () => void;
}

export const SurpriseNoteModal: React.FC<SurpriseNoteModalProps> = ({
  isOpen,
  note,
  onClose,
  onNextNote,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#240812]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="surprise-note-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="rose-gold-border relative w-full max-w-md overflow-hidden rounded-[2rem] bg-[#fffaf7] p-7 text-center shadow-[0_24px_70px_rgba(36,8,18,0.45)] sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close surprise love note"
              className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#f8dce1]/60 text-[#5c162e] transition-colors hover:bg-[#f8dce1]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#b83b5e] to-[#d4967c] text-white shadow-md">
              <Heart className="h-5 w-5 fill-white" aria-hidden="true" />
            </div>

            <h3
              id="surprise-note-title"
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.22em] text-[#b9755d] uppercase"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>A Little Note For My ML</span>
            </h3>

            <motion.p
              key={note}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-serif-romantic mt-5 text-2xl leading-relaxed font-medium text-[#5c162e]"
            >
              “{note}”
            </motion.p>

            <div className="mt-7 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={onNextNote}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#5c162e] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#7c223f]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Another Love Note</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-[#d4967c]/45 bg-white px-4 py-2.5 text-xs font-medium text-[#5c162e] hover:bg-[#fdf0ed]"
              >
                Keep in Heart
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
