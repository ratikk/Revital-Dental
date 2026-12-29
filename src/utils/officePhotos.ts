import type { ImageMetadata } from 'astro';
import entrance from '../assets/images/office/entrance.jpg';
import frontDesk from '../assets/images/office/front-desk.jpg';
import treatmentRoom from '../assets/images/office/treatment-room.jpg';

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
    photo: entrance,
    alt: 'The front of our office: glass doors under a gray awning, with the blue and green Revital Dental sign above.',
  },
  {
    heading: 'Start here when you arrive',
    copy: 'Our team will help you check in and answer any paperwork questions.',
    photo: frontDesk,
    alt: 'Our front desk and waiting area, with a wood counter, flowers and chairs by the window.',
  },
  {
    heading: "See where you'll meet your dentist",
    copy: "We'll talk through what brought you in and explain what to expect.",
    photo: treatmentRoom,
    alt: 'A treatment room with a blue dental chair, a wall-mounted TV and a wall that reads: A smile is the prettiest thing you can wear.',
  },
];

export const officePhotos = spots.filter((s) => s.photo);
