import { Link } from 'react-router-dom';
import { Megaphone, Briefcase, ShoppingBag, Newspaper } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type FeedItem = { title: string; date: string; href?: string };

const noticeItems: FeedItem[] = [
  { title: '2026 Spring KSA 오픈채팅방 안내', date: '2026.02.20', href: '/announcements#hero' },
  { title: 'KSA 웹사이트 리뉴얼 안내', date: '2025.07.08', href: '/announcements#hero' },
  { title: 'Spring 2026 정기총회 안내', date: '2026.01.15', href: '/announcements#hero' },
  { title: '회비 납부 안내', date: '2025.12.01', href: '/announcements#hero' },
  { title: '신입생 오리엔테이션 일정', date: '2025.08.20', href: '/announcements#hero' },
];

const jobItems: FeedItem[] = [
  { title: '[SK Hynix] 2026 Global Summer Internship 모집', date: '2026.03.09', href: '/jobs#hero' },
  { title: '[삼성전기] 2026년 Global Internship', date: '2026.02.24', href: '/jobs#hero' },
  { title: 'John Deere Software Engineer Intern', date: '2026.02.15', href: '/jobs#hero' },
  { title: 'LG Innotek 채용 공고', date: '2026.02.10', href: '/jobs#hero' },
  { title: '현지 취업 페어 안내', date: '2026.01.30', href: '/jobs#hero' },
];

const marketItems: FeedItem[] = [
  { title: '여름 서브리스 구합니다', date: '2026.03.12', href: '/marketplace#hero' },
  { title: '룸메이트 구합니다 (여성)', date: '2026.03.05', href: '/marketplace#hero' },
  { title: '가구 양도 (이사)', date: '2026.02.28', href: '/marketplace#hero' },
  { title: '교재 판매', date: '2026.02.20', href: '/marketplace#hero' },
  { title: '자전거 판매', date: '2026.02.15', href: '/marketplace#hero' },
];

const newsItems: FeedItem[] = [
  { title: '2026 Spring KSA 킥오프 미팅', date: '2026.02.15', href: '/news#hero' },
  { title: 'KSA 테니스 동호회 정기모임', date: '2025.10.19', href: '/news#hero' },
  { title: 'Cultural Night 2026 안내', date: '2026.03.20', href: '/news#hero' },
  { title: '신입 임원 선출 공고', date: '2026.02.28', href: '/news#hero' },
  { title: '한국문화의 밤 참가 신청', date: '2026.03.01', href: '/news#hero' },
];

function FeedCard({
  title,
  items,
  moreHref,
  icon: Icon,
}: {
  title: string;
  items: FeedItem[];
  moreHref: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex h-full flex-col">
      {/* 헤더 */}
      <div className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-neutral-800">
        <Icon size={14} className="text-brand" strokeWidth={2} />
        {title}
      </div>

      {/* 목록 */}
      <ul className="flex flex-col divide-y divide-neutral-100">
        {items.map((item, i) => (
          <li key={i}>
            <Link
              to={item.href ?? '#'}
              className="group/row flex items-center justify-between gap-3 py-2.5 text-left"
            >
              <span className="line-clamp-1 min-w-0 flex-1 text-sm text-neutral-700 transition-colors duration-100 group-hover/row:text-brand">
                {item.title}
              </span>
              <span className="shrink-0 text-[11px] tabular-nums text-neutral-400">{item.date}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* 더보기 */}
      <div className="mt-3 border-t border-neutral-100 pt-3">
        <Link to={moreHref} className="text-xs text-brand/60 hover:text-brand transition-colors duration-150">
          더보기
        </Link>
      </div>
    </div>
  );
}

export function HomeFeedGrid() {
  return (
    <section className="bg-background py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 공지사항 */}
        <div className="mb-8 rounded-xl border border-neutral-200/80 bg-white px-5 py-5 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
          <FeedCard title="공지사항" items={noticeItems} moreHref="/announcements#hero" icon={Megaphone} />
        </div>

        {/* 취업 · 중고 · 소식 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { title: '취업', items: jobItems, href: '/jobs#hero', icon: Briefcase },
            { title: '중고', items: marketItems, href: '/marketplace#hero', icon: ShoppingBag },
            { title: '소식', items: newsItems, href: '/news#hero', icon: Newspaper },
          ].map(({ title, items, href, icon }) => (
            <div key={title} className="rounded-xl border border-neutral-200/80 bg-white px-4 py-4 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
              <FeedCard title={title} items={items} moreHref={href} icon={icon} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
