/* Agrafka – działanie strony. Dane sklepu są w pliku js/ustawienia.js, tutaj nie trzeba nic zmieniać. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const missing = s => /^UZUPEŁNIJ/.test(s);
  const show = s => missing(s) ? `<span class="todo">${esc(s)}</span>` : esc(s);
  // język strony: pl albo en (angielskie teksty są w js/ustawienia-en.js)
  const EN = document.documentElement.lang === "en" && typeof SKLEP_EN !== "undefined";
  const ROOT = document.documentElement.lang === "en" ? "../" : "";
  const T = EN ? {
    photo: "Photo coming soon", enlarge: "Enlarge: ", example: "Sample photo", translated: "Translated from Polish",
    reviews: (r, n) => `${r} out of 5 · ${n} Google reviews`, mapBtn: "Show Google map", mapTitle: "Map: Sklep Agrafka", all: "All", closed: "closed", noAddress: "UZUPEŁNIJ: adres w ustawieniach",
    wa: "Hello, I'm writing from the " + SKLEP.nazwa + " website.",
    badType: n => `The file "${n}" has an unsupported format. Allowed: JPG, PNG, WEBP, HEIC, PDF, STL, 3MF, OBJ.`,
    tooBig: mb => `Your files add up to ${mb} MB and the limit is 10 MB. Upload them to WeTransfer or Google Drive and paste the link below.`,
    picked: (n, mb) => `${n} file(s) selected, ${mb} MB in total.`,
    checks: "Please tick both statements below the form.", fill: f => "Please fill in: " + f + ".",
    badAny: "One of the files has an unsupported format. Allowed: JPG, PNG, WEBP, HEIC, PDF, STL, 3MF, OBJ.",
    bigAny: "The files are larger than 10 MB. Remove them and paste a WeTransfer or Google Drive link instead.",
    preview: "This is a preview: the form starts sending messages once the FormSubmit address is entered in the settings file."
  } : {
    photo: "Miejsce na zdjęcie", enlarge: "Powiększ: ", example: "Zdjęcie przykładowe", translated: "",
    reviews: (r, n) => `${r} na 5 · ${n} opinii w Google`, mapBtn: "Pokaż mapę Google", mapTitle: "Mapa: Sklep Agrafka", all: "Wszystkie", closed: "nieczynne", noAddress: "UZUPEŁNIJ: adres w ustawieniach",
    wa: "Dzień dobry, piszę ze strony " + SKLEP.nazwa + ".",
    badType: n => `Plik „${n}” ma nieobsługiwany format. Dozwolone: JPG, PNG, WEBP, HEIC, PDF, STL, 3MF, OBJ.`,
    tooBig: mb => `Pliki mają razem ${mb} MB, a limit to 10 MB. Wrzuć je na WeTransfer lub Google Drive i wklej link poniżej.`,
    picked: (n, mb) => `Wybrano plików: ${n}, razem ${mb} MB.`,
    checks: "Zaznacz oba oświadczenia pod formularzem.", fill: f => "Uzupełnij pole: " + f + ".",
    badAny: "Jeden z plików ma nieobsługiwany format. Dozwolone: JPG, PNG, WEBP, HEIC, PDF, STL, 3MF, OBJ.",
    bigAny: "Pliki przekraczają 10 MB. Usuń je i wklej link do WeTransfer lub Google Drive.",
    preview: "To jest podgląd strony: formularz zacznie wysyłać wiadomości po wpisaniu adresu FormSubmit w pliku ustawień."
  };
  const dayName = d => EN ? (SKLEP_EN.dni[d] || d) : d;
  const hourText = h => /^nieczynne$/i.test(h) ? T.closed : h;
  const caption = (g, i) => EN ? (SKLEP_EN.galeria[i] || g.opis) : g.opis;
  const catName = c => (EN ? SKLEP_EN.kategorieGalerii : SKLEP.kategorieGalerii)[c] || c;
  const photoIcon = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>';


  // menu na telefonie
  const btn = document.querySelector(".menu-btn"), nav = document.querySelector("header nav");
  btn?.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });

  // adres złożony z części
  SKLEP.address = [SKLEP.ulica, SKLEP.kodPocztowy].some(missing) ? T.noAddress : `${SKLEP.ulica}, ${SKLEP.kodPocztowy} ${SKLEP.miasto}`;

  // pusty REGON: usuń go razem z etykietą
  if (!SKLEP.regon) document.querySelectorAll("[data-c=regon]").forEach(el => {
    const t = el.previousSibling;
    if (t && t.nodeType === 3) {
      t.textContent = t.textContent.replace(/,?\s*REGON:?\s*$/, "");
      if (!t.textContent.trim() && t.previousSibling?.nodeName === "BR") t.previousSibling.remove();
    }
    el.remove();
  });

  // dane sklepu w tekście
  document.querySelectorAll("[data-c]").forEach(el => {
    const k = el.dataset.c, v = k === "phone" ? SKLEP.whatsapp : k === "plusCode" ? SKLEP.mapa?.plusCode : SKLEP[k];
    const num = k === "phone" || k === "telefon";
    el.innerHTML = num && !missing(v ?? "") ? esc("+" + v.replace(/^(\d{2})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4")) : show(v ?? "");
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // linki kontaktowe
  const links = {
    wa: missing(SKLEP.whatsapp) ? null : "https://wa.me/" + SKLEP.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(T.wa),
    mail: missing(SKLEP.email) ? null : "mailto:" + SKLEP.email,
    map: SKLEP.mapa?.link || (missing(SKLEP.address) ? null : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SKLEP.address)),
    route: SKLEP.mapa ? `https://www.google.com/maps/dir/?api=1&destination=${SKLEP.mapa.szerokosc},${SKLEP.mapa.dlugosc}` : null,
    tel: SKLEP.telefon && !missing(SKLEP.telefon) ? "tel:+" + SKLEP.telefon.replace(/\D/g, "") : null,
    reviews: SKLEP.mapa?.link || null
  };
  document.querySelectorAll("[data-link]").forEach(a => { const u = links[a.dataset.link]; if (u) a.href = u; else a.removeAttribute("href"); });

  // tabele i listy
  const put = (sel, html) => document.querySelectorAll(sel).forEach(el => el.innerHTML = html);
  put("[data-render=prices]", SKLEP.prices.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td>${show(r[2])}</td><td>${show(r[3])}</td></tr>`).join(""));
  put("[data-render=printNote]", esc(EN ? SKLEP_EN.printNote : SKLEP.printNote));
  put("[data-render=hours]", SKLEP.hours.map(([d, h]) => `<div><span>${esc(dayName(d))}</span><strong>${show(hourText(h))}</strong></div>`).join(""));
  put("[data-render=categories]", (EN ? SKLEP_EN.categories : SKLEP.categories).map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join(""));

  // galeria
  const tile = (g, i) => {
    const c = caption(g, i);
    const src = g.plik || SKLEP.zdjecieZastepcze;
    const inner = src
      ? `<button class="open" type="button" data-i="${i}" aria-label="${esc(T.enlarge + c)}"><div class="slot"><img src="${esc(ROOT + src)}" alt="${esc(c)}" loading="lazy">${g.plik ? "" : `<span class="sample">${esc(T.example)}</span>`}</div></button>`
      : `<div class="slot"><div class="ph">${photoIcon}<span>${esc(T.photo)}</span><strong>${esc(c)}</strong></div></div>`;
    return `<figure data-cat="${esc(g.kategoria)}">${inner}<figcaption>${esc(c)}</figcaption></figure>`;
  };
  document.querySelectorAll("[data-render=gallery]").forEach(el => {
    const lim = +el.dataset.limit || SKLEP.galeria.length, only = el.dataset.only;
    el.innerHTML = SKLEP.galeria.map((g, i) => [g, i]).filter(([g]) => !only || only.split(",").includes(g.kategoria)).slice(0, lim).map(([g, i]) => tile(g, i)).join("");
  });
  const filters = $("filters");
  if (filters) {
    const used = [...new Set(SKLEP.galeria.map(g => g.kategoria))];
    filters.innerHTML = `<button type="button" data-f="" aria-pressed="true">${esc(T.all)}</button>` +
      used.map(c => `<button type="button" data-f="${esc(c)}" aria-pressed="false">${esc(catName(c))}</button>`).join("");
    filters.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      document.querySelectorAll("#gallery figure").forEach(f => f.hidden = b.dataset.f && f.dataset.cat !== b.dataset.f);
    });
  }
  const box = $("lightbox");
  document.addEventListener("click", e => {
    const b = e.target.closest("button.open"); if (!b || !box) return;
    const i = +b.dataset.i, g = SKLEP.galeria[i], c = caption(g, i);
    box.querySelector("img").src = ROOT + (g.plik || SKLEP.zdjecieZastepcze); box.querySelector("img").alt = c; box.querySelector("p").textContent = c;
    box.showModal ? box.showModal() : box.setAttribute("open", "");
  });
  box?.querySelector(".x").addEventListener("click", () => box.close());
  box?.addEventListener("click", e => { if (e.target === box) box.close(); });

  // opinie z Google (wybrane, wpisane w ustawieniach)
  const op = SKLEP.opinie;
  if (op) {
    const star = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z"/></svg>';
    const stars = n => `<span class="stars" role="img" aria-label="${n}/5">${star.repeat(n)}</span>`;
    put("[data-render=rating]", `${stars(5)}<strong>${esc(T.reviews(EN ? op.ocena.replace(",", ".") : op.ocena, op.liczba))}</strong>`);
    put("[data-render=reviews]", op.lista.map((r, i) => {
      const txt = EN && SKLEP_EN.opinie?.[i] ? SKLEP_EN.opinie[i] : r.tekst;
      return `<figure class="review">${stars(r.gwiazdki || 5)}<blockquote>${esc(txt)}</blockquote><figcaption>${esc(r.autor)} · Google${EN && SKLEP_EN.opinie?.[i] ? " · " + esc(T.translated) : ""}</figcaption></figure>`;
    }).join(""));
  }

  // mapa Google ładowana dopiero po kliknięciu (bez kliknięcia nic nie łączy się z Google)
  document.querySelectorAll("[data-render=map]").forEach(box => {
    if (!SKLEP.mapa) return;
    box.innerHTML = `<button type="button" class="btn line">${esc(T.mapBtn)}</button>`;
    box.querySelector("button").addEventListener("click", () => {
      const q = encodeURIComponent(SKLEP.nazwa + ", " + SKLEP.address);
      box.innerHTML = `<iframe title="${esc(T.mapTitle)}" src="https://www.google.com/maps?q=${q}&ll=${SKLEP.mapa.szerokosc},${SKLEP.mapa.dlugosc}&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    });
  });

  // formularz zamówienia
  const form = $("orderForm");
  if (form) {
    const type = $("f-type"), msg = $("formMsg");
    const sync = () => { $("paperOpts").hidden = type.value !== "druk"; $("figOpts").hidden = type.value !== "figurka"; };
    const fromHash = () => { const h = location.hash.slice(1); if ([...type.options].some(o => o.value === h)) { type.value = h; sync(); } };
    type.addEventListener("change", sync); sync(); fromHash();
    addEventListener("hashchange", fromHash);

    const LIMIT = 10 * 1024 * 1024, OK_EXT = /\.(jpe?g|png|webp|heic|pdf|stl|3mf|obj)$/i;
    const files = () => [...$("f-file").files];
    const badFile = () => files().find(f => !OK_EXT.test(f.name));
    const total = () => files().reduce((s, f) => s + f.size, 0);
    const defHint = $("fileInfo").textContent;
    $("f-file").addEventListener("change", () => {
      const w = badFile(), mb = (total() / 1048576).toFixed(1);
      const mbs = EN ? mb : mb.replace(".", ",");
      $("fileInfo").textContent = w ? T.badType(w.name) : total() > LIMIT ? T.tooBig(mbs) : files().length ? T.picked(files().length, mbs) : defHint;
    });

    const ready = /^https:\/\/formsubmit\.co\//.test(SKLEP.formAction);
    if (ready) form.action = SKLEP.formAction;
    $("nextUrl").value = location.href.split("#")[0] + "#dziekujemy";
    if (location.hash === "#dziekujemy") $("thanks").hidden = false;

    form.addEventListener("submit", e => {
      msg.className = "full"; msg.textContent = "";
      const bad = [...form.querySelectorAll("[required]")].find(el => el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity());
      let err = "", preview = false;
      if (bad) err = bad.type === "checkbox" ? T.checks : T.fill(bad.labels[0]?.textContent.trim() || "");
      else if (badFile()) err = T.badAny;
      else if (total() > LIMIT) err = T.bigAny;
      else if (!ready) { preview = true; err = T.preview; }
      if (err) { e.preventDefault(); msg.className = "full msg " + (preview ? "ok" : "err"); msg.textContent = err; if (bad) bad.focus(); }
    });
  }

  // dane firmy dla Google (dane strukturalne), tylko na stronie głównej i tylko gdy adres jest wpisany
  if (document.body.dataset.page === "start" && !missing(SKLEP.address)) {
    const days = { "poniedziałek – piątek": "Mo-Fr", "poniedziałek – czwartek": "Mo-Th", "poniedziałek – sobota": "Mo-Sa", "poniedziałek": "Mo", "wtorek": "Tu", "środa": "We", "czwartek": "Th", "piątek": "Fr", "sobota": "Sa", "niedziela": "Su" };
    const opening = SKLEP.hours.map(([d, h]) => {
      const k = days[d.toLowerCase().replace(/\s*[–-]\s*/, " – ")], m = /(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/.exec(h);
      return k && m ? `${k} ${m[1].padStart(2, "0")}:${m[2]}-${m[3].padStart(2, "0")}:${m[4]}` : null;
    }).filter(Boolean);
    const base = location.href.replace(/[^/]*([?#].*)?$/, "");
    const ld = {
      "@context": "https://schema.org", "@type": "Store", name: SKLEP.nazwa,
      description: "Druk od A4 do A0, druk 3D i figurki 3D ze zdjęcia, artykuły szkolne, zabawki i podręczniki.",
      url: base, image: base + "img/logo-okragle.png", logo: base + "img/logo-okragle.png",
      address: { "@type": "PostalAddress", streetAddress: SKLEP.ulica, postalCode: SKLEP.kodPocztowy, addressLocality: SKLEP.miasto, addressCountry: "PL" },
      areaServed: SKLEP.miasto
    };
    if (SKLEP.telefon && !missing(SKLEP.telefon)) ld.telephone = "+" + SKLEP.telefon.replace(/\D/g, "");
    else if (!missing(SKLEP.whatsapp)) ld.telephone = "+" + SKLEP.whatsapp.replace(/\D/g, "");
    if (SKLEP.mapa) { ld.geo = { "@type": "GeoCoordinates", latitude: SKLEP.mapa.szerokosc, longitude: SKLEP.mapa.dlugosc }; ld.hasMap = SKLEP.mapa.link; }
    if (!missing(SKLEP.email)) ld.email = SKLEP.email;
    if (opening.length) ld.openingHours = opening;
    const sc = document.createElement("script");
    sc.type = "application/ld+json"; sc.textContent = JSON.stringify(ld);
    document.head.appendChild(sc);
  }
}
