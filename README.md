# 바이브 코딩 학습 허브 (Vibe Coding Hub)

> **Cursor 기반 AI 협업 개발**을 배우는 교육용 웹앱 

---

## 프로젝트 소개

**바이브 코딩 학습 허브**는 Cursor IDE와 AI를 활용한 **바이브 코딩(Vibe Coding)** 방식을 학습할 수 있는 교육용 React 웹애플리케이션입니다.

| 항목 | 내용 |
|------|------|
| **목적** | 바이브 코딩의 장점 이해, 프롬프트 작성법 학습, AI 협업 워크플로 체험 |
| **대상** | Cursor를 처음 접하는 학습자 |
| **기술 스택** | React 18 + Vite 5 + TypeScript |
| **라이선스** | [MIT License](./LICENSE) |

### 바이브 코딩이란?

**바이브 코딩**은 Cursor IDE 기반 AI 협업 개발 방식입니다. 개발자가 **자연어(한국어)** 로 만들고 싶은 기능을 설명하면, AI가 코드 초안을 작성하고, 사람은 **검토·수정·학습**하는 협업 루프로 프로젝트를 완성합니다.

### 핵심 기능 (4가지)

1. **홈** — 바이브 코딩 소개 및 4가지 핵심 장점
2. **프롬프트 가이드** — 효과적인 AI 프롬프트 작성법 (좋은 예 / 나쁜 예 비교)
3. **AI 협업 워크플로** — Cursor 기반 5단계 개발 과정
4. **실습 예제** — Cursor에 바로 입력할 프롬프트 + 복사 기능 + 검색 필터

---

## 디렉터리 구조

```
vibe-coding-hub/
├── public/                    # 정적 파일 (favicon 등)
│   └── favicon.svg
├── src/
│   ├── components/            # 재사용 UI 컴포넌트
│   │   ├── common/            # 공통 컴포넌트 (카드, 섹션 제목 등)
│   │   ├── layout/            # 레이아웃 (Header, Footer, Layout)
│   │   └── practice/          # 실습 페이지 전용 컴포넌트
│   ├── data/                  # 정적 데이터 (팁, 워크플로, 예제 등)
│   ├── pages/                 # 페이지 컴포넌트 (4개 라우트)
│   ├── styles/                # 전역 및 페이지 CSS
│   ├── types/                 # TypeScript 타입 정의
│   ├── App.tsx                # 라우팅 설정
│   └── main.tsx               # 앱 진입점
├── DEPENDENCIES.md            # 모듈 종속성 설명 (한글 주석)
├── LICENSE                    # MIT 라이선스
├── README.md                  # 이 파일
├── RELEASE_NOTES.md           # 릴리즈 노트
├── TESTING_AND_DEBUGGING.md   # 테스트 및 디버깅 가이드
├── index.html                 # HTML 진입점
├── package.json               # npm 패키지 설정
├── tsconfig.json              # TypeScript 설정
├── vite.config.ts             # Vite 빌드 설정
└── vercel.json                # Vercel SPA 배포 설정
```

---

## 라이선스

이 프로젝트는 **[MIT License](./LICENSE)** 로 배포됩니다.

- 자유롭게 사용, 수정, 배포 가능
- 저작권 표시 및 라이선스 문구 유지 필요
- 소프트웨어는 "있는 그대로" 제공되며 보증 없음

---

## 설치 및 로컬 실행

### 사전 요구 사항

- **Node.js** 18 이상
- **npm** 9 이상 (Node.js 설치 시 포함)

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 이 자동으로 열립니다.

### 3. 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 `dist/` 폴더에 생성됩니다.

### 4. 빌드 결과 미리보기

```bash
npm run preview
```

---

## 배포

### Vercel (권장)

1. [Vercel](https://vercel.com)에 GitHub 저장소 연결
2. Framework Preset: **Vite** 선택
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Deploy 클릭

`vercel.json`에 SPA 라우팅 설정이 포함되어 있어 `/prompt-guide` 등 하위 경로도 정상 동작합니다.

### GitHub Pages

GitHub Pages는 서브 경로(`/저장소이름/`) 배포 시 base 경로 설정이 필요합니다.

```bash
# 예: 저장소 이름이 vibe-coding-hub 인 경우
set VITE_BASE_PATH=/vibe-coding-hub/
npm run build
```

빌드 후 `dist/` 폴더 내용을 `gh-pages` 브랜치 또는 GitHub Actions로 배포합니다.

> **참고:** React Router(BrowserRouter) 사용 시 GitHub Pages에서 직접 URL 접근 시 404가 발생할 수 있습니다. Vercel 배포를 권장하거나, `HashRouter`로 전환하는 방법도 있습니다. 자세한 내용은 [TESTING_AND_DEBUGGING.md](./TESTING_AND_DEBUGGING.md)를 참고하세요.

---

## 포트폴리오 제출 (ZIP + README)

1. 프로젝트 루트 폴더를 ZIP으로 압축 (`node_modules`, `dist` 제외 권장)
2. README.md(이 파일)가 ZIP 최상위에 포함되는지 확인
3. 압축 파일명 예: `vibe-coding-hub-portfolio.zip`

제출 전 체크리스트:

- [ ] `npm install && npm run build` 성공
- [ ] 4개 페이지 모두 정상 표시
- [ ] README, LICENSE, RELEASE_NOTES, TESTING_AND_DEBUGGING, DEPENDENCIES 문서 포함

---

## 관련 문서

| 문서 | 설명 |
|------|------|
| [DEPENDENCIES.md](./DEPENDENCIES.md) | npm 패키지 종속성 및 용도 |
| [RELEASE_NOTES.md](./RELEASE_NOTES.md) | 버전별 변경 이력 |
| [TESTING_AND_DEBUGGING.md](./TESTING_AND_DEBUGGING.md) | 테스트 및 디버깅 방법 |

---

## 작성자

개인 프로젝트 · Cursor AI 협업(바이브 코딩)으로 제작
