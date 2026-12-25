import { committees2027 } from './roster2027';

export interface Team {
  name: string;
  description: string;
  image: string;
  teamImage: string;
  members?: {
    executive?: {
      name: string;
      position: string;
      image?: string;
    }[];
    general?: {
      name: string;
    }[];
  };
}

const portraits: Record<string, string> = {
  'Isaiah Hashimoto': 'isaiah.jpg',
  'Marina Shirky': 'marina.jpg',
  'Erin Kazmierczak': 'erin.jpg',
  'Anais Duewel': 'anais.jpg',
  'Georgia Unger': 'georgia.jpg',
  'Lidiann Spears': 'lidiann.jpg',
  'Ozge Bahar Unver': 'ozge.jpg',
  'Keya Umesh': 'keya.jpg',
  'Maddie Vartanian': 'maddie.jpg',
  'Leora Kurtz': 'leora.jpg',
  'Elizabeth Truelove': 'elizabeth.jpg',
  'Ani Rao': 'ani.jpg',
  'Grace Herzog': 'grace.jpg',
  'Valen Valcarce': 'valen.jpg',
  'Luke Fosdick': 'luke.jpg',
  'Jackie Li': 'jackie.jpg',
  'Roberto Borsetti': 'roberto.jpg',
  'Alicia Gu': 'alicia.jpg',
  'Brendan Howard': 'brendan.jpg',
  'Shreya Rallabandi': 'shreya.jpg',
};

function members(committee: keyof typeof committees2027, title: string) {
  const { executive, general } = committees2027[committee];
  return {
    executive: executive.map((name) => ({
      name,
      position: '2026 - 2027 ' + title,
      image: portraits[name] ? '/img/exec/2027/' + portraits[name] : undefined,
    })),
    general: general.map((name) => ({ name })),
  };
}

export const teams: Team[] = [
  {
    name: 'BOOKING',
    description:
      "The Booking committee books the Dillo Day mainstage lineup. Members work directly with talent agencies, write offers, negotiate prices, and handle contracts for all of the Dillo Day artists. Booking's main goal is to create a diverse, representative festival lineup that appeals to the Northwestern community and brings out the greatest number of students to the lakefill. The Booking Committee plays a major role in making Dillo Day a memorable experience for the entire student body.",
    image: '/img/committee-cover/booking.jpg',
    teamImage: '/img/committee-team/bookings-team.webp',
    members: members('Booking', 'Booking Co-Director'),
  },
  {
    name: 'COMMUNITY',
    description:
      "The Community committee's primary responsibility remains integrating diversity, inclusion, and wellness best practices throughout the organization. Pointedly, the committee facilitates quarterly cultural awareness trainings and internal wellness forums to cultivate a welcoming environment in the organization and ensure the wellbeing of the organization's members. Additionally, the committee aids the Promotions committee in developing recruitment initiatives to reach untapped segments of Northwestern's campus.",
    image: '/img/committee-cover/community.jpg',
    teamImage: '/img/committee-team/community-team.webp',

    members: members('Community', 'Community Co-Director'),
  },
  {
    name: 'SPONSORSHIPS',
    description:
      'The Sponsorships committee is in charge of securing sponsored-based funding; partnering with on-campus, local, and national organizations. All funds raised by the Sponsorships Committee go directly to improving the quality of artists and the Dillo Day festival experience. The Sponsorships Committee builds professional-grade pitch decks, communicates with sponsors, and works with other Mayfest committees to implement sponsorship agreements. They also manage the food vendors at Dillo Day.',
    image: '/img/committee-cover/corporate.jpg',
    teamImage: '/img/committee-team/sponsorships-team.webp',
    members: members('Sponsorships', 'Sponsorships Co-Director'),
  },
  {
    name: 'FINANCE',
    description:
      "The Finance committee manages the budget of one of the largest financially-backed student organizations at Northwestern University. The committee works closely with all of Mayfest's committees and Northwestern financial administrators to facilitate the allocation of funds for all aspects of Dillo Day. Finance is responsible for obtaining the majority of funding and ensuring all payments are made accurately and on-time. Additionally, the committee is working towards more data/statistics related projects on a sub-committee that would benefit Mayfest as a whole.",
    image: '/img/committee-cover/finance.jpg',
    teamImage: '/img/committee-team/finance-team.webp',
    members: members('Finance', 'Finance Co-Director'),
  },
  {
    name: 'OPERATIONS',
    description:
      'The Operations committee serves as the primary liaison between Mayfest and Northwestern administration for the biggest and most logistically challenging event of the year. The committee works closely with NUPD, the Norris Student Center, the Neighborhood and Community Relations Office, and ambulance services to design, implement, and oversee the Dillo Day security plan, coordinate school-wide wristband distribution and admission, and create an entertaining and safe environment for the Beer Garden. Additionally, Operations has recently prioritized a new safety and wellness initiative focusing on student-led de-escalation tactics and drug overdose mitigation while pushing sustainability a new priority of the festival.',
    image: '/img/committee-cover/operations.jpg',
    teamImage: '/img/committee-team/operations-team.webp',
    members: members('Operations', 'Operations Co-Director'),
  },
  {
    name: 'PRODUCTION',
    description:
      "The Production committee is instrumental in planning and executing the logistics of Dillo Day. The committee handles every aspect of producing a professional-grade music festival, which takes on a range of duties such as: coordinating staging, video/lights, fencing and tents; managing artist contracts, performances and all related aspects of the musical acts' Dillo Day experience; and working with outside vendors, artist agents, university administration, and other Mayfest committees to ensure that Dillo Day goes off without a hitch.",
    image: '/img/committee-cover/production.jpg',
    teamImage: '/img/committee-team/production-team.webp',
    members: members('Production', 'Executive Producer'),
  },
  {
    name: 'PROGRAMMING',
    description:
      'The Programming committee plans and executes various music-related events throughout the year bringing together the efforts of all Mayfest committees. In previous years, events have included Battle of the Bands, Battle of the DJs, a week of programming preceding Dillo Day, and many more. Additionally, the committee is in charge of the Lakefill Programming during the festival including local vendors, carnival games, and student art. Programming elevates Dillo Day from beyond a music festival to an immersive experience. The aim of the committee is to creatively engage and excite both the campus and Mayfest leading up to and throughout Dillo Day.',
    image: '/img/committee-cover/programming.jpg',
    teamImage: '/img/committee-team/programming-team.webp',

    members: members('Programming', 'Programming Co-Director'),
  },
  {
    name: 'PROMOTIONS',
    description:
      "The Promotions committee is responsible for designing and distributing all promotional materials pertaining to Mayfest Productions and Dillo Day. Pointedly, the committee executes all artist announcements, creates merchandise and digital content, and produces marketing campaigns for Mayfest events. Promo engages and interacts with the student body through our social media pages and manages the virtual presence of the organization and music festival. Ultimately, the committee's primary goal is to create and maintain a cohesive brand image for both Mayfest and Dillo Day and relay exciting updates about our work to the greater student body.",
    image: '/img/committee-cover/promotions.jpg',
    teamImage: '/img/committee-team/promotions-team.webp',
    members: members('Promotions', 'Promotions Co-Director'),
  },
  {
    name: 'TECHNOLOGY',
    description:
      "The Technology Committee develops everything from the website you are on now to the mobile app and virtual performance live-stream. The committee's role is to make sure that every element of Dillo Day is accessible, engaging, and creative! The committee's primary goal is to utilize technology in order to create a more inclusive, safe, and enjoyable Dillo Day experience. Every year, the committee adds new features to its mobile application, such as the interactive festival map and lineup, in order to ensure the best festival experience.",
    image: '/img/committee-cover/tech.jpg',
    teamImage: '/img/committee-team/tech-team.webp',
    members: members('Technology', 'Technology Co-Director'),
  },
  {
    name: 'CO-CHAIRS & GENERAL BOARD',
    description:
      "The General Board is led by the two co-chairs of Mayfest Productions. The committee referred to as Gen Board is comprised of first year and second year students who shadow other committees in the winter and spring quarters to better integrate themselves into the Mayfest community and get exposure to the responsibilities they would have as a committee member. Typically, Gen Board members have returned the following year as a committee member of one of the groups they shadowed. Ultimately, membership on this committee serves as a great way to bolster one's knowledge about the organization and its many functions.",
    image: '/img/committee-cover/general-board.jpg',
    teamImage: '/img/committee-team/gen-board-team.webp',
    members: members('General Board', 'Mayfest Co-Chair'),
  },
];
