import { getContactLinks } from '../src/components/ContactLinks';

describe('getContactLinks', () => {
  test('skips details that are missing', () => {
    const links = getContactLinks({ email: 'a@b.c', github: null, linkedin: null, whatsapp: '', telegram: '', resume: null });
    expect(links).toEqual([{ label: 'Email', value: 'a@b.c', href: 'mailto:a@b.c' }]);
  });

  test('dials the phone number without spaces', () => {
    const [phone] = getContactLinks({ phone: '+251 983 301 090' });
    expect(phone).toEqual({ label: 'Phone', value: '+251 983 301 090', href: 'tel:+251983301090' });
  });

  test('shows tidy URLs and marks external links', () => {
    const [linkedin, github] = getContactLinks({
      github: 'https://github.com/someone',
      linkedin: 'https://www.linkedin.com/in/someone',
    });
    expect(github).toMatchObject({ value: 'github.com/someone', external: true });
    expect(linkedin).toMatchObject({ value: 'linkedin.com/in/someone', external: true });
  });

  test('adds WhatsApp and Telegram once they are filled in', () => {
    const links = getContactLinks({ whatsapp: 'https://wa.me/251900000000', telegram: 'https://t.me/someone' });
    expect(links.map((l) => l.label)).toEqual(['WhatsApp', 'Telegram']);
    expect(links[0]).toMatchObject({ value: 'wa.me/251900000000', external: true });
  });

  test('adds a résumé download once a file is configured', () => {
    const [resume] = getContactLinks({ resume: '/resume.pdf' });
    expect(resume).toMatchObject({ label: 'Résumé', href: '/resume.pdf', download: true });
  });
});
