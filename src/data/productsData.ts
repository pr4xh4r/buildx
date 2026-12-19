export type ProductCategory = 'all' | 'software' | 'hardware';

export interface InstallCommand {
  os: 'Linux' | 'macOS' | 'Windows';
  command: string;
  note?: string;
}

export interface UsageExample {
  cmd: string;
  desc: string;
}

export interface ReleaseDownload {
  platform: string;
  version: string;
  packageLabel: string;
  url: string;
  sha256Url?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface PipelineStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProductPreview {
  title: string;
  subtitle: string;
  steps: PipelineStep[];
}

export interface ProductSimpleView {
  tagline: string;
  description: string;
  specs: ProductSpec[];
  benefits: string[];
  stepsTitle: string;
  stepsSubtitle: string;
  steps: PipelineStep[];
  ctaHint?: string;
}

export interface BuildXProduct {
  id: string;
  name: string;
  tagline: string;
  category: 'software' | 'hardware';
  badge: string;
  status: 'Open Source' | 'Private Beta' | 'Public Release';
  cardMeta: string;
  cardCommand: string;
  logo: string;
  logoDark?: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  preview: ProductPreview;
  simple: ProductSimpleView;
  tags: string[];
  platforms?: string[];
  quickCommand?: string;
  installCommands?: InstallCommand[];
  usageExamples?: UsageExample[];
  downloads?: ReleaseDownload[];
  repoUrl?: string;
  actionLabel: string;
  author?: string;
  authorUrl?: string;
  isCommunity?: boolean;
  reviewedByBuildX?: boolean;
}

export const BUILDX_META = {
  name: 'Build x',
  tagline: 'Building x that helps !!',
  founderHandle: 'pr4xh4r',
  email: 'buildx.main@gmail.com',
  supportEmail: 'buildx.support@gmail.com',
  githubUrl: 'https://github.com/buildx_main',
  repoSubmitUrl: 'https://github.com/pr4xh4r/buildx/issues/new',
  twitterUrl: 'https://x.com/buildx_main',
  linkedinUrl: 'https://linkedin.com/in/buildx_main',
  instagramUrl: 'https://instagram.com/buildx_main',
  founderPortfolioUrl: 'https://github.com/pr4xh4r/portfolio',
};

export const BUILDX_PRODUCTS: BuildXProduct[] = [
  {
    id: 'agyp',
    name: 'agyp',
    tagline: 'Switch between Antigravity CLI accounts',
    category: 'software',
    badge: 'CLI Tool',
    status: 'Open Source',
    cardMeta: 'CLI · Python 3.8+ · MIT',
    cardCommand: 'agyp',
    logo: '/logos/agyp.svg',
    description:
      'Keep multiple Google accounts separate in one terminal menu and check remaining Gemini and Claude limits before starting a session.',
    specs: [
      { label: 'Runtime', value: 'Python 3.8+ (stdlib)' },
      { label: 'Platforms', value: 'Linux, macOS, Windows' },
      { label: 'Credentials', value: 'Keychain / Secret Service' },
      { label: 'License', value: 'MIT' },
    ],
    highlights: [
      'Uses only the Python 3.8+ standard library—no pip packages needed.',
      'Shows 5-hour and weekly Gemini and Claude limits with reset times.',
      'Stores credentials per profile in Credential Manager, macOS Keychain, or Secret Service.',
      'Supports separate incognito, shared, and folder-pinned sessions at the same time.',
    ],
    preview: {
      title: 'How it works',
      subtitle: 'Runs with Python standard library modules and your OS keyring.',
      steps: [
        {
          step: '01',
          title: 'Check limits',
          detail: 'Reads 5-hour and weekly Gemini and Claude limits across saved accounts.',
        },
        {
          step: '02',
          title: 'Pick an account',
          detail: 'agyp next selects whichever account has the most limit left (--claude or --gemini).',
        },
        {
          step: '03',
          title: 'Keep sessions separate',
          detail: 'Runs isolated incognito, shared, or folder-pinned sessions side by side.',
        },
      ],
    },
    simple: {
      tagline: 'Switch between multiple AI accounts without logging out every time',
      description:
        'If you use more than one Google account for Gemini and Claude coding tools, agyp puts all your accounts in one clean menu, shows how much usage limit each one has left, and lets you open the fullest one automatically.',
      specs: [
        { label: 'Works On', value: 'Windows, Mac & Linux' },
        { label: 'Setup Time', value: 'Under 1 minute' },
        { label: 'Security', value: 'Saved in OS password vault' },
        { label: 'Price', value: 'Free & Open Source' },
      ],
      benefits: [
        'No need to manually sign out and sign back in when one account hits its AI usage limit.',
        'See clearly how much short-term and weekly Gemini and Claude usage remains per account.',
        'Use the quick shortcut (agyp next) to jump straight into whichever account has the most quota left.',
        'Keep work, personal, and project accounts completely separate without messing up your folders.',
      ],
      stepsTitle: '3 Simple Steps',
      stepsSubtitle: 'Install once and switch accounts anytime in seconds.',
      steps: [
        {
          step: '01',
          title: 'Install with one command',
          detail: 'Copy the setup line for your computer below and paste it into your terminal.',
        },
        {
          step: '02',
          title: 'Save your accounts',
          detail: 'Sign in once per profile; agyp stores credentials safely using your system password lock.',
        },
        {
          step: '03',
          title: 'Launch your best account',
          detail: 'Run agyp to browse accounts, or agyp next to pick the account with the most free limit.',
        },
      ],
    },
    platforms: ['Linux', 'macOS', 'Windows'],
    tags: ['Python 3.8+', 'Stdlib only', 'TUI', 'Keyring', 'MIT'],
    quickCommand: 'git clone https://github.com/pr4xh4r/agyp && cd agyp && bash install.sh',
    installCommands: [
      {
        os: 'Linux',
        command: 'git clone https://github.com/pr4xh4r/agyp && cd agyp && bash install.sh',
        note: 'Add ~/.local/bin to PATH if needed: export PATH="$HOME/.local/bin:$PATH"',
      },
      {
        os: 'macOS',
        command: 'git clone https://github.com/pr4xh4r/agyp && cd agyp && bash install_mac.sh',
        note: 'Add ~/.local/bin to PATH if needed: export PATH="$HOME/.local/bin:$PATH"',
      },
      {
        os: 'Windows',
        command:
          'git clone https://github.com/pr4xh4r/agyp && cd agyp && powershell -ExecutionPolicy Bypass -File install.ps1',
        note: 'Works on Windows 10/11 in PowerShell or CMD (install.bat included).',
      },
    ],
    usageExamples: [
      { cmd: 'agyp', desc: 'Open interactive TUI with 4-column quota windows' },
      { cmd: 'agyp next', desc: 'Auto-select highest-quota profile (--claude / --gemini)' },
      { cmd: 'agyp p2', desc: 'Launch a specific profile directly in isolated mode' },
    ],
    repoUrl: 'https://github.com/pr4xh4r/agyp',
    actionLabel: 'GitHub',
  },
  {
    id: 'filo',
    name: 'Filo',
    tagline: 'Encrypted file vault stored in your Telegram',
    category: 'software',
    badge: 'Android · Windows · macOS · Linux',
    status: 'Public Release',
    cardMeta: 'Mobile v1.0.8 · Desktop v1.0.7',
    cardCommand: '127.0.0.1 proxy',
    logo: '/logos/filo-light.webp',
    logoDark: '/logos/filo-dark.webp',
    description:
      'Locks files on your device before saving them to your own Telegram account, with built-in video and audio streaming.',
    specs: [
      { label: 'Built with', value: 'Flutter + TDLib' },
      { label: 'Encryption', value: 'AES-256-GCM + Argon2id' },
      { label: 'Streaming', value: 'Local 127.0.0.1 proxy' },
      { label: 'Releases', value: 'Mobile v1.0.8 · Desktop v1.0.7' },
    ],
    highlights: [
      'Encrypts files in fixed chunks on your device using AES-256-GCM with keys derived via Argon2id.',
      'Stores master keys inside Android Keystore or desktop OS secret storage.',
      'Streams HTTP byte ranges through a local 127.0.0.1 server so video seeks without plaintext temp files.',
      'Signed Android (v1.0.8) and desktop (v1.0.7) builds with published SHA-256 checksums.',
    ],
    preview: {
      title: 'How streaming works',
      subtitle: 'Encryption and playback decryption stay on your device.',
      steps: [
        {
          step: '01',
          title: 'Key derivation',
          detail: 'Your password runs through Argon2id to unlock the key stored in OS Keystore/secret storage.',
        },
        {
          step: '02',
          title: 'Encrypted chunks',
          detail: 'Files are split and encrypted with AES-256-GCM before uploading to your Telegram.',
        },
        {
          step: '03',
          title: 'Local range playback',
          detail: 'The player requests byte ranges from 127.0.0.1 and only decrypts the chunks it needs.',
        },
      ],
    },
    simple: {
      tagline: 'Private encrypted vault for your photos, videos, and files using your own Telegram',
      description:
        'Filo lets you store large photos, videos, and documents privately in your own Telegram account across mobile and desktop. Every file is locked with your password on your device before upload, and videos stream directly inside the app.',
      specs: [
        { label: 'Works On', value: 'Android, Windows, macOS & Linux' },
        { label: 'Storage Cost', value: 'Free (Your own Telegram)' },
        { label: 'Privacy', value: 'Locked by your password only' },
        { label: 'Latest Builds', value: 'Mobile v1.0.8 · Desktop v1.0.7' },
      ],
      benefits: [
        'Back up big photos and HD videos without paying monthly cloud storage fees.',
        'Files are locked before leaving your device, so neither Telegram nor anyone else can open them.',
        'Watch locked videos and listen to audio straight inside Filo without waiting for a full download.',
        'Move between phone and desktop anytime: log in with Telegram and your password to see all your files.',
      ],
      stepsTitle: 'How Filo Works',
      stepsSubtitle: 'Private storage with no extra cloud account needed.',
      steps: [
        {
          step: '01',
          title: 'Set your lock password',
          detail: 'Choose a private password when you open Filo. Only this password can unlock your vault.',
        },
        {
          step: '02',
          title: 'Upload photos, videos, or files',
          detail: 'Filo locks everything right on your device and saves it safely into your Telegram account.',
        },
        {
          step: '03',
          title: 'Open & stream anywhere',
          detail: 'Play stored videos or unlock files on Android, Windows, macOS, or Linux.',
        },
      ],
      ctaHint: 'Official signed Android APK (v1.0.8) and desktop packages (v1.0.7) include SHA-256 checksums.',
    },
    platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    downloads: [
      {
        platform: 'Android',
        version: 'v1.0.8',
        packageLabel: 'Signed APK (65 MB)',
        url: 'https://github.com/pr4xh4r/filo-public/releases/download/v1.0.8/Filo-1.0.8-android.apk',
        sha256Url: 'https://github.com/pr4xh4r/filo-public/releases/download/v1.0.8/Filo-1.0.8-android.apk.sha256',
      },
      {
        platform: 'Windows (x64)',
        version: 'v1.0.7',
        packageLabel: 'Setup .exe (37 MB)',
        url: 'https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/Filo-Setup-1.0.7-windows-x64.exe',
        sha256Url: 'https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/Filo-Setup-1.0.7-windows-x64.exe.sha256',
        secondaryLabel: 'Portable .zip',
        secondaryUrl: 'https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/Filo-1.0.7-windows-x64.zip',
      },
      {
        platform: 'macOS (Universal)',
        version: 'v1.0.7',
        packageLabel: 'Universal .dmg (45 MB)',
        url: 'https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/Filo-1.0.7-macos-universal.dmg',
        sha256Url: 'https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/Filo-1.0.7-macos-universal.dmg.sha256',
      },
      {
        platform: 'Linux (x64)',
        version: 'v1.0.7',
        packageLabel: 'AppImage (30 MB)',
        url: 'https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/Filo-1.0.7-x86_64.AppImage',
        sha256Url: 'https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/Filo-1.0.7-x86_64.AppImage.sha256',
        secondaryLabel: '.tar.gz',
        secondaryUrl: 'https://github.com/pr4xh4r/filo-desktop-public/releases/download/v1.0.7/Filo-1.0.7-linux-x64.tar.gz',
      },
    ],
    tags: ['Flutter', 'TDLib', 'AES-256-GCM', 'Argon2id'],
    repoUrl: 'https://github.com/pr4xh4r/filo-public/releases',
    actionLabel: 'Releases',
  },
];
