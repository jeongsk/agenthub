import type { APIRoute } from 'astro';
import { getBlogPosts } from '../lib/blog';
import { CATEGORIES, CATEGORY_IDS } from '../lib/registry';
import { getResolvedSkills } from '../lib/skills';

export const GET: APIRoute = async ({ site }) => {
  const [tools, posts] = await Promise.all([getResolvedSkills(), getBlogPosts()]);
  const link = (name: string, path: string, note: string) => `- [${name}](${new URL(path, site).href}): ${note}`;
  const sections = CATEGORY_IDS.map((id) => {
    const items = tools
      .filter((t) => t.data.category === id)
      .sort((a, b) => a.data.title.localeCompare(b.data.title, 'ko-KR'))
      .map((t) => link(t.data.title, `/tools/${t.id}/`, t.data.description));
    return items.length ? `## ${CATEGORIES[id].label}\n\n${items.join('\n')}` : '';
  }).filter(Boolean);
  const body = [
    '# AgentHub',
    '> AI 에이전트 스킬, MCP 서버, 하네스, 플러그인, CLI·데스크톱 유틸리티, 브라우저 확장을 모은 오픈소스 디렉토리. 데이터베이스 없이 GitHub PR(Markdown)로 운영됩니다.',
    ...sections,
    `## 블로그\n\n${posts.map((p) => link(p.title, `/blog/${p.slug}/`, p.description)).join('\n')}`,
    `## 기타\n\n${[
      link('태그', '/tags/', '태그별 도구 탐색'),
      link('등록 안내', '/submit/', 'GitHub PR로 도구를 등록하는 방법'),
      '- [GitHub 저장소](https://github.com/jeongsk/agenthub): 소스와 콘텐츠 원본',
    ].join('\n')}`,
  ].join('\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
