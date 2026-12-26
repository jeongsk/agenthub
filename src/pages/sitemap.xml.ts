import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';
import { getBlogPosts } from '../lib/blog';
import { getResolvedSkills } from '../lib/skills';
import { getAllTags, isThinTag } from '../lib/tags';
import lastmodData from '../data/lastmod.json';

// 원본 Markdown의 마지막 커밋 날짜와 해시(scripts/update-lastmod.mjs).
const records: Record<string, string[]> = lastmodData;
const sources = import.meta.glob<string>('../content/{tools,blog}/*.md', { query: '?raw', import: 'default', eager: true });
const lastmod: Record<string, string> = {};
// 기록한 뒤에 고친 글은 날짜를 모르므로 넣지 않는다.
for (const [file, source] of Object.entries(sources)) {
  const path = `/${file.replace('../content/', '').replace(/\.md$/, '').toLowerCase()}/`;
  const [date, hash] = records[path] ?? [];
  if (date && createHash('sha1').update(source).digest('hex').slice(0, 12) === hash) lastmod[path] = date;
}

// /tools/ 는 홈으로 보내는 리다이렉트라 넣지 않는다.
export const GET: APIRoute = async ({ site }) => {
  const [tools, posts, tags] = await Promise.all([getResolvedSkills(), getBlogPosts(), getAllTags()]);
  const paths = [
    '/',
    '/blog/',
    '/submit/',
    '/tags/',
    ...tools.map((t) => `/tools/${t.id}/`),
    ...posts.map((p) => `/blog/${p.slug}/`),
    ...tags.filter((t) => !isThinTag(t.count)).map((t) => `/tags/${t.slug}/`),
  ];
  const urls = paths
    .map((p) => {
      const date = lastmod[p] ? `<lastmod>${lastmod[p]}</lastmod>` : '';
      return `  <url><loc>${new URL(p, site).href}</loc>${date}</url>`;
    })
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
