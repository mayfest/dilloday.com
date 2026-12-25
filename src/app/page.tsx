import { Metadata } from 'next';
import About from '@/sections/About';
import Hero from '@/sections/Hero';
import MailingList from '@/sections/MailingList';
import PastDillos from '@/sections/PastDillos';
import Sponsors from '@/sections/Sponsors';
import FestivalCarousel from '@/components/festival-features';
import FestivalLayout from '@/components/festival-layout';
import Team from '@/sections/Team';
import EventInformation from '@/sections/EventInformation';
import SmartDilloBanner from '@/sections/smart-dillo';

export const metadata: Metadata = {
  title: 'Dillo Day',
  description:
    "Mayfest Productions presents Dillo Day, the nation's largest student-run music festival.",
};

export default function HomePage() {
  return (
    <>
      {/* Run before the browser restores a previous offset on a full load. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            if (!location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
              const previous = history.scrollRestoration;
              history.scrollRestoration = 'manual';
              window.addEventListener('pageshow', () => {
                requestAnimationFrame(() => {
                  if (!location.hash) window.scrollTo(0, 0);
                  history.scrollRestoration = previous;
                });
              }, { once: true });
            }
          `,
        }}
      />
      <Hero />
      <About />
      {/* <EventInformation /> */}
      {/* <FestivalLayout /> */}
      {/* <SmartDilloBanner /> */}
      <FestivalCarousel />
      {/* <Sponsors /> */}
      <PastDillos />
      <Team />
      <MailingList />
    </>
  );
}
