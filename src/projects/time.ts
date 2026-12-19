const DAY_MS = 86_400_000;
const DAYS_PER_MONTH = 30;
const DAYS_PER_YEAR = 365;

const plural = (count: number, unit: string) => (count === 1 ? `a ${unit} ago` : `${count} ${unit}s ago`);

export const timeAgo = (date: string, now: Date): string => {
  const days = Math.round((now.getTime() - new Date(date).getTime()) / DAY_MS);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < DAYS_PER_MONTH) return `${days} days ago`;
  if (days < DAYS_PER_YEAR) return plural(Math.round(days / DAYS_PER_MONTH), "month");
  return plural(Math.round(days / DAYS_PER_YEAR), "year");
};
