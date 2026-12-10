import { site } from './site'

export type NewsPost = {
  version: string
  title: string
  summary: string
  publishedLabel: string
  features: string[]
  games: string
  apps: string
  notes: string[]
  latest?: boolean
}

// Add one entry for every shipped Tasco app update. Report only verified features and compatibility.
export const newsPosts: NewsPost[] = [
  {
    version: site.version,
    title: 'Free Windows release',
    summary: 'Tasco brings system monitoring, process management, gaming tools, and FPS capture with PresentMon together in a free Windows release.',
    publishedLabel: 'Current release',
    features: [
      'Monitor CPU, GPU, RAM, VRAM, storage, network, and system information.',
      'Search and inspect running processes in the process manager.',
      'Capture FPS with PresentMon during supported game sessions.',
      'Use gaming tools, game profiles, and an optional performance overlay.',
    ],
    games: 'FPS capture is available for supported game sessions through PresentMon. A verified title-by-title compatibility list has not been published yet, so support can vary by game and setup.',
    apps: 'The process manager helps inspect running Windows applications. Tasco is useful alongside games, browsers, streaming, and creative apps to see system activity; it does not claim app-specific optimization.',
    notes: ['Free to download for Windows.', 'Game compatibility depends on PresentMon support and the individual game configuration.'],
    latest: true,
  },
]

