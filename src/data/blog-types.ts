export interface BlogTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  items?: { name: string; description: string }[];
  table?: BlogTable;
  quote?: { text: string; author: string };
  cta?: { label: string; href: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  date: string;
  dateIso: string;
  readTime: string;
  featuredImage: string;
  featuredAlt: string;
  serviceHref: string;
  serviceLabel: string;
  intro: string;
  sections: BlogSection[];
  faq: { question: string; answer: string }[];
  catalogLinks?: { name: string; href: string }[];
  sources?: { label: string; url: string }[];
  tags: string[];
}
