/* ══ Campuses ════════════════════════════════════════════════
   Universities where a campus Digital Strategy team is named in our
   reports (2022 to Sep 2026). The reports count 29 teams but do not list
   them all, so this is the named set, not the full one. Add a campus
   here and it appears on the campus movement map.
   Coordinates are the city, to two decimals. */

export type Campus = { name: string; city: string; lat: number; lon: number };

export const campuses: Campus[] = [
  { name: "Addis Ababa University", city: "Addis Ababa", lat: 9.03, lon: 38.74 },
  { name: "Adama Science and Technology University", city: "Adama", lat: 8.54, lon: 39.27 },
  { name: "Hawassa University", city: "Hawassa", lat: 7.06, lon: 38.48 },
  { name: "Bahir Dar University", city: "Bahir Dar", lat: 11.59, lon: 37.39 },
  { name: "University of Gondar", city: "Gondar", lat: 12.6, lon: 37.47 },
  { name: "Arba Minch University", city: "Arba Minch", lat: 6.03, lon: 37.55 },
  { name: "Madda Walabu University", city: "Goba", lat: 7.01, lon: 39.98 },
  { name: "Injibara University", city: "Injibara", lat: 10.95, lon: 36.93 },
  { name: "Debre Tabor University", city: "Debre Tabor", lat: 11.85, lon: 38.02 },
  { name: "Jimma University", city: "Jimma", lat: 7.67, lon: 36.83 },
  { name: "Ambo University", city: "Ambo", lat: 8.98, lon: 37.85 },
  { name: "Wachemo University", city: "Hossana", lat: 7.55, lon: 37.85 },
  { name: "Wolkite University", city: "Welkite", lat: 8.29, lon: 37.78 },
  { name: "Haramaya University", city: "Haramaya", lat: 9.4, lon: 42.02 },
  { name: "Dire Dawa University", city: "Dire Dawa", lat: 9.6, lon: 41.85 },
  { name: "Dilla University", city: "Dilla", lat: 6.41, lon: 38.31 },
  { name: "Mettu University", city: "Metu", lat: 8.3, lon: 35.58 },
  { name: "Arsi Negele campus", city: "Arsi Negele", lat: 7.35, lon: 38.66 },
];
