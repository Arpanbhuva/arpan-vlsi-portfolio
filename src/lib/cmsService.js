import { supabase, isSupabaseConfigured } from './supabase';
import {
  DEFAULT_SITE_PAYLOAD,
  DEFAULT_PROJECTS,
  DEFAULT_EXPERIENCES,
  DEFAULT_RESEARCH,
} from './defaultData';

const LOCAL_STORAGE_KEY = 'arpan_vlsi_cms_store_v1';

/**
 * Local fallback store used ONLY when Supabase env vars are not yet configured
 * (e.g. during initial local UI preview or automated unit tests).
 */
function getLocalStore() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {
      site_settings: {
        draft_payload: structuredClone(DEFAULT_SITE_PAYLOAD),
        published_payload: structuredClone(DEFAULT_SITE_PAYLOAD),
        has_unpublished_changes: false,
        published_at: new Date().toISOString(),
      },
      projects: structuredClone(DEFAULT_PROJECTS),
      experiences: structuredClone(DEFAULT_EXPERIENCES),
      research_items: structuredClone(DEFAULT_RESEARCH),
      resumes: [],
      contact_messages: [],
    };
  }
  const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      // reset if corrupted
    }
  }
  const initial = {
    site_settings: {
      draft_payload: structuredClone(DEFAULT_SITE_PAYLOAD),
      published_payload: structuredClone(DEFAULT_SITE_PAYLOAD),
      has_unpublished_changes: false,
      published_at: new Date().toISOString(),
    },
    projects: structuredClone(DEFAULT_PROJECTS),
    experiences: structuredClone(DEFAULT_EXPERIENCES),
    research_items: structuredClone(DEFAULT_RESEARCH),
    resumes: [],
    contact_messages: [],
  };
  window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveLocalStore(store) {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(store));
  }
}

export function resetLocalStore() {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(LOCAL_STORAGE_KEY);
  }
}

function generateId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const cmsService = {
  // ---------------------------------------------------------------------------
  // Site Settings & Draft / Publish Workflow
  // ---------------------------------------------------------------------------
  async getSiteSettings(mode = 'published') {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      const s = store.site_settings;
      return {
        payload: mode === 'draft' ? s.draft_payload : s.published_payload,
        draft_payload: s.draft_payload,
        published_payload: s.published_payload,
        has_unpublished_changes: s.has_unpublished_changes,
        published_at: s.published_at,
      };
    }

    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      return {
        payload: DEFAULT_SITE_PAYLOAD,
        draft_payload: DEFAULT_SITE_PAYLOAD,
        published_payload: DEFAULT_SITE_PAYLOAD,
        has_unpublished_changes: false,
        published_at: null,
      };
    }

    return {
      payload: mode === 'draft' ? data.draft_payload : data.published_payload,
      draft_payload: data.draft_payload,
      published_payload: data.published_payload,
      has_unpublished_changes: data.has_unpublished_changes,
      published_at: data.published_at,
    };
  },

  async saveDraftSettings(draftPayload) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.site_settings.draft_payload = draftPayload;
      store.site_settings.has_unpublished_changes = true;
      saveLocalStore(store);
      return store.site_settings;
    }

    const { data, error } = await supabase
      .from('site_settings')
      .upsert({
        id: 1,
        draft_payload: draftPayload,
        has_unpublished_changes: true,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async publishSiteChanges() {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.site_settings.published_payload = structuredClone(store.site_settings.draft_payload);
      store.site_settings.has_unpublished_changes = false;
      store.site_settings.published_at = new Date().toISOString();
      saveLocalStore(store);
      return store.site_settings;
    }

    const { data: current, error: fetchError } = await supabase
      .from('site_settings')
      .select('draft_payload')
      .eq('id', 1)
      .single();

    if (fetchError) throw fetchError;

    const { data, error } = await supabase
      .from('site_settings')
      .update({
        published_payload: current.draft_payload,
        has_unpublished_changes: false,
        published_at: new Date().toISOString(),
      })
      .eq('id', 1)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // ---------------------------------------------------------------------------
  // Projects CRUD
  // ---------------------------------------------------------------------------
  async getProjects({ includeDrafts = false } = {}) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      return store.projects
        .filter((p) => (includeDrafts ? true : p.status === 'published'))
        .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
    }

    let query = supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (!includeDrafts) {
      query = query.eq('status', 'published');
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async getProjectBySlug(slug, includeDrafts = false) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      return (
        store.projects.find(
          (p) => p.slug === slug && (includeDrafts ? true : p.status === 'published')
        ) || null
      );
    }

    let query = supabase.from('projects').select('*').eq('slug', slug);
    if (!includeDrafts) {
      query = query.eq('status', 'published');
    }
    const { data, error } = await query.maybeSingle();
    if (error) throw error;
    return data;
  },

  async createProject(project) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      const created = {
        ...project,
        id: generateId('proj'),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      store.projects.push(created);
      saveLocalStore(store);
      return created;
    }

    const { data, error } = await supabase.from('projects').insert(project).select().single();
    if (error) throw error;
    return data;
  },

  async updateProject(id, updates) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      const idx = store.projects.findIndex((p) => p.id === id);
      if (idx === -1) throw new Error('Project not found');
      store.projects[idx] = {
        ...store.projects[idx],
        ...updates,
        updated_at: new Date().toISOString(),
      };
      saveLocalStore(store);
      return store.projects[idx];
    }

    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async deleteProject(id) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.projects = store.projects.filter((p) => p.id !== id);
      saveLocalStore(store);
      return true;
    }

    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) throw error;
    return true;
  },

  // ---------------------------------------------------------------------------
  // Experiences CRUD
  // ---------------------------------------------------------------------------
  async getExperiences({ includeDrafts = false } = {}) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      return store.experiences
        .filter((e) => (includeDrafts ? true : e.status === 'published'))
        .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
    }

    let query = supabase
      .from('experiences')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (!includeDrafts) {
      query = query.eq('status', 'published');
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async createExperience(experience) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      const created = {
        ...experience,
        id: generateId('exp'),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      store.experiences.push(created);
      saveLocalStore(store);
      return created;
    }

    const { data, error } = await supabase.from('experiences').insert(experience).select().single();
    if (error) throw error;
    return data;
  },

  async updateExperience(id, updates) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      const idx = store.experiences.findIndex((e) => e.id === id);
      if (idx === -1) throw new Error('Experience not found');
      store.experiences[idx] = {
        ...store.experiences[idx],
        ...updates,
        updated_at: new Date().toISOString(),
      };
      saveLocalStore(store);
      return store.experiences[idx];
    }

    const { data, error } = await supabase
      .from('experiences')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async deleteExperience(id) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.experiences = store.experiences.filter((e) => e.id !== id);
      saveLocalStore(store);
      return true;
    }

    const { error } = await supabase.from('experiences').delete().eq('id', id);
    if (error) throw error;
    return true;
  },

  // ---------------------------------------------------------------------------
  // Research & Engineering CRUD
  // ---------------------------------------------------------------------------
  async getResearchItems({ includeDrafts = false } = {}) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      return store.research_items
        .filter((r) => (includeDrafts ? true : r.status === 'published'))
        .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
    }

    let query = supabase
      .from('research_items')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (!includeDrafts) {
      query = query.eq('status', 'published');
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async createResearchItem(item) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      const created = {
        ...item,
        id: generateId('res'),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      store.research_items.push(created);
      saveLocalStore(store);
      return created;
    }

    const { data, error } = await supabase.from('research_items').insert(item).select().single();
    if (error) throw error;
    return data;
  },

  async updateResearchItem(id, updates) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      const idx = store.research_items.findIndex((r) => r.id === id);
      if (idx === -1) throw new Error('Research item not found');
      store.research_items[idx] = {
        ...store.research_items[idx],
        ...updates,
        updated_at: new Date().toISOString(),
      };
      saveLocalStore(store);
      return store.research_items[idx];
    }

    const { data, error } = await supabase
      .from('research_items')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async deleteResearchItem(id) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.research_items = store.research_items.filter((r) => r.id !== id);
      saveLocalStore(store);
      return true;
    }

    const { error } = await supabase.from('research_items').delete().eq('id', id);
    if (error) throw error;
    return true;
  },

  // ---------------------------------------------------------------------------
  // Resumes Management & Storage Uploads
  // ---------------------------------------------------------------------------
  async uploadAsset(file, folder = 'general') {
    if (!file) throw new Error('No file provided');

    if (!isSupabaseConfigured()) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Failed to read local file'));
        reader.readAsDataURL(file);
      });
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = `${folder}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from('portfolio-assets')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from('portfolio-assets').getPublicUrl(filePath);
    return data.publicUrl;
  },

  async getResumes() {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      return store.resumes.sort((a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at));
    }

    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .order('uploaded_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getActiveResume() {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      return store.resumes.find((r) => r.is_active) || null;
    }

    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('is_active', true)
      .order('uploaded_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  async uploadResume(file) {
    if (!file) throw new Error('Please select a PDF file');
    const fileUrl = await this.uploadAsset(file, 'resumes');

    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.resumes = store.resumes.map((r) => ({ ...r, is_active: false }));
      const created = {
        id: generateId('res'),
        file_name: file.name,
        file_url: fileUrl,
        file_size: file.size,
        is_active: true,
        uploaded_at: new Date().toISOString(),
      };
      store.resumes.unshift(created);
      saveLocalStore(store);
      return created;
    }

    // Deactivate previous active resumes
    await supabase.from('resumes').update({ is_active: false }).eq('is_active', true);

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        file_name: file.name,
        file_url: fileUrl,
        file_size: file.size || 0,
        is_active: true,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async setActiveResume(id) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.resumes = store.resumes.map((r) => ({ ...r, is_active: r.id === id }));
      saveLocalStore(store);
      return true;
    }

    await supabase.from('resumes').update({ is_active: false }).eq('is_active', true);
    const { error } = await supabase.from('resumes').update({ is_active: true }).eq('id', id);
    if (error) throw error;
    return true;
  },

  async deleteResume(id) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.resumes = store.resumes.filter((r) => r.id !== id);
      saveLocalStore(store);
      return true;
    }

    const { error } = await supabase.from('resumes').delete().eq('id', id);
    if (error) throw error;
    return true;
  },

  // ---------------------------------------------------------------------------
  // Contact Messages
  // ---------------------------------------------------------------------------
  async submitContactMessage({ sender_name, sender_email, subject, message }) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      const created = {
        id: generateId('msg'),
        sender_name,
        sender_email,
        subject: subject || '',
        message,
        is_read: false,
        created_at: new Date().toISOString(),
      };
      store.contact_messages.unshift(created);
      saveLocalStore(store);
      return created;
    }

    const { data, error } = await supabase
      .from('contact_messages')
      .insert({ sender_name, sender_email, subject: subject || '', message })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getContactMessages() {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      return store.contact_messages;
    }

    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async markMessageRead(id, is_read = true) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.contact_messages = store.contact_messages.map((m) =>
        m.id === id ? { ...m, is_read } : m
      );
      saveLocalStore(store);
      return true;
    }

    const { error } = await supabase
      .from('contact_messages')
      .update({ is_read })
      .eq('id', id);
    if (error) throw error;
    return true;
  },

  async deleteContactMessage(id) {
    if (!isSupabaseConfigured()) {
      const store = getLocalStore();
      store.contact_messages = store.contact_messages.filter((m) => m.id !== id);
      saveLocalStore(store);
      return true;
    }

    const { error } = await supabase.from('contact_messages').delete().eq('id', id);
    if (error) throw error;
    return true;
  },
};
