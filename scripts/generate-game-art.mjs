import { mkdir, writeFile } from 'node:fs/promises';

const root = new URL('../public/images/games/', import.meta.url);
const newsRoot = new URL('../public/images/news/', import.meta.url);
const games = [
  { id: 'neon-abyss', title: 'Neon Abyss', colors: ['#ffbf3f', '#ff5d43', '#a629be'], type: 'city' },
  { id: 'wild-frontier', title: 'Wild Frontier', colors: ['#e1bd80', '#849d67', '#2f6260'], type: 'frontier' },
  { id: 'starfall-protocol', title: 'Starfall Protocol', colors: ['#5b67df', '#8e38bc', '#f05b89'], type: 'space' },
  { id: 'iron-kingdom', title: 'Iron Kingdom', colors: ['#e9b46b', '#a65b48', '#473b55'], type: 'kingdom' },
  { id: 'drift-city', title: 'Drift City', colors: ['#fc5368', '#8c419f', '#354c9b'], type: 'racing' },
  { id: 'deep-echo', title: 'Deep Echo', colors: ['#72d5c9', '#387eac', '#293865'], type: 'ocean' },
  { id: 'lunar-legacy', title: 'Lunar Legacy', colors: ['#a69af3', '#d583ae', '#e7aa7b'], type: 'moon' },
  { id: 'grid-breaker', title: 'Gridbreaker', colors: ['#f2744d', '#bc426d', '#4b428d'], type: 'arena' },
];

const rect = (x, y, width, height, fill, rx = 0, opacity = 1) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="${fill}" opacity="${opacity}"/>`;
const circle = (cx, cy, r, fill, opacity = 1) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="${opacity}"/>`;
const polygon = (points, fill, opacity = 1) => `<polygon points="${points}" fill="${fill}" opacity="${opacity}"/>`;

function makeScene(game, scene) {
  const [light, mid, deep] = game.colors;
  const offset = scene * 37;
  const stars = Array.from({ length: 42 }, (_, i) => circle((i * 193 + offset * 3) % 1200, (i * 89 + scene * 41) % 390, i % 7 === 0 ? 2 : 1, '#fff', .3 + (i % 5) * .1)).join('');
  const skyline = Array.from({ length: 15 }, (_, i) => {
    const x = i * 86 - 18 + scene * 17;
    const h = 100 + ((i * 47 + scene * 23) % 190);
    return `${rect(x, 500 - h, 75, h, i % 2 ? '#202334' : '#171d2d', 4)}${Array.from({ length: 5 }, (_, j) => rect(x + 10 + (j % 2) * 28, 520 - h + Math.floor(j / 2) * 38, 9, 15, light, 2, .75)).join('')}`;
  }).join('');
  const mountains = `<path d="M0 465 160 280 282 418 440 224 610 435 770 290 920 430 1080 250 1200 390V675H0Z" fill="#253646"/><path d="M0 520 230 370 400 498 620 335 790 505 1010 360 1200 480V675H0Z" fill="${deep}" opacity=".8"/>`;
  const city = `${skyline}<path d="M0 560H1200L1000 675H200Z" fill="#111521"/><path d="M580 560 480 675M620 560 720 675" stroke="${light}" stroke-width="5" opacity=".8"/>${[0,1,2,3,4,5].map(i => rect(220 + i * 138, 588 + (i % 2) * 32, 54, 4, i % 2 ? light : mid, 2, .7)).join('')}`;
  const frontier = `${mountains}<path d="M0 490 170 432 290 485 430 420 590 495 760 428 920 505 1080 437 1200 478V675H0Z" fill="#253c35"/><path d="M370 675Q480 570 612 548T880 460" fill="none" stroke="#d7b16d" stroke-width="38"/><path d="M370 675Q480 570 612 548T880 460" fill="none" stroke="#f1d39b" stroke-width="3" stroke-dasharray="12 20"/>${[0,1,2,3,4].map(i => { const x = 70 + i * 250 + (scene % 2) * 36; const y = 420 + (i % 2) * 50; return `<path d="M${x} ${y}l-62 116h124z" fill="#243b35"/><path d="M${x} ${y + 22}l-45 89h90z" fill="#46664d"/>`; }).join('')}`;
  const space = `${stars}${circle(900 - scene * 25, 210 + scene * 22, 126, light, .8)}${circle(920 - scene * 25, 183 + scene * 22, 117, '#6d52bd', .92)}<ellipse cx="900" cy="210" rx="190" ry="45" fill="none" stroke="#f2a9eb" stroke-width="12" opacity=".75" transform="rotate(-20 900 210)"/><path d="M0 548Q250 420 500 545T1200 500V675H0Z" fill="#141c36"/><path d="M0 600Q270 486 520 608T1200 560" fill="none" stroke="${light}" stroke-width="3" opacity=".5"/><g transform="translate(${220 + scene * 40} ${310 - scene * 12}) rotate(-12)"><path d="M-150 0 0-58 170 0 0 45Z" fill="#d5e0ff"/><path d="M-45-18 0-115 48-18Z" fill="#9fb6ff"/><path d="M-148 0-220 44-60 35M170 0 238 48 50 34" fill="${mid}"/><circle cx="0" cy="0" r="24" fill="#5be4ef"/></g>`;
  const kingdom = `${mountains}<path d="M0 560H1200V675H0Z" fill="#432f34"/><g fill="#664541"><path d="M330 570V380h55v-74l58 44v-55h58l48 48v227Z"/><path d="M680 570V340h58v-58l64 38v-65h66l50 60v255Z"/></g><g fill="#d7a667"><path d="M365 380h35v190h-35zM700 340h38v230h-38zM816 315h42v255h-42z"/><path d="M430 395h40v52h-40zM767 390h42v60h-42zM870 390h43v60h-43z" fill="#252533"/></g>${[0,1,2,3].map(i => `<path d="M${170 + i * 235} 400v150" stroke="#d5b178" stroke-width="8"/><path d="M${174 + i * 235} 405l76 18-76 25z" fill="${i % 2 ? mid : light}"/>`).join('')}`;
  const racing = `${skyline}<path d="M0 510H1200L880 675H280Z" fill="#181a29"/><path d="M0 540H1200M140 595H1060M300 650H900" stroke="${light}" stroke-width="5" opacity=".85"/><path d="M600 510 480 675M625 510 750 675" stroke="#f4e8bd" stroke-width="5" stroke-dasharray="20 20"/><g transform="translate(${520 + scene * 50} 505)"><path d="M-180 28  -120-18-60-70H70L130-22 180 12 160 53H-160Z" fill="#202535" stroke="${light}" stroke-width="5"/><path d="M-62-61H54L101-20H-104Z" fill="#73e8f3" opacity=".8"/><path d="M-178 22H175" stroke="${mid}" stroke-width="9"/><circle cx="-112" cy="50" r="30" fill="#10131e" stroke="#aeb5ca" stroke-width="8"/><circle cx="112" cy="50" r="30" fill="#10131e" stroke="#aeb5ca" stroke-width="8"/></g>`;
  const ocean = `${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 110 - 50} 0v675" stroke="${light}" stroke-width="${i % 3 === 0 ? 15 : 4}" opacity="${i % 3 === 0 ? .04 : .12}"/>`).join('')}<path d="M0 0Q180 80 350 22T690 30T1000 20T1200 48V675H0Z" fill="#123451" opacity=".38"/><path d="M0 560 120 480 260 590 420 510 560 580 710 445 870 590 1020 490 1200 580V675H0Z" fill="#10233a"/>${Array.from({ length: 26 }, (_, i) => circle((i * 151 + 70 + offset) % 1200, (i * 83 + 80) % 590, 4 + (i % 5) * 2, '#c6fff7', .25)).join('')}<g transform="translate(${500 + scene * 45} ${355 - scene * 10})"><path d="M-155 0Q0-116 155 0L115 65H-115Z" fill="#d5ede8" stroke="#69d8d0" stroke-width="5"/><path d="M-35-27Q0-95 35-27Z" fill="#54bad2"/><circle cx="0" cy="0" r="10" fill="#cffff5"/><path d="M-120 40H120" stroke="#70dcd6" stroke-width="6"/></g>`;
  const moon = `${stars}${circle(860, 170, 110, '#efe2dc', .95)}${circle(827, 142, 24, '#c8bed4', .75)}${circle(895, 190, 18, '#c8bed4', .72)}<path d="M0 470 150 420 300 470 460 430 600 478 760 430 920 485 1060 420 1200 465V675H0Z" fill="#625574"/><path d="M0 555 200 500 400 560 660 490 850 560 1050 510 1200 550V675H0Z" fill="#352f49"/><g fill="none" stroke="#d7c6b8" stroke-width="18" opacity=".9"><path d="M330 545V385h145v160M355 420h105M520 545V340h120v205M540 380h80M740 545V400h100v145M760 430h60"/></g><g fill="#f2d6a0"><circle cx="400" cy="465" r="4"/><circle cx="580" cy="430" r="5"/><circle cx="790" cy="478" r="4"/></g>`;
  const arena = `${stars}<path d="M80 540 190 190H1010l110 350-70 135H150Z" fill="#211c39" stroke="${light}" stroke-width="5"/><path d="M230 520V265h740v255" fill="none" stroke="${mid}" stroke-width="11"/><path d="M300 475H900M365 405H835M430 340H770" stroke="${light}" stroke-width="4" opacity=".5"/>${[0,1,2,3].map(i => circle(320 + i * 180, 465 - (i % 2) * 65, 12, i % 2 ? mid : light, .9)).join('')}<g transform="translate(${600 + scene * 32} 492)"><path d="M-42-90 0-140 42-90 30 5H-30Z" fill="#e6d9ff"/><path d="M-25-67H25L50 12H-50Z" fill="${light}"/><path d="M-34-10-88 45M34-10l65-65" stroke="#f4dfc6" stroke-width="14"/><path d="M-25 10-45 98M25 10l30 88" stroke="#e6d9ff" stroke-width="16"/><circle cx="0" cy="-102" r="23" fill="#25243c"/></g><path d="M0 620H1200" stroke="${light}" stroke-width="3" stroke-dasharray="22 18" opacity=".7"/>`;
  const desert = `<path d="M0 400 150 280 300 410 465 250 650 435 820 295 1020 420 1140 260 1200 330V675H0Z" fill="#8a4c42"/><path d="M0 500Q200 390 410 500T810 480T1200 510V675H0Z" fill="#d99a58"/><path d="M0 585Q280 465 560 590T1200 570V675H0Z" fill="#9a5a47"/><circle cx="940" cy="150" r="68" fill="#ffe0a2" opacity=".8"/><g transform="translate(${470 + scene * 55} 425)" fill="#1f2630"><path d="M-130 0 0-48 130 0 0 30Z"/><path d="M-35-15 0-75 35-15Z"/><path d="M-130 0-205 28-80 22M130 0 205 28 80 22"/><circle cx="0" cy="-4" r="18" fill="#ffdfa8"/></g>`;
  const silksong = `${ocean}<g transform="translate(${610 + scene * 25} 360)" fill="#ece6e8"><path d="M-18-90Q-78-112-85-60L-56-20-64 70-32 98-10 48 10 100 35 65 34-20 72-56Q66-110 18-88Z"/><path d="M-72-60-132-105-110-37M70-62l68-43-25 73" fill="none" stroke="#ece6e8" stroke-width="13" stroke-linecap="round"/><path d="M-34-48h18M18-48h18" stroke="#25344c" stroke-width="8"/><path d="M-10-10 10-10" stroke="#25344c" stroke-width="5"/></g><path d="M0 600Q180 550 350 608T700 590T1000 605T1200 570" fill="none" stroke="#7fe5e5" stroke-width="5" opacity=".6"/>`;
  const darkfantasy = `${stars}${mountains}<path d="M0 520H1200V675H0Z" fill="#181724"/><g fill="#282738" stroke="${light}" stroke-width="3"><path d="M355 550V315h62v-58l66 42v-62h88v313Z"/><path d="M710 550V360h56v-66l62 39v-58h86v275Z"/></g><path d="M516 550V392h62v158M810 550V415h52v135" fill="#dfa66b" opacity=".72"/><path d="M0 620H1200" stroke="${mid}" stroke-width="5" opacity=".8"/><g fill="#e6dfc9"><circle cx="310" cy="500" r="16"/><path d="M300 516h20l18 72h-55z"/><circle cx="980" cy="492" r="16"/><path d="M970 508h20l18 72h-55z"/></g>`;
  const art = { city, frontier, space, kingdom, racing, ocean, moon, arena, desert, silksong, darkfantasy }[game.type];
  const label = `${game.title} · concept art ${scene + 1}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img" aria-labelledby="title desc"><title id="title">${label}</title><desc id="desc">Original vector scene inspired by ${game.title}</desc><defs><linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset=".53" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/></linearGradient><radialGradient id="glow"><stop stop-color="${light}" stop-opacity=".65"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="675" fill="url(#sky)"/><ellipse cx="${260 + scene * 240}" cy="${190 + scene * 28}" rx="380" ry="270" fill="url(#glow)"/>${art}<rect width="1200" height="675" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3"/></svg>`;
}

await mkdir(root, { recursive: true });
await mkdir(newsRoot, { recursive: true });
for (const game of games) {
  for (let scene = 0; scene < 3; scene += 1) {
    await writeFile(new URL(`${game.id}-${scene + 1}.svg`, root), makeScene(game, scene), 'utf8');
  }
}
const newsArt = [
  { id: 'dune-blood-and-ice', title: 'Dune: Awakening', type: 'desert', colors: ['#f5cb83', '#be7652', '#583c46'] },
  { id: 'silksong-sea-of-sorrow', title: 'Hollow Knight: Silksong', type: 'silksong', colors: ['#a7e6db', '#4b98ae', '#233b5b'] },
  { id: 'path-of-exile-2', title: 'Path of Exile 2', type: 'darkfantasy', colors: ['#9681b2', '#65506f', '#23232f'] },
];
for (const item of newsArt) await writeFile(new URL(`${item.id}.svg`, newsRoot), makeScene(item, 0), 'utf8');
