# Mira-Bhayander Cha Vighneshwar

A mobile-first, off-white glassmorphism Ganpati Utsav website.

## Stack

- Plain HTML/CSS/JavaScript
- Leaflet
- OpenStreetMap
- Google Calendar links
- Vercel static hosting

No Google Maps API key is required for the interactive map.

## Yearly editing

Edit only:

`config/festival.js`

Change:
- `year`
- `aagman.date`
- `aagman.time`
- `visarjan.date`
- `visarjan.time`
- `location.lat`
- `location.lng`
- `location.address`
- `location.mapsUrl`
- `gallery`

### Gallery

Put new photos in a year folder, for example:

`gallery/2027/`

Then list them in `config/festival.js`.

## Deploy to Vercel

Import this repository into Vercel.

This is a static site, so no build command is required.

Recommended:
- Framework: Other
- Build Command: empty
- Output Directory: `.`
- Install Command: empty

## Domain

`https://mirabhayanderchavighneshwar.cc.cd/`

The sitemap and robots file already use this domain.


## Hero logo update
The hero now uses the official mandal logo as a perfect circular floating logo.
The previous rectangular photo treatment and overlapping photo label have been removed.
