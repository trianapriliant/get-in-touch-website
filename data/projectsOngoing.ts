export type WorkInProgress = {
  id: number;
  title: string;
  descriptor: string;
  status: string;
  description: string;
  tone: 'mint' | 'violet' | 'amber' | 'blue' | 'rose' | 'lime' | 'pixel';
};

export const ongoingProjectsData: WorkInProgress[] = [
  {
    id: 1,
    title: 'Hazel',
    descriptor: 'English learning app',
    status: 'In development',
    description: 'A focused mobile experience for building English skills through approachable, everyday learning.',
    tone: 'violet',
  },
  {
    id: 2,
    title: 'Medicat',
    descriptor: 'Medication app',
    status: 'In development',
    description: 'A medication companion designed to make routines, schedules, and important reminders easier to follow.',
    tone: 'blue',
  },
  {
    id: 3,
    title: 'Parallel',
    descriptor: 'Multi-timer app',
    status: 'In development',
    description: 'A flexible multi-timer for running several activities side by side without losing context.',
    tone: 'amber',
  },
];

export const microProjectsData: WorkInProgress[] = [
  {
    id: 4,
    title: 'Translate Bar',
    descriptor: 'macOS menu bar utility',
    status: 'Micro project',
    description: 'Quick translation access that stays close without interrupting the current workflow.',
    tone: 'mint',
  },
  {
    id: 5,
    title: 'KaraokeBee',
    descriptor: 'Lyrics menu bar app',
    status: 'Micro project',
    description: 'A small macOS menu bar companion for following karaoke lyrics while music plays.',
    tone: 'rose',
  },
  {
    id: 6,
    title: 'PomoBar',
    descriptor: 'Pomodoro menu bar timer',
    status: 'Micro project',
    description: 'A quiet focus timer designed to live in the macOS menu bar and stay out of the way.',
    tone: 'lime',
  },
  {
    id: 7,
    title: 'Kirana Grove',
    descriptor: 'Pixel game experiment',
    status: 'Micro project',
    description: 'A playful pixel-game experiment exploring atmosphere, movement, and small interactive worlds.',
    tone: 'pixel',
  },
];
