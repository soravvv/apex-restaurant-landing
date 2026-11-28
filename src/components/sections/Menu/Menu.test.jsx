import { render, screen, within } from '@testing-library/react';
import Menu from './Menu';

describe('Menu', () => {
  it('renders the three dishes from menuItems.json with approved prices', () => {
    render(<Menu />);
    const cards = screen.getAllByRole('article');

    expect(cards).toHaveLength(3);
    expect(within(cards[0]).getByRole('heading', { name: 'Garden Harvest Bowl' })).toBeInTheDocument();
    expect(cards[0]).toHaveTextContent('From ₹349');
    expect(cards[1]).toHaveTextContent('From ₹429');
    expect(cards[2]).toHaveTextContent('From ₹389');
  });

  it('lazy-loads WebP images with descriptive alt text and fixed dimensions', () => {
    render(<Menu />);
    screen.getAllByRole('img').forEach((image) => {
      expect(image.getAttribute('src')).toMatch(/\.webp$/);
      expect(image).toHaveAttribute('loading', 'lazy');
      expect(image.getAttribute('alt')).toMatch(/^Illustration of /);
      expect(image).toHaveAttribute('width', '900');
      expect(image).toHaveAttribute('height', '660');
    });
  });
});
