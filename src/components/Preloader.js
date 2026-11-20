'use client';
import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { AnimatePresence, motion } from 'framer-motion';
import { LogoMark } from './Logo';

/** Full-screen branded loader shown on the first (hard) page load. */
export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      window.__aivoraBooted = true;
      setVisible(false);
    }, 1700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = visible ? 'hidden' : '';
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <Box
          id="aivora-preloader"
          component={motion.div}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 3000,
            display: 'grid',
            placeItems: 'center',
            bgcolor: 'background.default',
          }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{ position: 'relative', display: 'inline-block' }}>
              <Box
                sx={{
                  position: 'absolute',
                  inset: -30,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(34,195,247,.35), transparent 65%)',
                  filter: 'blur(10px)',
                }}
              />
              <LogoMark size={120} animated />
            </Box>
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 10, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.14em' }}
              transition={{ delay: 0.6, duration: 0.7 }}
              sx={{
                mt: 2.5,
                fontFamily: 'var(--font-brand)',
                fontSize: { xs: 22, sm: 26 },
                background: 'linear-gradient(90deg,#0A7FD9,#22C3F7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              AIVORA
            </Box>
            <Box
              component={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              sx={{ color: 'text.secondary', fontSize: 13, letterSpacing: '0.3em', mt: 0.5 }}
            >
              THINK BEYOND
            </Box>
            <Box sx={{ mt: 3, mx: 'auto', width: 160, height: 3, borderRadius: 3, bgcolor: 'divider', overflow: 'hidden' }}>
              <Box
                component={motion.div}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
                sx={{ height: '100%', background: 'linear-gradient(90deg,#22C3F7,#0A7FD9)' }}
              />
            </Box>
          </Box>
        </Box>
      )}
    </AnimatePresence>
  );
}
