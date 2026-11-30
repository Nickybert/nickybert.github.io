export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  image?: string;
  image_credit?: string;
}

export interface BlogPost extends BlogPostMeta {
  body: string;
}

// Posts are Markdown files in src/content/blog/. Each file starts with
// frontmatter (title, date, summary, tags) between --- lines.
const rawPosts = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const meta: Record<string, string> = {};
  let body = raw;
  if (raw.startsWith('---')) {
    const end = raw.indexOf('\n---', 3);
    if (end !== -1) {
      const block = raw.slice(3, end).trim();
      for (const line of block.split('\n')) {
        const colon = line.indexOf(':');
        if (colon === -1) continue;
        const key = line.slice(0, colon).trim();
        const value = line
          .slice(colon + 1)
          .trim()
          .replace(/^['"]|['"]$/g, '');
        if (key) meta[key] = value;
      }
      body = raw.slice(end + 4).replace(/^\n+/, '');
    }
  }
  return { meta, body };
}

function parseTags(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map((t) => t.trim().replace(/^['"]|['"]$/g, ''))
    .filter((t) => t.length > 0);
}

function loadPosts(): BlogPost[] {
  const posts: BlogPost[] = [];
  for (const [path, raw] of Object.entries(rawPosts)) {
    const slug = path.split('/').pop()?.replace(/\.md$/, '') ?? '';
    const { meta, body } = parseFrontmatter(raw);
    if (!slug || !meta.title || !meta.date || Number.isNaN(Date.parse(meta.date))) continue;
    posts.push({
      slug,
      title: meta.title,
      date: meta.date,
      summary: meta.summary ?? '',
      tags: parseTags(meta.tags),
      image: meta.image || undefined,
      image_credit: meta['image_credit'] || undefined,
      body,
    });
  }
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return posts;
}

export const blogPosts: BlogPost[] = loadPosts();

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
