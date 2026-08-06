/**
 * components/common/NavigationCard.tsx
 * ---------------------------------------------------------------------------
 * 목적: 홈 페이지에서 다른 페이지로 이동할 수 있는 카드 UI를 제공합니다.
 * 기능: 클릭 시 React Router를 통해 해당 페이지로 이동
 * ---------------------------------------------------------------------------
 */

// React Router: 페이지 이동을 위한 Link 컴포넌트
import { Link } from 'react-router-dom'

/**
 * NavigationCard 컴포넌트 props 타입
 */
interface NavigationCardProps {
  /** 이동할 페이지 경로 */
  targetPath: string
  /** 카드에 표시할 제목 */
  cardTitle: string
  /** 카드에 표시할 설명 */
  cardDescription: string
}

/**
 * NavigationCard 컴포넌트
 * @param targetPath - 클릭 시 이동할 React Router 경로 (예: '/practice')
 * @param cardTitle - 카드에 표시할 메뉴 이름
 * @param cardDescription - 카드에 표시할 짧은 설명 문구
 */
export function NavigationCard({ targetPath, cardTitle, cardDescription }: NavigationCardProps) {
  return (
    <Link to={targetPath} className="navigation-card card">
      <h3 className="card-title">{cardTitle}</h3>
      <p className="card-description">{cardDescription}</p>
      <span className="navigation-card__arrow" aria-hidden="true">
        →
      </span>
    </Link>
  )
}
