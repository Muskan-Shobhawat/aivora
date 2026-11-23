'use client';
import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import { keyframes } from '@mui/material/styles';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { siteConfig } from '@/config/site';

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, .55); }
  70% { box-shadow: 0 0 0 16px rgba(37, 211, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
`;

export default function WhatsAppButton() {
  const message = encodeURIComponent(`Hi ${siteConfig.shortName}, I'd like to know more about your services.`);
  const href = `https://wa.me/${siteConfig.whatsapp}?text=${message}`;

  return (
    <Tooltip title={`Chat on WhatsApp · ${siteConfig.phone}`} placement="left" arrow>
      <Fab
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        sx={{
          position: 'fixed',
          right: { xs: 16, md: 28 },
          bottom: { xs: 16, md: 28 },
          zIndex: 1200,
          color: '#fff',
          bgcolor: '#25D366',
          animation: `${pulse} 2.2s infinite`,
          transition: 'transform .2s ease',
          '&:hover': { bgcolor: '#1EBE5A', transform: 'scale(1.08)' },
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        <WhatsAppIcon sx={{ fontSize: 30 }} />
      </Fab>
    </Tooltip>
  );
}
