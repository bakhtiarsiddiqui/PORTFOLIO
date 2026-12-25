type Project = {
  name: string;
  subtitle: string;
  stack: string;
  summary: string;
  details: string;
  source?: string;
};

export const projects: Project[] = [
  {
    name: 'SandeshVani',
    subtitle: 'Multilingual campaign operations',
    stack: 'React · Python · PostgreSQL',
    source: 'https://github.com/bakhtiarsiddiqui/SandeshVani',
    summary: 'A platform for drafting, reviewing and distributing multilingual public-awareness campaigns.',
    details: 'Campaign workflows include audience segmentation, AI-assisted content and approval governance.',
  },
  {
    name: 'InfraImpact',
    subtitle: 'Geospatial impact exploration',
    stack: 'JavaScript · MapLibre GL',
    summary: 'An interactive workspace for exploring infrastructure impacts on a map.',
    details: 'The Atlas combines scenario controls, contextual map layers and analysis panels for comparing impact patterns.',
  },
  {
    name: 'Chargeback Sentinel',
    subtitle: 'Chargeback analysis',
    stack: 'JavaScript · Express · Python',
    source: 'https://github.com/bakhtiarsiddiqui/chargeback-sentinel',
    summary: 'A project focused on reviewing and responding to payment chargebacks.',
    details: 'An Express service coordinates transaction-risk assessment and evidence verification with a Python scoring service.',
  },
];
