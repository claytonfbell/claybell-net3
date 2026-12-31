import type { ImageKey } from '#/images'

export type Layout = '40%' | '60%' | '65%' | '75%' | 'TKL' | 'M0110'
export type Material = 'Metal' | 'Wood' | 'Plastic'

export interface KeyboardPhoto {
  image: ImageKey
  alt: string
  caption: string
}

export interface Keyboard {
  slug: string
  name: string
  summary: string
  layout?: Layout
  material?: Material
  keycaps?: string
  switches?: string
  pcb?: string
  photos: KeyboardPhoto[]
}

export const keyboards: Keyboard[] = [
  {
    slug: 'sa-1976-65',
    name: 'SA 1976, 65%',
    summary:
      'A 65% build in SA 1976, photographed beside two of its neighbours.',
    layout: '65%',
    keycaps: 'SA 1976',
    switches: 'Cherry Brown',
    pcb: 'dz65rgb',
    photos: [
      {
        image: '1976',
        alt: 'Three custom keyboards on a wooden desk, including one dressed in multicoloured SA 1976 keycaps.',
        caption: 'SA 1976 in good company',
      },
    ],
  },
  {
    slug: 'laser-cut-copper',
    name: 'Laser-cut Copper',
    summary: 'A tenkeyless copper plate, SA 1976 keycaps and exposed switches.',
    layout: 'TKL',
    material: 'Metal',
    keycaps: 'SA 1976',
    photos: [
      {
        image: 'copper1',
        alt: 'A copper keyboard plate with colourful 1976 keycaps, illuminated by rainbow backlighting.',
        caption: 'Angle',
      },
      {
        image: 'copper2',
        alt: 'A tenkeyless copper keyboard with SA 1976 keycaps, a black coiled cable, and a mug of coffee in the background.',
        caption: 'Front',
      },
      {
        image: 'copper3',
        alt: 'The back of a polished copper keyboard plate beside a black keycap set.',
        caption: 'Back',
      },
    ],
  },
  {
    slug: 'melgeek-60',
    name: 'MelGeek 60%',
    summary: 'A robin’s-egg blue 60% with SA Ice Cap keycaps and a mint cable.',
    layout: '60%',
    material: 'Plastic',
    keycaps: 'SA Ice Cap',
    photos: [
      {
        image: 'melgeek-robin-egg-blue',
        alt: 'A robin’s-egg blue 60% keyboard with cream keycaps and a mint-green coiled cable.',
        caption: 'Front',
      },
    ],
  },
  {
    slug: 'wood-case-60',
    name: 'Wood Case 60%',
    summary:
      'A 60% in a magnetic-lidded wood case with pastel keycaps and Cherry Browns.',
    layout: '60%',
    material: 'Wood',
    keycaps: 'Cherry Chalk-A PBT',
    switches: 'Cherry Brown',
    pcb: 'bm60rgb',
    photos: [
      {
        image: 'wood-open',
        alt: 'A 60% keyboard in a wooden case with the magnetic lid removed, wearing pastel keycaps.',
        caption: 'Open',
      },
      {
        image: 'wood-closed',
        alt: 'The closed wooden lid of a keyboard case, showing the grain and a pale edge.',
        caption: 'Closed',
      },
    ],
  },
  {
    slug: 'laser-cut-brass',
    name: 'Laser-cut Brass',
    summary:
      'A laser-cut brass plate with black keycaps and an “html” engraving underneath.',
    layout: '65%',
    material: 'Metal',
    photos: [
      {
        image: 'brass1',
        alt: 'A polished brass keyboard plate with black keycaps and warm backlighting.',
        caption: 'Angle',
      },
      {
        image: 'brass2',
        alt: 'A laser-cut brass keyboard with black keycaps and a coiled black cable.',
        caption: 'Front',
      },
      {
        image: 'brass3',
        alt: 'The underside of a brass keyboard plate engraved with “html” in lowercase letters.',
        caption: 'Back',
      },
    ],
  },
  {
    slug: 'laser-cut-stainless-steel',
    name: 'Laser-cut Stainless Steel',
    summary:
      'A laser-cut steel plate with exposed fasteners and warm backlighting.',
    layout: '65%',
    material: 'Metal',
    photos: [
      {
        image: 'stainless1',
        alt: 'A laser-cut stainless steel keyboard seen from an angle, fitted with black keycaps.',
        caption: 'Front',
      },
      {
        image: 'stainless2',
        alt: 'Black keycaps with a single orange key on a laser-cut stainless steel plate, glowing with warm backlighting.',
        caption: 'Backlit',
      },
      {
        image: 'stainless3',
        alt: 'Close-up of the laser-cut steel layers and fasteners along the edge of a keyboard.',
        caption: 'Profile',
      },
    ],
  },
  {
    slug: 'idobao-id80-v2',
    name: 'IDOBAO ID80 V2',
    summary:
      'A 75% aluminium board with MT3 Extended 2048 keycaps and a white cable.',
    layout: '75%',
    material: 'Metal',
    keycaps: 'MT3 Extended 2048',
    photos: [
      {
        image: 'IDOBAO',
        alt: 'A pale 75% keyboard with beige sculpted keycaps and a white coiled cable, lit by pink light.',
        caption: 'Front',
      },
    ],
  },
  {
    slug: 'ryloo-m0110',
    name: 'Ryloo Studio “Hello” M0110',
    summary: 'An olive-green M0110 tribute with chunky beige keycaps.',
    layout: 'M0110',
    material: 'Plastic',
    photos: [
      {
        image: 'green-m0110',
        alt: 'An olive-green compact keyboard with spherical beige keycaps on a green case.',
        caption: 'Front',
      },
    ],
  },
  {
    slug: '75-orange',
    name: '75% Orange',
    summary:
      'An orange KBD75 with Drop MT3 Skiidata keycaps and Cherry Browns.',
    layout: '75%',
    material: 'Metal',
    keycaps: 'Drop MT3 Skiidata',
    switches: 'Cherry Brown',
    pcb: 'kbd75-rev1',
    photos: [
      {
        image: 'kbdfans-75-orange',
        alt: 'An orange 75% keyboard with dark grey keycaps and a bright orange coiled cable.',
        caption: 'Front',
      },
    ],
  },
  {
    slug: '75-black',
    name: '75% Black',
    summary: 'A black KBD75 with IFK 808-Boom keycaps and orange-red accents.',
    layout: '75%',
    material: 'Metal',
    keycaps: 'IFK 808-Boom',
    pcb: 'kbd75-rev1',
    photos: [
      {
        image: 'kbdfans-75-black',
        alt: 'A black 75% keyboard with red, orange, and yellow accent keycaps and a black coiled cable on a wooden desk.',
        caption: 'Front',
      },
    ],
  },
  {
    slug: 'orange-75-cream',
    name: 'Orange 75% with Cream Caps',
    summary:
      'An orange 75% paired with cream keycaps and small orange accents.',
    layout: '75%',
    material: 'Metal',
    photos: [
      {
        image: 'orange1',
        alt: 'A 75% keyboard with an orange case, cream keycaps, and orange accent keys.',
        caption: 'Front',
      },
      {
        image: 'orange2',
        alt: 'Angled view of an orange 75% keyboard with cream and orange keycaps.',
        caption: 'Angle',
      },
    ],
  },
  {
    slug: '60-black',
    name: '60% Black',
    summary: 'A stealthy 60% with Maxkey black SA keycaps and Cherry Blues.',
    layout: '60%',
    keycaps: 'Maxkey Black Doubleshot ABS SA',
    switches: 'Cherry Blue',
    pcb: 'dz60rgbv2',
    photos: [
      {
        image: 'black1',
        alt: 'A black 60% keyboard with dark keycaps and a black coiled cable.',
        caption: 'Profile',
      },
      {
        image: 'black2',
        alt: 'A black 60% keyboard with purple RGB backlighting turned on.',
        caption: 'Lights on',
      },
    ],
  },
  {
    slug: 'yellow-60',
    name: 'Yellow 60%',
    summary: 'A MelGeek Mojo60 in yellow with Cherry PBT dye-sub keycaps.',
    layout: '60%',
    keycaps: 'Cherry PBT dye-sub',
    switches: 'Cherry Blue',
    pcb: 'dz60',
    photos: [
      {
        image: 'yellow',
        alt: 'A 60% keyboard in a yellow case with dark, cream, and yellow keycaps.',
        caption: 'Front',
      },
      {
        image: 'yellow-case',
        alt: 'A yellow 60% keyboard resting in its open black case, with a matching yellow cable.',
        caption: 'Case',
      },
    ],
  },
  {
    slug: 'red-40-20',
    name: 'Red 40% + 20%',
    summary: 'A matching red 40% board and 20% pad in SA Ice Cap.',
    layout: '40%',
    material: 'Plastic',
    keycaps: 'SA Ice Cap',
    switches: 'Cherry Brown',
    pcb: 'bm43a',
    photos: [
      {
        image: 'red-40',
        alt: 'A red 40% keyboard with white sculpted keycaps and a grey coiled cable.',
        caption: '40%',
      },
      {
        image: 'red-20',
        alt: 'A red 20% keypad with white keycaps and a grey coiled cable.',
        caption: '20%',
      },
    ],
  },
  {
    slug: 'silver-75',
    name: 'Silver 75%',
    summary: 'A bare-metal 75% with grey keycaps and a pale blue cable.',
    layout: '75%',
    material: 'Metal',
    photos: [
      {
        image: 'IMG_2300',
        alt: 'A silver 75% keyboard with grey keycaps and a pale blue coiled cable on a workbench.',
        caption: 'Front',
      },
    ],
  },
  {
    slug: 'yellow-65-rgb',
    name: 'Yellow 65% with RGB',
    summary: 'A yellow 65% with white keycaps and white backlighting.',
    layout: '65%',
    photos: [
      {
        image: 'IMG_2399',
        alt: 'A yellow 65% keyboard with white keycaps and white backlighting, photographed from above.',
        caption: 'Front',
      },
    ],
  },
  {
    slug: 'stainless-steel-rgb',
    name: 'Stainless Steel RGB',
    summary: 'A compact steel build with silver keycaps and RGB lighting.',
    layout: '60%',
    material: 'Metal',
    photos: [
      {
        image: 'steel',
        alt: 'Profile view of a stainless steel keyboard with silver keycaps and an exposed metal edge.',
        caption: 'Profile',
      },
      {
        image: 'steel-rgb',
        alt: 'A stainless steel keyboard glowing purple and blue under RGB lighting.',
        caption: 'Lights on',
      },
    ],
  },
]

export const featuredSlugs = [
  'sa-1976-65',
  'laser-cut-brass',
  'wood-case-60',
] as const

export const featuredKeyboards = featuredSlugs
  .map((slug) => keyboards.find((keyboard) => keyboard.slug === slug))
  .filter((keyboard): keyboard is Keyboard => keyboard !== undefined)

export const photographCount = keyboards.reduce(
  (total, keyboard) => total + keyboard.photos.length,
  0,
)

export function getKeyboard(slug: string): Keyboard | undefined {
  return keyboards.find((keyboard) => keyboard.slug === slug)
}

export function getKeyboardIndex(slug: string): number {
  return keyboards.findIndex((keyboard) => keyboard.slug === slug)
}

export function getAdjacentKeyboards(slug: string): {
  previous: Keyboard
  next: Keyboard
} {
  const index = getKeyboardIndex(slug)
  const previous = keyboards[(index - 1 + keyboards.length) % keyboards.length]
  const next = keyboards[(index + 1) % keyboards.length]

  return { previous, next }
}
