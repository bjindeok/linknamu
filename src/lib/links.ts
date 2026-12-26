export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com" },
];

export const linkIds = new Set(links.map((link) => link.id));
