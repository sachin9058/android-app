// Avatar utilities — deterministic colors from UID/name

const AVATAR_COLORS = [
  ['#6C63FF', '#8F5FF6'],
  ['#FF6B9D', '#FF4B8A'],
  ['#00D4FF', '#007BB5'],
  ['#FFB800', '#E59400'],
  ['#00C48C', '#008F66'],
  ['#FF7043', '#E53E1A'],
  ['#AB47BC', '#7B1FA2'],
  ['#26C6DA', '#00838F'],
];

export function getAvatarColors(uid) {
  if (!uid) return AVATAR_COLORS[0];
  let hash = 0;
  for (let i = 0; i < uid.length; i++) {
    hash = uid.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function getAvatarLabel(name, photoURL) {
  if (photoURL) return null;
  return getInitials(name);
}
