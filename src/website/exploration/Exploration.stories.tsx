import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Prototype } from './Exploration';

const meta = {
  title: 'Project 08/Design Exploration',
  component: Prototype,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: { description: { component: 'Three independent editorial prototypes. Shared fictional collection, local generated photographs, keyboard-operated lookbook and garment disclosures. No production direction selected; no commerce or backend.' } },
  },
} satisfies Meta<typeof Prototype>;
export default meta;
type Story = StoryObj<typeof meta>;

const reviewInteractions: NonNullable<Story['play']> = async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const frames = canvas.getByRole('group', { name: 'Lookbook frames' });
  const buttons = within(frames).getAllByRole('button');
  await expect(buttons[0]).toHaveAttribute('aria-pressed', 'true');
  buttons[1].focus();
  await userEvent.keyboard('[Enter]');
  await expect(buttons[1]).toHaveAttribute('aria-pressed', 'true');
  await expect(buttons[0]).toHaveAttribute('aria-pressed', 'false');
  await expect(canvas.getByRole('heading', { name: 'A different angle' })).toBeVisible();
  await userEvent.click(buttons[2]);
  await expect(canvas.getByRole('heading', { name: 'Closer to the cloth' })).toBeVisible();
  await userEvent.click(buttons[0]);
  const fit = canvas.getByRole('button', { name: 'Shape & fit' });
  fit.focus();
  await userEvent.keyboard('[Enter]');
  await expect(fit).toHaveAttribute('aria-expanded', 'true');
  await expect(canvas.getByText(/A generous, gender-neutral silhouette/)).toBeVisible();
  await userEvent.keyboard('[Enter]');
  await expect(fit).toHaveAttribute('aria-expanded', 'false');
  await expect(canvas.getByRole('main').scrollWidth).toBeLessThanOrEqual(canvas.getByRole('main').clientWidth + 1);
};
export const RawForm: Story = { args: { concept: 'raw' }, play: reviewInteractions };
export const LivingSculpture: Story = { args: { concept: 'sculpture' }, play: reviewInteractions };
export const BeautifulChaos: Story = { args: { concept: 'chaos' }, play: reviewInteractions };
