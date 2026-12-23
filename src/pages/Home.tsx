import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, FileSearch, Phone, Scale, ShieldCheck } from 'lucide-react'
import { useContent } from '../lib/content-context'
import { ArticleCard, ArrowLink, Checklist, LawyerCard } from '../components/ui'
import { ContactBanner } from '../components/Layout'
import RollingShowcase from '../components/RollingShowcase'
import { CompanyCards } from './Companies'
import type { LandingData } from '../lib/types'

const quickLinks = [
  { to: '/practice', title: '피해 유형 확인', description: '내 상황에 맞는 업무 분야', icon: ShieldCheck },
  { to: '/companies', title: '사기업체 정보', description: '업체명과 피해 유형 검색', icon: FileSearch },
  { to: '/cases', title: '상황별 사례', description: '비슷한 상황의 대응 쟁점', icon: Scale },
  { to: '/guides', title: '상담 준비 안내', description: '상담 전 확인할 자료', icon: BookOpen },
]

// 일반 홈과 광고 랜딩이 같은 화면을 공유하며, landing이 있으면 키워드와 관련 업체를 추가합니다.
export default function Home({ landing }: { landing?: LandingData | null }) {
  const { articles, settings, rollingCases = [] } = useContent(),
    practices = articles.filter((a) => a.kind === 'practice'),
    guides = articles.filter((a) => a.kind === 'guide'),
    faqs = articles.filter((a) => a.kind === 'faq'),
    cases = articles.filter((a) => a.kind === 'case'),
    lawyers = articles.filter((a) => a.kind === 'lawyer')
  const [headline, ...accentLines] = settings.heroTitle.split('\n')
  return (
    <>
      <section className="home-hero">
        <div className="container hero-inner">
          <div className="hero-copy" data-reveal-group>
            <p className="eyebrow">금융사기 피해 법률상담 · 법무법인 나란</p>
            {landing && <p className="landing-keyword">{landing.keyword}</p>}
            <h1>
              {headline}
              {accentLines.length > 0 && (
                <>
                  {'\n'}
                  <span className="hero-accent">{accentLines.join('\n')}</span>
                </>
              )}
            </h1>
            <p className="hero-description">{settings.heroDescription}</p>
            <div className="hero-actions">
              <Link className="button" to="/consultation">
                내 상황 상담하기 <ArrowRight size={19} />
              </Link>
              <a className="button outline hero-phone" href={`tel:${settings.phone}`}>
                <Phone size={18} /> 전화 상담 {settings.phone}
              </a>
            </div>
            <p className="hero-hours">{settings.hours}</p>
          </div>
          <nav className="quick-links" aria-label="주요 서비스 바로가기" data-reveal-group>
            {quickLinks.map(({ to, title, description, icon: Icon }) => (
              <Link to={to} key={to}>
                <Icon className="quick-icon" size={25} strokeWidth={1.7} />
                <span className="quick-copy">
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </nav>
        </div>
      </section>
      {landing && landing.companies.length > 0 && (
        <section className="section container landing-results">
          <p className="eyebrow" data-reveal>
            RELATED INFORMATION
          </p>
          <div className="section-heading" data-reveal>
            <h2>“{landing.keyword}” 관련 정보</h2>
            <ArrowLink to="/companies">업체 정보 전체 보기</ArrowLink>
          </div>
          <CompanyCards items={landing.companies} />
        </section>
      )}
      {lawyers.length > 0 && (
        <section className="section light-section">
          <div className="container">
            <div className="home-section-heading" data-reveal-group>
              <p className="eyebrow">담당 변호사</p>
              <h2>
                당신의 이야기를 듣는,
                <br />
                나란의 변호사.
              </h2>
              <p>사건의 맥락을 이해하고 대응의 방향을 함께 찾겠습니다.</p>
            </div>
            <div className="lawyer-grid" data-reveal-group>
              {lawyers.map((lawyer) => (
                <LawyerCard key={lawyer.id} article={lawyer} />
              ))}
            </div>
            <div className="section-link-center">
              <ArrowLink to="/lawyers">담당 변호사 전체 보기</ArrowLink>
            </div>
          </div>
        </section>
      )}
      <section className="section container">
        <div className="home-section-heading" data-reveal-group>
          <p className="eyebrow">업무 분야</p>
          <h2>어떤 상황을 겪고 계신가요?</h2>
          <p>지금의 상황에서, 대응의 출발점을 찾습니다.</p>
        </div>
        <div className="card-grid practice-grid" data-reveal-group>
          {practices.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>
        <div className="section-link-center">
          <ArrowLink to="/practice">업무 분야 전체 보기</ArrowLink>
        </div>
      </section>
      <RollingShowcase items={rollingCases} />
      <section className="section sage">
        <div className="container promise-grid">
          <div className="promise-visual" data-reveal="left">
            <img src="/images/consultation.webp" alt="상담 자료를 함께 살펴보는 모습" loading="lazy" />
            <div className="promise-quote">
              듣는 것에서 시작해,
              <br />
              함께 걷는 법률.
            </div>
            <span>NARAN LAW FIRM</span>
          </div>
          <div className="promise-copy" data-reveal="right" data-reveal-delay="120">
            <p className="eyebrow">나란의 약속</p>
            <h2>
              사건 너머의 일상까지
              <br />
              생각합니다.
            </h2>
            <p>
              불안은 덜고, 방향은 선명하게.
              <br />
              복잡한 상황을 함께 짚어 갑니다. 나란이 지향하는 법률 상담의 방식입니다.
            </p>
            <Checklist
              items={[
                '불안한 마음까지 충분히 듣겠습니다.',
                '가능성과 한계를 함께 설명하겠습니다.',
                '필요한 대응을 차근차근 안내하겠습니다.',
              ]}
            />
            <Link className="button" to="/about">
              나란 소개 보기
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="home-section-heading" data-reveal-group>
          <p className="eyebrow">상황별 사례 안내</p>
          <h2>
            상황은 달라도,
            <br />
            확인할 질문은 있습니다.
          </h2>
          <p>가상 예시 · 실제 수임 실적이나 결과가 아닙니다.</p>
        </div>
        <div className="card-grid" data-reveal-group>
          {[cases[0], cases[5], cases[10]].filter(Boolean).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        <div className="section-link-center">
          <ArrowLink to="/cases">사례 안내 전체 보기</ArrowLink>
        </div>
      </section>
      <section className="section sage">
        <div className="container">
          <div className="home-section-heading" data-reveal-group>
            <p className="eyebrow">소식·가이드</p>
            <h2>상담을 준비하는 당신에게.</h2>
          </div>
          <div className="card-grid" data-reveal-group>
            {guides.slice(0, 3).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          <div className="section-link-center">
            <ArrowLink to="/guides">소식·가이드 전체 보기</ArrowLink>
          </div>
        </div>
      </section>
      <section className="section container faq-section">
        <div className="home-section-heading" data-reveal-group>
          <p className="eyebrow">자주 묻는 질문</p>
          <h2>상담 전, 궁금한 점부터.</h2>
        </div>
        <div className="faq-list" data-reveal-group>
          {faqs.slice(0, 3).map((f, i) => (
            <details key={f.id} open={i === 0}>
              <summary>
                {f.title}
                <span>+</span>
              </summary>
              <p>{f.body}</p>
            </details>
          ))}
        </div>
        <div className="section-link-center">
          <ArrowLink to="/faq">질문 전체 보기</ArrowLink>
        </div>
      </section>
      <ContactBanner />
    </>
  )
}
