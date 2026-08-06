/**
 * data/practiceExamples.ts
 * ---------------------------------------------------------------------------
 * 목적: 바이브 코딩 실습용 예제 데이터를 제공합니다.
 * 기능: 실습 페이지에서 사용자가 Cursor에 입력해 볼 프롬프트 예시를 표시합니다.
 * ---------------------------------------------------------------------------
 */

// PracticeExample 타입 정의 import
import type { PracticeExample } from '../types'

/**
 * Cursor 실습용 예제 4가지
 * 난이도별로 구분되어 학습자가 단계적으로 연습할 수 있습니다.
 */
export const practiceExampleList: PracticeExample[] = [
  {
    id: 'hello-component',       // 예제 고유 ID
    title: '첫 React 컴포넌트 만들기',
    learningGoal: '자연어로 UI 컴포넌트를 요청하고, 생성된 코드 구조를 이해합니다.',
    samplePrompt:               // Cursor에 복사하여 붙여넣을 프롬프트
      'src/components/common/WelcomeMessage.tsx 파일을 만들어줘. "바이브 코딩에 오신 것을 환영합니다!" 문구를 보여주는 컴포넌트야. 한글 주석을 파일 상단과 return 문 위에 달아줘.',
    expectedResult:             // AI가 생성할 것으로 기대되는 결과 설명
      '함수형 React 컴포넌트 파일이 생성되고, 한글 주석이 포함된 JSX가 반환됩니다.',
    difficultyLevel: 'beginner', // 난이도: 초급
  },
  {
    id: 'copy-prompt',
    title: '프롬프트 복사 버튼 추가',
    learningGoal: '기존 코드를 수정하는 프롬프트 작성법을 연습합니다.',
    samplePrompt:
      'PracticePage.tsx의 각 예제 카드에 "프롬프트 복사" 버튼을 추가해줘. 클릭하면 samplePrompt 텍스트가 클립보드에 복사되어야 해. 복사 성공 시 "복사됨!" 메시지를 2초간 보여줘.',
    expectedResult:
      '각 실습 카드에 복사 버튼이 추가되고, navigator.clipboard API를 사용한 복사 기능이 동작합니다.',
    difficultyLevel: 'beginner',
  },
  {
    id: 'dark-mode',
    title: '다크 모드 토글',
    learningGoal: '상태 관리와 CSS 변수를 AI와 함께 구현하는 방법을 배웁니다.',
    samplePrompt:
      'Header.tsx에 다크 모드/라이트 모드 전환 버튼을 추가해줘. CSS 변수로 테마 색상을 관리하고, 사용자 선택을 localStorage에 저장해줘.',
    expectedResult:
      '테마 토글 버튼, CSS 변수 기반 색상 변경, localStorage 영속화가 구현됩니다.',
    difficultyLevel: 'intermediate',
  },
  {
    id: 'search-filter',
    title: '실습 예제 검색 필터',
    learningGoal: '데이터 필터링 로직을 프롬프트로 요청하고 TypeScript 타입을 유지합니다.',
    samplePrompt:
      'PracticePage.tsx 상단에 검색 입력창을 추가해줘. title이나 learningGoal에 검색어가 포함된 예제만 보여줘. useState와 filter를 사용하고, 한글 주석으로 로직을 설명해줘.',
    expectedResult:
      '실시간 검색 필터가 동작하고, 타입 안전한 filter 함수와 한글 주석이 추가됩니다.',
    difficultyLevel: 'intermediate',
  },
]
