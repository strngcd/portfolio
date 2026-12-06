import { render, screen } from '@testing-library/react';
import Testimonials from '../src/sections/Testimonials';
import { getRouteMeta, prerenderRoutes, routeKey } from '../src/config/routes';

describe('Testimonials', () => {
  test('renders nothing while there are no testimonials', () => {
    const { container } = render(<Testimonials items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  test('renders each quote with its source', () => {
    render(<Testimonials items={[{ quote: 'Clear and on time.', name: 'A. Client', role: 'Owner', company: 'Shop' }]} />);
    expect(screen.getByRole('heading', { name: 'What clients say' })).toBeInTheDocument();
    expect(screen.getByText('“Clear and on time.”')).toBeInTheDocument();
    expect(screen.getByText('Owner, Shop')).toBeInTheDocument();
  });
});

describe('routes', () => {
  test('prerenders the homepage, each case study, and a 404 page', () => {
    expect(prerenderRoutes.map((r) => r.file)).toEqual(['index.html', 'work/medicare.html', '404.html']);
  });

  test('maps a URL to the prerendered page that matches it', () => {
    expect(routeKey('/')).toBe('/');
    expect(routeKey('/work/medicare')).toBe('/work/medicare');
    expect(routeKey('/work/medicare/')).toBe('/work/medicare');
    expect(routeKey('/xyz')).toBe('404');
    expect(routeKey('/work/next-project')).toBe('404');
  });

  test('gives each route its own title and description; 404 is not indexed', () => {
    expect(getRouteMeta('/work/medicare')).toMatchObject({ title: 'Medicare case study · Bilal Ferej', path: '/work/medicare' });
    expect(getRouteMeta('/').title).not.toBe(getRouteMeta('/work/medicare').title);
    expect(getRouteMeta('/xyz')).toMatchObject({ noindex: true });
  });
});
