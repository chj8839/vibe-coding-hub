/**
 * components/common/SectionTitle.tsx
 * ---------------------------------------------------------------------------
 * 목적: 각 페이지 섹션의 제목과 부제목을 일관된 스타일로 표시합니다.
 * 기능: 재사용 가능한 섹션 헤더 UI 컴포넌트
 * ---------------------------------------------------------------------------
 */

// React: props 타입 정의를 위한 ReactNode
import type { ReactNode } from 'react'

/**
 * SectionTitle 컴포넌트가 받는 props 타입
 */
interface SectionTitleProps {
  /** 섹션 제목 (필수) */
  title: string
  /** 섹션 부제목 또는 설명 (선택) */
  subtitle?: string
  /** 제목 아래 추가 콘텐츠 (선택) */
  children?: ReactNode
}

/**
 * SectionTitle 컴포넌트
 * @param title - 섹션의 메인 제목 (h2에 표시)
 * @param subtitle - 섹션 부제목/설명 (선택, p 태그에 표시)
 * @param children - 제목 아래 추가 JSX (선택)
 */
export function SectionTitle({ title, subtitle, children }: SectionTitleProps) {
  return (
    <div className="section-title">
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
      {children}
    </div>
  )
}
