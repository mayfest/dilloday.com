import TermsSection from '@/components/TermsSection';
import styles from './Terms.module.css';

function Support() {
  return <a href="mailto:support@dilloday.com">support@dilloday.com</a>;
}

export default function Terms() {
  return (
    <main id="terms" className={styles.terms}>
      <div className={styles.intro}>
        <a href="/" className={styles.back}>
          <span aria-hidden="true">←</span> Back to
          <img src="/img/dillo-type.svg" alt="Dillo Day" />
        </a>
        <h1>Terms &amp; Conditions</h1>
        <p>
          We haven’t announced ticket prices, wristband pickup dates or entry
          rules for Dillo Day 2027. The 2026 policies are here for reference.
        </p>
        <p>
          <Support />
          <br />
          In an emergency, call <a href="tel:911">911</a>.
        </p>
      </div>
      <div>
        <TermsSection id="community" title="Community standards">
          <p>
            Everyone at Dillo Day must respect attendees, artists, staff,
            volunteers and security personnel. Mayfest may remove anyone who
            violates these standards without a refund.
          </p>
          <ul>
            <li>
              Discrimination and harassment are prohibited. This includes
              discrimination based on race, color, religion, sex, gender
              identity, sexual orientation, national origin, age, disability or
              genetic information.
            </li>
            <li>
              Do not damage, deface, destroy or steal property, including
              festival signs, golf carts and stage equipment.
            </li>
          </ul>
          <p>
            All attendees must follow the community standards in the{' '}
            <a href="https://www.northwestern.edu/communitystandards/student-handbook/">
              Northwestern Student Handbook
            </a>
            .
          </p>
        </TermsSection>
        <TermsSection
          id="security"
          title="Entry and bag checks"
          aliases={['metal-detection-policy', 'bag-policy']}
        >
          <p>
            In 2026, security checked all bags and used handheld metal
            detectors. Attendees could bring one personal bag up to the size of
            a typical backpack.
          </p>
          <p>
            To request a private screening or ask about bag checks, email{' '}
            <Support />. For disability-related accommodations, see{' '}
            <a href="#terms-accessibility">accessibility and medication</a>.
          </p>
        </TermsSection>
        <TermsSection
          id="items"
          title="What you can bring"
          aliases={['permitted-and-prohibited-items']}
        >
          <p>
            These examples reflect{' '}
            <a href="https://www.northwestern.edu/csaw/documents/dillo-day-reminders_2026.pdf">
              Northwestern’s 2026 festival guidance
            </a>
            .
          </p>
          <h3>Allowed in 2026</h3>
          <p>Empty plastic water bottles, non-aerosol sunscreen and towels.</p>
          <h3>Prohibited in 2026</h3>
          <ul>
            <li>
              Weapons, fireworks, pepper spray, illegal drugs and drug
              paraphernalia.
            </li>
            <li>
              Glass containers, metal water bottles, outside drinks including
              alcohol, coolers and aerosols.
            </li>
            <li>
              Blankets, sheets, hammocks, umbrellas, tents and other shade
              structures.
            </li>
            <li>
              Bikes, scooters, skateboards, drones, water guns and water
              balloons.
            </li>
            <li>
              Professional cameras, audio and video recording equipment,
              tripods, monopods and selfie sticks.
            </li>
            <li>
              Banners, posters, flags, flyers, stickers and unauthorized
              promotional materials or merchandise.
            </li>
            <li>Pets, except service animals.</li>
          </ul>
          <p>
            For medical equipment or a disability-related exception, see{' '}
            <a href="#terms-accessibility">accommodations</a>.
          </p>
        </TermsSection>
        <TermsSection
          id="terms-ticketing"
          title="Tickets and wristbands"
          aliases={[
            'nu-undergraduate-wristband-policy',
            'guest-wristband-policy',
            'nu-graduate-wristband-policy',
            'nu-alumni-wristband-policy',
            'nu-faculty-wristband-policy',
            'evanston-community-wristband-policy',
            'guest-rules-and-regulations',
            'wristband-distribution',
            'replacement-wristband-policy',
            'cancellation-policy',
          ]}
        >
          <h3>Registration and guests</h3>
          <p>
            We’ll publish eligibility, guest limits and age requirements for
            Northwestern students, alumni, faculty, staff and Evanston residents
            here.
          </p>
          <p>
            Festival admission and residence hall access are separate. Check
            Northwestern Residential Services’ guest rules before arranging an
            overnight stay.
          </p>
          <h3>Pickup and identification</h3>
          <p>
            In 2026, wristbands were nontransferable. Pickup required
            identification matching the registration.
          </p>
          <h3>Replacements, cancellations and refunds</h3>
          <p>
            Review the terms presented at checkout before you order. For a past
            order or a refund request, contact <Support /> with the festival
            year and order reference.
          </p>
        </TermsSection>
        <TermsSection
          id="terms-accessibility"
          title="Accessibility and medication"
          aliases={['accessibility-policy', 'medication-policy']}
        >
          <p>
            Email{' '}
            <a href="mailto:community@dilloday.com">community@dilloday.com</a>{' '}
            about mobility access, medical equipment or other accommodations.
            Tell us what assistance you need and how to reach you. If you need
            help reaching the team, email <Support />.
          </p>
          <h3>Medication and screening</h3>
          <p>
            Contact the team before the festival if you need information about
            prescription or over-the-counter medication, storage, medical
            supplies or an alternative screening.
          </p>
          <p>
            Please do not send medical records, prescription photos or identity
            documents by email.
          </p>
        </TermsSection>
        <TermsSection id="safety" title="Safety and emergencies">
          <p>
            For an immediate medical, fire or police response, call{' '}
            <a href="tel:911">911</a>. Give your location and a nearby landmark.
            Alert festival staff as soon as it’s safe to do so. Email is not an
            emergency channel.
          </p>
          <h3>Weather and evacuation</h3>
          <p>
            Follow instructions from emergency personnel and festival staff. If
            the festival is paused or evacuated, wait for an official
            announcement before returning.
          </p>
          <h3>Alcohol</h3>
          <p>
            In 2026, the beer garden was restricted to people 21 and older.
            Entry required government-issued identification, and drinks had to
            stay in designated areas.
          </p>
          <p>
            See{' '}
            <a href="https://www.northwestern.edu/emergency-management/reporting-an-emergency/">
              Northwestern’s emergency reporting guidance
            </a>
            .
          </p>
        </TermsSection>
        <TermsSection
          id="privacy"
          title="Privacy"
          aliases={['terms-dillo-day-mobile-app', 'app-data-privacy']}
        >
          <h3>Mailing lists</h3>
          <p>
            When you subscribe to Dillo Day updates, Mayfest Productions
            collects your first name, last name and email address to send
            festival news and offers. The alumni form collects your email
            address, graduation year and mentoring interest for alumni
            communications. Both forms record the signup time and store
            submissions in Google Firebase’s Cloud Firestore.
          </p>
          <h3>Website analytics</h3>
          <p>
            This site uses Google Analytics to understand how visitors use the
            site. Google Analytics may use cookies and collect device, browser
            and page activity information. Learn{' '}
            <a href="https://policies.google.com/technologies/partner-sites">
              how Google uses information from partner sites
            </a>
            .
          </p>
          <h3>Dillo Day mobile app</h3>
          <p>
            The{' '}
            <a href="https://apps.apple.com/us/app/dillo-day-2026/id6766753093">
              2026 iOS app’s privacy disclosure
            </a>{' '}
            lists identifiers that may be collected without being linked to your
            identity. This disclosure is specific to that release. For questions
            about another version, include the app year and platform when you
            contact us.
          </p>
          <h3>Unsubscribe, retention and deletion</h3>
          <p>
            To unsubscribe, ask how long information is kept, or request access,
            correction or deletion, email <Support />. Specify the mailing list,
            website form or app involved. For a mailing list, include the email
            address you used to sign up.
          </p>
        </TermsSection>
        <TermsSection
          id="terms-acknowledgements"
          title="Land acknowledgement"
          aliases={['land-acknowledgement']}
        >
          <p>
            We gather on Northwestern’s Lakefill along Lake Michigan. This area
            is part of the traditional homelands of the Ojibwe, Odawa and
            Potawatomi peoples of the Council of Three Fires, as well as the
            Menominee, Miami and Ho-Chunk nations.
          </p>
          <p>
            The lake and its shores have long connected Native communities
            through travel, trade and gathering. Indigenous communities continue
            to live and work in Evanston, Chicago and across the Great Lakes
            region.
          </p>
          <p>
            We encourage attendees to learn about the history of forced
            displacement in this region and support Native-led efforts to care
            for the land and water.{' '}
            <a href="https://www.blockmuseum.northwestern.edu/about-the-block/land-acknowledgement.html">
              Read the Block Museum’s land acknowledgement and resources
            </a>
            .
          </p>
        </TermsSection>
        <p className={styles.date}>
          Last updated <time dateTime="2026-12-25">December 25, 2026</time>
        </p>
      </div>
    </main>
  );
}
