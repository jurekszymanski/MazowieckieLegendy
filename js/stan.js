/* =====================================================================
   STAN GRY – zapis postępu i rankingu w pamięci przeglądarki (localStorage).
   Bez bazy danych: każde urządzenie pamięta własny postęp i własną
   „Księgę Rekordów”.
   ===================================================================== */
(function (window) {
  "use strict";

  var KLUCZ_STANU = "slady-legend-stan-v1";
  var KLUCZ_RANKINGU = "slady-legend-ranking-v1";
  var KLUCZ_DZWIEKU = "slady-legend-dzwiek-v1";
  var KLUCZ_MUZYKI = "slady-legend-muzyka-v1";

  function czytaj(klucz, domyslnie) {
    try {
      var s = window.localStorage.getItem(klucz);
      return s ? JSON.parse(s) : domyslnie;
    } catch (e) {
      return domyslnie;
    }
  }

  function zapisz(klucz, wartosc) {
    try {
      window.localStorage.setItem(klucz, JSON.stringify(wartosc));
    } catch (e) { /* np. tryb prywatny bez pamięci – gra działa dalej bez zapisu */ }
  }

  function nowyStan() {
    return {
      wersja: 1,
      gracz: "",
      start: null,          // znacznik czasu rozpoczęcia
      koniec: null,         // znacznik czasu ukończenia (po wpisaniu hasła)
      punkty: 0,
      przystanki: {},       // id -> { krok, ukonczony, proby, fcm: {indeks: true/false} }
      odznaki: [],          // id zdobytych odznak
      litery: [],           // zebrane litery, w kolejności zdobywania
      przydzialLiter: null  // losowy przydział liter hasła do przystanków (nowy w każdej grze)
    };
  }

  // Zapis z wcześniejszej wersji gry: sekrety na mapie (po 50 pkt) zostały usunięte
  function migruj(d) {
    if (!d) { return d; }
    if (d.sekrety && d.sekrety.length) { d.punkty = Math.max(0, (d.punkty || 0) - 50 * d.sekrety.length); }
    delete d.sekrety;
    d.odznaki = (d.odznaki || []).filter(function (id) { return ["pies", "perla", "sroka"].indexOf(id) === -1; });
    return d;
  }

  var Stan = {
    dane: migruj(czytaj(KLUCZ_STANU, null)) || nowyStan(),

    zapisz: function () { zapisz(KLUCZ_STANU, this.dane); },

    reset: function () {
      this.dane = nowyStan();
      this.zapisz();
    },

    przystanek: function (id) {
      if (!this.dane.przystanki[id]) {
        this.dane.przystanki[id] = { krok: 0, ukonczony: false, proby: 0, fcm: {} };
      }
      return this.dane.przystanki[id];
    },

    dodajPunkty: function (ile) {
      this.dane.punkty += ile;
      this.zapisz();
    },

    maOdznake: function (id) { return this.dane.odznaki.indexOf(id) !== -1; },

    dodajOdznake: function (id) {
      if (this.maOdznake(id)) { return false; }
      this.dane.odznaki.push(id);
      this.zapisz();
      return true;
    },

    czasGrySek: function () {
      if (!this.dane.start) { return 0; }
      var koniec = this.dane.koniec || Date.now();
      return Math.round((koniec - this.dane.start) / 1000);
    },

    /* ---------- Księga Rekordów ---------- */
    ranking: function () { return czytaj(KLUCZ_RANKINGU, []); },

    dodajDoRankingu: function (wpis) {
      var lista = this.ranking();
      lista.push(wpis);
      lista.sort(function (a, b) {
        return (b.punkty - a.punkty) || (a.czas - b.czas);
      });
      lista = lista.slice(0, 10);
      zapisz(KLUCZ_RANKINGU, lista);
      return lista;
    },

    wyczyscRanking: function () { zapisz(KLUCZ_RANKINGU, []); },

    /* ---------- Dźwięk (domyślnie wyłączony) ---------- */
    dzwiek: function () { return czytaj(KLUCZ_DZWIEKU, false) === true; },
    ustawDzwiek: function (wl) { zapisz(KLUCZ_DZWIEKU, !!wl); },

    /* ---------- Muzyka w tle (domyślnie włączona) ---------- */
    muzyka: function () { return czytaj(KLUCZ_MUZYKI, true) !== false; },
    ustawMuzyke: function (wl) { zapisz(KLUCZ_MUZYKI, !!wl); }
  };

  window.Stan = Stan;
})(window);
