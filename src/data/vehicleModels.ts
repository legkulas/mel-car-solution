/**
 * Comprehensive mapping of car makes to popular models in the Philippine automotive market.
 * Used for intelligent autocomplete suggestions during appointment booking.
 */
export const PHILIPPINE_VEHICLE_MODELS: Record<string, string[]> = {
  toyota: [
    'Vios',
    'Fortuner',
    'Innova',
    'Hilux',
    'Wigo',
    'Avanza',
    'Veloz',
    'Rush',
    'Raize',
    'Corolla Altis',
    'Corolla Cross',
    'Hiace',
    'Yaris Cross',
    'Camry',
    'Rav4',
    'Land Cruiser',
    'Land Cruiser Prado',
    'Alphard',
    'Lite Ace',
  ],
  mitsubishi: [
    'Montero Sport',
    'Mirage',
    'Mirage G4',
    'Xpander',
    'Xpander Cross',
    'Strada',
    'Triton',
    'L300',
    'Xforce',
    'Outlander',
    'Pajero',
    'Adventure',
  ],
  honda: [
    'City',
    'Civic',
    'CR-V',
    'BR-V',
    'Brio',
    'HR-V',
    'Jazz',
    'Accord',
    'Mobilio',
    'Odyssey',
  ],
  nissan: [
    'Navara',
    'Terra',
    'Almera',
    'Urvan',
    'Kicks e-POWER',
    'Patrol',
    'X-Trail',
    'Livina',
    'Sylphy',
    'Juke',
  ],
  isuzu: [
    'D-Max',
    'mu-X',
    'Crosswind',
    'Traviz',
    'Elf',
    'Forward',
    'Giga',
  ],
  ford: [
    'Ranger',
    'Ranger Raptor',
    'Everest',
    'Territory',
    'Explorer',
    'EcoSport',
    'Mustang',
    'Transit',
    'F-150',
  ],
  suzuki: [
    'Ertiga',
    'Ertiga Hybrid',
    'Swift',
    'Jimny',
    'Dzire',
    'S-Presso',
    'Celerio',
    'XL7',
    'APV',
    'Vitara',
    'Super Carry',
  ],
  hyundai: [
    'Tucson',
    'Santa Fe',
    'Staria',
    'Creta',
    'Stargazer',
    'Accent',
    'Elantra',
    'Custin',
    'Palisade',
    'Ioniq 5',
    'Ioniq 6',
    'H-100',
  ],
  kia: [
    'Stonic',
    'Seltos',
    'Carnival',
    'Soluto',
    'Sportage',
    'Sonet',
    'Picanto',
    'Sorento',
    'EV6',
    'K2500',
  ],
  geely: [
    'Coolray',
    'Okavango',
    'Azkarra',
    'Emgrand',
    'GX3 Pro',
    'Monjaro',
  ],
  mazda: [
    'Mazda 2',
    'Mazda 3',
    'Mazda 6',
    'CX-3',
    'CX-30',
    'CX-5',
    'CX-8',
    'CX-9',
    'CX-60',
    'BT-50',
    'MX-5 Miata',
  ],
  chevrolet: [
    'Trailblazer',
    'Colorado',
    'Tracker',
    'Trax',
    'Spark',
    'Suburban',
    'Tahoe',
  ],
  mg: [
    'MG 5',
    'MG ZS',
    'MG ZS EV',
    'MG GT',
    'MG HS',
    'MG 4 EV',
    'MG One',
  ],
  subaru: [
    'Forester',
    'XV',
    'Crosstrek',
    'Outback',
    'WRX',
    'BRZ',
  ],
  byd: [
    'Atto 3',
    'Dolphin',
    'Seal',
    'Sealion 6',
    'Han',
    'Tang',
  ],
  chery: [
    'Tiggo 2 Pro',
    'Tiggo 5X Pro',
    'Tiggo 7 Pro',
    'Tiggo 8 Pro',
  ],
};

/**
 * Filters vehicle models scoped to the specified make once the user
 * has typed at least 2 non-whitespace characters.
 *
 * @param make - The vehicle manufacturer brand (e.g. 'Toyota', 'Honda')
 * @param query - The model search term typed by the user
 * @returns Array of matching model name strings
 */
export function getMatchingVehicleModels(make: string, query: string): string[] {
  if (!make || !query) {
    return [];
  }

  const cleanQuery = query.trim().toLowerCase();
  if (cleanQuery.length < 2) {
    return [];
  }

  const normalizedMake = make.trim().toLowerCase();
  const models = PHILIPPINE_VEHICLE_MODELS[normalizedMake];

  if (!models || models.length === 0) {
    return [];
  }

  return models.filter((model) => {
    return model.toLowerCase().includes(cleanQuery);
  });
}
