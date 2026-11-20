'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { motion, useInView, animate } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/** Fade/slide content in when it scrolls into view. */
export function Reveal({ children, delay = 0, y = 32, x = 0, scale = 1, style, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease }}
      style={{ height: '100%', ...style }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function GradientText({ children, component = 'span', sx }) {
  return (
    <Box
      component={component}
      sx={{
        background: 'linear-gradient(90deg,#22C3F7 0%,#0A7FD9 60%,#0450A0 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

export function Eyebrow({ children, sx }) {
  return (
    <Chip
      label={children}
      size="small"
      sx={(theme) => ({
        px: 1,
        height: 30,
        fontSize: 12,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'primary.main',
        bgcolor: 'rgba(34,195,247,.12)',
        border: '1px solid rgba(34,195,247,.35)',
        ...sx,
      })}
    />
  );
}

export function SectionHeading({ eyebrow, title, highlight, subtitle, align = 'center', sx }) {
  return (
    <Box sx={{ textAlign: align, maxWidth: align === 'center' ? 760 : 'none', mx: align === 'center' ? 'auto' : 0, mb: { xs: 5, md: 7 }, ...sx }}>
      <Reveal>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Typography variant="h2" sx={{ mt: 2 }}>
          {title} {highlight && <GradientText>{highlight}</GradientText>}
        </Typography>
        {subtitle && (
          <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 2 }}>
            {subtitle}
          </Typography>
        )}
      </Reveal>
    </Box>
  );
}

export function Section({ children, sx, alt = false, id, maxWidth = 'lg' }) {
  return (
    <Box
      component="section"
      id={id}
      sx={(theme) => ({
        position: 'relative',
        py: { xs: 9, md: 13 },
        overflow: 'hidden',
        ...(alt && {
          bgcolor: '#EDF5FD',
          ...theme.applyStyles('dark', { bgcolor: '#08121F' }),
        }),
        ...(typeof sx === 'function' ? sx(theme) : sx),
      })}
    >
      <Container maxWidth={maxWidth} sx={{ position: 'relative' }}>{children}</Container>
    </Box>
  );
}

/** Animated gradient blobs + grid used behind heroes. */
export function HeroBackground() {
  return (
    <Box aria-hidden sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <Box
        sx={(theme) => ({
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(10,127,217,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(10,127,217,.07) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 30%, transparent 80%)',
          ...theme.applyStyles('dark', {
            backgroundImage:
              'linear-gradient(rgba(43,166,243,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(43,166,243,.08) 1px, transparent 1px)',
          }),
        })}
      />
      {[
        { c: 'rgba(34,195,247,.45)', s: 480, t: '-10%', l: '-8%', d: '0s' },
        { c: 'rgba(10,127,217,.38)', s: 420, t: '10%', l: '65%', d: '-6s' },
        { c: 'rgba(4,80,160,.30)', s: 360, t: '55%', l: '30%', d: '-12s' },
      ].map((b, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: b.s,
            height: b.s,
            top: b.t,
            left: b.l,
            borderRadius: '50%',
            background: b.c,
            filter: 'blur(90px)',
            animation: `blob 18s ease-in-out infinite`,
            animationDelay: b.d,
          }}
        />
      ))}
    </Box>
  );
}

/** Inner-page hero with breadcrumbs. */
export function PageHero({ eyebrow, title, highlight, subtitle, crumbs = [], image, children }) {
  return (
    <Box component="section" sx={{ position: 'relative', pt: { xs: 16, md: 20 }, pb: { xs: 8, md: 12 }, overflow: 'hidden' }}>
      <HeroBackground />
      {image && (
        <Box
          sx={(theme) => ({
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.08,
            ...theme.applyStyles('dark', { opacity: 0.12 }),
          })}
        />
      )}
      <Container maxWidth="lg" sx={{ position: 'relative', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          {crumbs.length > 0 && (
            <Breadcrumbs separator="›" sx={{ display: 'flex', justifyContent: 'center', mb: 2, '& ol': { justifyContent: 'center' } }}>
              <Box component={Link} href="/" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                Home
              </Box>
              {crumbs.map((c) =>
                c.href ? (
                  <Box key={c.label} component={Link} href={c.href} sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                    {c.label}
                  </Box>
                ) : (
                  <Typography key={c.label} color="primary.main" fontWeight={600}>{c.label}</Typography>
                )
              )}
            </Breadcrumbs>
          )}
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Typography variant="h1" sx={{ mt: 2.5, maxWidth: 900, mx: 'auto' }}>
            {title} {highlight && <GradientText>{highlight}</GradientText>}
          </Typography>
          {subtitle && (
            <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 2.5, maxWidth: 680, mx: 'auto', fontSize: { md: '1.2rem' } }}>
              {subtitle}
            </Typography>
          )}
          {children}
        </motion.div>
      </Container>
    </Box>
  );
}

/** Number that counts up when scrolled into view. */
export function Counter({ to, suffix = '', duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/** Image with a soft skeleton shimmer until loaded + zoom on hover of parent. */
export function SmartImage({ src, alt, sx, ratio = '4 / 3', className }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Box
      className={className}
      sx={{
        position: 'relative',
        aspectRatio: ratio,
        overflow: 'hidden',
        bgcolor: 'action.hover',
        ...(!loaded && {
          backgroundImage: 'linear-gradient(90deg, transparent, rgba(34,195,247,.15), transparent)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.4s infinite',
        }),
        ...sx,
      }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        ref={(el) => el?.complete && el.naturalWidth && !loaded && setLoaded(true)}
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: loaded ? 1 : 0,
          transition: 'opacity .6s ease, transform .8s cubic-bezier(.22,1,.36,1)',
        }}
      />
    </Box>
  );
}
