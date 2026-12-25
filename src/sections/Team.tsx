import Image from 'next/image';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import TeamsGrid from '@/components/TeamsGrid';
import styles from './Team.module.css';

export default function Team() {
  return (
    <section
      id="our-team"
      className={styles.team}
      aria-labelledby="team-heading"
    >
      <div className={styles.heading}>
        <h2 id="team-heading">
          Meet{' '}
          <Image
            src="/img/mayfest-type.svg"
            alt="Mayfest"
            width={480}
            height={70}
          />
        </h2>
        <a href="/roster/">
          Full historical roster <ArrowUpRightIcon />
        </a>
      </div>
      <TeamsGrid />
    </section>
  );
}
