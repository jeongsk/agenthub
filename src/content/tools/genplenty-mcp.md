---
title: "GenPlenty MCP"
description: "제품 사진 한 장으로 짧은 영상을 만들고, 생성 전에 필요한 크레딧을 확인할 수 있는 원격 MCP 서버입니다."
category: "mcp-server"
tags: ["mcp", "image-generation", "image-to-video", "video-generation"]
githubUrl: "https://github.com/CreativeValue/genplenty-mcp"
websiteUrl: "https://genplenty.com/"
author: "CreativeValue"
installCommand: "claude mcp add --transport http --client-id genplenty-claude genplenty https://genplenty.com/api/mcp"
compatibleAgents: ["Claude Code", "Codex", "Cursor"]
featured: false
icon: "Clapperboard"
---

# GenPlenty MCP

Claude Code, Codex, Cursor에서 이미지와 영상을 생성하고 원본 파일을 프로젝트에 저장할 수 있습니다. GenPlenty가 서버를 운영하므로 로컬에 서버를 설치할 필요가 없습니다.

## 연결하기

Claude Code에서는 프로젝트 폴더에서 아래 명령을 실행하고 브라우저에서 GenPlenty 계정으로 로그인하세요.

```sh
claude mcp add --transport http --client-id genplenty-claude genplenty https://genplenty.com/api/mcp
```

로그인 창이 자동으로 열리지 않으면 `claude mcp login genplenty`를 실행하세요. Codex와 Cursor의 설정 방법은 [공식 연결 가이드](https://github.com/CreativeValue/genplenty-mcp)에 있습니다.

## 사용 예시

> 이 상품 사진을 첫 프레임으로 사용해 컵 손잡이 쪽으로 카메라가 천천히 다가가는 영상을 만들고 싶어. 가능한 가장 짧은 길이로 예상 크레딧만 알려 주고 내가 승인할 때까지 기다려 줘.

## 비용과 권한

`find_models`로 모델을 찾고 `prepare_generation`으로 예상 비용을 조회하는 작업은 무료입니다. 실제 생성에는 구독 크레딧이 사용됩니다. 자동 생성을 허용하면 설정한 한도 안에서 추가 확인 없이 크레딧이 소모될 수 있습니다.
