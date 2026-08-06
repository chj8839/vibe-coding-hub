/**
 * data/vibeAdvantages.ts
 * ---------------------------------------------------------------------------
 * 목적: 바이브 코딩(Cursor 기반 AI 협업)의 핵심 장점 데이터를 제공합니다.
 * 기능: 홈 페이지에서 장점 카드 목록을 렌더링할 때 사용합니다.
 * ---------------------------------------------------------------------------
 */

// 프로젝트 전역 타입 정의에서 VibeCodingAdvantage 타입을 가져옴
import type { VibeCodingAdvantage } from '../types'

/**
 * 바이브 코딩의 4가지 핵심 장점 목록
 * Cursor IDE와 AI를 활용한 협업 개발의 특징을 설명합니다.
 */
export const vibeCodingAdvantageList: VibeCodingAdvantage[] = [
  {
    // id: 장점 고유 식별자 (React key 및 데이터 참조용)
    id: 'natural-language',
    // title: 카드에 표시할 장점 제목
    title: '자연어로 의도 전달',
    // description: 장점에 대한 상세 설명 본문
    description:
      '복잡한 문법을 외우기 전에, 원하는 기능을 한국어로 설명하면 AI가 코드 초안을 작성합니다. 개발자는 "무엇을 만들지"에 집중할 수 있습니다.',
    // iconEmoji: 카드 상단에 표시할 이모지 아이콘
    iconEmoji: '💬',
  },
  {
    id: 'rapid-iteration',
    title: '빠른 반복 개선',
    description:
      '"버튼 색을 파란색으로 바꿔줘", "에러 처리 추가해줘"처럼 대화하듯 수정하면 즉시 반영됩니다. 전통적 코딩보다 시행착오 비용이 크게 줄어듭니다.',
    iconEmoji: '🔄',
  },
  {
    id: 'learning-by-doing',
    title: '실습 중 학습',
    description:
      'AI가 생성한 코드를 읽고 수정하면서 프로그래밍 개념을 자연스럽게 익힙니다. 이 프로젝트처럼 주석이 풍부한 코드는 학습 자료로도 활용됩니다.',
    iconEmoji: '📚',
  },
  {
    id: 'cursor-collaboration',
    title: 'Cursor AI 협업',
    description:
      'Cursor IDE는 코드베이스 전체를 이해하고 맥락에 맞는 제안을 합니다. 파일 간 관계, 프로젝트 구조를 고려한 협업이 가능합니다.',
    iconEmoji: '🤝',
  },
]
