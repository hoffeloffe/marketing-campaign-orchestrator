export const CHANNELS = [
  { value: 'linkedin', label: 'LinkedIn', color: '#0077B5' },
  { value: 'twitter', label: 'Twitter/X', color: '#1DA1F2' },
  { value: 'slack', label: 'Slack', color: '#4A154B' },
];
export const CHANNEL_MAP = Object.fromEntries(CHANNELS.map(c => [c.value, c]));
