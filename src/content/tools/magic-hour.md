---
title: "Magic Hour"
description: "AI 에이전트에서 영상, 이미지, 음성, 음악을 만들고 편집하는 원격 MCP 서버입니다. 이미지로 영상 만들기, 얼굴 교체, 립싱크, 영상 번역 등을 지원합니다."
category: "mcp-server"
tags: ["mcp", "video-generation", "image-generation", "face-swap", "lip-sync"]
githubUrl: "https://github.com/magichourhq/magic-hour-mcp"
websiteUrl: "https://magichour.ai/mcp"
author: "magichourhq"
installCommand: "claude mcp add --transport http magic-hour https://mcp.magichour.ai/"
compatibleAgents: ["Claude Code", "Claude", "ChatGPT", "Codex", "Cursor", "Hermes Agent"]
featured: false
icon: "Clapperboard"
---

# Magic Hour

Magic Hour는 AI 에이전트가 대화 안에서 영상, 이미지, 음성, 음악을 만들고 편집할 수 있게 해주는 원격 MCP 서버(`https://mcp.magichour.ai/`)입니다. Streamable HTTP로 연결하므로 로컬에 서버를 설치할 필요가 없습니다.

## 언제 쓰나

- 제품 사진 한 장으로 짧은 영상을 만들고 싶을 때
- 영상의 얼굴 교체, 립싱크, 자막, 번역을 에이전트에게 맡기고 싶을 때
- 이미지 생성과 편집, 배경 제거, 업스케일을 한 연결에서 처리하고 싶을 때

## 연결하기

위 설치 명령을 실행한 뒤 `claude mcp login magic-hour`로 Magic Hour에 로그인합니다. ChatGPT, Codex, Cursor 등은 [연결 가이드](https://docs.magichour.ai/integration/model-context-protocol)를 참고하세요.

도구 목록을 짧게 쓰려면 주소를 `https://mcp.magichour.ai/?profile=core`로 바꾸면 주요 도구 18개만 표시됩니다.

## 알아둘 점

- Magic Hour 계정이 필요합니다. 계정 확인과 크레딧 견적은 무료이고, 생성 작업은 크레딧을 사용합니다.
- 이미 시작한 작업은 프로젝트 ID로 다시 열 수 있습니다. 생성 도구를 다시 호출하면 크레딧이 한 번 더 차감될 수 있습니다.
- 사용 허락을 받은 얼굴, 음성, 녹음만 사용하세요.
