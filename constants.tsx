
import { Concept } from './types';

export const CONCEPTS: Concept[] = [
  {
    id: 'dna-replication',
    name: 'DNA Replication',
    subject: 'Biology',
    description: 'The biological process of producing two identical replicas of DNA from one original DNA molecule.',
    difficulty: 'Intermediate',
    simulationType: 'dna'
  },
  {
    id: 'atomic-structure',
    name: 'Atomic Structure',
    subject: 'Physics',
    description: 'The structure of an atom, comprising a nucleus in which protons and neutrons are present.',
    difficulty: 'Beginner',
    simulationType: 'atomic'
  },
  {
    id: 'molecular-bonds',
    name: 'Molecular Bonding',
    subject: 'Chemistry',
    description: 'How atoms combine to form molecules through covalent and ionic bonds.',
    difficulty: 'Advanced',
    simulationType: 'molecular'
  },
  {
    id: 'photosynthesis',
    name: 'Photosynthesis',
    subject: 'Biology',
    description: 'The process by which green plants and some other organisms use sunlight to synthesize foods.',
    difficulty: 'Beginner',
    simulationType: 'photosynthesis'
  },
  {
    id: 'ecosystem-dynamics',
    name: 'Ecosystem Dynamics',
    subject: 'Biology',
    description: 'The study of how ecosystems change over time through energy flow and nutrient cycling.',
    difficulty: 'Intermediate',
    simulationType: 'ecosystem'
  }
];

export const UI_COLORS = {
  Biology: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  Chemistry: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
  Physics: 'text-sky-400 border-sky-400/30 bg-sky-400/10',
  Beginner: 'bg-green-500/20 text-green-400',
  Intermediate: 'bg-yellow-500/20 text-yellow-400',
  Advanced: 'bg-red-500/20 text-red-400',
};
