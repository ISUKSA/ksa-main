import { Mail, MessageCircle } from 'lucide-react';

export function EmergencyContact() {
  return (
    <section className="min-h-screen bg-background">

      {/* 헤더 */}
      <div className="border-b border-neutral-100 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">Emergency</p>
          <h1 className="text-3xl font-bold text-neutral-900">긴급 연락처</h1>
          <p className="mt-2 text-base text-neutral-500">응급 상황 시 아래 번호로 즉시 연락하세요.</p>
        </div>
      </div>

      {/* 911 */}
      <div className="border-b border-neutral-100 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">모든 응급 상황</p>
          <div className="flex items-baseline gap-5 mt-3">
            <a href="tel:911" className="text-7xl font-black text-neutral-900 hover:text-brand transition-colors leading-none">
              911
            </a>
            <span className="text-neutral-400">경찰 · 소방 · 응급의료</span>
          </div>
        </div>
      </div>

      {/* 주요 연락처 */}
      <div className="border-b border-neutral-100 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">Contacts</p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-8">주요 연락처</h2>

          <div className="divide-y divide-neutral-100">

            {/* ISU Police */}
            <div className="py-8 first:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-2">학교 경찰서</p>
              <p className="text-lg font-bold text-neutral-900 mb-3">ISU Police Department</p>
              <div className="h-px bg-neutral-200 mb-3" />
              <a href="tel:15152944428" className="text-2xl font-bold text-neutral-900 hover:text-brand transition-colors tabular-nums">
                (515) 294-4428
              </a>
              <ul className="mt-4 space-y-1.5 text-sm text-neutral-500">
                <li>캠퍼스 내 범죄 신고 시 연락 — 경찰관이 현장에 출동합니다.</li>
                <li>직접 방문: Armory Building, North Entrance</li>
                <li className="text-xs text-neutral-400 pt-0.5">※ 신고 시 신분증(여권 또는 운전면허증) 지참 필수</li>
              </ul>
            </div>

            {/* Mary Greeley */}
            <div className="py-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-2">응급실</p>
              <p className="text-lg font-bold text-neutral-900 mb-3">Mary Greeley Medical Center</p>
              <div className="h-px bg-neutral-200 mb-3" />
              <a href="tel:15152392011" className="text-2xl font-bold text-neutral-900 hover:text-brand transition-colors tabular-nums">
                (515) 239-2011
              </a>
              <ul className="mt-4 space-y-1.5 text-sm text-neutral-500">
                <li>에임스 지역 220병상 규모의 의료 센터</li>
                <li className="text-xs text-neutral-400">암, 심장, 정신건강, 산부인과, 정형외과, 응급, 외과, 뇌졸중 등</li>
              </ul>
            </div>

            {/* Student Counseling */}
            <div className="py-8 last:pb-0">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 mb-2">학생 상담 센터</p>
              <p className="text-lg font-bold text-neutral-900 mb-3">Student Counseling Services</p>
              <div className="h-px bg-neutral-200 mb-3" />
              <a href="tel:15152945056" className="text-2xl font-bold text-neutral-900 hover:text-brand transition-colors tabular-nums">
                (515) 294-5056
              </a>
              <ul className="mt-4 space-y-1.5 text-sm text-neutral-500">
                <li>개인 상담 · 그룹 상담 · 화상 상담 — <span className="font-semibold text-neutral-700">모두 무료</span></li>
                <li>Student Services Building 3층</li>
                <li>학기 중 월–금 오전 8시 ~ 오후 5시 / 방학 오전 7:30 ~ 오후 4시</li>
                <li className="text-xs text-neutral-400 pt-0.5">※ 노쇼(예약 미취소) 시 $25 청구</li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* 위기 지원 */}
      <div className="border-b border-neutral-100 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">Crisis Support</p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-8">심리 위기 지원 · 24/7</h2>

          <div className="grid sm:grid-cols-3 gap-4">
            <a href="tel:988" className="group flex flex-col gap-2 rounded-xl border border-neutral-200/80 bg-white p-5 transition-all duration-150 hover:border-brand/30 hover:shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">전화 / 문자</p>
              <p className="text-3xl font-black text-neutral-900 group-hover:text-brand transition-colors">988</p>
              <p className="text-xs text-neutral-400">Suicide &amp; Crisis Hotline</p>
            </a>
            <div className="flex flex-col gap-2 rounded-xl border border-neutral-200/80 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">문자 상담</p>
              <p className="text-xl font-bold text-neutral-900">"Hello" → 741741</p>
              <p className="text-xs text-neutral-400">Crisis Text Line</p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl border border-neutral-200/80 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">온라인 채팅</p>
              <p className="text-xl font-bold text-neutral-900">988lifeline.org</p>
              <p className="text-xs text-neutral-400">Online Chat</p>
            </div>
          </div>
        </div>
      </div>

      {/* KSA 연락처 */}
      <div className="py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">KSA</p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-8">학생회 연락처</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <a href="mailto:isuksa88@gmail.com" className="group flex flex-col gap-2 rounded-xl border border-neutral-200/80 bg-white p-4 transition-all duration-150 hover:border-brand/30 hover:shadow-sm">
              <Mail className="h-4 w-4 text-neutral-400 group-hover:text-brand transition-colors" strokeWidth={1.75} />
              <div>
                <p className="text-xs font-semibold text-neutral-700">이메일</p>
                <p className="text-[11px] text-neutral-400">isuksa88@gmail.com</p>
              </div>
            </a>
            <a href="#" className="group flex flex-col gap-2 rounded-xl border border-neutral-200/80 bg-white p-4 transition-all duration-150 hover:border-brand/30 hover:shadow-sm">
              <MessageCircle className="h-4 w-4 text-neutral-400 group-hover:text-brand transition-colors" strokeWidth={1.75} />
              <div>
                <p className="text-xs font-semibold text-neutral-700">카카오톡</p>
                <p className="text-[11px] text-neutral-400">오픈채팅방 링크</p>
              </div>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
