'use client';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import DrawRoundedIcon from '@mui/icons-material/DrawRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import { Section, SectionHeading, Reveal } from './ui';
import { LogoMark } from './Logo';

const steps = [
  { icon: SearchRoundedIcon, title: 'Discover', text: 'We dive into your goals, audience and competitors to define a clear strategy and scope.' },
  { icon: DrawRoundedIcon, title: 'Design', text: 'Wireframes, visuals and prototypes you can review and refine before we build.' },
  { icon: TerminalRoundedIcon, title: 'Develop', text: 'Agile sprints with regular demos — you see progress every step of the way.' },
  { icon: RocketLaunchRoundedIcon, title: 'Launch & Grow', text: 'We launch, measure and keep optimising so results compound over time.' },
];

export function ProcessSection({ alt = true }) {
  return (
    <Section alt={alt}>
      <SectionHeading eyebrow="How we work" title="A simple process," highlight="remarkable results" subtitle="A transparent, collaborative workflow that keeps you in control from kickoff to launch — and beyond." />
      <Grid container spacing={3}>
        {steps.map((s, i) => (
          <Grid key={s.title} size={{ xs: 12, sm: 6, md: 3 }}>
            <Reveal delay={i * 0.12}>
              <Box
                sx={{
                  position: 'relative',
                  height: '100%',
                  p: 3.5,
                  borderRadius: 5,
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: 'divider',
                  transition: 'all .35s',
                  '&:hover': { transform: 'translateY(-6px)', borderColor: 'primary.light' },
                  '&:hover .num': { opacity: 0.5 },
                }}
              >
                <Typography
                  className="num"
                  sx={{
                    position: 'absolute',
                    top: 12,
                    right: 20,
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: 56,
                    lineHeight: 1,
                    color: 'transparent',
                    WebkitTextStroke: '1.5px #22C3F7',
                    opacity: 0.25,
                    transition: 'opacity .3s',
                  }}
                >
                  0{i + 1}
                </Typography>
                <Box sx={{ width: 56, height: 56, borderRadius: 3, display: 'grid', placeItems: 'center', color: '#fff', background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)' }}>
                  <s.icon />
                </Box>
                <Typography variant="h5" sx={{ mt: 3 }}>{s.title}</Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>{s.text}</Typography>
              </Box>
            </Reveal>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}

export function FAQSection({ faqs, title = 'Frequently asked', highlight = 'questions', alt = false }) {
  return (
    <Section alt={alt} maxWidth="md">
      <SectionHeading eyebrow="FAQ" title={title} highlight={highlight} />
      {faqs.map((f, i) => (
        <Reveal key={f.q} delay={i * 0.06} style={{ height: 'auto' }}>
          <Accordion disableGutters defaultExpanded={i === 0}>
            <AccordionSummary
              expandIcon={<AddRoundedIcon color="primary" />}
              sx={{ px: 3, py: 1, '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'rotate(45deg)' } }}
            >
              <Typography fontWeight={700}>{f.q}</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
              <Typography color="text.secondary">{f.a}</Typography>
            </AccordionDetails>
          </Accordion>
        </Reveal>
      ))}
    </Section>
  );
}

export function CTASection({ title = 'Ready to think beyond?', subtitle = 'Tell us about your project and get a free consultation and quote within 24 hours.' }) {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, px: 2 }}>
      <Reveal scale={0.96}>
        <Box
          sx={{
            position: 'relative',
            maxWidth: 1152,
            mx: 'auto',
            borderRadius: { xs: 5, md: 8 },
            overflow: 'hidden',
            px: { xs: 3, sm: 6, md: 10 },
            py: { xs: 7, md: 10 },
            color: '#fff',
            background: 'linear-gradient(120deg,#0450A0 0%,#0A7FD9 50%,#22C3F7 100%)',
            boxShadow: '0 40px 80px -30px rgba(4,80,160,.6)',
          }}
        >
          <Box sx={{ position: 'absolute', right: { xs: -60, md: 40 }, top: '50%', transform: 'translateY(-50%)', opacity: 0.16, animation: 'float 6s ease-in-out infinite' }}>
            <Box sx={{ filter: 'brightness(0) invert(1)' }}>
              <LogoMark size={320} />
            </Box>
          </Box>
          <Box sx={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', left: -100, bottom: -150, border: '50px solid rgba(255,255,255,.07)' }} />
          <Box sx={{ position: 'relative', maxWidth: 620 }}>
            <Typography variant="h2" sx={{ color: '#fff' }}>{title}</Typography>
            <Typography sx={{ mt: 2, fontSize: '1.15rem', opacity: 0.9 }}>{subtitle}</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
              <Button
                component={Link}
                href="/contact/"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{ bgcolor: '#fff', color: '#0450A0', '&:hover': { bgcolor: '#EAF6FF', transform: 'translateY(-2px)' }, transition: 'all .25s' }}
              >
                Start your project
              </Button>
              <Button component={Link} href="/services/" size="large" variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.6)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,.1)' } }}>
                Explore services
              </Button>
            </Stack>
          </Box>
        </Box>
      </Reveal>
    </Box>
  );
}
