import type { BlogPost } from "./blog-types";
import { blogPosts1to3 } from "./blog-posts-1-3";
import { blogPosts4to6 } from "./blog-posts-4-6";
import { blogPosts7to9 } from "./blog-posts-7-9";
import { blogPosts10to12 } from "./blog-posts-10-12";

export type { BlogPost, BlogSection, BlogTable } from "./blog-types";

export const blogPosts: BlogPost[] = [
  ...blogPosts1to3,
  ...blogPosts4to6,
  ...blogPosts7to9,
  ...blogPosts10to12,
];

export const blogPostsBySlug: Record<string, BlogPost> = Object.fromEntries(
  blogPosts.map((p) => [p.slug, p])
);

export function getRelatedPosts(currentSlug: string, count = 3): BlogPost[] {
  const current = blogPostsBySlug[currentSlug];
  const others = blogPosts.filter((p) => p.slug !== currentSlug);
  const sameCategory = current
    ? others.filter((p) => p.category === current.category || p.serviceHref === current.serviceHref)
    : [];
  const rest = others.filter((p) => !sameCategory.includes(p));
  return [...sameCategory, ...rest].slice(0, count);
}
