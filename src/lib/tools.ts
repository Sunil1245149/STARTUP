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
  name: string;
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
    tools: [],
  },
  {
    name: 'Development',
    icon: Code,
    tools: [],
  },
  {
    name: 'Financial',
    icon: Sigma,
    tools: [],
  },
  {
    name: 'Health & Fitness',
    icon: HeartPulse,
    tools: [],
  },
  {
    name: 'Education',
    icon: BookOpen,
    tools: [],
  },
  {
    name: 'Social Media',
    icon: Share2,
    tools: [],
  },
  {
    name: 'Privacy & Security',
    icon: Lock,
    tools: [],
  },
  {
    name: 'File Converters',
    icon: FileCog,
    tools: [],
  },
];

export const allTools: Tool[] = toolCategories.flatMap(category => category.tools);
export const popularTools = allTools.filter(tool => tool.isPopular);
