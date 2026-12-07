export interface TapePower {
  title: string;
  description: string;
}

export interface TapeSiblingColor {
  name: string;
  hex: string;
  faceHex: string;
  textHex: string;
}

export interface TapeProduct {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  rollTitleLines: [string, string];
  rollFooter: string;
  rollSpec: string;
  rollBottomNote: string;
  archetypeTop: string;
  archetypeMain: string;
  characterName: string;
  colors: {
    bg: string;
    word: string;
    tagBg: string;
    tagInk: string;
    ink: string;
    ring: string;
    rollOuter: string;
    rollFace: string;
    rollInk: string;
    rollFooterColor: string;
  };
  tags: [string, string, string];
  sliderCopy: string;
  detailTagline: string;
  originStory: string;
  powers: [TapePower, TapePower, TapePower];
  quote: string;
  showcasePhotos: [string, string];
  stripStyle: 'masking' | 'clear' | 'cloth' | 'kraft';
  siblingColors?: TapeSiblingColor[];
}

export interface NewsArticle {
  id: string;
  slug: string;
  category: 'NEWS' | 'EVENT';
  title: string;
  day: string;
  monthYear: string;
  summary: string;
  body: string[];
  image: string;
  imageAlt: string;
  accentBg: string;
}

export const IMAGES = {
  lemonWatercolor: '/src/assets/images/hero_lemon_watercolor_1796678116257.jpg',
  giftBox: '/src/assets/images/hero_gift_box_1796678116722.jpg',
  createCraft: '/src/assets/images/lifestyle_create_craft_1796678116801.jpg',
  fixCloth: '/src/assets/images/lifestyle_fix_cloth_1796678118690.jpg',
  protectPacking: '/src/assets/images/lifestyle_protect_packing_1796678118130.jpg',
  makeItStickArms: '/src/assets/images/make_it_stick_arms_1796678118348.jpg',
} as const;

export const TAPE_PRODUCTS: TapeProduct[] = [
  {
    id: 'masking',
    slug: 'masking',
    name: 'Masking tape',
    shortLabel: 'Masking Tape',
    rollTitleLines: ['MASKING', 'TAPE'],
    rollFooter: 'NORMAL',
    rollSpec: 'FULL LENGTH 36MM X 15Y',
    rollBottomNote: 'Perfect for everyday bundling, labeling & light paint work!',
    archetypeTop: 'THE',
    archetypeMain: 'CREATIVE',
    characterName: 'Handy Andy',
    colors: {
      bg: '#FA8005',
      word: '#FCD805',
      tagBg: '#FFDC13',
      tagInk: '#B85D00',
      ink: '#FFF3B0',
      ring: '#FFF1A2',
      rollOuter: '#F8A918',
      rollFace: '#FFE000',
      rollInk: '#111111',
      rollFooterColor: '#FFFFFF',
    },
    tags: ['LABELING', 'PAINT WORK', 'BUNDLING'],
    sliderCopy:
      'Always ready for school projects, quick labels, and weekend crafts. Easygoing. Comes off clean. No drama.',
    detailTagline:
      'Adaptable, dependable, and always ready for the next job. The one who never complains, no matter what you throw at him.',
    originStory:
      'Handy Andy is the jack of all trades. Painting, labelling, bundling, light sealing, whatever the job, he shows up ready and gets it done without breaking a sweat.',
    powers: [
      {
        title: 'SUPER CLEAN STRENGTH',
        description: 'Strong enough for a light carton, clean enough for a paint job',
      },
      {
        title: 'TRUSTED PRO',
        description: 'Reliable across the board, whatever the task throws at him',
      },
      {
        title: 'TRACE FREE',
        description: 'Leaves no trace: removable, residue-free, every time',
      },
    ],
    quote: 'The day you only needed one tape, and it handled everything.',
    showcasePhotos: [IMAGES.createCraft, IMAGES.lemonWatercolor],
    stripStyle: 'masking',
  },
  {
    id: 'double',
    slug: 'double',
    name: 'Double-sided tissue tape',
    shortLabel: 'Double-Sided Tissue',
    rollTitleLines: ['DOUBLE-SIDED', 'TISSUE TAPE'],
    rollFooter: 'ARTS & CRAFT',
    rollSpec: 'FULL LENGTH 6MM X 9 METRE',
    rollBottomNote: 'Perfect for seamless bonding, clean craft work & gift wrapping magic!',
    archetypeTop: 'THE',
    archetypeMain: 'TRUSTY',
    characterName: 'Sam',
    colors: {
      bg: '#50CBFF',
      word: '#007DB2',
      tagBg: '#0E75A3',
      tagInk: '#BCEBFF',
      ink: '#004E70',
      ring: '#A8DCF0',
      rollOuter: '#27A6DF',
      rollFace: '#9BE0FA',
      rollInk: '#06263A',
      rollFooterColor: '#FFFFFF',
    },
    tags: ['INVISIBLE HOLDING', 'SMOOTH MOUNTING', 'QUICK PATCHING'],
    sliderCopy:
      'The kind of tape that commits. Strong hold on both sides, easy to use, hard to let go.',
    detailTagline:
      'Reserved, precise, and completely unbothered by the lack of recognition. He knows what he did.',
    originStory:
      'Sam realised early on that the best work is the kind nobody notices. While everyone else wanted the spotlight, he chose the background and quietly became the most indispensable one in the room.',
    powers: [
      {
        title: 'SUPER CLEAN HOLD',
        description: 'Zero visibility: holds without a trace',
      },
      {
        title: 'CRAFT READY',
        description: 'Works beautifully on paper, fabric, and décor',
      },
      {
        title: 'GIFT MASTERY',
        description: 'Makes your gift wrapping look suspiciously professional',
      },
    ],
    quote: 'A display so seamless, nobody thinks to ask how you pulled it off.',
    showcasePhotos: [IMAGES.giftBox, IMAGES.createCraft],
    stripStyle: 'clear',
  },
  {
    id: 'stationery',
    slug: 'stationery',
    name: 'Stationery tape',
    shortLabel: 'Stationery Tape',
    rollTitleLines: ['STATIONERY', 'TAPE'],
    rollFooter: 'CELLO • EASY-TEAR',
    rollSpec: 'FULL LENGTH 48MM X 50 METRE',
    rollBottomNote: 'Perfect for everyday wrapping, mending & creative fun!',
    archetypeTop: 'THE',
    archetypeMain: 'BUDDY',
    characterName: 'Lucy',
    colors: {
      bg: '#FF7B5F',
      word: '#A82712',
      tagBg: '#9E2A12',
      tagInk: '#FFD5CA',
      ink: '#6B1707',
      ring: '#FFD9C2',
      rollOuter: '#CA4724',
      rollFace: '#F7A98B',
      rollInk: '#1A0B08',
      rollFooterColor: '#FFFFFF',
    },
    tags: ['SMALL REPAIRS', 'STICK & GO', 'DESK DRAWER ESSENTIAL'],
    sliderCopy:
      'From broken corners to last-minute projects. Easy to tear. Easy to use. Weirdly reliable.',
    detailTagline:
      'Light, neat, and effortlessly charming. Small but never underestimated. The one who makes everything look intentional.',
    originStory:
      'Lucy showed up on a gift-wrapping table one December and never really left. She realised pretty quickly that the finishing touch is the one people actually remember.',
    powers: [
      {
        title: 'SUPER GENTLE HOLD',
        description: 'Perfect for delicate materials',
      },
      {
        title: 'GIFT PERFECT',
        description: 'Makes gift wrapping look like you actually tried',
      },
      {
        title: 'INVISIBLE SEAL',
        description: 'Invisible on paper: clean and seamless',
      },
    ],
    quote: 'A gift that looks like it was wrapped with actual love.',
    showcasePhotos: [IMAGES.giftBox, IMAGES.lemonWatercolor],
    stripStyle: 'clear',
  },
  {
    id: 'cloth',
    slug: 'cloth',
    name: 'Cloth tape',
    shortLabel: 'Cloth Tape',
    rollTitleLines: ['CLOTH', 'TAPE'],
    rollFooter: 'NORMAL • BLACK',
    rollSpec: 'FULL LENGTH 48MM X 6Y',
    rollBottomNote: 'Perfect for tough fixes, quick hacks & all-around hero work!',
    archetypeTop: 'THE',
    archetypeMain: 'FIXER',
    characterName: 'Frank',
    colors: {
      bg: '#2E3EAC',
      word: '#101E83',
      tagBg: '#172795',
      tagInk: '#C4CCFF',
      ink: '#C9D0FF',
      ring: '#D9D2F7',
      rollOuter: '#5D66D4',
      rollFace: '#B6B9F4',
      rollInk: '#0A0D35',
      rollFooterColor: '#FFFFFF',
    },
    tags: ['QUICK FIX', 'STRONG REPAIRS', 'BUNDLING'],
    sliderCopy: 'Doesn’t talk much. Just holds everything together. Rain or shine.',
    detailTagline:
      'Practical, no-drama, and quietly heroic. Doesn’t need a plan, only five seconds.',
    originStory:
      'Frank didn’t choose the problem-solver life. The problem-solver life chose him. He’s been the guy people call in a panic ever since, and he’s never once said no.',
    powers: [
      {
        title: 'SUPER SECURE BUNDLING',
        description: 'Bundling cables, pipes, or anything awkward',
      },
      {
        title: 'ROUGH READY',
        description: 'Grips rough and uneven surfaces with ease',
      },
      {
        title: 'QUICK FIX',
        description: 'Quick fixes that somehow end up being permanent ones',
      },
    ],
    quote:
      'The repair that bought you just enough time, and in some cases, held on for a lifetime.',
    showcasePhotos: [IMAGES.fixCloth, IMAGES.protectPacking],
    stripStyle: 'cloth',
    siblingColors: [
      { name: 'Black', hex: '#1A1C26', faceHex: '#B6B9F4', textHex: '#FFFFFF' },
      { name: 'Cobalt', hex: '#2E3EAC', faceHex: '#A7B4FF', textHex: '#FFFFFF' },
      { name: 'Crimson', hex: '#C62828', faceHex: '#FFBAB4', textHex: '#FFFFFF' },
      { name: 'Silver', hex: '#7F8694', faceHex: '#E5E8EE', textHex: '#111827' },
      { name: 'Emerald', hex: '#147A3C', faceHex: '#B6F2CB', textHex: '#FFFFFF' },
    ],
  },
  {
    id: 'opp',
    slug: 'opp',
    name: 'OPP tape',
    shortLabel: 'OPP Tape',
    rollTitleLines: ['OPP', 'TAPE'],
    rollFooter: 'NORMAL • CLEAR',
    rollSpec: 'FULL LENGTH 48MM X 50 METRE',
    rollBottomNote: 'Perfect for sealing, packing & sticking with style!',
    archetypeTop: 'THE',
    archetypeMain: 'RELIABLE',
    characterName: 'Big Barry',
    colors: {
      bg: '#B6FE00',
      word: '#52AF16',
      tagBg: '#003900',
      tagInk: '#E7FF8F',
      ink: '#003900',
      ring: '#E4F7A8',
      rollOuter: '#8BD900',
      rollFace: '#D8FF4D',
      rollInk: '#003900',
      rollFooterColor: '#003900',
    },
    tags: ['SEALING', 'PACKAGING', 'WRAPPING'],
    sliderCopy: 'Moving house? Packing chaos? This one shows up every time.',
    detailTagline:
      'Steady, no-nonsense. The strong heroic type who lets his grip do the talking.',
    originStory:
      'Built for the big leagues. Big Barry showed up the day someone taped a fragile box with the wrong tape and watched it arrive in pieces. Never again.',
    powers: [
      {
        title: 'SUPER HEAVY DUTY',
        description: 'Built for heavy loads and long hauls',
      },
      {
        title: 'BOX SEALER',
        description: 'Seals boxes so well, they arrive looking like you personally escorted them.',
      },
      {
        title: 'NEAT SEAL',
        description: 'Seals so clean it looks professional',
      },
    ],
    quote: 'Your parcel arriving exactly the way you packed it.',
    showcasePhotos: [IMAGES.protectPacking, IMAGES.makeItStickArms],
    stripStyle: 'kraft',
    siblingColors: [
      { name: 'Clear', hex: '#8BD900', faceHex: '#D8FF4D', textHex: '#003900' },
      { name: 'Tan', hex: '#A9784A', faceHex: '#E8C59B', textHex: '#2E1A08' },
      { name: 'Fragile Red', hex: '#D93426', faceHex: '#FFCBC4', textHex: '#FFFFFF' },
    ],
  },
  {
    id: 'opp-quiet',
    slug: 'opp-quiet',
    name: 'OPP tape, low noise',
    shortLabel: 'OPP Low Noise',
    rollTitleLines: ['OPP', 'TAPE'],
    rollFooter: 'LOW NOISE',
    rollSpec: 'FULL LENGTH 48MM X 40 METRE',
    rollBottomNote: 'Perfect for sealing, packing & sticking with style!',
    archetypeTop: 'THE',
    archetypeMain: 'SILENT',
    characterName: 'Quiet Quinn',
    colors: {
      bg: '#F7D000',
      word: '#A88700',
      tagBg: '#8A6F00',
      tagInk: '#FFF1AE',
      ink: '#4D3D00',
      ring: '#FFF0B0',
      rollOuter: '#CEB600',
      rollFace: '#FFF475',
      rollInk: '#171400',
      rollFooterColor: '#FFFFFF',
    },
    tags: ['CHILL BUNDLING', 'QUIET LABELING', 'SOFT PACKING'],
    sliderCopy:
      'Perfect for calm packers, quiet workers, and people who tape at 2AM. Soft roll. Strong stick.',
    detailTagline:
      'Steady, dependable, and impossible to hear coming. The one who gets the job done without making a scene.',
    originStory:
      'Quiet Quinn grew up in a house full of loud tape-pullers and winced every single time. He figured out early that strength and silence can go together. So he became the one that held just as firmly, with the volume turned down.',
    powers: [
      {
        title: 'SUPER QUIET UNROLL',
        description: 'Unrolls at a whisper, so the screech of regular tape stays out of the room',
      },
      {
        title: 'HUSH SEAL',
        description: 'Seals boxes quietly, whether it’s mid-call or after bedtime',
      },
      {
        title: 'FIRM HOLD',
        description: 'Holds as firmly as regular OPP, so the quiet is the only thing that changes',
      },
    ],
    quote: 'Your parcel arriving exactly the way you packed it, without anyone hearing it happen.',
    showcasePhotos: [IMAGES.protectPacking, IMAGES.createCraft],
    stripStyle: 'clear',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'three-generations-face',
    slug: 'same-tape-three-generations-finally-a-face',
    category: 'NEWS',
    title: 'Same Tape. Three Generations of It. Finally, a Face.',
    day: '09',
    monthYear: 'SEP 2026',
    summary:
      'After decades of quietly holding Malaysian homes, studios, and parcels together, SweetTape steps out with bold colour-coded personalities built for everyday life.',
    body: [
      'For three generations, SB Tape Group has made the rolls tucked inside kitchen drawers, school pencil cases, hardware shelves, and moving-day boxes across Malaysia.',
      'Walk down any aisle and you notice the same thing: rows of plain, industrial-looking rolls that all blur together. Same cardboard core, same forgettable wrapper.',
      'We did not want to be louder—we wanted to be clearer, easier to choose, recognisable, and more human. Each SweetTape roll now wears its job right on its face, with distinct colour coding and zero guesswork.',
      'Whether it is Handy Andy keeping watercolour edges crisp, Frank rescuing a broken chair leg in five seconds, or Quiet Quinn sealing midnight orders without waking the house, it is the exact same trusted hold—finally with a face.',
    ],
    image: IMAGES.makeItStickArms,
    imageAlt: 'Colorful SweetTape rolls cradled in someone’s arms',
    accentBg: '#B6FE00',
  },
  {
    id: 'mr-diy-launch',
    slug: 'sweet-tape-now-at-mr-diy',
    category: 'EVENT',
    title: 'Need to Stick? Get It Quick. SweetTape Is Now at MR.D.I.Y',
    day: '07',
    monthYear: 'JUL 2026',
    summary:
      'Find all six members of the SweetTape family on store shelves nationwide—ready for moving day chaos, school projects, and last-minute fixes.',
    body: [
      'Good tape should never be hard to find when a parcel needs sealing or a school diorama is due at 8AM.',
      'SweetTape has officially rolled onto shelves at MR.D.I.Y stores nationwide, featuring the complete six-roll family: Masking, Double-Sided Tissue, Stationery, Cloth, OPP Normal, and OPP Low Noise.',
      'Look out for the bright lime-green and bold colour-coded displays in the stationery and hardware aisles—pick your player, pull clean, and make it stick.',
    ],
    image: IMAGES.protectPacking,
    imageAlt: 'Hands sealing a cardboard moving parcel box with clear packing tape',
    accentBg: '#FA8005',
  },
];
