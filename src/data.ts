export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  icon: string;
  badge?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  tags: string[];
  content: string[]; // Har paragraph ek string mein likhein
}

export const PROFILE = {
  name: 'Sahil Ansari',
  handle: '@imsahilansarii',
  role: 'Web Utilities, Automation Bots & Android Customization',
  bio: 'Building lightweight web tools, serverless Cloudflare Worker APIs, Telegram bots, and custom Android builds.',
};

export const SOCIALS = [
  { label: 'Telegram', url: 'https://t.me/imsahilansarii', icon: 'send' },
  { label: 'GitHub', url: 'https://github.com/imsahilansarii', icon: 'code' },
  { label: 'Instagram', url: 'https://instagram.com/imsahilansarii', icon: 'photo_camera' },
  { label: 'X (Twitter)', url: 'https://x.com/imsahilansarii', icon: 'tag' },
  { label: 'Reddit', url: 'https://reddit.com/u/imsahilansarii', icon: 'forum' },
  { label: 'YouTube', url: 'https://youtube.com/@imsahilansarii', icon: 'play_circle' },
];


// Naya project add karne ke liye bas yahan ek object copy-paste karein
export const PROJECTS: Project[] = [
  {
    title: 'Affiliate Link Converter & API Proxy',
    description:
      'Serverless Cloudflare Worker proxy and fast web tool to convert shopping links into affiliate links with one click.',
    tags: ['Cloudflare Workers', 'TypeScript', 'REST API'],
    link: 'https://imsahilansarii.cv',
    icon: 'link',
    badge: 'Live Tool',
  },
  {
    title: 'Client-Side Image to PDF Converter',
    description:
      'Zero-compression browser-based Image-to-PDF generator with live preview, custom filename, and instant download.',
    tags: ['Vanilla JS', 'jsPDF', 'HTML/CSS'],
    link: 'https://imsahilansarii.cv',
    icon: 'picture_as_pdf',
    badge: 'Web App',
  },
  {
    title: 'Automated Telegram Affiliate Bot',
    description:
      'Python bot that detects product links in messages and media captions and converts them automatically.',
    tags: ['Python', 'Telegram API', 'Automation'],
    link: 'https://t.me/imsahilansarii',
    icon: 'smart_toy',
  },
  {
    title: 'Custom App-Showcase XML Themes',
    description:
      'Lightweight responsive templates with Materialize CSS, PhotoSwipe galleries, and smooth dark mode.',
    tags: ['XML', 'CSS Variables', 'UI/UX'],
    link: 'https://imsahilansarii.cv',
    icon: 'palette',
  },
];

// Naya blog likhne ke liye bas yahan ek object add karein
export const BLOGS: BlogPost[] = [
  {
    slug: 'building-serverless-api-cloudflare-workers',
    title: 'How I Built a Fast Serverless API Proxy on Cloudflare Workers',
    date: 'Dec 03, 2026',
    readTime: '3 min read',
    summary:
      'Why serverless edge workers are ideal for lightweight web utilities without paying for a VPS.',
    tags: ['Cloudflare', 'Serverless', 'Web Dev'],
    content: [
      'When building lightweight browser tools, handling CORS headers and API keys directly on the client side is never safe. A traditional VPS is overkill for simple API routing.',
      'Cloudflare Workers solve this cleanly by running JavaScript/TypeScript right at the edge with zero cold-start hassle and a generous free tier.',
      'By keeping dependencies out and returning clean JSON responses, the entire proxy stays under a few kilobytes and responds in milliseconds.',
    ],
  },
  {
    slug: 'why-vanilla-typescript-beats-heavy-frameworks',
    title: 'Why I Prefer Vanilla TypeScript Over Heavy Frontend Frameworks',
    date: 'Nov 28, 2026',
    readTime: '2 min read',
    summary:
      'Shipping fast, dependency-free web utilities that load instantly even on slow mobile networks.',
    tags: ['TypeScript', 'Performance', 'CSS'],
    content: [
      'Most personal portfolios and single-purpose web tools do not need megabytes of JavaScript bundles to render a few cards and interactive buttons.',
      'Combining TypeScript with native CSS variables gives you strict type safety during development while keeping the final production output ultra-light.',
      'The result is instant page loads, easy maintenance from any editor—even on Android—and clean, readable code.',
    ],
  },
];
