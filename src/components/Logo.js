'use client';
import { useId } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import { motion } from 'framer-motion';

/** Vector recreation of the AIVORA "Ai" ribbon mark, so it stays crisp in light & dark mode. */
export function LogoMark({ size = 40, animated = false }) {
  const uid = useId().replace(/:/g, '');
  const light = `lg-${uid}`;
  const stem = `st-${uid}`;
  const P = animated ? motion.path : 'path';
  const C = animated ? motion.circle : 'circle';
  const draw = (delay) =>
    animated
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] },
        }
      : {};

  return (
    <svg width={size} height={size * (100 / 130)} viewBox="0 0 130 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={light} x1="0" y1="1" x2="0.6" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--logo-a, #0A7FD9)' }} />
          <stop offset="1" style={{ stopColor: 'var(--logo-b, #22C3F7)' }} />
        </linearGradient>
        <linearGradient id={stem} x1="0" y1="1" x2="0.3" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--logo-b, #22C3F7)' }} />
          <stop offset="1" style={{ stopColor: 'var(--logo-a, #0A7FD9)' }} />
        </linearGradient>
      </defs>
      {/* dark inner leg + crossbar */}
      <P d="M54 16 L74 80 Q78 92 90 91" style={{ stroke: 'var(--logo-deep, #0450A0)' }} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" {...draw(0.25)} />
      <P d="M31 62 H66" style={{ stroke: 'var(--logo-deep, #0450A0)' }} strokeWidth="12" strokeLinecap="round" {...draw(0.55)} />
      {/* light left leg */}
      <P d="M12 90 L42 18 Q47 7 58 12" stroke={`url(#${light})`} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" {...draw(0)} />
      {/* i stem swoosh */}
      <P d="M86 91 Q99 91 103 77 L115 33" stroke={`url(#${stem})`} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" {...draw(0.45)} />
      <C
        cx="119"
        cy="13"
        r="9"
        style={{ fill: 'var(--logo-dot, #1AA3EC)' }}
        {...(animated
          ? { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { delay: 1.05, type: 'spring', stiffness: 260, damping: 12 } }
          : {})}
      />
    </svg>
  );
}

export default function Logo({ size = 40, showText = true, href = '/' }) {
  return (
    <Box
      component={Link}
      href={href}
      aria-label="AIVORA Technologies home"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.2, textDecoration: 'none', color: 'inherit' }}
    >
      <Box sx={{ display: 'flex', filter: 'var(--logo-glow, none)' }}>
        <LogoMark size={size} />
      </Box>
      {showText && (
        <Box sx={{ lineHeight: 1 }}>
          <Box
            component="span"
            sx={{
              display: 'block',
              fontFamily: 'var(--font-brand)',
              fontSize: size * 0.5,
              letterSpacing: '0.04em',
              background: 'var(--logo-text, linear-gradient(90deg,#0A7FD9,#22C3F7))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            AIVORA
          </Box>
          <Box
            component="span"
            sx={{ display: 'block', fontSize: size * 0.21, fontWeight: 700, letterSpacing: '0.32em', color: 'var(--logo-sub, inherit)', mt: 0.4 }}
          >
            TECHNOLOGIES
          </Box>
        </Box>
      )}
    </Box>
  );
}
