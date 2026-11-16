import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-white/10 text-gray-400 relative z-20">
      {/* Top section with columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info (Span 2 on lg) */}
          <div className="lg:col-span-2">
            <div className="inline-block bg-white px-3 py-1.5 rounded-lg mb-6">
              <Link href="/">
                <Image 
                  src="/logo.png" 
                  alt="BNA Rent A Car Logo" 
                  width={140} 
                  height={45} 
                  className="object-contain h-9 w-auto" 
                />
              </Link>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 pr-4">
              Elazığ Havalimanı teslimatlı ve ücretsiz vale ayrıcalıklı, %100 periyodik bakımlı geniş araç filomuzla 7/24 güvenli, konforlu ve prestijli araç kiralama deneyimi sunuyoruz.
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href="https://wa.me/905332502326" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-green-500/10 hover:bg-green-500 hover:text-dark-900 text-green-500 border border-green-500/30 flex items-center justify-center transition-all"
                title="WhatsApp Destek"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 3.825 0 6.938 3.112 6.938 6.938 0 3.825-3.113 6.938-6.938 6.938z"/></svg>
              </a>
              <a 
                href="tel:05332502326" 
                className="w-10 h-10 rounded-full bg-primary-500/10 hover:bg-primary-500 hover:text-dark-900 text-primary-500 border border-primary-500/30 flex items-center justify-center transition-all"
                title="Mobil Arama"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </a>
              <a 
                href="mailto:bnaturizm@hotmail.com" 
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 text-gray-300 border border-white/10 flex items-center justify-center transition-all"
                title="E-posta Gönder"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </a>
            </div>
          </div>

          {/* Hızlı Menü */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 uppercase tracking-wider text-xs">Hızlı Bağlantılar</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-primary-400 transition-colors">Ana Sayfa</Link>
              </li>
              <li>
                <Link href="/filomuz" className="hover:text-primary-400 transition-colors">Araç Filomuz</Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="hover:text-primary-400 transition-colors">Hakkımızda</Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-primary-400 transition-colors">İletişim & Konum</Link>
              </li>
            </ul>
          </div>

          {/* Yasal & Hukuki Mevzuat */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 uppercase tracking-wider text-xs">Yasal & KVKK</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/kvkk" className="hover:text-primary-400 transition-colors">KVKK Aydınlatma Metni</Link>
              </li>
              <li>
                <Link href="/cerez-politikasi" className="hover:text-primary-400 transition-colors">Çerez Politikası</Link>
              </li>
              <li>
                <Link href="/kiralama-kosullari" className="hover:text-primary-400 transition-colors">Kiralama Koşulları</Link>
              </li>
              <li>
                <Link href="/kullanim-kosullari" className="hover:text-primary-400 transition-colors">Kullanım Şartları & Gizlilik</Link>
              </li>
              <li>
                <Link href="/kunye" className="hover:text-primary-400 transition-colors">Yasal Künye</Link>
              </li>
            </ul>
          </div>

          {/* İletişim & Adres Bilgisi */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 uppercase tracking-wider text-xs">Merkez Ofisimiz</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-primary-500 mr-2.5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span>Kültür Mah. Valifahribey Cad. No:111 Elazığ / Merkez</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-primary-500 mr-2.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span>(0424) 212 2 444</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 3.825 0 6.938 3.112 6.938 6.938 0 3.825-3.113 6.938-6.938 6.938z"/></svg>
                <span>(0533) 250 23 26</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-gray-400 mr-2.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <span>bnaturizm@hotmail.com</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Legal / Copyright Strip */}
      <div className="border-t border-white/5 bg-dark-950/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} BNA Rent A Car (BNA Turizm). Tüm Hakları Saklıdır.</p>
          <p className="flex items-center space-x-2">
            <span>Türkiye Cumhuriyeti Kanunlarına ve 6698 Sayılı KVKK Mevzuatına Uygundur.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
