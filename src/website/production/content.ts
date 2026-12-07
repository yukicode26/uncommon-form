import { photographs } from './photographs';

const images = [photographs.silhouette, photographs.rear, photographs.detail, photographs.seated];
export function frame(index: number) {
  return images[index];
}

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
    { id: 'coat', name: 'Offset Coat', note: 'Charcoal fabric. Asymmetric front, sculpted sleeve.' },
    { id: 'trouser', name: 'Wide Trouser', note: 'Charcoal cotton. Floor-length, deep front pleat.' },
    { id: 'layer', name: 'Shifted Layer', note: 'Worn open or closed. One seam, moved.' },
  ],
};

export const looks = [
  { id: 'silhouette', label: 'Full silhouette', title: 'The Offset Coat', text: 'A shifted fastening. A generous sleeve. Room to move, and room to be yourself.' },
  { id: 'movement', label: 'In movement', title: 'A different angle', text: 'A rear view in motion. Layered panels catch the light as the body moves.' },
  { id: 'cloth', label: 'Fabric study', title: 'Closer to the cloth', text: 'Follow the seam. Contrasting stitches trace the folds of a textured charcoal surface.' },
] as const;

export const garment = {
  name: 'The Offset Coat',
  intro: 'An asymmetric line, a sculpted sleeve, a shape that feels like your own. Clothing as a conversation, never a rule.',
  disclaimer: 'Fictional garment. Not for sale.',
  details: [
    { id: 'seam', label: 'Angled seam', text: 'Contrasting stitches follow an angled seam across the cloth, making the construction part of the composition.' },
    { id: 'fold', label: 'Folded volume', text: 'A deep fold beneath the stitched edge creates a pocket of shadow, giving the cloth a sculptural form.' },
    { id: 'cloth', label: 'Fabric texture', text: 'A fibrous charcoal surface catches the light. The photograph suggests texture; its fibre content is not specified.' },
  ],
};

export const manifesto = 'We see clothing as a space for self-expression. A place where art meets the everyday, and difference belongs. No fixed roles. No right silhouette. Just you, taking your own shape.';

export const colophon = 'Fictional label. Original AI-generated imagery. Melbourne, 2026.';
