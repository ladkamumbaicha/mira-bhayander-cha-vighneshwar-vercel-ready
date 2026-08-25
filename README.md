# Mira-Bhayander Cha Vighneshwar

Official Mira-Bhayander Cha Vighneshwar Ganpati Utsav website.

## Features

- Premium responsive design
- Marathi + English
- Free OpenStreetMap
- Leaflet interactive map
- Custom Bappa map marker
- Aagman date
- Aagman time
- Visarjan date
- Visarjan time
- Google Calendar buttons
- Instagram profile
- Photo gallery
- SEO meta tags
- robots.txt
- sitemap.xml
- Vercel ready
- Easy yearly editing

## Map

Google Maps API is NOT required.

The interactive map uses:

Leaflet

+

OpenStreetMap

## Change festival year

Open:

config/festival.js

Change:

year: 2027

Then update:

aagman.date

aagman.time

visarjan.date

visarjan.time

## Change location

Edit:

lat

lng

address

mapsUrl

## Add gallery photos

Put images inside:

gallery/2026/

Then edit:

config/festival.js

Example:

gallery: [
  "./gallery/2026/photo1.jpg",
  "./gallery/2026/photo2.jpg",
  "./gallery/2026/photo3.jpg"
]

## Vercel

This is a static website.

No build command is required.

Upload the project to GitHub and import the repository into Vercel.

Domain:

https://mirabhayanderchavighneshwar.cc.cd/