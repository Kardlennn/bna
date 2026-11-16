import Link from 'next/link';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'KVKK Aydınlatma Metni | BNA Rent A Car',
  description: '6698 Sayılı Kişisel Verilerin Korunması Kanunu uyarınca BNA Rent a Car Aydınlatma Metni ve Veri Sahibi Hakları.',
};

export default function KvkkPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-gray-300">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="w-8 h-[2px] bg-primary-500"></span>
            <span className="text-primary-400 font-medium tracking-widest text-xs uppercase">Hukuki Bildirim</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            6698 Sayılı KVKK Uyarınca Aydınlatma Metni
          </h1>
          <p className="text-sm text-gray-400">
            Son Güncelleme: 16 Kasım 2026 | BNA Rent a Car (BNA Turizm)
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 flex items-center text-primary-400">
              1. Veri Sorumlusunun Kimliği
            </h2>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, kişisel verileriniz veri sorumlusu sıfatıyla 
              <strong> BNA Rent a Car / BNA Turizm</strong> (“Şirket”) tarafından aşağıda açıklanan kapsamda ve mevzuat tarafından emredilen sınırlar çerçevesinde işlenmektedir.
            </p>
            <div className="mt-4 p-4 bg-dark-950/70 rounded-xl border border-white/5 text-xs sm:text-sm space-y-1 text-gray-400">
              <p><strong className="text-gray-200">Unvan:</strong> BNA Rent a Car (BNA Turizm)</p>
              <p><strong className="text-gray-200">Adres:</strong> Kültür Mah. Valifahribey Cad. No:111 Elazığ / Merkez</p>
              <p><strong className="text-gray-200">Telefon:</strong> (0424) 212 2 444 / (0533) 250 23 26</p>
              <p><strong className="text-gray-200">E-Posta:</strong> bnaturizm@hotmail.com</p>
            </div>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              2. İşlenen Kişisel Verileriniz
            </h2>
            <p className="mb-3">
              Web sitemiz üzerinden sunduğumuz araç kiralama ve ön rezervasyon hizmetleri kapsamında aşağıdaki kişisel verileriniz işlenmektedir:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li><strong className="text-gray-200">Kimlik Bilgisi:</strong> Adınız, soyadınız. (Ofiste sözleşme kurulması halinde T.C. Kimlik No, pasaport/ehliyet bilgileri).</li>
              <li><strong className="text-gray-200">İletişim Bilgisi:</strong> Telefon numaranız, e-posta adresiniz.</li>
              <li><strong className="text-gray-200">İşlem ve Rezervasyon Bilgisi:</strong> Kiralanmak istenen araç, alış ve iade tarihi, teslimat lokasyonu bilgileri.</li>
              <li><strong className="text-gray-200">İşlem Güvenliği Bilgisi:</strong> IP adresi, internet sitesi giriş-çıkış log kayıtları, çerez kayıtları.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              3. Kişisel Verilerin İşlenme Amaçları
            </h2>
            <p className="mb-3">Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li>Araç kiralama ön rezervasyon taleplerinizin alınması, doğrulanması ve yönetilmesi,</li>
              <li>Türev araç kiralama rezervasyon otomasyonu ile entegrasyonun sağlanması ve aracın adınıza rezerve edilmesi,</li>
              <li>Rezervasyon onay ve detaylarının tarafınıza telefon veya e-posta yoluyla iletilmesi,</li>
              <li>Kiralama sözleşmesinin kurulması ve sözleşmesel edimlerin ifası,</li>
              <li>Hukuki ve mali yükümlülüklerin (fatura, muhasebe, mevzuat bildirimleri) yerine getirilmesi,</li>
              <li>Müşteri memnuniyetinin ölçülmesi ve taleplerinize hızlı yanıt verilebilmesi.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              4. Kişisel Verilerin Toplanma Yöntemi ve Hukuki Sebebi
            </h2>
            <p className="mb-3">
              Kişisel verileriniz; web sitemizdeki rezervasyon ve iletişim formları, telefon, WhatsApp ve e-posta kanalları aracılığıyla tamamen veya kısmen otomatik yollarla toplanmaktadır.
            </p>
            <p>
              Söz konusu veriler, KVKK’nın 5. maddesinin 2. fıkrasında yer alan;
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2 text-gray-400">
              <li><em>“Bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması kaydıyla, sözleşmenin taraflarına ait kişisel verilerin işlenmesinin gerekli olması”</em> (c bendi),</li>
              <li><em>“Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması”</em> (ç bendi),</li>
              <li><em>“İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla, veri sorumlusunun meşru menfaatleri için veri işlenmesinin zorunlu olması”</em> (f bendi) hukuki sebeplerine dayalı olarak işlenmektedir.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              5. Kişisel Verilerin Aktarılması
            </h2>
            <p>
              Kişisel verileriniz; mevzuatın izin verdiği ölçüde ve işbu metinde belirtilen amaçlarla sınırlı olmak üzere:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-2 text-gray-400">
              <li>Rezervasyonun sisteme işlenmesi amacıyla araç kiralama yazılımı altyapı sağlayıcımıza (Türev Sistemleri),</li>
              <li>Hukuki uyuşmazlıkların giderilmesi veya yasal bildirim zorunlulukları halinde adli makamlar, emniyet birimleri ve yetkili kamu kurum ve kuruluşlarına aktarılabilmektedir.</li>
            </ul>
            <p className="mt-3 text-primary-400/90 font-medium">
              Kişisel verileriniz asla üçüncü taraflara pazarlama, reklam veya ticari kazanç amacıyla satılmaz ve devredilmez.
            </p>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              6. KVKK Madde 11 Kapsamındaki Haklarınız
            </h2>
            <p className="mb-3">KVKK’nın 11. maddesi uyarınca veri sahibi olarak aşağıdaki haklara sahipsiniz:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-gray-400">
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
              <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
              <li>İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
              <li>Yurt içinde veya yurt dışında aktarıldığı 3. kişileri bilme,</li>
              <li>Eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,</li>
              <li>KVKK 7. maddede öngörülen şartlar çerçevesinde verilerin silinmesini veya yok edilmesini isteme,</li>
              <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
              <li>Kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme.</li>
            </ul>
          </section>

          <section className="bg-dark-900 border border-white/5 rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-3 text-primary-400">
              7. Başvuru Usul ve Esasları
            </h2>
            <p>
              Haklarınıza ilişkin taleplerinizi yazılı olarak <strong>Kültür Mah. Valifahribey Cad. No:111 Elazığ</strong> adresimize kimliğinizi tevsik edici belgeler ile bizzat teslim edebilir veya sistemimizde kayıtlı bulunan e-posta adresinizden <strong>bnaturizm@hotmail.com</strong> adresine iletebilirsiniz. 
              Talepleriniz en geç 30 (otuz) gün içerisinde ücretsiz olarak sonuçlandırılacaktır.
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
