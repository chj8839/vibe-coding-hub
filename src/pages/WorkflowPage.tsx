/**
 * pages/WorkflowPage.tsx
 * ---------------------------------------------------------------------------
 * 목적: Cursor 기반 AI 협업 워크플로 5단계를 안내하는 페이지입니다.
 * 기능: 각 단계별 설명과 Cursor 행동 예시를 타임라인 형태로 표시
 * ---------------------------------------------------------------------------
 */

// 워크플로 단계 데이터
import { workflowStepList } from '../data/workflowSteps'
// 워크플로 단계 카드 UI 컴포넌트
import { WorkflowStepCard } from '../components/common/WorkflowStepCard'
// 섹션 제목 UI 컴포넌트
import { SectionTitle } from '../components/common/SectionTitle'

/**
 * WorkflowPage 컴포넌트
 * URL 경로 '/workflow' 에 해당하는 페이지입니다.
 */
export function WorkflowPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">AI 협업 워크플로</h1>
      <p className="page-subtitle">
        Cursor IDE에서 AI와 협업하며 프로젝트를 완성하는 5단계 과정입니다. 이 프로젝트 자체도
        아래 워크플로를 따라 만들어졌습니다.
      </p>

      <SectionTitle
        title="5단계 개발 과정"
        subtitle="각 단계의 Cursor 행동 예시를 참고하여 직접 따라 해 보세요."
      />

      <div className="workflow-timeline">
        {workflowStepList.map((workflowStep) => (
          // workflowStep: AI 협업 워크플로 N단계 (stepNumber, title, cursorActionExample)
          <WorkflowStepCard key={workflowStep.stepNumber} workflowStep={workflowStep} />
        ))}
      </div>
    </div>
  )
}
