// Costume silhouettes for LAMPLIGHT, drawn in a 100 × 260 box with the feet on y = 252.
// Deliberately abstract: the shape a garment throws matters more here than its seams.
export type Figure = { id: string; name: string; line: string; d: string };

const head = (cx: number, cy: number, r = 10) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0 Z`;
const feet = (a: number, b: number) => `M${a} 244 h12 v8 h-14 Z M${b} 244 h12 v8 h-14 Z`;

export const figures: readonly Figure[] = [
  {
    id: 'cocoon', name: 'The Cocoon',
    line: 'A coat that keeps its own counsel. Round where you expect a shoulder, generous where you expect a waist.',
    d: `${head(50, 22, 11)} M38 34 C8 42 2 128 14 184 C22 208 78 208 86 184 C98 128 92 42 62 34 Z M40 200 h8 v46 h-8 Z M54 200 h8 v46 h-8 Z ${feet(38, 52)}`,
  },
  {
    id: 'cape', name: 'The Cape That Isn’t',
    line: 'Cut like a cape, closed like a coat, worn like neither. The left side forgot to stop.',
    d: `${head(44, 20)} M38 31 L60 29 L99 150 L18 170 L28 64 Z M34 166 L28 246 L42 246 L50 182 L56 246 L70 246 L64 160 Z`,
  },
  {
    id: 'collar', name: 'Tall Collar',
    line: 'A column of wool with a collar that rises past the chin. Speak when you want to.',
    d: `${head(50, 16, 9)} M33 10 L67 10 L65 46 L35 46 Z M30 44 L70 44 L77 238 L23 238 Z ${feet(34, 54)}`,
  },
  {
    id: 'balloon', name: 'Balloon',
    line: 'A cropped jacket over trousers that hold their breath. Volume where it is least expected.',
    d: `${head(50, 21)} M33 33 L67 33 L80 96 L20 96 Z M22 96 C-8 150 8 220 38 236 L46 236 L50 150 L54 236 L62 236 C92 220 108 150 78 96 Z ${feet(34, 56)}`,
  },
  {
    id: 'neither', name: 'Neither',
    line: 'One shoulder, one long side, one short. A tunic that refuses to pick.',
    d: `${head(48, 20)} M36 32 L62 31 L88 70 L82 222 L18 184 L26 60 Z M30 184 L28 246 L40 246 L42 192 Z M60 210 L58 246 L70 246 L72 214 Z`,
  },
];

export const byId = (id: string) => figures.find(f => f.id === id)!;
