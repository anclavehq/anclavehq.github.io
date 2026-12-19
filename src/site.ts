export const sitePath = (path: string): string => `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}${path}`;

export const absoluteUrl = (path: string, site: URL | undefined): string => new URL(sitePath(path), site).href;
