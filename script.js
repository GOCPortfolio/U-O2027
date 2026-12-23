/* ============ EDIT ONLY THIS BLOCK ============ */
const CONFIG = {
  couple: {
    brideHero: 'Miracle', groomHero: 'Okenwa',
    hashtag: '#ExoticPair2026/2027',
    tagline: 'ExoticPair with love code, we both unlocked Excellent love and became rugged lovers.'
  },
  bride: { title: 'Miss', given: 'Utibeima', surname: 'David', parents: '' },   // e.g. 'Daughter of Mr & Mrs ...'
  groom: { title: 'Mr', given: 'Chukwuebuka', surname: 'Theophilus', parents: '' },
  event: {
    kind: 'Traditional Marriage',
    joinLine: 'Joyfully invite you to celebrate our union in marriage on',
    start: '2026-12-26T12:00:00+01:00', hours: 4,
    weddingStart: '2027-01-03T09:00:00+01:00',
    weddingDateLong: 'Sunday, 3rd January 2027',
    heroDates: ['Traditional · 26th December 2026', 'Wedding · 3rd January 2027'],
    dateLong: 'Saturday, 26th December 2026',
    timeLabel: '12:00 Noon',
    city: 'Etinan, Akwa Ibom State'
  },
  invitations: [  // one card each. Fill in the wedding details when confirmed.
    { theme: 'trad', title: 'Traditional Marriage', line: 'Joyfully invite you to our traditional marriage on',
      date: 'Saturday, 26th December 2026', time: '12:00 Noon', venue: 'St. John African Primary School, Etinan' },
    { theme: 'wed', title: 'Wedding', line: 'Joyfully invite you to celebrate our union in marriage on',
      date: 'Sunday, 3rd January 2027', time: '9:00 AM', venue: 'Refreshing Covenant Chapel, No. 12 Ekpan\'s Crescent, Nduetong Oku, off Ikpah Road, Uyo, Akwa Ibom State. Reception at the church auditorium.' }
  ],
  venues: [
    { label: 'Traditional Marriage', name: 'St. John African Primary School', address: 'Etinan, Akwa Ibom State',
      mapQuery: 'St. John African Primary School, Etinan, Akwa Ibom, Nigeria', mapsUrl: '' },
    { label: 'Wedding · 3rd January, 9:00 AM', name: 'Refreshing Covenant Chapel', address: 'No. 12 Ekpan\'s Crescent, Nduetong Oku, off Ikpah Road, Uyo, Akwa Ibom State.', mapQuery: "Refreshing Covenant Chapel, No. 12 Ekpan's Crescent, Nduetong Oku, Uyo, Akwa Ibom", mapsUrl: 'https://maps.app.goo.gl/tqYsczpJx4f8Gxay9' },
    { label: 'Wedding Reception', name: 'Church Auditorium', address: 'Refreshing Covenant Chapel, No. 12 Ekpan\'s Crescent, Nduetong Oku, off Ikpah Road, Uyo, Akwa Ibom State', mapQuery: "Refreshing Covenant Chapel, No. 12 Ekpan's Crescent, Nduetong Oku, Uyo, Akwa Ibom", mapsUrl: 'https://maps.app.goo.gl/tqYsczpJx4f8Gxay9' },
    { label: 'Free Transport · Traditional, 26th December', name: 'Available Motors', address: 'At the former Chinese company, Ikot Ekpene Road, by Ikot Ebido, before Itam flyover, Uyo, Akwa Ibom State. A vehicle provided by the couple will be waiting here.',
      mapQuery: 'Ikot Ebido, Ikot Ekpene Road, near Itam Flyover, Uyo, Akwa Ibom', mapsUrl: '' }
  ],
  colours: [
    { name: 'Burgundy', hex: '#800020' }, { name: 'Gold', hex: '#d38301', metallic: true },
    { name: 'Blush Pink', hex: '#e63b7a' }, { name: 'Emerald', hex: '#38571a' }, { name: 'Mint Green', hex: '#b1dd8b' }
  ],
  flowers: 'assets/florals-burgundy.webp',   // blue version: 'assets/florals.webp'
  slides: [
    { src: 'assets/photos/hero-1.webp', alt: 'Miracle and Okenwa embracing, in white and deep green' },
    { src: 'assets/photos/hero-2.webp', alt: 'Miracle and Okenwa smiling on the staircase in burgundy traditional attire' },
    { src: 'assets/photos/hero-3.webp', alt: 'Miracle and Okenwa sitting together on a staircase' }
  ],
  fatherOfDay: { label: 'Father of the Day', name: 'Mr. Emmanuel' },
  story: {
    intro: 'In a short while, God turned our online chats into a reality, and we became rugged lovers, in God’s perfect timing.',
    moments: [
      { label: 'Where it began', title: 'God’s Own Way', text: 'God just did it in His own way. DM us for more details.', photo: 'assets/photos/story-1.webp', w: 720, h: 773 },
      { label: 'A year apart', title: 'Distance Friendship', text: 'A year of distance friendship, and now married.', photo: 'assets/photos/story-2.webp', w: 720, h: 806 },
      { label: 'After few months', title: 'Here We Are', text: 'After a few months, here we are.', photo: 'assets/photos/story-3.webp', w: 720, h: 974 }
    ],
    closing: 'In God’s perfect timing.'
  },
  gallery: [  // [file number, width, height, caption]
    [1,852,1280,'Miracle and Okenwa in white and green'], [2,852,1280,'Hand in hand'], [3,852,1280,'Eyes only for each other'],
    [4,852,909,'Quiet conversation'], [5,852,1280,'Royalty among the palms'], [6,852,1280,'A graceful embrace'],
    [7,886,1280,'Side by side'], [8,852,1280,'Back to back'], [9,852,1280,'On the stairs'], [10,852,1280,'Double portrait'],
    [11,852,1280,'Walking into forever'], [12,852,1280,'The queen steps forward'], [13,852,1280,'Regal together'], [14,852,1280,'Our traditional look'],
    [15,852,1280,'Smiles on the stairs'],
    [16,956,1280,'Stepping out together'],
    [17,852,1280,'Okenwa, the groom'],
    [18,920,1280,'Royal on the staircase'],
    [19,852,1280,'By the window'],
    [20,852,1280,'Regal profile'],
    [21,852,1280,'A glance and a smile'],
    [22,852,1280,'Hand on arm'],
    [23,718,1080,'Match day love'], [24,724,1080,'Team us']
  ],
  videos: [
    { src: 'assets/video/v1.mp4', poster: 'assets/video/v1.webp', title: 'Getting ready' },
    { src: 'assets/video/v2.mp4', poster: 'assets/video/v2.webp', title: 'The bride in motion' },
    { src: 'assets/video/v3.mp4', poster: 'assets/video/v3.webp', title: 'Pure joy' }
  ],
  toast: [
    'To Miracle and Okenwa, joined by the hand of God,',
    'may your home be a house of prayer and laughter.',
    'May love be patient when days are long,',
    'and kind when words are few.',
    'What God has joined, may nothing put asunder.',
    'Raise your glasses: to a love in His perfect timing!'
  ],
  rsvp: {
    endpoint: 'https://script.google.com/macros/s/AKfycbzvJVAUsO3M0IXKF_G8dGZnothqOq4Dz1zZMyMt3CxHkMuZ0AVZxIbgFSyCPBMGEuo/exec',
    whatsapp: '2348027213268',
    call: '+2347037453009'
  },
  contacts: [
    { role: 'RSVP line 1', numbers: ['0802 721 3268', '0703 745 3009'] },
    { role: 'RSVP line 2', numbers: ['0901 345 7412', '0810 171 7055'] },
    { role: 'Bride · Miracle', numbers: ['0816 058 9585'] },
    { role: 'Groom · Okenwa', numbers: ['0806 541 5072'] }
  ],
  gift: {
    message: 'Your presence and prayers are the greatest gift. If you wish to bless us further, we will receive it with grateful hearts.',
    bank: 'Zenith Bank', number: '2121020941', name: 'Utibeima David'
  },
  faq: [
    { q: 'What should I wear?', a: 'Please dress in any of the colours of the day.', swatches: true },
    { q: 'Is there transport to the venue?', a: 'Yes. For the traditional marriage on 26th December, the couple is providing a vehicle from Uyo. It will be waiting at Available Motors, at the former Chinese company on Ikot Ekpene Road, by Ikot Ebido before Itam flyover. Please call an RSVP line to confirm the departure time.' },
    { q: 'How do I use my QR gate pass?', a: 'After you accept on the RSVP form, save your QR pass to your phone and show it at the entrance. Each pass is unique and covers the number of people and the days shown on it.' },
    { q: 'Is there parking?', a: 'Parking details are being confirmed. Please call an RSVP line before the day.' },
    { q: 'What about accommodation?', a: 'For help with places to stay, please call an RSVP line.' },
    { q: 'Who can I contact?', a: 'Mr. Emmanuel David, or call 0802 721 3268 / 0703 745 3009.' },
    { q: 'Who created this beautiful wedding website?', a: 'This website was proudly designed by G.O.C | Brand Strategist × AI, where we create beautiful, personalized digital wedding experiences.\nPlanning your wedding? Let’s create yours too!',
      link: { href: 'https://wa.me/2348027134537', text: 'Chat with us on WhatsApp (+2348027134537)' } }
  ],
  vendors: [
    ['Event Planner', 'Doris Idem'], ['MC', 'Prophetic MC aka Mr. IBU Junior'], ['Fashion Designer', 'Teddy Design'],
    ['Fashion Designer', 'Abbie’s Vogue'], ['Styles', 'Didee’s Place'], ['Hair', 'Rush Hair'], ['Make-up Artist', 'Elladear'],
    ['Accessories', 'Kemcy Touch'], ['Shoes & Purse', 'Kemsy Touch'], ['Décor', 'Ability Event'],
    ['Photography & Videography', 'Wide Angle'], ['Caterer', 'Amanam Catering'], ['Cake & Food', 'Peekaybee Peniel Concepts'],
    ['Content Creator', 'Gideon Effiong'], ['Guest Performance', 'Great Maxi'],
    ['Website Designer', 'G.O.C | Brand Strategist × AI']
  ],
  footer: { thanks: 'Thank you for being part of our story. We cannot wait to celebrate with you.', names: 'Miracle & Okenwa' },
  share: { message: 'You are invited to celebrate our union in marriage.', url: 'https://gocportfolio.github.io/U-O2027/' },
  music: 'assets/music.mp3',
  ics: 'miracle-and-okenwa-wedding.ics'
};
/* ============ NO NEED TO EDIT BELOW ============ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids); return n;
};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const guest = (new URLSearchParams(location.search).get('guest') || '').slice(0, 60);
const C = CONFIG;

$$('[data-cfg]').forEach(n => n.textContent = n.dataset.cfg.split('.').reduce((o, k) => o?.[k], C) ?? '');
$$('[data-floral]').forEach(i => i.src = C.flowers);

const swatches = () => C.colours.map(c => {
  const dot = el('i', { className: c.metallic ? 'metal' : '' }); dot.style.background = c.hex;
  return el('li', {}, dot, c.name);
});
$$('[data-swatches]').forEach(u => u.append(...swatches()));

/* ---- invitation cards ---- */
const p = (cls, text) => el('p', { className: cls }, text);
const floral = cls => el('img', { className: 'corner ' + cls, src: C.flowers, alt: '', loading: 'lazy', width: 520, height: 749 });
const person = x => [p('title', x.title), p('given', x.given), p('script surname', x.surname), p('parents', x.parents)];
$('#cards').append(...C.invitations.map(i => {
  const list = el('ul', { className: 'swatches' }, ...swatches());
  return el('article', { className: `card invite ${i.theme} reveal` }, floral('tl'), floral('br'),
    el('img', { className: 'rings', src: 'assets/rings.webp', alt: 'Two gold wedding rings with cream roses', width: 420, height: 312, loading: 'lazy' }),
    el('h2', { className: 'band' }, i.title), p('hash', C.couple.hashtag),
    p('label', 'With the consent and blessings of both families'),
    ...person(C.bride), p('amp big', '&'), ...person(C.groom),
    p('join', i.line), p('caps', i.date), p('caps', i.time), p('venue-line', i.venue),
    el('img', { className: 'swash', src: 'assets/swash.svg', alt: '', width: 220, height: 24 }),
    p('label', 'Colours of the Day'), list);
}));

$('#heroDates').append(...C.event.heroDates.map(d => el('p', { className: 'caps date' }, d)));

/* ---- hero slider ---- */
const slides = C.slides.map((s, i) => el('img', { className: 'slide' + (i ? '' : ' active'), alt: s.alt, width: 760, height: 1140, src: i ? '' : s.src }));
slides.forEach((s, i) => { if (i) s.removeAttribute('src'); });
$('#slides').append(...slides);
let cur = 0, timer, paused = reduced;
const load = i => { if (!slides[i].getAttribute('src')) slides[i].src = C.slides[i].src; };
const dots = C.slides.map((_, i) => el('button', { type: 'button', ariaLabel: `Show photo ${i + 1}`, onclick: () => { show(i); play(); } }));
$('#dots').append(...dots);
function show(i) {
  cur = i; load(i); load((i + 1) % slides.length);
  slides.forEach((s, n) => { s.classList.toggle('active', n === i); s.setAttribute('aria-hidden', n !== i); });
  dots.forEach((d, n) => d.setAttribute('aria-current', n === i));
}
function play() {
  clearInterval(timer);
  if (!paused) timer = setInterval(() => { if (!document.hidden) show((cur + 1) % slides.length); }, 5000);
  $('#pause').textContent = paused ? '▶' : '❚❚';
  $('#pause').setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
}
$('#pause').onclick = () => { paused = !paused; play(); };

/* ---- music ---- */
const audio = $('#music'), soundBtn = $('#sound');
let muted = store.get('muted') === '1';
const paintSound = () => { soundBtn.setAttribute('aria-pressed', muted); soundBtn.setAttribute('aria-label', muted ? 'Play music' : 'Mute music'); };
function startMusic() {
  if (muted) return;
  if (!audio.src) audio.src = C.music;
  audio.volume = 0;
  audio.play().then(() => {
    let v = 0; const f = setInterval(() => { v = Math.min(.7, v + .05); audio.volume = v; if (v >= .7) clearInterval(f); }, 120);
  }).catch(() => {});
}
soundBtn.onclick = () => {
  muted = audio.paused ? false : true;
  store.set('muted', muted ? '1' : '0'); paintSound();
  muted ? audio.pause() : startMusic();
};
paintSound();

/* ---- envelope intro ---- */
const intro = $('#intro'), main = $('#main');
let done = false;
function finishIntro() {
  if (done) return; done = true;
  document.documentElement.classList.remove('intro-on');
  intro.remove(); main.inert = false; main.focus({ preventScroll: true });
  show(0); play();
}
if (document.documentElement.classList.contains('intro-on')) {
  main.inert = true;
  if (guest) { $('#greet').textContent = `Dear ${guest}`; $('#greet').hidden = false; }
  $('#skip').onclick = () => { startMusic(); finishIntro(); };
  $('#seal').onclick = openEnvelope;
  $('#seal').focus({ preventScroll: true });
} else finishIntro();

function openEnvelope() {
  const seal = $('#seal'); if (seal.disabled) return; seal.disabled = true;
  startMusic();
  $('#hint').style.visibility = 'hidden';
  if (reduced || !intro.animate) {
    intro.style.transition = 'opacity .6s'; intro.style.opacity = 0; setTimeout(finishIntro, 600); return;
  }
  const at = (ms, fn) => setTimeout(() => { if (!done) fn(); }, ms);
  const go = (n, frames, duration, easing = 'ease') => n.animate(frames, { duration, easing, fill: 'forwards' });
  const stage = $('#stage'), flap = $('#flap'), card = $('#envCard');
  seal.animate([{ scale: 1 }, { scale: .88 }, { scale: 1 }], 250);
  at(250, () => {
    go($('.half.l', seal), [{}, { transform: 'translate(-35%,20%) rotate(-25deg)', opacity: 0 }], 650);
    go($('.half.r', seal), [{}, { transform: 'translate(35%,20%) rotate(25deg)', opacity: 0 }], 650);
    for (let i = 0; i < 18; i++) {
      const s = el('span', { className: 'spark' }), a = i / 18 * 6.28, d = 60 + Math.random() * 70;
      stage.append(s);
      go(s, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(.2)`, opacity: 0 }], 700, 'ease-out');
    }
  });
  at(550, () => {
    go($('.env-flowers'), [{ opacity: 1 }, { opacity: 0 }], 250);
    go(flap, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(180deg)' }], 800, 'ease-in-out');
  });
  at(950, () => flap.style.zIndex = 1);
  at(1350, () => go(card, [{ transform: 'none' }, { transform: 'translateY(-48%)' }], 800, 'cubic-bezier(.3,.7,.3,1)'));
  at(2200, () => {
    card.style.zIndex = 8;
    const r = card.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    const s = Math.min(innerWidth * .94 / w, innerHeight * .8 / h);
    const dy = innerHeight / 2 - (r.top + r.height / 2);
    go(card, [{ transform: 'translateY(-48%)' }, { transform: `translateY(calc(-48% + ${dy}px)) scale(${s})` }], 800, 'ease-in-out');
    $$('.part', stage).forEach(p => go(p, [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 45vh' }], 650, 'ease-in'));
  });
  at(3100, () => go(intro, [{ opacity: 1 }, { opacity: 0 }], 500));
  at(3600, finishIntro);
}

/* ---- countdown + calendar ---- */
const events = [
  { name: 'Traditional Marriage', start: new Date(C.event.start), place: `${C.venues[0].name}, ${C.venues[0].address}` },
  { name: 'Wedding', start: new Date(C.event.weddingStart), place: 'Refreshing Covenant Chapel, No. 12 Ekpan\'s Crescent, Nduetong Oku, off Ikpah Road, Uyo, Akwa Ibom State' }
];
events.forEach(e => e.end = new Date(+e.start + C.event.hours * 36e5));
const units = ['Days', 'Hours', 'Minutes', 'Seconds'].map(n => {
  const b = el('b'); $('#countdown').append(el('div', { className: 'unit' }, b, el('span', {}, n))); return b;
});
function tick() {
  const next = events.find(e => Date.now() < +e.end);
  const left = next ? next.start - Date.now() : 0;
  $('#countdown').hidden = left <= 0; $('#married').hidden = left > 0;
  $('#cd-for').textContent = next ? `to the ${next.name}` : '';
  if (left <= 0) { $('#married').textContent = next ? 'Today is the day!' : 'We are married!'; return; }
  const s = Math.floor(left / 1000);
  [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((v, i) => {
    const t = String(Math.floor(v)).padStart(2, '0'), b = units[i];
    if (b.textContent !== t) { b.textContent = t; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); }
  });
}
tick(); setInterval(tick, 1000);
const stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const title = e => `${C.footer.names}: ${e.name}`;
const details = `${C.share.message} ${C.share.url}`;
$('#gcal').append(...events.map(e => el('a', { className: 'btn', target: '_blank', rel: 'noopener',
  href: 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: title(e), dates: `${stamp(e.start)}/${stamp(e.end)}`, location: e.place, details }) },
  `Google Calendar: ${e.name}`)));
$('#ics').onclick = () => {
  const esc = s => s.replace(/([,;\\])/g, '\\$1');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GOC//Wedding//EN',
    ...events.flatMap((e, i) => ['BEGIN:VEVENT', `UID:uo-${i}-${stamp(e.start)}@gocportfolio`, `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(e.start)}`, `DTEND:${stamp(e.end)}`, `SUMMARY:${esc(title(e))}`, `LOCATION:${esc(e.place)}`, `DESCRIPTION:${esc(details)}`, 'END:VEVENT']),
    'END:VCALENDAR'].join('\r\n');
  const a = el('a', { href: URL.createObjectURL(new Blob([body], { type: 'text/calendar' })), download: C.ics });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};

/* ---- venues, story, toast, contacts, vendors ---- */
$('#venues').append(...C.venues.map(v => {
  const box = el('article', { className: 'card venue reveal' }, el('p', { className: 'label' }, v.label), el('h3', {}, v.name), el('p', {}, v.address));
  if (v.mapQuery || v.mapsUrl) {
    const q = encodeURIComponent(v.mapQuery);
    const link = (text, href, cls) => el('a', { className: 'btn ' + cls, href, target: '_blank', rel: 'noopener' }, text);
    box.append(el('div', { className: 'btns' },
      link('Open in Google Maps', v.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`, ''),
      link('Get directions', v.mapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${q}`, 'ghost')));
  }
  return box;
}));
$('#timeline').append(...C.story.moments.map(m => el('li', { className: 'reveal' },
  el('img', { src: m.photo, alt: `${m.title}: Miracle and Okenwa`, width: m.w, height: m.h, loading: 'lazy' }),
  el('p', { className: 'label' }, m.label), el('h3', {}, m.title), el('p', {}, m.text))));
C.toast.forEach((t, i) => $('#toastLines').append(el('p', { className: i === C.toast.length - 1 ? 'last' : '' }, t)));
C.contacts.forEach(c => $('#contacts').append(el('dt', {}, c.role),
  el('dd', {}, ...c.numbers.map(n => el('a', { href: 'tel:+234' + n.replace(/\D/g, '').slice(1) }, n)))));
$('#vendors').append(...C.vendors.map(([r, n]) => el('div', { className: 'reveal' }, el('dt', {}, r), el('dd', {}, n))));

/* ---- gallery + lightbox ---- */
const num = n => String(n).padStart(2, '0');
const lb = $('#lightbox'), lbImg = $('#lbImg');
let at = 0, opener, downX = null;
C.gallery.forEach(([n, w, h, cap], i) => $('#gallery').append(el('button', { type: 'button', className: 'reveal', ariaLabel: `Open photo: ${cap}`, onclick: e => openLb(i, e.currentTarget) },
  el('img', { src: `assets/photos/g${num(n)}-sm.webp`, alt: cap, loading: 'lazy', width: w, height: h }))));
function paint(i) {
  at = (i + C.gallery.length) % C.gallery.length;
  const [n, , , cap] = C.gallery[at];
  lbImg.src = `assets/photos/g${num(n)}.webp`; lbImg.alt = cap;
  $('#lbCap').textContent = cap; $('#lbCount').textContent = `· ${at + 1} / ${C.gallery.length}`;
}
function openLb(i, from) { opener = from; paint(i); lb.hidden = false; main.inert = true; document.body.style.overflow = 'hidden'; $('.lb-close').focus(); }
function closeLb() { lb.hidden = true; main.inert = false; document.body.style.overflow = ''; opener?.focus(); }
$('.lb-close').onclick = closeLb;
$('.lb-prev').onclick = () => paint(at - 1);
$('.lb-next').onclick = () => paint(at + 1);
lb.addEventListener('pointerdown', e => downX = e.clientX);
lb.addEventListener('pointerup', e => { if (downX !== null && Math.abs(e.clientX - downX) > 50) paint(at + (e.clientX < downX ? 1 : -1)); downX = null; });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') paint(at - 1);
  if (e.key === 'ArrowRight') paint(at + 1);
  if (e.key === 'Tab') {
    const f = $$('button', lb), i = f.indexOf(document.activeElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});

/* ---- videos: one at a time, background music steps aside ---- */
let resumeMusic = false;
$('#videos').append(...C.videos.map(v => {
  const vid = el('video', { src: v.src, poster: v.poster, controls: true, playsInline: true, preload: 'none', width: 480, height: 832 });
  vid.setAttribute('aria-label', v.title);
  vid.addEventListener('play', () => {
    $$('#videos video').forEach(o => o !== vid && o.pause());
    if (!audio.paused) { resumeMusic = true; audio.pause(); }
  });
  const back = () => setTimeout(() => {
    if (resumeMusic && !muted && $$('#videos video').every(o => o.paused)) { resumeMusic = false; audio.play().catch(() => {}); }
  }, 100);
  vid.addEventListener('pause', back); vid.addEventListener('ended', back);
  return el('figure', { className: 'reveal' }, vid, el('figcaption', {}, v.title));
}));

/* ---- FAQ ---- */
C.faq.forEach((f, i) => {
  const inner = el('div', {}, f.a);
  if (f.swatches) inner.append(el('ul', { className: 'swatches' }, ...swatches()));
  if (f.link) inner.append('\n', el('a', { href: f.link.href, target: '_blank', rel: 'noopener' }, f.link.text));
  const panel = el('div', { className: 'answer', id: 'a' + i }, inner);
  const b = el('button', { type: 'button' }, f.q);
  b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'a' + i);
  b.onclick = () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    $$('#faq .q').forEach(q => { $('button', q).setAttribute('aria-expanded', 'false'); const a = $('.answer', q); a.style.height = '0'; a.style.visibility = 'hidden'; });
    if (open) { b.setAttribute('aria-expanded', 'true'); panel.style.height = inner.offsetHeight + 'px'; panel.style.visibility = 'visible'; }
  };
  $('#faq').append(el('div', { className: 'q' }, b, panel));
});

/* ---- copy, share, contact links ---- */
let toastTimer;
function toast(msg) {
  const t = $('#toastMsg'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}
$('#copy').onclick = async () => {
  try { await navigator.clipboard.writeText(C.gift.number); }
  catch {
    const t = el('textarea', { value: C.gift.number }); document.body.append(t); t.select();
    const ok = document.execCommand('copy'); t.remove();
    if (!ok) return toast('Please copy the number by hand');
  }
  toast('Account number copied');
};
$('#share').href = 'https://wa.me/?text=' + encodeURIComponent(`${C.share.message} ${C.share.url}`);
$('#call').href = 'tel:' + C.rsvp.call;

/* ---- RSVP + QR gate pass ---- */
const form = $('#form'), result = $('#result');
if (guest) form.elements.name.value = guest;
const daysText = d => d === 'Both' ? 'the traditional marriage (26th December) and the wedding (3rd January)'
  : d === 'Wedding' ? 'the wedding on 3rd January 2027' : 'the traditional marriage on 26th December 2026';
function waLink() {
  const f = form.elements;
  const att = f.attending.value === 'Yes' ? 'I joyfully accept' : f.attending.value === 'No' ? 'I regretfully decline' : 'I would like to RSVP';
  $('#wa').href = `https://wa.me/${C.rsvp.whatsapp}?text=` + encodeURIComponent(
    `Hello, this is ${f.name.value.trim() || '(my name)'}. ${att} for ${C.footer.names}: ${daysText(f.days.value)}.` + (f.attending.value === 'No' ? '' : ` Number of guests: ${f.guests.value}.`));
}
form.addEventListener('input', waLink); form.addEventListener('change', waLink); waLink();

function newCode() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return 'UO-' + [...crypto.getRandomValues(new Uint8Array(8))].map(n => abc[n % 32]).join('');
}
const daysLabel = d => d === 'Both' ? '26 Dec 2026 & 3 Jan 2027' : d === 'Wedding' ? 'Wedding · 3 Jan 2027 · 9:00 AM' : 'Traditional · 26 Dec 2026 · 12 Noon';
function drawPass(p) {
  const cv = el('canvas', { width: 720, height: 1100 }), x = cv.getContext('2d');
  x.fillStyle = '#fdf8ee'; x.fillRect(0, 0, 720, 1100);
  x.fillStyle = '#3f0917'; x.fillRect(0, 0, 720, 230);
  x.strokeStyle = '#d38301'; x.lineWidth = 3; x.strokeRect(18, 18, 684, 1064);
  x.textAlign = 'center';
  const line = (t, y, size, colour, bold = '') => {
    x.fillStyle = colour;
    do x.font = `${bold} ${size}px Georgia, serif`; while (x.measureText(t).width > 640 && --size > 14);
    x.fillText(t, 360, y);
  };
  line('GATE PASS', 80, 30, '#f3d48c', 'bold');
  line(C.footer.names, 145, 54, '#fdf8ee', 'italic');
  line(daysLabel(p.days), 197, 24, '#f3d48c');
  const q = qrcode(0, 'M'); q.addData(`${C.rsvp.endpoint}?code=${p.code}`); q.make();
  const n = q.getModuleCount(), cell = Math.floor(520 / n), size = cell * n, ox = (720 - size) / 2, oy = 290;
  x.fillStyle = '#fff'; x.fillRect(ox - 32, oy - 32, size + 64, size + 64);
  x.fillStyle = '#000';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect(ox + c * cell, oy + r * cell, cell, cell);
  line(p.name, 900, 42, '#3f0917', 'bold');
  line(`Admits ${p.guests}`, 955, 34, '#855000');
  line(p.code, 1010, 32, '#33170f', 'bold');
  line('Show this at the entrance', 1055, 22, '#33170f', 'italic');
  return cv.toDataURL('image/png');
}
function showPass(p, heading) {
  const url = drawPass(p);
  result.innerHTML = '<svg class="check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 15-17"/></svg>';
  result.append(el('h3', {}, heading),
    el('img', { className: 'pass', src: url, width: 720, height: 1100, alt: `Gate pass for ${p.name}, admits ${p.guests}, code ${p.code}` }),
    el('a', { className: 'btn', href: url, download: `gate-pass-${p.code}.png` }, 'Save my gate pass'),
    el('p', {}, 'Save it or take a screenshot. You will need it on the day.'));
}
let saved = null;
try { saved = JSON.parse(store.get('pass')); } catch {}
if (saved?.code) {
  $('#showPass').hidden = false;
  $('#showPass').onclick = () => { showPass(saved, 'Your gate pass'); result.scrollIntoView(); };
}

let pending = null;
form.addEventListener('submit', async e => {
  e.preventDefault();
  const f = form.elements;
  const d = { name: f.name.value.trim(), phone: f.phone.value.trim(), attending: f.attending.value, guests: f.guests.value, days: f.days.value, message: f.message.value.trim(), website: f.website.value };
  const errors = {
    name: d.name.length < 2 ? 'Please enter your name.' : '',
    phone: d.phone.replace(/\D/g, '').length < 7 ? 'Please enter a valid phone number.' : '',
    attending: d.attending ? '' : 'Please choose one.'
  };
  Object.entries(errors).forEach(([k, v]) => {
    $('#e-' + k).textContent = v;
    if (f[k].setAttribute) f[k].setAttribute('aria-invalid', !!v);
  });
  const bad = Object.keys(errors).find(k => errors[k]);
  if (bad) return (f[bad][0] || f[bad]).focus();
  if (!C.rsvp.endpoint) { result.textContent = 'Online RSVP is not ready yet. Please use WhatsApp or Call below.'; return; }
  // keep the same code if the guest retries, so one person never gets two rows
  const key = d.name + '|' + d.phone;
  if (pending?.key !== key) pending = { key, code: newCode() };
  d.code = pending.code;
  const btn = $('#send'); btn.disabled = true; btn.textContent = 'Sending…'; result.textContent = '';
  const abort = new AbortController(), t = setTimeout(() => abort.abort(), 25000);
  try {
    const res = await fetch(C.rsvp.endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), signal: abort.signal });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error);
    if (d.attending === 'Yes') {
      saved = { code: out.code, name: d.name, guests: out.guests || d.guests, days: out.days || d.days };
      store.set('pass', JSON.stringify(saved));
      showPass(saved, 'Thank you! We have saved your place.');
    } else result.textContent = 'Thank you for letting us know. You will be missed.';
    form.hidden = true; $('#showPass').hidden = true; result.focus();
  } catch {
    result.textContent = 'We could not confirm your RSVP. Please try again, or use WhatsApp or Call below.';
  } finally { clearTimeout(t); btn.disabled = false; btn.textContent = 'Send RSVP'; }
});

/* ---- reveal on scroll ---- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
  $$('.reveal').forEach(n => io.observe(n));
} else $$('.reveal').forEach(n => n.classList.add('in'));
