import { fallbackColour, readableOn } from "./colour";
import { EXCLUDED_REPOSITORIES, EXTRA_REPOSITORIES, ORGANIZATION } from "./config";
import { latestRelease, logoDataUri, organizationRepositories, repository, sheet } from "./github";
import type { Release, Repository } from "./github";

export interface Project {
  name: string;
  label: string;
  description: string;
  url: string;
  homepage: string | null;
  homepageLabel: "Website" | "Docs";
  language: string | null;
  license: string | null;
  release: Release | null;
  pushedAt: string;
  colour: string;
  on: string;
  leaf: string;
  logo: string | null;
  archived: boolean;
  stars: number;
}

const NO_ASSERTION = "NOASSERTION";
const WEB_URL = /^https?:\/\//;

const isPublished = (repo: Repository) =>
  !repo.fork && !repo.private && !EXCLUDED_REPOSITORIES.has(repo.name.toLowerCase());

const toProject = async (repo: Repository): Promise<Project> => {
  const [release, projectSheet] = await Promise.all([latestRelease(repo.full_name), sheet(repo.full_name)]);
  const colour = projectSheet.color ?? fallbackColour(repo.name);
  const license = repo.license?.spdx_id;
  return {
    name: repo.name,
    label: projectSheet.label ?? repo.name,
    description: repo.description ?? "",
    url: repo.html_url,
    homepage: repo.homepage && WEB_URL.test(repo.homepage) ? repo.homepage : null,
    homepageLabel: projectSheet.homepageLabel ?? "Website",
    language: repo.language,
    license: license && license !== NO_ASSERTION ? license : null,
    release,
    pushedAt: repo.pushed_at,
    colour,
    on: projectSheet.on ?? readableOn(colour),
    leaf: projectSheet.leaf ?? "#ffffff",
    logo: projectSheet.logo ? await logoDataUri(repo.full_name, projectSheet.logo) : null,
    archived: repo.archived,
    stars: repo.stargazers_count,
  };
};

const lastActivity = (project: Project) => project.release?.published_at ?? project.pushedAt;

export const loadProjects = async (): Promise<Project[]> => {
  const [owned, extra] = await Promise.all([
    organizationRepositories(ORGANIZATION),
    Promise.all(EXTRA_REPOSITORIES.map(repository)),
  ]);
  const unique = new Map([...extra, ...owned].filter(isPublished).map((repo) => [repo.name.toLowerCase(), repo]));
  const projects = await Promise.all([...unique.values()].map(toProject));
  return projects.sort((a, b) => Number(a.archived) - Number(b.archived) || lastActivity(b).localeCompare(lastActivity(a)));
};
