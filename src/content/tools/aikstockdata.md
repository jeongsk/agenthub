---
title: "AI K-Stock Data (aikstockdata)"
description: "KOSPI·KOSDAQ·KONEX 상장 2,780종목의 전일 확정 종가와 DART 공시를 접수 시각(HH:MM)까지 정리해 주는 무료 원격 MCP 서버입니다. API 키·비밀 키·회원가입 없이 12개 읽기 전용 도구로 시세·공시·실적·랭킹을 조회합니다."
category: "mcp-server"
tags: ["mcp", "korean-stocks", "finance", "dart", "stock-data", "api", "zero-auth"]
githubUrl: "https://github.com/na77tech-creator/aikstockdata"
websiteUrl: "https://aikstockdata.com/en/"
author: "na77tech-creator"
installCommand: "claude mcp add --transport http aikstockdata https://mcp.aikstockdata.com/mcp"
compatibleAgents: ["Claude Code", "Claude", "Codex", "Cursor", "ChatGPT"]
featured: false
icon: "CandlestickChart"
---

# AI K-Stock Data (aikstockdata)

한국주식데이터(aikstockdata)는 KOSPI·KOSDAQ·KONEX 상장 2,780종목(정상 수집 2,774종목)의 전일 확정 종가와 DART 공시를 정리해 JSON·CSV, OpenAPI, 원격 MCP로 제공하는 무료 데이터 서비스입니다. 운영 주체는 주식회사 에스비(SB Co., Ltd.)입니다. 공시는 접수 시각(HH:MM)과 장 구분까지 붙여 정리합니다. API 키, 비밀 키, 회원가입이 필요 없습니다.

## 언제 쓰나

- AI 에이전트가 한국 주식 시세와 공시를 API 키 없이 조회해야 할 때
- 특정 종목의 전일 확정 종가, 최근 공시, 잠정 실적을 대화 안에서 확인하고 싶을 때
- 공시 유형별 이후 주가 흐름(시장 조정 중앙값·95% 구간)을 과거 기록으로 참고하고 싶을 때
- 성장 랭킹이나 실적 캘린더를 에이전트가 직접 읽게 하고 싶을 때

## MCP 도구 (12개, 모두 읽기 전용)

- `get_today` — 오늘의 시장 요약(지수·등락 폭·주요 공시·성장 랭킹)
- `search_stock` — 종목명 부분 일치 검색
- `get_stock` — 종목 상세(시세, 정기보고서 누적 실적, PER(TTM)·PBR, 랭킹 신호, 잠정 실적)
- `get_rankings` — 성장 상위 종목과 조용한 실적주
- `get_market_summary` — 지수·등락 폭 전용
- `list_stocks` — 조건(흑자전환, 52주 신고저, 시총÷영업이익 배수 상한, 최근 7일 공시 유형)으로 종목 목록 조회
- `get_earnings` — 정기보고서보다 먼저 나오는 잠정 실적 포함
- `get_history` — 종목별 일별 시세와 고점 대비 낙폭·거래량 배수
- `get_disclosure_impact` — 공시 유형별 이후 주가(시장 조정 중앙값·95% 구간, 예측 아님)
- `get_disclosures` — 공시 목록(접수 시각 HH:MM·장 구분, 종목별 필터)
- `get_earnings_calendar` — 실적 캘린더(제출 여부, 마감 D-day)
- `get_data_urls` — 공개 데이터 URL 카탈로그

## 연결하기

- 원격 MCP(Streamable HTTP, 인증 없음): `https://mcp.aikstockdata.com/mcp`
- 공식 MCP 레지스트리 이름: `com.aikstockdata/mcp`
- 문서: https://aikstockdata.com/en/mcp · API 문서: https://aikstockdata.com/en/api
- OpenAPI 3.1: https://aikstockdata.com/openapi.json

## 데이터와 이용 조건

- 시세는 실시간이 아니라 전일 확정 종가이며, 금융위원회 공공데이터를 공공누리 제1유형(출처 표기)으로 제공합니다.
- 공시는 DART 공개 공시를 접수 시각(HH:MM)까지 정리합니다.
- 데이터 라이선스는 `aiksd-public-1.2`로, 출처를 표기하면 비영리 목적으로 인용·이용할 수 있고 상업적 재배포는 허용하지 않습니다.
- 무료(0원)이며 추천이 아닌 사실과 신호만 제공합니다.
