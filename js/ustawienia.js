/* ==============================================================
   USTAWIENIA SKLEPU – jedyny plik, który trzeba edytować.
   Zmieniaj tylko tekst w cudzysłowach.
   Wpis zaczynający się od "UZUPEŁNIJ" pokazuje się na stronie
   jako żółta ramka, żeby było widać, czego jeszcze brakuje.
   ============================================================== */
const SKLEP = {
  nazwa: "Sklep Agrafka",
  // pełna nazwa firmy, jak w CEIDG, np. "Agrafka Anna Kowalska"
  firma: "UZUPEŁNIJ: pełna nazwa firmy",
  nip: "UZUPEŁNIJ: NIP",
  regon: "UZUPEŁNIJ: REGON",
  email: "UZUPEŁNIJ: e-mail sklepu",
  // numer WhatsApp z kierunkowym 48, bez spacji i plusa, np. 48600123456
  whatsapp: "UZUPEŁNIJ: numer WhatsApp",
  // adres sklepu w trzech częściach (Google pokaże go w wynikach wyszukiwania)
  ulica: "UZUPEŁNIJ: ulica i numer",
  kodPocztowy: "UZUPEŁNIJ: 35-000",
  miasto: "Rzeszów",
  // adres formularza z FormSubmit, najlepiej losowy kod: https://formsubmit.co/abc123...
  formAction: "UZUPEŁNIJ: adres formularza",
  // po ilu dniach od odbioru zamówienia usuwacie zdjęcia i pliki klienta
  dniPrzechowywania: "30",

  // godziny: pierwsza kolumna to dni, druga to godziny w formacie 9:00–17:00 (albo "nieczynne")
  hours: [
    ["Poniedziałek – piątek", "UZUPEŁNIJ: np. 9:00–17:00"],
    ["Sobota", "UZUPEŁNIJ: np. 9:00–13:00"],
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
  }
};
