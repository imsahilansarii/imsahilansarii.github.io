export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  icon: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export const PROFILE = {
  name: 'Sahil Ansari',
  handle: '@imsahilansarii',
  role: 'Web Utilities, Automation Bots & Android Customization',
  bio: 'Building fast, dependency-free web tools, serverless Cloudflare Worker APIs, Telegram bots, and custom Android builds.',
  location: 'Uttar Pradesh, India',
};

export const SOCIALS: SocialLink[] = [
  { label: 'Telegram', url: 'https://t.me/imsahilansarii', icon: 'send' },
  { label: 'GitHub', url: 'https://github.com/imsahilansarii', icon: 'code' },
];

export const PROJECTS: Project[] = [
  {
    title: 'Affiliate Link Converter & API Proxy',
    description:
      'Serverless Cloudflare Worker proxy and lightweight web converter to transform shopping links into affiliate links instantly.',
    tags: ['Cloudflare Workers', 'TypeScript', 'REST API'],
    link: 'https://imsahilansarii.cv',
    icon: 'link',
  },
  {
    title: 'Client-Side Image to PDF Tool',
    description:
      'Zero-compression browser-based Image-to-PDF generator with live preview, custom filenames, and instant export.',
    tags: ['Vanilla JS', 'jsPDF', 'HTML/CSS'],
    link: 'https://imsahilansarii.cv',
    icon: 'picture_as_pdf',
  },
  {
    title: 'Automated Telegram Affiliate Bot',
    description:
      'Python-powered Telegram bot that parses URLs from text and media captions and converts them automatically.',
    tags: ['Python', 'Telegram Bot API', 'Automation'],
    link: 'https://t.me/imsahilansarii',
    icon: 'smart_toy',
  },
  {
    title: 'Custom App-Showcase XML Themes',
    description:
      'Lightweight responsive templates with Materialize CSS v2, PhotoSwipe galleries, and smooth dark mode theming.',
    tags: ['XML', 'CSS Variables', 'Material Design'],
    link: 'https://imsahilansarii.cv',
    icon: 'palette',
  },
];
