// Parametric pattern drafting for the CUT TO YOU concept.
// All coordinates are centimetres, so the SVG viewBox reads as a real cutting table.
export type Measures = { chest: number; length: number; shoulder: number; sleeve: number };
export type MeasureKey = keyof Measures;

export const measureFields: readonly { key: MeasureKey; label: string; min: number; max: number }[] = [
  { key: 'chest', label: 'Chest, around the fullest part', min: 76, max: 136 },
  { key: 'shoulder', label: 'Shoulder, point to point', min: 34, max: 54 },
  { key: 'length', label: 'Length, neck to wherever you like', min: 60, max: 130 },
  { key: 'sleeve', label: 'Sleeve, shoulder to knuckle', min: 48, max: 74 },
];

export const defaultMeasures: Measures = { chest: 96, shoulder: 44, length: 92, sleeve: 62 };

const r = (n: number) => Math.round(n * 10) / 10;

/** Front panel. The front edge runs past centre front (x = 0) to make the off-centre overlap, and the hem dips toward it. */
export function frontPiece({ chest, length, shoulder }: Measures) {
  const neckW = shoulder * 0.19;
  const neckD = neckW + 1.5;
  const shoulderX = shoulder / 2 + 4; // dropped shoulder
  const half = chest / 4 + 7; // generous ease
  const arm = chest / 8 + 13;
  const flare = 6 + length * 0.06;
  const overlap = chest * 0.14;
  const points = { neckW, neckD, shoulderX, half, arm, flare, overlap };
  const d = [
    `M${r(neckW)} 0`,
    `L${r(shoulderX)} 4.5`,
    `Q${r(half - 2.5)} ${r(arm * 0.55)} ${r(half)} ${r(arm)}`,
    `L${r(half + flare)} ${r(length)}`,
    `Q${r(half * 0.4)} ${r(length + 1)} ${r(-overlap)} ${r(length + 5)}`,
    `L${r(-overlap)} ${r(neckD + 9)}`,
    `L0 ${r(neckD)}`,
    `Q${r(neckW * 0.85)} ${r(neckD * 0.9)} ${r(neckW)} 0`,
    'Z',
  ].join(' ');
  return { d, width: half + flare + overlap, height: length + 5, left: -overlap, points };
}

/** Back panel, cut on the fold at centre back (x = 0). */
export function backPiece({ chest, length, shoulder }: Measures) {
  const neckW = shoulder * 0.19;
  const shoulderX = shoulder / 2 + 4;
  const half = chest / 4 + 8;
  const arm = chest / 8 + 14;
  const flare = 4 + length * 0.05;
  const d = `M0 2.2 Q${r(neckW * 0.7)} 2 ${r(neckW)} 0 L${r(shoulderX)} 4 Q${r(half - 2)} ${r(arm * 0.6)} ${r(half)} ${r(arm)} L${r(half + flare)} ${r(length)} L0 ${r(length)} Z`;
  return { d, width: half + flare, height: length };
}

/** Sculpted sleeve: wide at the cap, swelling outward before the cuff. */
export function sleevePiece({ chest, sleeve }: Measures) {
  const w = chest * 0.2 + 12;
  const cap = 9;
  const d = `M0 ${cap} C${r(w * 0.25)} 0 ${r(w * 0.75)} 0 ${r(w)} ${cap} C${r(w + 5)} ${r(sleeve * 0.45)} ${r(w + 2)} ${r(sleeve * 0.8)} ${r(w * 0.84)} ${r(sleeve)} L${r(w * 0.16)} ${r(sleeve)} C${r(-2)} ${r(sleeve * 0.8)} ${r(-5)} ${r(sleeve * 0.45)} 0 ${cap} Z`;
  return { d, width: w, height: sleeve };
}
