import Image from 'next/image';
import type { Team } from '@/lib/teams';
import styles from './TeamsGrid.module.css';
import star from './star-toggle.module.css';

export function TeamPhoto({ team }: { team: Team }) {
  return (
    <span className={styles.photo}>
      <Image src={team.teamImage} width={900} height={600} alt="" />
    </span>
  );
}

export default function TeamBox({
  team,
  onClick,
}: {
  team: Team;
  onClick: () => void;
}) {
  return (
    <button className={styles.card} aria-haspopup="dialog" onClick={onClick}>
      <TeamPhoto team={team} />
      <span className={`${styles.label} ${star.indicator}`}>{team.name}</span>
    </button>
  );
}
