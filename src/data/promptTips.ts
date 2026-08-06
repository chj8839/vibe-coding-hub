/**
 * data/promptTips.ts
 * ---------------------------------------------------------------------------
 * 목적: 효과적인 AI 프롬프트 작성법 데이터를 제공합니다.
 * 기능: 프롬프트 가이드 페이지에서 팁 카드 목록을 렌더링할 때 사용합니다.
 * ---------------------------------------------------------------------------
 */

// PromptWritingTip 타입 정의 import
import type { PromptWritingTip } from '../types'

/**
 * Cursor에 입력할 때 참고할 프롬프트 작성 팁 4가지
 */
export const promptWritingTipList: PromptWritingTip[] = [
  {
    id: 'be-specific',           // 팁 고유 ID (React key용)
    title: '구체적으로 요청하기',
    description:
      '모호한 요청은 모호한 결과를 만듭니다. 기술 스택, 파일 위치, 원하는 동작을 명확히 적으세요.',
    goodExample:                // Cursor에 입력할 좋은 프롬프트 예시
      'src/components/Button.tsx에 "저장" 라벨의 파란색 버튼 컴포넌트를 만들어줘. 클릭 시 onSave 콜백을 호출해야 해.',
    badExample: '버튼 만들어줘.',  // 피해야 할 모호한 프롬프트 예시
  },
  {
    id: 'provide-context',
    title: '맥락(컨텍스트) 제공하기',
    description:
      '프로젝트 목적, 사용자, 제약 조건을 함께 알려주면 AI가 더 적합한 코드를 생성합니다.',
    goodExample:
      'React 앱이야. 초보자도 읽을 수 있게 한글 주석을 많이 달아줘. MIT 라이선스 사용.',
    badExample: '웹앱 만들어줘.',
  },
  {
    id: 'iterate-in-steps',
    title: '단계별로 나누어 요청하기',
    description:
      '한 번에 모든 기능을 요청하기보다, 핵심 기능부터 순서대로 구현하고 점진적으로 확장하세요.',
    goodExample:
      '1단계: 홈 페이지 레이아웃만 먼저 만들어줘. 2단계는 다음 대화에서 진행할게.',
    badExample: '로그인, CRUD, 차트, 결제, 알림까지 전부 한 번에 구현해줘.',
  },
  {
    id: 'review-and-refine',
    title: '생성 코드를 검토하고 다듬기',
    description:
      'AI 출력을 그대로 사용하지 말고, 변수명·주석·에러 처리를 사람이 확인하고 개선하세요.',
    goodExample:
      '방금 만든 fetchUserData 함수에 네트워크 오류 시 사용자에게 보여줄 한글 메시지를 추가해줘.',
    badExample: '(AI 코드를 검토 없이 바로 배포)',
  },
]
