# AgentHub

[![site](https://img.shields.io/badge/site-agenthub.jeongsk.work-7c3aed)](https://agenthub.jeongsk.work)
[![License: MIT](https://img.shields.io/github/license/jeongsk/agenthub)](LICENSE)

AI 에이전트 생태계의 도구를 한곳에 모아 둔 오픈소스 큐레이션 레지스트리입니다.
에이전트 스킬, MCP 서버, 플러그인, 하네스, CLI·데스크톱 유틸리티, 브라우저 확장을 카테고리별로
찾아볼 수 있습니다.

**사이트**: https://agenthub.jeongsk.work

![AgentHub 홈 화면](docs/screenshot-home.png)

> 2026-12 기준 **262개** 도구가 등록되어 있습니다.

## 특징

- **데이터베이스 없음**: 모든 항목은 `src/content/tools/*.md` 마크다운 파일 하나로 관리합니다.
  파일 하나를 PR로 추가하면 그대로 목록에 올라갑니다.
- **PR로 기여**: 새 도구를 추가하려면 파일 하나를 추가해 PR을 보내면 됩니다.
- **GitHub 스타 자동 갱신**: GitHub Actions(`update-stars.yml`)가 매일 각 도구의 스타 수를
  `src/data/stars.json`에 업데이트합니다.
- **정적 사이트**: Astro로 빌드해 Cloudflare Pages에 배포합니다. 서버나 DB 없이 동작합니다.
- **검색·태그·상세 페이지**: 홈에서 검색·카테고리 필터, 태그별 목록, 도구별 상세 페이지를
  제공합니다.
- **다국어 도구 소개와 호환 에이전트 표기**: 각 항목에 `compatibleAgents`를 적어 Claude Code,
  Codex, Cursor 등 어디에서 쓸 수 있는지 함께 보여줍니다.

## 카테고리

2026-12 기준 등록 수입니다.

| 값 | 설명 | 수 |
|---|---|---|
| `agent-skill` | 에이전트 스킬 | 53 |
| `agent-framework` | 에이전트 프레임워크 | 25 |
| `agent-harness` | 에이전트 하네스 | 52 |
| `agent-infrastructure` | 에이전트 인프라 | 30 |
| `mcp-server` | MCP 서버 | 12 |
| `model-runtime` | 모델 런타임 | 5 |
| `cli-utility` | CLI 유틸리티 | 22 |
| `desktop-utility` | 데스크톱 유틸리티 | 46 |
| `plugin` | 플러그인 | 13 |
| `browser-extension` | 브라우저 확장 | 4 |
| | **전체** | **262** |

## 도구 추가하기

`src/content/tools/<slug>.md` 파일을 만들고 아래 frontmatter를 채워 PR을 보내 주세요.

```yaml
---
title: Tool Name
description: 한 줄 설명
category: mcp-server
tags: [keyword1, keyword2]
githubUrl: https://github.com/owner/repo   # 선택
websiteUrl: https://example.com            # 선택
chromeWebStoreUrl: https://...             # 선택 (브라우저 확장)
author: github-username
installCommand: npx some-tool              # 선택
compatibleAgents: [Claude, Codex, Gemini]
featured: false                            # 선택
icon: Terminal                             # 선택, Lucide 아이콘 이름
---

도구에 대한 자세한 설명 (마크다운)
```

- `category`는 위 표의 값 중 하나여야 합니다.
- `githubStars`는 자동으로 갱신되므로 직접 적지 않아도 됩니다.
- PR을 보내기 전에 `npm run validate:content`로 스키마를 검사하면 CI에서 실패하는 일을 줄일 수
  있습니다.

## 로컬 개발

Node.js 22.12 이상이 필요합니다.

```bash
npm install
npm run dev              # http://localhost:4321
npm run build            # dist/ 에 정적 사이트 생성
npm run preview          # 빌드 결과 미리보기
npm run update:stars     # GitHub 스타 수 갱신 (로컬에서는 GITHUB_TOKEN 권장)
npm run validate:content # 콘텐츠 스키마 검사
```

스타 갱신은 GitHub Actions(`update-stars.yml`)가 매일 18:00 UTC(한국시간 03:00)에 자동으로
실행하며, 별도 시크릿 없이 기본 `GITHUB_TOKEN`으로 동작합니다.

## 저장소 구조

```
src/content/tools/*.md    # 도구 항목 (한 파일 = 한 도구)
src/content/blog/*.md     # 블로그 글
src/content.config.ts     # 콘텐츠 스키마 (카테고리 enum, 필드 정의)
src/pages/index.astro     # 홈: 검색·카테고리 필터·목록
src/pages/tools/          # 목록/상세 페이지
src/pages/tags/           # 태그별 목록
src/pages/submit.astro    # 도구 등록 안내
src/lib/                  # registry·tags·blog·github 유틸
scripts/                  # validate-content.mjs, update-stars.mjs
.github/workflows/        # update-stars.yml (매일 스타 갱신)
```

## 기술 스택

Astro 6 · TypeScript · 커스텀 CSS(글래스모피즘 다크 테마) · Lucide 아이콘 · Cloudflare Pages

## 라이선스

MIT
