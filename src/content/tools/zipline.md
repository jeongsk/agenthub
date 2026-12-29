---
title: "Zipline"
description: "Zipline 러너에서 실행한 GitHub Actions 작업의 실행 목록과 로그를 확인하고, 작업을 다시 실행하거나 취소하는 원격 MCP 서버입니다."
category: "mcp-server"
tags: ["mcp", "github-actions", "ci-cd", "devops"]
websiteUrl: "https://zipline.fast/docs/mcp"
author: "zipline-ci"
installCommand: "claude mcp add --transport http zipline https://zipline.fast/mcp"
compatibleAgents: ["Claude Code", "Claude", "Codex", "Cursor"]
featured: false
icon: "Terminal"
---

# Zipline

Zipline은 GitHub Actions 작업을 호스팅 Linux 러너에서 실행하는 서비스입니다. 원격 MCP 서버(`https://zipline.fast/mcp`)를 연결하면 AI 에이전트가 Zipline에서 실행한 작업의 기록과 로그를 확인할 수 있습니다. Streamable HTTP로 연결하므로 로컬에 서버를 설치할 필요가 없습니다.

## 언제 쓰나

- CI가 실패했을 때 에이전트가 작업 로그를 읽고 원인을 찾게 하고 싶을 때
- 코드를 수정한 뒤 작업을 다시 실행하거나, 필요 없는 실행을 취소하고 싶을 때
- 실행에 든 비용을 확인하고 싶을 때

## 연결하기

위 설치 명령을 실행한 뒤 Claude Code에서 `/mcp`를 열고 GitHub 계정으로 로그인합니다. 복사할 API 키는 없습니다. Codex에서는 `codex mcp add zipline --url https://zipline.fast/mcp`를 실행합니다. 다른 에이전트는 [연결 가이드](https://zipline.fast/docs/mcp)를 참고하세요.

## 알아둘 점

- Zipline 계정이 필요하며, `runs-on: zipline`으로 Zipline 러너에서 실행한 작업을 대상으로 합니다.
- Zipline은 소스가 공개되지 않은 유료 서비스입니다. 매달 12,000 vCPU-분은 무료이고, 이후에는 vCPU-분당 $0.001입니다.
- 처음에는 로그 읽기, 다시 실행, 취소, 캐시와 디스크 삭제만 허용됩니다. 비용 조회 등 나머지 권한은 앱에서 직접 켜야 합니다.
- 연결은 30일 동안 유지되며, 그 후에는 다시 승인해야 합니다.
