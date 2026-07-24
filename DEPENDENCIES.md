# 모듈 종속성 (Dependencies) 설명

> `package.json`은 JSON 형식이라 파일 내부에 주석을 넣을 수 없습니다.  
> 따라서 **이 문서**에서 각 npm 패키지의 목적과 역할을 한글로 설명합니다.

---

## 프로덕션 의존성 (dependencies)

앱 **실행 시** 반드시 필요한 패키지입니다. `npm run build` 결과물에 포함됩니다.

| 패키지 | 버전 | 목적 |
|--------|------|------|
| **react** | ^18.3.1 | UI를 컴포넌트 단위로 구성하는 핵심 라이브러리. JSX 문법으로 화면을 선언적으로 작성합니다. |
| **react-dom** | ^18.3.1 | React 컴포넌트를 실제 브라우저 DOM에 렌더링합니다. `createRoot` API를 제공합니다. |
| **react-router-dom** | ^6.28.0 | SPA(단일 페이지 앱)에서 URL 경로별로 다른 페이지 컴포넌트를 보여줍니다. `/`, `/prompt-guide`, `/workflow`, `/practice` 라우팅에 사용됩니다. |

### import 시 참고 (소스 코드 주석과 동일)

```typescript
// React: 컴포넌트, useState, useEffect 등 훅
import { useState, useEffect } from 'react'

// ReactDOM: 브라우저 DOM에 React 앱 마운트
import { createRoot } from 'react-dom/client'

// React Router: 페이지 이동 Link, NavLink, Routes, Route, Outlet, BrowserRouter
import { BrowserRouter, Routes, Route, Link, NavLink, Outlet } from 'react-router-dom'
```

---

## 개발 의존성 (devDependencies)

**개발 및 빌드 시에만** 사용됩니다. 프로덕션 번들에는 포함되지 않습니다.

| 패키지 | 버전 | 목적 |
|--------|------|------|
| **typescript** | ^5.6.3 | JavaScript에 타입(형)을 추가하여 컴파일 타임에 오류를 잡습니다. `.ts`, `.tsx` 파일 처리. |
| **vite** | ^5.4.10 | 빠른 개발 서버(HMR)와 프로덕션 번들링을 제공하는 빌드 도구. Create React App 대신 사용. |
| **@vitejs/plugin-react** | ^4.3.3 | Vite에서 React JSX/TSX 파일을 변환하기 위한 공식 플러그인. Fast Refresh 지원. |
| **@types/react** | ^18.3.12 | React API에 대한 TypeScript 타입 정의 파일. `import React from 'react'` 시 자동완성·타입 검사. |
| **@types/react-dom** | ^18.3.1 | react-dom API(createRoot 등)의 TypeScript 타입 정의. |

### 설정 파일에서의 사용

```typescript
// vite.config.ts
import react from '@vitejs/plugin-react'  // React 플러그인
import { defineConfig } from 'vite'       // Vite 설정 헬퍼
```

---

## npm scripts 설명

| 스크립트 | 명령 | 설명 |
|----------|------|------|
| `dev` | `vite` | 개발 서버 실행 (http://localhost:5173) |
| `build` | `tsc --noEmit && vite build` | TypeScript 검사 후 `dist/` 폴더에 프로덕션 빌드 |
| `preview` | `vite preview` | 빌드 결과물 로컬 미리보기 |
| `lint` | `eslint ...` | 코드 스타일 검사 (eslint 설정 추가 시 사용) |

---

## 의존성 트리 요약

```
vibe-coding-hub
├── react ──────────────┐
├── react-dom ──────────┤── UI 렌더링
├── react-router-dom ───┘── 페이지 라우팅
│
├── vite ───────────────┐
├── @vitejs/plugin-react┤── 빌드 & 개발 서버
├── typescript ─────────┤── 타입 검사
├── @types/react ───────┤
└── @types/react-dom ───┘── 타입 정의
```

---

## package.json 원본

실제 버전 정보는 프로젝트 루트의 [`package.json`](./package.json)을 참고하세요.

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.28.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.3",
    "typescript": "^5.6.3",
    "vite": "^5.4.10"
  }
}
```

---

## 업데이트 시 주의

```bash
# 패키지 업데이트 후 반드시 빌드 테스트
npm update
npm run build
npm run preview
```

Major 버전 업그레이드 시 React Router, Vite breaking change 문서를 확인하세요.
