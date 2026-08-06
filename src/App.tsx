/**
 * App.tsx
 * ---------------------------------------------------------------------------
 * 목적: 앱의 최상위 컴포넌트로, 라우팅 설정과 전역 레이아웃을 정의합니다.
 * 기능:
 *   - React Router를 사용한 4개 페이지 라우팅
 *   - Layout 컴포넌트로 헤더/푸터 공통 적용
 * ---------------------------------------------------------------------------
 */

// React Router: 브라우저 URL 기반 라우팅
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// 공통 레이아웃 (헤더 + 본문 + 푸터)
import { Layout } from './components/layout/Layout'
// 각 페이지 컴포넌트
import { HomePage } from './pages/HomePage'
import { PromptGuidePage } from './pages/PromptGuidePage'
import { WorkflowPage } from './pages/WorkflowPage'
import { PracticePage } from './pages/PracticePage'

/**
 * App 컴포넌트 — 앱 전체 라우팅 트리의 루트
 * BrowserRouter 하위에 Layout + 4개 페이지 Route를 구성합니다.
 */
function App() {
  return (
    // BrowserRouter: HTML5 History API를 사용한 클라이언트 사이드 라우팅
    <BrowserRouter>
      <Routes>
        {/* Layout을 부모 라우트로 사용 → 모든 페이지에 헤더/푸터 적용 */}
        <Route path="/" element={<Layout />}>
          {/* index: '/' 경로 → HomePage */}
          <Route index element={<HomePage />} />
          {/* '/prompt-guide' → 프롬프트 가이드 페이지 */}
          <Route path="prompt-guide" element={<PromptGuidePage />} />
          {/* '/workflow' → AI 협업 워크플로 페이지 */}
          <Route path="workflow" element={<WorkflowPage />} />
          {/* '/practice' → 실습 예제 페이지 */}
          <Route path="practice" element={<PracticePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

// App 컴포넌트를 다른 파일(main.tsx)에서 import할 수 있도록 기본 내보내기
export default App
