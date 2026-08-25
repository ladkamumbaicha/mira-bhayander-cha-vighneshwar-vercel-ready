import {
  FESTIVAL
} from "./config/festival.js";


const $ = (id) =>
  document.getElementById(id);


/* =========================================
   DATE FORMAT
========================================= */

function dateText(
  date,
  time
) {

  return new Date(
    `${date}T${time}:00`
  ).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric"
    }
  );

}


/* =========================================
   TIME FORMAT
========================================= */

function timeText(
  date,
  time
) {

  return new Date(
    `${date}T${time}:00`
  ).toLocaleTimeString(
    "en-IN",
    {
      hour: "numeric",
      minute: "2-digit"
    }
  );

}


/* =========================================
   YEAR
========================================= */

$("year").textContent =
  FESTIVAL.year;


$("footerYear").textContent =
  FESTIVAL.year;


/* =========================================
   AAGMAN
========================================= */

$("aagmanDate").textContent =
  dateText(
    FESTIVAL.aagman.date,
    FESTIVAL.aagman.time
  );


$("aagmanTitle").textContent =
  FESTIVAL.aagman.title;


$("aagmanTime").textContent =
  `${timeText(
    FESTIVAL.aagman.date,
    FESTIVAL.aagman.time
  )} • ${FESTIVAL.aagman.description}`;


/* =========================================
   VISARJAN
========================================= */

$("visarjanDate").textContent =
  dateText(
    FESTIVAL.visarjan.date,
    FESTIVAL.visarjan.time
  );


$("visarjanTitle").textContent =
  FESTIVAL.visarjan.title;


$("visarjanTime").textContent =
  `${timeText(
    FESTIVAL.visarjan.date,
    FESTIVAL.visarjan.time
  )} • ${FESTIVAL.visarjan.description}`;


/* =========================================
   LOCATION TEXT
========================================= */

$("mapName").textContent =
  FESTIVAL.location.name;


$("mapAddress").textContent =
  FESTIVAL.location.address;


$("mapsLink").href =
  FESTIVAL.location.mapsUrl;


/* =========================================
   GOOGLE CALENDAR
========================================= */

function calendarUrl(event) {

  const start =
    new Date(
      `${event.date}T${event.time}:00`
    );


  const end =
    new Date(
      start.getTime()
      +
      60 * 60 * 1000
    );


  function formatDate(date) {

    return date
      .toISOString()
      .replace(
        /[-:]/g,
        ""
      )
      .replace(
        /\.\d{3}Z$/,
        "Z"
      );

  }


  const params =
    new URLSearchParams({

      action:
        "TEMPLATE",

      text:
        event.title,

      dates:
        `${formatDate(start)}/${formatDate(end)}`,

      details:
        `${event.description}\n\nhttps://mirabhayanderchavighneshwar.cc.cd/`,

      location:
        FESTIVAL.location.address

    });


  return (
    "https://calendar.google.com/calendar/render?"
    +
    params.toString()
  );

}


/* =========================================
   CALENDAR BUTTONS
========================================= */

document
  .querySelectorAll("[data-cal]")
  .forEach(
    button => {

      button.addEventListener(
        "click",
        () => {

          const event =
            button.dataset.cal === "aagman"
              ? FESTIVAL.aagman
              : FESTIVAL.visarjan;


          window.open(
            calendarUrl(event),
            "_blank",
            "noopener"
          );

        }
      );

    }
  );


/* =========================================
   GALLERY
========================================= */

if (
  FESTIVAL.gallery &&
  FESTIVAL.gallery.length
) {

  const gallery =
    $("galleryGrid");


  gallery.innerHTML = "";


  FESTIVAL.gallery
    .forEach(
      (
        source,
        index
      ) => {

        const image =
          document.createElement(
            "img"
          );


        image.src =
          source;


        image.alt =
          `Mira-Bhayander Cha Vighneshwar ${FESTIVAL.year} photo ${index + 1}`;


        image.loading =
          "lazy";


        gallery.appendChild(
          image
        );

      }
    );

}


/* =========================================
   FREE OPENSTREETMAP
========================================= */

function initializeFreeMap() {


  const position = [

    Number(
      FESTIVAL.location.lat
    ),

    Number(
      FESTIVAL.location.lng
    )

  ];


  const map =
    L.map(
      "freeMap",
      {

        zoomControl:
          true,

        scrollWheelZoom:
          true

      }
    )
    .setView(
      position,
      16
    );


  /* OpenStreetMap */

  L.tileLayer(

    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

    {

      maxZoom:
        19,

      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'

    }

  ).addTo(map);


  /* Custom Bappa marker */

  const icon =
    L.divIcon({

      className:
        "bappa-marker",

      html:
        `
        <div class="marker-pin">

          <span>
            ॐ
          </span>

        </div>
        `,

      iconSize:
        [44, 44],

      iconAnchor:
        [22, 44],

      popupAnchor:
        [0, -42]

    });


  /* Marker */

  const marker =
    L.marker(
      position,
      {
        icon
      }
    )
    .addTo(map);


  /* Popup */

  marker.bindPopup(

    `
    <div class="map-popup">

      <strong>
        ${FESTIVAL.location.name}
      </strong>

      <p>
        ${FESTIVAL.location.address}
      </p>

      <a
        href="${FESTIVAL.location.mapsUrl}"
        target="_blank"
        rel="noopener"
      >
        Open location ↗
      </a>

    </div>
    `

  );


  marker.openPopup();


  /* Fix map rendering */

  setTimeout(
    () => {

      map.invalidateSize();

    },
    300
  );

}


/* =========================================
   START MAP
========================================= */

if (

  typeof L !==
    "undefined"

  &&

  $("freeMap")

) {

  initializeFreeMap();

}