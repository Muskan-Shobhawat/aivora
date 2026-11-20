'use client';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import ServiceIcon from './ServiceIcon';
import { SmartImage } from './ui';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <Card
      component={Link}
      href={`/services/${service.slug}/`}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        textDecoration: 'none',
        position: 'relative',
        transition: 'transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s, border-color .4s',
        '&:hover': {
          transform: 'translateY(-8px)',
          borderColor: 'primary.light',
          boxShadow: '0 30px 60px -25px rgba(10,127,217,.45)',
        },
        '&:hover img': { transform: 'scale(1.08)' },
        '&:hover .arrow': { transform: 'rotate(45deg)', background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)', color: '#fff' },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <SmartImage src={service.image.replace('w=1200', 'w=700')} alt={service.title} ratio="16 / 10" />
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(4,20,40,.55))' }} />
        <Box
          sx={{
            position: 'absolute',
            left: 20,
            bottom: -24,
            width: 54,
            height: 54,
            borderRadius: 3,
            display: 'grid',
            placeItems: 'center',
            color: '#fff',
            background: 'linear-gradient(135deg,#22C3F7,#0A7FD9 60%,#0450A0)',
            boxShadow: '0 12px 24px -8px rgba(10,127,217,.7)',
          }}
        >
          <ServiceIcon name={service.icon} />
        </Box>
        <Typography
          sx={{ position: 'absolute', top: 14, right: 18, color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 14, opacity: 0.85 }}
        >
          {String(index + 1).padStart(2, '0')}
        </Typography>
      </Box>
      <Box sx={{ p: 3, pt: 5, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h5" color="text.primary">{service.title}</Typography>
        <Typography color="text.secondary" sx={{ mt: 1, flexGrow: 1 }}>{service.short}</Typography>
        <Box sx={{ mt: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography fontWeight={700} color="primary.main" fontSize={15}>Explore service</Typography>
          <Box
            className="arrow"
            sx={{ width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', border: 1, borderColor: 'divider', color: 'primary.main', transition: 'all .35s' }}
          >
            <ArrowOutwardRoundedIcon fontSize="small" />
          </Box>
        </Box>
      </Box>
    </Card>
  );
}
