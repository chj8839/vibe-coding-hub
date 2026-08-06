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
  // isDarkModeEnabled: 현재 다크 모드 활성화 여부 (true=다크, false=라이트)
  // setIsDarkModeEnabled: 다크 모드 상태를 변경하는 React 상태 갱신 함수
  const [isDarkModeEnabled, setIsDarkModeEnabled] = useState<boolean>(() => {
    // savedTheme: 브라우저 localStorage에 저장된 이전 테마 값 ('dark' | 'light' | null)
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    // 'dark'로 저장되어 있었으면 true, 그 외에는 false(라이트 모드)
    return savedTheme === 'dark'
  })

  /**
   * 테마 상태(isDarkModeEnabled)가 바뀔 때마다 DOM과 localStorage에 동기화
   * - HTML 루트에 data-theme 속성 적용 → CSS 변수가 테마별로 전환됨
   * - localStorage 저장 → 다음 방문 시에도 선택한 테마 유지
   */
  useEffect(() => {
    // themeValue: CSS data-theme 속성에 넣을 문자열 ('dark' 또는 'light')
    const themeValue = isDarkModeEnabled ? 'dark' : 'light'
    // HTML 루트 요소에 data-theme 속성 설정 → CSS 변수 전환
    document.documentElement.setAttribute('data-theme', themeValue)
    // 다음 방문 시에도 테마 유지
    localStorage.setItem(THEME_STORAGE_KEY, themeValue)
  }, [isDarkModeEnabled])

  /**
   * 다크/라이트 모드를 토글(전환)하는 클릭 핸들러
   * 이전 값(previousValue)의 반대 boolean으로 상태를 갱신합니다.
   */
  function toggleDarkMode(): void {
    setIsDarkModeEnabled((previousValue) => !previousValue)
  }

  /**
   * NavLink의 현재 페이지 활성 여부에 따라 CSS 클래스 문자열을 반환
   * @param isActive - React Router가 판단한 "현재 URL과 일치" 여부
   * @returns 활성/비활성 네비게이션 링크 클래스명
   */
  function getNavigationLinkClassName(isActive: boolean): string {
    return isActive ? 'header__nav-link header__nav-link--active' : 'header__nav-link'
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
            // menuItem: 네비게이션 한 항목 (path, label, shortDescription)
            <NavLink
              key={menuItem.path}
              to={menuItem.path}
              className={({ isActive }) => getNavigationLinkClassName(isActive)}
              // end: '/' 홈 경로는 정확히 일치할 때만 활성화 (하위 경로 제외)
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
