'use client';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import { PageHero, Section, Reveal, GradientText } from '@/components/ui';
import { FAQSection } from '@/components/sections';
import ContactForm from '@/components/ContactForm';
import { siteConfig } from '@/config/site';

const faqs = [
  { q: 'How quickly will you respond?', a: 'We reply to every enquiry within 24 hours on working days — usually much sooner.' },
  { q: 'Is the first consultation free?', a: 'Yes. Your first consultation is completely free with no obligation. We will discuss your goals and suggest the best approach.' },
  { q: 'Do you work with international clients?', a: 'Yes, we work with clients worldwide and collaborate smoothly across time zones via video calls, email and chat.' },
];

export default function ContactView() {
  const info = [
    { icon: MailOutlineRoundedIcon, title: 'Email us', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    siteConfig.phone && { icon: PhoneRoundedIcon, title: 'Call us', value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, '')}` },
    { icon: ScheduleRoundedIcon, title: 'Working hours', value: siteConfig.hours },
    { icon: LocationOnRoundedIcon, title: 'Visit us', value: siteConfig.address, href: siteConfig.mapUrl },
  ].filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's start something"
        highlight="extraordinary"
        subtitle="Have a project in mind or just want to explore ideas? Drop us a message — we'd love to hear from you."
        crumbs={[{ label: 'Contact Us' }]}
      />

      <Section sx={{ pt: { xs: 2, md: 4 } }}>
        <Grid container spacing={{ xs: 4, md: 5 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Reveal x={-30} y={0}>
              <Box
                sx={{
                  height: '100%',
                  p: { xs: 4, md: 5 },
                  borderRadius: 6,
                  color: '#fff',
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(150deg,#0450A0 0%,#0A7FD9 60%,#22C3F7 120%)',
                  boxShadow: '0 40px 80px -40px rgba(4,80,160,.7)',
                }}
              >
                <Box sx={{ position: 'absolute', width: 260, height: 260, borderRadius: '50%', right: -90, bottom: -90, border: '40px solid rgba(255,255,255,.08)' }} />
                <Box sx={{ position: 'absolute', width: 120, height: 120, borderRadius: '50%', right: 60, top: -50, background: 'rgba(255,255,255,.08)' }} />
                <Typography variant="h3" sx={{ color: '#fff', position: 'relative' }}>Contact information</Typography>
                <Typography sx={{ mt: 1.5, opacity: 0.85, position: 'relative' }}>
                  Fill out the form and our team will get back to you within 24 hours.
                </Typography>
                <Stack spacing={3} sx={{ mt: 5, position: 'relative' }}>
                  {info.map((it) => (
                    <Stack key={it.title} direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 52, height: 52, borderRadius: 3, display: 'grid', placeItems: 'center', bgcolor: 'rgba(255,255,255,.15)', backdropFilter: 'blur(6px)', flexShrink: 0 }}>
                        <it.icon />
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ opacity: 0.75, fontSize: 14 }}>{it.title}</Typography>
                        {it.href ? (
                          <Box component="a" href={it.href} {...(it.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} sx={{ color: '#fff', fontWeight: 700, textDecoration: 'none', wordBreak: 'break-word', '&:hover': { textDecoration: 'underline' } }}>
                            {it.value}
                          </Box>
                        ) : (
                          <Typography fontWeight={700}>{it.value}</Typography>
                        )}
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Reveal>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Reveal x={30} y={0}>
              <Card sx={{ p: { xs: 3, sm: 4, md: 5 }, height: '100%', boxShadow: '0 40px 80px -40px rgba(4,80,160,.35)' }}>
                <Typography variant="h3">
                  Send us a <GradientText>message</GradientText>
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>
                  Tell us about your project, goals and timeline.
                </Typography>
                <ContactForm />
              </Card>
            </Reveal>
          </Grid>
        </Grid>
      </Section>

      <FAQSection faqs={faqs} alt />
    </>
  );
}
