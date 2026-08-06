/**
 * components/common/WorkflowStepCard.tsx
 * ---------------------------------------------------------------------------
 * 목적: AI 협업 워크플로의 한 단계를 타임라인 카드로 표시합니다.
 * 기능: 단계 번호, 제목, 설명, Cursor 행동 예시 렌더링
 * ---------------------------------------------------------------------------
 */

// WorkflowStep 타입 (워크플로 단계 데이터 구조)
import type { WorkflowStep } from '../../types'

/**
 * WorkflowStepCard 컴포넌트 props 타입
 */
interface WorkflowStepCardProps {
  /** 표시할 워크플로 단계 데이터 */
  workflowStep: WorkflowStep
}

/**
 * WorkflowStepCard 컴포넌트
 * @param workflowStep - 워크플로 한 단계 데이터 (번호, 제목, 설명, Cursor 예시)
 */
export function WorkflowStepCard({ workflowStep }: WorkflowStepCardProps) {
  return (
    <article className="card workflow-step-card">
      {/* 단계 번호 원형 뱃지 */}
      <div className="workflow-step-card__number" aria-label={`${workflowStep.stepNumber}단계`}>
        {workflowStep.stepNumber}
      </div>

      <div className="workflow-step-card__content">
        <h3 className="card-title">{workflowStep.title}</h3>
        <p className="card-description">{workflowStep.description}</p>

        {/* Cursor에서 입력할 행동 예시 */}
        <div className="workflow-step-card__action">
          <p className="workflow-step-card__action-label">💡 Cursor 행동 예시</p>
          <pre className="code-block">{workflowStep.cursorActionExample}</pre>
        </div>
      </div>
    </article>
  )
}
