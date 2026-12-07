// Shared fictional brand content. Every direction renders the same copy so the
// comparison judges art direction, not writing.
export type Concept = 'raw' | 'sculpture' | 'chaos';

const urls = import.meta.glob<string>('./assets/*.jpg', { eager: true, query: '?url', import: 'default' });

/** Full-size (512 × 1024) and small (320 × 640) frame URLs, plus the 1536 × 1024 source triptych. */
export function frame(concept: Concept, index: number) {
  return {
    src: urls[`./assets/${concept}-${index}.jpg`],
    srcSet: `${urls[`./assets/${concept}-${index}-small.jpg`]} 320w, ${urls[`./assets/${concept}-${index}.jpg`]} 512w`,
  };
}
export const triptych = (concept: Concept) => urls[`./assets/${concept}.jpg`];

export const brand = {
  name: 'UNCOMMON FORM',
  city: 'Melbourne',
  statement: ['Wear what you are.', 'Not what you’re told.'],
  collection: 'Off Centre',
  number: '01',
};

export const nav = [
  { id: 'collection', label: 'Collection' },
  { id: 'lookbook', label: 'Lookbook' },
  { id: 'garment', label: 'The Offset Coat' },
  { id: 'manifesto', label: 'Manifesto' },
] as const;

export const collection = {
  intro: 'Unexpected volume. Familiar cloth. Gender-neutral pieces with unconventional silhouettes, cut to leave room for the person inside.',
  pieces: [
    { id: 'coat', name: 'Offset Coat', note: 'Charcoal cotton. Asymmetric front, sculpted sleeve.' },
    { id: 'trouser', name: 'Wide Trouser', note: 'Charcoal cotton. Floor-length, deep front pleat.' },
    { id: 'layer', name: 'Shifted Layer', note: 'Worn open or closed. One seam, moved.' },
  ],
};

export const looks = [
  { id: 'silhouette', label: 'Full silhouette', title: 'The Offset Coat', text: 'A shifted fastening. A generous sleeve. Room to move, and room to be yourself.' },
  { id: 'movement', label: 'At rest', title: 'A different angle', text: 'The same form, seen differently. Volume changes with the body inside it.' },
  { id: 'cloth', label: 'Fabric study', title: 'Closer to the cloth', text: 'Follow the seam. Charcoal cotton holds the shape without hiding its texture.' },
] as const;

// Alt text follows each direction's photograph, so it differs per concept.
export const alts: Record<Concept, readonly string[]> = {
  raw: [
    'Black and white photograph. A model strides past a concrete wall in an oversized charcoal coat and wide trousers.',
    'Black and white photograph. The model sits on a concrete ledge, coat sleeves folding around one raised knee.',
    'Black and white close-up of the coat’s charcoal cotton, a shifted seam crossing the sleeve.',
  ],
  sculpture: [
    'A model stands in a sunlit stone gallery wearing a long asymmetric charcoal coat with a draped sleeve and wide trousers.',
    'The model sits on a limestone plinth, the coat folding into sculptural volume beside two stone sculptures.',
    'Close-up of the coat’s sculpted charcoal sleeve and shoulder button in warm daylight.',
  ],
  chaos: [
    'Flash photograph. A model leans against a cobalt wall in an angular charcoal coat and wide trousers, one arm flung out.',
    'Flash photograph. The model laughs, seated on a blue block against a pink wall, the coat bunched around one knee.',
    'Close-up of the coat’s folded charcoal shoulder and shifted seam against cobalt blue.',
  ],
};

export const garment = {
  name: 'The Offset Coat',
  intro: 'An asymmetric line, a sculpted sleeve, a shape that feels like your own. Clothing as a conversation, never a rule.',
  disclaimer: 'Concept garment. Imagined for this exploration and not for sale.',
  details: [
    { id: 'seam', label: 'Shifted seam', text: 'A single seam moved off the shoulder line, so a familiar coat reads from a different point of view.' },
    { id: 'sleeve', label: 'Sculpted sleeve', text: 'A generous, folded sleeve that plays with shadow and volume, and changes shape as the arm moves.' },
    { id: 'cloth', label: 'Dry cotton', text: 'Envisioned in a dry, tactile charcoal cotton. A creative proposal, not a verified material specification.' },
  ],
};

export const manifesto = 'We see clothing as a space for self-expression. A place where art meets the everyday, and difference belongs. No fixed roles. No right silhouette. Just you, taking your own shape.';

export const colophon = 'Fictional label. Original AI-generated imagery. Design exploration only, Melbourne 2026.';
