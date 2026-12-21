# Cold Plunge Log

## What it is

A small phone app for logging cold plunges, cold showers and lake dips. You type how long you stayed in and how cold the water was, and it graphs your sessions over time.

<p>
  <img src="screenshots/add.png" width="32%" alt="The Add screen: type of session, time in the cold, water temperature, feels-like temperature and an optional place">
  <img src="screenshots/graph.png" width="32%" alt="The Graph screen: three charts showing time in, water temperature and feels-like temperature for each session">
  <img src="screenshots/records.png" width="32%" alt="The Records list and a map of where the sessions happened">
</p>

The sessions in these pictures are invented.

- **Quick entry**: minutes, seconds and water temperature. There's no timer in it; your phone already has one.
- **Feels-like temperature**: filled in from the weather for where and when you got in. You can type over it.
- **Records**: a session counts as a record only if you've never stayed in that long in water that cold or colder.
- **Places**: tag a session with a spot and it shows up on a map.
- **Works with no signal**: it installs on your home screen and saves on the phone first.
- **Your data stays yours**: it lives on your phone and, if you want a backup, in a Google Sheet that you own. There is no account and no server in between.

**Want your own?** Follow [make-your-own.md](make-your-own.md). You get your own copy of the app at your own web address. No coding needed.

## Why I built it

I wanted to see how long I stay in, and how cold the water and the air were, graphed over time. I wanted logging a session to take a few seconds on my phone, and I wanted the numbers in a spreadsheet I own instead of in somebody else's app.

## What it's built with

- **One HTML file**, [site/index.html](site/index.html), with plain JavaScript and CSS. No framework and no build step.
- **A service worker**, [site/sw.js](site/sw.js), keeps the whole app on the phone so it opens offline.
- **Google Apps Script**, [google-sheet/Code.gs](google-sheet/Code.gs), is the optional backup: a short script inside your own Google Sheet that the app syncs with.
- **[Open-Meteo](https://open-meteo.com/)** for the feels-like temperature.
- **[Leaflet](https://leafletjs.com/)** and **[OpenStreetMap](https://www.openstreetmap.org/copyright)** for the maps.
- **[qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)** for the code that connects a second device.
- **The [National Park](https://nationalparktypeface.com/) typeface.**
- **[Netlify](https://www.netlify.com/)** for hosting.

Licenses for the libraries and the typeface are listed in [THIRD-PARTY.md](THIRD-PARTY.md).
