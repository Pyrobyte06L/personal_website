/**
 * Skills shown as a 2-D "embedding space". Coordinates are hand-placed (0–100) to form clusters;
 * they illustrate grouping only and do not measure skill level.
 */
export interface SkillCluster {
  id: 'ml' | 'web' | 'lang' | 'tools' | 'human';
  center: [number, number];
  skills: string[];
}

export const SKILL_CLUSTERS: SkillCluster[] = [
  { id: 'ml', center: [27, 30], skills: ['PyTorch', 'TorchVision', 'scikit-learn', 'OpenCV', 'MediaPipe', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn'] },
  { id: 'lang', center: [72, 26], skills: ['Python', 'Java', 'C++', 'C', 'SQL'] },
  { id: 'web', center: [78, 70], skills: ['Angular', 'Django', 'DRF', 'PostgreSQL'] },
  { id: 'tools', center: [44, 76], skills: ['Git', 'Docker', 'Linux', 'Bash', 'Postman'] },
  { id: 'human', center: [12, 78], skills: ['Русский', 'English C1', 'Français B1'] },
];
