/** Non-text facts about projects. All descriptions live in the locale files under projects.items.<id>. */
export interface Project {
  id: 'studyhub' | 'bank' | 'signtext' | 'university';
  stack: string[];
  status: 'completed' | 'inProgress';
  team: boolean;
  /** Repository URL; null → the GitHub profile is linked instead */
  repo: string | null;
  /** Related course id from data/subjects.ts */
  course?: 'webdev' | 'introml' | 'oop';
  /** Shape of the decorative loss curve (purely visual) */
  curve: number;
}

export const PROJECTS: Project[] = [
  {
    id: 'studyhub',
    stack: ['Angular 17', 'Django REST Framework', 'JWT', 'SQLite / PostgreSQL', 'Postman'],
    status: 'completed',
    team: true,
    repo: 'https://github.com/Pyrobyte06L/KBTU_Study_Hub',
    course: 'webdev',
    curve: 0.6,
  },
  {
    id: 'bank',
    stack: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'Seaborn'],
    status: 'completed',
    team: false,
    repo: 'https://github.com/Pyrobyte06L/BankMarketingML',
    course: 'introml',
    curve: 0.35,
  },
  {
    id: 'signtext',
    stack: ['Python', 'OpenCV', 'MediaPipe Tasks', 'PyTorch', 'TorchVision'],
    status: 'inProgress',
    team: false,
    repo: 'https://github.com/Pyrobyte06L/HandTrackingProject',
    curve: 0.8,
  },
  {
    id: 'university',
    stack: ['Java', 'OOP', 'Design Patterns', 'UML'],
    status: 'completed',
    team: true,
    repo: 'https://github.com/stetat/oop-final-project',
    course: 'oop',
    curve: 0.5,
  },
];

/** Technology names only; descriptive phrases live in the locale files (review R-08). */
export const INTERNSHIP = {
  stack: ['C++'],
  stackKeys: ['bst', 'viz3d'] as const,
};
