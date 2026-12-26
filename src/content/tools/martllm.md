---
title: "MartLLM"
description: "API 키 하나와 선불 잔액 하나로 AI 에이전트에서 영상, 이미지, 음악, 음성, 텍스트를 만드는 원격 MCP 서버입니다. 키 없이 모델 목록과 가격만 조회하는 주소도 따로 있습니다."
category: "mcp-server"
tags: ["mcp", "video-generation", "image-generation", "music-generation", "text-to-speech"]
githubUrl: "https://github.com/AL-Global-Org/martllm-claude-plugin"
websiteUrl: "https://martllm.com/docs/mcp?ref=agent:agenthub"
author: "al-global-tech"
installCommand: "claude mcp add --transport http martllm https://api.martllm.com/mcp/connect"
compatibleAgents: ["Claude Code", "Claude", "ChatGPT", "Codex", "Cursor"]
featured: false
icon: "Clapperboard"
---

# MartLLM

MartLLM은 AI 에이전트가 대화 안에서 영상, 이미지, 음악, 음성, 텍스트를 만들 수 있게 해주는 원격 MCP 서버(`https://api.martllm.com/mcp/connect`)입니다. Streamable HTTP로 연결하므로 로컬에 서버를 설치할 필요가 없고, 여러 회사의 모델을 MartLLM 계정 하나로 씁니다.

## 언제 쓰나

- 문장이나 사진 한 장으로 짧은 영상을 만들고 싶을 때
- 이미지 생성과 편집, 음악, 내레이션 음성을 한 연결에서 처리하고 싶을 때
- 요청을 보내기 전에 모델별 가격을 비교하고 견적을 받아 보고 싶을 때

## 연결하기

위 설치 명령을 실행한 뒤 Claude Code에서 `/mcp`로 MartLLM에 로그인합니다. Claude 앱, ChatGPT, Cursor에서는 같은 주소를 사용자 지정 커넥터로 추가하고 로그인하면 됩니다. API 키로 연결하는 방법과 Codex 설정은 [MCP 문서](https://martllm.com/docs/mcp?ref=agent:agenthub)를 참고하세요.

모델과 가격만 보려면 키 없이 `https://api.martllm.com/mcp/public`에 연결합니다. `list_models`, `get_model`, `quote` 세 도구만 있고 아무것도 만들거나 결제하지 않습니다.

```bash
claude mcp add --transport http martllm-prices https://api.martllm.com/mcp/public
```

## 알아둘 점

- MartLLM 계정이 필요합니다. 모델 조회와 견적은 무료이고, 생성 작업은 선불 잔액에서 차감됩니다.
- 영상과 음악은 시간이 걸리는 작업이라 `get_job` 또는 `wait_job`으로 결과를 받습니다.
- 사용 허락을 받은 얼굴, 음성, 녹음만 사용하세요.
