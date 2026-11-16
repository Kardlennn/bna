import Link from 'next/link';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Yasal Künye | BNA Rent A Car',
  description: '6563 Sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun uyarınca BNA Rent a Car resmi şirket künyesi ve iletişim bilgileri.',
};

export default function KunyePage() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-gray-300">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Header */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center space-x-2 mb-3">
            <span className="w-8 h-[2px] bg-primary-500"></span>
            <span className="text-primary-400 font-medium tracking-widest text-xs uppercase">Resmi Bilgilendirme</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Şirket Künyesi ve Yasal Bilgiler
          </h1>
          <p className="text-sm text-gray-400">
            6563 Sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun ve İlgili Mevzuat Kapsamında Bilgi Verme Yükümlülüğü
          </p>
        </div>

        {/* Content Table / Cards */}
        <div className="bg-dark-900 border border-white/10 rounded-2xl p-6 lg:p-8 shadow-xl">
          <div className="divide-y divide-white/5">
            
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Ticaret Unvanı / İşletme</span>
              <span className="sm:col-span-2 text-white font-medium">BNA Rent a Car (BNA Turizm)</span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Merkez Adresi</span>
              <span className="sm:col-span-2 text-gray-300">
                Kültür Mah. Valifahribey Cad. No:111 (Tarım Kredi Kooperatifi Karşısı) 23200 Elazığ / Merkez
              </span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Sabit Telefon</span>
              <span className="sm:col-span-2 text-gray-300">(0424) 212 2 444</span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Mobil / WhatsApp Destek</span>
              <span className="sm:col-span-2 text-green-400 font-medium">(0533) 250 23 26</span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Elektronik Posta (E-Posta)</span>
              <span className="sm:col-span-2 text-gray-300">bnaturizm@hotmail.com</span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Web Sitesi</span>
              <span className="sm:col-span-2 text-primary-400 font-medium">https://bnarentacar.com</span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Faaliyet Alanı</span>
              <span className="sm:col-span-2 text-gray-300">Motorlu Kara Taşıtlarının Sürücüsüz Olarak Kiralanması (Oto Kiralama / Rent A Car)</span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Yetkili Denetim Mercii</span>
              <span className="sm:col-span-2 text-gray-300">T.C. Ticaret Bakanlığı / Elazığ Ticaret İl Müdürlüğü</span>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Yetkili Mahkeme</span>
              <span className="sm:col-span-2 text-gray-300">Elazığ Mahkemeleri ve İcra Daireleri</span>
            </div>

          </div>
        </div>

        <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-400 leading-relaxed">
          <strong>Yasal Uyarı:</strong> Bu sitede yer alan araç görselleri, marka logoları ve metinler bilgilendirme ve rezervasyon amaçlıdır. Ticari unvan, tescilli markalar ve içerikler izinsiz kopyalanamaz veya üçüncü şahıslarca kullanılamaz.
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
