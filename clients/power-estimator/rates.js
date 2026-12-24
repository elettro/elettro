/* EXAMPLE PRICES. Replace with real Neckermann Strom rates before this page goes public.
   Set isExample to false once the numbers are real: that removes the "Example price" labels. */
window.NS_RATES = {
  isExample: true,
  centPerKwh: 30.0,   // Arbeitspreis, ct/kWh incl. VAT
  basePerMonth: 12.0  // Grundpreis, EUR/month incl. VAT
};

/* Yearly use in kWh. Index 0 = 1 person ... index 4 = 5 or more people.
   Household averages: Stromspiegel 2025 (via ADAC, 1-4 people) and co2online (5 people). */
window.NS_USAGE = {
  house: { base: [1800, 2700, 3500, 3800, 4500], withHotWater: [2100, 3200, 4100, 4100, 6000] },
  flat:  { base: [1200, 1900, 2400, 2600, 3100], withHotWater: [1600, 2500, 3500, 4000, 5000] },
  ev: 2400,        // about 12,000 km a year at 20 kWh/100 km, all charged at home
  heatPump: 4500,  // about 130 m2 at 35 kWh/m2, hot water included
  aircon: 200,     // about 50 days a year at 4 kWh
  solar: -350      // own use from an 800 W balcony unit (Verbraucherzentrale NRW example)
};
