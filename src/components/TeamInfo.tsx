import type { Team } from '@/lib/teams';
import TeamMembers from './TeamMembers';
import { TeamPhoto } from './TeamBox';
import styles from './TeamsGrid.module.css';

export default function TeamInfo({ team }: { team: Team }) {
  return (
    <>
      <TeamPhoto team={team} />
      <div>
        <h3 id="committee-title" className={styles.title}>
          {team.name}
        </h3>
        <p className={styles.copy}>{team.description}</p>
        <TeamMembers team={team} />
      </div>
    </>
  );
}
