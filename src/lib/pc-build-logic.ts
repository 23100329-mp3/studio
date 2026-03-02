export type ComponentType = 'CPU' | 'GPU' | 'RAM' | 'Storage' | 'Motherboard' | 'PSU';

export interface Component {
  name: string;
  type: ComponentType;
}

export type PCTier = 'Entry-Level' | 'Mid-Range' | 'High-End' | 'Under Budget';

export interface PCBuild {
  tier: PCTier;
  description: string;
  estimatedCost: number;
  components: Component[];
}

export const BUILDS: Record<Exclude<PCTier, 'Under Budget'>, PCBuild> = {
  'Entry-Level': {
    tier: 'Entry-Level',
    description: 'Perfect for office work, school projects, and light gaming.',
    estimatedCost: 20000,
    components: [
      { name: 'AMD Ryzen 3 3200G', type: 'CPU' },
      { name: 'Integrated Radeon Vega 8', type: 'GPU' },
      { name: '8GB DDR4 3200MHz', type: 'RAM' },
      { name: '240GB SATA SSD', type: 'Storage' },
      { name: 'A320M Motherboard', type: 'Motherboard' },
      { name: '500W 80+ White PSU', type: 'PSU' },
    ],
  },
  'Mid-Range': {
    tier: 'Mid-Range',
    description: 'Great for programming, multitasking, and 1080p gaming.',
    estimatedCost: 40000,
    components: [
      { name: 'AMD Ryzen 5 5600', type: 'CPU' },
      { name: 'NVIDIA GTX 1660 Super', type: 'GPU' },
      { name: '16GB DDR4 3600MHz', type: 'RAM' },
      { name: '500GB NVMe M.2 SSD', type: 'Storage' },
      { name: 'B550M Motherboard', type: 'Motherboard' },
      { name: '550W 80+ Bronze PSU', type: 'PSU' },
    ],
  },
  'High-End': {
    tier: 'High-End',
    description: 'A powerhouse for heavy gaming, video editing, and rendering.',
    estimatedCost: 65000,
    components: [
      { name: 'AMD Ryzen 7 5800X', type: 'CPU' },
      { name: 'NVIDIA RTX 3060 12GB', type: 'GPU' },
      { name: '32GB DDR4 3600MHz', type: 'RAM' },
      { name: '1TB NVMe Gen4 SSD', type: 'Storage' },
      { name: 'X570 Motherboard', type: 'Motherboard' },
      { name: '650W 80+ Gold PSU', type: 'PSU' },
    ],
  },
};

export function calculateBudget(salary: number, allocation: number): number {
  return salary * (allocation / 100);
}

export function determineTier(budget: number): PCTier {
  if (budget < 15000) return 'Under Budget';
  if (budget < 25000) return 'Entry-Level';
  if (budget < 50000) return 'Mid-Range';
  return 'High-End';
}