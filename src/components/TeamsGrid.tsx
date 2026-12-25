'use client';

import { useRef, useState } from 'react';
import { teams, type Team } from '@/lib/teams';
import TeamBox from './TeamBox';
import TeamInfo from './TeamInfo';
import styles from './TeamsGrid.module.css';

export default function TeamsGrid() {
  const [selected, setSelected] = useState<Team | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <div className={styles.grid}>
        {teams.map((team) => (
          <TeamBox
            key={team.name}
            team={team}
            onClick={() => {
              setSelected(team);
              dialog.current?.showModal();
            }}
          />
        ))}
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="committee-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.panel}>
          <button
            className={styles.close}
            aria-label="Close team details"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          {selected && <TeamInfo team={selected} />}
        </div>
      </dialog>
    </>
  );
}
