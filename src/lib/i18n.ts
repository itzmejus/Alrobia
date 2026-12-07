export type Lang = "en" | "ar";
export const langs: Lang[] = ["en", "ar"];

/** Heading split into plain text and a gold-accented word. */
type Accented = { pre: string; accent: string; post: string };
type Named = { name: string; alt: string };

const en = {
  lang: "en" as Lang,
  dir: "ltr" as "ltr" | "rtl",
  altLang: "ar" as Lang,
  home: "/",
  switch: { href: "/ar", label: "عربي", aria: "اقرأ الموقع بالعربية" },

  meta: {
    title: "Alorobia Roastery | المحمصة الأوروبية · Coffee & Nuts, Abu Dhabi",
    description:
      "Alorobia Roastery, for coffee and nuts lovers. Freshly roasted coffee, nuts, dates, sweets and honey across six branches in Abu Dhabi.",
  },

  brand: { line1: "Alorobia", line2: "Roastery", full: "Alorobia Roastery", altFull: "المحمصة الأوروبية" },

  nav: {
    links: [
      { href: "#story", label: "Our Story" },
      { href: "#collection", label: "Collection" },
      { href: "#coffee", label: "Coffee" },
      { href: "#branches", label: "Branches" },
    ],
    order: "Order Online",
    menu: "Menu",
    open: "Open menu",
    close: "Close menu",
    homeAria: "Alorobia Roastery, home",
  },

  hero: {
    eyebrow: "Coffee & Nuts Roastery · Abu Dhabi",
    line1: "Freshly roasted,",
    line2: "every single day.",
    accent: "لعشاق القهوة والمكسرات",
    body: "Specialty coffee, premium nuts, dates, sweets and honey, roasted in-house and served with warm Emirati hospitality across six branches in the capital.",
    order: "Order Online",
    find: "Find a branch",
    imageAlt: "Arabic coffee, roasted beans, pistachios and cashews",
    stats: [
      { v: "6", s: "Branches", l: "Branches in Abu Dhabi" },
      { v: "23.1K", s: "Followers", l: "Followers on Instagram" },
      { v: "9", s: "Collections", l: "Product collections" },
    ],
  },

  story: {
    eyebrow: "Our Story",
    title: { pre: "Where the", accent: "aroma", post: "of the roast becomes a ritual." } as Accented,
    p1: "Alorobia Roastery was born from a simple love for good coffee and the perfect handful of nuts. Inspired by European roasting craft and rooted in Emirati hospitality, we roast, season and pack by hand so every visit fills the air with that unmistakable warmth.",
    p2: "Today our tree has grown into six branches across Abu Dhabi, each one a neighbourhood stop for cardamom-scented qahwa, fresh-from-the-roaster cashews, glistening dates and sweets to share.",
    img1Alt: "Inside the roastery: the coffee roaster, sacks of green beans and jars of nuts",
    img2Alt: "Freshly roasted cashews, pistachios and almonds",
    quote1: "Warm from the roaster,",
    quote2: "every single day.",
    pillars: [
      { t: "Roasted in-house", d: "Coffee and nuts are roasted in small batches in our own roastery, so what you take home is always at its freshest." },
      { t: "Carefully sourced", d: "Beans, nuts, dates and honey chosen from trusted origins, selected for flavour first, every single time." },
      { t: "Made for gathering", d: "From the morning qahwa to the evening majlis, we prepare the things that bring family and friends together." },
    ],
  },

  categories: {
    coffee: { name: "Coffee", alt: "القهوة", blurb: "Arabic, Turkish and espresso roasts, roasted in-house and ground to your liking." },
    nuts: { name: "Nuts", alt: "المكسرات", blurb: "Freshly roasted cashews, pistachios, almonds and signature seasoned mixes." },
    dates: { name: "Dates", alt: "التمور", blurb: "Premium varieties, the timeless companion to a cup of qahwa." },
    sweets: { name: "Sweets", alt: "الحلويات", blurb: "Chocolates, Turkish delight and treats for every gathering." },
    honey: { name: "Honey", alt: "العسل", blurb: "Pure, golden honeys selected for depth and aroma." },
    groceries: { name: "Groceries", alt: "المواد الغذائية", blurb: "Pantry essentials, spices and imported specialties." },
    dairies: { name: "Dairies", alt: "الألبان", blurb: "Cheeses, labneh and fresh dairy for the breakfast table." },
    pickles: { name: "Pickles", alt: "المخللات", blurb: "Bright, tangy pickles and olives in the old tradition." },
    shisha: { name: "Shisha", alt: "الشيشة", blurb: "Flavours and accessories for slow evenings." },
  } as Record<string, Named & { blurb: string }>,

  collection: {
    eyebrow: "The Collection",
    title: { pre: "A pantry of", accent: "fine", post: "things." } as Accented,
    intro: "Nine worlds under one roof, from the roaster's drum to your table. Explore in-store at any branch or order online.",
    shop: "Shop online",
    cta: { pre: "Order the whole", accent: "collection", post: "" } as Accented,
    ctaAlt: "اطلب الآن",
    imageSuffix: "at Alorobia Roastery",
  },

  coffee: {
    eyebrow: "The Coffee",
    title: { pre: "Find your", accent: "perfect", post: "cup." } as Accented,
    intro: "From a fragrant Emirati qahwa to a bold European espresso, explore the roasts our regulars return for.",
    tabs: "Coffee styles",
    body: "Body",
    aroma: "Aroma",
    roast: "Roast",
    items: [
      {
        name: "Arabic Coffee",
        alt: "قهوة عربية",
        roast: "Light Roast",
        notes: ["Cardamom", "Saffron", "Golden"],
        description: "The heart of Emirati hospitality. Lightly roasted beans blended with cardamom, and saffron if you wish, for a fragrant, golden qahwa.",
        pairing: "Best with dates",
      },
      {
        name: "Turkish Coffee",
        alt: "قهوة تركية",
        roast: "Medium-Dark Roast",
        notes: ["Cocoa", "Toasted", "Velvety"],
        description: "Ground ultra-fine for the cezve. A rich, velvety cup with a thick crema, plain or with a touch of cardamom.",
        pairing: "Best with Turkish delight",
      },
      {
        name: "Espresso Blend",
        alt: "إسبريسو",
        roast: "Dark Roast",
        notes: ["Dark chocolate", "Caramel", "Bold"],
        description: "A European-style blend built for the machine: syrupy shots that stand up beautifully to milk.",
        pairing: "Best with roasted almonds",
      },
    ],
    process: { pre: "From the drum,", accent: "to your table", post: "" } as Accented,
    steps: [
      { t: "Select", alt: "انتقاء", d: "Green beans and raw nuts hand-checked for size, colour and quality." },
      { t: "Roast", alt: "تحميص", d: "Small batches, watched closely, every origin roasted to its own sweet spot." },
      { t: "Grind & Season", alt: "طحن وتتبيل", d: "Ground to your brew, or seasoned with our own house spice blends." },
      { t: "Pack Fresh", alt: "تعبئة طازجة", d: "Sealed the same day so the aroma reaches your home intact." },
    ],
  },

  gallery: {
    eyebrow: "Inside our branches",
    title: { pre: "Fresh on our", accent: "shelves", post: "today." } as Accented,
    alts: [
      "Gift box of filled chocolates",
      "Freshly baked cookies tied with a ribbon",
      "Golden olive oil being poured",
      "Fresh fruit and vegetables in store",
      "Coffee and tea shelves in store",
      "Fresh white cheese",
      "Fresh green olives",
      "Traditional date-filled sweets",
    ],
  },

  branches: {
    eyebrow: "Our Branches",
    line1: "Six homes",
    title: { pre: "across the", accent: "capital.", post: "" } as Accented,
    intro: "Drop by to pick up your weekly roast, a bag of warm nuts straight from the roaster, or something sweet for your next gathering.",
    imageAlt: "Display bins of roasted nuts inside an Alorobia branch",
    locations1: "Locations in",
    locations2: "Abu Dhabi",
    directions: "Get directions",
    items: {
      defense: { name: "Defense", alt: "الدفاع", area: "Defense Street, Abu Dhabi" },
      muroor: { name: "Muroor", alt: "المرور", area: "Muroor, Abu Dhabi" },
      shakhbout: { name: "Shakhbout City", alt: "مدينة شخبوط", area: "Shakhbout City, Abu Dhabi" },
      khalifa: { name: "Khalifa City", alt: "مدينة خليفة", area: "Khalifa City, Abu Dhabi" },
      ghadeer: { name: "Al Ghadeer City", alt: "مدينة الغدير", area: "Al Ghadeer, Abu Dhabi" },
      hamdan: { name: "Hamdan", alt: "حمدان", area: "Hamdan Street, Abu Dhabi" },
    } as Record<string, Named & { area: string }>,
  },

  community: {
    eyebrow: "Join the family",
    followers: "23.1K",
    line1: "coffee & nuts lovers",
    line2: "already follow along.",
    intro: "New arrivals, fresh roasts and behind-the-scenes from the roastery, every week on our socials.",
    channels: { instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook" } as Record<string, string>,
  },

  footer: {
    cta: { pre: "Freshly roasted,", accent: "waiting for you.", post: "" } as Accented,
    sub: "Order online or visit any of our six branches across Abu Dhabi.",
    about: "For coffee and nuts lovers. Freshly roasted coffee, premium nuts, dates, sweets and honey.",
    explore: "Explore",
    onlineOrder: "Online Order",
    follow: "Follow us",
    branches: "Our branches · Abu Dhabi",
    rights: "© 2026 Alorobia Roastery. All rights reserved.",
    location: "Abu Dhabi, United Arab Emirates",
    top: "Back to top",
  },
};

export type Dict = typeof en;

const ar: Dict = {
  lang: "ar",
  dir: "rtl",
  altLang: "en",
  home: "/ar",
  switch: { href: "/", label: "EN", aria: "View the site in English" },

  meta: {
    title: "المحمصة الأوروبية | Alorobia Roastery · قهوة ومكسرات في أبوظبي",
    description:
      "المحمصة الأوروبية، لعشاق القهوة والمكسرات. قهوة محمّصة طازجة ومكسرات وتمور وحلويات وعسل في ستة فروع في أبوظبي.",
  },

  brand: { line1: "المحمصة", line2: "الأوروبية", full: "المحمصة الأوروبية", altFull: "Alorobia Roastery" },

  nav: {
    links: [
      { href: "#story", label: "قصتنا" },
      { href: "#collection", label: "تشكيلتنا" },
      { href: "#coffee", label: "القهوة" },
      { href: "#branches", label: "فروعنا" },
    ],
    order: "اطلب أونلاين",
    menu: "القائمة",
    open: "فتح القائمة",
    close: "إغلاق القائمة",
    homeAria: "المحمصة الأوروبية، الصفحة الرئيسية",
  },

  hero: {
    eyebrow: "محمصة قهوة ومكسرات · أبوظبي",
    line1: "تحميص طازج،",
    line2: "كل يوم بيومه.",
    accent: "For coffee and nuts lovers",
    body: "قهوة مختصة ومكسرات فاخرة وتمور وحلويات وعسل، نحمّصها في محمصتنا ونقدّمها بكرم الضيافة الإماراتية في ستة فروع في العاصمة.",
    order: "اطلب أونلاين",
    find: "اعثر على فرع",
    imageAlt: "قهوة عربية وحبوب بن محمّصة وفستق وكاجو",
    stats: [
      { v: "6", s: "فروع", l: "فروع في أبوظبي" },
      { v: "23.1 ألف", s: "متابع", l: "متابع على إنستغرام" },
      { v: "9", s: "تشكيلات", l: "تشكيلات من المنتجات" },
    ],
  },

  story: {
    eyebrow: "قصتنا",
    title: { pre: "حيث تتحوّل", accent: "رائحة", post: "التحميص إلى طقس يومي." },
    p1: "وُلدت المحمصة الأوروبية من حبٍّ بسيط للقهوة الطيبة ولحفنة المكسرات المثالية. مستلهمين حرفة التحميص الأوروبية ومتجذّرين في كرم الضيافة الإماراتية، نحمّص ونتبّل ونعبّئ بأيدينا، لتملأ كل زيارة المكان بذلك الدفء الذي لا يُنسى.",
    p2: "واليوم كبرت شجرتنا لتصبح ستة فروع في أنحاء أبوظبي، كلٌّ منها محطة قريبة منك لقهوة عربية بنكهة الهيل، وكاجو طازج من المحمصة، وتمور لامعة، وحلويات للمشاركة.",
    img1Alt: "داخل المحمصة: آلة التحميص وأكياس حبوب البن الخضراء وبرطمانات المكسرات",
    img2Alt: "كاجو وفستق ولوز محمّص طازج",
    quote1: "دافئة من المحمصة،",
    quote2: "كل يوم بيومه.",
    pillars: [
      { t: "تحميص في محمصتنا", d: "نحمّص القهوة والمكسرات على دفعات صغيرة في محمصتنا الخاصة، ليصل إلى بيتك كل ما تشتريه في أفضل حالاته طزاجةً." },
      { t: "انتقاء بعناية", d: "حبوب البن والمكسرات والتمور والعسل نختارها من مصادر موثوقة، والنكهة أولويتنا في كل مرة." },
      { t: "صُنعت للّمّة", d: "من قهوة الصباح إلى مجلس المساء، نجهّز كل ما يجمع العائلة والأصدقاء." },
    ],
  },

  categories: {
    coffee: { name: "القهوة", alt: "Coffee", blurb: "قهوة عربية وتركية وإسبريسو، نحمّصها في محمصتنا ونطحنها حسب رغبتك." },
    nuts: { name: "المكسرات", alt: "Nuts", blurb: "كاجو وفستق ولوز محمّص طازج، وخلطات متبّلة بوصفاتنا الخاصة." },
    dates: { name: "التمور", alt: "Dates", blurb: "أجود الأصناف، الرفيق الدائم لفنجان القهوة." },
    sweets: { name: "الحلويات", alt: "Sweets", blurb: "شوكولاتة وراحة حلقوم وحلويات لكل مناسبة." },
    honey: { name: "العسل", alt: "Honey", blurb: "عسل صافٍ ذهبي، مختار لعمق نكهته ورائحته." },
    groceries: { name: "المواد الغذائية", alt: "Groceries", blurb: "أساسيات المطبخ والبهارات والمنتجات المستوردة المميزة." },
    dairies: { name: "الألبان", alt: "Dairies", blurb: "أجبان ولبنة وألبان طازجة لمائدة الفطور." },
    pickles: { name: "المخللات", alt: "Pickles", blurb: "مخللات وزيتون بنكهة منعشة على الطريقة التقليدية." },
    shisha: { name: "الشيشة", alt: "Shisha", blurb: "معسّل وإكسسوارات لأمسيات هادئة." },
  },

  collection: {
    eyebrow: "تشكيلتنا",
    title: { pre: "خيرات", accent: "منتقاة", post: "بعناية." },
    intro: "تسعة عوالم تحت سقف واحد، من المحمصة إلى مائدتك. تسوّق في أي فرع من فروعنا أو اطلب أونلاين.",
    shop: "تسوّق أونلاين",
    cta: { pre: "اطلب", accent: "التشكيلة كاملة", post: "" },
    ctaAlt: "Order now",
    imageSuffix: "من المحمصة الأوروبية",
  },

  coffee: {
    eyebrow: "القهوة",
    title: { pre: "اكتشف فنجانك", accent: "المثالي", post: "" },
    intro: "من القهوة العربية العطرة إلى الإسبريسو الأوروبي الجريء، اكتشف التحميصات التي يعود إليها زبائننا دائماً.",
    tabs: "أنواع القهوة",
    body: "القوام",
    aroma: "الرائحة",
    roast: "التحميص",
    items: [
      {
        name: "قهوة عربية",
        alt: "Arabic Coffee",
        roast: "تحميص فاتح",
        notes: ["هيل", "زعفران", "ذهبية"],
        description: "قلب الضيافة الإماراتية. حبوب محمّصة تحميصاً فاتحاً ممزوجة بالهيل، ومع الزعفران إن رغبت، لقهوة ذهبية عطرة.",
        pairing: "ألذّ مع التمر",
      },
      {
        name: "قهوة تركية",
        alt: "Turkish Coffee",
        roast: "تحميص متوسط إلى غامق",
        notes: ["كاكاو", "محمّصة", "مخملية"],
        description: "مطحونة ناعمة جداً للركوة. فنجان غني ومخملي بوجه كثيف، سادة أو مع لمسة من الهيل.",
        pairing: "ألذّ مع راحة الحلقوم",
      },
      {
        name: "خلطة إسبريسو",
        alt: "Espresso Blend",
        roast: "تحميص غامق",
        notes: ["شوكولاتة داكنة", "كراميل", "قوية"],
        description: "خلطة على الطريقة الأوروبية مصمّمة لآلة الإسبريسو، بجرعات كثيفة تمتزج مع الحليب بشكل رائع.",
        pairing: "ألذّ مع اللوز المحمّص",
      },
    ],
    process: { pre: "من المحمصة،", accent: "إلى مائدتك", post: "" },
    steps: [
      { t: "انتقاء", alt: "Select", d: "نفحص حبوب البن الخضراء والمكسرات النيئة يدوياً من حيث الحجم واللون والجودة." },
      { t: "تحميص", alt: "Roast", d: "دفعات صغيرة تحت مراقبة دقيقة، وكل صنف يُحمّص إلى درجته المثالية." },
      { t: "طحن وتتبيل", alt: "Grind & Season", d: "نطحنها حسب طريقة تحضيرك، أو نتبّلها بخلطات البهارات الخاصة بنا." },
      { t: "تعبئة طازجة", alt: "Pack Fresh", d: "نغلّفها في اليوم نفسه لتصل رائحتها إلى بيتك كاملة." },
    ],
  },

  gallery: {
    eyebrow: "من داخل فروعنا",
    title: { pre: "طازج على", accent: "رفوفنا", post: "اليوم." },
    alts: [
      "علبة هدايا من الشوكولاتة المحشوة",
      "كوكيز طازجة مربوطة بشريطة",
      "زيت زيتون ذهبي يُسكب",
      "فواكه وخضروات طازجة في المتجر",
      "رفوف القهوة والشاي في المتجر",
      "جبنة بيضاء طازجة",
      "زيتون أخضر طازج",
      "حلويات تقليدية محشوة بالتمر",
    ],
  },

  branches: {
    eyebrow: "فروعنا",
    line1: "ستة فروع",
    title: { pre: "في قلب", accent: "العاصمة.", post: "" },
    intro: "مرّ علينا لتأخذ قهوتك الأسبوعية، أو كيس مكسرات دافئة من المحمصة مباشرة، أو شيئاً حلواً لعزومتك القادمة.",
    imageAlt: "صناديق عرض المكسرات المحمّصة داخل أحد فروع المحمصة الأوروبية",
    locations1: "فروع في",
    locations2: "أبوظبي",
    directions: "احصل على الاتجاهات",
    items: {
      defense: { name: "الدفاع", alt: "Defense", area: "شارع الدفاع، أبوظبي" },
      muroor: { name: "المرور", alt: "Muroor", area: "المرور، أبوظبي" },
      shakhbout: { name: "مدينة شخبوط", alt: "Shakhbout City", area: "مدينة شخبوط، أبوظبي" },
      khalifa: { name: "مدينة خليفة", alt: "Khalifa City", area: "مدينة خليفة، أبوظبي" },
      ghadeer: { name: "مدينة الغدير", alt: "Al Ghadeer City", area: "الغدير، أبوظبي" },
      hamdan: { name: "حمدان", alt: "Hamdan", area: "شارع حمدان، أبوظبي" },
    },
  },

  community: {
    eyebrow: "انضم إلى عائلتنا",
    followers: "23.1 ألف",
    line1: "من عشّاق القهوة والمكسرات",
    line2: "يتابعوننا بالفعل.",
    intro: "وصولات جديدة وتحميصات طازجة وكواليس من المحمصة، كل أسبوع على حساباتنا.",
    channels: { instagram: "إنستغرام", tiktok: "تيك توك", facebook: "فيسبوك" },
  },

  footer: {
    cta: { pre: "تحميص طازج،", accent: "بانتظارك.", post: "" },
    sub: "اطلب أونلاين أو زر أيّاً من فروعنا الستة في أبوظبي.",
    about: "لعشاق القهوة والمكسرات. قهوة محمّصة طازجة، مكسرات فاخرة، تمور وحلويات وعسل.",
    explore: "تصفّح",
    onlineOrder: "الطلب أونلاين",
    follow: "تابعنا",
    branches: "فروعنا · أبوظبي",
    rights: "© 2026 المحمصة الأوروبية. جميع الحقوق محفوظة.",
    location: "أبوظبي، الإمارات العربية المتحدة",
    top: "العودة للأعلى",
  },
};

export const dictionaries: Record<Lang, Dict> = { en, ar };
export const getDict = (lang: Lang) => dictionaries[lang];

/** Class for text shown in the page's secondary language. */
export const altFont = (t: Dict) => (t.altLang === "ar" ? "font-arabic" : "");
