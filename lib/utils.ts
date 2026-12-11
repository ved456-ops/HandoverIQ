
/**
 * Small utility helpers shared across components.
 */

/** Format an ISO date string as a short relative description. */
export function relativeDate(iso: string): string {
  const date = new Date(iso);

  // Handle invalid dates.
  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  const now = Date.now();
  const timestamp = date.getTime();
  const isFuture = timestamp > now;
  const diff = Math.abs(now - timestamp);

  const mins = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(diff / 86_400_000);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  const prefix = isFuture ? "in " : "";
  const suffix = isFuture ? "" : " ago";

  if (years > 0) return `${prefix}${years}y${suffix}`;
  if (months > 0) return `${prefix}${months}mo${suffix}`;
  if (days > 0) return `${prefix}${days}d${suffix}`;
  if (hours > 0) return `${prefix}${hours}h${suffix}`;
  if (mins > 0) return `${prefix}${mins}m${suffix}`;

  return "just now";
}

/** Truncate a string to maxLen characters with an ellipsis. */
export function truncate(s: string, maxLen = 100): string {
  if (!s) return "";
  const first = s.split("\n")[0].trim();
  return first.length > maxLen ? first.slice(0, maxLen) + "…" : first;
}

/** Lighten a hex colour for use as a background tint on label badges. */
export function labelStyle(hex: string): {
  background: string;
  color: string;
} {
  const normalized = hex.trim().replace(/^#/, "");

  // Validate six-digit hexadecimal colours.
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return {
      background: "#e5e7eb33",
      color: "#374151",
    };
  }

  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);

  // Calculate perceived luminance.
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return {
    background: `#${normalized}33`,
    color: lum > 0.5 ? "#1a1a1a" : `#${normalized}`,
  };
}
