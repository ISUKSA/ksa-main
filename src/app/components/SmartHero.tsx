import { useEffect, useState } from 'react';
import { GUIDEBOOK_URL } from '@/config';
import { BookOpen } from 'lucide-react';
import iowastateImage from '@/assets/images/hero/iowastate.jpg';
import isulibImage from '@/assets/images/hero/isulib.jpg';
import isuwallImage from '@/assets/images/hero/isuwall.jpg';
import img4561Image from '@/assets/images/hero/kiwan.jpg';

export function SmartHero() {
  const heroImages = [iowastateImage, isulibImage, isuwallImage, img4561Image];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <section id="hero" className="relative min-h-[100vh] flex items-center overflow-hidden">
      {/* 배경 이미지 슬라이드 */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-1000 ease-in-out"
          style={{
            width: `${heroImages.length * 100}%`,
            transform: `translateX(-${(currentIndex / heroImages.length) * 100}%)`,
          }}
        >
          {heroImages.map((src, i) => (
            <div key={i} className="h-full flex-shrink-0" style={{ width: `${100 / heroImages.length}%` }}>
              <img
                src={src}
                alt="Iowa State University campus"
                className="w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
              />
            </div>
          ))}
        </div>
        {/* 그라디언트: 왼쪽 강하게 */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* 콘텐츠: 왼쪽 정렬 */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12">
        <div className="max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
            Iowa State University
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-white">
            ISU 한인학생회에<br />오신 걸 환영합니다
          </h1>
          <p className="mt-4 text-base text-white/70">
            ISU 한인 학생들을 위한 정보와 커뮤니티
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.stuorg.iastate.edu/isuksa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-brand/90"
            >
              Join KSA
            </a>
            <a
              href={GUIDEBOOK_URL}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-white/10 hover:border-white/70"
            >
              <BookOpen className="h-3.5 w-3.5" />
              신입생 가이드북
            </a>
          </div>
        </div>

        {/* 하단 인디케이터 */}
        <div className="mt-16 flex gap-1.5">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`이미지 ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
