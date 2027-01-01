export const values = [
  { name: "Belly first", meaning: "We start with the hungry person. If an idea suits us but leaves them waiting, it’s a bad idea." },
  { name: "Food no dey wait", meaning: "Hot food has a deadline. We move fast, and we never use speed as an excuse to be careless." },
  { name: "Say it with your chest", meaning: "Late? Sold out? Our fault? We say so early, then we put it right." },
  { name: "Everybody must chop", meaning: "Customers eat, vendors sell, riders earn. If one of them goes hungry, the deal is bad." },
  { name: "Small town, full portion", meaning: "Ikole gets our best, not a smaller version of it. So does every town after." },
] as const;

export const founders = [
  { name: "Akintunde Owojori", role: "Co-founder and CEO", bio: "Quirky nerd, software engineer and chess player. No longer hungry.", photo: "/team/akintunde.webp" },
  { name: "Oluwayimika Michael", role: "Co-founder and Engineering Lead", bio: "Fellow nerd and mechatronics engineering graduate.", photo: "/team/oluwayimika.webp" },
] as const;

/** Everyone else. Add `role`, or `photo` with a picture in public/team, and the card changes by itself. */
export const team: readonly { name: string; role?: string; photo?: string }[] = [
  { name: "Xela" },
  { name: "Kisira" },
  { name: "Sarah" },
  { name: "Temitayo" },
  { name: "Boluwatife" },
  { name: "Peter" },
  { name: "Handy" },
];
