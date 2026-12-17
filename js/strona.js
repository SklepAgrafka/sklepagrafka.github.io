/* Agrafka – działanie strony. Dane sklepu są w pliku js/ustawienia.js, tutaj nie trzeba nic zmieniać. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const missing = s => /^UZUPEŁNIJ/.test(s);
  const show = s => missing(s) ? `<span class="todo">${esc(s)}</span>` : esc(s);
  const photoIcon = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>';


  // menu na telefonie
  const btn = document.querySelector(".menu-btn"), nav = document.querySelector("header nav");
  btn?.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });

  // adres złożony z części
  SKLEP.address = [SKLEP.ulica, SKLEP.kodPocztowy].some(missing) ? "UZUPEŁNIJ: adres w ustawieniach" : `${SKLEP.ulica}, ${SKLEP.kodPocztowy} ${SKLEP.miasto}`;

  // dane sklepu w tekście
  document.querySelectorAll("[data-c]").forEach(el => {
    const k = el.dataset.c, v = k === "phone" ? SKLEP.whatsapp : SKLEP[k];
    el.innerHTML = k === "phone" && !missing(v) ? esc("+" + v.replace(/^(\d{2})(\d{3})(\d{3})(\d+)$/, "$1 $2 $3 $4")) : show(v ?? "");
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // linki kontaktowe
  const links = {
    wa: missing(SKLEP.whatsapp) ? null : "https://wa.me/" + SKLEP.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent("Dzień dobry, piszę ze strony " + SKLEP.nazwa + "."),
    mail: missing(SKLEP.email) ? null : "mailto:" + SKLEP.email,
    map: missing(SKLEP.address) ? null : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SKLEP.address)
  };
  document.querySelectorAll("[data-link]").forEach(a => { const u = links[a.dataset.link]; if (u) a.href = u; else a.removeAttribute("href"); });

  // tabele i listy
  const put = (sel, html) => document.querySelectorAll(sel).forEach(el => el.innerHTML = html);
  put("[data-render=prices]", SKLEP.prices.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td>${show(r[2])}</td><td>${show(r[3])}</td></tr>`).join(""));
  put("[data-render=printNote]", esc(SKLEP.printNote));
  put("[data-render=hours]", SKLEP.hours.map(([d, h]) => `<div><span>${esc(d)}</span><strong>${show(h)}</strong></div>`).join(""));
  put("[data-render=categories]", SKLEP.categories.map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join(""));

  // galeria
  const tile = (g, i) => {
    const cat = SKLEP.kategorieGalerii[g.kategoria] || "";
    const inner = g.plik
      ? `<button class="open" type="button" data-i="${i}" aria-label="Powiększ: ${esc(g.opis)}"><div class="slot"><img src="${esc(g.plik)}" alt="${esc(g.opis)}" loading="lazy"></div></button>`
      : `<div class="slot"><div class="ph">${photoIcon}<span>Miejsce na zdjęcie</span><strong>${esc(g.opis)}</strong></div></div>`;
    return `<figure data-cat="${esc(g.kategoria)}">${inner}<figcaption>${esc(g.opis)}</figcaption></figure>`;
  };
  document.querySelectorAll("[data-render=gallery]").forEach(el => {
    const lim = +el.dataset.limit || SKLEP.galeria.length, only = el.dataset.only;
    el.innerHTML = SKLEP.galeria.map((g, i) => [g, i]).filter(([g]) => !only || only.split(",").includes(g.kategoria)).slice(0, lim).map(([g, i]) => tile(g, i)).join("");
  });
  const filters = $("filters");
  if (filters) {
    const used = [...new Set(SKLEP.galeria.map(g => g.kategoria))];
    filters.innerHTML = `<button type="button" data-f="" aria-pressed="true">Wszystkie</button>` +
      used.map(c => `<button type="button" data-f="${esc(c)}" aria-pressed="false">${esc(SKLEP.kategorieGalerii[c] || c)}</button>`).join("");
    filters.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      document.querySelectorAll("#gallery figure").forEach(f => f.hidden = b.dataset.f && f.dataset.cat !== b.dataset.f);
    });
  }
  const box = $("lightbox");
  document.addEventListener("click", e => {
    const b = e.target.closest("button.open"); if (!b || !box) return;
    const g = SKLEP.galeria[+b.dataset.i];
    box.querySelector("img").src = g.plik; box.querySelector("img").alt = g.opis; box.querySelector("p").textContent = g.opis;
    box.showModal ? box.showModal() : box.setAttribute("open", "");
  });
  box?.querySelector(".x").addEventListener("click", () => box.close());
  box?.addEventListener("click", e => { if (e.target === box) box.close(); });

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
      const w = badFile(), mb = (total() / 1048576).toFixed(1).replace(".", ",");
      $("fileInfo").textContent = w ? `Plik „${w.name}” ma nieobsługiwany format. Dozwolone: JPG, PNG, WEBP, HEIC, PDF, STL, 3MF, OBJ.`
        : total() > LIMIT ? `Pliki mają razem ${mb} MB, a limit to 10 MB. Wrzuć je na WeTransfer lub Google Drive i wklej link poniżej.`
        : files().length ? `Wybrano plików: ${files().length}, razem ${mb} MB.` : defHint;
    });

    const ready = /^https:\/\/formsubmit\.co\//.test(SKLEP.formAction);
    if (ready) form.action = SKLEP.formAction;
    $("nextUrl").value = location.href.split("#")[0] + "#dziekujemy";
    if (location.hash === "#dziekujemy") $("thanks").hidden = false;

    form.addEventListener("submit", e => {
      msg.className = "full"; msg.textContent = "";
      const bad = [...form.querySelectorAll("[required]")].find(el => el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity());
      let err = "", preview = false;
      if (bad) err = bad.type === "checkbox" ? "Zaznacz oba oświadczenia pod formularzem." : "Uzupełnij pole: " + (bad.labels[0]?.textContent.trim() || "wymagane") + ".";
      else if (badFile()) err = "Jeden z plików ma nieobsługiwany format. Dozwolone: JPG, PNG, WEBP, HEIC, PDF, STL, 3MF, OBJ.";
      else if (total() > LIMIT) err = "Pliki przekraczają 10 MB. Usuń je i wklej link do WeTransfer lub Google Drive.";
      else if (!ready) { preview = true; err = "To jest podgląd strony: formularz zacznie wysyłać wiadomości po wpisaniu adresu FormSubmit w pliku ustawień."; }
      if (err) { e.preventDefault(); msg.className = "full msg " + (preview ? "ok" : "err"); msg.textContent = err; if (bad) bad.focus(); }
    });
  }

  // dane firmy dla Google (dane strukturalne), tylko na stronie głównej i tylko gdy adres jest wpisany
  if (document.body.dataset.page === "start" && !missing(SKLEP.address)) {
    const days = { "poniedziałek – piątek": "Mo-Fr", "poniedziałek – sobota": "Mo-Sa", "poniedziałek": "Mo", "wtorek": "Tu", "środa": "We", "czwartek": "Th", "piątek": "Fr", "sobota": "Sa", "niedziela": "Su" };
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
    if (!missing(SKLEP.whatsapp)) ld.telephone = "+" + SKLEP.whatsapp.replace(/\D/g, "");
    if (!missing(SKLEP.email)) ld.email = SKLEP.email;
    if (opening.length) ld.openingHours = opening;
    const sc = document.createElement("script");
    sc.type = "application/ld+json"; sc.textContent = JSON.stringify(ld);
    document.head.appendChild(sc);
  }
}
