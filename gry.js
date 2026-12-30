// Mini gry. Każda dostaje dane z dane.js, pole gry i funkcję koniec(wygrana).
const losuj = t => {
  const w = [...t];
  for (let i = w.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [w[i], w[j]] = [w[j], w[i]];
  }
  return w;
};
const RUCH = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const animuj = (e, klatki, opcje) => RUCH && e.animate ? e.animate(klatki, opcje) : null;
const WSTRZAS = [0, -9, 9, -6, 6, 0].map(x => ({ transform: `translateX(${x}px)` }));
function wybuch(e, potem) {
  const t = e.style.transform;
  const a = animuj(e, [{ transform: t, opacity: 1 }, { transform: t + " scale(1.9)", opacity: 0 }], { duration: 220 });
  a ? a.onfinish = potem : potem();
}
// Animacja po zdobyciu nagrody: ikony spadają, skaczą po fali albo przejeżdżają przez ekran
function swietuj(n) {
  if (!RUCH) return;
  const warstwa = el("div", "swieto");
  warstwa.setAttribute("aria-hidden", "true");
  document.body.append(warstwa);
  const W = innerWidth, H = innerHeight, kolory = ["#ffc145", "#f0624d", "#16705f", "#0b4f5c", "#ffffff"];
  const dodaj = (klasa, tekst, klatki, opcje) => { const e = el("i", klasa, tekst); warstwa.append(e); animuj(e, klatki, { fill: "both", ...opcje }); return e; };
  for (let i = 0; i < 45; i++) {
    const x = Math.random() * W, obrot = Math.random() * 720 - 360;
    dodaj("papier", "", [{ transform: `translate(${x}px, -20px)` }, { transform: `translate(${x + Math.random() * 120 - 60}px, ${H + 20}px) rotate(${obrot}deg)` }],
      { duration: 1500 + Math.random() * 1200, delay: Math.random() * 500, easing: "ease-in" }).style.background = kolory[i % 5];
  }
  if (n.animacja === "skok") for (let i = 0; i < 4; i++) {
    const s = -80 + i * W / 6, w = W * .55;
    dodaj("duza", n.ikona, [0, .25, .5, .75, 1].map(f => ({ transform: `translate(${s + w * f}px, ${H + 40 - Math.sin(Math.PI * f) * H * .5}px) scaleX(-1) rotate(${50 - 100 * f}deg)` })), { duration: 1500, delay: i * 280 });
  }
  else if (n.animacja === "przejazd") for (let i = 0; i < 3; i++)
    dodaj("duza", n.ikona, [{ transform: `translate(${W + 60}px, ${H * (.2 + i * .15)}px)` }, { transform: `translate(-90px, ${H * (.5 + i * .15)}px)` }], { duration: 1800, delay: i * 320, easing: "ease-in-out" });
  else for (let i = 0; i < 10; i++) {
    const x = Math.random() * (W - 50);
    dodaj("duza", n.ikona, [{ transform: `translate(${x}px, -70px)` }, { transform: `translate(${x}px, ${H + 70}px) rotate(${Math.random() * 360 - 180}deg)` }], { duration: 1600 + Math.random() * 900, delay: Math.random() * 600, easing: "ease-in" });
  }
  setTimeout(() => warstwa.remove(), 3400);
}
// Pętla liczy tylko czas, gdy strona jest widoczna, i zatrzymuje się po wyjściu z gry.
function petla(pole, krok) {
  let ostatni;
  const klatka = t => {
    if (!pole.isConnected) return;
    const dt = Math.min(0.05, (t - (ostatni ?? t)) / 1000);
    ostatni = t;
    if (krok(dt) !== false) requestAnimationFrame(klatka);
  };
  requestAnimationFrame(klatka);
}

const GRY = {
  // Dotykaj właściwych rzeczy, zanim spadną
  lap(p, pole, koniec) {
    const licznik = el("p", "licznik"), plansza = el("div", "plansza");
    pole.append(licznik, plansza);
    let czas = p.sekundy, zlapane = 0, bledy = 0, doNastepnej = 0, koniecGry = false, rzeczy = [];
    const pokazStan = () => licznik.textContent = `Złapane: ${zlapane} z ${p.cel} · Pomyłki: ${bledy} z 3 · ${Math.ceil(czas)} s`;
    const zakoncz = w => { koniecGry = true; rzeczy.forEach(r => r.b.disabled = true); pokazStan(); koniec(w); };
    petla(pole, dt => {
      if (koniecGry) return false;
      czas = Math.max(0, czas - dt);
      doNastepnej -= dt;
      if (doNastepnej <= 0) {
        doNastepnej = 0.55;
        const dobra = Math.random() < 0.65, zbior = dobra ? p.dobre : p.zle;
        const b = el("button", "spada", zbior[Math.floor(Math.random() * zbior.length)]);
        const r = { b, y: -60, v: 100 + Math.random() * 50 };
        b.style.left = Math.random() * (plansza.clientWidth - 60) + "px";
        b.style.transform = "translateY(-60px)";
        b.onpointerdown = () => {
          if (koniecGry || b.disabled) return;
          b.disabled = true; wybuch(b, () => b.remove()); rzeczy = rzeczy.filter(x => x !== r);
          if (dobra) zlapane++; else { bledy++; animuj(plansza, WSTRZAS, { duration: 350 }); }
          if (zlapane >= p.cel) zakoncz(true); else if (bledy >= 3) zakoncz(false);
        };
        rzeczy.push(r); plansza.append(b);
      }
      rzeczy = rzeczy.filter(r => {
        r.y += r.v * dt;
        r.b.style.transform = `translateY(${r.y}px)`;
        if (r.y < plansza.clientHeight) return true;
        r.b.remove(); return false;
      });
      pokazStan();
      if (czas <= 0) { zakoncz(false); return false; }
    });
  },

  // Znajdź pary
  pary(p, pole, koniec) {
    const licznik = el("p", "licznik"), siatka = el("div", "siatka");
    pole.append(licznik, siatka);
    let odkryte = [], pary = 0, ruchy = p.ruchy, blokada = false;
    const pokazStan = () => licznik.textContent = `Pary: ${pary} z ${p.ikony.length} · Zostało ruchów: ${ruchy}`;
    losuj([...p.ikony, ...p.ikony]).forEach((ikona, i) => {
      const b = el("button", "kafel", "?");
      const zakryj = () => { b.textContent = "?"; b.className = "kafel"; b.setAttribute("aria-label", `Karta ${i + 1}, zakryta`); };
      zakryj();
      b.onclick = () => {
        if (blokada || b.classList.contains("odkryty")) return;
        b.textContent = ikona; b.classList.add("odkryty"); animuj(b, [{ transform: "rotateY(90deg)" }, { transform: "none" }], { duration: 220 }); b.setAttribute("aria-label", `Karta ${i + 1}, ${ikona}`);
        odkryte.push({ b, ikona, zakryj });
        if (odkryte.length < 2) return;
        const [a, c] = odkryte; odkryte = []; ruchy--;
        if (a.ikona === c.ikona) { pary++; a.b.classList.add("para"); c.b.classList.add("para"); }
        else { blokada = true; setTimeout(() => { a.zakryj(); c.zakryj(); blokada = ruchy <= 0; }, 750); }
        pokazStan();
        if (pary === p.ikony.length) koniec(true);
        else if (ruchy <= 0) { blokada = true; koniec(false); }
      };
      siatka.append(b);
    });
    pokazStan();
  },

  // Zjedź na dół i omijaj przeszkody
  narty(p, pole, koniec) {
    const wybor = el("div", "rzeczy");
    p.postacie.forEach(([ikona, nazwa]) => {
      const b = el("button", "rzecz", "", el("span", "", ikona), el("b", "", nazwa));
      b.onclick = () => zjazd(ikona);
      wybor.append(b);
    });
    pole.append(el("p", "licznik", "Na czym zjeżdżasz?"), wybor);
    function zjazd(ikona) {
      const licznik = el("p", "licznik"), stok = el("div", "plansza stok"), ja = el("div", "narciarz", ikona);
      stok.append(ja); pole.replaceChildren(licznik, stok);
      stok.tabIndex = 0; stok.setAttribute("aria-label", "Stok, steruj palcem albo strzałkami"); stok.focus({ preventScroll: true });
      const W = stok.clientWidth, H = stok.clientHeight, Y = 80;
      let x = W / 2, cel = x, czas = 0, nast = 0.6, wywrotki = 0, ochrona = 0, meta = null, koniecGry = false, rzeczy = [];
      const ustaw = e => { cel = Math.max(24, Math.min(W - 24, e.clientX - stok.getBoundingClientRect().left)); };
      stok.onpointerdown = e => { try { stok.setPointerCapture(e.pointerId); } catch {} ustaw(e); };
      stok.onpointermove = ustaw;
      stok.onkeydown = e => {
        const k = { ArrowLeft: -50, ArrowRight: 50 }[e.key];
        if (k) { e.preventDefault(); cel = Math.max(24, Math.min(W - 24, cel + k)); }
      };
      const dodaj = (znak, klasa, px) => { const r = { b: el("div", klasa, znak), x: px, y: H + 40 }; rzeczy.push(r); stok.append(r.b); return r; };
      petla(stok, dt => {
        if (koniecGry) return false;
        czas += dt; nast -= dt; ochrona -= dt;
        const v = 150 + 90 * Math.min(1, czas / p.sekundy);
        const dx = (cel - x) * Math.min(1, dt * 9);
        x += dx;
        ja.style.transform = `translate(${x - 22}px, ${Y - 22}px) rotate(${Math.max(-25, Math.min(25, -dx * 4))}deg)`;
        ja.classList.toggle("wywrotka", ochrona > 0);
        if (czas < p.sekundy - 1 && nast <= 0) {
          nast = 0.5 + Math.random() * 0.25;
          dodaj(["🌲", "🌲", "🌲", "🪨", "⛄"][Math.floor(Math.random() * 5)], "przeszkoda", 20 + Math.random() * (W - 40));
        }
        if (czas >= p.sekundy && !meta) { meta = dodaj("🏁 META 🏁", "meta", W / 2); }
        rzeczy = rzeczy.filter(r => {
          r.y -= v * dt;
          r.b.style.transform = `translate(${r.x}px, ${r.y}px) translate(-50%, -50%)`;
          if (r !== meta && ochrona <= 0 && Math.hypot(r.x - x, r.y - Y) < 30) { wywrotki++; ochrona = 1.2; }
          if (r.y > -40) return true;
          r.b.remove(); return false;
        });
        licznik.textContent = `Trasa: ${Math.min(100, Math.round(czas / p.sekundy * 100))}% · Wywrotki: ${wywrotki} z 3`;
        if (wywrotki >= 3) { koniecGry = true; koniec(false); }
        else if (meta && meta.y <= Y) { koniecGry = true; koniec(true); }
      });
    }
  },

  // Zatrzymaj samolot nad celem
  samolot(p, pole, koniec) {
    const licznik = el("p", "licznik"), niebo = el("div", "niebo"), cel = el("div", "cel", p.cel), lot = el("div", "lot", "✈️");
    niebo.append(cel, lot);
    let proba = 0, trafienia = 0, faza = 0, stoi = false, start = 0;
    const nowyCel = () => { start = 8 + Math.random() * 64; cel.style.left = start + "%"; cel.classList.remove("trafiony"); };
    const pokazStan = () => licznik.textContent = `Trafienia: ${trafienia} z 2 · Podejście ${Math.min(proba + 1, 3)} z 3`;
    const stop = przycisk("Ląduj!", () => {
      if (stoi) return;
      stoi = true; proba++;
      const x = pozycja();
      if (x >= start && x <= start + 24) {
        trafienia++; cel.classList.add("trafiony");
        animuj(lot, [{ transform: "translate(-50%, 0) rotate(0)" }, { transform: "translate(-50%, 44px) rotate(45deg)" }], { duration: 600, easing: "ease-in", fill: trafienia >= 2 ? "forwards" : "none" });
      } else animuj(niebo, WSTRZAS, { duration: 350 });
      if (trafienia >= 2 || proba - trafienia >= 2) { stop.disabled = true; pokazStan(); return setTimeout(() => koniec(trafienia >= 2), 700); }
      setTimeout(() => { nowyCel(); stoi = false; pokazStan(); }, 900);
    });
    const pozycja = () => { const f = faza % 2; return 4 + 92 * (f < 1 ? f : 2 - f); };
    pole.append(licznik, niebo, stop);
    nowyCel(); pokazStan();
    petla(pole, dt => {
      if (stop.disabled) return false;
      if (!stoi) faza += dt / 1.7;
      lot.style.left = pozycja() + "%";
    });
  },

  // Spakuj tylko potrzebne rzeczy
  walizka(p, pole, koniec) {
    const licznik = el("p", "licznik"), siatka = el("div", "rzeczy"), wybrane = new Set();
    const ile = p.rzeczy.filter(r => r[2]).length;
    const pokazStan = () => licznik.textContent = `W walizce: ${wybrane.size} z ${ile}`;
    losuj(p.rzeczy).forEach(r => {
      const b = el("button", "rzecz", "", el("span", "", r[0]), el("b", "", r[1]));
      b.setAttribute("aria-pressed", "false");
      b.onclick = () => {
        if (wybrane.has(r)) wybrane.delete(r); else if (wybrane.size < ile) wybrane.add(r); else return;
        b.setAttribute("aria-pressed", wybrane.has(r));
        zamknij.disabled = wybrane.size !== ile;
        pokazStan();
      };
      siatka.append(b);
    });
    const zamknij = przycisk("Zamknij walizkę", () => {
      zamknij.disabled = true;
      siatka.querySelectorAll("button").forEach(b => b.disabled = true);
      const dobrze = [...wybrane].every(r => r[2]);
      const kufer = el("div", "kufer", "🧳");
      pole.replaceChildren(licznik, kufer);
      animuj(kufer, dobrze
        ? [{ transform: "scale(.3)" }, { transform: "scale(1.2)", offset: .4 }, { transform: "scale(1)", offset: .6 }, { transform: "translateX(110vw) rotate(12deg)" }]
        : WSTRZAS, { duration: dobrze ? 1100 : 500, easing: "ease-in-out", fill: dobrze ? "forwards" : "none" });
      setTimeout(() => koniec(dobrze), RUCH ? (dobrze ? 1100 : 500) : 0);
    });
    zamknij.disabled = true;
    pole.append(licznik, siatka, zamknij);
    pokazStan();
  }
};
