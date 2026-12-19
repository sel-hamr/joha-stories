const PATHS: Record<string, string> = {
  book: 'M3 5.5C5.5 4.5 8.5 4.5 12 6.5c3.5-2 6.5-2 9-1v13c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1z M12 6.5v13',
  layers: 'M12 3 2.5 8 12 13l9.5-5z M2.5 12 12 17l9.5-5 M2.5 16 12 21l9.5-5',
  mute: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4z M16 9.5l5 5 M21 9.5l-5 5',
  sound: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4z M15.5 9a4.5 4.5 0 0 1 0 6 M18 6.5a8 8 0 0 1 0 11',
  map: 'M3 6.5 8.5 4l7 2.5L21 4v13.5L15.5 20l-7-2.5L3 20z M8.5 4v13.5 M15.5 6.5V20',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3 12h18 M12 3c5 5 5 13 0 18 M12 3c-5 5-5 13 0 18',
  back: 'M19 12H5 M11 6l-6 6 6 6',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  turnBack: 'M6 5v14 M18 6l-6 6 6 6',
  turnOn: 'M18 5v14 M6 6l6 6-6 6',
  feather: 'M20 4c-6 0-11 4-12 10l-3 6 M20 4c0 7-4 11-10 12 M8 14h6',
  close: 'M6 6l12 12 M18 6 6 18',
  play: 'M7 5v14l12-7z',
  pause: 'M8 5v14 M16 5v14',
  replay: 'M4 12a8 8 0 1 0 2.4-5.7 M4 4v4.5h4.5',
};

export function Icon({ name, size = 16 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
