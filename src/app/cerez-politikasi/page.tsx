import Link from 'next/link';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Çerez Politikası | BNA Rent A Car',
  description: 'BNA Rent a Car web sitesi çerez (cookie) kullanım ilkeleri, türleri ve çerez yönetimi hakkında bilgilendirme.',
};

export default function CerezPolitikasiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-gray-300">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="w-8 h-[2px] bg-primary-500"></span>
            <span className="text-primary-400 font-medium tracking-widest text-xs uppercase">Gizlilik & Güvenlik</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Çerez (Cookie) Politikası
          </h1>
          <p className="text-sm text-gray-400">
            Son Güncelleme: 16 Kasım 2026 | BNA Rent a Car (BNA Turizm)
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              1. Çerez (Cookie) Nedir?
            </h2>
            <p>
              Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla bilgisayarınıza veya mobil cihazınıza kaydedilen küçük metin dosyalarıdır. Çerezler, web sitesinin daha verimli çalışmasını, tercihlerinizi hatırlamasını ve size daha iyi bir kullanıcı deneyimi sunulmasını sağlar.
            </p>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              2. Sitemizde Kullanılan Çerez Türleri
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-dark-950/70 rounded-xl border border-white/5">
                <h3 className="font-bold text-white mb-1">A) Zorunlu Çerezler (Essential Cookies)</h3>
                <p className="text-gray-400 text-sm">
                  Web sitemizin temel fonksiyonlarının (sayfa navigasyonu, güvenlik, arama motorunun çalışması, rezervasyon formunun iletilmesi) düzgün çalışabilmesi için teknik olarak zorunlu çerezlerdir. Bu çerezler kapatılamaz.
                </p>
              </div>

              <div className="p-4 bg-dark-950/70 rounded-xl border border-white/5">
                <h3 className="font-bold text-white mb-1">B) Performans ve Analitik Çerezleri (Analytics Cookies)</h3>
                <p className="text-gray-400 text-sm">
                  Ziyaretçilerimizin web sitemizi nasıl kullandığını, hangi sayfaların en çok ziyaret edildiğini ve sayfa yükleme sürelerini anonim olarak ölçümlememize yarar. Sitemizde Vercel Web Analytics kullanılmaktadır; bu çerezler kişisel kimliğinizi doğrudan ifşa eden veriler içermez.
                </p>
              </div>

              <div className="p-4 bg-dark-950/70 rounded-xl border border-white/5">
                <h3 className="font-bold text-white mb-1">C) İşlevsel Çerezler (Functional Cookies)</h3>
                <p className="text-gray-400 text-sm">
                  Kullanıcının dil seçimi veya çerez onay tercihini hatırlamak gibi deneyimi kişiselleştirmeye yönelik çerezlerdir.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              3. Çerezlerin Kullanım Amaçları
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
              <li>Sitemizin temel çalışma mekanizmasını ve güvenliğini temin etmek,</li>
              <li>Rezervasyon sürecinde seçtiğiniz araç, tarih ve lokasyon parametrelerinin form adımlarına aktarılmasını sağlamak,</li>
              <li>Sitemizin hızını ve performansını takip ederek teknik aksaklıkları gidermek,</li>
              <li>Müşterilerimize kesintisiz, hızlı ve güvenli bir dijital deneyim sunmak.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              4. Çerezleri Nasıl Kontrol Edebilir veya Silebilirsiniz?
            </h2>
            <p className="mb-3">
              Çerezlerin kullanımını dilediğiniz zaman tarayıcınızın ayarlarından değiştirebilir, mevcut çerezleri silebilir veya tamamen engelleyebilirsiniz. Ancak zorunlu çerezlerin engellenmesi durumunda sitemizin bazı bölümleri (rezervasyon formu ve arama motoru) beklendiği gibi çalışmayabilir.
            </p>
            <p className="text-gray-400 text-xs sm:text-sm">
              Yaygın tarayıcılarda çerez yönetimi için:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs sm:text-sm text-gray-400">
              <li><strong>Google Chrome:</strong> Ayarlar → Gizlilik ve Güvenlik → Çerezler ve Diğer Site Verileri</li>
              <li><strong>Mozilla Firefox:</strong> Seçenekler → Gizlilik ve Güvenlik → Çerezler ve Site Verileri</li>
              <li><strong>Safari:</strong> Tercihler → Gizlilik → Çerezleri Engelle</li>
              <li><strong>Microsoft Edge:</strong> Ayarlar → Site İzinleri → Çerezler ve Site Verileri</li>
            </ul>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="inline-flex items-center text-primary-400 hover:text-primary-300 font-semibold text-sm">
            ← Ana Sayfaya Dön
          </Link>
        </div>
      </main>
    </div>
  );
}
