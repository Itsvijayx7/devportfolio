import { useCallback, useEffect, useState } from 'react';

const GITHUB_API_BASE = 'https://api.github.com';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  'C++': '#f34b7d',
  C: '#555555',
  Shell: '#89e051',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Other: '#818cf8',
};

function computeLanguageDistribution(repos) {
  const counts = {};
  let total = 0;

  repos.forEach((repo) => {
    if (!repo.language) return;
    counts[repo.language] = (counts[repo.language] || 0) + 1;
    total += 1;
  });

  if (total === 0) return [];

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([language, count]) => ({
      language,
      count,
      share: Math.round((count / total) * 100),
      color: LANGUAGE_COLORS[language] || LANGUAGE_COLORS.Other,
    }));
}

export function useGitHubData(initialUsername = '') {
  const [username, setUsername] = useState(initialUsername.trim());
  const [status, setStatus] = useState(initialUsername.trim() ? 'loading' : 'unconfigured');
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const fetchGitHub = useCallback(async (targetUser, signal) => {
    const cleanUser = targetUser.trim();
    if (!cleanUser) {
      setStatus('unconfigured');
      setError(null);
      setData(null);
      return;
    }

    setStatus('loading');
    setError(null);

    try {
      const headers = { Accept: 'application/vnd.github+json' };
      const [profileRes, reposRes, eventsRes] = await Promise.all([
        fetch(`${GITHUB_API_BASE}/users/${encodeURIComponent(cleanUser)}`, { headers, signal }),
        fetch(
          `${GITHUB_API_BASE}/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=100&type=owner`,
          { headers, signal }
        ),
        fetch(
          `${GITHUB_API_BASE}/users/${encodeURIComponent(cleanUser)}/events/public?per_page=12`,
          { headers, signal }
        ),
      ]);

      if (!profileRes.ok) {
        if (profileRes.status === 404) {
          throw new Error(`GitHub user "${cleanUser}" was not found.`);
        }
        if (profileRes.status === 403) {
          throw new Error(
            'GitHub public API rate limit reached. Please use the direct GitHub profile link below or retry shortly.'
          );
        }
        throw new Error(`Unable to fetch GitHub profile (HTTP ${profileRes.status}).`);
      }

      const profile = await profileRes.json();
      const repos = reposRes.ok ? await reposRes.json() : [];
      const events = eventsRes.ok ? await eventsRes.json() : [];

      const nonForkRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
      const totalStars = Array.isArray(repos)
        ? repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
        : 0;
      const totalForks = Array.isArray(repos)
        ? repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0)
        : 0;

      const topRepos = [...(Array.isArray(repos) ? repos : [])]
        .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0) || new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0, 6);

      const languages = computeLanguageDistribution(nonForkRepos.length ? nonForkRepos : repos);
      const recentEvents = Array.isArray(events)
        ? events.slice(0, 5).map((ev) => ({
            id: ev.id,
            type: ev.type.replace(/Event$/, ''),
            repoName: ev.repo?.name || 'repository',
            createdAt: ev.created_at,
          }))
        : [];

      setData({
        profile,
        repos: topRepos,
        totalRepos: profile.public_repos ?? repos.length,
        totalStars,
        totalForks,
        languages,
        recentEvents,
      });
      setStatus('success');
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Unable to load GitHub data right now.');
      setStatus('error');
      setData(null);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchGitHub(username, controller.signal);
    return () => controller.abort();
  }, [username, fetchGitHub]);

  const lookupUser = useCallback((nextUsername) => {
    setUsername(nextUsername.trim());
  }, []);

  const resetToConfigured = useCallback(() => {
    setUsername(initialUsername.trim());
  }, [initialUsername]);

  return {
    username,
    status,
    error,
    data,
    lookupUser,
    resetToConfigured,
    isDefaultUnconfigured: !initialUsername.trim() && !username,
  };
}
