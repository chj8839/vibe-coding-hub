/**
 * pages/HomePage.tsx
 * ---------------------------------------------------------------------------
 * 목적: 앱의 메인(홈) 페이지를 렌더링합니다.
 * 기능:
 *   - 바이브 코딩 소개 및 정의
 *   - 4가지 핵심 장점 카드 표시
 *   - 다른 학습 페이지로 이동하는 네비게이션 카드
 * ---------------------------------------------------------------------------
 */

// 바이브 코딩 장점 데이터
import { vibeCodingAdvantageList } from '../data/vibeAdvantages'
// 네비게이션 메뉴 데이터 (홈 제외)
import { navigationMenuItemList } from '../data/navigationItems'
// 장점 카드 UI 컴포넌트
import { AdvantageCard } from '../components/common/AdvantageCard'
// 페이지 이동 카드 UI 컴포넌트
import { NavigationCard } from '../components/common/NavigationCard'
// 섹션 제목 UI 컴포넌트
import { SectionTitle } from '../components/common/SectionTitle'

/**
 * HomePage 컴포넌트
 * URL 경로 '/' 에 해당하는 페이지입니다.
 */
export function HomePage() {
  /**
   * learningMenuItems: 홈('/')을 제외한 학습 메뉴 배열
   * 홈 페이지에서는 이미 있으므로 네비게이션 카드에 홈은 표시하지 않습니다.
   */
  const learningMenuItems = navigationMenuItemList.filter(
    (menuItem) => menuItem.path !== '/'
  )

  return (
    <div className="page-container">
      {/* 페이지 상단 히어로 영역 */}
      <header className="home-hero">
        <h1 className="page-title">바이브 코딩 학습 허브</h1>
        <p className="page-subtitle">
          Cursor IDE와 AI가 함께하는 협업형 개발, <strong>바이브 코딩(Vibe Coding)</strong>을
          배우는 교육용 웹앱입니다. 자연어로 의도를 전달하고, AI와 대화하며, 빠르게 결과물을
          만들어 보세요.
        </p>
      </header>

      {/* 바이브 코딩 정의 섹션 */}
      <section className="home-section" aria-labelledby="what-is-vibe-coding">
        <SectionTitle
          title="바이브 코딩이란?"
          subtitle="Cursor 기반 AI 협업 개발 방식으로, 개발자가 자연어로 목표를 설명하면 AI가 코드를 작성하고, 사람은 검토·수정·학습합니다."
        />
        <div className="card-grid">
          {vibeCodingAdvantageList.map((advantage) => (
            // advantage: 바이브 코딩 장점 하나 (id, title, description, iconEmoji)
            <AdvantageCard key={advantage.id} advantage={advantage} />
          ))}
        </div>
      </section>

      {/* 학습 메뉴 섹션 */}
      <section className="home-section" aria-labelledby="learning-menu">
        <SectionTitle
          title="학습 메뉴"
          subtitle="아래 카드를 클릭하여 프롬프트 작성법, AI 협업 워크플로, 실습 예제를 학습하세요."
        />
        <div className="card-grid">
          {learningMenuItems.map((menuItem) => (
            // menuItem: 이동할 학습 페이지 정보 (path, label, shortDescription)
            <NavigationCard
              key={menuItem.path}
              targetPath={menuItem.path}
              cardTitle={menuItem.label}
              cardDescription={menuItem.shortDescription}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
