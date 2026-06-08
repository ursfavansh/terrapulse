/**
 * Carbon footprint calculation utilities.
 * Emission factors sourced from:
 *  - IPCC AR6 (2022) transport & energy
 *  - Our World in Data food emissions dataset
 *  - WRAP textile lifecycle analysis
 */

/** @typedef {{ car_km:number, flights:number, meat_days:number, local_food:number, electricity_kwh:number, renewable:number, new_clothes:number, electronics:number }} FootprintInput */

/**
 * Calculates annual carbon footprint in tonnes CO₂e.
 * @param {FootprintInput} v
 * @returns {{ transport:number, food:number, home:number, shopping:number, total:number }}
 */
export function calcFootprint(v) {
  // Transport
  const carKg     = (v.car_km       ?? 0) * 52  * 0.21;   // 0.21 kg CO₂e/km avg petrol
  const flightKg  = (v.flights      ?? 0)       * 255;    // 255 kg CO₂e/short-haul return avg

  // Food
  const meatKg    = (v.meat_days    ?? 0) * 52  * 1.5;    // 1.5 kg CO₂e/meal with meat
  const localSave = (v.local_food   ?? 0)       * -0.5;   // saves up to 50 kg CO₂e at 100%

  // Home energy
  const gridFactor = 0.233;                                 // UK/global avg kg CO₂e/kWh
  const renewablePct = (v.renewable ?? 0) / 100;
  const elecKg    = (v.electricity_kwh ?? 0) * 12 * gridFactor * (1 - renewablePct);

  // Shopping
  const clothesKg = (v.new_clothes  ?? 0) * 12 * 5.5;    // 5.5 kg CO₂e/clothing item avg
  const elecGoodsKg = (v.electronics ?? 0)     * 70;     // 70 kg CO₂e/device lifecycle avg

  const transport = Math.max((carKg + flightKg) / 1000, 0);
  const food      = Math.max((meatKg + localSave) / 1000, 0);
  const home      = Math.max(elecKg / 1000, 0);
  const shopping  = Math.max((clothesKg + elecGoodsKg) / 1000, 0);
  const total     = transport + food + home + shopping;

  return { transport, food, home, shopping, total };
}

/**
 * Returns grade info based on total tonnes.
 * @param {number} total
 */
export function getGrade(total) {
  if (total < 2)  return { label: 'Excellent', color: '#82C341', band: 'low' };
  if (total < 4)  return { label: 'Good',      color: '#A8D84A', band: 'low' };
  if (total < 7)  return { label: 'Moderate',  color: '#E8B84B', band: 'mid' };
  if (total < 11) return { label: 'High',      color: '#E8622A', band: 'high' };
  return              { label: 'Very high',  color: '#C0392B', band: 'high' };
}

/** Global reference benchmarks in tonnes CO₂e / person / year */
export const BENCHMARKS = {
  paris:  2.0,
  world:  4.7,
  eu:     7.9,
  india:  1.9,
  us:    14.5,
};

/**
 * Percentage position (0–100) of a value on a 0–16t scale for the progress bar.
 * @param {number} t
 */
export const toPct = (t) => Math.min((t / 16) * 100, 100);

/**
 * Sanitise a user text input — strip HTML tags.
 * @param {string} str
 * @returns {string}
 */
export function sanitiseInput(str) {
  return str.replace(/<[^>]*>/g, '').trim().slice(0, 500);
}
