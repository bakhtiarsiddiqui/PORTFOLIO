export const court = [
  { label: 'About', model: 'consul', url: '/about', tint: '#342d4b' },
  {
    label: 'Tech Stack',
    model: 'strategist',
    url: '/skills',
    tint: '#653720',
  },
  { label: 'Projects', model: 'warden', url: '/projects', tint: '#254d75' },
  {
    label: 'Experience',
    model: 'duchess',
    url: '/experience',
    tint: '#731132',
  },
  {
    label: 'Contact',
    model: 'herald',
    url: '/contact',
    tint: '#73521f',
  },
];
export const member = (label: string) =>
  court.find((item) => item.label === label) ?? court[2];

export const titles: Record<string, string> = {
  consul: 'Royal Archives',
  warden: 'Hall of Conquests',
  strategist: 'Arcane Laboratory',
  duchess: 'Chronicle Chamber',
  herald: 'Royal Court',
};
