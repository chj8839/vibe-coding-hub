/**
 * types/index.ts
 * ---------------------------------------------------------------------------
 * 목적: 프로젝트 전역에서 재사용하는 TypeScript 타입(형) 정의를 모아 둡니다.
 * 기능:
 *   - 프롬프트 작성 팁, 워크플로 단계, 실습 예제 등의 데이터 구조를 정의
 *   - 컴포넌트 props 타입의 일관성 유지
 * ---------------------------------------------------------------------------
 */

/**
 * 바이브 코딩의 핵심 장점 하나를 나타내는 타입
 * 홈 페이지에서 카드 형태로 표시됩니다.
 */
export interface VibeCodingAdvantage {
  /** 장점을 구분하는 고유 식별자 (예: 'speed', 'readability') */
  id: string
  /** 장점 제목 (한글) */
  title: string
  /** 장점에 대한 상세 설명 (한글) */
  description: string
  /** UI에 표시할 이모지 또는 아이콘 문자 */
  iconEmoji: string
}

/**
 * 프롬프트 작성 가이드의 한 항목을 나타내는 타입
 */
export interface PromptWritingTip {
  /** 팁 고유 식별자 */
  id: string
  /** 팁 제목 */
  title: string
  /** 팁 설명 본문 */
  description: string
  /** 좋은 프롬프트 예시 (실제로 Cursor에 입력할 수 있는 형태) */
  goodExample: string
  /** 피해야 할 나쁜 프롬프트 예시 */
  badExample: string
}

/**
 * AI 협업 워크플로의 한 단계를 나타내는 타입
 */
export interface WorkflowStep {
  /** 단계 번호 (1부터 시작) */
  stepNumber: number
  /** 단계 제목 */
  title: string
  /** 단계별 상세 설명 */
  description: string
  /** Cursor에서 수행할 구체적인 행동 예시 */
  cursorActionExample: string
}

/**
 * 실습 예제 페이지의 한 예제를 나타내는 타입
 */
export interface PracticeExample {
  /** 예제 고유 식별자 */
  id: string
  /** 예제 제목 */
  title: string
  /** 예제가 다루는 학습 목표 */
  learningGoal: string
  /** 사용자가 Cursor에 입력할 프롬프트 예시 */
  samplePrompt: string
  /** AI가 생성할 것으로 기대되는 결과 설명 */
  expectedResult: string
  /** 난이도: 'beginner' | 'intermediate' */
  difficultyLevel: 'beginner' | 'intermediate'
}

/**
 * 네비게이션 메뉴 항목 타입
 */
export interface NavigationMenuItem {
  /** 메뉴 경로 (React Router path) */
  path: string
  /** 메뉴에 표시할 라벨 (한글) */
  label: string
  /** 메뉴에 대한 짧은 설명 */
  shortDescription: string
}
