export interface NavItem {
  label: string;
  href: string;
}

export const navbarConfig = {
  logo: {
    src: '/assets/logo.png',
    alt: 'logo',
    width: 100,
    height: 100,
  },
  navItems: [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'About Me',
      href: '/#about',
    },
    {
      label: 'Projects',
      href: '/#projects',
    },
    {
      label: 'Experience',
      href: '/#experience',
    },
    {
      label: 'Resume',
      href: '/resume',
    },
  ] as NavItem[],
};
