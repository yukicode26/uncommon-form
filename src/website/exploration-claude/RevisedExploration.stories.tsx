import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { RawForm } from './RawForm';
import { LivingSculpture } from './LivingSculpture';
import { BeautifulChaos } from './BeautifulChaos';

const meta = {
  title: 'Project 08/Revised Exploration',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: { description: { component: 'Revised Stage 1 prototypes, built as three independent pages with their own structure and interactions. Shared fictional copy, local generated photographs. No direction selected; no commerce or backend. The original Codex set is under Project 08/Design Exploration.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** Brutalist broadsheet. Garment legend buttons drive decorative pins and a live annotation. */
export const RawFormDirection: Story = {
  name: 'A — Raw Form',
  render: () => <RawForm />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const legend = within(canvas.getByRole('group', { name: 'Garment details' })).getAllByRole('button');
    await expect(legend[0]).toHaveAttribute('aria-pressed', 'true');
    legend[2].focus();
    await userEvent.keyboard('[Enter]');
    await expect(legend[2]).toHaveAttribute('aria-pressed', 'true');
    await expect(legend[0]).toHaveAttribute('aria-pressed', 'false');
    await expect(canvas.getByText(/dry, tactile charcoal cotton/)).toBeVisible();
    await expect(canvas.getByRole('region', { name: /Lookbook frames/ })).toHaveAttribute('tabindex', '0');
  },
};

/** Exhibition catalogue. Thumbnails act as a roving group: arrow keys move between works. */
export const LivingSculptureDirection: Story = {
  name: 'B — Living Sculpture',
  render: () => <LivingSculpture />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const thumbs = within(canvas.getByRole('group', { name: 'Lookbook works' })).getAllByRole('button');
    thumbs[0].focus();
    await userEvent.keyboard('[ArrowRight]');
    await expect(thumbs[1]).toHaveAttribute('aria-pressed', 'true');
    await expect(thumbs[1]).toHaveFocus();
    await expect(canvas.getByRole('heading', { name: 'A different angle' })).toBeVisible();
    await userEvent.keyboard('[ArrowLeft][ArrowLeft]');
    await expect(thumbs[2]).toHaveAttribute('aria-pressed', 'true');
    const seam = canvas.getByRole('button', { name: 'Shifted seam' });
    await userEvent.click(seam);
    await expect(seam).toHaveAttribute('aria-expanded', 'true');
  },
};

/** Street zine. Marking a frame on the contact sheet prints it in the loupe; tabs hold garment details. */
export const BeautifulChaosDirection: Story = {
  name: 'C — Beautiful Chaos',
  render: () => <BeautifulChaos />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const marks = within(canvas.getByRole('group', { name: 'Lookbook frames' })).getAllByRole('button');
    await expect(marks[0]).toHaveAttribute('aria-pressed', 'true');
    marks[2].focus();
    await userEvent.keyboard('[Enter]');
    await expect(marks[2]).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByText(/Closer to the cloth/)).toBeVisible();
    await userEvent.click(canvas.getByRole('tab', { name: 'Dry cotton' }));
    await expect(canvas.getByRole('tab', { name: 'Dry cotton' })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByText(/creative proposal, not a verified material/)).toBeVisible();
  },
};
