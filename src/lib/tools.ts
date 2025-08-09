import {
  type LucideIcon,
  LayoutTemplate,
  FileText,
  Palette,
  Code,
  Sigma,
  HeartPulse,
  BookOpen,
  Share2,
  Lock,
  FileCog,
  FileJson,
  Calculator,
  BrainCircuit,
  CalendarClock,
  KeyRound,
  FileCheck,
  Heart,
} from 'lucide-react';

export interface Tool {
  name: string;
  description: string;
  path: string;
  icon: LucideIcon;
  category: string;
  isPopular?: boolean;
}

export interface ToolCategory {
  name:string;
  tools: Tool[];
  icon: LucideIcon;
}

export const toolCategories: ToolCategory[] = [
  {
    name: 'Productivity',
    icon: LayoutTemplate,
    tools: [
      {
        name: 'Resume/Biodata Maker',
        description: 'Build a professional resume with our templates.',
        path: '/tools/resume-builder',
        icon: FileText,
        category: 'Productivity',
        isPopular: true,
      },
    ],
  },
  {
    name: 'Design',
    icon: Palette,
    tools: [
      {
        name: 'Color Palette Generator',
        description: 'Create beautiful color palettes for your projects.',
        path: '/tools/color-palette-generator',
        icon: Palette,
        category: 'Design',
        isPopular: true,
      },
    ],
  },
  {
    name: 'Development',
    icon: Code,
    tools: [
      {
        name: 'Code Formatter',
        description: 'Format your code snippets beautifully.',
        path: '/tools/code-formatter',
        icon: FileJson,
        category: 'Development',
      },
    ],
  },
  {
    name: 'Financial',
    icon: Sigma,
    tools: [
      {
        name: 'Loan Calculator',
        description: 'Calculate your loan payments and interest.',
        path: '/tools/loan-calculator',
        icon: Calculator,
        category: 'Financial',
      },
    ],
  },
  {
    name: 'Health & Fitness',
    icon: HeartPulse,
    tools: [
       {
        name: 'BMI Calculator',
        description: 'Calculate your Body Mass Index.',
        path: '/tools/bmi-calculator',
        icon: Heart,
        category: 'Health & Fitness',
      },
    ],
  },
  {
    name: 'Education',
    icon: BookOpen,
    tools: [
       {
        name: 'Flashcard Maker',
        description: 'Create and study with your own flashcards.',
        path: '/tools/flashcard-maker',
        icon: BrainCircuit,
        category: 'Education',
      },
    ],
  },
  {
    name: 'Social Media',
    icon: Share2,
    tools: [
      {
        name: 'Post Scheduler',
        description: 'Schedule your social media posts in advance.',
        path: '/tools/post-scheduler',
        icon: CalendarClock,
        category: 'Social Media',
      },
    ],
  },
  {
    name: 'Privacy & Security',
    icon: Lock,
    tools: [
      {
        name: 'Password Generator',
        description: 'Generate strong and secure passwords.',
        path: '/tools/password-generator',
        icon: KeyRound,
        category: 'Privacy & Security',
      },
    ],
  },
  {
    name: 'File Converters',
    icon: FileCog,
    tools: [
      {
        name: 'Markdown to HTML',
        description: 'Convert Markdown text to HTML.',
        path: '/tools/markdown-to-html',
        icon: FileCheck,
        category: 'File Converters',
      },
    ],
  },
];

export const allTools: Tool[] = toolCategories.flatMap(category => category.tools);
export const popularTools = allTools.filter(tool => tool.isPopular);