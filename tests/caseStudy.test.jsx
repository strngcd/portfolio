import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './renderWithProviders';

describe('case study page', () => {
  test('renders the Medicare case study with every technical section', () => {
    renderApp('/work/medicare');
    expect(screen.getByRole('heading', { level: 1, name: 'Medicare' })).toBeInTheDocument();
    [
      'Overview',
      'The problem',
      'Who it’s for',
      'Key features',
      'Technical stack',
      'Architecture and decisions',
      'Challenges and trade-offs',
      'Testing, security, and reliability',
      'Screens',
    ].forEach((title) => {
      expect(screen.getByRole('heading', { level: 3, name: new RegExp(title) })).toBeInTheDocument();
    });
    expect(document.title).toBe('Medicare case study · Bilal Ferej');
  });

  test('opens with an "At a glance" block, including a status placeholder', () => {
    renderApp('/work/medicare');
    const glance = screen.getByRole('region', { name: 'At a glance' });
    ['Problem', 'Solution', 'Who uses it', 'Status', 'My role'].forEach((label) => {
      expect(within(glance).getByText(label)).toBeInTheDocument();
    });
    expect(glance).toHaveTextContent('[TODO: deployment status]');
  });

  test('explains what it means for the business before the technical part', () => {
    renderApp('/work/medicare');
    const business = screen.getByRole('heading', { level: 2, name: 'What it means for the business' });
    const technical = screen.getByRole('heading', { level: 2, name: 'How it’s built' });
    expect(business.compareDocumentPosition(technical) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const section = business.closest('section');
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(5);
    expect(section).toHaveTextContent('No expired medicine reaches customers');
  });

  test('has an "On this page" nav that links to every technical section', () => {
    renderApp('/work/medicare');
    const nav = screen.getByRole('navigation', { name: 'On this page' });
    const hrefs = within(nav)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));
    expect(hrefs).toContain('#overview');
    expect(hrefs).toContain('#screens');
    hrefs.forEach((href) => expect(document.querySelector(href)).not.toBeNull());
  });

  test('hides sections without verified content', () => {
    renderApp('/work/medicare');
    expect(screen.queryByRole('heading', { name: /What I learned/ })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Planned improvements/ })).not.toBeInTheDocument();
  });

  test('links to the GitHub repository and hides empty demo and video links', () => {
    renderApp('/work/medicare');
    expect(screen.getByRole('link', { name: /Source/ })).toHaveAttribute('href', 'https://github.com/strngcd/medicare-v1');
    expect(screen.queryByRole('link', { name: /Try the demo|Watch 2-min walkthrough|Live demo/ })).not.toBeInTheDocument();
  });

  test('ends with a call to start a project', () => {
    renderApp('/work/medicare');
    expect(screen.getByRole('heading', { name: 'Need a system like this for your business?' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start a project' })).toHaveAttribute('href', '/#contact');
  });

  test('every screenshot has alt text and reserved dimensions', () => {
    renderApp('/work/medicare');
    screen.getAllByRole('img').forEach((img) => {
      expect(img.getAttribute('alt').length).toBeGreaterThan(20);
      expect(img).toHaveAttribute('width');
      expect(img).toHaveAttribute('height');
    });
  });

  test('screenshots open full size in a dialog that closes and returns focus', async () => {
    const user = userEvent.setup();
    renderApp('/work/medicare');
    const trigger = screen.getByRole('button', { name: /Medicare inventory table.*View full size/ });
    await user.click(trigger);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('open');
    expect(dialog).toHaveAccessibleName(/Inventory is tracked per batch and branch/);
    expect(within(dialog).getByRole('img')).toHaveAttribute('alt', expect.stringMatching(/inventory table/));

    await user.click(within(dialog).getByRole('button', { name: 'Close full-size view' }));
    expect(dialog).not.toHaveAttribute('open');
    expect(trigger).toHaveFocus();
  });

  test('shows slots for screenshots still to be added', () => {
    renderApp('/work/medicare');
    const slots = screen.getByRole('list', { name: 'Screenshots to be added' });
    ['Point of sale', 'Expiry alerts', 'Reports', 'Mobile view'].forEach((label) => {
      expect(slots).toHaveTextContent(`[Screenshot: ${label} — to be added]`);
    });
  });

  test('unknown project slugs show the not-found page', () => {
    renderApp('/work/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: 'This page doesn’t exist.' })).toBeInTheDocument();
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });

  test('unknown routes show the not-found page with a way home', () => {
    renderApp('/nowhere');
    expect(screen.getByRole('link', { name: /Back to the homepage/ })).toHaveAttribute('href', '/');
  });
});
