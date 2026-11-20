'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import ServiceIcon from './ServiceIcon';
import { navLinks } from '@/config/site';
import { services } from '@/data/services';

const norm = (p) => (p || '/').replace(/\/+$/, '') || '/';

export default function Navbar() {
  const pathname = norm(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href) => {
    const h = norm(href);
    return h === '/' ? pathname === '/' : pathname.startsWith(h);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={(theme) => ({
          bgcolor: scrolled ? 'rgba(255,255,255,0.78)' : 'transparent',
          backdropFilter: scrolled ? 'saturate(180%) blur(16px)' : 'none',
          borderBottom: '1px solid',
          borderColor: scrolled ? 'divider' : 'transparent',
          color: 'text.primary',
          transition: 'all .3s ease',
          ...theme.applyStyles('dark', { bgcolor: scrolled ? 'rgba(5,12,23,0.75)' : 'transparent' }),
        })}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: scrolled ? 70 : 84 }, transition: 'min-height .3s ease', gap: 2 }}>
            <Logo size={42} />
            <Box sx={{ flexGrow: 1 }} />

            {/* Desktop nav */}
            <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
              {navLinks.map((link) =>
                link.hasMenu ? (
                  <Box
                    key={link.href}
                    sx={{
                      position: 'relative',
                      '&:hover .mega, &:focus-within .mega': { opacity: 1, visibility: 'visible', transform: 'translate(-50%, 0)' },
                      '&:hover .chev': { transform: 'rotate(180deg)' },
                    }}
                  >
                    <NavButton href={link.href} active={isActive(link.href)} endIcon={<ExpandMoreRoundedIcon className="chev" sx={{ transition: 'transform .25s' }} />}>
                      {link.label}
                    </NavButton>
                    <Box
                      className="mega"
                      sx={(theme) => ({
                        position: 'absolute',
                        top: '100%',
                        left: '50%',
                        pt: 1.5,
                        opacity: 0,
                        visibility: 'hidden',
                        transform: 'translate(-50%, 10px)',
                        transition: 'all .25s ease',
                        width: 640,
                      })}
                    >
                      <Box
                        sx={(theme) => ({
                          p: 2,
                          borderRadius: 4,
                          bgcolor: 'background.paper',
                          border: '1px solid',
                          borderColor: 'divider',
                          boxShadow: '0 30px 60px -20px rgba(4,80,160,.35)',
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: 0.5,
                        })}
                      >
                        {services.map((s) => (
                          <Box
                            key={s.slug}
                            component={Link}
                            href={`/services/${s.slug}/`}
                            sx={{
                              display: 'flex',
                              gap: 1.5,
                              p: 1.5,
                              borderRadius: 3,
                              textDecoration: 'none',
                              color: 'text.primary',
                              transition: 'background .2s',
                              '&:hover': { bgcolor: 'action.hover' },
                              '&:hover .ic': { background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)', color: '#fff' },
                            }}
                          >
                            <Box
                              className="ic"
                              sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: 2.5, display: 'grid', placeItems: 'center', bgcolor: 'action.selected', color: 'primary.main', transition: 'all .2s' }}
                            >
                              <ServiceIcon name={s.icon} fontSize="small" />
                            </Box>
                            <Box>
                              <Typography variant="subtitle2" fontWeight={700}>{s.title}</Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.4 }}>
                                {s.short}
                              </Typography>
                            </Box>
                          </Box>
                        ))}
                        <Box
                          component={Link}
                          href="/services/"
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 1,
                            p: 1.5,
                            borderRadius: 3,
                            textDecoration: 'none',
                            fontWeight: 700,
                            color: '#fff',
                            background: 'linear-gradient(135deg,#22C3F7,#0A7FD9)',
                          }}
                        >
                          View all services <ArrowForwardRoundedIcon fontSize="small" />
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                ) : (
                  <NavButton key={link.href} href={link.href} active={isActive(link.href)}>
                    {link.label}
                  </NavButton>
                )
              )}
            </Box>

            <ThemeToggle />
            <Button component={Link} href="/contact/" variant="contained" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              Get a Quote
            </Button>
            <IconButton onClick={() => setOpen(true)} aria-label="Open menu" sx={{ display: { md: 'none' }, border: 1, borderColor: 'divider' }}>
              <MenuRoundedIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: 'min(88vw, 360px)', bgcolor: 'background.default' } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Logo size={36} />
          <IconButton onClick={() => setOpen(false)} aria-label="Close menu">
            <CloseRoundedIcon />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ px: 1.5, py: 2 }}>
          {navLinks.map((link) =>
            link.hasMenu ? (
              <Box key={link.href}>
                <ListItemButton onClick={() => setServicesOpen((v) => !v)} sx={{ borderRadius: 2 }} selected={isActive(link.href)}>
                  <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 600 }} />
                  <ExpandMoreRoundedIcon sx={{ transform: servicesOpen ? 'rotate(180deg)' : 'none', transition: '.25s' }} />
                </ListItemButton>
                <Collapse in={servicesOpen} timeout="auto">
                  <List disablePadding sx={{ pl: 1 }}>
                    <ListItemButton component={Link} href="/services/" sx={{ borderRadius: 2 }}>
                      <ListItemText primary="All Services" primaryTypographyProps={{ fontWeight: 600, color: 'primary.main', fontSize: 14 }} />
                    </ListItemButton>
                    {services.map((s) => (
                      <ListItemButton key={s.slug} component={Link} href={`/services/${s.slug}/`} selected={isActive(`/services/${s.slug}`)} sx={{ borderRadius: 2 }}>
                        <ListItemIcon sx={{ minWidth: 36, color: 'primary.main' }}>
                          <ServiceIcon name={s.icon} fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary={s.title} primaryTypographyProps={{ fontSize: 14 }} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              </Box>
            ) : (
              <ListItemButton key={link.href} component={Link} href={link.href} selected={isActive(link.href)} sx={{ borderRadius: 2 }}>
                <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 600 }} />
              </ListItemButton>
            )
          )}
        </List>
        <Box sx={{ p: 2, mt: 'auto' }}>
          <Button component={Link} href="/contact/" variant="contained" fullWidth size="large">
            Get a Free Quote
          </Button>
        </Box>
      </Drawer>
    </>
  );
}

function NavButton({ href, active, children, ...props }) {
  return (
    <Button
      component={Link}
      href={href}
      color="inherit"
      {...props}
      sx={{
        position: 'relative',
        fontWeight: 600,
        px: 2,
        color: active ? 'primary.main' : 'text.primary',
        '&::after': {
          content: '""',
          position: 'absolute',
          left: '50%',
          bottom: 4,
          height: 3,
          width: active ? 18 : 0,
          borderRadius: 3,
          transform: 'translateX(-50%)',
          background: 'linear-gradient(90deg,#22C3F7,#0A7FD9)',
          transition: 'width .3s ease',
        },
        '&:hover': { bgcolor: 'transparent', color: 'primary.main' },
        '&:hover::after': { width: 18 },
      }}
    >
      {children}
    </Button>
  );
}
