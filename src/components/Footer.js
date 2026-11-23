'use client';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid2';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import XIcon from '@mui/icons-material/X';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import Logo from './Logo';
import { siteConfig, navLinks } from '@/config/site';
import { services } from '@/data/services';

const socials = [
  { icon: LinkedInIcon, href: siteConfig.socials.linkedin, label: 'LinkedIn' },
  { icon: InstagramIcon, href: siteConfig.socials.instagram, label: 'Instagram' },
  { icon: FacebookRoundedIcon, href: siteConfig.socials.facebook, label: 'Facebook' },
  { icon: XIcon, href: siteConfig.socials.x, label: 'X' },
];

const linkSx = {
  color: 'text.secondary',
  textDecoration: 'none',
  fontSize: 15,
  transition: 'color .2s, padding .2s',
  '&:hover': { color: 'primary.main', pl: 0.5 },
};

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={(theme) => ({
        position: 'relative',
        mt: 0,
        pt: { xs: 8, md: 10 },
        pb: 4,
        bgcolor: '#EEF5FD',
        borderTop: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
        ...theme.applyStyles('dark', { bgcolor: '#040A13' }),
      })}
    >
      <Box sx={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', right: -140, top: -160, background: 'radial-gradient(circle, rgba(34,195,247,.18), transparent 70%)' }} />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Grid container spacing={{ xs: 5, md: 4 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Logo size={44} />
            <Typography color="text.secondary" sx={{ mt: 2.5, maxWidth: 340 }}>
              A full-service digital studio helping brands design, build and grow with technology and AI. <b>Think beyond.</b>
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
              {socials.map(({ icon: Icon, href, label }) => (
                <IconButton
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    border: 1,
                    borderColor: 'divider',
                    color: 'primary.main',
                    transition: 'all .25s',
                    '&:hover': { color: '#fff', background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)', transform: 'translateY(-3px)' },
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="h6" gutterBottom>Company</Typography>
            <Stack spacing={1.2} sx={{ mt: 2 }}>
              {navLinks.map((l) => (
                <Box key={l.href} component={Link} href={l.href} sx={linkSx}>{l.label}</Box>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, md: 3 }}>
            <Typography variant="h6" gutterBottom>Services</Typography>
            <Stack spacing={1.2} sx={{ mt: 2 }}>
              {services.map((s) => (
                <Box key={s.slug} component={Link} href={`/services/${s.slug}/`} sx={linkSx}>{s.title}</Box>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="h6" gutterBottom>Get in touch</Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <ContactLine icon={<MailOutlineRoundedIcon fontSize="small" />} href={`mailto:${siteConfig.email}`} text={siteConfig.email} />
              {siteConfig.phone && (
                <ContactLine icon={<PhoneRoundedIcon fontSize="small" />} href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} text={siteConfig.phone} />
              )}
              <ContactLine icon={<LocationOnRoundedIcon fontSize="small" />} href={siteConfig.mapUrl} text={siteConfig.address} />
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 5 }} />
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" spacing={1}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Crafted with passion · <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>Think beyond</Box>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

function ContactLine({ icon, text, href }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Box sx={{ width: 36, height: 36, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'action.selected', color: 'primary.main', flexShrink: 0 }}>
        {icon}
      </Box>
      {href ? (
        <Box component="a" href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} sx={{ ...linkSx, wordBreak: 'break-word' }}>{text}</Box>
      ) : (
        <Typography color="text.secondary" fontSize={15}>{text}</Typography>
      )}
    </Stack>
  );
}
