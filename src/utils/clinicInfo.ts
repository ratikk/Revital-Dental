export const clinicInfo = {
  name: "Revital Dental",
  phone: "(254) 227-5777",
  displayPhone: "(254) 227-5777",
  // Text messages only (supplied by the office, 2026-12-29). Calls go to `phone`.
  textNumber: "(844) 943-2409",
  textLink: "sms:+18449432409",
  address: {
    line1: "4311 S 31st St Ste 145",
    city: "Temple",
    state: "TX",
    zip: "76502",
    full: "4311 S 31st St Ste 145, Temple, TX 76502"
  },
  email: "revitaldentaltx@gmail.com",
  // ✅ UPDATED: The specific Google Maps link you provided
  mapLink: "https://www.google.com/maps/place/Revital+Dental/@31.05756,-97.3760514,17z/data=!3m1!4b1!4m6!3m5!1s0x86456b77cbcefa79:0xcf1db0a8e3bdced7!8m2!3d31.0575554!4d-97.3734765!16s%2Fg%2F11q598fxmn!5m1!1e1?entry=ttu",
  // Opens the Google review form directly (Google "Ask for reviews" link)
  reviewLink: "https://g.page/r/CdfOveOosB3PEAE/review",
  // ✅ UPDATED: Exact coordinates for the iframe embed
  coordinates: {
    latitude: 31.0575554,
    longitude: -97.3734765
  },
  hours: {
    Monday: "8:30 AM – 4:30 PM",
    Tuesday: "8:30 AM – 4:30 PM",
    Wednesday: "By Appointment Only",
    Thursday: "8:30 AM – 4:30 PM",
    Friday: "8:30 AM – 4:30 PM",
    Saturday: "By Appointment Only",
    Sunday: "Closed"
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100083067285666",
    twitter: "https://x.com/revitaldentaltx",
    yelp: "https://www.yelp.com/biz/revital-dental-temple"
  },
  booking: {
    url: "https://book.useordo.ai/revital-dental"
  }
};

export type ClinicInfo = typeof clinicInfo;
export type BusinessHours = typeof clinicInfo.hours;

export default clinicInfo;
