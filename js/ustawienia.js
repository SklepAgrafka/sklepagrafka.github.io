/* ==============================================================
   USTAWIENIA SKLEPU – jedyny plik, który trzeba edytować.
   Zmieniaj tylko tekst w cudzysłowach.
   Wpis zaczynający się od "UZUPEŁNIJ" pokazuje się na stronie
   jako żółta ramka, żeby było widać, czego jeszcze brakuje.
   ============================================================== */
const SKLEP = {
  nazwa: "Sklep Agrafka",
  // pełna nazwa firmy, jak w CEIDG, np. "Agrafka Anna Kowalska"
  firma: "P.H.U. Renata i Andrzej Machaj",
  nip: "867-133-70-21",
  // REGON nie jest wymagany; puste = nie pokazuje się na stronie
  regon: "",
  email: "agrafkazalesie@gmail.com",
  // numer telefonu z kierunkowym 48, bez spacji i plusa (z Map Google)
  telefon: "48510076360",
  // numer WhatsApp z kierunkowym 48, bez spacji i plusa, np. 48600123456
  whatsapp: "48510076360",
  // adres sklepu w trzech częściach (Google pokaże go w wynikach wyszukiwania)
  ulica: "Ignacego Łukasiewicza 88",
  kodPocztowy: "35-604",
  miasto: "Rzeszów",
  // położenie sklepu (z Map Google) – do mapy i przycisku "Wyznacz trasę"
  mapa: {
    szerokosc: 50.0038827,
    dlugosc: 22.0289981,
    plusCode: "223H+HH Rzeszów",
    link: "https://maps.google.com/?cid=14139364737429673218"
  },
  // adres formularza z FormSubmit, najlepiej losowy kod: https://formsubmit.co/abc123...
  formAction: "https://formsubmit.co/agrafkazalesie@gmail.com",
  // po ilu dniach od odbioru zamówienia usuwacie zdjęcia i pliki klienta
  dniPrzechowywania: "30",

  // godziny: pierwsza kolumna to dni, druga to godziny w formacie 9:00–17:00 (albo "nieczynne")
  hours: [
    ["Poniedziałek – czwartek", "9:00–17:00"],
    ["Piątek", "9:00–16:00"],
    ["Sobota", "nieczynne"],
    ["Niedziela", "nieczynne"]
  ],

  // ceny druku, np. "1,00 zł"
  prices: [
    ["A4", "210 × 297 mm", "UZUPEŁNIJ", "UZUPEŁNIJ"],
    ["A3", "297 × 420 mm", "UZUPEŁNIJ", "UZUPEŁNIJ"],
    ["A2", "420 × 594 mm", "UZUPEŁNIJ", "UZUPEŁNIJ"],
    ["A1", "594 × 841 mm", "UZUPEŁNIJ", "UZUPEŁNIJ"],
    ["A0", "841 × 1189 mm", "UZUPEŁNIJ", "UZUPEŁNIJ"]
  ],
  printNote: "Ceny za jedną stronę. Przy większej liczbie kopii zapytaj o rabat.",

  // asortyment sklepu: [nazwa, opis]
  categories: [
    ["Zabawki", "Zabawki dla małych i dużych, gry, układanki i drobne upominki."],
    ["Artykuły szkolne", "Zeszyty, piórniki, plecaki, kredki, farby i przybory na lekcje plastyki."],
    ["Podręczniki", "Podręczniki i ćwiczenia do szkoły. Brakujące tytuły zamówimy."],
    ["Papier i biuro", "Papier do drukarki, bloki, kartony, koperty i artykuły biurowe."],
    ["Dla dzieci", "Kolorowanki, naklejki i kreatywne zestawy dla najmłodszych."],
    ["Druk 3D od ręki", "Fidgety, breloki i zabawki wydrukowane w naszej pracowni."]
  ],

  /* GALERIA
     plik: ścieżka do zdjęcia w folderze img/galeria, np. "img/galeria/pies-popiersie.jpg"
           (puste = ramka z opisem, czekająca na zdjęcie)
     kategoria: jedna z: "figurki", "druk3d", "sklep", "drukarki", "wydruki"
     opis: krótki podpis pod zdjęciem */
  galeria: [
    { plik: "", kategoria: "figurki", opis: "Figurka ze zdjęcia – cała postać" },
    { plik: "", kategoria: "figurki", opis: "Popiersie ze zdjęcia" },
    { plik: "", kategoria: "figurki", opis: "Figurka zwierzaka" },
    { plik: "", kategoria: "druk3d", opis: "Fidgety i zabawki z drukarki 3D" },
    { plik: "", kategoria: "druk3d", opis: "Model wydrukowany z pliku klienta" },
    { plik: "", kategoria: "sklep", opis: "Wnętrze sklepu" },
    { plik: "", kategoria: "sklep", opis: "Dział szkolny" },
    { plik: "", kategoria: "drukarki", opis: "Nasze drukarki 3D" },
    { plik: "", kategoria: "drukarki", opis: "Drukarka wielkoformatowa" },
    { plik: "", kategoria: "wydruki", opis: "Plakat w formacie A1" }
  ],
  kategorieGalerii: {
    figurki: "Figurki ze zdjęć",
    druk3d: "Druk 3D",
    sklep: "Sklep",
    drukarki: "Drukarki",
    wydruki: "Wydruki"
  },

  // zdjęcie zastępcze: pokazuje się w każdej pustej ramce galerii (puste = szara ramka z opisem)
  zdjecieZastepcze: "img/galeria/example.png",

  /* OPINIE Z GOOGLE – wybrane prawdziwe opinie, przepisane z Map Google.
     Google nie pozwala ich pobierać automatycznie za darmo, więc nowe dopisujesz ręcznie.
     ocena i liczba: z Map Google (zaktualizuj od czasu do czasu) */
  opinie: {
    ocena: "5,0",
    liczba: 45,
    lista: [
      { autor: "Dani", gwiazdki: 5, tekst: "Uwielbiamy to miejsce. Mają fantastyczny wybór książek dla dzieci, a także mnóstwo fajnych artykułów papierniczych. Nie mieszkamy już w Rzeszowie, ale zawsze, gdy tam jesteśmy, wpadamy i coś kupujemy. Poza tym właściciel udziela świetnych porad na temat literatury dziecięcej. Idealna dziesiątka!" },
      { autor: "Karol Nycz", gwiazdki: 5, tekst: "Super sklep polecam. Pan wie wszystko co potrzeba. Okładki tylko tutaj kupuje." },
      { autor: "Agnieszka K", gwiazdki: 5, tekst: "Bardzo polecam, super zaopatrzony sklep, bardzo miła obsługa :)" }
    ]
  }
};
