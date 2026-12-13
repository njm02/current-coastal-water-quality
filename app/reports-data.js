// Ten beach reports (Dec 8), used by the map (index.html), each beach's full report (report.html) and the review page
// (full-reports/index.html). ids match the ?scan= / ?beach= links. NOT live data: authored sample values, written to be realistic.
//
// Scenario (one shared storm, the same for every beach):
//   A small late-fall storm dropped about 0.3–0.6″ on Thursday Nov 27 and ended around 3 PM.
//   The report is Sunday-to-Monday morning, Nov 30 · 7:23 AM, about 64 hours later.
//   LA County issues a rain advisory for all beaches after 0.1″ or more; it lasts 72 hours after the rain,
//   so it ends today at 3 PM. What separates the beaches is how each one handles runoff:
//   creeks, storm drains, piers, lagoons and harbors hold bacteria for days; open surf beaches clear fast.
//
// Shared by every beach (bay-wide, so they barely differ):
//   UV index 3 (Moderate): late-November clear sky after a storm. The old template value of 7 is a summer number.
//   High tide 4.7 ft at 1:33 PM, low 0.2 ft at 8:49 PM: real NOAA prediction for Nov 30 2026, Santa Monica (9410840).
//   Wind light from the NE, air in the mid-50s °F at 7 AM, water 59–62 °F (warmer to the south).
// Varies by beach: rain total (more toward the Malibu hills), waves (south bay is more open to swell;
//   Malibu, the pier and King Harbor are sheltered), the lab sample, and which factors help or hurt.
//
// Rule (Dec 8): a lab sample over the safe limit of 104 always means Poor. Caution beaches sit just under it.
//
// effect: 'worse' | 'better' | 'none'  →  the arrow bubble on each tile
// history: day numbers with a lab test (0 = Nov 1, 29 = today, Nov 30), and which of those the prediction missed

window.REPORTS = [
  {
    id: 'malibu-surfrider', name: 'Malibu Surfrider', at: [34.0352, -118.6790],
    s: 'caution', g: .42, map: 'good',   // map: the status before Dec 8 (review page shows it as a change)
    reason: 'Malibu Lagoon is draining into the surf.',
    advisory: ['Rain advisory', 'ends 3:00 PM today'],
    rain: ['0.62″', 'worse', 'The rain filled <b>Malibu Lagoon</b>, which is now <b>draining into the surf.</b>'],
    waves: ['1-2', 'none', 'Small waves have <b>little effect</b> on bacteria levels today.'],
    uv: ['3', 'better', 'Winter sun <b>breaks down some bacteria</b> near the surface.'],
    tide: ['4.7', 'worse', 'The big drop after high tide <b>pulls lagoon water</b> along the beach.'],
    lab: { ent: 96, date: 'Nov 28 · 2 days ago', line: 'Just under the safe limit of 104.' },
    wind: '5 mph N', water: '59°F', air: '53°F',
    history: { tests: [2, 9, 16, 23, 27], miss: [9] },
    notes: [
      'Why Caution: Surfrider sits at the mouth of Malibu Lagoon (Malibu Creek). In dry months a sand berm closes the lagoon; a storm can open it, and the lagoon then drains bacteria-rich water straight onto the beach. It is a frequent Heal the Bay “Beach Bummer”.',
      'Why not Poor: the storm was small and 64 hours have passed, so the lab sample is just under the limit (96). Over 104 would make it Poor.',
      'Highest rain total of the ten: the Santa Monica Mountains catch more rain than the flat coast.',
      'Waves smallest here: Point Dume blocks most northwest swell from reaching Surfrider.',
    ],
  },
  {
    id: 'will-rogers', name: 'Will Rogers', at: [34.0360, -118.5395],
    s: 'good', g: .74, map: 'good',
    reason: 'Drains have stopped flowing; clean sample.',
    advisory: ['Rain advisory', 'ends 3:00 PM today'],
    rain: ['0.48″', 'none', 'The <b>canyon storm drains have stopped flowing</b> since the rain.'],
    waves: ['2-3', 'none', 'Waves have <b>little effect</b> on bacteria levels today.'],
    uv: ['3', 'better', 'Winter sun <b>breaks down some bacteria</b> near the surface.'],
    tide: ['4.7', 'none', 'The tide has <b>minimal effect</b> on bacteria levels today.'],
    lab: { ent: 31, date: 'Nov 28 · 2 days ago', line: 'Well below the safe limit of 104.' },
    wind: '6 mph NE', water: '60°F', air: '54°F',
    history: { tests: [2, 9, 16, 23, 27], miss: [] },
    notes: [
      'Why Good: this stretch of open beach at Temescal Canyon gets runoff from short canyon drains that flow for a day or so after a small storm and then stop. 64 hours later, with a clean sample, it rates Good.',
      'Lower end of Good (gauge .74) because it is still inside the rain-advisory window, and Santa Monica Canyon to the south has a history of wet-weather problems.',
    ],
  },
  {
    id: 'santa-monica-pier', name: 'Santa Monica Pier', at: [34.0080, -118.4995],
    s: 'poor', g: .12, map: 'poor',
    reason: 'Runoff and birds under the pier.',
    advisory: ['Bacteria warning', 'posted Nov 29'],
    rain: ['0.41″', 'worse', 'Runoff from the <b>Pico-Kenter storm drain</b> collects around the pier.'],
    waves: ['1-2', 'worse', 'Calm water under the pier <b>lets bacteria build up.</b>'],
    uv: ['3', 'none', 'Shade under the pier <b>blocks the sun</b> from clearing bacteria.'],
    tide: ['4.7', 'none', 'The tide has <b>minimal effect</b> on bacteria levels today.'],
    lab: { ent: 620, date: 'Nov 29 · Yesterday', line: 'About 6 times the safe limit of 104.' },
    wind: '6 mph NE', water: '60°F', air: '55°F',
    history: { tests: [1, 3, 8, 10, 15, 17, 22, 24, 28], miss: [10, 24] },
    notes: [
      'Why Poor: the pier is the bay’s best-known problem site (on Heal the Bay’s Beach Bummer list ten years running). Pilings shade the water, pigeons and gulls roost overhead, and waves can’t reach under the deck to flush it. Rain makes it worse.',
      'Tested twice a week in the history: LA County samples problem sites more often and re-tests after a bad result.',
      'Bacteria warning instead of rain advisory: the county posts a warning at sites with a sample over the state limit; it lasts until a clean re-test.',
    ],
  },
  {
    id: 'venice-beach', name: 'Venice Beach', at: [33.9852, -118.4755],
    s: 'caution', g: .48, map: 'caution',
    reason: 'Runoff from storm drains still clearing.',
    advisory: ['Rain advisory', 'ends 3:00 PM today'],
    rain: ['0.38″', 'worse', 'Runoff from the <b>Brooks Ave and Venice Pier drains</b> is still clearing.'],
    waves: ['2-3', 'worse', 'Waves can <b>stir up bacteria</b> from the sand.'],
    uv: ['3', 'better', 'Winter sun <b>breaks down some bacteria</b> near the surface.'],
    tide: ['4.7', 'none', 'The tide has <b>minimal effect</b> on bacteria levels today.'],
    lab: { ent: 88, date: 'Nov 28 · 2 days ago', line: 'Just under the safe limit of 104.' },
    wind: '7 mph NE', water: '60°F', air: '55°F',
    history: { tests: [2, 9, 16, 23, 27], miss: [16] },
    notes: [
      'Why Caution: several storm drains outlet across the beach (Brooks Avenue, Venice Pier at Washington Blvd). Dry-weather diversions handle normal flow but are bypassed in storms, so the beach is fine in dry weather and slow to recover after rain.',
      'Waves 2–3 ft: more open than the Santa Monica Pier area but still in the bay’s shadow from Point Dume.',
    ],
  },
  {
    id: 'playa-del-rey', name: 'Playa del Rey', at: [33.9585, -118.4560],
    s: 'poor', g: .18, map: 'poor',
    reason: 'Runoff from Ballona Creek.',
    advisory: ['Bacteria warning', 'posted Nov 29'],
    rain: ['0.36″', 'worse', '<b>Ballona Creek</b> is still carrying runoff from across its <b>huge watershed.</b>'],
    waves: ['2-3', 'none', 'Waves have <b>little effect</b> compared with the creek.'],
    uv: ['3', 'none', 'Winter sun <b>can’t keep up</b> with this much runoff.'],
    tide: ['4.7', 'worse', 'The falling tide this afternoon <b>pulls creek water</b> along the shore.'],
    lab: { ent: 2400, date: 'Nov 29 · Yesterday', line: 'More than 20 times the safe limit of 104.' },
    wind: '8 mph NE', water: '61°F', air: '55°F',
    history: { tests: [2, 9, 16, 23, 28], miss: [23] },
    notes: [
      'Why Poor: Ballona Creek drains about 130 square miles of the city (Hollywood, Culver City, Mid-City), all paved. Its mouth is beside Playa del Rey and the Marina del Rey channel. Even a small storm keeps it running for days, so this is the worst reading of the ten.',
      '2,400 MPN is a typical post-rain result near a big urban creek; the scale line maxes out at 200, so the marker sits at the far end.',
      'The miss on Nov 24 (day 23) is the kind of error a prediction makes before rain: dry-weather sample was high when the model expected clean.',
    ],
  },
  {
    id: 'dockweiler', name: 'Dockweiler Beach', at: [33.9300, -118.4385],
    s: 'caution', g: .55, map: 'caution',
    reason: 'Bacteria elevated after rain.',
    advisory: ['Rain advisory', 'ends 3:00 PM today'],
    rain: ['0.33″', 'worse', 'Recent <b>rain and runoff</b> from the Imperial Hwy drain are making the <b>water quality worse.</b>'],
    waves: ['3-4', 'worse', 'Bigger waves can <b>stir up bacteria</b> from the sand.'],
    uv: ['3', 'better', 'Winter sun <b>breaks down some bacteria</b> near the surface.'],
    tide: ['4.7', 'none', 'The tide has <b>minimal effect</b> on bacteria levels today.'],
    lab: { ent: 92, date: 'Nov 28 · 2 days ago', line: 'Just under the safe limit of 104.' },
    wind: '8 mph NE', water: '61°F', air: '56°F',
    history: { tests: [2, 6, 9, 13, 16, 20, 23, 27], miss: [13] },
    notes: [
      'Why Caution: open beach, but the Imperial Highway storm drain outlets here, and Ballona Creek’s plume can drift south from Playa del Rey after rain. A step better than Playa del Rey, a step worse than the open south-bay beaches.',
      'Sample lowered from the template’s 110 to 92: anything over 104 would make it Poor. The sample date moved from Nov 26 to Nov 28 so it falls after the storm.',
      'The Hyperion treatment plant’s outfall is 5 miles offshore and is not normally a factor at the beach.',
    ],
  },
  {
    id: 'el-segundo', name: 'El Segundo', at: [33.9085, -118.4262],
    s: 'caution', g: .60, map: 'nodata',
    reason: 'Older sample; runoff possible after rain.',
    advisory: ['Rain advisory', 'ends 3:00 PM today'],
    rain: ['0.30″', 'worse', 'Runoff from the <b>Grand Ave storm drain</b> may still be <b>reaching the water.</b>'],
    waves: ['3-4', 'worse', 'Bigger waves can <b>stir up bacteria</b> from the sand.'],
    uv: ['3', 'better', 'Winter sun <b>breaks down some bacteria</b> near the surface.'],
    tide: ['4.7', 'none', 'The tide has <b>minimal effect</b> on bacteria levels today.'],
    lab: { ent: 31, date: 'Nov 12 · 18 days ago', line: 'Older sample, so today’s rating leans on conditions.' },
    wind: '9 mph NE', water: '61°F', air: '56°F',
    history: { tests: [4, 11], miss: [] },
    notes: [
      'Why Caution: open coast between Dockweiler (Caution) and Manhattan (Good), with the Grand Avenue storm drain outlet nearby and about 0.3″ of rain. On conditions alone it would lean Good.',
      'Why not Good: the last lab sample is 18 days old and came before the storm, so the model has less to confirm with. With less certainty it rates one step cautious (gauge .60, the Good side of Caution).',
      'Was No data. “No data” is now kept for system problems only (beacon offline, data feed down), not for an old lab sample: rain, tide, waves and UV are still known every day, so the model can still predict.',
      'History: only two tests in November (not every beach is sampled weekly), so the 7-day view says “No lab tests in this time.”',
    ],
  },
  {
    id: 'manhattan-beach', name: 'Manhattan Beach', at: [33.8845, -118.4130],
    s: 'good', g: .84, map: 'good',
    reason: 'Clean sample; little runoff here.',
    advisory: ['Rain advisory', 'ends 3:00 PM today'],
    rain: ['0.28″', 'none', '<b>Few storm drains</b> empty onto this beach, so <b>little runoff</b> reaches the water.'],
    waves: ['3-4', 'better', 'Open surf <b>mixes in clean water</b> from offshore.'],
    uv: ['3', 'better', 'Winter sun <b>breaks down some bacteria</b> near the surface.'],
    tide: ['4.7', 'none', 'The tide has <b>minimal effect</b> on bacteria levels today.'],
    lab: { ent: 10, date: 'Nov 28 · 2 days ago', line: 'The lowest level the lab can measure.' },
    wind: '9 mph NE', water: '62°F', air: '57°F',
    history: { tests: [2, 9, 16, 23, 27], miss: [] },
    notes: [
      'Why Good: a long, straight, open beach with small drainage areas behind it and the city’s storm-drain filters. It is regularly an A on Heal the Bay’s report card, even after small storms.',
      '10 MPN is the lab’s reporting floor (results below it are written “<10”).',
    ],
  },
  {
    id: 'hermosa-beach', name: 'Hermosa Beach', at: [33.8620, -118.4020],
    s: 'good', g: .90, map: 'good',
    reason: 'Clean water, open surf.',
    advisory: ['Rain advisory', 'ends 3:00 PM today'],
    rain: ['0.27″', 'none', '<b>Little runoff</b> reaches this beach, and it <b>cleared quickly.</b>'],
    waves: ['3-4', 'better', 'Open surf <b>mixes in clean water</b> from offshore.'],
    uv: ['3', 'better', 'Winter sun <b>breaks down some bacteria</b> near the surface.'],
    tide: ['4.7', 'none', 'The tide has <b>minimal effect</b> on bacteria levels today.'],
    lab: { ent: 20, date: 'Nov 28 · 2 days ago', line: 'Well below the safe limit of 104.' },
    wind: '9 mph NE', water: '62°F', air: '57°F',
    history: { tests: [2, 9, 16, 23, 27], miss: [] },
    notes: [
      'Why Good: like Manhattan, open to the swell with little urban runoff. Highest gauge of the ten.',
      'Project Neptune, the nonprofit that publishes daily predictions for these beaches, is based here.',
    ],
  },
  {
    id: 'redondo-beach', name: 'Redondo Beach', at: [33.8430, -118.3960],
    s: 'caution', g: .60, map: 'caution',
    reason: 'Harbor water slow to clear after rain.',
    advisory: ['Rain advisory', 'ends 3:00 PM today'],
    rain: ['0.26″', 'worse', 'Runoff collects in <b>King Harbor</b>, where the water is <b>slow to flush.</b>'],
    waves: ['1-2', 'none', 'The <b>breakwater keeps waves small</b> near the harbor.'],
    uv: ['3', 'better', 'Winter sun <b>breaks down some bacteria</b> near the surface.'],
    tide: ['4.7', 'worse', 'The falling tide <b>carries harbor water</b> past the beach.'],
    lab: { ent: 85, date: 'Nov 28 · 2 days ago', line: 'Just under the safe limit of 104.' },
    wind: '7 mph NE', water: '62°F', air: '57°F',
    history: { tests: [2, 9, 16, 23, 27], miss: [9] },
    notes: [
      'Why Caution: the least rain of the ten, but King Harbor and the Redondo pier hold water in place, and the big tide swing today carries it out past the beach. The sample is just under the limit, so Caution leans toward Good (gauge .60).',
    ],
  },
];

window.ADVICE = { good: 'Good for swimming today.', caution: 'Wait 24–48 hours before swimming.',
  poor: 'Avoid swimming today.', nodata: 'Check the county site before swimming.' };
window.WORD = { good: 'Good', caution: 'Caution', poor: 'Poor', nodata: 'No data' };
