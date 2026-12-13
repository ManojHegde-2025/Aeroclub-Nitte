import { Plane } from 'lucide-react';

interface ImagePlaceholderProps {
  originalPath: string;
  label: string;
  src?: string;
  className?: string;
  aspectClass?: string;
  objectPositionClass?: string;
  fit?: 'cover' | 'contain';
  compact?: boolean;
}

/**
 * Designed empty placeholder preserving the original asset path for drop-in replacement.
 * Pass `src` once real AeroClub photographs are added to `public/`.
 */
export function ImagePlaceholder({
  originalPath,
  label,
  src,
  className = '',
  aspectClass = 'aspect-[16/10]',
  objectPositionClass = 'object-center',
  fit = 'cover',
  compact = false,
}: ImagePlaceholderProps) {
  if (src) {
    const fitClass = fit === 'contain' ? 'object-contain' : `object-cover ${objectPositionClass}`;
    const bgClass = fit === 'contain' ? 'bg-white/95' : 'bg-[#040711]';
    return (
      <div className={`relative overflow-hidden ${bgClass} ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={label}
          className={`h-full w-full ${fitClass} transition-transform duration-700 ease-out group-hover:scale-105`}
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${label} (image placeholder)`}
      className={`relative overflow-hidden bg-[#040814] ambient-grid flex flex-col items-center justify-center text-center select-none ${aspectClass} ${className}`}
    >
      {/* Subtle cobalt-blue ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(37,99,235,0.16),transparent_68%)] transition-opacity duration-500 group-hover:opacity-100" />

      {/* Minimalist corner reticles */}
      <span className="pointer-events-none absolute top-3 left-3 h-2.5 w-2.5 border-t border-l border-blue-400/30 transition-colors duration-300 group-hover:border-blue-400/60" />
      <span className="pointer-events-none absolute top-3 right-3 h-2.5 w-2.5 border-t border-r border-blue-400/30 transition-colors duration-300 group-hover:border-blue-400/60" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-blue-400/30 transition-colors duration-300 group-hover:border-blue-400/60" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-blue-400/30 transition-colors duration-300 group-hover:border-blue-400/60" />

      <div className="relative z-10 flex flex-col items-center gap-2 px-4 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-600/10 text-blue-400 transition-colors duration-300 group-hover:border-blue-400/45 group-hover:bg-blue-600/20">
          <Plane className="h-4 w-4" />
        </div>
        {!compact && (
          <p className="max-w-[230px] text-xs font-medium tracking-wide text-zinc-300 line-clamp-1">
            {label}
          </p>
        )}
        <span className="max-w-[240px] truncate rounded border border-white/[0.06] bg-black/50 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
          {originalPath}
        </span>
      </div>
    </div>
  );
}
