'use client';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { PageHero, Section, SectionHeading, Reveal, SmartImage } from '@/components/ui';
import ServiceCard from '@/components/ServiceCard';
import ServiceIcon from '@/components/ServiceIcon';
import { ProcessSection, CTASection } from '@/components/sections';
import { services } from '@/data/services';

export default function ServicesView() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Digital solutions that"
        highlight="drive growth"
        subtitle="From code to content to campaigns — explore the services that help brands launch faster, look sharper and grow smarter."
        crumbs={[{ label: 'Services' }]}
      />

      <Section sx={{ pt: { xs: 2, md: 4 } }}>
        <Grid container spacing={3.5}>
          {services.map((s, i) => (
            <Grid key={s.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <Reveal delay={(i % 3) * 0.1}>
                <ServiceCard service={s} index={i} />
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Section>

      {/* Alternating deep-dive rows */}
      <Section alt>
        <SectionHeading eyebrow="In detail" title="A closer look at" highlight="what we deliver" />
        <Stack spacing={{ xs: 10, md: 14 }}>
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <Grid key={s.slug} container spacing={{ xs: 4, md: 8 }} alignItems="center" direction={{ xs: 'column-reverse', md: flip ? 'row-reverse' : 'row' }}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Reveal x={flip ? 40 : -40} y={0}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', color: '#fff', background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)' }}>
                        <ServiceIcon name={s.icon} />
                      </Box>
                      <Typography color="primary.main" fontWeight={800} letterSpacing="0.1em" fontSize={13}>
                        SERVICE {String(i + 1).padStart(2, '0')}
                      </Typography>
                    </Stack>
                    <Typography variant="h3" sx={{ mt: 2.5 }}>{s.title}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1.5 }}>{s.overview}</Typography>
                    <Grid container spacing={1.5} sx={{ mt: 2.5 }}>
                      {s.features.map((f) => (
                        <Grid key={f.title} size={{ xs: 12, sm: 6 }}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Box sx={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(34,195,247,.15)', color: 'primary.main', flexShrink: 0 }}>
                              <CheckRoundedIcon sx={{ fontSize: 15 }} />
                            </Box>
                            <Typography fontWeight={600} fontSize={15}>{f.title}</Typography>
                          </Stack>
                        </Grid>
                      ))}
                    </Grid>
                    <Button component={Link} href={`/services/${s.slug}/`} variant="contained" endIcon={<ArrowForwardRoundedIcon />} sx={{ mt: 4 }}>
                      Learn more
                    </Button>
                  </Reveal>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }} sx={{ width: '100%' }}>
                  <Reveal x={flip ? -40 : 40} y={0}>
                    <Box sx={{ position: 'relative', '&:hover img': { transform: 'scale(1.05)' } }}>
                      <Box sx={{ position: 'absolute', inset: 0, transform: flip ? 'rotate(-3deg)' : 'rotate(3deg)', borderRadius: 6, background: 'linear-gradient(135deg,#22C3F7,#0450A0)', opacity: 0.25 }} />
                      <SmartImage src={s.image} alt={s.title} ratio="4 / 3" sx={{ borderRadius: 6, position: 'relative' }} />
                    </Box>
                  </Reveal>
                </Grid>
              </Grid>
            );
          })}
        </Stack>
      </Section>

      <ProcessSection alt={false} />
      <CTASection />
    </>
  );
}
