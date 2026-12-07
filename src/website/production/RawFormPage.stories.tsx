import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { RawFormPage } from './RawFormPage';

async function viewport(width: number) {
  if (import.meta.env.MODE === 'test') {
    const { page } = await import('@vitest/browser/context');
    await page.viewport(width, 1000);
  }
}

const meta = {
  title: 'Project 08/Production/RAW FORM',
  component: RawFormPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    viewport: { options: {
      mobile: { name: '375px', styles: { width: '375px', height: '1000px' } },
      desktop: { name: '1440px', styles: { width: '1440px', height: '1000px' } },
    } },
    docs: { description: { component: 'Approved revised RAW FORM in production. Shared Button controls the mobile index, filmstrip and photograph markers. Escape restores menu focus; Tab stays inside the open index; anchor selection focuses the destination. The strip supports native keyboard scrolling. Photo markers and the legend share a live description. Current WebP photographs show the Offset Coat only; supplied photography is integrated; dedicated trouser and layer images are still unavailable.' } },
  },
} satisfies Meta<typeof RawFormPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DesktopControls: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    await viewport(1440);
    const canvas = within(canvasElement);
    const strip = canvas.getByRole('region', { name: /Lookbook frames/ });
    await userEvent.click(canvas.getByRole('button', { name: 'Next frames' }));
    await waitFor(() => expect(strip.scrollLeft).toBeGreaterThan(10));
    await userEvent.click(canvas.getByRole('button', { name: 'Previous frames' }));
    await waitFor(() => expect(strip.scrollLeft).toBeLessThan(5));
    strip.focus();
    await userEvent.keyboard('[ArrowRight]');
    await waitFor(() => expect(strip.scrollLeft).toBeGreaterThan(5));
    await userEvent.keyboard('[End]');
    await waitFor(() => expect(strip.scrollLeft).toBeGreaterThan(strip.scrollWidth - strip.clientWidth - 5));
    await userEvent.keyboard('[ArrowLeft][Home]');
    await waitFor(() => expect(strip.scrollLeft).toBeLessThan(5));
    const legend = within(canvas.getByRole('group', { name: 'Garment details' })).getAllByRole('button');
    for (let i = 0; i < 3; i++) {
      const pin = canvas.getByRole('button', { name: `Detail ${i + 1}: ${['Angled seam', 'Folded volume', 'Fabric texture'][i]}` });
      await userEvent.click(pin);
      await expect(pin).toHaveAttribute('aria-pressed', 'true');
      await expect(legend[i]).toHaveAttribute('aria-pressed', 'true');
      await expect(canvasElement.querySelector('#rf-description')).toHaveTextContent(['Angled seam.', 'Folded volume.', 'Fabric texture.'][i]);
    }
    legend[1].focus();
    await userEvent.keyboard('[Space]');
    await expect(legend[1]).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByRole('button', { name: 'Detail 3: Fabric texture' })).toHaveAttribute('aria-pressed', 'false');
  },
};

export const MobileIndex: Story = {
  globals: { viewport: { value: 'mobile' } },
  play: async ({ canvasElement }) => {
    await viewport(375);
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', { name: 'Index' });
    await userEvent.click(toggle);
    const menu = canvas.getByRole('navigation', { name: 'Brand' });
    const links = within(menu).getAllByRole('link');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(links[0]).toHaveFocus();
    await expect(canvasElement.querySelector('main')).toHaveAttribute('inert');
    await expect(canvasElement.ownerDocument.body.style.overflow).toBe('hidden');
    links[3].focus();
    await userEvent.keyboard('[Tab]');
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    await expect(links[3]).toHaveFocus();
    await userEvent.keyboard('[ArrowDown][Escape]');
    await expect(toggle).toHaveFocus();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(canvasElement.querySelector('main')).not.toHaveAttribute('inert');
    await expect(canvasElement.ownerDocument.body.style.overflow).not.toBe('hidden');
    await userEvent.click(toggle);
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    await userEvent.click(links[1]);
    await waitFor(() => expect(canvasElement.querySelector('#lookbook')).toHaveFocus());
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    if (import.meta.env.MODE === 'test') {
      await userEvent.click(toggle);
      await viewport(1440);
      await waitFor(() => expect(toggle).toHaveAttribute('aria-expanded', 'false'));
      await expect(menu).toBeVisible();
    }
  },
};

export const PhotographicRoles: Story = {
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvasElement }) => {
    await viewport(1440);
    const canvas = within(canvasElement);
    const hero = canvasElement.querySelector('.rf-hero-photo img');
    const collection = canvasElement.querySelector('.rf-collection-photo img');
    const detail = canvasElement.querySelector('.rf-garment-photo img');
    await expect(hero).toHaveAttribute('src', '/fashion-assets/offset-coat-walking-silhouette-1024.webp');
    await expect(hero).toHaveAttribute('width', '1024');
    await expect(hero).toHaveAttribute('height', '1536');
    await expect(collection).toHaveAttribute('src', '/fashion-assets/offset-coat-seated-editorial-1182.webp');
    await expect(collection?.getAttribute('alt')).toContain('seated model');
    await expect(detail).toHaveAttribute('src', '/fashion-assets/offset-coat-stitching-close-up-1024.webp');
    await expect(detail?.getAttribute('alt')).toContain('contrasting stitches');
    await expect(canvas.getByText('Look 02 — Offset Coat')).toBeVisible();
    await expect(canvas.queryByRole('button', { name: /Dry cotton/ })).not.toBeInTheDocument();
    await expect(canvasElement.querySelector('.rf-pieces img')).toBeNull();
  },
};
