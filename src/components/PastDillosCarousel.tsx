import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowsPointingOutIcon } from '@heroicons/react/24/outline';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';
import 'swiper/css/effect-cards';
import { history } from '@/lib/history';
import styles from './PastDillosCarousel.module.css';

interface PastDillosCarouselProps {
  slide: number;
  setSlide: (slide: number) => void;
  viewSlide: () => void;
}

export default function PastDillosCarousel({
  slide,
  setSlide,
  viewSlide,
}: PastDillosCarouselProps) {
  const deck = useRef<SwiperClass | null>(null);

  const drag = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    const swiper = deck.current;
    if (!swiper || swiper.destroyed || swiper.activeIndex === slide) return;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    // Use the same short turn for swipes, arrows and year selections.
    const outgoing = swiper.slides[swiper.activeIndex];
    const direction = slide < swiper.activeIndex ? 1 : -1;
    swiper.slideTo(slide, reduced ? 0 : 620);
    if (reduced) return;
    const flip = outgoing.animate(
      [
        { translate: '0 0', rotate: '0deg', scale: 1 },
        {
          translate: `${direction * 11}% -5%`,
          rotate: `${direction * 6}deg`,
          scale: 0.95,
          offset: 0.46,
        },
        { translate: '0 0', rotate: '0deg', scale: 1 },
      ],
      { duration: 620, easing: 'ease-in-out' }
    );
    // Pass behind the newly selected print at the outer edge of the turn.
    const layer = outgoing.animate(
      [{ zIndex: history.length + 1 }, { zIndex: history.length + 1 }],
      { duration: 295 }
    );
    return () => {
      flip.cancel();
      layer.cancel();
    };
  }, [slide]);

  return (
    <div
      className={styles.stack}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        swiped.current = false;
        drag.current = { x: event.clientX, y: event.clientY };
        (event.target as Element).setPointerCapture(event.pointerId);
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
      onPointerUp={(event) => {
        if (!event.isPrimary || !drag.current) return;
        const dx = event.clientX - drag.current.x;
        const dy = event.clientY - drag.current.y;
        drag.current = null;
        if (Math.abs(dx) > Math.max(32, Math.abs(dy) * 1.5)) {
          swiped.current = true;
          setSlide(slide + (dx < 0 ? 1 : -1));
        }
      }}
      onClickCapture={(event) => {
        if (swiped.current && event.detail > 0) event.stopPropagation();
      }}
    >
      <Swiper
        modules={[EffectCards]}
        effect="cards"
        initialSlide={history.length - 1}
        onSwiper={(swiper) => {
          deck.current = swiper;
        }}
        onSlideChange={(swiper) => setSlide(swiper.activeIndex)}
        allowTouchMove={false}
        className={styles.deck}
      >
        {history.map(({ year, image }, i) => (
          <SwiperSlide key={year}>
            <button
              className={styles.photo}
              tabIndex={slide === i ? 0 : -1}
              aria-label={
                slide === i
                  ? `Expand Dillo Day ${year} photo and lineup`
                  : `Show Dillo Day ${year}`
              }
              onClick={() => (slide === i ? viewSlide() : setSlide(i))}
            >
              <Image
                src={
                  year === '2024' || year === '2025'
                    ? `/img/past-dillos/preview/dillo-${year}.jpg`
                    : image
                }
                alt=""
                width={1200}
                height={800}
                draggable={false}
              />
              {slide === i && (
                <span>
                  View lineup <ArrowsPointingOutIcon />
                </span>
              )}
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
