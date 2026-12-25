'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './About.module.css';

export default function About() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div>
        <h2 id="about-title">
          We do
          <Image
            src="/img/dillo-type.svg"
            alt="Dillo Day."
            width={540}
            height={70}
          />
        </h2>
        <p>
          We’re <strong>Mayfest Productions</strong>, the Northwestern students
          behind the nation’s largest student-run music festival. Every spring,
          we bring more than 12,000 people to the Lakefill for Dillo Day.
        </p>
        <p>
          Before we build the stages, we put on Battle of the Bands and Battle
          of the DJs to give Northwestern artists a shot at playing them.
        </p>
      </div>
      <div className={styles.reel}>
        {playing ? (
          <iframe
            title="We Do Dillo Day"
            src="https://player.vimeo.com/video/291397953?autoplay=1"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            aria-label="Play the Mayfest reel"
          >
            <Image src="/team-background.jpg" alt="" fill />
            <span>Play the reel</span>
          </button>
        )}
      </div>
    </section>
  );
}
