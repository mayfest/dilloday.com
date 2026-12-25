'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { history } from '@/lib/history';
import PastDillosCarousel from '@/components/PastDillosCarousel';
import PastDilloInfo from '@/components/PastDilloInfo';
import styles from './PastDillos.module.css';

export default function PastDillos() {
  const [index, setIndex] = useState(history.length - 1);
  const selectedYear = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const item = history[index];
  useEffect(() => {
    const button = selectedYear.current;
    const strip = button?.parentElement;
    if (!button || !strip) return;
    const centerYear = () => {
      strip.scrollLeft =
        button.offsetLeft + (button.offsetWidth - strip.clientWidth) / 2;
    };
    centerYear();
    const observer = new ResizeObserver(centerYear);
    observer.observe(strip);
    return () => observer.disconnect();
  }, [index]);

  function choose(next: number) {
    if (next !== index && next >= 0 && next < history.length) {
      setIndex(next);
    }
  }

  return (
    <section
      id="past-dillos"
      aria-labelledby="archive-title"
      className={styles.archive}
    >
      <h2 id="archive-title">
        Relive past{' '}
        <Image
          src="/img/dillos-type.svg"
          alt="Dillos"
          width={340}
          height={70}
        />
      </h2>
      <div className={styles.nav} role="group" aria-label="Festival year">
        <button
          aria-label="Previous year"
          disabled={index === 0}
          onClick={() => choose(index - 1)}
        >
          <ChevronLeftIcon />
        </button>
        <div className={styles.years}>
          {history.map(({ year }, i) => (
            <button
              key={year}
              ref={index === i ? selectedYear : null}
              aria-pressed={index === i}
              onClick={() => choose(i)}
            >
              {year}
            </button>
          ))}
        </div>
        <button
          aria-label="Next year"
          disabled={index === history.length - 1}
          onClick={() => choose(index + 1)}
        >
          <ChevronRightIcon />
        </button>
      </div>
      <PastDillosCarousel
        slide={index}
        setSlide={choose}
        viewSlide={() => dialog.current?.showModal()}
      />
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={`Dillo Day ${item.year}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.spread}>
          <Image
            src={item.image}
            alt={`Dillo Day ${item.year}`}
            width={1200}
            height={800}
          />
          <div>
            <PastDilloInfo item={item} />
            <Lineup index={index} />
          </div>
          <button
            aria-label="Close lineup"
            className={styles.close}
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
      </dialog>
    </section>
  );
}

function Lineup({ index }: { index: number }) {
  return history[index].artists?.map(({ stage, names }) => (
    <div key={stage} className={styles.stage}>
      <h4>{stage}</h4>
      <p>{names.join(' · ')}</p>
    </div>
  ));
}
