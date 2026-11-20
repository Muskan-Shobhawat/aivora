export const siteConfig = {
  name: 'AIVORA Technologies',
  shortName: 'AIVORA',
  tagline: 'Think beyond',
  description:
    'AIVORA Technologies is a full-service digital studio delivering web & app development, AI integrations, design, video and growth marketing for ambitious brands.',
  // Form submissions are delivered to this inbox (no backend required).
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@aivoratechnologies.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '',
  location: 'Serving clients worldwide',
  hours: 'Mon – Sat, 10:00 AM – 7:00 PM',
  socials: {
    linkedin: '#',
    instagram: '#',
    facebook: '#',
    x: '#',
  },
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Services', href: '/services/', hasMenu: true },
  { label: 'Contact Us', href: '/contact/' },
];

export const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
