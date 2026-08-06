/**
 * components/common/PromptTipCard.tsx
 * ---------------------------------------------------------------------------
 * 목적: 프롬프트 작성 팁 하나를 카드 형태로 표시합니다.
 * 기능: 좋은 예/나쁜 예 프롬프트를 나란히 비교하여 보여줌
 * ---------------------------------------------------------------------------
 */

// PromptWritingTip 타입 (프롬프트 팁 데이터 구조)
import type { PromptWritingTip } from '../../types'

/**
 * PromptTipCard 컴포넌트 props 타입
 */
interface PromptTipCardProps {
  /** 표시할 프롬프트 팁 데이터 */
  promptTip: PromptWritingTip
}

/**
 * PromptTipCard 컴포넌트
 * @param promptTip - 프롬프트 작성 팁 데이터 (제목, 설명, 좋은/나쁜 예 포함)
 */
export function PromptTipCard({ promptTip }: PromptTipCardProps) {
  return (
    <article className="card prompt-tip-card">
      <h3 className="card-title">{promptTip.title}</h3>
      <p className="card-description">{promptTip.description}</p>

      <div className="prompt-tip-card__examples">
        {/* 좋은 프롬프트 예시 */}
        <div className="prompt-tip-card__example-group">
          <p className="prompt-tip-card__label prompt-tip-card__label--good">✅ 좋은 예</p>
          <pre className="code-block code-block--good">{promptTip.goodExample}</pre>
        </div>

        {/* 나쁜 프롬프트 예시 */}
        <div className="prompt-tip-card__example-group">
          <p className="prompt-tip-card__label prompt-tip-card__label--bad">❌ 나쁜 예</p>
          <pre className="code-block code-block--bad">{promptTip.badExample}</pre>
        </div>
      </div>
    </article>
  )
}
