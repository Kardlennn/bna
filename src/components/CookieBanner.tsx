"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already accepted/customized cookies
    const consent = localStorage.getItem('bna_cookie_consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('bna_cookie_consent', 'accepted_all');
    setShowBanner(false);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem('bna_cookie_consent', 'essential_only');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <aside 
      aria-label="Çerez Tercihleri" 
      className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-xl z-50 bg-dark-900/95 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-[0_10px_40px_rgba(0,0,0,0.8)] text-gray-300 transition-all duration-500 animate-in fade-in slide-in-from-bottom-5"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 text-primary-500 flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
          </svg>
        </div>
        <div className="flex-1 text-xs leading-relaxed">
          <h4 className="font-bold text-white text-sm mb-1">Çerez (Cookie) Kullanımı ve Gizliliğiniz</h4>
          <p className="text-gray-400 mb-3">
            Sitemizde 6698 sayılı KVKK kapsamında temel site fonksiyonlarını sağlamak, rezervasyon deneyimini iyileştirmek ve güvenli hizmet sunmak amacıyla çerezler kullanılmaktadır. Detaylı bilgi için{' '}
            <Link href="/cerez-politikasi" className="text-primary-400 underline hover:text-primary-300">
              Çerez Politikası
            </Link>
            'nı ve{' '}
            <Link href="/kvkk" className="text-primary-400 underline hover:text-primary-300">
              KVKK Aydınlatma Metni
            </Link>
            'ni inceleyebilirsiniz.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={handleAcceptAll}
              className="bg-primary-600 hover:bg-primary-500 text-white font-semibold px-4 py-2 rounded-lg text-xs transition-colors shadow-sm"
            >
              Tümünü Kabul Et
            </button>
            <button
              onClick={handleAcceptEssential}
              className="bg-white/10 hover:bg-white/15 text-gray-300 font-medium px-3 py-2 rounded-lg text-xs transition-colors border border-white/5"
            >
              Sadece Zorunlular
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
