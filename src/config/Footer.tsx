export const footerConfig = {
  developer: 'SULTAN',
  tagline: 'Full-Stack & AI Engineer · India',
  description:
    'Full-stack & AI engineer. Building scalable web products, AI agents, and reliable backend systems.',
  copyright: 'All rights reserved.',
  company: {
    label: 'Parsona',
    href: 'https://parsona.live',
  },
  whatsapp: {
    label: 'WhatsApp',
    href: 'https://wa.me/919507374902?text=Hi%20Sultan%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.',
    number: '+91 9507374902',
  },
  exploreLinks: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Skills', href: '/#skills' },
  ],
  connectLinks: [
    {
      label: 'Hire Me',
      href: '/contact',
      icon: 'dot' as const,
      external: false,
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/919507374902?text=Hi%20Sultan%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.',
      icon: 'whatsapp' as const,
      external: true,
      ariaLabel: 'Message on WhatsApp +91 9507374902',
    },
    {
      label: 'View Resume',
      href: '/resume',
      icon: 'resume' as const,
      external: false,
    },
    {
      label: 'Contact',
      href: '/contact',
      icon: 'contact' as const,
      external: false,
    },
  ],
};
