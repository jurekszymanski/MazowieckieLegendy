/* =====================================================================
   ŚLADAMI MAZOWIECKICH LEGEND – SILNIK GRY (jQuery)
   Treść gry jest w pliku js/dane.js – tutaj jest tylko logika.
   ===================================================================== */
(function ($, GRA, Stan) {
  "use strict";

  var P = GRA.przystanki;
  var KROKI = ["Legenda", "Prawda historyczna", "Fakt czy legenda?", "Zagadka"];
  var MAX_PUNKTOW = P.length * GRA.punktacja.zagadka[0] +
    P.reduce(function (s, p) { return s + p.faktCzyMit.length; }, 0) * GRA.punktacja.faktCzyMit +
    GRA.sekrety.length * GRA.punktacja.sekret;
  var WSZYSTKIE_ODZNAKI = P.map(function (p) { return $.extend({ sekretna: false }, p.odznaka); })
    .concat(GRA.sekrety.map(function (s) { return { id: s.id, nazwa: s.nazwa, ikona: s.ikona, sekretna: true }; }));
  var bezRuchu = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var aktualny = null;       // otwarty przystanek
  var aktualnyKrok = 0;
  var ostatniFokus = null;
  var doAnimacji = null;     // przystanek, którego odcinek szlaku narysujemy po zamknięciu karty

  /* ------------------------------------------------------------------
     NARZĘDZIA
     ------------------------------------------------------------------ */
  function indeks(id) {
    for (var i = 0; i < P.length; i++) { if (P[i].id === id) { return i; } }
    return -1;
  }
  function ukonczony(p) { return Stan.przystanek(p.id).ukonczony; }
  function odblokowany(p) {
    var i = indeks(p.id);
    return i === 0 || ukonczony(P[i - 1]);
  }
  function liczbaUkonczonych() { return P.filter(ukonczony).length; }
  function wszystkoUkonczone() { return liczbaUkonczonych() === P.length; }
  function nastepny() {
    for (var i = 0; i < P.length; i++) { if (!ukonczony(P[i])) { return P[i]; } }
    return null;
  }
  /* ---------- LOSOWANIE (nowe w każdej grze, zapamiętywane w stanie) ---------- */
  function tasuj(tab) {
    var t = tab.slice();
    for (var i = t.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), x = t[i];
      t[i] = t[j]; t[j] = x;
    }
    return t;
  }
  // losowa kolejność indeksów 0..n-1; opcjonalnie inna niż naturalna
  function permutacja(n, rozneOdNaturalnej) {
    var baza = [], i;
    for (i = 0; i < n; i++) { baza.push(i); }
    var p = tasuj(baza);
    for (var proba = 0; rozneOdNaturalnej && n > 1 && p.join() === baza.join() && proba < 20; proba++) { p = tasuj(baza); }
    return p;
  }
  // Każda gra losuje, która litera hasła kryje się na którym przystanku –
  // dzięki temu litery nie układają się same w gotowe słowo.
  function przydzialLiter() {
    var d = Stan.dane;
    if (!d.przydzialLiter || Object.keys(d.przydzialLiter).length !== P.length) {
      var lit = GRA.ustawienia.haslo.toUpperCase().split("");
      var perm = permutacja(lit.length, true);
      d.przydzialLiter = {};
      P.forEach(function (p, i) { d.przydzialLiter[p.id] = lit[perm[i % perm.length]]; });
      d.litery = P.filter(ukonczony).map(function (p) { return d.przydzialLiter[p.id]; });
      Stan.zapisz();
    }
    return d.przydzialLiter;
  }
  function literaDla(p) { return przydzialLiter()[p.id]; }
  // Z puli pytań przystanku losujemy jedno i tasujemy jego odpowiedzi.
  function zagadkaDla(p, st) {
    var pula = p.zagadki || [p.zagadka];
    var zmiana = false;
    if (typeof st.nrZagadki !== "number" || st.nrZagadki >= pula.length) {
      st.nrZagadki = Math.floor(Math.random() * pula.length); st.kolejnoscOdp = null; st.bledne = []; zmiana = true;
    }
    var Z = pula[st.nrZagadki];
    if (!st.kolejnoscOdp || st.kolejnoscOdp.length !== Z.odpowiedzi.length) {
      st.kolejnoscOdp = permutacja(Z.odpowiedzi.length); zmiana = true;
    }
    if (!st.bledne) { st.bledne = []; }
    if (zmiana) { Stan.zapisz(); }
    return Z;
  }
  function kolejnoscFcm(p, st) {
    if (!st.kolejnoscFcm || st.kolejnoscFcm.length !== p.faktCzyMit.length) {
      st.kolejnoscFcm = permutacja(p.faktCzyMit.length);
      Stan.zapisz();
    }
    return st.kolejnoscFcm;
  }

  function formatCzasu(sek) {
    var m = Math.floor(sek / 60), s = sek % 60;
    return m + " min " + (s < 10 ? "0" : "") + s + " s";
  }
  function akapity(teksty) {
    return $.map([].concat(teksty), function (t) { return $("<p>").text(t)[0]; });
  }
  function podpis(obraz) {
    var t = obraz.autor ? obraz.autor : "";
    if (obraz.licencja) { t += (t ? ", " : "") + obraz.licencja; }
    var $f = $("<figcaption>").text(t);
    if (obraz.zrodloUrl) {
      $f.append(" – ", $("<a>", { href: obraz.zrodloUrl, target: "_blank", rel: "noopener", text: "źródło" }));
    }
    return $f;
  }
  function toast(tekst, ikona) {
    var $t = $("<div class='toast'>").attr("role", "status");
    if (ikona) { $t.append($("<img>", { src: ikona, alt: "" })); }
    $t.append($("<span>").text(tekst));
    $("#toasty").append($t);
    setTimeout(function () { $t.addClass("widoczny"); }, 20);
    setTimeout(function () { $t.removeClass("widoczny"); setTimeout(function () { $t.remove(); }, 400); }, 3800);
  }

  /* ------------------------------------------------------------------
     DŹWIĘKI – syntezowane w przeglądarce (brak problemów z licencjami)
     ------------------------------------------------------------------ */
  var audioCtx = null;
  function dzwiek(rodzaj) {
    if (!Stan.dzwiek()) { return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { return; }
    audioCtx = audioCtx || new AC();
    var nuty = {
      dobrze: [[523, 0], [659, .09], [784, .18]],
      zle: [[196, 0], [165, .12]],
      litera: [[784, 0], [988, .1], [1319, .2]],
      skarb: [[523, 0], [659, .12], [784, .24], [1047, .36], [784, .5], [1047, .62]],
      klik: [[660, 0]]
    }[rodzaj] || [];
    var t0 = audioCtx.currentTime;
    nuty.forEach(function (n) {
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = rodzaj === "zle" ? "sawtooth" : "triangle";
      o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, t0 + n[1]);
      g.gain.exponentialRampToValueAtTime(0.18, t0 + n[1] + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + 0.28);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t0 + n[1]); o.stop(t0 + n[1] + 0.3);
    });
  }

  /* ------------------------------------------------------------------
     OKNA (modale)
     ------------------------------------------------------------------ */
  function otworzOkno(id) {
    ostatniFokus = document.activeElement;
    var $o = $("#" + id).addClass("otwarte").attr("aria-hidden", "false");
    $("body").addClass("okno-otwarte");
    setTimeout(function () {
      var $f = $o.find("[autofocus]:visible").first();
      if (!$f.length) { $f = $o.find("button, input, a, [tabindex='0']").filter(":visible").first(); }
      $f.trigger("focus");
    }, 60);
  }
  function zamknijOkno(id) {
    $("#" + id).removeClass("otwarte").attr("aria-hidden", "true");
    if (id === "okno-karta") {
      zatrzymajNagrania();
      var anim = doAnimacji; doAnimacji = null;
      setTimeout(function () { odswiezMape(anim); }, anim ? 350 : 0);
    }
    if (!$(".okno.otwarte").length) { $("body").removeClass("okno-otwarte"); }
    if (ostatniFokus && document.body.contains(ostatniFokus)) { $(ostatniFokus).trigger("focus"); }
  }

  /* ------------------------------------------------------------------
     PASEK GÓRNY: hasło, punkty, odznaki
     ------------------------------------------------------------------ */
  function rysujPasek(animujNowa) {
    var $h = $("#haslo").empty();
    var zebrane = Stan.dane.litery || [];
    P.forEach(function (p, i) {
      var l = zebrane[i], ma = !!l;
      var $l = $("<span class='litera'>").toggleClass("zdobyta", ma)
        .attr("aria-label", ma ? "litera " + l : "brak litery")
        .append($("<span class='tyl'>").text("?"), $("<span class='przod'>").text(l || ""));
      if (ma && animujNowa && i === zebrane.length - 1) { $l.addClass("animuj"); }
      $h.append($l);
    });
    $("#punkty").text(Stan.dane.punkty);
    $("#licznik-odznak").text(Stan.dane.odznaki.length + "/" + WSZYSTKIE_ODZNAKI.length);
    var n = liczbaUkonczonych();
    $("#postep-liczba").text(n + "/" + P.length);
    $("#postep-pasek span").css("width", (n / P.length * 100) + "%");
  }

  /* ------------------------------------------------------------------
     MAPA
     ------------------------------------------------------------------ */
  var KLODKA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>';
  var SYLWETKI = {
    perla: '<svg viewBox="-30 -30 60 60" aria-hidden="true"><circle class="biel" r="17"/><circle cx="-6" cy="-6" r="5" fill="#fff"/><circle class="biel" cx="-22" cy="18" r="6"/><circle class="biel" cx="21" cy="20" r="5"/></svg>',
    sroka: '<svg viewBox="-40 -24 80 44" aria-hidden="true"><path d="M-30,4 C-18,-14 8,-16 18,-4 L38,-10 L22,4 C10,16 -16,16 -30,4 Z"/><path class="biel" d="M-12,0 C-4,-8 8,-8 12,0 C4,6 -4,6 -12,0 Z"/><circle class="oko" cx="14" cy="-6" r="2"/></svg>'
  };

  function pozycjaCss($el, poz) {
    $el.css({ left: (poz.x / 10) + "%", top: (poz.y / 10) + "%" });
  }

  function budujPinezke(p, i) {
    var $b = $("<button type='button' class='pinezka'>")
      .attr("data-id", p.id)
      .attr("data-etykieta", p.etykieta || "dol")
      .html("<span class='krazek'><span class='numer'></span></span><span class='ikona-klodki'>" + KLODKA + "</span>")
      .append($("<span class='etykieta'>").text(p.nazwa.replace("Warszawa – ", "")));
    pozycjaCss($b, p.pozycja);
    $b.find(".numer").text(i + 1);
    return $b;
  }

  function sciezka(a, b, wygiecie) {
    var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    var dx = b.x - a.x, dy = b.y - a.y;
    var cx = mx - dy * wygiecie, cy = my + dx * wygiecie;
    return "M" + a.x + "," + a.y + " Q" + cx + "," + cy + " " + b.x + "," + b.y;
  }

  // Odcinki szlaku: [skąd (id przystanku), punkt początkowy, punkt końcowy, mapa]
  function odcinkiSzlaku() {
    var lista = [];
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1];
      if (a.mapa === b.mapa) {
        lista.push({ od: a.id, z: a.pozycja, do: b.pozycja, mapa: a.mapa });
      } else if (a.mapa === "mazowsze" && b.mapa === "warszawa") {
        lista.push({ od: a.id, z: a.pozycja, do: GRA.warszawaNaMapie, mapa: "mazowsze" });
      }
    }
    return lista;
  }

  function budujMape() {
    var ns = "http://www.w3.org/2000/svg";
    ["mazowsze", "warszawa"].forEach(function (nazwa) {
      var $w = $(".warstwa-" + nazwa);
      $w.find(".tlo-mapy").attr({ src: GRA.mapy[nazwa].plik, alt: GRA.mapy[nazwa].opis });
    });

    // szlak (SVG nad mapą)
    odcinkiSzlaku().forEach(function (o, i) {
      var svg = $(".warstwa-" + o.mapa + " svg.szlak")[0];
      var d = sciezka(o.z, o.do, i % 2 ? -0.18 : 0.18);
      var defs = svg.querySelector("defs") || svg.appendChild(document.createElementNS(ns, "defs"));
      var maska = document.createElementNS(ns, "mask");
      maska.setAttribute("id", "maska-" + i);
      maska.setAttribute("maskUnits", "userSpaceOnUse");
      var mp = document.createElementNS(ns, "path");
      mp.setAttribute("d", d); mp.setAttribute("class", "odslona"); mp.setAttribute("pathLength", "1");
      maska.appendChild(mp); defs.appendChild(maska);

      var tlo = document.createElementNS(ns, "path");
      tlo.setAttribute("d", d); tlo.setAttribute("class", "trasa-cien");
      var trasa = document.createElementNS(ns, "path");
      trasa.setAttribute("d", d); trasa.setAttribute("class", "trasa");
      trasa.setAttribute("mask", "url(#maska-" + i + ")");
      svg.appendChild(tlo); svg.appendChild(trasa);
      $(mp).attr("data-od", o.od);
    });

    // pinezki przystanków
    P.forEach(function (p, i) {
      $(".warstwa-" + p.mapa + " .pinezki").append(budujPinezke(p, i));
    });

    // znacznik Warszawy na mapie Mazowsza
    var $wwa = $("<button type='button' class='pinezka miasto' data-id='warszawa'>")
      .attr("data-etykieta", GRA.warszawaNaMapie.etykieta || "dol")
      .html("<span class='wieze' aria-hidden='true'></span><span class='ikona-klodki'>" + KLODKA + "</span>")
      .append($("<span class='etykieta'>").text("Warszawa"));
    pozycjaCss($wwa, GRA.warszawaNaMapie);
    $(".warstwa-mazowsze .pinezki").append($wwa);
    $(".warstwa-mazowsze").css("transform-origin", (GRA.warszawaNaMapie.x / 10) + "% " + (GRA.warszawaNaMapie.y / 10) + "%");
    $(".warstwa-warszawa").css("transform-origin", (GRA.warszawaNaMapie.x / 10) + "% " + (GRA.warszawaNaMapie.y / 10) + "%");

    // sekrety
    GRA.sekrety.forEach(function (s) {
      var $s = $("<button type='button' class='sekret'>")
        .attr({ "data-id": s.id, "aria-label": "Coś się tu kryje…" })
        .html(SYLWETKI[s.id] || "");
      pozycjaCss($s, s.pozycja);
      $(".warstwa-mazowsze .pinezki").append($s);
    });
  }

  function odswiezMape(animujOd) {
    P.forEach(function (p) {
      var $p = $(".pinezka[data-id='" + p.id + "']");
      var stan = ukonczony(p) ? "ukonczony" : (odblokowany(p) ? "aktywny" : "zablokowany");
      $p.removeClass("ukonczony aktywny zablokowany").addClass(stan)
        .attr("aria-label", p.nazwa + " – " + { ukonczony: "odwiedzony, litera " + literaDla(p), aktywny: "kliknij, aby odwiedzić", zablokowany: "zablokowany" }[stan]);
      if (stan === "ukonczony") { $p.find(".numer").text(literaDla(p)); }
    });

    // Warszawa: stan zbiorczy
    var wwa = P.filter(function (p) { return p.mapa === "warszawa"; });
    var wStan = wwa.every(ukonczony) ? "ukonczony" : (wwa.some(odblokowany) ? "aktywny" : "zablokowany");
    $(".pinezka.miasto").removeClass("ukonczony aktywny zablokowany").addClass(wStan)
      .attr("aria-label", "Warszawa – " + (wStan === "zablokowany" ? "zablokowana" : "kliknij, aby przybliżyć plan miasta"));

    // szlak
    $("svg.szlak .odslona").each(function () {
      var od = $(this).attr("data-od");
      var zrobione = ukonczony(P[indeks(od)]);
      $(this).toggleClass("odkryta", zrobione);
      if (zrobione && od === animujOd && !bezRuchu) {
        $(this).removeClass("odkryta");
        this.getBoundingClientRect(); // wymuszenie przeliczenia przed animacją
        $(this).addClass("odkryta");
      }
    });

    // znalezione sekrety
    $(".sekret").each(function () {
      $(this).toggleClass("znaleziony", Stan.dane.sekrety.indexOf($(this).attr("data-id")) !== -1);
    });

    // podpowiedź
    var n = nastepny();
    var $w = $("#wskazowka");
    if (!n) {
      $w.text("Wszystkie litery zebrane! Otwórz Skarb Mazowsza.");
    } else if (n.mapa === "warszawa" && !$("#mapa").hasClass("zoom-warszawa")) {
      $w.text("Następny przystanek czeka w Warszawie – kliknij miasto na mapie.");
    } else {
      $w.text("Kliknij pulsującą pinezkę: " + n.nazwa + ".");
    }
    $("#btn-skarb").prop("hidden", !wszystkoUkonczone());
    rysujPasek();
  }

  function przybliz(naWarszawe) {
    $("#mapa").toggleClass("zoom-warszawa", naWarszawe);
    $(".warstwa-warszawa").attr("aria-hidden", naWarszawe ? "false" : "true")
      .find("button").attr("tabindex", naWarszawe ? null : "-1");
    $(".warstwa-mazowsze").attr("aria-hidden", naWarszawe ? "true" : "false")
      .find("button").attr("tabindex", naWarszawe ? "-1" : null);
    odswiezMape();
    setTimeout(function () {
      (naWarszawe ? $(".warstwa-warszawa .powrot") : $(".pinezka.miasto")).trigger("focus");
    }, bezRuchu ? 0 : 700);
  }

  /* ------------------------------------------------------------------
     KARTA PRZYSTANKU
     ------------------------------------------------------------------ */
  function otworzPrzystanek(p) {
    aktualny = p;
    var st = Stan.przystanek(p.id);
    aktualnyKrok = st.ukonczony ? 0 : Math.min(st.krok, KROKI.length - 1);
    $("#karta-tytul").text(p.nazwa);
    $("#karta-podtytul").text(p.podtytul);
    otworzOkno("okno-karta");
    pokazKrok(aktualnyKrok);
    dzwiek("klik");
  }

  function pokazKrok(k) {
    var p = aktualny, st = Stan.przystanek(p.id);
    aktualnyKrok = k;
    if (k > st.krok) { st.krok = k; Stan.zapisz(); }

    // zakładki kroków
    var $kroki = $("#karta-kroki").empty();
    KROKI.forEach(function (nazwa, i) {
      var dostepny = st.ukonczony || i <= st.krok;
      $kroki.append($("<li>").append(
        $("<button type='button'>").text((i + 1) + ". " + nazwa)
          .toggleClass("biezacy", i === k).toggleClass("zaliczony", i < st.krok || st.ukonczony)
          .prop("disabled", !dostepny).attr("aria-current", i === k ? "step" : null)
          .on("click", function () { pokazKrok(i); })
      ));
    });

    zatrzymajNagrania();
    var $tresc = $("#karta-tresc").empty().scrollTop(0);
    $("#okno-karta .okno-panel").toggleClass("noc", k === 0);
    [rysujLegende, rysujFakty, rysujFaktCzyMit, rysujZagadke][k]($tresc, p, st);
    odswiezNawigacje();
  }

  function odswiezNawigacje() {
    var st = Stan.przystanek(aktualny.id), k = aktualnyKrok;
    $("#karta-wstecz").prop("hidden", k === 0);
    var $d = $("#karta-dalej");
    if (k < KROKI.length - 1) {
      var blokada = k === 2 && !st.ukonczony && Object.keys(st.fcm).length < aktualny.faktCzyMit.length;
      $d.prop("hidden", false).prop("disabled", blokada)
        .text(blokada ? "Oceń wszystkie stwierdzenia" : "Dalej: " + KROKI[k + 1] + " →");
    } else {
      $d.prop("hidden", !st.ukonczony).prop("disabled", false).text("Wróć na mapę →");
    }
  }

  function zatrzymajNagrania() {
    $("#karta-tresc audio").each(function () { this.pause(); });
    if (window.Muzyka) { window.Muzyka.przycisz(false); }
  }

  function rysujLegende($t, p) {
    var L = p.legenda;
    $t.append($("<h3 class='naglowek-kroku'>").text("Legenda – wersja z dreszczykiem"));
    var $ilu = null;
    if (L.ilustracja) {
      var $img = $("<img>", { src: L.ilustracja.plik, alt: L.ilustracja.opis });
      $ilu = $("<figure class='ilustracja'>").append($img, podpis(L.ilustracja));
      // rysunek w pionie (np. skan kartki A4) – stoi obok tekstu zamiast nad nim
      var sprawdzPion = function () {
        var el = $img[0];
        if (el.naturalHeight > el.naturalWidth * 1.05) { $ilu.addClass("pionowa"); }
      };
      if ($img[0].complete && $img[0].naturalWidth) { sprawdzPion(); } else { $img.one("load", sprawdzPion); }
    }
    if (L.audio) {
      var $a = $("<audio controls preload='none'>").attr("src", L.audio);
      $a.on("error", function () { $(this).closest(".odtwarzacz").remove(); });
      // na czas nagrania muzyka w tle cichnie
      $a.on("play", function () { if (window.Muzyka) { window.Muzyka.przycisz(true); } });
      $a.on("pause ended", function () { if (window.Muzyka) { window.Muzyka.przycisz(false); } });
      $t.append($("<div class='odtwarzacz'>").append($("<span>").text("🎧 Posłuchaj legendy:"), $a));
    } else if (GRA.ustawienia.trybRoboczy) {
      $t.append($("<p class='do-uzupelnienia'>").text("Miejsce na nagranie audio legendy (wpisz ścieżkę w dane.js → legenda.audio)."));
    }
    $t.append($ilu, $("<div class='tekst-legendy'>").append(akapity(L.tekst)), $("<div class='czysc'>"));
  }

  function rysujFakty($t, p) {
    var F = p.fakty;
    $t.append($("<h3 class='naglowek-kroku'>").text("Prawda historyczna – co mówią fakty?"));
    if (F.zdjecie) {
      $t.append($("<figure class='zdjecie'>").append(
        $("<img>", { src: F.zdjecie.plik, alt: F.zdjecie.opis, loading: "lazy" }), podpis(F.zdjecie)));
    } else if (GRA.ustawienia.trybRoboczy) {
      $t.append($("<div class='do-uzupelnienia zaslepka-zdjecia'>").text("Miejsce na zdjęcie z Wikimedia Commons (z podanym autorem i licencją) lub własne zdjęcie zespołu."));
    }
    $t.append($("<div class='tekst-faktow'>").append(akapity(F.tekst)));
  }

  function rysujFaktCzyMit($t, p, st) {
    $t.append($("<h3 class='naglowek-kroku'>").text("Fakt czy legenda?"),
      $("<p class='instrukcja'>").text("Oceń każde zdanie. Za każdą trafną ocenę zdobywasz " + GRA.punktacja.faktCzyMit + " pkt."));
    var $lista = $("<ol class='fcm'>");
    kolejnoscFcm(p, st).forEach(function (i) {
      var z = p.faktCzyMit[i];
      var $li = $("<li>").append($("<p class='zdanie'>").text(z.tekst));
      var $wyn = $("<p class='wynik' aria-live='polite'>");
      var $btns = $("<div class='fcm-przyciski'>");
      [["FAKT", true], ["LEGENDA", false]].forEach(function (opcja) {
        $btns.append($("<button type='button'>").text(opcja[0]).addClass(opcja[1] ? "b-fakt" : "b-legenda")
          .on("click", function () {
            if (st.fcm.hasOwnProperty(i)) { return; }
            var dobrze = opcja[1] === z.fakt;
            st.fcm[i] = dobrze;
            if (dobrze) { Stan.dodajPunkty(GRA.punktacja.faktCzyMit); } else { Stan.zapisz(); }
            dzwiek(dobrze ? "dobrze" : "zle");
            pokazWynik();
            $(this).addClass("wybrany");
            rysujPasek();
            odswiezNawigacje();
          }));
      });
      function pokazWynik() {
        var dobrze = st.fcm[i];
        $li.addClass(dobrze ? "trafione" : "pudlo");
        $btns.find("button").prop("disabled", true);
        $btns.find(z.fakt ? ".b-fakt" : ".b-legenda").addClass("poprawna");
        $wyn.text((dobrze ? "✔ Dobrze! " : "✘ Niestety. ") + z.wyjasnienie);
      }
      $li.append($btns, $wyn);
      if (st.fcm.hasOwnProperty(i)) { pokazWynik(); }
      $lista.append($li);
    });
    $t.append($lista);
  }

  function rysujZagadke($t, p, st) {
    var Z = zagadkaDla(p, st);
    $t.append($("<h3 class='naglowek-kroku'>").text("Zagadka strażnika"),
      $("<p class='pytanie'>").text(Z.pytanie));
    var $odp = $("<div class='odpowiedzi'>");
    var $kom = $("<div class='komunikat' aria-live='assertive'>");
    var litery = "ABCDEF";
    // odpowiedzi w wylosowanej kolejności; „i” to numer odpowiedzi w dane.js
    st.kolejnoscOdp.forEach(function (i, poz) {
      var $b = $("<button type='button' class='odpowiedz'>")
        .append($("<span class='lit'>").text(litery[poz]), $("<span>").text(Z.odpowiedzi[i]));
      if (st.ukonczony) {
        $b.prop("disabled", true).toggleClass("poprawna", i === Z.poprawna);
      } else if (st.bledne.indexOf(i) !== -1) {
        $b.prop("disabled", true).addClass("bledna");
      }
      $b.on("click", function () {
        if (st.ukonczony) { return; }
        st.proby += 1;
        if (i === Z.poprawna) {
          var pkt = GRA.punktacja.zagadka[Math.min(st.proby, GRA.punktacja.zagadka.length) - 1];
          st.ukonczony = true;
          st.punktyZagadki = pkt;
          st.krok = KROKI.length - 1;
          Stan.dane.litery = (Stan.dane.litery || []).concat([literaDla(p)]);
          st.nrLitery = Stan.dane.litery.length;
          Stan.dodajPunkty(pkt);
          var nowa = Stan.dodajOdznake(p.odznaka.id);
          dzwiek("litera");
          doAnimacji = p.id;
          rysujPasek(true);
          if (nowa) {
            setTimeout(function () { toast("Nowa odznaka: " + p.odznaka.nazwa, p.odznaka.ikona); }, 600);
          }
          pokazKrok(KROKI.length - 1);
          $("#karta-tresc .komunikat").addClass("swiezy");
        } else {
          st.bledne.push(i);
          Stan.zapisz();
          dzwiek("zle");
          $(this).addClass("bledna").prop("disabled", true);
          $kom.removeClass("dobry").addClass("zly").empty()
            .append($("<p>").text("To nie ta odpowiedź. " + (Z.podpowiedz || "Spróbuj jeszcze raz!")));
          $odp.addClass("trzes");
          setTimeout(function () { $odp.removeClass("trzes"); }, 500);
          $t.find(".instrukcja").text("Za poprawną odpowiedź teraz: " +
            GRA.punktacja.zagadka[Math.min(st.proby + 1, GRA.punktacja.zagadka.length) - 1] + " pkt.");
        }
      });
      $odp.append($b);
    });
    $t.append($odp, $kom);
    if (st.ukonczony) {
      var lit = literaDla(p);
      var nagroda = (p.nagroda || Z.nagroda || "Brawo!") + " Zdobywasz " + (st.nrLitery || "") +
        (st.nrLitery ? ". " : "") + "literę hasła: " + lit;
      $kom.addClass("dobry").append($("<p class='nagroda'>").text(nagroda),
        $("<div class='litera-nagroda'>").text(lit),
        st.punktyZagadki ? $("<p class='zdobyte'>").text("Zdobyte punkty za zagadkę: +" + st.punktyZagadki) : null);
    } else {
      var pkt = GRA.punktacja.zagadka[Math.min(st.proby + 1, GRA.punktacja.zagadka.length) - 1];
      $t.find(".pytanie").after($("<p class='instrukcja'>").text("Za poprawną odpowiedź teraz: " + pkt + " pkt."));
    }
  }

  /* ------------------------------------------------------------------
     SEKRETY
     ------------------------------------------------------------------ */
  function znajdzSekret(id) {
    var s = GRA.sekrety.filter(function (x) { return x.id === id; })[0];
    if (!s) { return; }
    if (Stan.dane.sekrety.indexOf(id) !== -1) {
      toast(s.nazwa + " – ten sekret jest już odkryty!", s.ikona);
      return;
    }
    Stan.dane.sekrety.push(id);
    Stan.dodajOdznake(id);
    Stan.dodajPunkty(GRA.punktacja.sekret);
    dzwiek("litera");
    toast(s.komunikat + " +" + GRA.punktacja.sekret + " pkt i sekretna odznaka!", s.ikona);
    odswiezMape();
  }

  /* ------------------------------------------------------------------
     ODZNAKI I RANKING
     ------------------------------------------------------------------ */
  function pokazOdznaki() {
    var $g = $("#lista-odznak").empty();
    WSZYSTKIE_ODZNAKI.forEach(function (o) {
      var ma = Stan.maOdznake(o.id);
      $g.append($("<li>").toggleClass("brak", !ma).append(
        $("<img>", { src: o.ikona, alt: "" }),
        $("<strong>").text(ma || !o.sekretna ? o.nazwa : "Sekretna odznaka"),
        $("<small>").text(ma ? "zdobyta" : (o.sekretna ? "Coś ukrywa się na mapie Mazowsza…" : "jeszcze przed Tobą"))));
    });
    otworzOkno("okno-odznaki");
  }

  function pokazRanking(podswietl) {
    var lista = Stan.ranking();
    var $tb = $("#tabela-rankingu tbody").empty();
    if (!lista.length) {
      $tb.append($("<tr>").append($("<td colspan='5' class='pusto'>").text("Księga jest jeszcze pusta – bądź pierwszy!")));
    }
    lista.forEach(function (w, i) {
      $tb.append($("<tr>").toggleClass("ty", podswietl && w.id === podswietl).append(
        $("<td>").text(i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : (i + 1) + "."),
        $("<td>").text(w.gracz), $("<td>").text(w.punkty), $("<td>").text(formatCzasu(w.czas)),
        $("<td>").text(w.odznaki + "/" + WSZYSTKIE_ODZNAKI.length)));
    });
    otworzOkno("okno-ranking");
  }

  /* ------------------------------------------------------------------
     FINAŁ I DYPLOM
     ------------------------------------------------------------------ */
  function otworzFinal() {
    // kafelki: zebrane litery w losowej kolejności – nigdy od razu w gotowym słowie
    var litery = P.map(literaDla), haslo = GRA.ustawienia.haslo.toUpperCase();
    var tasowane = tasuj(litery);
    for (var proba = 0; tasowane.join("") === haslo && proba < 20; proba++) { tasowane = tasuj(litery); }
    $("#final-kafelki").empty().append(tasowane.map(function (l) { return $("<span class='kafelek'>").text(l)[0]; }));
    $("#final-pytanie").text(GRA.final.pytanie);
    $("#final-komunikat").text("").removeClass("zly");
    $("#skrzynia").removeClass("otwarta");
    $("#form-haslo").show();
    $("#haslo-pole").val("");
    otworzOkno("okno-final");
  }

  function sprawdzHaslo(e) {
    e.preventDefault();
    var wpis = $.trim($("#haslo-pole").val()).toUpperCase();
    if (wpis !== GRA.ustawienia.haslo.toUpperCase()) {
      dzwiek("zle");
      $("#final-komunikat").addClass("zly").text("Skarbiec ani drgnął… Spróbuj ułożyć litery inaczej.");
      $("#form-haslo").addClass("trzes");
      setTimeout(function () { $("#form-haslo").removeClass("trzes"); }, 500);
      return;
    }
    $("#form-haslo").hide();
    $("#final-komunikat").removeClass("zly").text("Hasło poprawne! Skarbiec się otwiera…");
    $("#skrzynia").addClass("otwarta");
    dzwiek("skarb");
    konfetti();

    var pierwszyRaz = !Stan.dane.koniec;
    if (pierwszyRaz) {
      Stan.dane.koniec = Date.now();
      Stan.zapisz();
      var id = "w" + Stan.dane.koniec;
      Stan.dane.idRankingu = id;
      Stan.zapisz();
      Stan.dodajDoRankingu({ id: id, gracz: Stan.dane.gracz, punkty: Stan.dane.punkty,
        czas: Stan.czasGrySek(), odznaki: Stan.dane.odznaki.length, data: new Date().toISOString().slice(0, 10) });
    }
    setTimeout(function () { zamknijOkno("okno-final"); pokazDyplom(); }, bezRuchu ? 400 : 2200);
  }

  function pokazDyplom() {
    $("#dyplom-imie").text(Stan.dane.gracz);
    $("#dyplom-punkty").text(Stan.dane.punkty + " / " + MAX_PUNKTOW);
    $("#dyplom-czas").text(formatCzasu(Stan.czasGrySek()));
    $("#dyplom-data").text(new Date(Stan.dane.koniec || Date.now()).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" }));
    $("#dyplom-szkola").text(GRA.ustawienia.szkola);
    $("#dyplom-tekst").text(GRA.final.gratulacje);
    var $o = $("#dyplom-odznaki").empty();
    WSZYSTKIE_ODZNAKI.forEach(function (o) {
      if (Stan.maOdznake(o.id)) { $o.append($("<img>", { src: o.ikona, alt: o.nazwa, title: o.nazwa })); }
    });
    var url = GRA.ustawienia.ankietaUrl;
    $("#dyplom-ankieta").prop("hidden", !url).attr("href", url || "#");
    otworzOkno("okno-dyplom");
  }

  /* ------------------------------------------------------------------
     KONFETTI (własny, mały skrypt na <canvas>)
     ------------------------------------------------------------------ */
  function konfetti() {
    if (bezRuchu) { return; }
    var c = document.getElementById("konfetti"), ctx = c.getContext("2d");
    c.width = window.innerWidth; c.height = window.innerHeight;
    var kolory = ["#c9a227", "#f0c75e", "#9b2f1f", "#f6ebcf", "#4f7da3", "#6f7d45"];
    var czastki = [];
    for (var i = 0; i < 180; i++) {
      czastki.push({ x: c.width / 2 + (Math.random() - .5) * 120, y: c.height * .45,
        vx: (Math.random() - .5) * 14, vy: -Math.random() * 15 - 4, r: Math.random() * 6 + 4,
        k: kolory[i % kolory.length], obr: Math.random() * 6, vo: (Math.random() - .5) * .3 });
    }
    var start = performance.now();
    $(c).addClass("aktywny");
    (function klatka(t) {
      ctx.clearRect(0, 0, c.width, c.height);
      czastki.forEach(function (p) {
        p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.obr += p.vo;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.obr);
        ctx.fillStyle = p.k; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
      });
      if (t - start < 3500) { requestAnimationFrame(klatka); }
      else { ctx.clearRect(0, 0, c.width, c.height); $(c).removeClass("aktywny"); }
    })(start);
  }

  /* ------------------------------------------------------------------
     START GRY
     ------------------------------------------------------------------ */
  function ekranStartowy() {
    $("#prolog").empty().append(akapity(GRA.prolog));
    otworzOkno("okno-start");
  }

  function rozpocznij(e) {
    e.preventDefault();
    var imie = $.trim($("#imie-gracza").val()).slice(0, 24);
    if (!imie) {
      $("#start-blad").text("Wpisz pseudonim lub nazwę drużyny.");
      $("#imie-gracza").trigger("focus");
      return;
    }
    Stan.dane.gracz = imie;
    Stan.dane.start = Date.now();
    Stan.zapisz();
    zamknijOkno("okno-start");
    startMuzyki();
    $("#nazwa-gracza").text(imie);
    toast("Powodzenia, " + imie + "! Ruszaj do Czerska.");
    odswiezMape();
  }

  /* ------------------------------------------------------------------
     MUZYKA W TLE (js/muzyka.js)
     ------------------------------------------------------------------ */
  function ustawPrzyciskMuzyki() {
    var wl = Stan.muzyka();
    $("#btn-muzyka").attr("aria-pressed", wl ? "true" : "false")
      .attr("title", wl ? "Wyłącz muzykę" : "Włącz muzykę")
      .toggleClass("wylaczony", !wl);
  }
  function startMuzyki() {
    if (window.Muzyka && Stan.muzyka()) { window.Muzyka.start(); }
  }

  function ustawPrzyciskDzwieku() {
    var wl = Stan.dzwiek();
    $("#btn-dzwiek").attr("aria-pressed", wl ? "true" : "false")
      .attr("title", wl ? "Wyłącz efekty dźwiękowe" : "Włącz efekty dźwiękowe")
      .find(".ikona").text(wl ? "🔊" : "🔈");
  }

  $(function () {
    document.title = GRA.ustawienia.tytul + " – gra";
    $("body").toggleClass("tryb-roboczy", !!GRA.ustawienia.trybRoboczy);
    budujMape();
    odswiezMape();
    ustawPrzyciskDzwieku();
    ustawPrzyciskMuzyki();
    if (window.Muzyka) { window.Muzyka.ustaw({ plik: GRA.ustawienia.muzykaPlik || "" }); }
    // przeglądarki pozwalają włączyć dźwięk dopiero po pierwszym kliknięciu
    $(document).one("pointerdown keydown", function () { if (Stan.dane.gracz) { startMuzyki(); } });
    $(".warstwa-warszawa button").attr("tabindex", "-1");

    // zdarzenia mapy
    $("#mapa").on("click", ".pinezka", function () {
      var id = $(this).attr("data-id");
      if (id === "warszawa") {
        if ($(this).hasClass("zablokowany")) {
          toast("Warszawa jest jeszcze zamknięta. Najpierw: " + nastepny().nazwa + ".");
          return;
        }
        przybliz(true);
        return;
      }
      var p = P[indeks(id)];
      if (!odblokowany(p)) {
        dzwiek("zle");
        toast("Ten przystanek jest jeszcze zamknięty. Najpierw: " + nastepny().nazwa + ".");
        return;
      }
      otworzPrzystanek(p);
    });
    $("#mapa").on("click", ".sekret", function () { znajdzSekret($(this).attr("data-id")); });
    $(".warstwa-warszawa .powrot").on("click", function () { przybliz(false); });

    // karta
    $("#karta-dalej").on("click", function () {
      if (aktualnyKrok < KROKI.length - 1) { pokazKrok(aktualnyKrok + 1); }
      else {
        zamknijOkno("okno-karta");
        var n = nastepny();
        if (!n) { setTimeout(otworzFinal, 400); }
        else if (n.mapa === "warszawa" && aktualny.mapa === "mazowsze") {
          toast("Szlak prowadzi do Warszawy! Kliknij miasto na mapie.");
        }
      }
    });
    $("#karta-wstecz").on("click", function () { if (aktualnyKrok > 0) { pokazKrok(aktualnyKrok - 1); } });

    // zamykanie okien
    $(document).on("click", "[data-zamknij]", function () { zamknijOkno($(this).closest(".okno").attr("id")); });
    $(document).on("keydown", function (e) {
      if (e.key === "Escape") {
        var $o = $(".okno.otwarte").last();
        if ($o.length && $o.attr("id") !== "okno-start") { zamknijOkno($o.attr("id")); }
      }
    });
    $(".okno").on("click", function (e) {
      if (e.target === this && this.id !== "okno-start") { zamknijOkno(this.id); }
    });

    // pasek narzędzi
    $("#btn-odznaki").on("click", pokazOdznaki);
    $("#btn-ranking").on("click", function () { pokazRanking(Stan.dane.idRankingu); });
    $("#btn-muzyka").on("click", function () {
      var wl = !Stan.muzyka();
      Stan.ustawMuzyke(wl);
      ustawPrzyciskMuzyki();
      if (window.Muzyka) { if (wl) { window.Muzyka.start(); } else { window.Muzyka.stop(); } }
    });
    $("#btn-dzwiek").on("click", function () { Stan.ustawDzwiek(!Stan.dzwiek()); ustawPrzyciskDzwieku(); dzwiek("klik"); });
    $("#btn-reset, #dyplom-od-nowa").on("click", function () {
      if (window.confirm("Rozpocząć grę od nowa? Postęp zostanie skasowany (Księga Rekordów zostaje).")) {
        Stan.reset();
        location.reload();
      }
    });
    $("#btn-wyczysc-ranking").on("click", function () {
      if (window.confirm("Wyczyścić całą Księgę Rekordów na tym urządzeniu?")) { Stan.wyczyscRanking(); pokazRanking(); }
    });
    $("#btn-skarb").on("click", function () {
      if (Stan.dane.koniec) { pokazDyplom(); } else { otworzFinal(); }
    });
    $("#form-haslo").on("submit", sprawdzHaslo);
    $("#form-start").on("submit", rozpocznij);
    $("#dyplom-drukuj").on("click", function () { window.print(); });
    $("#dyplom-ranking").on("click", function () { pokazRanking(Stan.dane.idRankingu); });

    // pierwsze wejście czy powrót?
    if (!Stan.dane.gracz) {
      ekranStartowy();
    } else {
      $("#nazwa-gracza").text(Stan.dane.gracz);
      if (Stan.dane.koniec) { $("#btn-skarb").text("📜 Pokaż mój dyplom"); }
      toast("Witaj ponownie, " + Stan.dane.gracz + "! Twój postęp został zapamiętany.");
    }
  });

})(jQuery, window.GRA, window.Stan);
