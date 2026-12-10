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
    version: '2.1.0.1',
    title: 'DEAPLO Studio branding update',
    summary: 'Tasco now uses the official DEAPLO Studio attribution in the app. This is a branding-only patch with no monitoring, process management, gaming tool, or FPS behavior changes.',
    publishedLabel: 'Current release',
    features: [
      'Updated the Powered by attribution to DEAPLO Studio.',
      'Updated the About section attribution.',
      'No changes to monitoring, process management, gaming tools, or FPS behavior.',
    ],
    games: 'No game compatibility, FPS capture, or game behavior changes are included in this patch.',
    apps: 'No monitoring or process management functionality changes are included in this patch.',
    notes: ['Free for Windows x64.', 'Download the ZIP directly from the Tasco release page.'],
    latest: true,
  },
  {
    version: '2.1.0.0',
    title: 'Startup Manager update',
    summary: 'Manage Windows startup entries with publisher and path details, a simple enable or disable switch, and an undo for the latest change.',
    publishedLabel: 'Previous release',
    features: [
      'Review entries from the current-user and all-users Run registry keys and Startup folders.',
      'See the publisher and resolved executable path when available.',
      'Enable or disable an entry while keeping its startup record intact.',
      'Undo the last change to restore the previous startup setting.',
    ],
    games: 'Startup Manager can help manage game launchers and related apps configured to start with Windows. It does not change game performance or FPS compatibility.',
    apps: 'Review common Windows startup apps, their publisher, and file path. Unresolved publisher or file details may be shown as unknown. All-users changes may require administrator access.',
    notes: ['Undo restores the most recent startup change made through Tasco.', 'Available for free on Windows; no activation key is required.'],
  },
  {
    version: '2.0.0.0',
    title: 'Free Windows release',
    summary: 'Tasco brings system monitoring, process management, gaming tools, and FPS capture with PresentMon together in a free Windows release.',
    publishedLabel: 'Previous release',
    features: [
      'Monitor CPU, GPU, RAM, VRAM, storage, network, and system information.',
      'Search and inspect running processes in the process manager.',
      'Capture FPS with PresentMon during supported game sessions.',
      'Use gaming tools, game profiles, and an optional performance overlay.',
    ],
    games: 'FPS capture is available for supported game sessions through PresentMon. A verified title-by-title compatibility list has not been published yet, so support can vary by game and setup.',
    apps: 'The process manager helps inspect running Windows applications. Tasco is useful alongside games, browsers, streaming, and creative apps to see system activity; it does not claim app-specific optimization.',
    notes: ['Free to download for Windows.', 'Game compatibility depends on PresentMon support and the individual game configuration.'],
  },
]

