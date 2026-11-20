'use client';
import { motion } from 'framer-motion';

/** Re-mounts on every navigation: top progress bar + page fade-in transition. */
export default function Template({ children }) {
  return (
    <>
      <motion.div
        aria-hidden
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ scaleX: { duration: 0.7, ease: 'easeOut' }, opacity: { delay: 0.65, duration: 0.3 } }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          transformOrigin: '0 50%',
          background: 'linear-gradient(90deg,#22C3F7,#0A7FD9,#0450A0)',
          zIndex: 2000,
        }}
      />
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
    </>
  );
}
