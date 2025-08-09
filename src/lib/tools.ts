import {
  type LucideIcon,
  LayoutTemplate,
  Palette,
  Code,
  Sigma,
  HeartPulse,
  BookOpen,
  Share2,
  Lock,
  ListTodo,
  Paintbrush,
  FileJson,
  TrendingUp,
  Dumbbell,
  Keyboard,
  Hash,
  ShieldCheck,
  Layers,
  Percent,
  GraduationCap,
  Timer,
  CaseSensitive,
  Calculator,
  Shuffle,
  FileCode,
  Copy,
  FlipHorizontal,
  Shapes,
  QrCode,
  Link,
  Binary,
  BookType,
  Landmark,
  HandCoins,
  TicketPercent,
  Wallet,
  Scale,
  Flame,
  PersonStanding,
  Footprints,
  Instagram,
  Linkedin,
  MessageSquare,
  Twitter,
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
        name: 'To-Do List',
        description: 'A simple and effective task manager.',
        path: '/tools/todo-list',
        icon: ListTodo,
        category: 'Productivity',
        isPopular: true,
      },
      {
        name: 'Word Counter',
        description: 'Count words and characters in your text.',
        path: '/tools/word-counter',
        icon: Calculator,
        category: 'Productivity',
      },
      {
        name: 'Case Converter',
        description: 'Convert text to different cases.',
        path: '/tools/case-converter',
        icon: CaseSensitive,
        category: 'Productivity',
      },
      {
        name: 'Markdown to HTML',
        description: 'Convert Markdown to HTML in real-time.',
        path: '/tools/markdown-to-html',
        icon: FileCode,
        category: 'Productivity',
      },
      {
        name: 'Random Number Generator',
        description: 'Generate random numbers in a range.',
        path: '/tools/random-number-generator',
        icon: Shuffle,
        category: 'Productivity',
      },
    ],
  },
  {
    name: 'Design',
    icon: Palette,
    tools: [
      {
        name: 'Gradient Generator',
        description: 'Create beautiful CSS gradients.',
        path: '/tools/gradient-generator',
        icon: Paintbrush,
        category: 'Design',
        isPopular: true,
      },
       {
        name: 'Color Palette Generator',
        description: 'Generate harmonious color palettes.',
        path: '/tools/color-palette-generator',
        icon: Palette,
        category: 'Design',
      },
      {
        name: 'CSS Shadow Generator',
        description: 'Create and customize box-shadow CSS.',
        path: '/tools/css-shadow-generator',
        icon: Copy,
        category: 'Design',
      },
      {
        name: 'Aspect Ratio Calculator',
        description: 'Calculate dimensions based on aspect ratio.',
        path: '/tools/aspect-ratio-calculator',
        icon: FlipHorizontal,
        category: 'Design',
      },
      {
        name: 'SVG Shape Generator',
        description: 'Generate simple SVG shapes and icons.',
        path: '/tools/svg-shape-generator',
        icon: Shapes,
        category: 'Design',
      },
    ],
  },
  {
    name: 'Development',
    icon: Code,
    tools: [
      {
        name: 'JSON to CSV Converter',
        description: 'Convert JSON data into CSV format.',
        path: '/tools/json-to-csv',
        icon: FileJson,
        category: 'Development',
        isPopular: true,
      },
      {
        name: 'QR Code Generator',
        description: 'Generate a QR code from any text or URL.',
        path: '/tools/qr-code-generator',
        icon: QrCode,
        category: 'Development',
      },
      {
        name: 'URL Encoder / Decoder',
        description: 'Encode and decode strings to be URL-safe.',
        path: '/tools/url-encoder-decoder',
        icon: Link,
        category: 'Development',
      },
      {
        name: 'Base64 Encoder / Decoder',
        description: 'Convert text to and from Base64 encoding.',
        path: '/tools/base64-encoder-decoder',
        icon: Binary,
        category: 'Development',
      },
      {
        name: 'Lorem Ipsum Generator',
        description: 'Generate placeholder text for your mockups.',
        path: '/tools/lorem-ipsum-generator',
        icon: BookType,
        category: 'Development',
      },
    ],
  },
  {
    name: 'Financial',
    icon: Sigma,
    tools: [
       {
        name: 'Investment Calculator',
        description: 'Project investment growth over time.',
        path: '/tools/investment-calculator',
        icon: TrendingUp,
        category: 'Financial',
        isPopular: true,
      },
      {
        name: 'Loan Calculator',
        description: 'Calculate monthly loan payments and total interest.',
        path: '/tools/loan-calculator',
        icon: Landmark,
        category: 'Financial',
      },
      {
        name: 'Tip Calculator',
        description: 'Calculate tips and split bills easily.',
        path: '/tools/tip-calculator',
        icon: HandCoins,
        category: 'Financial',
      },
      {
        name: 'Discount Calculator',
        description: 'Calculate the final price after a discount.',
        path: '/tools/discount-calculator',
        icon: TicketPercent,
        category: 'Financial',
      },
      {
        name: 'Salary Calculator',
        description: 'Convert between different pay frequencies.',
        path: '/tools/salary-calculator',
        icon: Wallet,
        category: 'Financial',
      },
    ],
  },
  {
    name: 'Health & Fitness',
    icon: HeartPulse,
    tools: [
       {
        name: 'Workout Logger',
        description: 'Track your exercises, sets, and reps.',
        path: '/tools/workout-logger',
        icon: Dumbbell,
        category: 'Health & Fitness',
      },
      {
        name: 'BMI Calculator',
        description: 'Calculate your Body Mass Index.',
        path: '/tools/bmi-calculator',
        icon: Scale,
        category: 'Health & Fitness',
        isPopular: true,
      },
      {
        name: 'TDEE Calculator',
        description: 'Estimate your daily calorie needs.',
        path: '/tools/tdee-calculator',
        icon: Flame,
        category: 'Health & Fitness',
      },
       {
        name: 'Body Fat Calculator',
        description: 'Estimate body fat percentage.',
        path: '/tools/body-fat-calculator',
        icon: PersonStanding,
        category: 'Health & Fitness',
      },
      {
        name: 'Pace Calculator',
        description: 'Calculate running pace, time or distance.',
        path: '/tools/pace-calculator',
        icon: Footprints,
        category: 'Health & Fitness',
      },
    ],
  },
  {
    name: 'Education',
    icon: BookOpen,
    tools: [
      {
        name: 'Typing Speed Test',
        description: 'Measure your typing speed and accuracy.',
        path: '/tools/typing-speed-test',
        icon: Keyboard,
        category: 'Education',
      },
      {
        name: 'Flashcard Maker',
        description: 'Create and study with custom flashcards.',
        path: '/tools/flashcard-maker',
        icon: Layers,
        category: 'Education',
        isPopular: true,
      },
      {
        name: 'Grade Calculator',
        description: 'Calculate your final course grade.',
        path: '/tools/grade-calculator',
        icon: Percent,
        category: 'Education',
      },
      {
        name: 'GPA Calculator',
        description: 'Calculate your Grade Point Average.',
        path: '/tools/gpa-calculator',
        icon: GraduationCap,
        category: 'Education',
      },
      {
        name: 'Study Timer',
        description: 'Pomodoro timer to manage study sessions.',
        path: '/tools/study-timer',
        icon: Timer,
        category: 'Education',
      },
    ],
  },
  {
    name: 'Social Media',
    icon: Share2,
    tools: [
      {
        name: 'Hashtag Generator',
        description: 'AI-powered tool to generate relevant hashtags.',
        path: '/tools/hashtag-generator',
        icon: Hash,
        category: 'Social Media',
      },
       {
        name: 'AI Post Generator',
        description: 'Generate engaging social media posts from a prompt.',
        path: '/tools/social-post-generator',
        icon: MessageSquare,
        category: 'Social Media',
      },
      {
        name: 'AI Tweet Generator',
        description: 'Generate witty and concise tweets for X.',
        path: '/tools/tweet-generator',
        icon: Twitter,
        category: 'Social Media',
      },
      {
        name: 'AI Instagram Caption',
        description: 'Generate creative captions for your photos.',
        path: '/tools/instagram-caption-generator',
        icon: Instagram,
        category: 'Social Media',
      },
      {
        name: 'AI LinkedIn Post',
        description: 'Generate professional posts for your network.',
        path: '/tools/linkedin-post-generator',
        icon: Linkedin,
        category: 'Social Media',
      },
    ],
  },
  {
    name: 'Privacy & Security',
    icon: Lock,
    tools: [
      {
        name: 'Text Encryptor',
        description: 'Encrypt and decrypt text messages.',
        path: '/tools/text-encryptor',
        icon: ShieldCheck,
        category: 'Privacy & Security',
      },
    ],
  },
];

export const allTools: Tool[] = toolCategories.flatMap(category => category.tools);
export const popularTools = allTools.filter(tool => tool.isPopular);
