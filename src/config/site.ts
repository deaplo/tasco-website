export const site = {
  product: 'Tasco',
  tagline: 'Lightweight. Powerful. Under Control.',
  version: '2.1.0.3',
  platform: 'Windows',
  status: 'Free for Windows',
  license: 'Free',
  downloadUrl: 'https://github.com/deaplo/tasco-website/releases/download/v2.1.0.3/Tasco-App-v2.1.0.3-Windows-x64.zip',
  releasesUrl: 'https://github.com/deaplo/tasco-website/releases/latest',
  repositoryUrl: 'https://github.com/deaplo/tasco-website',
  productWebsiteUrl: 'https://deaplo.github.io/tasco-website/',
  discordUrl: 'https://discord.gg/juMrAZ3paK',
  personalWebsiteUrl: '',
  studioUrl: '',
  developmentCompanyUrl: '',
  contactEmail: 'mostafaatifsayed@gmail.com',
  creator: {
    name: 'Mostafa Atif Sayed',
    handle: 'DEAPLO',
    roles: ['CEO — MeM Development', 'Founder — DEAPLO Studio', 'Software Developer', 'Community Manager', 'Technology & Gaming Developer'],
    bio: [
      "I'm Mostafa Atif Sayed, known professionally as DEAPLO. I'm a software developer and technology-focused creator working across software development, gaming technologies, AI integration, automation, Discord systems, and community management.",
      'I am the CEO of MeM Development and the founder of DEAPLO Studio, an independent studio focused on software, gaming technologies, digital tools, communities, and creative projects.',
      'Tasco is one of my software projects, created with a focus on providing gamers, creators, developers, and power users with a modern and practical way to monitor and manage their Windows systems.',
    ],
  },
  studioDescription: 'DEAPLO Studio is an independent development and creative brand focused on software, gaming, technology, content, and digital communities.',
  developmentDescription: 'MeM Development brings software development and digital tools together with a focus on practical products and communities.',
  socials: {
    discord: '',
    github: 'https://github.com/deaplo',
    youtube: '',
    tiktok: '',
    instagram: '',
    twitter: '',
    linkedin: '',
    linktree: 'https://linktr.ee/deaploo',
  },
} as const

export const features = [
  { icon: '↻', title: 'Startup manager', text: 'Review app startup entries from both registry views, Startup folders, and registered packaged-app startup tasks. Change status and undo your last change.' },
  { icon: '◉', title: 'CPU monitoring', text: 'Track processor usage in real time and understand how workloads move.' },
  { icon: '▧', title: 'GPU monitoring', text: 'Keep an eye on graphics utilization while games and creative apps run.' },
  { icon: '▤', title: 'Memory insights', text: 'See RAM and VRAM usage clearly, with a quick view of system pressure.' },
  { icon: '⌁', title: 'FPS & gaming', text: 'Follow frame rates and performance context during supported sessions.' },
  { icon: '≋', title: 'Process manager', text: 'Search, sort, and inspect the applications running on your PC.' },
  { icon: '⌘', title: 'System information', text: 'Bring useful hardware, operating system, storage, and network details together.' },
  { icon: '⌇', title: 'Performance graphs', text: 'Read recent CPU, GPU, and memory trends at a glance.' },
  { icon: '⊙', title: 'Gaming tools', text: 'Open game-focused tools, profiles, and an optional performance overlay.' },
  { icon: '⌕', title: 'Search & sorting', text: 'Find the process you need and organize the list around useful details.' },
]

export const demoProcesses = [
  { name: 'Game.exe', pid: 2418, cpu: 18.4, ram: 2430, threads: 86, user: 'Player' },
  { name: 'Discord.exe', pid: 3904, cpu: 3.8, ram: 684, threads: 42, user: 'Player' },
  { name: 'Chrome.exe', pid: 7216, cpu: 6.2, ram: 1180, threads: 73, user: 'Player' },
  { name: 'Tasco.exe', pid: 5080, cpu: 1.7, ram: 138, threads: 18, user: 'Player' },
  { name: 'Explorer.exe', pid: 1548, cpu: 0.6, ram: 92, threads: 24, user: 'Player' },
]

export const releaseNotes = [
  { version: '2.1.0.3', title: 'App-only Startup Manager', text: 'Removed general background scheduled tasks from the Startup Apps list and added discovery of registered packaged-app startup settings. FPS capture and game compatibility are unchanged.' },
  { version: '2.1.0.2', title: 'Expanded Startup Manager', text: 'Scan both 32-bit and 64-bit Run registry views, Startup folders, and boot or sign-in scheduled tasks. Toggle scheduled tasks and undo the last change.' },
  { version: '2.1.0.1', title: 'Brand identity update', text: 'Updated the in-app Powered by credit and About information to DEAPLO Studio. This is a branding-only update; monitoring and gaming features are unchanged.' },
  { version: '2.1.0.0', title: 'Startup Manager', text: 'Review Windows startup apps with publisher and resolved path, enable or disable entries, and undo your latest change.' },
  { version: '2.0.0.0', title: 'Free Windows release', text: 'Tasco is free to download and use. This release combines system monitoring, process management, gaming tools, and FPS capture with PresentMon.' },
]
