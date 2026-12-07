import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { RawFormV2 } from './RawFormV2';

async function viewport(width: number) {
  if (import.meta.env.MODE === 'test') {
    const { page } = await import('@vitest/browser/context');
    await page.viewport(width, 900);
  }
}
const meta = {
  title: 'Project 08/RAW FORM V2', component: RawFormV2, tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen', a11y: { test: 'error' },
    viewport: { options: { mobile: { name: '375px', styles: { width: '375px', height: '900px' } }, desktop: { name: '1440px', styles: { width: '1440px', height: '900px' } } } },
    docs: { description: { component: 'Approved production colour direction from the supplied mockup. Six original campaign photographs, three editorial collection studies, a six-frame keyboard-operated lookbook and shared Tabs for construction crops. The mockup and whole collage never render in the website. The monochrome archive and all previous explorations remain preserved. The exploration-only link is absent by default. Optional motion adds a short visible hero entrance, fine-pointer collection zoom and desktop-only bounded editorial parallax; reduced motion restores the static design.' } },
  },
} satisfies Meta<typeof RawFormV2>;
export default meta;
type Story = StoryObj<typeof meta>;

export const CollectionAndDetails: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    await viewport(1440);
    const canvas = within(canvasElement);
    const buttons = within(canvas.getByRole('group', { name: 'Collection studies' })).getAllByRole('button');
    await expect(buttons[0]).toHaveAttribute('aria-pressed', 'true');
    buttons[1].focus();
    await userEvent.keyboard('[Enter]');
    await expect(buttons[1]).toHaveAttribute('aria-pressed', 'true');
    await expect(buttons[0]).toHaveAttribute('aria-pressed', 'false');
    await expect(canvas.getByRole('heading', { name: 'Space for the person inside.' })).toBeVisible();
    await userEvent.click(buttons[2]);
    await expect(canvas.getByRole('heading', { name: 'Nothing falls the same way.' })).toBeVisible();
    canvas.getByRole('tab', { name: 'Fabric' }).focus();
    await userEvent.keyboard('[ArrowRight]');
    await expect(canvas.getByRole('tab', { name: 'Collar' })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('heading', { name: 'A line held.' })).toBeVisible();
    await userEvent.keyboard('[ArrowRight]');
    await expect(canvas.getByRole('heading', { name: 'Another side.' })).toBeVisible();
    await userEvent.click(canvas.getByRole('tab', { name: 'Fabric' }));
    await expect(canvas.getByRole('heading', { name: 'The surface.' })).toBeVisible();
  },
};
export const CinematicLookbook: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    await viewport(1440);
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Previous lookbook frame' }));
    await expect(canvas.getByRole('heading', { name: 'Closer to yourself.' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Next lookbook frame' }));
    await expect(canvas.getByRole('heading', { name: 'A moment held.' })).toBeVisible();
    canvas.getByRole('region', { name: /Cinematic lookbook/ }).focus();
    await userEvent.keyboard('[ArrowRight]');
    await expect(canvas.getByRole('heading', { name: 'Still, never static.' })).toBeVisible();
    await userEvent.keyboard('[ArrowLeft][End]');
    await expect(canvas.getByRole('heading', { name: 'Closer to yourself.' })).toBeVisible();
    await userEvent.keyboard('[Home]');
    await expect(canvas.getByRole('heading', { name: 'A moment held.' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Frame 03: Room to be.' }));
    await expect(canvas.getByRole('heading', { name: 'Room to be.' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Frame 03: Room to be.' })).toHaveAttribute('aria-pressed', 'true');
  },
};
export const MobileNavigation: Story = {
  globals: { viewport: { value: 'mobile' } },
  play: async ({ canvasElement }) => {
    await viewport(375);
    const canvas = within(canvasElement);
    const menu = canvas.getByRole('button', { name: 'Menu' });
    await userEvent.click(menu);
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('[Escape]');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toHaveFocus();
    await userEvent.click(menu);
    await userEvent.click(within(canvas.getByRole('navigation', { name: 'Brand navigation' })).getByRole('link', { name: 'Collection' }));
    await waitFor(() => expect(canvasElement.querySelector('#v2-collection')).toHaveFocus());
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
  },
};

export const ProductionAt320: Story = {
  globals: { viewport: { value: 'mobile' } },
  play: async ({ canvasElement }) => {
    await viewport(320);
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('link', { name: /design exploration/i })).not.toBeInTheDocument();
    const studies = within(canvas.getByRole('group', { name: 'Collection studies' })).getAllByRole('button');
    for (const button of studies) {
      button.focus();
      await userEvent.keyboard('[Enter]');
      await expect(button).toHaveAttribute('aria-pressed', 'true');
    }
    const lookbook = within(canvasElement.querySelector('#v2-lookbook') as HTMLElement);
    const stage = lookbook.getByRole('region', { name: /Cinematic lookbook/ });
    stage.focus();
    await expect(stage).toHaveFocus();
    await userEvent.keyboard('[End]');
    await expect(lookbook.getByRole('heading', { name: 'Closer to yourself.' })).toBeVisible();
    await userEvent.keyboard('[Home]');
    await expect(lookbook.getByRole('heading', { name: 'A moment held.' })).toBeVisible();
  },
};

export const PreservedExploration: Story = {
  args: { exploration: true },
  play: async ({ canvasElement }) => {
    await viewport(1440);
    await expect(within(canvasElement).getByRole('link', { name: /View monochrome archive/ })).toHaveAttribute('href', '/monochrome.html');
  },
};

export const EditorialMotion: Story = {
  args: { motion: true },
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    await viewport(1440);
    const section = canvasElement.querySelector<HTMLElement>('#v2-manifesto')!;
    section.scrollIntoView({ block: 'center', behavior: 'instant' });
    await waitFor(() => expect(section.style.getPropertyValue('--v2-parallax-y')).toMatch(/px$/));
    const before = section.style.getPropertyValue('--v2-parallax-y');
    window.scrollBy({ top: -120, behavior: 'instant' });
    await waitFor(() => expect(section.style.getPropertyValue('--v2-parallax-y')).not.toBe(before));
    const change = parseFloat(section.style.getPropertyValue('--v2-parallax-y')) - parseFloat(before);
    await expect(Math.abs(change)).toBeGreaterThan(10);
    await expect(Math.abs(parseFloat(section.style.getPropertyValue('--v2-parallax-y')))).toBeLessThanOrEqual(40);
    const collection = within(canvasElement).getByRole('group', { name: 'Collection studies' });
    const first = within(collection).getAllByRole('button')[0];
    first.focus();
    await userEvent.keyboard('[Enter]');
    await expect(first).toHaveFocus();
    await expect(first).toHaveAttribute('aria-pressed', 'true');
  },
};

export const MobileMotion: Story = {
  args: { motion: true },
  globals: { viewport: { value: 'mobile' } },
  play: async ({ canvasElement }) => {
    await viewport(375);
    const section = canvasElement.querySelector<HTMLElement>('#v2-manifesto')!;
    section.scrollIntoView({ block: 'center', behavior: 'instant' });
    await waitFor(() => expect(section.style.getPropertyValue('--v2-parallax-y')).toBe(''));
    await expect(getComputedStyle(section.querySelector('figure')!).transform).toBe('none');
    const menu = within(canvasElement).getByRole('button', { name: 'Menu' });
    await userEvent.click(menu);
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('[Escape]');
    await expect(menu).toHaveFocus();
  },
};
