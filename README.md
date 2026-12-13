# Current · coastal water quality

**Current** is the project. It has two parts:

- **Current beacon**: the physical device on the lifeguard tower.
- **Current app**: the mobile website the beacon's QR code opens.

This repo holds the process, research and prototypes for both. It started as "Ocean Water Quality Beacon" with an app called "Beach Water Check"; those names were replaced by Current on November 30, 2026.

The Current beacon is the physical device I'm building in Physical Computing. It gives the quick answer on the beach. The Current app explains it in more detail.

## Proposal

**Idea:** The Current beacon is a circular sign mounted on the back of a lifeguard tower, with a light ring and a dot-matrix text display: green GOOD, yellow CAUTION, red POOR, or grey NO DATA. A QR code under the beacon opens the Current app, a mobile website, which shows the same reading and explains why the beacon says it: the bacteria result, recent rain, when the water was last sampled, and what to do.

**Who it's for:** Swimmers and surfers already at the beach, deciding in a few seconds whether to go in. Also anyone who sees the beacon and wants to know what the color means.

**Core experience:**

![Storyboard: a surfer gets to the beach and checks the waves, reads the beacon on the back of the lifeguard tower, scans the QR code, watches the beacon and phone connect, then reads the detailed report](docs/images/storyboard.png)

The storyboard is exported from the Figma file, section **Storyboard · User journey**.

1. A surfer gets to the beach and checks the waves. The beacon is mounted on the back of the lifeguard tower.
2. Read the ring color, light rhythm and word.
3. Scan the QR code under the beacon with the phone camera. No app download or account.
4. A short animation plays while the reading loads.
5. Read the detailed report: the same status as the beacon, plus the reason, the numbers behind it and advice.

## Scope and plan

| Priority | What |
|---|---|
| **Must** | Show the same reading as the beacon, from the same data and with the same timestamp. |
| | Connect in one step: scan the QR code, and a web page opens. |
| | Go deeper than the color: the bacteria result against the safe limit, rainfall, sample date and source, and plain advice. |
| **Should** | A clear No data state: if a sample is missing or too old, show NO DATA and never a status color. |
| | "Last sampled" time shown up front, so people can judge how fresh the reading is. |
| | A short explanation of the science: what Enterococci is, why rain raises it, and where the safe limit comes from. |
| | Nearby beaches: the current status of other beacons, so someone can choose a better spot. |
| | An opening animation that links the phone to the beacon (this week's experiment). |
| **Nice** | Connect to a predictive water quality forecast API. |
| | Build my own API from tides, historical results, water testing, weather and rainfall. |
| | Alerts when a saved beach changes status. |

**Stopping point:** For one beach, scanning the beacon's QR code opens a working web page. It shows the beacon's current reading, with all four states and the reasons behind each.

**One possible cut:** Nearby beaches. The app would only show the beach the person scanned, which is enough to support the beacon.

**Map:**

```mermaid
flowchart LR
  D[(Water sampling data<br/>+ rain and weather)] --> B[Beacon<br/>Matrix Portal S3]
  B --> L[LED ring + dot-matrix word<br/>color, word, rhythm]
  Q[QR code under the beacon] --> W[Current app<br/>mobile website]
  D --> W
  W --> A[Opening animation<br/>in the map's sheet] --> R[Report]
  R -- pull down or X --> M[Beach map<br/>and Beaches list]
  M -- tap a beach --> P[Preview] -- pull up --> R
```

| | |
|---|---|
| **Components** | Beacon (LED ring, 64×64 LED matrix, Matrix Portal S3), QR code, web app (horseshoe gauge, status word, reason and advice, readings, source and test details) |
| **State and data** | Status (good, caution, poor or no data), Enterococci in MPN/100 mL, 24 h rainfall, sample ID and time, forecast note, and loading state (loading, still checking after 6 s, ready, failed → no data) |
| **Tools** | Figma (design system and mockups), HTML, CSS and canvas (prototype), Claude Code, Matrix Portal S3 firmware |
| **Resources** | Public beach water sampling results (exact source still to confirm), rain and weather data, and later a forecast model |

## Process and evidence

Design and mockup history: [docs/figma-mockup-process.md](docs/figma-mockup-process.md). Commits in this repo record each change from November 30, 2026 on.

### Small experiment: the opening animation

**Question:** Can the wait after scanning feel like the beacon and the phone talking to each other?

**Prediction:** A field of white dots that ripples out and becomes the horseshoe would read as the phone "finding" the beacon. Keeping every dot white until the data lands would stop anyone from mistaking the loading state for a reading.

**Setup:** I built an HTML and canvas prototype of the first screen, with controls for the reading (Good, Caution, Poor, No data), how long the data takes (instant, 1.5, 4 or 10 s) and playback speed. I compared versions side by side, measured how much the dots changed each frame at 60 fps to find hitches, and copied keyframes into Figma.

**Result:**

- The first version, one dot that pinged and then split into 28 dots that flew out to draw the horseshoe, felt busy. Dots flying out of the center read as decoration, not as a connection.
- Of five dot-field openings, I chose a ripple that grows into a ring. Its outer ring becomes the horseshoe, so the loading animation turns into the gauge with no handoff.
- A white trail laps the ring with "CHECKING WATER" until the data arrives. Only then does color fill in. With a 1.5 s load, the Caution reading lands at about 3.2 s.
- Smoothing passes cut the largest single-frame jump to a third of what it was.
- The status word is now drawn as round dots, like the beacon's LED panel, so the phone and the sign look related.

**Next decision:** Test with 3–5 people before explaining anything. Do they read the animation as the phone connecting to the beacon, and does it feel too slow? Then decide whether the beacon's own ring should play the same white chase while it fetches data.

**Still uncertain:**

- Whether people read the ripple as communication or just as decoration.
- Real load times on a beach phone connection.
- How the animation reads in direct sun.

### Experiment: a beach map in place of the Beaches list

**Question:** Could the Beaches tab be an interactive map instead of a plain list of other beaches? A map is more interesting to explore, and it could double as a home page.

**Setup:** The map (first `app/beach-map.html`, now the home page [app/index.html](app/index.html)) shows a satellite map of 10 Santa Monica Bay beaches, from Malibu Surfrider to Redondo. The style is borrowed from a transit app concept I used as inspiration: a satellite map, a frosted card for the tapped place, glowing status markers in frosted circles, and a list card at the bottom. I tested each version in Safari on the iPhone simulator and on my own phone over the local network before pushing.

**What it did on Dec 6, 2026** (the Dec 7 update below replaces the card and the separate report page):

- Each beach is a frosted circle with a glowing status light: green, yellow or red, or a hollow ring for no data.
- Tapping a marker, or a row in the list, grew the marker and opened a small frosted card with the status, the Enterococci number and one line of advice. The ↗ on the card opened the full report.
- The **Beaches** card at the bottom is one short scrolling list, three rows tall. The selected beach scrolls to the top row. The last two beaches can't scroll that far, so they keep their place.
- The map fills the screen. It zooms out only until the whole world fills the screen's height, and it scrolls endlessly sideways.
- Safari's strips at the top and bottom are filled with a dark navy taken from the ocean in the imagery, and the map fades into them with a frosted edge, so there is no hard line.
- One round button sits above the list on the right, placed like the buttons in Apple Maps. It frames the beaches from Will Rogers to Redondo. Zoom is by pinching, so there are no + and − buttons.
- The report's top-left button said **Map** and opened this page. The map's logo went back to the report.

**Decisions:**

- No bottom navigation bar, because it would fight Safari's toolbar at the bottom of the screen. The map uses the report's top bar instead.
- The Esri imagery credit is not shown on the map, by my choice. It is credited below instead.

### Update (Dec 7, 2026): the sheet holds the report

**Question:** Should a tapped beach open a floating card over the map, with the report on its own page, or should the Beaches sheet itself turn into the beach and hold the whole report, like a place in Apple Maps? I wanted one place for the whole app, because the report on a separate page felt disconnected from the map.

**Setup:** I built both versions into the map with a **Card / Sheet** toggle, so I could switch between them on my phone. For the sheet's small preview I compared options in two mockups, [app/process/mockup-sheet-preview.html](app/process/mockup-sheet-preview.html) and [app/process/mockup-preview-cues.html](app/process/mockup-preview-cues.html). The comparison page is kept as [app/process/card-vs-sheet.html](app/process/card-vs-sheet.html).

**Decisions:**

- **Sheet over Card.** The map is now the home page ([app/index.html](app/index.html)), and the old standalone report page is archived as [app/process/report-page.html](app/process/report-page.html). The report now lives in [app/report.html](app/report.html) and is only shown inside the sheet.
- **Preview: "A + Full report line".** My first preview had too little information, so everything in it looked too big next to the rest of the app. The chosen one matches the list's text sizes. It shows the name and distance, then a glass panel with the gauge (the dot-matrix status word inside), the reason, the advice and advisories, and a small "↑ Full report" line. I liked option A5 (a peek of the report below the preview) best visually, but it made the least sense: the report it showed was a fake placeholder, since pulling up swaps the whole sheet anyway.
- **The QR scan still gets the long opening animation.** The scan opens the map with your beacon's full report already pulled up, and the animation plays inside the sheet. Opening any other beach skips it.
- **The QR code has its own address; the plain address is the home screen.** The QR code opens `…/app/?scan=dockweiler`. The page removes `?scan=…` from the address bar straight away, so refreshing, or typing `…/app/`, opens the map with the whole bay and the Beaches list. Each future beacon can get its own `?scan=` link. This needed a new QR code: the new one is slightly denser (37 squares across instead of 33) and the old print sheet no longer opens the report.

**What it does now:**

- Tapping a beach turns the Beaches sheet into that beach's preview. Pulling it up (or tapping it, or the Full report line) opens the full report. The preview's gauge flies into the report's big gauge, fading to 30% on the way and back to full once the report is open.
- Pulling down, or tapping X, goes back. A full report closes like the list: once it's scrolled to the top, a downward swipe anywhere on it pulls the sheet down.
- The water-drop logo zooms out to the whole bay, like the target button.
- **Map** is highlighted only while the map is showing, not while a full report fills the sheet. Tapping it over a report closes the report.

**Still uncertain / gaps:**

- All beach results on the map are placeholders, and only Dockweiler is "your beacon". Every beach opens Dockweiler's full report for now.
- The preview's advice for Good, Poor and No data, and "No active advisories" on every beach, are placeholder wording.
- Distances are straight-line miles from Dockweiler, so Venice shows 4.4 mi here and 3.2 mi in the report's Nearby beaches list. One of them needs to change.
- The show-all view leaves Malibu just off the left edge.
- I chose Sheet without testing either version with anyone else. Do people find the Full report line or the pull-up, and does the map read as the home page?

## Handoff

**Source and version:**

- Live site (open on a phone): https://njm02.github.io/current-coastal-water-quality/app/
- Phone prototype for testing: [app/index.html](app/index.html), version of Dec 7, 2026. The beach map, opening on Dockweiler's full Caution report (advisories, today's report, latest lab sample, conditions, nearby beaches, history and sources) in the map's sheet, after the opening animation. The report itself is [app/report.html](app/report.html). Placeholder data only.
- Archived for reference: the Card vs Sheet comparison, [app/process/card-vs-sheet.html](app/process/card-vs-sheet.html) (live at https://njm02.github.io/current-coastal-water-quality/app/process/card-vs-sheet.html), and the standalone report page from Nov 30 to Dec 7, [app/process/report-page.html](app/process/report-page.html).
- Animation prototype with controls: [opening-animation.html](app/process/opening-animation.html), version of Nov 23, 2026.
- First version for comparison: [first-animation.html](app/process/first-animation.html).
- Design: [Figma file](https://www.figma.com/design/J1Pb5bsoBUaovTzt8HiuRx/Ocean-Water-Quality-Beacon), page Design System.
- Process notes: [figma-mockup-process.md](docs/figma-mockup-process.md).

### Run or inspect

- Phone prototype: open the live site on a phone at https://njm02.github.io/current-coastal-water-quality/app/, or scan [docs/prototype-qr.png](docs/prototype-qr.png) (hosted on GitHub Pages; it updates a minute or so after each push to `main`). Scanning opens Dockweiler's report with the opening animation; pull it down to see the map. Refreshing, or typing the address, opens the map instead; to replay the animation, open https://njm02.github.io/current-coastal-water-quality/app/?scan=dockweiler. It needs internet for the satellite tiles and the map code. On a computer, open the same link and narrow the window to phone width.
- Double-clicking `app/index.html` may not fully work: the map reaches into the report's frame (for the gauge's flight and the swipe-down), and some browsers, such as Chrome, block that for files opened from disk. I haven't checked this. A local server avoids it. To test on a phone before pushing, run one bound to the network (the `app-phone` entry in `.claude/launch.json`, port 8782) and open the computer's address on the same Wi-Fi.
- Download `opening-animation.html` (open the file on GitHub, then use the download button) and double-click it to open it in Chrome or Safari. Nothing to install; it needs internet only for fonts.
- Use **Current reading**, **Data arrives after** and **Playback** to replay each state. Drag the timeline to step through frames.
- `first-animation.html` opens the same way, for comparison.

**AI and source credits:**

- Claude (Claude Code) helped write the prototype code, build and edit Figma frames, run comparisons and edit copy, including this README. Design and direction choices were mine.
- Visual references: Ramin Nasibov (Aurevia, PRORS), Melody Ekbatani (Aeri), OEM (oem.care), plus two motion references (sonar rings to a dot ring, and a gauge filling as its number counts up).
- Fonts: Geist, Geist Mono and Doto from Google Fonts.
- Map imagery: Esri World Imagery (Imagery © Esri, Maxar, Earthstar Geographics). The credit is not shown on the map itself, by my choice; Esri's terms ask for it on the map, so this needs a decision before anything beyond a class prototype.
- Map code: Leaflet 1.9.4 (BSD 2-clause), loaded from the unpkg CDN.

**Privacy check:**

- No accounts, no location and no personal data. The QR code opens a fixed link for that beacon's beach (`?scan=dockweiler`); it names the beach, not the person.
- The prototype loads fonts from Google Fonts, which sends the visitor's IP address to Google. Hosting the fonts with the app would remove that.
- The beach map loads satellite tiles from Esri's servers and Leaflet from unpkg. Both receive the visitor's IP address, and Esri also sees which map areas are viewed. Since Dec 7 the map is the page the QR code opens, so every scan contacts both, not only people who tap **Map**.
- No analytics yet. If added later, keep them anonymous and say so on the About page.

**Accessibility check:**

- Done:
  - Status is never shown by color alone (word, gauge position and the beacon's light rhythm).
  - Main text meets 4.5:1 contrast.
  - Touch targets are 44 pt, including the map's show-all button. (The water-drop logo, now a button, is smaller: about 28 × 32 pt. Still to fix.)
  - The dot-matrix word has a text label for screen readers.
  - The animation is replaced by a simple crossfade when the phone's reduced-motion setting is on.
- Still to check:
  - A full VoiceOver pass.
  - Legibility in direct sun.
  - A color-blindness simulation, especially for the map markers, which show status by color only (the list and card show the word).
  - Whether the status word should grow with the phone's text size, since it's drawn rather than typed.
