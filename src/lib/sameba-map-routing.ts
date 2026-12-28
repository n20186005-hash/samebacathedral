import type { ALL_LOCALES } from '@/lib/locale-routing';

export type MapLocale = (typeof ALL_LOCALES)[number];
export const samebaMapPath = '/sameba-map-itinerary/';

export const samebaMapLinks: Record<MapLocale, string> = {
  "ka": "სამების ტაძრის ხუთი მარშრუტი",
  "en": "Five routes from Sameba Cathedral",
  "ru": "Пять маршрутов от собора Самеба",
  "tr": "Sameba Katedrali’nden beş rota",
  "zh-Hans": "萨梅巴主教座堂五条地图路线",
  "zh-Hant": "薩梅巴主教座堂五條地圖路線"
};
