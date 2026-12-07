export const site = {
  name: "Alorobia Roastery",
  nameAr: "المحمصة الأوروبية",
  tagline: "For coffee and nuts lovers",
  taglineAr: "لعشاق القهوة والمكسرات",
  city: "Abu Dhabi",
  followers: "23.1K",
  orderUrl: "https://bit.ly/3ZaxKwn",
  socials: {
    instagram: "https://www.instagram.com/alorobiaroastery/",
    tiktok: "https://www.tiktok.com/@alorobia_roastery",
    facebook: "https://www.facebook.com/AlorobiaRoastery",
  },
};

export type Branch = {
  name: string;
  nameAr: string;
  area: string;
  map: string;
};

export const branches: Branch[] = [
  { name: "Defense", nameAr: "فرع الدفاع", area: "Defense Street, Abu Dhabi", map: "https://maps.app.goo.gl/Yu3AauGgQoQzgFgv6" },
  { name: "Muroor", nameAr: "فرع المرور", area: "Muroor, Abu Dhabi", map: "https://maps.app.goo.gl/DsHS51vw9MF28Rnz6" },
  { name: "Shakhbout City", nameAr: "فرع مدينة شخبوط", area: "Shakhbout City, Abu Dhabi", map: "https://maps.app.goo.gl/g4c4NUeVBsMpwuuX7" },
  { name: "Khalifa City", nameAr: "فرع مدينة خليفة", area: "Khalifa City, Abu Dhabi", map: "https://maps.app.goo.gl/u7VdU9jaJeY3HDip9" },
  { name: "Al Ghadeer City", nameAr: "فرع مدينة الغدير", area: "Al Ghadeer, Abu Dhabi", map: "https://www.google.com/maps?q=24.841827392578125,55.028045654296875&z=17&hl=en" },
  { name: "Hamdan", nameAr: "فرع حمدان", area: "Hamdan Street, Abu Dhabi", map: "https://www.google.com/maps?q=24.488561630249023,54.35843276977539&z=17&hl=en" },
];

export type Category = {
  key: string;
  name: string;
  nameAr: string;
  blurb: string;
  image: string;
  real?: boolean;
};

export const categories: Category[] = [
  { key: "coffee", name: "Coffee", nameAr: "القهوة", blurb: "Arabic, Turkish and espresso roasts — roasted in-house and ground to your liking.", image: "/images/cat-coffee.webp" },
  { key: "nuts", name: "Nuts", nameAr: "المكسرات", blurb: "Freshly roasted cashews, pistachios, almonds and signature seasoned mixes.", image: "/images/cat-nuts.webp" },
  { key: "dates", name: "Dates", nameAr: "التمور", blurb: "Premium varieties, the timeless companion to a cup of qahwa.", image: "/images/cat-dates.webp" },
  { key: "sweets", name: "Sweets", nameAr: "الحلويات", blurb: "Chocolates, Turkish delight and treats for every gathering.", image: "/images/ig/chocolates.webp", real: true },
  { key: "honey", name: "Honey", nameAr: "العسل", blurb: "Pure, golden honeys selected for depth and aroma.", image: "/images/cat-honey.webp" },
  { key: "groceries", name: "Groceries", nameAr: "المواد الغذائية", blurb: "Pantry essentials, spices and imported specialties.", image: "/images/ig/olive-oil.webp", real: true },
  { key: "dairies", name: "Dairies", nameAr: "الألبان", blurb: "Cheeses, labneh and fresh dairy for the breakfast table.", image: "/images/ig/cheese.webp", real: true },
  { key: "pickles", name: "Pickles", nameAr: "المخللات", blurb: "Bright, tangy pickles and olives in the old tradition.", image: "/images/ig/olives.webp", real: true },
  { key: "shisha", name: "Shisha", nameAr: "الشيشة", blurb: "Flavours and accessories for slow evenings.", image: "/images/cat-shisha.webp" },
];

export const navLinks = [
  { href: "#story", label: "Our Story" },
  { href: "#collection", label: "Collection" },
  { href: "#coffee", label: "Coffee" },
  { href: "#branches", label: "Branches" },
];
