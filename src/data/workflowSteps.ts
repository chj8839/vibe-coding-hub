/**
 * data/workflowSteps.ts
 * ---------------------------------------------------------------------------
 * 목적: Cursor 기반 바이브 코딩 워크플로 단계 데이터를 제공합니다.
 * 기능: 워크플로 페이지에서 단계별 타임라인을 렌더링할 때 사용합니다.
 * ---------------------------------------------------------------------------
 */

// WorkflowStep 타입 정의 import
import type { WorkflowStep } from '../types'

/**
 * 바이브 코딩 5단계 워크플로
 * Cursor IDE에서 AI와 협업하며 프로젝트를 완성하는 과정을 설명합니다.
 */
export const workflowStepList: WorkflowStep[] = [
  {
    stepNumber: 1,               // 워크플로 1단계: 목표 정의
    title: '목표 정의하기',
    description:
      '만들고 싶은 것의 목적, 사용자, 핵심 기능 3~4개를 먼저 정리합니다. 이 단계가 프롬프트 품질을 결정합니다.',
    cursorActionExample:        // Cursor에 입력할 행동 예시 프롬프트
      'Cursor 채팅: "바이브 코딩 학습 허브를 React+Vite로 만들고 싶어. 핵심 기능은 홈, 프롬프트 가이드, 워크플로, 실습 예제야."',
  },
  {
    stepNumber: 2,
    title: '프로젝트 뼈대 생성',
    description:
      'AI에게 프로젝트 구조, 설정 파일, 기본 라우팅을 요청합니다. 사람은 디렉터리 구조와 README를 확인합니다.',
    cursorActionExample:
      'Cursor Agent: "Vite + React + TypeScript 프로젝트를 생성하고, React Router로 4개 페이지를 연결해줘. 한글 주석을 풍부하게 달아줘."',
  },
  {
    stepNumber: 3,
    title: '기능별 구현 및 반복',
    description:
      '한 기능씩 프롬프트로 구현하고, 브라우저에서 확인한 뒤 수정 요청을 반복합니다. 바이브 코딩의 핵심 루프입니다.',
    cursorActionExample:
      'Cursor: "프롬프트 가이드 페이지에 좋은 예/나쁜 예를 나란히 보여주는 카드 UI를 추가해줘."',
  },
  {
    stepNumber: 4,
    title: '코드 가독성 다듬기',
    description:
      '변수명, 함수명, 한글 주석, 문서를 사람이 읽기 좋게 정리합니다. 포트폴리오 제출용 프로젝트는 이 단계가 특히 중요합니다.',
    cursorActionExample:
      'Cursor: "PracticePage.tsx의 함수명을 더 명확하게 바꾸고, 각 import 위에 목적 주석을 한글로 추가해줘."',
  },
  {
    stepNumber: 5,
    title: '테스트·배포·문서화',
    description:
      '로컬에서 npm run build로 빌드 확인 후, Vercel 또는 GitHub Pages에 배포합니다. README와 릴리즈 노트를 작성합니다.',
    cursorActionExample:
      'Cursor: "README에 Vercel 배포 방법을 추가하고, TESTING_AND_DEBUGGING.md 파일을 만들어줘."',
  },
]
