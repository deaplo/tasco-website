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
    version: '2.1.0.3',
    title: 'Startup Manager shows apps, not background tasks',
    summary: 'The Startup page now focuses on app entries and packaged app startup settings, without listing general scheduled background tasks.',
    publishedLabel: 'December 14, 2026',
    features: [
      'Removed general boot and sign-in scheduled tasks from the Startup Apps list, reducing system and background entries.',
      'Added discovery for registered packaged-app startup tasks, including compatible apps such as Phone Link.',
      'Kept Run registry entries and current-user/all-users Startup folders, with publisher, path, enable/disable, and undo support.',
    ],
    games: 'This update only changes Startup Manager discovery. FPS capture and game compatibility are unchanged.',
    apps: 'Startup Manager focuses on application startup entries. Apps need to be registered in a supported Windows startup location to appear; background scheduled tasks are intentionally omitted.',
    notes: ['Free for Windows x64.', 'Some system-managed app startup settings may be controlled by Windows.', 'Download the ZIP from the official GitHub release.'],
    latest: true,
  },
  {
    version: '2.1.0.2',
    title: 'More complete Windows startup coverage',
    summary: 'Startup Manager now checks additional places Windows applications use to launch when the PC starts or a user signs in.',
    publishedLabel: 'December 14, 2026',
    features: [
      'Scan both 32-bit and 64-bit Run registry views on 64-bit Windows.',
      'List startup shortcuts and files from the current-user and all-users Startup folders.',
      'Find scheduled tasks triggered at boot or sign-in, including tasks in nested folders.',
      'Enable or disable a scheduled task and undo the most recent startup change.',
    ],
    games: 'This update changes startup discovery and management only. It does not change FPS capture, game compatibility, or game performance.',
    apps: 'More launchers and utilities configured through scheduled tasks or 32-bit Run entries can now appear. Tasco covers common Windows startup locations; packaged-app startup extensions and other specialized mechanisms may use separate Windows controls.',
    notes: ['Free for Windows x64.', 'Changes to protected or all-users entries may require administrator access.', 'Download the ZIP from the official GitHub release.'],
  },
  {
    version: '2.1.0.1',
    title: 'Tasco branding update',
    summary: 'Tasco App now displays the correct DEAPLO Studio attribution in its Powered by footer and About section.',
    publishedLabel: 'December 10, 2026',
    features: [
      'Updated the Powered by credit to DEAPLO Studio.',
      'Updated the About section attribution to DEAPLO Studio.',
      'Monitoring, process management, gaming tools, and FPS behavior are unchanged.',
    ],
    games: 'No game compatibility or FPS-capture changes are included in this branding update.',
    apps: 'This release changes displayed studio attribution only. It does not change how Tasco monitors Windows or manages startup apps.',
    notes: ['Free for Windows x64.', 'Download the ZIP from the official GitHub release.'],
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

