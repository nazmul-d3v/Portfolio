import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  hoverLift?: boolean;
  spotlightColor?: string;
  onClick?: () => void;
}

export function BentoCard({
  children,
  className = '',
  id,
  delay = 0,
  hoverLift = true,
  spotlightColor = 'rgba(99, 102, 241, 0.14)',
  onClick,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      id={id}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 26,
        delay,
      }}
      whileHover={
        hoverLift && !shouldReduceMotion
          ? { y: -3, transition: { type: 'spring', stiffness: 400, damping: 25 } }
          : undefined
      }
      className={`group relative overflow-hidden rounded-2xl md:rounded-3xl bento-surface transition-colors duration-300 ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Subtle radial spotlight tracking cursor */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(480px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`,
          }}
        />
      )}

      {/* Subtle border highlight on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl md:rounded-3xl border border-indigo-500/0 group-hover:border-indigo-500/25 dark:group-hover:border-indigo-400/25 transition-colors duration-300"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
