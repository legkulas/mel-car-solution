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
      className="motix-ticker-section"
    >
      <div className="motix-ticker-container">
        <p className="motix-ticker-title">
          Specialized in Japanese & Asian Fleet & Passenger Vehicles
        </p>

        {/* Brand Badges Grid / Scroll */}
        <div className="motix-ticker-grid">
          {PHILIPPINE_BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="motix-ticker-card group"
            >
              <span className="motix-ticker-brand-name">
                {brand.name}
              </span>
              <span className="motix-ticker-brand-models">
                {brand.popularModels}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
