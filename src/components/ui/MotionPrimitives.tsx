import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';

export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: prefersReduced ? 0 : 0.6, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked editorial headline/text entrance with subtle upward glide.
 */
export function MaskedReveal({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: '28%' }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: prefersReduced ? 0 : 0.7, delay, ease: APPLE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Word-by-word masked editorial headline reveal with subtle upward glide.
 */
export function WordReveal({
  text,
  className = '',
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(/\s+/);

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <span key={idx} className="inline-block overflow-hidden align-bottom pb-[0.18em] -mb-[0.18em]">
          <motion.span
            variants={{
              hidden: { opacity: 0, y: '36%' },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: APPLE_EASE },
              },
            }}
            className="inline-block"
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/**
 * Cinematic clip-path + subtle scale reveal for featured photography.
 */
export function ImageClipReveal({ children, className = '', delay = 0 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, clipPath: 'inset(8% 0% 8% 0% round 14px)', scale: 1.04 }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 14px)', scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: prefersReduced ? 0 : 0.85, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ProgressiveSegment({
  text,
  progress,
  range,
}: {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.38, 1]);
  const color = useTransform(progress, range, ['#94a3b8', '#f8fafc']);
  return (
    <motion.span style={{ opacity, color }} className="transition-none">
      {text}{' '}
    </motion.span>
  );
}

/**
 * Scroll-driven progressive text emphasis inspired by Apple product storytelling.
 * Splits a paragraph into sentences and gradually illuminates each statement as the user scrolls.
 */
export function ProgressiveText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.45'],
  });

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  // Split by sentence boundaries while keeping punctuation
  const segments = text.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) ?? [text];

  return (
    <p ref={containerRef} className={className}>
      {segments.map((seg, idx) => {
        const start = idx / segments.length;
        const end = Math.min(1, (idx + 0.9) / segments.length);
        return (
          <ProgressiveSegment
            key={idx}
            text={seg.trim()}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

/**
 * Smooth directional slide-in reveal from left or right.
 */
export function SlideReveal({
  children,
  direction = 'left',
  className = '',
  delay = 0,
}: RevealProps & { direction?: 'left' | 'right' }) {
  const prefersReduced = useReducedMotion();
  const offset = direction === 'left' ? -36 : 36;

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: offset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: prefersReduced ? 0 : 0.7, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Counts smoothly from 0 up to the target integer when scrolled into view.
 */
export function AnimatedCounter({ value }: { value: string }) {
  const numericTarget = parseInt(value.replace(/\D/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? numericTarget : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced || Number.isNaN(numericTarget)) {
      setDisplay(numericTarget);
      return;
    }
    const controls = animate(0, numericTarget, {
      duration: 1.4,
      ease: APPLE_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, numericTarget, prefersReduced]);

  if (Number.isNaN(numericTarget)) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function StaggerGrid({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.065,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: prefersReduced ? 0 : 0.5, ease: APPLE_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
