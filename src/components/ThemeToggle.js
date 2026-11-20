'use client';
import { useEffect, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { useColorScheme } from '@mui/material/styles';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import { AnimatePresence, motion } from 'framer-motion';

export default function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const resolved = mode === 'system' ? systemMode : mode;
  const isDark = resolved === 'dark';

  return (
    <Tooltip title={mounted ? (isDark ? 'Switch to light mode' : 'Switch to dark mode') : 'Toggle theme'}>
      <IconButton
        onClick={() => setMode(isDark ? 'light' : 'dark')}
        aria-label="Toggle light and dark theme"
        sx={{
          border: 1,
          borderColor: 'divider',
          width: 42,
          height: 42,
          color: 'primary.main',
          overflow: 'hidden',
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={mounted ? (isDark ? 'dark' : 'light') : 'ssr'}
            initial={{ y: -20, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: 20, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ display: 'flex' }}
          >
            {mounted && isDark ? <LightModeRoundedIcon fontSize="small" /> : <DarkModeRoundedIcon fontSize="small" />}
          </motion.span>
        </AnimatePresence>
      </IconButton>
    </Tooltip>
  );
}
