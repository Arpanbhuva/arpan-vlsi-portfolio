const DEFAULT_GITHUB_USER = import.meta.env.VITE_GITHUB_USERNAME || 'Arpanbhuva';

/**
 * Fetches public repositories from the GitHub REST API without fabricating any statistics.
 * @param {string} username
 */
export async function fetchGitHubRepositories(username = DEFAULT_GITHUB_USER) {
  const cleanUser = (username || DEFAULT_GITHUB_USER).trim();
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?per_page=100&sort=updated`,
    {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`GitHub API error (${response.status}): ${errText || response.statusText}`);
  }

  const repos = await response.json();
  return repos
    .filter((repo) => !repo.fork)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      description: repo.description || '',
      language: repo.language || 'Hardware / HDL',
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      html_url: repo.html_url,
      homepage: repo.homepage || '',
      stargazers_count: repo.stargazers_count ?? 0,
      forks_count: repo.forks_count ?? 0,
      updated_at: repo.updated_at,
      created_at: repo.created_at,
    }));
}

/**
 * Converts a GitHub repository object into a portfolio project payload.
 * Preserves authentic repository fields without fabricating stats.
 */
export function mapGitHubRepoToProject(repo, existingCount = 0) {
  const slug = repo.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const lang = (repo.language || '').toLowerCase();
  let category = 'VLSI';
  if (lang.includes('systemverilog')) category = 'RTL Design';
  else if (lang.includes('verilog') || lang.includes('vhdl')) category = 'VLSI';
  else if (lang.includes('c++') || lang.includes('c')) category = 'Embedded & IoT';
  else if (lang.includes('python')) category = 'Automation & AI';
  else if (lang.includes('html')) category = 'Web';

  const technologies = [];
  if (repo.language) technologies.push(repo.language);
  if (Array.isArray(repo.topics)) {
    repo.topics.forEach((t) => {
      if (!technologies.includes(t)) technologies.push(t);
    });
  }

  const title = repo.name.replace(/[-_]+/g, ' ');

  return {
    slug,
    title,
    category,
    short_description:
      repo.description || `Open-source ${repo.language || 'engineering'} repository on GitHub.`,
    full_description:
      repo.description ||
      `Public repository imported from GitHub (${repo.html_url}). Edit this description in the Admin Dashboard to add architecture notes, RTL highlights, and simulation details.`,
    technologies,
    github_url: repo.html_url,
    github_repo_name: repo.name,
    thumbnail_url: '',
    architecture_diagram_url: '',
    waveform_url: '',
    rtl_screenshot_url: '',
    is_featured: false,
    display_order: existingCount + 1,
    status: 'draft',
  };
}
