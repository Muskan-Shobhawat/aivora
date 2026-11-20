'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import HandshakeRoundedIcon from '@mui/icons-material/HandshakeRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { AnimatePresence, motion } from 'framer-motion';
import { HeroBackground, Section, SectionHeading, Reveal, GradientText, Eyebrow, Counter, SmartImage } from '@/components/ui';
import ServiceCard from '@/components/ServiceCard';
import { ProcessSection, FAQSection, CTASection } from '@/components/sections';
import { services } from '@/data/services';
import { img } from '@/config/site';

const words = ['Websites', 'Mobile Apps', 'AI Solutions', 'Brands', 'Growth'];

const tech = ['Next.js', 'React', 'Flutter', 'Node.js', 'OpenAI', 'Claude', 'Figma', 'Shopify', 'WordPress', 'Firebase', 'AWS', 'Google Ads', 'Meta Ads', 'Premiere Pro', 'After Effects', 'GA4'];

const why = [
  { icon: AutoAwesomeRoundedIcon, title: 'AI-first thinking', text: 'We bring automation and intelligence into everything we build, giving you an edge over competitors.' },
  { icon: BoltRoundedIcon, title: 'Fast turnaround', text: 'Agile sprints and clear milestones mean you launch sooner without cutting corners.' },
  { icon: DevicesRoundedIcon, title: 'Mobile-first & responsive', text: 'Pixel-perfect experiences on every screen size, browser and device.' },
  { icon: HandshakeRoundedIcon, title: 'Transparent pricing', text: 'Clear proposals, no hidden costs and regular progress updates.' },
  { icon: SupportAgentRoundedIcon, title: 'Dedicated support', text: 'A single point of contact and ongoing support long after launch.' },
  { icon: VerifiedRoundedIcon, title: 'Quality guaranteed', text: 'Code reviews, testing and QA checks on every single deliverable.' },
];

const faqs = [
  { q: 'What services does AIVORA Technologies offer?', a: 'We offer web development, mobile app development, AI integrations, graphic design, video editing, social media management and full-funnel digital marketing including SEO and paid ads.' },
  { q: 'Do you work with startups and small businesses?', a: 'Yes! We work with startups, small businesses and enterprises alike, and tailor packages to fit your stage and budget.' },
  { q: 'How do I get a quote?', a: 'Fill in the contact form with a few details about your project. We will respond within 24 hours with next steps and a free consultation.' },
  { q: 'Can you handle everything under one roof?', a: 'Absolutely. From brand identity and website to app, AI automation and marketing — one team, one strategy, consistent results.' },
];

export default function HomeView() {
  return (
    <>
      <Hero />
      <Marquee />

      {/* Services */}
      <Section id="services">
        <SectionHeading
          eyebrow="What we do"
          title="Everything your brand needs to"
          highlight="grow digitally"
          subtitle="Seven specialised services, one integrated team. Pick what you need — or let us handle it all."
        />
        <Grid container spacing={3.5}>
          {services.map((s, i) => (
            <Grid key={s.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <Reveal delay={(i % 3) * 0.1}>
                <ServiceCard service={s} index={i} />
              </Reveal>
            </Grid>
          ))}
          <Grid size={{ xs: 12, sm: 6, md: 8 }}>
            <Reveal delay={0.2}>
              <Box
                sx={{
                  height: '100%',
                  minHeight: 260,
                  borderRadius: 5,
                  p: { xs: 4, md: 5 },
                  position: 'relative',
                  overflow: 'hidden',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  background: `linear-gradient(120deg, rgba(4,80,160,.95), rgba(10,127,217,.85)), url(${img('photo-1451187580459-43490279c0fa', 1000)}) center/cover`,
                }}
              >
                <Typography variant="h3" sx={{ color: '#fff' }}>Not sure where to start?</Typography>
                <Typography sx={{ mt: 1.5, opacity: 0.9, maxWidth: 520 }}>
                  Book a free consultation. We&apos;ll audit your current digital presence and recommend the right mix of services for your goals.
                </Typography>
                <Box sx={{ mt: 3 }}>
                  <Button component={Link} href="/contact/" size="large" endIcon={<ArrowForwardRoundedIcon />} sx={{ bgcolor: '#fff', color: '#0450A0', '&:hover': { bgcolor: '#EAF6FF' } }}>
                    Book free consultation
                  </Button>
                </Box>
              </Box>
            </Reveal>
          </Grid>
        </Grid>
      </Section>

      {/* About teaser + stats */}
      <Section alt>
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Reveal x={-40} y={0}>
              <Box sx={{ position: 'relative', pr: { md: 4 }, pb: { xs: 4, md: 6 } }}>
                <SmartImage src={img('photo-1522071820081-009f0129c71c', 1000)} alt="AIVORA team collaborating" ratio="4 / 3.4" sx={{ borderRadius: 6 }} />
                <Box
                  sx={{
                    position: 'absolute',
                    right: { xs: 12, md: 0 },
                    bottom: 0,
                    width: { xs: '52%', md: '48%' },
                    border: '6px solid',
                    borderColor: 'background.default',
                    borderRadius: 5,
                    overflow: 'hidden',
                    animation: 'float 7s ease-in-out infinite',
                  }}
                >
                  <SmartImage src={img('photo-1531297484001-80022131f5a1', 600)} alt="Technology workspace" ratio="1 / 1" />
                </Box>
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: 12, md: -20 },
                    top: 24,
                    px: 2.5,
                    py: 1.8,
                    borderRadius: 4,
                    bgcolor: 'background.paper',
                    boxShadow: '0 20px 40px -15px rgba(4,80,160,.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                  }}
                >
                  <Box sx={{ width: 42, height: 42, borderRadius: 2.5, display: 'grid', placeItems: 'center', color: '#fff', background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)' }}>
                    <TrendingUpRoundedIcon />
                  </Box>
                  <Box>
                    <Typography fontWeight={800} lineHeight={1.2}>Growth-focused</Typography>
                    <Typography variant="caption" color="text.secondary">Strategy · Design · Tech</Typography>
                  </Box>
                </Box>
              </Box>
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Reveal x={40} y={0}>
              <Eyebrow>Who we are</Eyebrow>
              <Typography variant="h2" sx={{ mt: 2 }}>
                A digital partner that helps you <GradientText>think beyond</GradientText>
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2.5 }}>
                AIVORA Technologies blends engineering, creativity and artificial intelligence to build digital products and campaigns that actually move the needle. We act as an extension of your team — strategic, responsive and obsessed with quality.
              </Typography>
              <Stack spacing={1.5} sx={{ mt: 3 }}>
                {['End-to-end: strategy, design, development & marketing', 'Modern tech stack built for speed and scale', 'Dedicated project manager for every client'].map((t) => (
                  <Stack key={t} direction="row" spacing={1.5} alignItems="center">
                    <CheckCircleRoundedIcon color="primary" />
                    <Typography fontWeight={500}>{t}</Typography>
                  </Stack>
                ))}
              </Stack>
              <Button component={Link} href="/about/" variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon />} sx={{ mt: 4 }}>
                More about us
              </Button>
            </Reveal>
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mt: { xs: 6, md: 10 } }}>
          {[
            { n: 7, s: '', l: 'Core services under one roof' },
            { n: 24, s: 'h', l: 'Response time on every enquiry' },
            { n: 100, s: '%', l: 'Custom-built, no cookie-cutter templates' },
            { n: 360, s: '°', l: 'Digital solutions from idea to growth' },
          ].map((st, i) => (
            <Grid key={st.l} size={{ xs: 6, md: 3 }}>
              <Reveal delay={i * 0.1}>
                <Box sx={{ textAlign: 'center', p: { xs: 2.5, md: 3.5 }, borderRadius: 5, bgcolor: 'background.paper', border: 1, borderColor: 'divider', height: '100%' }}>
                  <Typography variant="h2" component="p">
                    <GradientText>
                      <Counter to={st.n} suffix={st.s} />
                    </GradientText>
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 1, fontSize: { xs: 13, md: 15 } }}>{st.l}</Typography>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Section>

      {/* Why choose us */}
      <Section>
        <SectionHeading eyebrow="Why AIVORA" title="Why brands choose to" highlight="work with us" subtitle="We combine the agility of a startup with the discipline of an enterprise team." />
        <Grid container spacing={3}>
          {why.map((w, i) => (
            <Grid key={w.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Reveal delay={(i % 3) * 0.1}>
                <Box
                  sx={{
                    height: '100%',
                    p: 4,
                    borderRadius: 5,
                    border: 1,
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all .35s',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(135deg,#0450A0,#0A7FD9 60%,#22C3F7)',
                      opacity: 0,
                      transition: 'opacity .35s',
                    },
                    '& > *': { position: 'relative' },
                    '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 30px 60px -25px rgba(10,127,217,.6)' },
                    '&:hover::before': { opacity: 1 },
                    '&:hover .t, &:hover .d': { color: '#fff' },
                    '&:hover .i': { bgcolor: 'rgba(255,255,255,.18)', color: '#fff' },
                  }}
                >
                  <Box className="i" sx={{ width: 56, height: 56, borderRadius: 3, display: 'grid', placeItems: 'center', bgcolor: 'rgba(34,195,247,.12)', color: 'primary.main', transition: 'all .35s' }}>
                    <w.icon />
                  </Box>
                  <Typography className="t" variant="h5" sx={{ mt: 3, transition: 'color .35s' }}>{w.title}</Typography>
                  <Typography className="d" color="text.secondary" sx={{ mt: 1, transition: 'color .35s' }}>{w.text}</Typography>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Section>

      <ProcessSection />
      <FAQSection faqs={faqs} />
      <CTASection />
    </>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  // Wait for the preloader only on the very first page load
  const [d] = useState(() => (typeof window !== 'undefined' && window.__aivoraBooted ? 0 : 1.6));
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <Box component="section" sx={{ position: 'relative', minHeight: { md: '100vh' }, display: 'flex', alignItems: 'center', pt: { xs: 15, md: 14 }, pb: { xs: 8, md: 10 }, overflow: 'hidden' }}>
      <HeroBackground />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Grid container spacing={{ xs: 7, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6.5 }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] }}>
              <Eyebrow>✦ Digital · Creative · AI Studio</Eyebrow>
              <Typography variant="h1" sx={{ mt: 3 }}>
                We build smarter
                <Box component="span" sx={{ display: 'block', position: 'relative', height: '1.15em', overflow: 'hidden' }}>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={words[i]}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      style={{ display: 'inline-block', position: 'absolute', left: 0, whiteSpace: 'nowrap' }}
                    >
                      <GradientText>{words[i]}</GradientText>
                    </motion.span>
                  </AnimatePresence>
                </Box>
                that think beyond.
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 3, maxWidth: 540, fontSize: { md: '1.2rem' } }}>
                AIVORA Technologies is your partner for web & app development, AI integrations, design, video and digital marketing — everything you need to launch, scale and stand out.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4.5 }}>
                <Button component={Link} href="/contact/" variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon />}>
                  Start a project
                </Button>
                <Button component={Link} href="/services/" variant="outlined" size="large" startIcon={<PlayArrowRoundedIcon />} sx={{ borderWidth: 2, '&:hover': { borderWidth: 2 } }}>
                  Explore services
                </Button>
              </Stack>
              <Stack direction="row" spacing={{ xs: 2, sm: 4 }} sx={{ mt: 5 }} flexWrap="wrap" useFlexGap>
                {['Free consultation', 'Reply within 24h', 'Transparent pricing'].map((t) => (
                  <Stack key={t} direction="row" spacing={0.8} alignItems="center">
                    <CheckCircleRoundedIcon sx={{ fontSize: 18, color: 'secondary.main' }} />
                    <Typography variant="body2" fontWeight={600} color="text.secondary">{t}</Typography>
                  </Stack>
                ))}
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 5.5 }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: d + 0.2, ease: [0.22, 1, 0.36, 1] }}>
              <Box sx={{ position: 'relative', maxWidth: 520, mx: 'auto', px: { xs: 2, sm: 4 } }}>
                <Box sx={{ position: 'absolute', inset: '8% 0', borderRadius: '50%', border: '2px dashed rgba(34,195,247,.35)', animation: 'spin-slow 40s linear infinite' }} />
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: '42% 58% 55% 45% / 45% 45% 55% 55%',
                    overflow: 'hidden',
                    boxShadow: '0 40px 80px -30px rgba(4,80,160,.6)',
                    border: '8px solid',
                    borderColor: 'background.paper',
                  }}
                >
                  <SmartImage src={img('photo-1677442136019-21780ecad995', 900)} alt="Abstract AI visual" ratio="1 / 1" />
                </Box>
                <FloatCard sx={{ top: '8%', left: { xs: -4, sm: -20 } }} delay="0s" icon={<AutoAwesomeRoundedIcon />} title="AI Powered" sub="Smart automation" />
                <FloatCard sx={{ bottom: '12%', right: { xs: -4, sm: -16 } }} delay="-3s" icon={<TrendingUpRoundedIcon />} title="Growth Ready" sub="SEO · Ads · Social" />
                <FloatCard sx={{ bottom: '-2%', left: { xs: 8, sm: 10 } }} delay="-1.5s" icon={<DevicesRoundedIcon />} title="Web & App" sub="Built to scale" />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function FloatCard({ sx, icon, title, sub, delay }) {
  return (
    <Box
      sx={(theme) => ({
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        px: { xs: 1.5, sm: 2 },
        py: { xs: 1, sm: 1.5 },
        borderRadius: 4,
        bgcolor: 'rgba(255,255,255,.85)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,.6)',
        boxShadow: '0 20px 40px -15px rgba(4,80,160,.45)',
        animation: 'float 6s ease-in-out infinite',
        animationDelay: delay,
        ...theme.applyStyles('dark', { bgcolor: 'rgba(11,22,38,.85)', borderColor: 'rgba(43,166,243,.25)' }),
        ...sx,
      })}
    >
      <Box sx={{ width: { xs: 34, sm: 40 }, height: { xs: 34, sm: 40 }, borderRadius: 2.5, display: 'grid', placeItems: 'center', color: '#fff', background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)', '& svg': { fontSize: { xs: 18, sm: 22 } } }}>
        {icon}
      </Box>
      <Box>
        <Typography fontWeight={800} fontSize={{ xs: 13, sm: 15 }} lineHeight={1.2}>{title}</Typography>
        <Typography variant="caption" color="text.secondary" sx={{ fontSize: { xs: 11, sm: 12 } }}>{sub}</Typography>
      </Box>
    </Box>
  );
}

function Marquee() {
  const row = [...tech, ...tech];
  return (
    <Box
      sx={(theme) => ({
        py: 3.5,
        borderBlock: '1px solid',
        borderColor: 'divider',
        bgcolor: 'rgba(34,195,247,.05)',
        overflow: 'hidden',
        maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
      })}
    >
      <Box sx={{ display: 'flex', width: 'max-content', animation: 'marquee 40s linear infinite', '&:hover': { animationPlayState: 'paused' } }}>
        {row.map((t, idx) => (
          <Stack key={idx} direction="row" alignItems="center" spacing={1.5} sx={{ px: { xs: 2.5, md: 4 } }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)' }} />
            <Typography sx={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: { xs: 17, md: 20 }, whiteSpace: 'nowrap', color: 'text.secondary' }}>{t}</Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  );
}
