import type { HistoricalEvent } from '@/lib/history';

export default function PastDilloInfo({ item }: { item: HistoricalEvent }) {
  return (
    <>
      <h3 aria-live="polite">{item.date}</h3>
      <p>{item.description}</p>
    </>
  );
}
