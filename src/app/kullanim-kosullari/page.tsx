import Link from 'next/link';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Kullanım Koşulları ve Gizlilik | BNA Rent A Car',
  description: 'BNA Rent a Car internet sitesi kullanım şartları, fikri mülkiyet hakları, sorumluluk sınırlamaları ve gizlilik prensipleri.',
};

export default function KullanimKosullariPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-gray-300">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="w-8 h-[2px] bg-primary-500"></span>
            <span className="text-primary-400 font-medium tracking-widest text-xs uppercase">Yasal Sözleşme</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Web Sitesi Kullanım Koşulları ve Gizlilik
          </h1>
          <p className="text-sm text-gray-400">
            Son Güncelleme: 16 Kasım 2026 | BNA Rent a Car (bnarentacar.com)
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              1. Genel Hükümler ve Kabul
            </h2>
            <p>
              İşbu web sitesine (<strong>bnarentacar.com</strong>) giriş yapmanız veya sitedeki hizmetlerden yararlanmanız, aşağıdaki koşulları okuduğunuz, anladığınız ve kabul ettiğiniz anlamına gelir. BNA Rent a Car, bu şartları önceden haber vermeksizin güncelleme hakkını saklı tutar.
            </p>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              2. Fikri ve Sınai Mülkiyet Hakları
            </h2>
            <p>
              Web sitemizde yer alan tüm tasarımlar, metinler, logolar, grafikler, yazılım kodları, veri tabanı ve görsel unsurlar <strong>BNA Rent a Car / BNA Turizm</strong>’e aittir veya lisanslı olarak kullanılmaktadır. Şirketin yazılı izni olmaksızın kopyalanamaz, çoğaltılamaz, dağıtılamaz veya ticari amaçla kullanılamaz.
            </p>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              3. Hizmet Kapsamı ve Sorumluluk Reddi
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li>Sitemiz üzerinden sunulan araç müsaitlik durumları ve fiyatlar Türev Araç Kiralama Sistemi ile entegre çalışmaktadır. Ancak sistemsel veri uyuşmazlıkları, kur dalgalanmaları veya teknik arızalardan kaynaklanan istisnai hatalarda firmamız müşteriyi derhal bilgilendirerek rezervasyonu düzeltme veya iptal etme hakkını saklı tutar.</li>
              <li>Web sitesi üzerinden yapılan rezervasyon talepleri kesin kiralama sözleşmesi yerine geçmez; kesin sözleşme araç teslimatı sırasında taraflarca ıslak imzalı/yazılı olarak akdedilir.</li>
              <li>Sitemizin kesintisiz ve hatasız çalışması için azami özen gösterilmekle birlikte, siber saldırılar, telekomünikasyon kesintileri veya mücbir sebeplerden kaynaklı aksaklıklardan firmamız sorumlu tutulamaz.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              4. Kullanıcı Yükümlülükleri
            </h2>
            <p className="mb-2">Kullanıcılar web sitesini kullanırken:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
              <li>Gerçeğe aykırı, sahte veya başkasına ait kimlik/iletişim bilgileriyle rezervasyon talebi oluşturmamayı,</li>
              <li>Sitenin güvenliğini zedeleyecek, sunucuları aşırı yükleyecek veya veri çekmeye (scraping) yönelik otomatik yazılım veya bot kullanmamayı taahhüt ederler.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              5. Yetkili Mahkeme ve Uygulanacak Hukuk
            </h2>
            <p>
              İşbu Kullanım Koşulları ve web sitesinin kullanımından doğabilecek her türlü hukuki uyuşmazlığın çözümünde <strong>Türkiye Cumhuriyeti Kanunları</strong> uygulanır. Uyuşmazlıklarda <strong>Elazığ Mahkemeleri ve İcra Daireleri</strong> münhasıran yetkilidir.
            </p>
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
