/**
 * components/layout/Layout.tsx
 * ---------------------------------------------------------------------------
 * 목적: 앱 전체 레이아웃(헤더 + 본문 + 푸터)을 감싸는 래퍼 컴포넌트입니다.
 * 기능: React Router의 Outlet을 통해 각 페이지 내용을 본문 영역에 렌더링합니다.
 * ---------------------------------------------------------------------------
 */

// React Router: 중첩 라우트의 자식 페이지를 렌더링하는 Outlet
import { Outlet } from 'react-router-dom'
// 상단 헤더 컴포넌트
import { Header } from './Header'
// 하단 푸터 컴포넌트
import { Footer } from './Footer'
// 레이아웃 전용 스타일
import './Layout.css'

/**
 * Layout 컴포넌트
 * App.tsx의 Router 설정에서 부모 라우트로 사용됩니다.
 */
export function Layout() {
  return (
    <div className="layout">
      {/* 상단 고정 네비게이션 */}
      <Header />

      {/* 각 페이지 컴포넌트가 렌더링되는 영역 */}
      <main className="layout__main">
        <Outlet />
      </main>

      {/* 하단 푸터 */}
      <Footer />
    </div>
  )
}
