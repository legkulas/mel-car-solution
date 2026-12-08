import React from 'react';

interface CarBrand {
  name: string;
  popularModels: string;
}

const PHILIPPINE_BRANDS: CarBrand[] = [
  { name: 'TOYOTA', popularModels: 'Vios · Fortuner · Innova · Hilux' },
  { name: 'MITSUBISHI', popularModels: 'Mirage · Montero · Xpander' },
  { name: 'HONDA', popularModels: 'City · Civic · CR-V · BR-V' },
  { name: 'NISSAN', popularModels: 'Navara · Terra · Almera · Urvan' },
  { name: 'ISUZU', popularModels: 'D-Max · mu-X · Traviz' },
  { name: 'HYUNDAI', popularModels: 'Stargazer · Tucson · Accent' },
  { name: 'SUZUKI', popularModels: 'Ertiga · Jimny · Swift · Dzire' },
  { name: 'FORD', popularModels: 'Ranger · Everest · Territory' },
];

export default function BrandTicker() {
  return (
    <section
      aria-label="Supported vehicle manufacturers in the Philippines"
      className="bg-white border-y border-gray-200 py-6"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-[#f4581f] mb-4">
          Specialized in Japanese & Asian Fleet & Passenger Vehicles
        </p>

        {/* Brand Badges Grid / Scroll */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 items-center justify-items-center">
          {PHILIPPINE_BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="w-full text-center px-3 py-2.5 rounded-xl bg-[#f5f5f5] border border-gray-200 hover:border-[#fed5c2] hover:bg-[#fff3ed] transition-surface hover:-translate-y-0.5 group cursor-default"
            >
              <span className="block font-black text-xs sm:text-sm tracking-wider text-slate-800 group-hover:text-slate-950 transition-interactive">
                {brand.name}
              </span>
              <span className="block text-[10px] text-slate-500 group-hover:text-[#f4581f] font-medium truncate mt-0.5">
                {brand.popularModels}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
