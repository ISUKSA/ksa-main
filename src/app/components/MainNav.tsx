import { Menu, X, ChevronDown, BookOpen, User, AlertCircle } from 'lucide-react';
import { GUIDEBOOK_URL } from '@/config';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ksaLogo from '@/assets/images/ksa_logo_notitle.png';

interface SubItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  path?: string;
  sub?: SubItem[];
}

const navStructure: NavItem[] = [
  {
    label: '홈',
    path: '/',
  },
  {
    label: '소개',
    sub: [
      { label: '학생회 소개', href: '/about-ksa' },
      { label: '학교 소개', href: '/about-isu' },
      { label: '갤러리', href: '/gallery' },
    ],
  },
  {
    label: '정보',
    sub: [
      { label: '공지사항', href: '/announcements' },
      { label: '캘린더', href: '/calendar' },
    ],
  },
  {
    label: '게시판',
    sub: [
      { label: '취업', href: '/jobs' },
      { label: '중고', href: '/marketplace' },
      { label: '소식', href: '/news' },
    ],
  },
];

const HERO_HEIGHT = 24;

const DROPDOWN_CLOSE_DELAY_MS = 120;

export function MainNav() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const dropdownCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setIsCompact(window.scrollY > HERO_HEIGHT);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!accountOpen) return;
    setOpenDropdown(null);

    const handleClickOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    };
    const id = setTimeout(() => document.addEventListener('click', handleClickOutside), 0);
    return () => {
      clearTimeout(id);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [accountOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[padding] duration-400 ease-in-out ${
        isCompact ? 'pt-2 pb-2 bg-transparent' : 'border-b border-neutral-100/80 bg-white/85 backdrop-blur-sm'
      }`}
    >
      <div
        className={`mx-auto w-full transition-[max-width,border-radius,padding,background-color,box-shadow] duration-500 ease-in-out ${
          isCompact
            ? 'max-w-2xl rounded-full border border-neutral-200/80 bg-white/95 shadow-[0_2px_12px_rgba(0,0,0,0.06)] backdrop-blur-sm px-4 sm:px-6'
            : 'max-w-7xl rounded-none border-0 bg-transparent shadow-none px-5 sm:px-6 lg:px-8'
        }`}
      >
        <div className={`flex justify-between items-center transition-[height] duration-500 ease-in-out ${isCompact ? 'h-12' : 'h-20'}`}>
          <div className="flex items-center shrink-0 gap-2">
            <Link
              to="/"
              className="flex items-center gap-2.5 rounded-lg -ml-1 py-1 pr-1 transition-colors hover:opacity-90"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  window.scrollTo({ top: 0 });
                }
              }}
            >
              <img
                src={ksaLogo}
                alt=""
                className={`shrink-0 object-contain transition-[width,height] duration-500 ease-in-out ${isCompact ? 'h-8 w-8' : 'h-11 w-11'}`}
                aria-hidden
              />
              <div
                className={`overflow-hidden ${isCompact ? 'max-w-0 opacity-0' : 'max-w-[240px] opacity-100'}`}
                style={{
                  transition: isCompact
                    ? 'opacity 140ms ease-out, max-width 320ms 140ms ease-out'
                    : 'opacity 260ms 160ms ease-out, max-width 360ms ease-out',
                }}
              >
                <div
                  className={`font-cinzel flex flex-col items-start min-w-[240px] ${isCompact ? 'opacity-0' : 'opacity-100'}`}
                  style={{
                    transition: isCompact ? 'opacity 120ms ease-out' : 'opacity 240ms 140ms ease-out',
                  }}
                >
                  <span
                    className={`whitespace-nowrap font-semibold tracking-[0.01em] text-brand drop-shadow-sm leading-none ${
                      isCompact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    ISU KSA
                  </span>
                  <span
                    className={`whitespace-nowrap font-medium uppercase leading-none text-brand-gold ${
                      isCompact
                        ? 'mt-0.5 text-[0.5rem] tracking-[0.08em] sm:text-[0.5625rem] sm:tracking-[0.10em]'
                        : 'mt-px text-[0.5625rem] tracking-[0.12em] sm:text-[0.625rem] sm:tracking-[0.14em]'
                    }`}
                  >
                    Korean Student Association
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* 데스크톱 메뉴 */}
          <div className="hidden md:flex items-center gap-0.5">
            {navStructure.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  if (item.sub) {
                    if (dropdownCloseTimerRef.current) {
                      clearTimeout(dropdownCloseTimerRef.current);
                      dropdownCloseTimerRef.current = null;
                    }
                    setOpenDropdown(item.label);
                  }
                }}
                onMouseLeave={() => {
                  if (item.sub) {
                    dropdownCloseTimerRef.current = setTimeout(() => {
                      setOpenDropdown(null);
                      dropdownCloseTimerRef.current = null;
                    }, DROPDOWN_CLOSE_DELAY_MS);
                  }
                }}
              >
                {item.sub ? (
                  <button
                    type="button"
                    className={`flex items-center rounded-xl font-medium tracking-tight text-neutral-400 transition-colors duration-150 hover:text-neutral-900 ${
                      isCompact ? 'px-3 py-2 text-sm' : 'px-4 py-2.5 text-[15px]'
                    } ${openDropdown === item.label ? 'text-neutral-900' : ''}`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.path ?? '#'}
                    className={`block rounded-xl font-medium tracking-tight text-neutral-400 transition-colors duration-150 hover:text-neutral-900 ${
                      isCompact ? 'px-3 py-2 text-sm' : 'px-4 py-2.5 text-[15px]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
                {item.sub && openDropdown === item.label && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 min-w-[130px] py-1.5 z-50 animate-in fade-in-0 slide-in-from-top-1 duration-150 rounded-lg bg-white shadow-[0_4px_20px_rgba(0,0,0,0.09)]"
                    onMouseEnter={() => {
                      if (dropdownCloseTimerRef.current) {
                        clearTimeout(dropdownCloseTimerRef.current);
                        dropdownCloseTimerRef.current = null;
                      }
                      setOpenDropdown(item.label);
                    }}
                    onMouseLeave={() => {
                      dropdownCloseTimerRef.current = setTimeout(() => {
                        setOpenDropdown(null);
                        dropdownCloseTimerRef.current = null;
                      }, DROPDOWN_CLOSE_DELAY_MS);
                    }}
                  >
                    {item.sub.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.href}
                        className="block whitespace-nowrap px-4 py-2 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors duration-100"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className={`mx-1.5 w-px bg-neutral-200 transition-all duration-300 ${isCompact ? 'h-4' : 'h-6'}`} aria-hidden />
            <a
              href={GUIDEBOOK_URL}
              className={`flex items-center gap-2 rounded-xl font-medium text-neutral-400 transition-colors duration-150 hover:text-neutral-900 ${
                isCompact ? 'px-3 py-2 text-sm' : 'px-4 py-2.5 text-[15px]'
              }`}
            >
              <BookOpen className={`shrink-0 ${isCompact ? 'h-3.5 w-3.5' : 'h-4 w-4'}`} />
              가이드북
            </a>
            <Link
              to="/emergency"
              className={`flex items-center gap-2 rounded-xl font-medium text-rose-400 transition-colors duration-150 hover:text-rose-600 ${
                isCompact ? 'px-3 py-2 text-sm' : 'px-4 py-2.5 text-[15px]'
              }`}
            >
              <AlertCircle className={`shrink-0 ${isCompact ? 'h-3 w-3' : 'h-3.5 w-3.5'}`} />
              긴급
            </Link>
            <div className="relative" ref={accountRef}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setAccountOpen((prev) => !prev);
                }}
                className={`flex items-center justify-center rounded-xl transition-colors duration-150 hover:text-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-200 focus-visible:ring-offset-2 ${
                  isCompact ? 'h-8 w-8' : 'h-9 w-9'
                } ${accountOpen ? 'text-neutral-900' : 'text-neutral-400'}`}
                aria-label="계정 메뉴"
                aria-expanded={accountOpen}
              >
                <User className={`shrink-0 ${isCompact ? 'h-4 w-4' : 'h-5 w-5'}`} />
              </button>
              {accountOpen && (
                <div className="absolute top-full right-1/2 translate-x-1/2 mt-1.5 min-w-[130px] py-1.5 z-50 animate-in fade-in-0 slide-in-from-top-1 duration-150 rounded-lg bg-white shadow-[0_4px_20px_rgba(0,0,0,0.09)]">
                  <a
                    href="#login"
                    className="block whitespace-nowrap px-4 py-2 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors duration-100"
                    onClick={() => setAccountOpen(false)}
                  >
                    로그인
                  </a>
                  <a
                    href="#signup"
                    className="block whitespace-nowrap px-4 py-2 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors duration-100"
                    onClick={() => setAccountOpen(false)}
                  >
                    회원가입
                  </a>
                </div>
              )}
            </div>
          </div>

          <button
            className="md:hidden p-2.5 rounded-xl text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors duration-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="메뉴 열기"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* 모바일 메뉴 */}
        {isOpen && (
          <div className="md:hidden border-t border-neutral-100 py-4">
            <div className="flex flex-col gap-0.5 px-2">
              {navStructure.map((item) => (
                <div key={item.label}>
                  {item.sub ? (
                    <>
                      <button
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
                        onClick={() => setOpenMobileMenu(openMobileMenu === item.label ? null : item.label)}
                      >
                        {item.label}
                        <ChevronDown className={`h-4 w-4 text-neutral-400 transition-transform ${openMobileMenu === item.label ? 'rotate-180' : ''}`} />
                      </button>
                      {openMobileMenu === item.label && (
                        <div className="space-y-0.5 pl-4 pr-2 py-2">
                          {item.sub.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.href}
                              className="block rounded-lg py-2.5 pl-3 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors"
                              onClick={() => setIsOpen(false)}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.path ?? '#'}
                      className="block rounded-xl px-4 py-3 text-[15px] font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="my-2 h-px bg-neutral-100" />
              <a
                href={GUIDEBOOK_URL}
                className="mx-2 flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-medium text-white shadow-sm transition-colors hover:bg-brand/90"
                onClick={() => setIsOpen(false)}
              >
                <BookOpen className="h-4 w-4" />
                가이드북
              </a>
              <div className="mx-2 mt-2 border-t border-neutral-100 px-2 pt-3">
                <p className="mb-1.5 text-xs font-medium text-neutral-400">계정</p>
                <a
                  href="#login"
                  className="block rounded-lg py-2.5 px-3 text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  로그인
                </a>
                <a
                  href="#signup"
                  className="block rounded-lg py-2.5 px-3 text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  회원가입
                </a>
              </div>
              <Link
                to="/emergency"
                className="mx-2 mt-1 flex items-center gap-2 rounded-xl px-4 py-3 font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <AlertCircle className="h-4 w-4" />
                긴급
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
