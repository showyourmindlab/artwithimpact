# Art With Impact Website PRD

## 1. 프로젝트 개요 (Overview)

- **서비스 형태**: Single Page Application (SPA), 하나의 흐름 안에서 브랜드 스토리와 성과를 연결
- **서비스 목적**: 프로그램 소개, 신뢰 형성, 성과 아카이브 탐색 경험 제공
- **핵심 메시지**: 예술과 기술의 결합으로 사회 변화를 만든다
- **기술 스택**: Next.js, Framer Motion, Lucide-React, React-Scroll

## 2. 브랜드/디자인 방향 (Design Concept)

- **무드 앤 톤**: 절제된 미니멀 + 프리미엄 에디토리얼 감성
- **스토리 구조**: Hero에서 시작해 About, Committee, Programs, Archive, Impacts로 자연스럽게 이어지는 내러티브
- **스크롤 경험**: Sticky 헤더 기반 섹션 점프 + 부드러운 스크롤
- **컬러 가이드**: 배경 `#ffffff`, 본문 텍스트 `#1a1a1a`, 강조색은 딥 바이올렛 계열 중심
- **시각 원칙**: 여백 중심의 정돈된 레이아웃, 라운드 코너, 섬세한 그림자/그라데이션 포인트

## 3. 싱글 페이지 섹션 구성 (Section Structure)

### [Section 1] Hero
- 메인 타이틀: **예술로 세상을 바꾸다 / ART WITH IMPACT**
- 서브 카피:  
  *Art With Impact은 창의적 시도를 통해 우리 사회에 의미 있는 변화를 만드는 프로젝트를 지원합니다.*
- 비주얼: `etc` 폴더 내 이미지를 모자이크 스타일로 배치해 오버뷰 인트로 구성

### [Section 2] About
- 본문:
  Art With Impact는 2022년 서강대학교 ART & TECHNOLOGY 학과에서 시작된 사회혁신 프로그램입니다.  
  인권, 사회적 불평등, 지속가능성, 청년의 행복, 사회 양극화, AI 전환 등 동시대의 핵심 이슈를 다룹니다.  
  우리는 제도적 접근과 더불어 예술, 기술, 문화가 사회를 움직이는 실질적 동력이 될 수 있다고 믿습니다.  
  2023년부터는 CARE 기금을 기반으로 전시 여성 인권 이슈를 다루는 창작자를 지원하고 있으며,  
  2026년부터는 Kakao Impact 재단과 테크포임팩트 수업을 공동 운영합니다.

### [Section 3] Committee
- `jusub.jpg`: 김주섭, 서강대 ART & TECHNOLOGY 교수, Founder & Director
- `nico.jpg`: 김상용, 서강대 ART & TECHNOLOGY 교수
- `yongsoon.jpg`: 최용순, 서강대 ART & TECHNOLOGY 교수

### [Section 4] Programs
- `rewind.jpg` **크리에이티브 프로젝트**  
  매년 선발된 3개 팀이 6개월간 제작 지원을 받아 사회혁신 프로젝트를 수행하며, 우수팀에는 장학금 및 국제 성과 공유 기회 제공
- `class.png` **정규 수업**  
  2026-1 "Art, Technology, and Social Impact"  
  (서강대 ART & TECHNOLOGY x Kakao Impact 공동 운영)  
  링크: https://bottlenose-confidence-9c1.notion.site/26-1-Art-Technology-and-Social-Impact-2fdba058f8ce8091b352f3b9b20bb550
- `startup.png` **예술 창업**  
  매년 선발된 예비 창업팀 3개가 6개월간 교육 및 지원금을 받아 창업 실험 진행  
  (2023년부터 아트코리아랩 예술창업 사업 연계 운영)

### [Section 5] Project Video Archive
- 유튜브 플레이리스트를 임베드하여 방문자가 빠르게 탐색/재생 가능하도록 구성
- 크리에이티브 프로젝트 Creative Projects 링크: https://youtube.com/playlist?list=PLSEuiTyopfUF_niq75QQf-WH5cGAGEiCi&si=Q5yZgP5E600K-lY5
- 예술창업 Art X Tech Start-up 링크:  https://youtube.com/playlist?list=PLSEuiTyopfUFJ11qJ1v3HXafhV6AYFtMd&si=wM_l-U6XNYh3uLW_

### [Section 6] Impacts
- **2025**
  - 단편영상 `리와인드`, 서강청년영화제 상영작 선정
  - 체험형 전시 `고쳐쓰기`, 대구희움일본군위안부 역사관 전시 및 ISEA 2026 발표
  - 체험형 전시 `기록도록`, 서강대학교 이주연 갤러리 전시
- **2024**
  - UCLA, San Francisco State University 등 미국 4개 대학과 위안부 문제 관련 국제공동발표회 개최
- **2023**
  - UDN 다큐멘터리 `소망빛(Wishful Light)`, LA Women in Film Festival 공식 선정
  - 가상 AI 캐릭터 디토 프로젝트, ISEA 2025 발표
  - 수신양호팀 리더, MIT Media Lab 소셜 임팩트 분야 대학원 진학

### [Section 7] Sponsors
- `care-logo.png` CARE
- `kakaoimpact-logo.jpg` Kakao Impact
- `artskorea-logo.jpg` ARTS KOREA LAB

### [Section 8] Footer
- Contact: `atstaff@u.sogang.ac.kr`
- Copyright 2025. Sogang Art With Impact. All rights reserved.
- Logos: `sogang-logo.png`, `at-logo.png`

## 4. 기능 및 인터랙션 (Functional Requirements)

- **Sticky Header**: 스크롤 중에도 내비게이션 고정, 섹션 클릭 시 스무스 스크롤 이동
- **Section Reveal**: 섹션 단위 페이드+슬라이드 인, 카드 단위 스태거 등장
- **Micro Interactions**: 카드/이미지 hover scale, subtle glow, 버튼/아이콘 반응 애니메이션
- **Mobile-First**: 모바일 햄버거 메뉴와 세로형 카드 레이아웃 최적화
- **Back to Top**: 하단 고정 플로팅 버튼 제공

## 5. 이미지 및 에셋 가이드

- 모든 이미지는 Next.js `Image` 컴포넌트로 최적화
- 이미지 코너 라운딩 및 일관된 비율 유지
- 아이콘은 Lucide-React로 통일
- 파일 경로 기준: `public/images/*`, Hero 썸네일은 `public/images/etc/*`
