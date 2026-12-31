// Google reviews featured on the Reviews page and the homepage booking card.
// Quotes are word for word from the public review; "…" marks where text was left
// out. Never reword one, and never give a card a heading the review doesn't back up.
// The cards show five stars, so only feature 5-star reviews.
// If a reviewer edits or deletes their review, or asks, change or remove it here.
const onGoogle = (reviewer: string) =>
  `https://www.google.com/maps/contrib/${reviewer}/place/ChIJefrOy3drRYYR186946iwHc8?hl=en`;

export interface FeaturedReview {
  heading: string;
  quote: string;
  name: string;
  url: string;
}

export const featuredReviews = {
  comfort: {
    heading: "I hadn't seen a dentist in years",
    quote: 'This was my first time visiting the dentist in about 10 years. … I felt very comfortable and they addressed all my concerns.',
    name: 'Amanda M.',
    url: onGoogle('106707241884071297000'),
  },
  options: {
    heading: 'I wanted to understand my options',
    quote: 'They are up front on prices of their services … The dentist is very thorough in explaining everything she feels needs to be done …',
    name: 'Steven H.',
    url: onGoogle('110489728248558896795'),
  },
  quickly: {
    heading: 'I needed help quickly',
    quote: 'I broke my front tooth Monday morning … I called and got a consultation scheduled for Friday, and everything went so smoothly!',
    name: 'Samantha A.',
    url: onGoogle('115455108146550329835'),
  },
} satisfies Record<string, FeaturedReview>;
