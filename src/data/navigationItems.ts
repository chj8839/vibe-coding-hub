/**
 * data/navigationItems.ts
 * ---------------------------------------------------------------------------
 * 목적: 앱 전역 네비게이션 메뉴 데이터를 제공합니다.
 * 기능: Header 컴포넌트와 홈 페이지 네비게이션 카드에서 사용합니다.
 * ---------------------------------------------------------------------------
 */

// NavigationMenuItem 타입 정의 import
import type { NavigationMenuItem } from '../types'

/**
 * 앱의 4개 주요 페이지 네비게이션 항목
 */
export const navigationMenuItemList: NavigationMenuItem[] = [
  {
    path: '/',                              // React Router 경로: 홈
    label: '홈',                            // 헤더/카드에 표시할 메뉴 이름
    shortDescription: '바이브 코딩 소개 및 핵심 장점',  // 카드 설명 문구
  },
  {
    path: '/prompt-guide',                  // 프롬프트 가이드 페이지 경로
    label: '프롬프트 가이드',
    shortDescription: '효과적인 AI 프롬프트 작성법',
  },
  {
    path: '/workflow',                        // AI 협업 워크플로 페이지 경로
    label: 'AI 협업 워크플로',
    shortDescription: 'Cursor 기반 5단계 개발 과정',
  },
  {
    path: '/practice',                        // 실습 예제 페이지 경로
    label: '실습 예제',
    shortDescription: 'Cursor에서 바로 따라 할 실습',
  },
]
