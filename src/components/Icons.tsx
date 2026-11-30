interface IconProps {
  name: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

const PATHS: Record<string, string> = {
  menu: 'M4 7h16M4 12h16M4 17h10',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10.3 21a2 2 0 0 0 3.4 0',
  home: 'M3.5 10.5 12 3l8.5 7.5V20a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z',
  calendar: 'M4 6.5h16v14H4zM4 10.5h16M8 3.5v4M16 3.5v4',
  chart: 'M5 20V10M12 20V4M19 20v-7',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 21a7.5 7.5 0 0 1 15 0',
  plus: 'M12 5v14M5 12h14',
  check: 'M4.5 12.5 9 17l10-10',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  download: 'M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15',
  share: 'M12 16V4M8 7.5 12 3.5l4 4M5 12v7h14v-7',
  trash: 'M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13',
  close: 'M6 6l12 12M18 6 6 18',
  send: 'M4 12 20 4l-6.5 16-2.8-6.2z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  chevron: 'M9 6l6 6-6 6',
  settings:
    'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4ZM19.4 13.5a7.8 7.8 0 0 0 0-3l1.8-1.3-2-3.4-2.1.8a7.6 7.6 0 0 0-2.6-1.5L14.1 2H9.9l-.4 2.1a7.6 7.6 0 0 0-2.6 1.5l-2.1-.8-2 3.4L4.6 10.5a7.8 7.8 0 0 0 0 3l-1.8 1.3 2 3.4 2.1-.8a7.6 7.6 0 0 0 2.6 1.5l.4 2.1h4.2l.4-2.1a7.6 7.6 0 0 0 2.6-1.5l2.1.8 2-3.4z',
  users: 'M9 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 5.5a3.2 3.2 0 0 1 0 6.2M17.5 20a6.2 6.2 0 0 0-1.7-4.3',
  sparkle: 'M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.4l-1.9-5.6L4.5 10.9 10.1 9zM18.5 3.5l.9 2.2 2.1.8-2.1.8-.9 2.2-.9-2.2-2.1-.8 2.1-.8z',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 13.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z',
  heart: 'M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 7.6 4 4 0 0 1 19 10.7c0 4.9-7 9.3-7 9.3Z',
  shield: 'M12 3.5 5 6v6c0 4.4 3 7.6 7 8.5 4-.9 7-4.1 7-8.5V6z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2',
  chip: 'M8 8h8v8H8zM4.5 9.5h3M4.5 14.5h3M16.5 9.5h3M16.5 14.5h3M9.5 4.5v3M14.5 4.5v3M9.5 16.5v3M14.5 16.5v3',
  play: 'M8 5.5v13l10-6.5z',
  pause: 'M9 5.5v13M15 5.5v13',
  edit: 'M4.5 19.5h4L20 8l-4-4L4.5 15.5z',
  refresh: 'M20 12a8 8 0 1 1-2.5-5.8M20 4v4.5h-4.5',
  lock: 'M7 10.5V8a5 5 0 0 1 10 0v2.5M5.5 10.5h13v9.5h-13z',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4',
  coffee: 'M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 9h2a3 3 0 0 1 0 6h-2M6 4.5c.6.6.6 1.4 0 2M10 4.5c.6.6.6 1.4 0 2',
  expand: 'M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6',
  code: 'M9 7 4 12l5 5M15 7l5 5-5 5',
};

export function Icon({ name, size = 22, color = 'currentColor', strokeWidth = 1.7, className }: IconProps) {
  const path = PATHS[name] ?? PATHS.sparkle;
  const filled = name === 'play' || name === 'sparkle';
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : 'none'}
      stroke={filled ? 'none' : color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  );
}
