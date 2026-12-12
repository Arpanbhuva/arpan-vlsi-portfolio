import { describe, it, expect, beforeEach } from 'vitest';
import { cmsService, resetLocalStore } from '../src/lib/cmsService';
import { mapGitHubRepoToProject } from '../src/lib/github';

// Mock localStorage for Node Vitest environment
const storageMap = new Map();
globalThis.window = {
  localStorage: {
    getItem: (k) => (storageMap.has(k) ? storageMap.get(k) : null),
    setItem: (k, v) => storageMap.set(k, String(v)),
    removeItem: (k) => storageMap.delete(k),
  },
};

describe('VLSI Portfolio CMS Complete Workflow', () => {
  beforeEach(() => {
    storageMap.clear();
    resetLocalStore();
  });

  it('loads seeded Arpan Bhuva portfolio data with exact tagline', async () => {
    const settings = await cmsService.getSiteSettings('published');
    expect(settings.payload.homepage.heading).toBe('Arpan Bhuva');
    expect(settings.payload.homepage.tagline).toBe(
      'From Logic Gates to Silicon — Building the Future, One Design at a Time.'
    );

    const projects = await cmsService.getProjects({ includeDrafts: false });
    expect(projects.length).toBeGreaterThanOrEqual(6);
    expect(projects.some((p) => p.github_repo_name === 'Arithmetic-Calculator')).toBe(true);
    expect(projects.some((p) => p.github_repo_name === 'Lift_Controller')).toBe(true);
  });

  it('supports draft -> preview -> publish workflow without leaking unpublished edits', async () => {
    const initial = await cmsService.getSiteSettings('draft');
    const updatedDraft = {
      ...initial.draft_payload,
      homepage: {
        ...initial.draft_payload.homepage,
        tagline: 'Updated Silicon Tagline Draft',
      },
      appearance: {
        ...initial.draft_payload.appearance,
        accent_primary: '#38BDF8',
      },
    };

    await cmsService.saveDraftSettings(updatedDraft);

    // Public site should still show old published tagline
    const pubBefore = await cmsService.getSiteSettings('published');
    expect(pubBefore.payload.homepage.tagline).toBe(
      'From Logic Gates to Silicon — Building the Future, One Design at a Time.'
    );
    expect(pubBefore.has_unpublished_changes).toBe(true);

    // Draft preview should show updated tagline
    const draftView = await cmsService.getSiteSettings('draft');
    expect(draftView.payload.homepage.tagline).toBe('Updated Silicon Tagline Draft');

    // Publish changes
    await cmsService.publishSiteChanges();
    const pubAfter = await cmsService.getSiteSettings('published');
    expect(pubAfter.payload.homepage.tagline).toBe('Updated Silicon Tagline Draft');
    expect(pubAfter.payload.appearance.accent_primary).toBe('#38BDF8');
    expect(pubAfter.has_unpublished_changes).toBe(false);
  });

  it('performs full Project CRUD and GitHub repo import mapping', async () => {
    const mapped = mapGitHubRepoToProject(
      {
        id: 999,
        name: 'RISC_V_Pipeline',
        description: '5-stage pipelined RISC-V processor in SystemVerilog',
        language: 'SystemVerilog',
        topics: ['riscv', 'rtl'],
        html_url: 'https://github.com/Arpanbhuva/RISC_V_Pipeline',
      },
      6
    );

    expect(mapped.slug).toBe('risc-v-pipeline');
    expect(mapped.category).toBe('RTL Design');
    expect(mapped.status).toBe('draft');

    const created = await cmsService.createProject(mapped);
    expect(created.id).toBeTruthy();

    // Draft project should NOT appear in public list
    const pubList = await cmsService.getProjects({ includeDrafts: false });
    expect(pubList.some((p) => p.id === created.id)).toBe(false);

    // Publish and feature it
    await cmsService.updateProject(created.id, { status: 'published', is_featured: true });
    const pubListAfter = await cmsService.getProjects({ includeDrafts: false });
    const found = pubListAfter.find((p) => p.id === created.id);
    expect(found).toBeTruthy();
    expect(found.is_featured).toBe(true);

    // Delete it
    await cmsService.deleteProject(created.id);
    const afterDelete = await cmsService.getProjects({ includeDrafts: true });
    expect(afterDelete.some((p) => p.id === created.id)).toBe(false);
  });

  it('handles Experience, Research, and Contact Inbox workflows', async () => {
    const exp = await cmsService.createExperience({
      title: 'RTL Design Intern',
      organization: 'Silicon Labs',
      role_type: 'Internship',
      start_date: '2026-05',
      end_date: '2026-07',
      is_current: false,
      description: 'Worked on APB peripheral RTL verification.',
      highlights: ['SystemVerilog assertions'],
      display_order: 3,
      status: 'published',
    });
    expect(exp.id).toBeTruthy();

    const res = await cmsService.createResearchItem({
      title: 'Clock Domain Crossing Synchronizers',
      category: 'Signal Integrity',
      summary: '2-FF synchronizer MTBF analysis.',
      content_markdown: '### CDC Notes',
      tags: ['CDC', 'RTL'],
      display_order: 3,
      status: 'published',
    });
    expect(res.id).toBeTruthy();

    const msg = await cmsService.submitContactMessage({
      sender_name: 'VLSI Recruiter',
      sender_email: 'recruiter@semi.com',
      subject: 'RTL Intern Role',
      message: 'We would love to interview you.',
    });
    expect(msg.is_read).toBe(false);

    await cmsService.markMessageRead(msg.id, true);
    const inbox = await cmsService.getContactMessages();
    expect(inbox[0].is_read).toBe(true);

    await cmsService.deleteExperience(exp.id);
    await cmsService.deleteResearchItem(res.id);
    await cmsService.deleteContactMessage(msg.id);
  });
});
