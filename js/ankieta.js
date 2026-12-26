/* =====================================================================
   WYNIKI ANKIETY EWALUACYJNEJ – wpisywane ręcznie przez zespół
   ---------------------------------------------------------------------
   1. Przeprowadźcie ankietę (Google Forms) po lekcji z grą.
   2. Z podsumowania odpowiedzi przepiszcie LICZBĘ osób przy każdej
      odpowiedzi (nie procenty – policzą się same).
   3. Zmieńcie "przykladowe: true" na false.
   Wykresy na stronie „O projekcie” narysują się automatycznie.
   ===================================================================== */
window.ANKIETA = {
  przykladowe: false,         // true = dane przykładowe (na stronie pojawi się ostrzeżenie)
  data: "",                   // data lekcji, np. "15 grudnia 2026 r." (puste = nie pokazujemy)
  liczbaOsob: 38,             // ile osób wypełniło ankietę (uczniowie klas 7B i 8C, plik doc/wynikiAnkiet.xlsx)

  pytania: [
    {
      pytanie: "Czy gra pomogła Ci zapamiętać fakty o historii Mazowsza?",
      odpowiedzi: [
        { etykieta: "Zdecydowanie tak", liczba: 22 },
        { etykieta: "Raczej tak",       liczba: 14 },
        { etykieta: "Raczej nie",       liczba: 2 },
        { etykieta: "Zdecydowanie nie", liczba: 0 }
      ]
    },
    {
      pytanie: "Która legenda zaciekawiła Cię najbardziej?",
      odpowiedzi: [
        { etykieta: "Żółta Dama (Liw)",          liczba: 10 },
        { etykieta: "Bazyliszek (Warszawa)",     liczba: 12 },
        { etykieta: "Złota Kaczka (Warszawa)",   liczba: 10 },
        { etykieta: "Skarby Bony (Czersk)",      liczba: 6 }
      ]
    },
    {
      pytanie: "Czy gra była łatwa w obsłudze?",
      odpowiedzi: [
        { etykieta: "Tak",           liczba: 35 },
        { etykieta: "Trochę trudna", liczba: 3 },
        { etykieta: "Nie",           liczba: 0 }
      ]
    },
    {
      pytanie: "Czy poleciłbyś/poleciłabyś grę kolegom?",
      odpowiedzi: [
        { etykieta: "Tak",       liczba: 30 },
        { etykieta: "Nie wiem",  liczba: 8 },
        { etykieta: "Nie",       liczba: 0 }
      ]
    }
  ]
};
