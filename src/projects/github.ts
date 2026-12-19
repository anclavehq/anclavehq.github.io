import { z } from "astro/zod";
import { SHEET_DIRECTORY, SHEET_FILE } from "./config";

const API = "https://api.github.com";
const RAW = "https://raw.githubusercontent.com";
const PAGE_SIZE = 100;
const NOT_FOUND = 404;

const repositorySchema = z.object({
  name: z.string(),
  full_name: z.string(),
  html_url: z.url(),
  description: z.string().nullable(),
  homepage: z.string().nullable(),
  language: z.string().nullable(),
  license: z.object({ spdx_id: z.string().nullable() }).nullable(),
  archived: z.boolean(),
  fork: z.boolean(),
  private: z.boolean(),
  pushed_at: z.string(),
  stargazers_count: z.number().int().nonnegative(),
});
export type Repository = z.infer<typeof repositorySchema>;

const releaseSchema = z.object({ tag_name: z.string(), published_at: z.string() });
export type Release = z.infer<typeof releaseSchema>;

const hexColour = z.string().regex(/^#[0-9a-fA-F]{6}$/);
const sheetSchema = z.object({
  label: z.string().min(1).max(40).optional(),
  color: hexColour.optional(),
  on: hexColour.optional(),
  leaf: hexColour.optional(),
  logo: z.string().regex(/^[\w.-]+\.svg$/).optional(),
  homepageLabel: z.enum(["Website", "Docs"]).optional(),
});
export type Sheet = z.infer<typeof sheetSchema>;

const headers = (): HeadersInit => {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "anclave-landing-build",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const request = async (url: string): Promise<Response | null> => {
  const response = await fetch(url, { headers: url.startsWith(API) ? headers() : {} });
  if (response.status === NOT_FOUND) return null;
  if (!response.ok) throw new Error(`GitHub request failed: ${url} answered ${response.status} ${response.statusText}`);
  return response;
};

const required = async (url: string): Promise<Response> => {
  const response = await request(url);
  if (!response) throw new Error(`GitHub request failed: ${url} was not found`);
  return response;
};

export const organizationRepositories = async (organization: string): Promise<Repository[]> => {
  const repositories: Repository[] = [];
  for (let page = 1; ; page++) {
    const response = await required(`${API}/orgs/${organization}/repos?type=public&per_page=${PAGE_SIZE}&page=${page}`);
    const batch = z.array(repositorySchema).parse(await response.json());
    repositories.push(...batch);
    if (batch.length < PAGE_SIZE) return repositories;
  }
};

export const repository = async (fullName: string): Promise<Repository> =>
  repositorySchema.parse(await (await required(`${API}/repos/${fullName}`)).json());

export const latestRelease = async (fullName: string): Promise<Release | null> => {
  const response = await request(`${API}/repos/${fullName}/releases/latest`);
  return response ? releaseSchema.parse(await response.json()) : null;
};

const rawFile = (fullName: string, file: string) => `${RAW}/${fullName}/HEAD/${SHEET_DIRECTORY}/${file}`;

export const sheet = async (fullName: string): Promise<Sheet> => {
  const response = await request(rawFile(fullName, SHEET_FILE));
  if (!response) return {};
  const invalid = (reason: string) => new Error(`Invalid ${SHEET_DIRECTORY}/${SHEET_FILE} in ${fullName}: ${reason}`);
  const body: unknown = await response.json().catch((error: unknown) => {
    throw invalid(error instanceof Error ? error.message : String(error));
  });
  const parsed = sheetSchema.safeParse(body);
  if (!parsed.success) throw invalid(parsed.error.message);
  return parsed.data;
};

export const logoDataUri = async (fullName: string, file: string): Promise<string> => {
  const response = await required(rawFile(fullName, file));
  const svg = Buffer.from(await response.arrayBuffer()).toString("base64");
  return `data:image/svg+xml;base64,${svg}`;
};
