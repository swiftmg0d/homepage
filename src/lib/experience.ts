type YearMonth = `${number}-${number}`;

export interface Job {
  title: string;
  company: string;
  start: YearMonth;
  end?: YearMonth;
}

const parse = (at: YearMonth) => at.split('-').map(Number);

const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const label = (at: YearMonth) => {
  const [year, month] = parse(at);
  return monthYear.format(Date.UTC(year, month - 1));
};

export const period = ({ start, end }: Job) =>
  `${label(start)} – ${end ? label(end) : 'Now'}`;

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`;

export function experience(jobs: Job[], now = new Date()) {
  const [first] = jobs.map((job) => job.start).sort();
  if (!first) return;
  const [year, month] = parse(first);
  const total = (now.getFullYear() - year) * 12 + now.getMonth() + 2 - month;
  if (total < 1) return;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [
    years && plural(years, 'yr'),
    months && plural(months, 'mo'),
  ].filter(Boolean);
  return `${parts.join(' ')} experience`;
}
