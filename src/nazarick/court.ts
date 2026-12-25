export const court = [
  { label: 'About', model: 'consul', url: '/portfolio#about', tint: '#342d4b' },
  {
    label: 'Tech Stack',
    model: 'strategist',
    url: '/portfolio#skills',
    tint: '#653720',
  },
  { label: 'Projects', model: 'warden', url: '/projects', tint: '#254d75' },
  {
    label: 'Experience',
    model: 'duchess',
    url: '/portfolio#capabilities',
    tint: '#731132',
  },
  {
    label: 'Contact',
    model: 'herald',
    url: '/portfolio#contact',
    tint: '#73521f',
  },
];
export const member = (label: string) =>
  court.find((item) => item.label === label) ?? court[2];
