import { screen, within } from '@testing-library/react';
import { renderApp } from './renderWithProviders';
import { contact, homeMeta } from '../src/config/site';

describe('homepage', () => {
  test('has one h1 and the sections in the required order', () => {
    renderApp('/');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'I build custom business systems that keep your operations accurate.',
    );

    // Testimonials are hidden while there are none.
    const sectionIds = [...document.querySelectorAll('main section[id]')].map((s) => s.id);
    expect(sectionIds).toEqual(['services', 'work', 'process', 'experience', 'about', 'stack', 'contact']);
  });

  test('hero calls to action point at contact and work', () => {
    renderApp('/');
    expect(screen.getByRole('link', { name: 'Start a project' })).toHaveAttribute('href', '/#contact');
    expect(screen.getByRole('link', { name: 'See my work' })).toHaveAttribute('href', '/#work');
  });

  test('hero shows availability, location, and specialty', () => {
    renderApp('/');
    const hero = screen.getByRole('heading', { level: 1 }).closest('section');
    expect(hero).toHaveTextContent('AvailabilityTaking new projects');
    expect(hero).toHaveTextContent('Based inAddis Ababa (UTC+3)');
    expect(hero).toHaveTextContent('SpecialtyBackend & business systems');
  });

  test('lists four services and offers help choosing', () => {
    renderApp('/');
    const section = document.getElementById('services');
    expect(within(section).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Custom business management systems',
      'Backend & API development',
      'Improving existing applications',
      'AI/ML evaluation & dataset work',
    ]);
    expect(within(section).getByRole('link', { name: /Not sure what you need/ })).toHaveAttribute('href', '/#contact');
  });

  test('features Medicare first, with a case-study link and no unconfirmed deployment claim', () => {
    renderApp('/');
    const work = document.getElementById('work');
    const first = within(work).getAllByRole('article')[0];
    expect(within(first).getByRole('heading', { level: 3 })).toHaveTextContent('Medicare');
    expect(within(first).getByText('01')).toBeInTheDocument();
    expect(within(first).getByRole('link', { name: /Read the case study/ })).toHaveAttribute('href', '/work/medicare');
    expect(within(first).getByRole('img')).toHaveAttribute('alt', expect.stringMatching(/Medicare dashboard/));
    expect(first).not.toHaveTextContent(/Used by/);
  });

  test('process has five steps and shows placeholders for missing terms', () => {
    renderApp('/');
    const section = document.getElementById('process');
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(5);
    expect(section).toHaveTextContent('[TODO: number of days]');
    expect(section).toHaveTextContent('Typical project: [TODO]');
    expect(section).toHaveTextContent('Fixed-price projects or hourly');
    expect(section).toHaveTextContent('Response within 24 hours');
  });

  test('shows the DataCurve / Project Eris experience with a start-date placeholder', () => {
    renderApp('/');
    const section = document.getElementById('experience');
    expect(within(section).getByRole('heading', { name: 'ML Challenge Creator' })).toBeInTheDocument();
    expect(section).toHaveTextContent('DataCurve');
    expect(section).toHaveTextContent('Project Eris');
    expect(section).toHaveTextContent('[TODO: start date] – Present');
    expect(section).toHaveTextContent('Work that requires precise specifications');
  });

  test('contact section falls back to email without a Formspree ID, and lists direct contacts', () => {
    renderApp('/');
    const section = document.getElementById('contact');
    expect(within(section).getByRole('heading', { level: 2 })).toHaveTextContent('Tell me what you need built.');
    expect(within(section).queryByRole('form')).not.toBeInTheDocument();
    // The fallback button and the direct-contact row both email the same address.
    const emailLinks = within(section).getAllByRole('link', { name: `Email ${contact.email}` });
    expect(emailLinks).toHaveLength(2);
    emailLinks.forEach((link) => expect(link).toHaveAttribute('href', `mailto:${contact.email}`));
    expect(within(section).getByRole('link', { name: /Phone/ })).toHaveAttribute('href', 'tel:+251983301090');
    expect(within(section).getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', contact.github);
    expect(within(section).getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', contact.linkedin);
    expect(within(section).queryByRole('link', { name: /WhatsApp|Telegram/ })).not.toBeInTheDocument();
  });

  test('uses the one configured email address everywhere', () => {
    renderApp('/');
    const emails = [...document.querySelectorAll('a[href^="mailto:"]')].map((a) => a.getAttribute('href'));
    expect(emails.length).toBeGreaterThan(0);
    emails.forEach((href) => expect(href).toBe(`mailto:${contact.email}`));
  });

  test('sets the page title', () => {
    renderApp('/');
    expect(document.title).toBe(homeMeta.title);
  });

  test('footer shows the current year', () => {
    renderApp('/');
    expect(screen.getByRole('contentinfo')).toHaveTextContent(`© ${new Date().getFullYear()} Bilal Ferej`);
  });

  test('external links open safely in a new tab and say so', () => {
    renderApp('/');
    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
      expect(link).toHaveAttribute('rel', expect.stringContaining('noreferrer'));
      expect(link).toHaveAccessibleName(expect.stringContaining('opens in a new tab'));
    });
  });
});
