import type { ImageMetadata, MarkdownInstance } from "astro";

export type PostFrontmatter = {
  title: string;
  date: string | Date;
  summary?: string;
  build?: number;
  image?: string;
};

export type Post = {
  slug: string;
  title: string;
  date: Date;
  build: number;
  summary?: string;
  image?: ImageMetadata;
  Content: MarkdownInstance<PostFrontmatter>["Content"];
};

const modules = import.meta.glob<MarkdownInstance<PostFrontmatter>>("../content/blog/*.md", { eager: true });
const images = import.meta.glob<{ default: ImageMetadata }>("../assets/blog/*.{png,jpg,jpeg,webp}", { eager: true });

const imageFor = (name: string | undefined, post: string) => {
  if (!name) return undefined;
  const found = images[`../assets/blog/${name}`]?.default;
  if (!found) throw new Error(`Blog post ${post}: image "${name}" not found in src/assets/blog`);
  return found;
};

export const posts: Post[] = Object.entries(modules)
  .map(([path, mod]) => ({
    slug: path.split("/").pop()!.replace(/\.md$/, ""),
    title: mod.frontmatter.title,
    date: new Date(mod.frontmatter.date),
    build: mod.frontmatter.build ?? 0,
    image: imageFor(mod.frontmatter.image, path),
    summary: mod.frontmatter.summary,
    Content: mod.Content,
  }))
  .sort((a, b) => b.date.getTime() - a.date.getTime() || b.build - a.build);

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
