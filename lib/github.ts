import { siteConfig } from "./site-config";

export interface GitHubProfileSummary {
  login: string;
  name: string;
  publicRepos: number;
  htmlUrl: string;
  isLive: boolean;
}

export interface GitHubRepoStats {
  repoName: string;
  stars: number;
  language: string | null;
  updatedAt: string | null;
  homepage: string | null;
  isLive: boolean;
}

const PROFILE_CACHE_KEY = "sulav_gh_profile_v1";
const REPOS_CACHE_KEY = "sulav_gh_repos_v1";
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

interface CachedValue<T> {
  timestamp: number;
  data: T;
}

function readCache<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedValue<T>;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    const payload: CachedValue<T> = { timestamp: Date.now(), data };
    window.localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export const STATIC_GITHUB_PROFILE: GitHubProfileSummary = {
  login: siteConfig.githubUsername,
  name: siteConfig.name,
  publicRepos: siteConfig.projects.length,
  htmlUrl: siteConfig.socials.github,
  isLive: false,
};

export async function fetchGitHubProfile(): Promise<GitHubProfileSummary> {
  const cached = readCache<GitHubProfileSummary>(PROFILE_CACHE_KEY);
  if (cached) return cached;

  try {
    const res = await fetch(
      `https://api.github.com/users/${siteConfig.githubUsername}`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) return STATIC_GITHUB_PROFILE;
    const json = (await res.json()) as {
      login?: string;
      name?: string;
      public_repos?: number;
      html_url?: string;
    };
    const profile: GitHubProfileSummary = {
      login: json.login || siteConfig.githubUsername,
      name: json.name || siteConfig.name,
      publicRepos:
        typeof json.public_repos === "number"
          ? json.public_repos
          : siteConfig.projects.length,
      htmlUrl: json.html_url || siteConfig.socials.github,
      isLive: true,
    };
    writeCache(PROFILE_CACHE_KEY, profile);
    return profile;
  } catch {
    return STATIC_GITHUB_PROFILE;
  }
}

export async function fetchGitHubReposMap(): Promise<
  Record<string, GitHubRepoStats>
> {
  const cached = readCache<Record<string, GitHubRepoStats>>(REPOS_CACHE_KEY);
  if (cached) return cached;

  try {
    const res = await fetch(
      `https://api.github.com/users/${siteConfig.githubUsername}/repos?per_page=100&sort=updated`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) return {};
    const list = (await res.json()) as Array<{
      name?: string;
      stargazers_count?: number;
      language?: string | null;
      updated_at?: string | null;
      homepage?: string | null;
    }>;
    if (!Array.isArray(list)) return {};

    const map: Record<string, GitHubRepoStats> = {};
    for (const item of list) {
      if (!item.name) continue;
      map[item.name] = {
        repoName: item.name,
        stars: item.stargazers_count ?? 0,
        language: item.language ?? null,
        updatedAt: item.updated_at ?? null,
        homepage: item.homepage || null,
        isLive: true,
      };
    }
    writeCache(REPOS_CACHE_KEY, map);
    return map;
  } catch {
    return {};
  }
}
