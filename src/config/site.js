export const siteConfig = {
  name: 'AIVORA Technologies',
  shortName: 'AIVORA',
  tagline: 'Think beyond',
  description:
    'AIVORA Technologies is a full-service digital studio delivering web & app development, AI integrations, design, video, growth marketing and BPO services for ambitious brands.',
  // Form submissions are delivered to this inbox (no backend required).
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'technologiesaivora@gmail.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 8741850493',
  whatsapp: '918741850493',
  address: 'Office No. 214, 4-C, Riddhi Siddhi Complex, Madhuban, Udaipur (Rajasthan)',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Riddhi Siddhi Complex, Madhuban, Udaipur, Rajasthan'),
  hours: 'Mon – Sat, 10:00 AM – 7:00 PM',
  socials: {
    instagram: 'https://www.instagram.com/aivoraglobaltech',
    facebook: 'https://www.facebook.com/share/1EHJiN1ZSf/',
    threads: 'https://www.threads.com/@aivoraglobaltech',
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

/** Pexels photo by numeric id (free Pexels license). */
export const pexels = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
