import { Facebook, Instagram, Mail } from 'lucide-react';
import ksaLogo from '@/assets/images/ksa_logo_notitle.png';

export function SmartFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-row items-center justify-between">
          {/* 왼쪽: 로고 + 이름 */}
          <div className="flex items-center gap-3">
            <img src={ksaLogo} alt="" className="w-9 h-9 object-contain opacity-90" aria-hidden />
            <div>
              <p className="text-sm font-semibold leading-tight">ISU KSA</p>
              <p className="mt-0.5 text-[11px] text-white/40 leading-tight">Iowa State University Korean Student Association</p>
            </div>
          </div>

          {/* 오른쪽: 소셜 */}
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/groups/isuksa" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white/30 hover:text-white transition-colors duration-150">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/isuksa_" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/30 hover:text-white transition-colors duration-150">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="mailto:isuksa88@gmail.com" aria-label="Email" className="text-white/30 hover:text-white transition-colors duration-150">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 하단 */}
        <div className="mt-8 border-t border-white/[0.07] pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/30">
          <p>© {currentYear} ISU Korean Student Association. All rights reserved.</p>
          <p>isuksa88@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
