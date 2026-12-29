import type { ImageMetadata } from 'astro';

/**
 * "Take a look around" on the patient information page.
 *
 * To show a photo: save it in src/assets/images/office, import it here and set
 * it as `photo`. Use real photos of the Temple office only, with no patients,
 * charts, screens or paperwork in view. Landscape works best (at least 1200px wide).
 * A spot with no photo is left out; with no photos the whole section is hidden.
 */
export interface OfficePhoto {
  heading: string;
  copy: string;
  photo?: ImageMetadata;
  alt: string;
  /** Which part of the photo to keep when it is cropped. */
  position?: string;
}

const spots: OfficePhoto[] = [
  {
    heading: 'Find our front door',
    copy: "We're at 4311 S 31st Street, Suite 145, in Temple.",
    alt: 'The front entrance of Revital Dental in Temple, Texas.',
  },
  {
    heading: 'Start here when you arrive',
    copy: 'Our team will help you check in and answer any paperwork questions.',
    alt: 'The front desk at Revital Dental.',
  },
  {
    heading: "See where you'll meet your dentist",
    copy: "We'll talk through what brought you in and explain what to expect.",
    alt: 'A treatment room at Revital Dental.',
  },
];

export const officePhotos = spots.filter((s) => s.photo);
