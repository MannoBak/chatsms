
export function formatMb(mb: number): string {
  const v = mb >= 10 ? Math.round(mb) : Math.round(mb * 10) / 10;
  return `${String(v).replace('.', ',')} Mo`;
}

export function formatTime(ts: number): string {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(
    d.getMinutes(),
  ).padStart(2, '0')}`;
}

export function formatAgo(ts: number, now = Date.now()): string {
  const min = Math.round((now - ts) / 60000);
  if (min < 1) {
    return 'à l’instant';
  }
  if (min < 60) {
    return `il y a ${min} min`;
  }
  const h = Math.round(min / 60);
  if (h < 24) {
    return `il y a ${h} h`;
  }
  const days = Math.round(h / 24);
  return days === 1 ? 'hier' : `il y a ${days} jours`;
}

export function formatListTime(ts: number, now = Date.now()): string {
  const d = new Date(ts);
  const today = new Date(now);
  if (d.toDateString() === today.toDateString()) {
    return formatTime(ts);
  }
  const diffDays = Math.floor((now - ts) / 86400000);
  if (diffDays < 2) {
    return 'Hier';
  }
  return ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'][d.getDay()];
}

let counter = 0;
export function uid(prefix = 'id'): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}
