import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, userEvent, within } from 'storybook/test';
import { CutToYou } from './cut/CutToYou';
import { Lamplight } from './lamplight/Lamplight';
import { Unclaimed } from './unclaimed/Unclaimed';
import { frontPiece } from './cut/draft';

const meta = {
  title: 'Project 08/Independent Exploration',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: { description: { component: 'Three independent concepts for UNCOMMON FORM, made from scratch. Each defines its own structure, palette, type, navigation and interaction. Drawn visuals stand in for photography. No direction selected; no commerce or backend.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** A — Cut to You. Sliders redraft the pattern live; fittings overlay four bodies; legend highlights markings. */
export const CutToYouConcept: Story = {
  name: 'A — Cut to You',
  render: () => <CutToYou />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The draft grows with the body: more chest means a wider front piece.
    await expect(frontPiece({ chest: 120, shoulder: 44, length: 92, sleeve: 62 }).width).toBeGreaterThan(frontPiece({ chest: 90, shoulder: 44, length: 92, sleeve: 62 }).width);
    const chest = canvas.getByLabelText('Chest, around the fullest part');
    const piece = canvasElement.querySelector('.ct-draft .ct-piece')!;
    const before = piece.getAttribute('d');
    fireEvent.change(chest, { target: { value: '120' } });
    await expect(canvas.getAllByText('120')[0]).toBeVisible();
    await expect(piece.getAttribute('d')).not.toBe(before);
    await userEvent.click(canvas.getByRole('radio', { name: /Mo/ }));
    await expect(canvas.getByText(/It drags a bit/)).toBeVisible();
    const hem = canvas.getByRole('button', { name: /Dipped hem/ });
    await userEvent.click(hem);
    await expect(hem).toHaveAttribute('aria-pressed', 'true');
  },
};

/** B — Lamplight. The fader moves the lamp; players and tableaux respond; a spotlight reveals the cloth. */
export const LamplightConcept: Story = {
  name: 'B — Lamplight',
  render: () => <Lamplight />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    fireEvent.change(canvas.getByRole('slider', { name: 'Lamp' }), { target: { value: '90' } });
    await expect(canvasElement.querySelector<HTMLElement>('.lp-hero .lp-player')!.style.getPropertyValue('--dx')).toBe('-64');
    const neither = canvas.getByRole('button', { name: /Neither/ });
    await userEvent.click(neither);
    await expect(neither).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(canvas.getByRole('button', { name: 'The closing hem' }));
    await expect(canvas.getByText(/turns back in toward the legs/)).toBeVisible();
  },
};

/** C — Unclaimed. Divider tabs file catalogue cards; tags turn over; the loupe magnifies mending. */
export const UnclaimedConcept: Story = {
  name: 'C — Unclaimed',
  render: () => <Unclaimed />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('tab', { name: '0437' }));
    await expect(canvas.getByText(/Eleven pockets/)).toBeVisible();
    const turn = canvas.getByRole('button', { name: 'Turn Dot’s tag' });
    await userEvent.click(turn);
    await expect(turn).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(canvas.getByRole('button', { name: '×4' }));
    await expect(canvas.getByText(/Running stitches in undyed cotton/)).toBeVisible();
  },
};
