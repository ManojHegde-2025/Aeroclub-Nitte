import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ImagePlaceholder } from './ImagePlaceholder';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  description: string;
  originalImagePath: string;
  imageSrc?: string;
}

export function DetailModal({
  isOpen,
  onClose,
  title,
  subtitle,
  description,
  originalImagePath,
  imageSrc,
}: DetailModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="aivera-card w-full max-w-2xl overflow-hidden rounded-2xl border border-blue-500/30 bg-[#070c18]"
          >
            <div className="relative">
              <ImagePlaceholder
                originalPath={originalImagePath}
                src={imageSrc}
                label={title}
                aspectClass="aspect-[16/9]"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/75 text-zinc-300 transition hover:border-blue-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {subtitle && (
                <span className="mb-2 inline-block rounded-full border border-blue-500/25 bg-blue-600/15 px-3 py-0.5 font-mono text-xs text-blue-300">
                  {subtitle}
                </span>
              )}
              <h3
                id="detail-modal-title"
                className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                {title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
