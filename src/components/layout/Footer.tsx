/**
 * components/layout/Footer.tsx
 * ---------------------------------------------------------------------------
 * 목적: 앱 하단 푸터를 렌더링합니다.
 * 기능: 프로젝트 정보, 라이선스 안내, 포트폴리오 제출용 메타 정보 표시
 * ---------------------------------------------------------------------------
 */

// Footer 전용 스타일
import './Footer.css'

/**
 * Footer 컴포넌트
 * 모든 페이지 하단에 표시됩니다.
 */
export function Footer() {
  // currentYear: 푸터 저작권 표시에 사용할 현재 연도 (예: 2026)
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner page-container">
        <p className="footer__title">바이브 코딩 학습 허브</p>
        <p className="footer__description">
          Cursor 기반 AI 협업 개발(Vibe Coding)을 배우는 교육용 웹앱
        </p>
        <p className="footer__license">
          © {currentYear} Vibe Coding Hub · MIT License · React + Vite + TypeScript
        </p>
      </div>
    </footer>
  )
}
