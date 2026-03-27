import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Instagram, Facebook, Mail, MessageCircle } from 'lucide-react';
import ksaLogo from '@/assets/images/ksa_logo_notitle.png';


import councils from '@/data/officers.json';


const socials = [
  { icon: Instagram, label: 'Instagram', handle: '@isuksa_', href: 'https://www.instagram.com/isuksa_' },
  { icon: Facebook, label: 'Facebook', handle: 'ISU KSA', href: 'https://www.facebook.com/groups/isuksa' },
  { icon: Mail, label: 'Email', handle: 'isuksa88@gmail.com', href: 'mailto:isuksa88@gmail.com' },
];

const kakaoChats = [
  { label: '학부생', href: '#' },
  { label: '대학원생', href: '#' },
  { label: '익명수다방', href: '#' },
];


function OfficerCard({ nameEn, nameKo, major, role, photo }: {
  nameEn: string; nameKo: string; major: string; role: string; photo: string | null;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [shine, setShine] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 14, y: x * 14 });
    setShine({ x: (x + 0.5) * 100, y: (y + 0.5) * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className="flex flex-col gap-2.5 cursor-default"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.04 : 1})`,
        transition: hovered ? 'transform 0.08s ease-out' : 'transform 0.5s ease-out',
        willChange: 'transform',
      }}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100"
        style={{ boxShadow: hovered ? '0 16px 40px rgba(0,0,0,0.16)' : '0 2px 12px rgba(0,0,0,0.07)', transition: 'box-shadow 0.4s ease-out' }}
      >
        {photo ? (
          <img src={photo} alt={nameEn} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl font-semibold text-neutral-300">
            {nameEn !== '—' ? nameEn[0] : '?'}
          </div>
        )}
        {/* 흰색 오버레이 */}
        <div className="absolute inset-0 bg-white/25 transition-opacity duration-400 ease-out"
          style={{ opacity: hovered ? 0 : 1 }}
        />
        {/* 빛 반사 */}
        <div
          className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255,255,255,0.18) 0%, transparent 65%)`,
          }}
        />
      </div>
      <div style={{ transform: hovered ? 'translateY(10px)' : 'translateY(0)', transition: 'transform 0.5s ease-out' }}>
        <p className="text-[10px] font-semibold uppercase tracking-wider leading-none"
          style={{ color: hovered ? 'rgba(139,21,56,0.7)' : 'rgba(163,163,163,1)', transition: 'color 0.5s' }}
        >{role}</p>
        <p className="mt-0.5 font-semibold text-neutral-900 leading-snug"
          style={{ fontSize: hovered ? '15px' : '14px', transition: 'font-size 0.5s' }}
        >{nameEn}</p>
        <div className="overflow-hidden">
          <div style={{ transform: hovered ? 'translateY(0)' : 'translateY(-8px)', opacity: hovered ? 1 : 0, transition: 'transform 0.5s ease-out, opacity 0.5s' }}>
            <p className="mt-0.5 text-xs text-neutral-500">{nameKo !== '—' ? nameKo : ''}</p>
            {major !== '—' && <p className="text-[11px] text-neutral-400">{major}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">{label}</p>
      <h2 className="text-2xl font-bold text-neutral-900">{title}</h2>
    </div>
  );
}

export function AboutKSASection() {
  const [current, ...past] = councils;
  const [openYear, setOpenYear] = useState<string | null>(null);
  const [kakaoOpen, setKakaoOpen] = useState(false);
  const [logoReady, setLogoReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLogoReady(true), 150); return () => clearTimeout(t); }, []);

  return (
    <section id="about-ksa" className="bg-background">

      {/* 인삿말 */}
      <div className="border-b border-neutral-100 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row items-center md:items-start gap-10">

          {/* 로고 + 원형 텍스트 애니메이션 */}
          <div className="relative shrink-0 w-72 h-72">
            <svg
              viewBox="-15 -15 330 330"
              className="absolute inset-0 w-full h-full"
              aria-hidden
            >
              <defs>
                <path id="ksa-arc" d="M 58,242 A 130,130 0 1,1 242,242" />
                <mask id="ksa-arc-mask">
                  <path
                    d="M 58,242 A 130,130 0 1,1 242,242"
                    fill="none"
                    stroke="white"
                    strokeWidth="36"
                    strokeLinecap="butt"
                    strokeDasharray="613"
                    strokeDashoffset="613"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="613"
                      to="0"
                      dur="2.4s"
                      fill="freeze"
                      calcMode="spline"
                      keySplines="0.22 1 0.36 1"
                      begin="0.3s"
                    />
                  </path>
                </mask>
                <filter id="ksa-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* 원형 텍스트 */}
              <text
                fontSize="23"
                letterSpacing="0.2"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight="700"
                mask="url(#ksa-arc-mask)"
              >
                <textPath href="#ksa-arc" textAnchor="middle" startOffset="50%">
                  <tspan fill="#982022">Iowa </tspan>
                  <tspan fill="#8C5C03">State </tspan>
                  <tspan fill="#982022">University </tspan>
                  <tspan fill="#19375B">Korean </tspan>
                  <tspan fill="#982022">Student </tspan>
                  <tspan fill="#19375B">Association</tspan>
                </textPath>
              </text>

              {/* 글로잉 커서 도트 */}
              <circle r="5" fill="white" filter="url(#ksa-glow)" opacity="0">
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.03;0.92;1" dur="2.4s" begin="0.3s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1" />
                <animateMotion dur="2.4s" begin="0.3s" fill="freeze" calcMode="spline" keySplines="0.22 1 0.36 1">
                  <mpath href="#ksa-arc" />
                </animateMotion>
              </circle>

              {/* KSA 텍스트 - 호 완성 후 페이드인 */}
              <text
                x="150"
                y="305"
                textAnchor="middle"
                fontSize="58"
                fill="#982022"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight="700"
                opacity="0"
              >
                <animate attributeName="opacity" from="0" to="1" begin="2.5s" dur="0.5s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1" />
                KSA
              </text>
            </svg>

            {/* 로고 - 스케일업 */}
            <img
              src={ksaLogo}
              alt="KSA"
              className={`absolute inset-0 m-auto w-52 h-52 object-contain transition-[transform,opacity] duration-[1200ms] ease-out ${logoReady ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}
              style={{ transitionDelay: '200ms' }}
            />
          </div>

          {/* 인삿말 */}
          <div className="flex flex-col justify-center pt-2">
            <h1 className="text-3xl font-bold text-neutral-900 mb-5">ISU 한인학생회에 오신 것을 환영합니다</h1>
            <p className="text-base text-neutral-600 leading-relaxed">
              안녕하세요, ISU 한인학생회(KSA)를 찾아주셔서 감사합니다.<br />
              저희 KSA는 Iowa State University에 재학 중인 한인 학생들이 함께 모여
              서로 돕고, 교류하며, 즐거운 캠퍼스 생활을 만들어가는 공동체입니다.<br /><br />
              낯선 땅에서의 유학 생활이 때론 외롭고 막막하게 느껴질 수 있지만,
              KSA와 함께라면 든든한 동료들과 함께할 수 있습니다.
              언제든지 편하게 찾아오세요.
            </p>
            <p className="mt-6 text-sm font-medium text-neutral-400">— ISU KSA 회장 일동</p>
          </div>

          </div>
        </div>
      </div>


      {/* 연락처 / SNS */}
      <div className="border-b border-neutral-100 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="Contact" title="연락처 및 SNS" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 items-start">
            {socials.map(({ icon: Icon, label, handle, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 rounded-xl border border-neutral-200/80 bg-white p-4 transition-all duration-150 hover:border-brand/30 hover:shadow-sm"
              >
                <Icon className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-brand" strokeWidth={1.75} />
                <div>
                  <p className="text-xs font-semibold text-neutral-700">{label}</p>
                  <p className="text-[11px] text-neutral-400">{handle}</p>
                </div>
              </a>
            ))}

            {/* 카카오톡 */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setKakaoOpen((v) => !v)}
                className={`group flex w-full flex-col gap-2 rounded-xl border bg-white p-4 text-left transition-all duration-150 hover:border-brand/30 hover:shadow-sm ${kakaoOpen ? 'border-brand/30 shadow-sm' : 'border-neutral-200/80'}`}
              >
                <div className="flex items-center justify-between">
                  <MessageCircle className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-brand" strokeWidth={1.75} />
                  <ChevronDown className={`h-3 w-3 text-neutral-300 transition-transform duration-200 ${kakaoOpen ? 'rotate-180 text-brand/50' : ''}`} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-700">KakaoTalk</p>
                  <p className="text-[11px] text-neutral-400">오픈채팅방</p>
                </div>
              </button>
              {kakaoOpen && (
                <div className="absolute left-0 right-0 top-full z-10 mt-1.5 rounded-xl border border-neutral-200 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)] overflow-hidden">
                  {kakaoChats.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-2.5 text-[11px] font-medium text-neutral-600 hover:bg-neutral-50 hover:text-brand transition-colors"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 현재 임원진 */}
      <div className="py-14 border-b border-neutral-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand/60">Current Officers</p>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-neutral-900">현재 임원진</h2>
              <span className="text-sm font-medium text-neutral-400">{current.year}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 sm:gap-6">
            {current.officers.map((o) => (
              <OfficerCard key={o.role} nameEn={o.nameEn} nameKo={o.nameKo} major={o.major} role={o.role} photo={o.photo} />
            ))}
          </div>
        </div>
      </div>

      {/* 역대 임원진 */}
      {past.length > 0 && (
        <div className="py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader label="Past Officers" title="역대 임원진" />
            <div>
              {past.map(({ year, officers }) => {
                const isOpen = openYear === year;
                const president = officers.find((o) => o.role === 'President');
                return (
                  <div key={year} className="border-t border-neutral-200 first:border-t-0">
                    <button
                      type="button"
                      onClick={() => setOpenYear(isOpen ? null : year)}
                      className="flex w-full items-center justify-between py-5 text-left group/row"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className={`text-base font-bold transition-colors duration-200 ${isOpen ? 'text-brand' : 'text-neutral-800'}`}>{year}</span>
                        <span className="text-xs text-neutral-400">President · {president?.nameEn ?? '—'}</span>
                      </div>
                      <ChevronDown className={`h-3.5 w-3.5 text-neutral-300 transition-transform duration-200 group-hover/row:text-neutral-500 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="pb-8">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 sm:gap-6">
                          {officers.map((o) => (
                            <OfficerCard key={o.role} nameEn={o.nameEn} nameKo={o.nameKo} major={o.major} role={o.role} photo={o.photo} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="border-t border-neutral-200" />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
