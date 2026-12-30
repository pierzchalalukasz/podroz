// Mini gry. Każda dostaje dane z dane.js, pole gry i funkcję koniec(wygrana).
const losuj = t => {
  const w = [...t];
  for (let i = w.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [w[i], w[j]] = [w[j], w[i]];
  }
  return w;
};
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
          b.disabled = true; b.remove(); rzeczy = rzeczy.filter(x => x !== r);
          dobra ? zlapane++ : bledy++;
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
        b.textContent = ikona; b.classList.add("odkryty"); b.setAttribute("aria-label", `Karta ${i + 1}, ${ikona}`);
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
      if (x >= start && x <= start + 24) { trafienia++; cel.classList.add("trafiony"); }
      if (trafienia >= 2 || proba - trafienia >= 2) { stop.disabled = true; pokazStan(); return koniec(trafienia >= 2); }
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
      koniec([...wybrane].every(r => r[2]));
    });
    zamknij.disabled = true;
    pole.append(licznik, siatka, zamknij);
    pokazStan();
  }
};
