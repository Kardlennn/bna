import Link from 'next/link';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Araç Kiralama Koşulları | BNA Rent A Car',
  description: 'BNA Rent a Car genel kiralama şartları, yaş ve ehliyet kuralları, kasko, sigorta, iptal ve teslimat koşulları.',
};

export default function KiralamaKosullariPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-gray-300">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="w-8 h-[2px] bg-primary-500"></span>
            <span className="text-primary-400 font-medium tracking-widest text-xs uppercase">Sözleşme & Şartlar</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Genel Araç Kiralama Koşulları
          </h1>
          <p className="text-sm text-gray-400">
            6502 Sayılı Tüketicinin Korunması Hakkında Kanun ve Türk Borçlar Kanunu Uyarınca Hazırlanmıştır.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          
          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              1. Yaş ve Ehliyet Şartları
            </h2>
            <p className="mb-3">
              BNA Rent a Car’dan araç kiralayabilmek için sürücünün aşağıdaki asgari yaş ve ehliyet sürelerini doldurmuş olması yasal ve kasko gereğidir:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li><strong className="text-gray-200">Ekonomik Araç Grubu:</strong> En az 21 yaşını doldurmuş ve en az 2 yıllık geçerli Türk veya uluslararası sürücü belgesine sahip olmak.</li>
              <li><strong className="text-gray-200">Orta ve Üst Segment:</strong> En az 24 yaşını doldurmuş ve en az 3 yıllık geçerli sürücü belgesine sahip olmak.</li>
              <li><strong className="text-gray-200">Premium / Lüks ve SUV Grubu:</strong> En az 27 yaşını doldurmuş ve en az 5 yıllık geçerli sürücü belgesine sahip olmak.</li>
              <li>Sözleşmede adı geçmeyen ve ek sürücü olarak tanımlanmayan kişilerin aracı kullanması kesinlikle yasaktır; aksi halde tüm sigorta ve kasko güvenceleri geçersiz sayılır.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              2. Kiralama Süresi ve Gecikmeler
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li>Minimum kiralama süresi <strong>24 saat</strong> (1 gün)’tür.</li>
              <li>Araç iadesinde 2 saate kadar olan gecikmelerde tolerans gösterilebilir. 2 saati aşan gecikmelerde tam gün kiralama bedeli tahakkuk ettirilir.</li>
              <li>Aracın erken iadesi durumunda kullanılmayan günler için ücret iadesi yapılmaz.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              3. Ödeme, Ön Rezervasyon ve Teminat (Depozito)
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li>Web sitemiz üzerinden yapılan başvurular <strong>Ön Rezervasyon</strong> niteliğindedir. Sitemiz üzerinden hiçbir kredi kartı veya banka bilgisi talep edilmez.</li>
              <li>Kiralama bedeli, araç teslimatı sırasında merkez ofisimizde veya havalimanında nakit ya da geçerli bir kredi kartı ile tahsil edilir.</li>
              <li>Aracın teslimi esnasında kiracı adına düzenlenmiş kredi kartından, araç grubuna göre belirlenen tutarda provizyon (bloke/depozito) alınabilir.</li>
              <li>Alınan depozito/bloke bedeli; araç eksiksiz, hasarsız ve cezasız iade edildikten sonra HGS ve trafik cezası sorgulamalarının ardından banka süreçlerine bağlı olarak serbest bırakılır.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              4. Kasko, Sigorta ve Kaza Durumunda Yapılması Gerekenler
            </h2>
            <p className="mb-3">
              Tüm araçlarımız yasal Zorunlu Mali Mesuliyet (Trafik) Sigortası ve Rent a Car Kaskosu ile güvence altındadır. Ancak sigortaların geçerli olabilmesi için kiracının aşağıdaki kurallara harfiyen uyması zorunludur:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li><strong>Alkol / Uyuşturucu Yasağı:</strong> Alkol, uyuşturucu veya uyarıcı madde etkisi altında araç kullanımı durumunda kasko tamamen geçersizdir ve tüm maddi-manevi sorumluluk kiracıya aittir.</li>
              <li><strong>Resmi Rapor Zorunluluğu:</strong> Herhangi bir kaza veya hasar durumunda aracın yeri değiştirilmeden derhal <strong>Trafik Polisi veya Jandarma</strong> aranmalı; kaza tespit tutanağı, alkol raporu ve karşı tarafın ehliyet/ruhsat/sigorta fotokopileri eksiksiz alınmalıdır.</li>
              <li>Kaza veya arıza anında <strong>7/24 BNA Yol Yardım (0533 250 23 26)</strong> derhal bilgilendirilmelidir.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              5. Yakıt Politikası ve Araç Teslimatı
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li>Araçlar teslim edilirken göstergedeki yakıt seviyesi sözleşmeye kaydedilir. İade esnasında aracın aynı seviyede yakıt ile teslim edilmesi esastır.</li>
              <li>Eksik yakıtla teslim edilen araçlarda, eksik yakıt bedeli ve yakıt ikmal hizmet ücreti kiracıdan tahsil edilir. Fazla yakıtla getirilen araçlar için nakit veya mahsup iadesi yapılmaz.</li>
              <li><strong>Havalimanı Teslimatı:</strong> Elazığ Havalimanı teslimatlarında ücretsiz vale hizmetimiz bulunmaktadır. Uçuş saatiniz ve sefer numaranız önceden bildirilmelidir.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              6. Trafik Cezaları ve HGS / OGS Geçişleri
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li>Kiralama süresi boyunca oluşan tüm trafik cezaları (radar, hatalı park, kırmızı ışık vb.) ve otoyol/köprü kaçak geçiş bedelleri kiracıya aittir.</li>
              <li>Kiralama bitiminden sonra firmamıza tebliğ edilen trafik cezaları yasal faiz ve operasyonel giderleri ile birlikte kiracıdan tahsil edilir.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              7. İptal ve Değişiklik Koşulları
            </h2>
            <p>
              Ön rezervasyon taleplerinizi araç alış saatinden en az 24 saat öncesine kadar hiçbir cezai şart veya kesinti olmaksızın müşteri temsilcimizle (0533 250 23 26 veya 0424 212 2 444) iletişime geçerek ücretsiz olarak iptal edebilir veya tarih değişikliği talep edebilirsiniz.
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
