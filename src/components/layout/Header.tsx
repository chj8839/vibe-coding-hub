/**
 * components/layout/Header.tsx
 * ---------------------------------------------------------------------------
 * 목적: 앱 상단 헤더(네비게이션 바)를 렌더링합니다.
 * 기능:
 *   - 로고 및 앱 제목 표시
 *   - 4개 주요 페이지로 이동하는 네비게이션 링크
 *   - 다크/라이트 테마 전환 버튼
 * ---------------------------------------------------------------------------
 */

// React: 컴포넌트 정의 및 useState, useEffect 훅
import { useEffect, useState } from 'react'
// React Router: 페이지 간 이동을 위한 Link, 현재 경로 확인용 NavLink
import { Link, NavLink } from 'react-router-dom'
// 네비게이션 메뉴 항목 데이터
import { navigationMenuItemList } from '../../data/navigationItems'
// Header 전용 스타일
import './Header.css'

/** localStorage에 저장할 테마 설정 키 이름 */
const THEME_STORAGE_KEY = 'vibe-coding-hub-theme'

/**
 * Header 컴포넌트
 * 모든 페이지 상단에 고정되어 표시됩니다.
 */
export function Header() {
  // 현재 다크 모드 여부를 관리하는 상태 (true = 다크, false = 라이트)
  const [isDarkModeEnabled, setIsDarkModeEnabled] = useState<boolean>(() => {
    // 페이지 최초 로드 시 localStorage에서 이전 테마 설정을 읽어옴
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    return savedTheme === 'dark'
  })

  /**
   * 테마가 변경될 때마다 document와 localStorage에 반영
   */
  useEffect(() => {
    const themeValue = isDarkModeEnabled ? 'dark' : 'light'
    // HTML 루트 요소에 data-theme 속성 설정 → CSS 변수 전환
    document.documentElement.setAttribute('data-theme', themeValue)
    // 다음 방문 시에도 테마 유지
    localStorage.setItem(THEME_STORAGE_KEY, themeValue)
  }, [isDarkModeEnabled])

  /**
   * 다크/라이트 모드를 토글(전환)하는 함수
   */
  function toggleDarkMode(): void {
    setIsDarkModeEnabled((previousValue) => !previousValue)
  }

  return (
    <header className="header">
      <div className="header__inner page-container">
        {/* 앱 로고 및 홈 링크 */}
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">V</span>
          <span className="header__logo-text">바이브 코딩 학습 허브</span>
        </Link>

        {/* 주요 페이지 네비게이션 */}
        <nav className="header__nav" aria-label="주요 메뉴">
          {navigationMenuItemList.map((menuItem) => (
            <NavLink
              key={menuItem.path}
              to={menuItem.path}
              className={({ isActive }) =>
                isActive ? 'header__nav-link header__nav-link--active' : 'header__nav-link'
              }
              end={menuItem.path === '/'}
            >
              {menuItem.label}
            </NavLink>
          ))}
        </nav>

        {/* 테마 전환 버튼 */}
        <button
          type="button"
          className="btn btn--secondary header__theme-toggle"
          onClick={toggleDarkMode}
          aria-label={isDarkModeEnabled ? '라이트 모드로 전환' : '다크 모드로 전환'}
        >
          {isDarkModeEnabled ? '☀️ 라이트' : '🌙 다크'}
        </button>
      </div>
    </header>
  )
}
