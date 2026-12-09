export type BlogCategory = 'All' | 'Engineering' | 'Community' | 'Hardware' | 'Notes';

export interface BuildXPost {
  id: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, 'All'>;
  publishedAt: string;
  readTime: string;
  tags: string[];
  content: string[];
  author?: string;
  authorUrl?: string;
  projectUrl?: string;
  reviewedByBuildX?: boolean;
  codeSnippet?: {
    label: string;
    code: string;
  };
}

export const BUILDX_POSTS: BuildXPost[] = [
  {
    id: 'agyp-stdlib-cli',
    title: 'Why agyp uses only Python standard library',
    excerpt:
      'Isolating CLI profiles across Linux, macOS, and Windows without pip packages, virtualenvs, or version conflicts.',
    category: 'Engineering',
    publishedAt: 'Dec 2026',
    readTime: '4 min read',
    tags: ['Python', 'CLI', 'Cross-Platform'],
    content: [
      'Developer utilities break most often at install time. When a tool needs a specific virtualenv, compiler toolchain, or third-party HTTP package, half your users bounce before running the first command.',
      'For agyp, sticking strictly to Python 3.8+ standard library modules meant one install script works cleanly across macOS, Linux, and Windows without dependency drift.',
      'Each profile stores its own isolated config directory and credential file. Switching profiles swaps paths atomically and checks rolling 5-hour and weekly usage windows before starting a session.',
    ],
    codeSnippet: {
      label: 'Profile switch flow',
      code: 'agyp list && agyp use work',
    },
  },
  {
    id: 'filo-loopback-streaming',
    title: 'Streaming encrypted files over a 127.0.0.1 proxy in Filo',
    excerpt:
      'Playing audio and video stored in encrypted chunks inside Telegram without writing decrypted files to device storage.',
    category: 'Engineering',
    publishedAt: 'Nov 2026',
    readTime: '5 min read',
    tags: ['AES-256-GCM', 'Flutter', 'Networking'],
    content: [
      'Most encrypted storage apps download the entire file, decrypt it to a temporary folder, and hand that file path to the media player. That wastes storage and leaves plaintext bytes on disk.',
      'In Filo, the app spins up a local 127.0.0.1 HTTP loopback server that understands byte-range requests from the video or audio player.',
      'When the player seeks to a timestamp, the proxy maps the byte offset to the exact AES-256-GCM chunks, fetches only those chunks over MTProto, decrypts them in memory, and streams them straight to the player.',
    ],
  },
];
