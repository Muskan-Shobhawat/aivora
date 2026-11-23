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
import HeadsetMicRoundedIcon from '@mui/icons-material/HeadsetMicRounded';
import { AnimatePresence, motion } from 'framer-motion';
import { HeroBackground, Section, SectionHeading, Reveal, GradientText, Eyebrow, Counter, SmartImage } from '@/components/ui';
import ServiceCard from '@/components/ServiceCard';
import { ProcessSection, FAQSection, CTASection } from '@/components/sections';
import { services } from '@/data/services';
import { clients } from '@/data/clients';
import { img, pexels } from '@/config/site';

const words = ['Websites', 'Mobile Apps', 'AI Solutions', 'BPO Teams', 'Brands', 'Growth'];

const tech = ['Next.js', 'React', 'Flutter', 'Node.js', 'OpenAI', 'Claude', 'Figma', 'Shopify', 'WordPress', 'Firebase', 'AWS', 'Google Ads', 'Meta Ads', 'Premiere Pro', 'After Effects', 'GA4', 'Zendesk', 'Freshdesk', 'Zoho CRM'];

const why = [
  { icon: AutoAwesomeRoundedIcon, title: 'AI-first thinking', text: 'We bring automation and intelligence into everything we build, giving you an edge over competitors.' },
  { icon: BoltRoundedIcon, title: 'Fast turnaround', text: 'Agile sprints and clear milestones mean you launch sooner without cutting corners.' },
  { icon: DevicesRoundedIcon, title: 'Mobile-first & responsive', text: 'Pixel-perfect experiences on every screen size, browser and device.' },
  { icon: HandshakeRoundedIcon, title: 'Transparent pricing', text: 'Clear proposals, no hidden costs and regular progress updates.' },
  { icon: SupportAgentRoundedIcon, title: 'Dedicated support', text: 'A single point of contact and ongoing support long after launch.' },
  { icon: VerifiedRoundedIcon, title: 'Quality guaranteed', text: 'Code reviews, testing and QA checks on every single deliverable.' },
];

const bpoPoints = [
  'Inbound & outbound customer support',
  'Telecalling & lead generation',
  'Back-office & data entry',
  'Technical helpdesk',
  'SLAs, QA audits & daily reports',
  'NDA-backed data security',
];

const faqs = [
  { q: 'What services does AIVORA Technologies offer?', a: 'We offer web development, mobile app development, AI integrations, graphic design, video editing, social media management, full-funnel digital marketing including SEO and paid ads, and BPO services such as customer support, telecalling and back-office operations.' },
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
          subtitle="Eight specialised services, one integrated team. Pick what you need — or let us handle it all."
        />
        <Grid container spacing={3.5}>
          {services.map((s, i) => (
            <Grid key={s.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <Reveal delay={(i % 3) * 0.1}>
                <ServiceCard service={s} index={i} />
              </Reveal>
            </Grid>
          ))}
          <Grid size={{ xs: 12, md: 4 }}>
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

      <BpoSpotlight />

      {/* About teaser + stats */}
      <Section alt>
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Reveal x={-40} y={0}>
              <Box sx={{ position: 'relative', pr: { md: 4 }, pb: { xs: 4, md: 6 } }}>
                <SmartImage src={img('photo-1781246212288-7fa538344718', 1000)} alt="Team collaborating around a conference table" ratio="4 / 3.4" sx={{ borderRadius: 6 }} />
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
                  <SmartImage src={pexels(31786661, 600)} alt="Colleagues working together on a laptop" ratio="1 / 1" />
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
            { n: 8, s: '', l: 'Core services under one roof' },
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

      <ClientsSection />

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
              <Eyebrow>✦ Digital · Creative · AI · BPO</Eyebrow>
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
                AIVORA Technologies is your partner for web & app development, AI integrations, design, video, digital marketing and BPO services — everything you need to launch, scale and stand out.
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
                  <SmartImage src={pexels(8837758, 900)} alt="Professional working on a laptop in a modern office" ratio="1 / 1" />
                </Box>
                <FloatCard sx={{ top: '8%', left: { xs: -4, sm: -20 } }} delay="0s" icon={<AutoAwesomeRoundedIcon />} title="AI Powered" sub="Smart automation" />
                <FloatCard sx={{ bottom: '12%', right: { xs: -4, sm: -16 } }} delay="-3s" icon={<TrendingUpRoundedIcon />} title="Growth Ready" sub="SEO · Ads · Social" />
                <FloatCard sx={{ bottom: '-2%', left: { xs: 8, sm: 10 } }} delay="-1.5s" icon={<DevicesRoundedIcon />} title="Web & App" sub="Built to scale" />
                <FloatCard sx={{ top: '-3%', right: { xs: 0, sm: 8 } }} delay="-4.5s" icon={<HeadsetMicRoundedIcon />} title="BPO Support" sub="Calls · Chat · Back-office" />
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

function BpoSpotlight() {
  return (
    <Section id="bpo" sx={{ pt: { xs: 0, md: 0 } }}>
      <Box
        sx={{
          position: 'relative',
          borderRadius: { xs: 5, md: 7 },
          overflow: 'hidden',
          color: '#fff',
          background: 'linear-gradient(135deg,#03315F 0%,#0450A0 45%,#0A7FD9 100%)',
          boxShadow: '0 40px 80px -40px rgba(4,80,160,.8)',
        }}
      >
        <Box aria-hidden sx={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', right: -120, top: -160, background: 'radial-gradient(circle, rgba(34,195,247,.45), transparent 70%)' }} />
        <Grid container alignItems="stretch">
          <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 4, sm: 6, md: 7 }, position: 'relative' }}>
            <Reveal>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ display: 'inline-flex', px: 1.5, py: 0.6, borderRadius: 99, bgcolor: 'rgba(255,255,255,.14)', border: '1px solid rgba(255,255,255,.25)' }}>
                <HeadsetMicRoundedIcon sx={{ fontSize: 16 }} />
                <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase' }}>New · BPO Services</Typography>
              </Stack>
              <Typography variant="h2" sx={{ mt: 2.5, color: '#fff' }}>
                Your extended team for support &amp; operations
              </Typography>
              <Typography sx={{ mt: 2, opacity: 0.88, fontSize: { md: '1.1rem' }, maxWidth: 520 }}>
                Outsource customer support, telecalling and back-office work to a trained AIVORA team — with clear SLAs, quality checks and transparent reporting, so you can focus on growth.
              </Typography>
              <Grid container spacing={1.5} sx={{ mt: 3.5 }}>
                {bpoPoints.map((p) => (
                  <Grid key={p} size={{ xs: 12, sm: 6 }}>
                    <Stack direction="row" spacing={1} alignItems="flex-start">
                      <CheckCircleRoundedIcon sx={{ fontSize: 20, color: '#7FE0FF', mt: '2px' }} />
                      <Typography fontWeight={600} fontSize={15}>{p}</Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4.5 }}>
                <Button component={Link} href="/services/bpo-services/" size="large" endIcon={<ArrowForwardRoundedIcon />} sx={{ bgcolor: '#fff', color: '#0450A0', '&:hover': { bgcolor: '#EAF6FF' } }}>
                  Explore BPO services
                </Button>
                <Button component={Link} href="/contact/" size="large" variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.6)', borderWidth: 2, '&:hover': { borderWidth: 2, borderColor: '#fff', bgcolor: 'rgba(255,255,255,.08)' } }}>
                  Get a quote
                </Button>
              </Stack>
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} sx={{ position: 'relative', minHeight: { xs: 260, md: 'auto' } }}>
            <Box
              role="img"
              aria-label="Customer support executive with a headset at her desk"
              sx={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(90deg, rgba(4,80,160,.55), transparent 45%), url(${pexels(8866740, 1000)}) center/cover`,
              }}
            />
          </Grid>
        </Grid>
      </Box>
    </Section>
  );
}

function ClientsSection() {
  const loop = [...clients, ...clients];
  return (
    <Section maxWidth="xl">
      <SectionHeading
        eyebrow="Our clients"
        title="Trusted by businesses that"
        highlight="think beyond"
        subtitle="Brands we're proud to have partnered with — from identity and design to growth."
      />
      <Reveal>
        <Box
          sx={{
            overflow: 'hidden',
            py: 2,
            maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
            '@media (prefers-reduced-motion: reduce)': { overflowX: 'auto' },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              width: 'max-content',
              animation: `marquee ${clients.length * 3.5}s linear infinite`,
              '&:hover': { animationPlayState: 'paused' },
              '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
            }}
          >
            {loop.map((c, i) => {
              const dup = i >= clients.length;
              return (
                <Box key={c.name + i} aria-hidden={dup || undefined} sx={{ flexShrink: 0, px: { xs: 1, md: 1.5 } }}>
                  <Box
                    {...(c.url && { component: 'a', href: c.url, target: '_blank', rel: 'noopener noreferrer', tabIndex: dup ? -1 : undefined })}
                    title={c.name}
                    sx={{
                      position: 'relative',
                      display: 'grid',
                      placeItems: 'center',
                      width: { xs: 140, sm: 170, md: 200 },
                      aspectRatio: '1 / 1',
                      overflow: 'hidden',
                      borderRadius: 4,
                      border: 1,
                      borderColor: 'divider',
                      bgcolor: 'background.paper',
                      textDecoration: 'none',
                      transition: 'transform .3s, box-shadow .3s, border-color .3s',
                      '& img': { transition: 'transform .5s ease' },
                      '&:hover': { transform: 'translateY(-6px)', borderColor: 'primary.main', boxShadow: '0 20px 40px -20px rgba(10,127,217,.6)' },
                      '&:hover img': { transform: 'scale(1.06)' },
                    }}
                  >
                    {c.logo ? (
                      <Box component="img" src={c.logo} alt={dup ? '' : `${c.name} logo`} loading="lazy" draggable={false} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <Typography sx={{ px: 2, fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: { xs: 16, md: 19 }, textAlign: 'center', color: 'text.secondary' }}>{c.name}</Typography>
                    )}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Reveal>
    </Section>
  );
}
