export type ProductCategory = 'all' | 'software' | 'hardware';

export interface BuildXProduct {
  id: string;
  name: string;
  tagline: string;
  category: 'software' | 'hardware';
  badge: string;
  status: 'Open Source' | 'Private Beta' | 'Public Release';
  logo: string;
  gradient: string;
  description: string;
  highlights: string[];
  tags: string[];
  quickCommand?: string;
  repoUrl?: string;
  actionLabel: string;
}

export const BUILDX_META = {
  name: 'Build x',
  tagline: 'Build x that helps !!',
  founderHandle: 'pr4xh4r',
  email: 'buildx.main@gmail.com',
  githubUrl: 'https://github.com/buildx_main',
  twitterUrl: 'https://x.com/buildx_main',
  linkedinUrl: 'https://linkedin.com/in/buildx_main',
  instagramUrl: 'https://instagram.com/buildx_main',
  founderPortfolioUrl: 'https://github.com/pr4xh4r/portfolio',
};

export const BUILDX_PRODUCTS: BuildXProduct[] = [
  {
    id: 'agyp',
    name: 'agyp',
    tagline: 'Multi-account CLI profile switcher',
    category: 'software',
    badge: 'Developer CLI',
    status: 'Open Source',
    logo: '/logos/agyp.svg',
    gradient: 'from-[#70e627]/15 via-[#47c832]/10 to-[#1ea012]/15',
    description:
      'CLI profile manager for macOS, Linux, and Windows. Separates credentials, displays rolling usage windows, and switches profiles in one command.',
    highlights: [
      'Built with standard Python 3.8+ with no external packages.',
      'Shows 5-hour and weekly quota usage before launching a session.',
      'Includes native installers for Linux, macOS, and Windows.',
    ],
    tags: ['Python', 'CLI', 'Cross-Platform', 'Profiles'],
    quickCommand: 'git clone https://github.com/pr4xh4r/agyp.git && cd agyp && ./install.sh',
    repoUrl: 'https://github.com/pr4xh4r/agyp',
    actionLabel: 'Get on GitHub',
  },
  {
    id: 'filo',
    name: 'Filo',
    tagline: 'Encrypted file vault via Telegram MTProto',
    category: 'software',
    badge: 'iOS & Android',
    status: 'Public Release',
    logo: '/logos/filo-dark.webp',
    gradient: 'from-[#47c832]/15 via-emerald-500/10 to-teal-500/12',
    description:
      'Store and stream encrypted files inside your own Telegram account using on-device AES-256-GCM encryption and Argon2id key derivation—without developer servers.',
    highlights: [
      'Chunked AES-256-GCM encryption with Keychain / Keystore key wrapping.',
      'Local 127.0.0.1 proxy streams audio and video without writing plaintext files to disk.',
      'Cross-device encrypted index recovery.',
    ],
    tags: ['Flutter', 'TDLib', 'AES-256-GCM', 'Argon2id'],
    repoUrl: 'https://github.com/pr4xh4r/filo-public',
    actionLabel: 'View Releases',
  },
  {
    id: 'cryptocompanion',
    name: 'CryptoCompanion',
    tagline: 'Read-only portfolio tracker, journal, and alerts',
    category: 'software',
    badge: 'Web App',
    status: 'Private Beta',
    logo: '/logos/cryptocompanion.svg',
    gradient: 'from-[#1ea012]/15 via-[#47c832]/12 to-[#70e627]/12',
    description:
      'Connect read-only exchange API keys to track balances, inspect candlestick charts, keep trade logs, and get Telegram price alerts without custody.',
    highlights: [
      'Read-only CCXT exchange sync with BullMQ and Redis workers.',
      'Candlestick charts, trade notes, and custom price alert rules.',
      'Built on Next.js 16, Hono, PostgreSQL, and Drizzle ORM.',
    ],
    tags: ['Next.js 16', 'Hono', 'PostgreSQL', 'CCXT'],
    actionLabel: 'Request Access',
  },
  {
    id: 'wagr',
    name: 'Wagr',
    tagline: 'Real-time 1v1 multiplayer Telegram Mini App games',
    category: 'software',
    badge: 'Mini App',
    status: 'Private Beta',
    logo: '/logos/wagr.svg',
    gradient: 'from-emerald-500/15 via-[#47c832]/12 to-[#70e627]/15',
    description:
      'Real-time 1v1 Chess, Ludo, Connect Four, and quick matches inside Telegram with Socket.IO rooms and live matchmaking.',
    highlights: [
      'Server-checked move rules across 7 multiplayer games.',
      'Redis pub/sub Socket.IO scaling and Telegram initData verification.',
      'Mobile-first React 19 interface.',
    ],
    tags: ['React 19', 'Socket.IO', 'Redis', 'MongoDB'],
    actionLabel: 'Request Access',
  },
  {
    id: 'hw-emo',
    name: 'EMO',
    tagline: 'Offline Raspberry Pi 4 classroom robot',
    category: 'hardware',
    badge: 'Pi 4 Robot',
    status: 'Open Source',
    logo: '/logos/emo.svg',
    gradient: 'from-[#70e627]/18 via-[#47c832]/10 to-emerald-600/12',
    description:
      'A cardboard-and-thermocol classroom robot running on Raspberry Pi 4 with local textbook search, offline speech input, OpenCV face tracking, and animated ST7565 LCD eyes.',
    highlights: [
      'Works offline without Wi-Fi using local voice recognition and textbook lookup.',
      'Tracks faces with OpenCV and avoids obstacles with ultrasonic sensors.',
      'Includes Python modules, wiring guide, and setup script.',
    ],
    tags: ['Raspberry Pi 4', 'OpenCV', 'Vosk', 'Python'],
    quickCommand: 'git clone https://github.com/pr4xh4r/emo.git && cd emo && bash setup.sh',
    repoUrl: 'https://github.com/pr4xh4r/emo',
    actionLabel: 'View on GitHub',
  },
  {
    id: 'hw-krishimitra',
    name: 'Krishi Mitra',
    tagline: 'Crop-row inspection & targeted sprayer rover',
    category: 'hardware',
    badge: 'Agri Rover',
    status: 'Open Source',
    logo: '/logos/krishimitra.svg',
    gradient: 'from-[#47c832]/18 via-[#70e627]/12 to-[#1ea012]/15',
    description:
      'Built for Smart India Hackathon: a 30×40 cm rover modeled in Blender CAD with camera, NIR sensor, and LiDAR to spot leaf damage between crop rows and spray only affected plants.',
    highlights: [
      'Custom Blender CAD frame with a targeted sprayer arm.',
      'Combines camera, NIR, and LiDAR readings along crop rows.',
      'Cuts down extra pesticide usage by spraying only affected plants.',
    ],
    tags: ['Blender CAD', 'NIR + LiDAR', 'OpenCV', 'Robotics'],
    repoUrl: 'https://github.com/pr4xh4r/Krishi-Mitra',
    actionLabel: 'View on GitHub',
  },
  {
    id: 'hw-smartcar',
    name: 'SmartCar',
    tagline: 'Raspberry Pi 3 rover with PID steering and hotspot UI',
    category: 'hardware',
    badge: 'Pi 3 Rover',
    status: 'Open Source',
    logo: '/logos/smartcar.png',
    gradient: 'from-[#1ea012]/15 via-emerald-500/12 to-[#47c832]/15',
    description:
      '4-wheel Raspberry Pi 3 car driven by L298N + Pi Camera with PID line following, red-light stopping, marker parking, and control via Flask hotspot, Telegram, or MQTT.',
    highlights: [
      '6 driving modes including line following and marker parking.',
      'Local Flask + Socket.IO hotspot controller plus MQTT support.',
      'Distance checks with automatic braking.',
    ],
    tags: ['Raspberry Pi 3', 'OpenCV + PID', 'Flask', 'MQTT'],
    quickCommand: 'git clone https://github.com/pr4xh4r/SmartCar.git && cd SmartCar && bash scripts/setup.sh',
    repoUrl: 'https://github.com/pr4xh4r/SmartCar',
    actionLabel: 'View on GitHub',
  },
  {
    id: 'hw-smartpark',
    name: 'SmartPark',
    tagline: 'Camera + ultrasonic parking slot monitor',
    category: 'hardware',
    badge: 'Pi + Arduino',
    status: 'Open Source',
    logo: '/logos/smartpark.svg',
    gradient: 'from-teal-500/12 via-[#47c832]/12 to-[#70e627]/15',
    description:
      'Combines an overhead Pi Camera running OpenCV with per-bay HC-SR04 ultrasonic sensors on Arduino Uno, a 128×64 SPI LCD, and live Socket.IO slot updates.',
    highlights: [
      'Cross-checks bay occupancy using both overhead camera and ultrasonic sensors.',
      'Arduino Uno + Raspberry Pi serial bridge with live LCD bay status.',
      'Live Socket.IO occupancy feed for web dashboards.',
    ],
    tags: ['OpenCV', 'Arduino Uno', 'HC-SR04', 'Socket.IO'],
    quickCommand: 'git clone https://github.com/pr4xh4r/SmartParkAI.git',
    repoUrl: 'https://github.com/pr4xh4r/SmartParkAI',
    actionLabel: 'View on GitHub',
  },
];
