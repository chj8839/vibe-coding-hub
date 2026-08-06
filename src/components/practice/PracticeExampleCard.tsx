/**
 * components/practice/PracticeExampleCard.tsx
 * ---------------------------------------------------------------------------
 * 목적: 실습 예제 하나를 카드 형태로 표시하고, 프롬프트 복사 기능을 제공합니다.
 * 기능:
 *   - 학습 목표, 샘플 프롬프트, 기대 결과 표시
 *   - "프롬프트 복사" 버튼 (클립보드 API 사용)
 *   - 난이도 뱃지 표시
 * ---------------------------------------------------------------------------
 */

// React: useState 훅 (복사 상태 관리)
import { useState } from 'react'
// PracticeExample 타입 (실습 예제 데이터 구조)
import type { PracticeExample } from '../../types'
// 실습 카드 전용 스타일
import './PracticeExampleCard.css'

/**
 * PracticeExampleCard 컴포넌트 props 타입
 */
interface PracticeExampleCardProps {
  /** 표시할 실습 예제 데이터 */
  practiceExample: PracticeExample
}

/** 복사 완료 메시지가 표시되는 시간 (밀리초) */
const COPY_SUCCESS_DISPLAY_DURATION_MS = 2000

/**
 * 난이도 레벨을 한글 라벨로 변환하는 함수
 * @param difficultyLevel - 'beginner' | 'intermediate'
 * @returns 한글 난이도 문자열
 */
function convertDifficultyToKoreanLabel(
  difficultyLevel: PracticeExample['difficultyLevel']
): string {
  // beginner: 초보자용 실습 → 화면에 '초급' 표시
  if (difficultyLevel === 'beginner') {
    return '초급'
  }
  // intermediate: 중급 실습 → 화면에 '중급' 표시
  return '중급'
}

/**
 * PracticeExampleCard 컴포넌트
 * @param practiceExample - 부모(PracticePage)에서 전달받은 실습 예제 데이터 객체
 */
export function PracticeExampleCard({ practiceExample }: PracticeExampleCardProps) {
  // isCopySuccessVisible: "복사됨!" 메시지 표시 여부 (true면 2초간 표시)
  // setIsCopySuccessVisible: 복사 성공 메시지 표시 상태 갱신 함수
  const [isCopySuccessVisible, setIsCopySuccessVisible] = useState<boolean>(false)

  /**
   * 샘플 프롬프트 텍스트를 클립보드에 복사하는 비동기 함수
   */
  async function copySamplePromptToClipboard(): Promise<void> {
    try {
      // 브라우저 클립보드 API로 텍스트 복사
      await navigator.clipboard.writeText(practiceExample.samplePrompt)

      // 복사 성공 메시지 표시
      setIsCopySuccessVisible(true)

      // 일정 시간 후 메시지 숨김
      setTimeout(() => {
        setIsCopySuccessVisible(false)
      }, COPY_SUCCESS_DISPLAY_DURATION_MS)
    } catch (copyError) {
      // copyError: 클립보드 API 접근 실패 시 발생하는 예외 객체
      console.error('프롬프트 복사에 실패했습니다:', copyError)
      alert('복사에 실패했습니다. 브라우저 권한을 확인해 주세요.')
    }
  }

  // difficultyBadgeClassName: 난이도에 따라 적용할 CSS 뱃지 클래스 문자열
  const difficultyBadgeClassName =
    practiceExample.difficultyLevel === 'beginner'
      ? 'badge badge--beginner'
      : 'badge badge--intermediate'

  return (
    <article className="card practice-example-card">
      {/* 카드 헤더: 제목 + 난이도 뱃지 */}
      <div className="practice-example-card__header">
        <h3 className="card-title">{practiceExample.title}</h3>
        <span className={difficultyBadgeClassName}>
          {convertDifficultyToKoreanLabel(practiceExample.difficultyLevel)}
        </span>
      </div>

      {/* 학습 목표 */}
      <p className="practice-example-card__goal">
        <strong>학습 목표:</strong> {practiceExample.learningGoal}
      </p>

      {/* Cursor에 입력할 샘플 프롬프트 */}
      <div className="practice-example-card__section">
        <p className="practice-example-card__section-label">📝 Cursor에 입력할 프롬프트</p>
        <pre className="code-block">{practiceExample.samplePrompt}</pre>
      </div>

      {/* AI가 생성할 기대 결과 */}
      <div className="practice-example-card__section">
        <p className="practice-example-card__section-label">🎯 기대 결과</p>
        <p className="card-description">{practiceExample.expectedResult}</p>
      </div>

      {/* 프롬프트 복사 버튼 */}
      <div className="practice-example-card__actions">
        <button
          type="button"
          className="btn btn--primary"
          onClick={copySamplePromptToClipboard}
        >
          📋 프롬프트 복사
        </button>
        {isCopySuccessVisible && (
          <span className="practice-example-card__copy-success" role="status">
            ✅ 복사됨!
          </span>
        )}
      </div>
    </article>
  )
}
