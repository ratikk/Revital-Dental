import type { ImageMetadata } from 'astro';

/**
 * Smile stories: one real patient's before and after, told as a short story.
 *
 * To publish a story:
 *  1. Add both photos to src/assets/images/gallery and import them here as
 *     `before` and `after`. Take them from the same angle when possible.
 *  2. Describe each photo in beforeAlt and afterAlt.
 *  3. Rewrite the headline and whatWeDid for that patient. Only use quote marks
 *     if the patient said or approved those words.
 *  4. Set approved: true once the patient's written marketing authorization is
 *     on file and the dentist has checked the text.
 * A story without both photos and approval never appears on the site.
 */
export interface SmileStory {
  headline: string;
  whatWeDid: string;
  link: { text: string; href: string };
  before?: ImageMetadata;
  after?: ImageMetadata;
  beforeAlt: string;
  afterAlt: string;
  approved: boolean;
}

export const smileStories: SmileStory[] = [
  {
    // SAMPLE, not a real patient. Replace everything here with a real case.
    headline: '“I wanted to replace one missing tooth”',
    whatWeDid: 'We placed a dental implant where the tooth was missing. Once it healed, we attached a crown made to match the teeth beside it.',
    link: { text: 'Explore Dental Implants', href: '/services/dental-implants' },
    beforeAlt: 'Smile before treatment, with one upper tooth missing.',
    afterAlt: 'Smile after treatment, with an implant and crown filling the gap.',
    approved: false,
  },
];

export const publishedStories = smileStories.filter((s) => s.approved && s.before && s.after);
