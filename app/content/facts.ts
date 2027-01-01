/** The one place for facts about Pikup. Pages, search data and llms.txt all read from here. */
export const SITE_URL = "https://pikup.com.ng";

export const facts = {
  name: "Pikup",
  legalName: "Pikup Technologies",
  summary:
    "Pikup is a food delivery app for students and residents in Ikole-Ekiti, Nigeria.",
  email: "akintunde@pikup.com.ng",
  phone: "+2348088513703",
  phoneDisplay: "0808 851 3703",
  address: "Opposite Aloke N/P School, Ìlọ̀tin, Ìkọ̀lé-Èkìtì",
  social: {
    x: "https://x.com/pikuphq",
    instagram: "https://www.instagram.com/pikuphq",
    linkedin: "https://www.linkedin.com/company/pikup-hq/",
  },
  stores: {
    ios: "https://apps.apple.com/ng/app/pikup/id6757652766",
    android: "https://play.google.com/store/apps/details?id=com.pikuphq.pikupuser",
  },
} as const;
