'use client';

import { Fragment, useState } from 'react';
import Image from 'next/image';
import { carouselItems } from '@/constants/features';
import star from './star-toggle.module.css';
import styles from './festival-features.module.css';

export default function FestivalCarousel() {
  const [selected, setSelected] = useState(carouselItems[0].id);

  const [expanded, setExpanded] = useState(true);

  return (
    <section className={styles.features} aria-labelledby="features-title">
      <div className={styles.inner}>
        <h2 id="features-title">
          What to
          <Image
            src="/img/expect-type.svg"
            alt="expect"
            width={365}
            height={70}
          />
        </h2>
        <div className={styles.list}>
          {carouselItems.map((item) => {
            const active = expanded && item.id === selected;
            return (
              <Fragment key={item.id}>
                <div className={styles.row}>
                  <h3>
                    <button
                      className={star.toggle}
                      aria-expanded={active}
                      aria-controls={`feature-${item.id}`}
                      onClick={({ currentTarget }) => {
                        setExpanded(!active);
                        setSelected(item.id);
                        // Collapsing a photo above the tapped row can move it offscreen.
                        requestAnimationFrame(() => {
                          if (currentTarget.getBoundingClientRect().top < 0) {
                            currentTarget.scrollIntoView({ block: 'nearest' });
                          }
                        });
                      }}
                    >
                      {item.title}
                    </button>
                  </h3>
                  <p id={`feature-${item.id}`} hidden={!active}>
                    {item.description}
                  </p>
                </div>
                {item.id === selected && (
                  <div className={styles.photo} data-expanded={active}>
                    <Image src={item.image} alt="" width={1280} height={853} />
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
