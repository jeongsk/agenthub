/**
 * AgentHub SEO — JSON-LD 생성 헬퍼.
 * 콘텐츠에 실제로 있는 값만 넣는다(별점·후기·가격 등은 지어내지 않는다).
 */
import type { CollectionEntry } from 'astro:content';
import type { BlogPost } from './blog';
import { repoSlugFromUrl } from './github';

const abs = (path: string | URL, site: URL | undefined) => new URL(path, site).href;

export function pageLd(type: 'WebPage' | 'CollectionPage', name: string, url: URL, site: URL | undefined) {
  return { '@type': type, name, url: abs(url.pathname, site), inLanguage: 'ko' };
}

/** 홈 다음 단계들을 [이름, 경로]로 받는다. */
export function breadcrumbLd(site: URL | undefined, trail: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['AgentHub', '/'] as [string, string], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(path, site),
    })),
  };
}

export function toolLd(data: CollectionEntry<'skills'>['data'], url: URL, site: URL | undefined) {
  const sameAs = [data.websiteUrl, data.githubUrl, data.chromeWebStoreUrl].filter(Boolean);
  // GitHub 저장소가 있으면 소스 코드로, 없으면 유형을 단정하지 않는다.
  const repo = repoSlugFromUrl(data.githubUrl);
  return {
    ...pageLd('WebPage', data.title, url, site),
    description: data.description,
    keywords: data.tags.join(', '),
    mainEntity: {
      '@type': repo ? 'SoftwareSourceCode' : 'Thing',
      name: data.title,
      description: data.description,
      ...(repo && { codeRepository: data.githubUrl }),
      ...(sameAs.length && { sameAs }),
    },
  };
}

export function articleLd(post: BlogPost, url: URL, site: URL | undefined) {
  // frontmatter 날짜 형식은 YYYY.MM.DD
  const date = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(post.date);
  return {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: abs(url.pathname, site),
    mainEntityOfPage: abs(url.pathname, site),
    image: abs('/og-image.png', site),
    inLanguage: 'ko',
    ...(date && { datePublished: `${date[1]}-${date[2]}-${date[3]}` }),
    publisher: { '@type': 'Organization', name: 'AgentHub', url: abs('/', site) },
  };
}
