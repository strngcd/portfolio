import { capabilities } from '../src/data/capabilities';
import { experience } from '../src/data/experience';
import { allProjects, getProject, projects } from '../src/data/projects';
import { services } from '../src/data/services';
import { testimonials } from '../src/data/testimonials';

describe('content data', () => {
  test('Medicare is the first, featured project', () => {
    expect(projects[0].slug).toBe('medicare');
    expect(getProject('medicare')).toBe(projects[0]);
    expect(getProject('missing')).toBeUndefined();
  });

  test('draft projects are kept as templates but never shown', () => {
    const drafts = allProjects.filter((p) => p.draft);
    expect(drafts.length).toBeGreaterThan(0);
    drafts.forEach((draft) => {
      expect(projects).not.toContain(draft);
      expect(getProject(draft.slug)).toBeUndefined();
    });
  });

  test('project slugs are unique and URL-safe', () => {
    const slugs = allProjects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9-]+$/));
  });

  test('project links are either empty or absolute https URLs', () => {
    projects.forEach((p) => {
      [p.demoUrl, p.videoUrl, p.repoUrl].forEach((url) => {
        if (url) expect(url).toMatch(/^https:\/\//);
      });
    });
  });

  test('experience dates are labels, with "Present" for current work', () => {
    experience.forEach((entry) => {
      expect(typeof entry.start).toBe('string');
      expect(entry.end).toBeTruthy();
    });
  });

  test('there are four services, each with deliverables', () => {
    expect(services).toHaveLength(4);
    services.forEach((service) => expect(service.deliverables.length).toBeGreaterThan(0));
  });

  test('testimonials, when added, have a quote and a name', () => {
    testimonials.forEach((t) => {
      expect(t.quote).toBeTruthy();
      expect(t.name).toBeTruthy();
    });
  });

  test('tech stack groups are short lists, not badge walls', () => {
    capabilities.forEach((group) => expect(group.items.length).toBeLessThanOrEqual(6));
  });
});
