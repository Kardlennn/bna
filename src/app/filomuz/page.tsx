import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { fetchTurev } from '@/lib/turevApi';
import { getCarImage } from '@/lib/imageMapper';
import { RESERVED_CARS, formatTurkishPrice } from '@/data/reservedCars';

export const metadata = {
  title: 'Filomuz | BNA Rent A Car',
  description: 'Geniş ve premium araç filomuz içerisinden size en uygun olanı seçin.',
};

export const dynamic = 'force-dynamic';

interface CarGroup {
  group_id: string;
  group_name: string;
  brand: string;
  type: string;
  fuel: string;
  transmission: string;
  chairs: string;
  big_bags: string;
  small_bags: string;
  image_path?: string;
}

interface AvailableCar {
  group_id?: string;
  success?: string;
}

export default async function Filomuz() {
  const groups = await fetchTurev<CarGroup[]>('JsonGroup.aspx');

  // Check real-time availability for today (+2h to +26h) to mark rented-out Turev cars as "KİRADA"
  let availableGroupIds = new Set<string>();
  let availabilityChecked = false;

  try {
    // Always compute Turkey time (UTC+3) regardless of Vercel server timezone (UTC)
    const turkeyNowMs = Date.now() + 3 * 60 * 60 * 1000;
    const pickup = new Date(turkeyNowMs + 2 * 60 * 60 * 1000);
    const dropoff = new Date(pickup.getTime() + 24 * 60 * 60 * 1000);

    const rezParams = {
      Pickup_ID: '1',
      Drop_Off_ID: '1',
      Pickup_Day: String(pickup.getUTCDate()).padStart(2, '0'),
      Pickup_Month: String(pickup.getUTCMonth() + 1).padStart(2, '0'),
      Pickup_Year: String(pickup.getUTCFullYear()),
      Pickup_Hour: String(pickup.getUTCHours()).padStart(2, '0'),
      Pickup_Min: '00',
      Drop_Off_Day: String(dropoff.getUTCDate()).padStart(2, '0'),
      Drop_Off_Month: String(dropoff.getUTCMonth() + 1).padStart(2, '0'),
      Drop_Off_Year: String(dropoff.getUTCFullYear()),
      Drop_Off_Hour: String(dropoff.getUTCHours()).padStart(2, '0'),
      Drop_Off_Min: '00',
      Currency: 'TL',
    };

    const availableCars = await fetchTurev<AvailableCar[]>('JsonRez.aspx', rezParams);
    if (Array.isArray(availableCars)) {
      const hasApiError = availableCars.some((item) => item.success === 'False');
      if (!hasApiError) {
        availabilityChecked = true;
        availableGroupIds = new Set(
          availableCars
            .filter((item) => item.group_id)
            .map((item) => String(item.group_id))
        );
      }
    }
  } catch {
    availabilityChecked = false;
  }
  
  return (
    <div className="min-h-screen flex flex-col bg-dark-950 relative overflow-hidden">
      <Navbar />

      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary-900/10 to-transparent pointer-events-none"></div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full relative z-10">
        <div className="mb-16 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-red-600">Filomuz</span></h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Sizler için özenle hazırladığımız, düzenli bakımları yapılan kiralık araç sınıflarımız.
            Fiyat ve müsaitlik durumu için lütfen arama motorumuzu kullanın.
          </p>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[...groups]
            .sort((a, b) => {
              const aRented = availabilityChecked && !availableGroupIds.has(String(a.group_id));
              const bRented = availabilityChecked && !availableGroupIds.has(String(b.group_id));
              return Number(aRented) - Number(bRented);
            })
            .map((group) => {
            const isRented = availabilityChecked && !availableGroupIds.has(String(group.group_id));
            return (
              <div
                key={group.group_id}
                className={`bg-dark-900 rounded-[2rem] overflow-hidden border border-white/5 transition-all duration-500 flex flex-col relative ${
                  isRented
                    ? 'opacity-90'
                    : 'hover:border-primary-500/40 group hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(239,68,68,0.15)]'
                }`}
              >
                {isRented && (
                  <div className="absolute top-5 right-5 z-20 bg-red-600/90 backdrop-blur-md text-white text-xs font-extrabold px-4 py-1.5 rounded-full tracking-wider uppercase shadow-[0_0_15px_rgba(220,38,38,0.5)] border border-red-400/30">
                    KİRADA
                  </div>
                )}

                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-white/5 flex items-center justify-center p-8 backdrop-blur-sm">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-80 z-0"></div>
                  <img 
                    src={getCarImage(group.brand, group.type, group.image_path, group.group_name)} 
                    alt={group.group_name}
                    className={`relative z-10 w-full h-full object-contain drop-shadow-2xl ${
                      isRented ? 'grayscale-[25%]' : 'transition-transform duration-700 group-hover:scale-110'
                    }`}
                  />
                </div>

                {/* Content */}
                <div className="p-8 flex-grow flex flex-col">
                  <div className="mb-6">
                    <h3 className="text-3xl font-extrabold text-white mb-2">
                      {group.brand || group.type ? `${group.brand} ${group.type}` : group.group_name}
                    </h3>
                    <p className="text-gray-500 text-sm font-medium tracking-wide uppercase">
                      {group.brand || group.type ? group.group_name : 'BAKIMLI PREMIUM FİLO'}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-8">
                    <div className="flex items-center text-gray-300 text-sm font-medium">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10 group-hover:border-primary-500/30 transition-colors">
                        <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                      </div>
                      {group.transmission}
                    </div>
                    <div className="flex items-center text-gray-300 text-sm font-medium">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10 group-hover:border-primary-500/30 transition-colors">
                        <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                      </div>
                      {group.fuel}
                    </div>
                    <div className="flex items-center text-gray-300 text-sm font-medium">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10 group-hover:border-primary-500/30 transition-colors">
                        <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                      </div>
                      {group.chairs} Koltuk
                    </div>
                    <div className="flex items-center text-gray-300 text-sm font-medium">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10 group-hover:border-primary-500/30 transition-colors">
                        <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                      </div>
                      {group.big_bags} Bagaj
                    </div>
                  </div>

                  <div className="mt-auto">
                    {isRented ? (
                      <button
                        type="button"
                        disabled
                        className="w-full flex items-center justify-center bg-white/5 text-gray-500 font-bold py-4 rounded-xl border border-white/5 cursor-not-allowed select-none"
                      >
                        Kirada / Müsait Değil
                      </button>
                    ) : (
                      <Link 
                        href="/" 
                        className="w-full flex items-center justify-center bg-white/5 hover:bg-primary-600 text-white font-bold py-4 rounded-xl transition-all duration-300 border border-white/10 hover:border-transparent group-hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                      >
                        Tarih Seç ve Fiyat Gör
                        <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Always-Rented Showcase Cars */}
          {RESERVED_CARS.map((car) => (
            <div key={car.id} className="bg-dark-900 rounded-[2rem] overflow-hidden border border-white/5 opacity-90 flex flex-col relative">
              
              {/* Rented Badge */}
              <div className="absolute top-5 right-5 z-20 bg-red-600/90 backdrop-blur-md text-white text-xs font-extrabold px-4 py-1.5 rounded-full tracking-wider uppercase shadow-[0_0_15px_rgba(220,38,38,0.5)] border border-red-400/30">
                KİRADA
              </div>

              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-white/5 flex items-center justify-center p-8 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-85 z-0"></div>
                <img 
                  src={car.imagePath} 
                  alt={car.group_name}
                  className="relative z-10 w-full h-full object-contain drop-shadow-2xl grayscale-[25%]"
                />
              </div>

              {/* Content */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="mb-6 flex justify-between items-start gap-2">
                  <div>
                    <h3 className="text-3xl font-extrabold text-white mb-2">
                      {car.brand} {car.type}
                    </h3>
                    <p className="text-gray-500 text-sm font-medium tracking-wide uppercase">
                      {car.group_name}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-xs text-gray-400 block">Günlük</span>
                    <span className="text-lg font-extrabold text-primary-400">{formatTurkishPrice(car.dailyPrice)} TL</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-8">
                  <div className="flex items-center text-gray-300 text-sm font-medium">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                    </div>
                    {car.transmission}
                  </div>
                  <div className="flex items-center text-gray-300 text-sm font-medium">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                    </div>
                    {car.fuel}
                  </div>
                  <div className="flex items-center text-gray-300 text-sm font-medium">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                    </div>
                    {car.chairs} Koltuk
                  </div>
                  <div className="flex items-center text-gray-300 text-sm font-medium">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mr-3 border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                    </div>
                    {car.big_bags} Bagaj
                  </div>
                </div>

                <div className="mt-auto">
                  <button 
                    type="button"
                    disabled
                    className="w-full flex items-center justify-center bg-white/5 text-gray-500 font-bold py-4 rounded-xl border border-white/5 cursor-not-allowed select-none"
                  >
                    Kirada / Müsait Değil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
