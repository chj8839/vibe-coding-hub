/**
 * main.tsx
 * ---------------------------------------------------------------------------
 * 목적: React 앱의 진입점(Entry Point) 파일입니다.
 * 기능:
 *   - HTML의 #root 요소에 React 앱을 마운트(렌더링)
 *   - 전역 CSS 스타일 적용
 *   - StrictMode로 개발 중 잠재적 문제 조기 발견
 * ---------------------------------------------------------------------------
 */

// React: StrictMode (개발 모드에서 이중 렌더링 등으로 버그 조기 발견)
import { StrictMode } from 'react'
// ReactDOM: React 컴포넌트를 DOM에 렌더링
import { createRoot } from 'react-dom/client'
// 앱 최상위 컴포넌트
import App from './App'
// 전역 CSS (테마 변수, 리셋, 공통 클래스)
import './styles/global.css'
// 페이지별 추가 스타일 (컴포넌트 보조)
import './styles/pages.css'

// HTML index.html의 <div id="root"> 요소 — React 앱이 마운트될 DOM 컨테이너
const rootElement = document.getElementById('root')

// root 요소가 없으면 치명적 오류 (index.html 설정 문제)
if (!rootElement) {
  throw new Error('root 요소를 찾을 수 없습니다. index.html에 <div id="root">가 있는지 확인하세요.')
}

// React 18 createRoot API로 앱 마운트
createRoot(rootElement).render(
  // StrictMode: 개발 환경에서 컴포넌트를 두 번 렌더링하여 부작용 감지
  <StrictMode>
    <App />
  </StrictMode>
)
