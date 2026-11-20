'use client';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { HeroBackground, GradientText } from '@/components/ui';
import { LogoMark } from '@/components/Logo';

export default function NotFound() {
  return (
    <Box component="main" sx={{ position: 'relative', minHeight: '90vh', display: 'grid', placeItems: 'center', textAlign: 'center', px: 2, pt: 12, overflow: 'hidden' }}>
      <HeroBackground />
      <Box sx={{ position: 'relative' }}>
        <Box sx={{ display: 'inline-block', animation: 'float 5s ease-in-out infinite' }}>
          <LogoMark size={110} />
        </Box>
        <Typography variant="h1" sx={{ mt: 3, fontSize: { xs: '5rem', md: '8rem' } }}>
          <GradientText>404</GradientText>
        </Typography>
        <Typography variant="h4">This page went beyond our universe.</Typography>
        <Typography color="text.secondary" sx={{ mt: 1.5, mb: 4 }}>The page you are looking for doesn&apos;t exist or has been moved.</Typography>
        <Button component={Link} href="/" variant="contained" size="large">Back to home</Button>
      </Box>
    </Box>
  );
}
