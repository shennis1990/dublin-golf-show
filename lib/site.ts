export const siteConfig = {
  name: "Dublin Golf Show",
  shortName: "DGS",
  title: "Dublin Golf Show 2027 | Ireland's Festival of Golf",
  description:
    "Dublin Golf Show 2027 — Ireland's Festival of Golf. Experience the latest golf equipment, technology, travel, apparel and more at RDS Simmonscourt, Summer 2027.",
  ogDescription:
    "Dublin Golf Show 2027 — Ireland's Festival of Golf. Experience the latest golf equipment, technology, travel, apparel and more at RDS Simmonscourt, Summer 2027.",
  keywords: [
    "Dublin Golf Show",
    "Golf Show Ireland",
    "Golf Expo",
    "Golf Exhibition",
    "Golf Event Dublin",
    "Golf Ireland",
    "Golf Equipment",
    "Golf Travel",
    "RDS Golf Show",
  ],
  author: "Dublin Golf Show",
  locale: "en_IE",
  themeColor: "#0A111C",
  backgroundColor: "#0A111C",
  email: "hello@dublingolfshow.ie",
  /** Production origin — override with NEXT_PUBLIC_SITE_URL */
  get url() {
    return (
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      "https://www.dublingolfshow.ie"
    );
  },
  event: {
    name: "Dublin Golf Show 2027",
    dates: "Summer 2027",
    startDate: "2027",
    endDate: "2027",
    locationName: "RDS Simmonscourt",
    streetAddress: "Simmonscourt Road",
    addressLocality: "Dublin",
    postalCode: "D04",
    addressCountry: "IE",
  },
  social: {
    instagram: "https://www.instagram.com/dublingolfshow",
    linkedin: "https://www.linkedin.com/company/dublin-golf-show/",
    facebook: "https://www.facebook.com/dublingolfshow",
  },
  organiser: {
    name: "JKLM Media",
    path: "/about-the-event-organiser",
    legalName: "JKLM Media DAC, Dublin, Ireland.",
  },
  terms: {
    path: "/terms",
  },
  irishOpen: {
    path: "/register-irish-open",
  },
} as const;

export type SiteConfig = typeof siteConfig;
