/**
 * components/common/AdvantageCard.tsx
 * ---------------------------------------------------------------------------
 * 목적: 바이브 코딩의 핵심 장점 하나를 카드 형태로 표시합니다.
 * 기능: 이모지 아이콘, 제목, 설명을 렌더링
 * ---------------------------------------------------------------------------
 */

// VibeCodingAdvantage 타입 (장점 데이터 구조)
import type { VibeCodingAdvantage } from '../../types'

/**
 * AdvantageCard 컴포넌트 props 타입
 */
interface AdvantageCardProps {
  /** 표시할 장점 데이터 객체 */
  advantage: VibeCodingAdvantage
}

/**
 * AdvantageCard 컴포넌트
 * @param advantage - 표시할 바이브 코딩 장점 데이터 (제목, 설명, 이모지 포함)
 */
export function AdvantageCard({ advantage }: AdvantageCardProps) {
  return (
    <article className="card advantage-card">
      {/* 장점을 나타내는 이모지 아이콘 */}
      <span className="advantage-card__emoji" aria-hidden="true">
        {advantage.iconEmoji}
      </span>
      <h3 className="card-title">{advantage.title}</h3>
      <p className="card-description">{advantage.description}</p>
    </article>
  )
}
