import type { ReactNode } from 'react';

// A small Markdown renderer covering the subset used in blog posts:
// headings, paragraphs, bold, italic, inline code, links, images,
// unordered/ordered lists (one level of nesting), blockquotes,
// fenced code blocks, horizontal rules and simple tables.

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const pattern =
    /(!\[[^\]]*\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(pattern);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    const img = part.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (img) {
      return (
        <img
          key={key}
          src={img[2]}
          alt={img[1]}
          className="rounded-lg my-4 max-w-full"
          loading="lazy"
        />
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={key}>{bold[1]}</strong>;
    const italic = part.match(/^\*([^*]+)\*$/);
    if (italic) return <em key={key}>{italic[1]}</em>;
    const code = part.match(/^`([^`]+)`$/);
    if (code) {
      return (
        <code key={key} className="bg-foreground/10 rounded px-1.5 py-0.5 text-[0.85em]">
          {code[1]}
        </code>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = link[2];
      // Only safe schemes become links. Anything else (notably
      // javascript: and data:) renders as plain text, so a post can
      // never smuggle in a script link.
      const safeHref = /^(https?:\/\/|\/(?!\/)|#|mailto:)/i.test(href);
      if (!safeHref) {
        return <span key={key}>{link[1]}</span>;
      }
      const external = /^https?:\/\//i.test(href);
      return (
        <a
          key={key}
          href={href}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="text-[#e0a35e] hover:underline"
        >
          {link[1]}
        </a>
      );
    }
    return <span key={key}>{part}</span>;
  });
}

interface ListItem {
  text: string;
  children: ListItem[];
}

function renderListItems(list: ListItem[], keyPrefix: string): ReactNode[] {
  return list.map((item, idx) => (
    <li key={`${keyPrefix}-${idx}`} className="mb-1.5">
      {renderInline(item.text, `${keyPrefix}-${idx}`)}
      {item.children.length > 0 && (
        <ul className="list-disc pl-6 mt-1.5 space-y-1.5">
          {renderListItems(item.children, `${keyPrefix}-${idx}-c`)}
        </ul>
      )}
    </li>
  ));
}

function parseList(
  lines: string[],
  start: number,
  ordered: boolean,
  key: string,
): { element: ReactNode; next: number } {
  const items: ListItem[] = [];
  const itemRe = ordered ? /^(\s*)(\d+)[.)]\s+(.*)$/ : /^(\s*)[-*]\s+(.*)$/;
  let i = start;
  while (i < lines.length) {
    const m = lines[i].match(itemRe);
    if (!m) break;
    const indent = m[1].length;
    const text = ordered ? m[3] : m[2];
    if (indent === 0) {
      items.push({ text, children: [] });
    } else if (items.length > 0) {
      items[items.length - 1].children.push({ text, children: [] });
    } else {
      items.push({ text, children: [] });
    }
    i++;
  }
  const ListTag = ordered ? 'ol' : 'ul';
  const element = (
    <ListTag
      key={key}
      className={`${ordered ? 'list-decimal' : 'list-disc'} pl-6 my-4 space-y-1.5 leading-relaxed`}
    >
      {renderListItems(items, key)}
    </ListTag>
  );
  return { element, next: i };
}

function parseTable(
  lines: string[],
  start: number,
  key: string,
): { element: ReactNode; next: number } | null {
  const header = lines[start];
  const sep = lines[start + 1];
  if (!header || !sep) return null;
  if (!header.trim().startsWith('|') || !/^\|[\s:|-]+\|$/.test(sep.trim())) return null;
  const cells = (row: string) =>
    row
      .trim()
      .replace(/^\||\|$/g, '')
      .split('|')
      .map((c) => c.trim());
  const headCells = cells(header);
  const rows: string[][] = [];
  let i = start + 2;
  while (i < lines.length && lines[i].trim().startsWith('|')) {
    rows.push(cells(lines[i]));
    i++;
  }
  const element = (
    <div key={key} className="overflow-x-auto my-6">
      <table className="w-full text-left text-[14px] border-collapse">
        <thead>
          <tr>
            {headCells.map((c, j) => (
              <th key={j} className="border-b border-foreground/20 py-2 pr-4 font-semibold">
                {renderInline(c, `${key}-th${j}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((c, j) => (
                <td key={j} className="border-b border-foreground/10 py-2 pr-4 align-top">
                  {renderInline(c, `${key}-td${r}-${j}`)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return { element, next: i };
}

export function renderMarkdown(md: string): ReactNode[] {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const nodes: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const key = `md-${nodes.length}`;

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      nodes.push(
        <pre
          key={key}
          className="bg-foreground/5 rounded-lg p-4 my-4 overflow-x-auto text-[13px] leading-relaxed"
        >
          <code>{buf.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Heading
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const content = renderInline(heading[2].trim(), key);
      if (level === 1) {
        nodes.push(
          <h1
            key={key}
            className="font-serif text-[clamp(28px,3vw,40px)] font-semibold mt-8 mb-4 leading-tight"
          >
            {content}
          </h1>,
        );
      } else if (level === 2) {
        nodes.push(
          <h2
            key={key}
            className="font-serif text-[clamp(22px,2.4vw,30px)] font-semibold mt-8 mb-3 leading-tight"
          >
            {content}
          </h2>,
        );
      } else {
        nodes.push(
          <h3 key={key} className="font-serif text-[19px] font-semibold mt-6 mb-2 leading-tight">
            {content}
          </h3>,
        );
      }
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line.trim())) {
      nodes.push(<hr key={key} className="border-foreground/15 my-8" />);
      i++;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith('>')) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        buf.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      nodes.push(
        <blockquote
          key={key}
          className="border-l-4 border-[#e0a35e] pl-4 sm:pl-5 my-8 text-[20px] sm:text-[22px] leading-snug font-semibold text-foreground"
        >
          {buf.map((b, bi) => (
            <p key={bi} className="mb-2 last:mb-0">
              {renderInline(b, `${key}-q${bi}`)}
            </p>
          ))}
        </blockquote>,
      );
      continue;
    }

    // Table
    if (line.trim().startsWith('|')) {
      const table = parseTable(lines, i, key);
      if (table) {
        nodes.push(table.element);
        i = table.next;
        continue;
      }
    }

    // Lists
    if (/^\s*[-*]\s+/.test(line)) {
      const list = parseList(lines, i, false, key);
      nodes.push(list.element);
      i = list.next;
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const list = parseList(lines, i, true, key);
      nodes.push(list.element);
      i = list.next;
      continue;
    }

    // Paragraph: gather consecutive plain lines
    const buf: string[] = [line.trim()];
    i++;
    while (i < lines.length) {
      const next = lines[i];
      if (next.trim() === '') break;
      if (
        /^(#{1,3}\s|```|>\s|[-*]\s|\d+[.)]\s|\|)/.test(next.trim()) ||
        /^(-{3,}|\*{3,}|_{3,})\s*$/.test(next.trim())
      ) {
        break;
      }
      buf.push(next.trim());
      i++;
    }
    nodes.push(
      <p key={key} className="leading-relaxed mb-4 text-foreground/90">
        {renderInline(buf.join(' '), key)}
      </p>,
    );
  }
  return nodes;
}
