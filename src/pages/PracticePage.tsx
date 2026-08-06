/**
 * pages/PracticePage.tsx
 * ---------------------------------------------------------------------------
 * 목적: Cursor에서 바로 따라 할 수 있는 실습 예제를 제공하는 페이지입니다.
 * 기능:
 *   - 4가지 실습 예제 카드 표시
 *   - 검색어로 예제 필터링 (제목, 학습 목표 기준)
 *   - 각 예제의 프롬프트 복사 기능 (PracticeExampleCard 내부)
 * ---------------------------------------------------------------------------
 */

// React: useState 훅 (검색어 상태 관리), ChangeEvent 타입 (입력 이벤트)
import { useState, type ChangeEvent } from 'react'
// 실습 예제 데이터
import { practiceExampleList } from '../data/practiceExamples'
// 실습 예제 카드 UI 컴포넌트
import { PracticeExampleCard } from '../components/practice/PracticeExampleCard'
// 섹션 제목 UI 컴포넌트
import { SectionTitle } from '../components/common/SectionTitle'
// PracticeExample 타입 (필터 함수의 타입 안전성)
import type { PracticeExample } from '../types'

/**
 * 검색어에 따라 실습 예제 목록을 필터링하는 함수
 * @param exampleList - 전체 실습 예제 배열
 * @param searchKeyword - 사용자가 입력한 검색어
 * @returns 검색어가 포함된 예제만 담긴 배열
 */
function filterPracticeExamplesByKeyword(
  exampleList: PracticeExample[],
  searchKeyword: string
): PracticeExample[] {
  // normalizedKeyword: 공백 제거 + 소문자 변환된 검색어 (대소문자 무시 비교용)
  const normalizedKeyword = searchKeyword.trim().toLowerCase()

  // 검색어가 비어 있으면 필터링 없이 전체 목록 그대로 반환
  if (normalizedKeyword === '') {
    return exampleList
  }

  // filter: 각 예제(example)를 검사하여 조건에 맞는 것만 남김
  return exampleList.filter((example) => {
    // titleMatches: 예제 제목에 검색어가 포함되었는지 여부
    const titleMatches = example.title.toLowerCase().includes(normalizedKeyword)
    // goalMatches: 학습 목표 문장에 검색어가 포함되었는지 여부
    const goalMatches = example.learningGoal.toLowerCase().includes(normalizedKeyword)
    // 제목 또는 학습 목표 중 하나라도 일치하면 해당 예제를 결과에 포함
    return titleMatches || goalMatches
  })
}

/**
 * PracticePage 컴포넌트
 * URL 경로 '/practice' 에 해당하는 페이지입니다.
 */
export function PracticePage() {
  // searchKeyword: 검색 입력창에 사용자가 입력한 현재 검색어 문자열
  // setSearchKeyword: 검색어 상태를 갱신하는 React 상태 함수
  const [searchKeyword, setSearchKeyword] = useState<string>('')

  // filteredExampleList: searchKeyword로 필터링된 실습 예제 목록 (화면에 실제 표시되는 데이터)
  const filteredExampleList = filterPracticeExamplesByKeyword(
    practiceExampleList,
    searchKeyword
  )

  /**
   * 검색 입력창 onChange 이벤트 핸들러
   * @param event - HTML input 요소의 변경 이벤트 객체
   */
  function handleSearchInputChange(event: ChangeEvent<HTMLInputElement>): void {
    // event.target.value: 사용자가 방금 입력한 검색어 텍스트
    setSearchKeyword(event.target.value)
  }

  return (
    <div className="page-container">
      <h1 className="page-title">실습 예제</h1>
      <p className="page-subtitle">
        아래 예제의 프롬프트를 Cursor에 복사하여 붙여 넣고, AI와 함께 기능을 확장해 보세요.
        이 프로젝트를 직접 수정하며 바이브 코딩을 체험할 수 있습니다.
      </p>

      {/* 검색 필터 입력창 */}
      <div className="practice-search">
        <label htmlFor="practice-search-input" className="practice-search__label">
          🔍 예제 검색
        </label>
        <input
          id="practice-search-input"
          type="search"
          className="practice-search__input"
          placeholder="제목 또는 학습 목표로 검색..."
          value={searchKeyword}
          onChange={handleSearchInputChange}
          aria-describedby="practice-search-help"
        />
        <p id="practice-search-help" className="practice-search__help">
          {filteredExampleList.length}개의 예제가 표시됩니다.
        </p>
      </div>

      <SectionTitle
        title="Cursor 실습 목록"
        subtitle="난이도별로 단계적으로 진행하세요. 초급 → 중급 순서를 권장합니다."
      />

      {/* 필터링된 예제 카드 목록 */}
      <div className="card-grid">
        {filteredExampleList.length > 0 ? (
          filteredExampleList.map((practiceExample) => (
            // practiceExample: 실습 예제 하나 (제목, 프롬프트, 난이도 등)
            <PracticeExampleCard
              key={practiceExample.id}
              practiceExample={practiceExample}
            />
          ))
        ) : (
          // 검색 결과가 없을 때 표시할 안내 메시지
          <p className="practice-search__empty">
            &quot;{searchKeyword}&quot;에 해당하는 예제가 없습니다. 다른 검색어를 입력해 보세요.
          </p>
        )}
      </div>
    </div>
  )
}
