'use client';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import FlagRoundedIcon from '@mui/icons-material/FlagRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import DiamondRoundedIcon from '@mui/icons-material/DiamondRounded';
import LightbulbRoundedIcon from '@mui/icons-material/LightbulbRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import { PageHero, Section, SectionHeading, Reveal, GradientText, Eyebrow, SmartImage, Counter } from '@/components/ui';
import { ProcessSection, CTASection } from '@/components/sections';
import ServiceIcon from '@/components/ServiceIcon';
import { services } from '@/data/services';
import { img } from '@/config/site';

const values = [
  { icon: LightbulbRoundedIcon, title: 'Innovation', text: 'We explore new ideas and technologies — especially AI — to give our clients a head start.' },
  { icon: GroupsRoundedIcon, title: 'Partnership', text: 'Your goals become our goals. We collaborate closely and communicate openly.' },
  { icon: ShieldRoundedIcon, title: 'Integrity', text: 'Honest advice, transparent pricing and work we are proud to put our name on.' },
  { icon: EmojiEventsRoundedIcon, title: 'Excellence', text: 'Craftsmanship in every pixel, every line of code and every campaign.' },
];

export default function AboutView() {
  return (
    <>
      <PageHero
        eyebrow="About AIVORA"
        title="We help ambitious brands"
        highlight="think beyond"
        subtitle="AIVORA Technologies is a creative-tech studio uniting developers, designers, editors and marketers to build digital experiences that drive real growth."
        crumbs={[{ label: 'About Us' }]}
      />

      {/* Story */}
      <Section>
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Reveal x={-40} y={0}>
              <Box sx={{ position: 'relative' }}>
                <SmartImage src={img('photo-1776248783518-400b6d0da64c', 1000)} alt="Team together in a conference room" ratio="5 / 4" sx={{ borderRadius: 6 }} />
                <Box
                  sx={{
                    position: { xs: 'relative', sm: 'absolute' },
                    right: { sm: -24 },
                    bottom: { sm: -32 },
                    mt: { xs: -6, sm: 0 },
                    mx: { xs: 'auto', sm: 0 },
                    width: { xs: '70%', sm: 230 },
                    borderRadius: 5,
                    overflow: 'hidden',
                    bgcolor: '#fff',
                    boxShadow: '0 25px 50px -20px rgba(4,80,160,.5)',
                    border: '6px solid',
                    borderColor: 'background.default',
                    animation: 'float 7s ease-in-out infinite',
                  }}
                >
                  <Box component="img" src="/images/logo-full.jpg" alt="AIVORA Technologies logo" sx={{ width: '100%', transform: 'scale(1.35)' }} />
                </Box>
              </Box>
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Reveal x={40} y={0}>
              <Eyebrow>Our story</Eyebrow>
              <Typography variant="h2" sx={{ mt: 2 }}>
                Born from a belief that technology should <GradientText>empower everyone</GradientText>
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2.5 }}>
                AIVORA was founded with a simple idea: businesses of every size deserve access to world-class digital talent and the power of artificial intelligence. Too often, companies juggle separate agencies for websites, apps, design and marketing — and lose time, money and consistency along the way.
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2 }}>
                We brought it all under one roof. Today our team partners with startups, local businesses and growing enterprises to design, build and market products that people love — always with an eye on what&apos;s next.
              </Typography>
              <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1} sx={{ mt: 3 }}>
                {services.map((s) => (
                  <Chip key={s.slug} icon={<ServiceIcon name={s.icon} sx={{ fontSize: 16 }} />} label={s.title} variant="outlined" color="primary" />
                ))}
              </Stack>
            </Reveal>
          </Grid>
        </Grid>
      </Section>

      {/* Mission / Vision */}
      <Section alt>
        <Grid container spacing={3}>
          {[
            { icon: FlagRoundedIcon, t: 'Our Mission', d: 'To empower businesses with innovative, AI-driven digital solutions that simplify operations, elevate brands and accelerate growth — delivered with honesty, speed and care.' },
            { icon: VisibilityRoundedIcon, t: 'Our Vision', d: 'To become the most trusted technology and creative partner for brands that want to think beyond the ordinary and lead their industries into the future.' },
            { icon: DiamondRoundedIcon, t: 'Our Promise', d: 'Every project gets senior attention, clear communication and measurable outcomes. If it carries the AIVORA name, it is built to perform.' },
          ].map((c, i) => (
            <Grid key={c.t} size={{ xs: 12, md: 4 }}>
              <Reveal delay={i * 0.12}>
                <Box
                  sx={{
                    height: '100%',
                    p: { xs: 4, md: 5 },
                    borderRadius: 6,
                    bgcolor: 'background.paper',
                    border: 1,
                    borderColor: 'divider',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'transform .35s',
                    '&:hover': { transform: 'translateY(-6px)' },
                  }}
                >
                  <Box sx={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,195,247,.25), transparent 70%)' }} />
                  <Box sx={{ width: 60, height: 60, borderRadius: 3, display: 'grid', placeItems: 'center', color: '#fff', background: 'linear-gradient(135deg,#22C3F7,#0A7FD9 60%,#0450A0)' }}>
                    <c.icon />
                  </Box>
                  <Typography variant="h4" sx={{ mt: 3 }}>{c.t}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1.5 }}>{c.d}</Typography>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeading eyebrow="Our values" title="The principles that" highlight="guide everything" subtitle="Our culture is built on four core values that shape how we work with clients and with each other." />
        <Grid container spacing={3}>
          {values.map((v, i) => (
            <Grid key={v.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <Reveal delay={i * 0.1}>
                <Box sx={{ textAlign: 'center', p: 4, height: '100%', borderRadius: 5, border: 1, borderColor: 'divider', transition: 'all .35s', '&:hover': { borderColor: 'primary.light', boxShadow: '0 25px 50px -25px rgba(10,127,217,.5)' }, '&:hover .ic': { transform: 'rotate(-8deg) scale(1.1)' } }}>
                  <Box className="ic" sx={{ width: 72, height: 72, mx: 'auto', borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'rgba(34,195,247,.12)', color: 'primary.main', transition: 'transform .35s', '& svg': { fontSize: 32 } }}>
                    <v.icon />
                  </Box>
                  <Typography variant="h5" sx={{ mt: 3 }}>{v.title}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>{v.text}</Typography>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Section>

      {/* Image band with stats */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          py: { xs: 9, md: 12 },
          color: '#fff',
          background: `linear-gradient(120deg, rgba(4,80,160,.94), rgba(10,127,217,.86)), url(${img('photo-1568992687947-868a62a9f521', 1600)}) center/cover fixed`,
        }}
      >
        <Box sx={{ maxWidth: 1152, mx: 'auto', px: 3 }}>
          <Grid container spacing={4}>
            {[
              { n: 8, s: '+', l: 'Business services' },
              { n: 4, s: '', l: 'Step proven process' },
              { n: 24, s: 'h', l: 'Enquiry response' },
              { n: 100, s: '%', l: 'Commitment to quality' },
            ].map((st, i) => (
              <Grid key={st.l} size={{ xs: 6, md: 3 }}>
                <Reveal delay={i * 0.1}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h2" component="p" sx={{ color: '#fff' }}>
                      <Counter to={st.n} suffix={st.s} />
                    </Typography>
                    <Typography sx={{ opacity: 0.85, mt: 0.5 }}>{st.l}</Typography>
                  </Box>
                </Reveal>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      <ProcessSection alt={false} />
      <CTASection title="Let's build something great together" />
    </>
  );
}
