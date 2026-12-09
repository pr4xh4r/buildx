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
    tagline: 'Multi-account profile switcher for Antigravity-cli',
    category: 'software',
    badge: 'Developer CLI',
    status: 'Open Source',
    cardMeta: 'CLI · Python 3.8+ · MIT',
    cardCommand: '$ agyp next',
    logo: '/logos/agyp.svg',
    description:
      'Switch Google Antigravity CLI profiles from one terminal menu, track 5-hour and weekly Gemini and Claude quotas side by side, and isolate credentials across accounts.',
    specs: [
      { label: 'Runtime', value: 'Python 3.8+ (stdlib)' },
      { label: 'Platforms', value: 'Linux, macOS, Windows' },
      { label: 'Credentials', value: 'Keychain / Secret Service' },
      { label: 'License', value: 'MIT' },
    ],
    highlights: [
      'Built purely on the Python 3.8+ standard library with zero external pip dependencies.',
      'Reads 4-column Gemini (5h / Wk) and Claude (5h / Wk) quota windows with live reset countdowns.',
      'Encrypts credentials per profile in Credential Manager, macOS Keychain, or Secret Service with headless fallback.',
      'Runs isolated incognito sessions, unified shared sessions, or pinned project sessions concurrently.',
    ],
    preview: {
      title: 'Execution Flow',
      subtitle: 'Zero-dependency Python CLI built directly around Antigravity credentials.',
      steps: [
        {
          step: '01',
          title: 'Quota Check (Gemini & Claude)',
          detail: 'Reads 5-hour and weekly quota windows across saved accounts with live reset countdowns.',
        },
        {
          step: '02',
          title: 'Auto Selection (agyp next)',
          detail: 'Scores profiles by remaining headroom and filters by --claude or --gemini when specified.',
        },
        {
          step: '03',
          title: 'Profile Isolation Modes',
          detail: 'Runs isolated incognito sessions, unified config sharing, or pinned project directories concurrently.',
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
    tags: ['Python 3.8+', 'Zero Deps', 'TUI', 'Keyring', 'MIT'],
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
        note: 'Runs natively in Windows 10/11 PowerShell or CMD (install.bat included).',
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
    name: 'Filo (BETA)',
    tagline: 'Zero-server encrypted vault on Telegram MTProto',
    category: 'software',
    badge: 'iOS, Android & Desktop',
    status: 'Public Release',
    cardMeta: 'App · AES-256-GCM · TDLib',
    cardCommand: '127.0.0.1 range stream',
    logo: '/logos/filo-light.webp',
    logoDark: '/logos/filo-dark.webp',
    description:
      'Encrypt files locally with AES-256-GCM and stream audio or video directly through an in-app localhost proxy while storing encrypted chunks in your own Telegram account.',
    specs: [
      { label: 'Client Stack', value: 'Flutter + TDLib' },
      { label: 'Encryption', value: 'AES-256-GCM + Argon2id' },
      { label: 'Streaming', value: '127.0.0.1 Range Proxy' },
      { label: 'Backend', value: 'None (Own Telegram)' },
    ],
    highlights: [
      'Encrypts files in fixed chunks on device using AES-256-GCM with keys derived via Argon2id.',
      'Wraps master keys inside iOS Keychain, Android Keystore, or desktop OS secret storage.',
      'Decodes HTTP byte ranges through a local 127.0.0.1 proxy so video seeks without plaintext temp files.',
      'Rebuilds the encrypted vault index cleanly across fresh devices without third-party servers.',
    ],
    preview: {
      title: 'Zero-Knowledge Stream Path',
      subtitle: 'All encryption and range decryption stay strictly on your device.',
      steps: [
        {
          step: '01',
          title: 'Local Key Derivation',
          detail: 'Passphrase runs through Argon2id and unlocks master key wrapped in OS Keychain/Keystore.',
        },
        {
          step: '02',
          title: 'Chunked AES-256-GCM',
          detail: 'Files split into authenticated cipher chunks before leaving the device over Telegram MTProto.',
        },
        {
          step: '03',
          title: '127.0.0.1 Seekable Proxy',
          detail: 'Player requests HTTP byte ranges locally; proxy decrypts only needed chunks in memory.',
        },
      ],
    },
    simple: {
      tagline: 'Private encrypted vault for your photos, videos, and files using your own Telegram',
      description:
        'Filo lets you store unlimited large photos, videos, and documents privately in your own Telegram account. Every file is locked with your password on your phone before upload so nobody else can see it, and videos play directly inside the app.',
      specs: [
        { label: 'Works On', value: 'iPhone, Android & Linux' },
        { label: 'Storage Cost', value: 'Free (Your own Telegram)' },
        { label: 'Privacy', value: 'Locked by your password only' },
        { label: 'Video Playback', value: 'Stream & skip immediately' },
      ],
      benefits: [
        'Back up big photos and HD videos without paying monthly cloud storage fees.',
        'Files are locked before leaving your phone, so neither Telegram nor anyone else can open them.',
        'Watch locked videos and listen to audio straight inside Filo without waiting for a full download.',
        'Move to a new phone anytime: log in with Telegram and your password to see all your files again.',
      ],
      stepsTitle: 'How Filo Works',
      stepsSubtitle: 'Simple private storage with zero third-party cloud accounts.',
      steps: [
        {
          step: '01',
          title: 'Set your lock password',
          detail: 'Choose a private password when you open Filo. Only this password can unlock your vault.',
        },
        {
          step: '02',
          title: 'Upload photos, videos, or files',
          detail: 'Filo locks everything right on your phone and saves it safely into your Telegram account.',
        },
        {
          step: '03',
          title: 'Open & stream anywhere',
          detail: 'Play stored videos or unlock files from any phone or computer where you sign in.',
        },
      ],
      ctaHint: 'Download the latest Android APK, iOS, or Linux desktop build directly from Releases.',
    },
    tags: ['Flutter', 'TDLib', 'AES-256-GCM', 'Argon2id'],
    repoUrl: 'https://github.com/pr4xh4r/filo-public/releases',
    actionLabel: 'Releases',
  },
];
