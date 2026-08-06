/**
 * pages/PromptGuidePage.tsx
 * ---------------------------------------------------------------------------
 * 목적: 효과적인 AI 프롬프트 작성법을 안내하는 페이지입니다.
 * 기능: 4가지 프롬프트 작성 팁을 좋은 예/나쁜 예와 함께 표시
 * ---------------------------------------------------------------------------
 */

// 프롬프트 작성 팁 데이터
import { promptWritingTipList } from '../data/promptTips'
// 프롬프트 팁 카드 UI 컴포넌트
import { PromptTipCard } from '../components/common/PromptTipCard'
// 섹션 제목 UI 컴포넌트
import { SectionTitle } from '../components/common/SectionTitle'

/**
 * PromptGuidePage 컴포넌트
 * URL 경로 '/prompt-guide' 에 해당하는 페이지입니다.
 */
export function PromptGuidePage() {
  return (
    <div className="page-container">
      <h1 className="page-title">프롬프트 작성 가이드</h1>
      <p className="page-subtitle">
        Cursor에 입력하는 프롬프트의 품질이 AI 출력 품질을 결정합니다. 아래 4가지 원칙을
        참고하여 더 정확하고 유용한 코드를 생성해 보세요.
      </p>

      <SectionTitle
        title="핵심 원칙 4가지"
        subtitle="각 카드의 ✅ 좋은 예와 ❌ 나쁜 예를 비교하며 학습하세요."
      />

      <div className="card-grid prompt-guide-grid">
        {promptWritingTipList.map((promptTip) => (
          // promptTip: 프롬프트 작성 원칙 하나 (id, title, goodExample, badExample)
          <PromptTipCard key={promptTip.id} promptTip={promptTip} />
        ))}
      </div>
    </div>
  )
}
