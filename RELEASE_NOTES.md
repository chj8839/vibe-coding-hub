# 릴리즈 노트 (Release Notes)

바이브 코딩 학습 허브(Vibe Coding Hub)의 버전별 변경 이력입니다.

---

## [1.0.0] - 2026-07-25

### 🎉 최초 릴리즈

교육 웹앱 첫 공개 버전입니다.

### ✨ 추가된 기능

- **홈 페이지**
  - 바이브 코딩(Cursor AI 협업) 소개
  - 4가지 핵심 장점 카드 UI
  - 학습 메뉴 네비게이션 카드

- **프롬프트 가이드 페이지**
  - 효과적인 프롬프트 작성 4원칙
  - 좋은 예 / 나쁜 예 비교 UI

- **AI 협업 워크플로 페이지**
  - Cursor 기반 5단계 개발 과정 타임라인
  - 각 단계별 Cursor 행동 예시

- **실습 예제 페이지**
  - 4가지 Cursor 실습 프롬프트 (초급 2 / 중급 2)
  - 프롬프트 클립보드 복사 버튼
  - 제목·학습 목표 기준 검색 필터

- **공통 기능**
  - 다크 / 라이트 테마 전환 (localStorage 저장)
  - 반응형 레이아웃
  - React Router 기반 4페이지 SPA

### 📄 문서

- `README.md` — 프로젝트 소개, 디렉터리 구조, 설치·배포
- `LICENSE` — MIT License
- `DEPENDENCIES.md` — npm 모듈 종속성 설명
- `TESTING_AND_DEBUGGING.md` — 테스트 및 디버깅 가이드
- `RELEASE_NOTES.md` — 이 파일

### 🛠 기술 스택

- React 18.3
- Vite 5.4
- TypeScript 5.6
- React Router DOM 6.28

### 📦 배포

- Vercel SPA 배포 설정 (`vercel.json`)
- GitHub Pages용 base 경로 환경 변수 지원 (`VITE_BASE_PATH`)

---

## 향후 계획 (로드맵)

| 버전 | 예정 기능 |
|------|-----------|
| 1.1.0 | 실습 예제 추가, 프롬프트 템플릿 편집기 |
| 1.2.0 | 학습 진행률 localStorage 저장 |
| 2.0.0 | 다국어(영어) 지원 |

---

## 버전 규칙

- **MAJOR** — 호환되지 않는 대규모 변경
- **MINOR** — 기능 추가 (하위 호환)
- **PATCH** — 버그 수정 및 문서 개선
