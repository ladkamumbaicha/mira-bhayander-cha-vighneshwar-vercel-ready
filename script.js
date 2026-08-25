const nav=document.querySelector('nav');
document.querySelector('.hamb')?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

/* ---- EDIT THESE TWO VALUES WHEN THE OFFICIAL TIMES ARE CONFIRMED ---- */
const EVENTS={
  aagman:{title:"Mira-Bhayander Cha Vighneshwar — Aagman",date:"2026-08-30",time:"18:00",duration:120,desc:"Aagman — official time and route."},
  visarjan:{title:"Mira-Bhayander Cha Vighneshwar — Visarjan",date:"2026-09-06",time:"18:00",duration:180,desc:"Visarjan — official time and route."}
};
/* Dates above are placeholders until the official dates/times are supplied. */
function pretty(e){const d=new Date(`${e.date}T${e.time}:00`);return d.toLocaleString('en-IN',{weekday:'short',day:'2-digit',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true})}
for(const key of Object.keys(EVENTS)){
 const e=EVENTS[key];
 const date=document.getElementById(key+'-date'),desc=document.getElementById(key+'-desc');
 if(date) date.textContent=pretty(e); if(desc) desc.textContent=e.desc;
}
function icsDate(date,time){return date.replaceAll('-','')+'T'+time.replace(':','')+'00+0530'}
function downloadICS(e){
 const start=icsDate(e.date,e.time), d=new Date(`${e.date}T${e.time}:00+05:30`);
 const end=new Date(d.getTime()+e.duration*60000);
 const pad=n=>String(n).padStart(2,'0');
 const endStr=end.getFullYear()+pad(end.getMonth()+1)+pad(end.getDate())+'T'+pad(end.getHours())+pad(end.getMinutes())+'00+0530';
 const uid=crypto.randomUUID?.()||Date.now();
 const ics=`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Mira Bhayander Cha Vighneshwar//EN\r\nBEGIN:VEVENT\r\nUID:${uid}\r\nDTSTAMP:${start}\r\nDTSTART:${start}\r\nDTEND:${endStr}\r\nSUMMARY:${e.title}\r\nDESCRIPTION:${e.desc}\r\nLOCATION:Mira-Bhayander, Maharashtra, India\r\nBEGIN:VALARM\r\nTRIGGER:-PT60M\r\nACTION:DISPLAY\r\nDESCRIPTION:Reminder: ${e.title}\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR`;
 const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=e.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.ics';a.click();URL.revokeObjectURL(url);
}
document.querySelectorAll('.event-card').forEach(card=>card.querySelector('.calendar-btn')?.addEventListener('click',()=>downloadICS(EVENTS[card.dataset.event])));

/* Gallery: put official photos in /gallery/ and list them here. */
const galleryFiles=[
 "gallery/bappa-01.jpg","gallery/bappa-02.jpg","gallery/aagman-01.jpg",
 "gallery/darshan-01.jpg","gallery/utsav-01.jpg","gallery/visarjan-01.jpg"
];
const grid=document.getElementById('gallery-grid');
if(grid){
 let loaded=0;
 galleryFiles.forEach((src,i)=>{const img=new Image();img.onload=()=>{
  if(!loaded) grid.innerHTML='';
  loaded++;
  const item=document.createElement('div');item.className='gallery-item';
  item.innerHTML=`<img src="${src}" alt="Mira-Bhayander Cha Vighneshwar Ganpati photo"><div class="gallery-caption">Mira-Bhayander Cha Vighneshwar</div>`;
  grid.appendChild(item);
 };img.src=src;});
}

/* Free OpenStreetMap + Leaflet */
const mapEl=document.getElementById('map');
if(mapEl&&window.L){
 const lat=19.2952,lng=72.8544;
 const map=L.map('map',{scrollWheelZoom:false}).setView([lat,lng],13);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
 L.marker([lat,lng]).addTo(map).bindPopup('<b>मिरा-भाईंदरचा विघ्नेश्वर</b><br>Mira-Bhayander').openPopup();
 const dir=document.getElementById('dir');if(dir)dir.href=`https://www.openstreetmap.org/directions?from=&to=${lat}%2C${lng}`;
}
