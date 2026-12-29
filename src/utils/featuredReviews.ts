// Google reviews featured on the Reviews page and the homepage booking card.
// Quotes are word for word from the public review; "…" marks where text was left
// out. Never reword one, and never give a card a heading the review doesn't back up.
// If a reviewer edits or deletes their review, or asks, change or remove it here.
const onGoogle = (reviewer: string) =>
  `https://www.google.com/maps/contrib/${reviewer}/place/ChIJefrOy3drRYYR186946iwHc8?hl=en`;

export interface FeaturedReview {
  icon: string;
  heading: string;
  quote: string;
  name: string;
  url: string;
}

export const featuredReviews = {
  comfort: {
    icon: '<path d="M4 5h16v11H11l-4.5 4v-4H4z"/><path d="M8.5 9.2h.01M15.5 9.2h.01M9 11.6c1.7 1.6 4.3 1.6 6 0"/>',
    heading: "I hadn't seen a dentist in years",
    quote: 'This was my first time visiting the dentist in about 10 years. … I felt very comfortable and they addressed all my concerns.',
    name: 'Amanda M.',
    url: onGoogle('106707241884071297000'),
  },
  options: {
    icon: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10l1.2 1.2 2-2.2M14 10.2h2M8.5 15.5l1.2 1.2 2-2.2M14 15.7h2"/>',
    heading: 'I wanted to understand my options',
    quote: 'They are up front on prices of their services … The dentist is very thorough in explaining everything she feels needs to be done …',
    name: 'Steven H.',
    url: onGoogle('110489728248558896795'),
  },
  quickly: {
    icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    heading: 'I needed help quickly',
    quote: 'I broke my front tooth Monday morning … I called and got a consultation scheduled for Friday, and everything went so smoothly!',
    name: 'Samantha A.',
    url: onGoogle('115455108146550329835'),
  },
} satisfies Record<string, FeaturedReview>;
