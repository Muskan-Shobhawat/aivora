'use client';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { PageHero, Section, SectionHeading, Reveal, GradientText, Eyebrow, SmartImage } from '@/components/ui';
import { ProcessSection, FAQSection, CTASection } from '@/components/sections';
import ServiceIcon from '@/components/ServiceIcon';
import ServiceCard from '@/components/ServiceCard';
import ContactForm from '@/components/ContactForm';
import { services, getService } from '@/data/services';

export default function ServiceDetailView({ slug }) {
  const s = getService(slug);
  const idx = services.findIndex((x) => x.slug === slug);
  const related = [1, 2, 3].map((o) => services[(idx + o) % services.length]);

  return (
    <>
      <PageHero
        eyebrow={s.title}
        title={s.tagline}
        subtitle={s.short}
        image={s.image}
        crumbs={[{ label: 'Services', href: '/services/' }, { label: s.title }]}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 4 }}>
          <Button href="#quote" variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon />}>
            Get a free quote
          </Button>
          <Button component={Link} href="/services/" variant="outlined" size="large" startIcon={<ArrowBackRoundedIcon />}>
            All services
          </Button>
        </Stack>
      </PageHero>

      {/* Overview */}
      <Section sx={{ pt: { xs: 2, md: 4 } }}>
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Reveal x={-40} y={0}>
              <Box sx={{ position: 'relative', pb: { xs: 0, sm: 6 } }}>
                <SmartImage src={s.image} alt={s.title} ratio="4 / 3" sx={{ borderRadius: 6, width: { xs: '100%', sm: '85%' } }} />
                <Box
                  sx={{
                    display: { xs: 'none', sm: 'block' },
                    position: 'absolute',
                    right: 0,
                    bottom: 0,
                    width: '50%',
                    borderRadius: 5,
                    overflow: 'hidden',
                    border: '6px solid',
                    borderColor: 'background.default',
                    boxShadow: '0 30px 60px -25px rgba(4,80,160,.55)',
                    animation: 'float 7s ease-in-out infinite',
                  }}
                >
                  <SmartImage src={s.gallery} alt={`${s.title} example`} ratio="1 / 1" />
                </Box>
                <Box
                  sx={{
                    position: 'absolute',
                    top: 20,
                    left: 20,
                    width: 64,
                    height: 64,
                    borderRadius: 4,
                    display: 'grid',
                    placeItems: 'center',
                    color: '#fff',
                    background: 'linear-gradient(135deg,#22C3F7,#0A7FD9 60%,#0450A0)',
                    boxShadow: '0 15px 30px -10px rgba(10,127,217,.8)',
                    '& svg': { fontSize: 30 },
                  }}
                >
                  <ServiceIcon name={s.icon} />
                </Box>
              </Box>
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Reveal x={40} y={0}>
              <Eyebrow>Overview</Eyebrow>
              <Typography variant="h2" sx={{ mt: 2 }}>
                {s.title} <GradientText>by AIVORA</GradientText>
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2.5 }}>{s.overview}</Typography>
              <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>What you get</Typography>
              <Stack spacing={1.5}>
                {s.deliverables.map((d) => (
                  <Stack key={d} direction="row" spacing={1.5} alignItems="flex-start">
                    <CheckCircleRoundedIcon color="primary" sx={{ mt: 0.2 }} />
                    <Typography fontWeight={500}>{d}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Reveal>
          </Grid>
        </Grid>
      </Section>

      {/* Features */}
      <Section alt>
        <SectionHeading eyebrow="Capabilities" title="What's included in" highlight={s.title} />
        <Grid container spacing={3}>
          {s.features.map((f, i) => (
            <Grid key={f.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Reveal delay={(i % 3) * 0.1}>
                <Card
                  sx={{
                    p: 4,
                    height: '100%',
                    transition: 'all .35s',
                    '&:hover': { transform: 'translateY(-6px)', borderColor: 'primary.light', boxShadow: '0 25px 50px -25px rgba(10,127,217,.5)' },
                    '&:hover .n': { background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)', color: '#fff' },
                  }}
                >
                  <Box className="n" sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', fontWeight: 800, fontFamily: 'var(--font-heading)', bgcolor: 'rgba(34,195,247,.12)', color: 'primary.main', transition: 'all .35s' }}>
                    {String(i + 1).padStart(2, '0')}
                  </Box>
                  <Typography variant="h5" sx={{ mt: 2.5 }}>{f.title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>{f.text}</Typography>
                </Card>
              </Reveal>
            </Grid>
          ))}
        </Grid>

        <Reveal delay={0.1}>
          <Box sx={{ mt: 8, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 2.5 }}>Tools & technologies we use</Typography>
            <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1.2} justifyContent="center">
              {s.tools.map((t) => (
                <Chip key={t} label={t} sx={{ px: 1, height: 38, fontSize: 15, bgcolor: 'background.paper', border: 1, borderColor: 'divider', transition: 'all .25s', '&:hover': { borderColor: 'primary.main', color: 'primary.main', transform: 'translateY(-2px)' } }} />
              ))}
            </Stack>
          </Box>
        </Reveal>
      </Section>

      <ProcessSection alt={false} />

      {/* Quote form */}
      <Section alt id="quote">
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <Reveal x={-30} y={0}>
              <Eyebrow>Get a quote</Eyebrow>
              <Typography variant="h2" sx={{ mt: 2 }}>
                Let&apos;s talk about your <GradientText>{s.title}</GradientText> project
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2 }}>
                Share a few details and we&apos;ll get back within 24 hours with ideas, a timeline and a transparent estimate — no obligation.
              </Typography>
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Reveal x={30} y={0}>
              <Card sx={{ p: { xs: 3, sm: 4, md: 5 }, boxShadow: '0 40px 80px -40px rgba(4,80,160,.45)' }}>
                <ContactForm defaultService={s.title} compact />
              </Card>
            </Reveal>
          </Grid>
        </Grid>
      </Section>

      <FAQSection faqs={s.faqs} />

      <Section alt>
        <SectionHeading eyebrow="Explore more" title="Related" highlight="services" />
        <Grid container spacing={3.5}>
          {related.map((r, i) => (
            <Grid key={r.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <Reveal delay={i * 0.1}>
                <ServiceCard service={r} index={services.indexOf(r)} />
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Section>

      <CTASection />
    </>
  );
}
