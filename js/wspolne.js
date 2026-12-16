/* =====================================================================
   SKRYPTY WSPÓLNE DLA STRON SERWISU (strona główna, o projekcie,
   źródła, plakat). Każda funkcja uruchamia się tylko wtedy, gdy na
   stronie jest odpowiedni element.
   ===================================================================== */
(function ($) {
  "use strict";
  var GRA = window.GRA || { ustawienia: {}, przystanki: [] };

  function procent(x, suma) { return suma ? Math.round(x / suma * 100) : 0; }

  /* ---------- menu: zaznaczenie bieżącej strony ---------- */
  function menu() {
    var plik = location.pathname.split("/").pop() || "index.html";
    $(".menu a").each(function () {
      if ($(this).attr("href") === plik) { $(this).attr("aria-current", "page"); }
    });
  }

  /* ---------- strona główna: karty miejsc z dane.js ---------- */
  function kartyMiejsc() {
    var $k = $("#karty-miejsc");
    if (!$k.length) { return; }
    GRA.przystanki.forEach(function (p, i) {
      var il = p.legenda && p.legenda.ilustracja;
      $k.append($("<article class='karta-miejsca'>").append(
        il ? $("<img>", { src: il.plik, alt: il.opis }) : null,
        $("<div class='opis'>").append(
          $("<span class='nr'>").text(i + 1),
          $("<h3>").text(p.nazwa),
          $("<p>").text(p.podtytul))));
    });
  }

  /* ---------- źródła: tabela grafik generowana z dane.js ---------- */
  function zrodla() {
    var $t = $("#tabela-grafik tbody");
    if (!$t.length) { return; }
    var wiersze = [];
    GRA.przystanki.forEach(function (p) {
      if (p.legenda && p.legenda.ilustracja) { wiersze.push([p.nazwa + " – ilustracja legendy", p.legenda.ilustracja]); }
      if (p.fakty && p.fakty.zdjecie) { wiersze.push([p.nazwa + " – zdjęcie", p.fakty.zdjecie]); }
      else { wiersze.push([p.nazwa + " – zdjęcie", null]); }
    });
    wiersze.forEach(function (w) {
      var o = w[1];
      var $tr = $("<tr>");
      if (!o) {
        $tr.addClass("do-uzupelnienia").append($("<td>").text("—"), $("<td>").text(w[0]),
          $("<td colspan='3'>").text("[DO UZUPEŁNIENIA] brak zdjęcia – dodajcie je w dane.js razem z autorem i licencją"));
      } else {
        $tr.append(
          $("<td>").append($("<img>", { src: o.plik, alt: "" })),
          $("<td>").text(w[0]),
          $("<td>").text(o.autor || "[DO UZUPEŁNIENIA]"),
          $("<td>").text(o.licencja || "[DO UZUPEŁNIENIA]"),
          $("<td>").append(o.zrodloUrl ? $("<a>", { href: o.zrodloUrl, target: "_blank", rel: "noopener", text: "link" }) : "—"));
      }
      $t.append($tr);
    });
    var $b = $("#bibliografia");
    (GRA.bibliografia || []).forEach(function (p) {
      var nr = 0;
      $b.append($("<h3 class='zrodla-przystanek'>").text(p.przystanek));
      (p.grupy || []).forEach(function (g) {
        var $ol = $("<ol class='zrodla-lista'>").attr("start", nr + 1);
        (g.pozycje || []).forEach(function (poz) {
          nr += 1;
          var $tyt = poz.url ? $("<a>", { href: poz.url, target: "_blank", rel: "noopener", text: poz.tytul })
                             : $("<span>").text(poz.tytul);
          $ol.append($("<li>").append($tyt, poz.opis ? " – " + poz.opis : ""));
        });
        $b.append($("<p class='zrodla-grupa'>").append($("<strong>").text(g.nazwa)), $ol);
      });
    });
    if (GRA.dostepDoZrodel && $b.length) {
      $b.after($("<p>").text("Dostęp do źródeł internetowych: " + GRA.dostepDoZrodel + "."));
    }
  }

  /* ---------- o projekcie: wykresy wyników ankiety ---------- */
  function wykresy() {
    var $w = $("#wykresy"), A = window.ANKIETA;
    if (!$w.length || !A) { return; }
    if (A.przykladowe) {
      $("#ankieta-uwaga").prop("hidden", false);
    }
    $("#ankieta-n").text(A.liczbaOsob);
    $("#ankieta-data").text(A.data);
    A.pytania.forEach(function (q, qi) {
      var suma = q.odpowiedzi.reduce(function (s, o) { return s + o.liczba; }, 0);
      var max = Math.max.apply(null, q.odpowiedzi.map(function (o) { return o.liczba; })) || 1;
      var $fig = $("<figure class='wykres'>").attr("aria-labelledby", "wq" + qi);
      $fig.append($("<h3>").attr("id", "wq" + qi).text(q.pytanie), $("<p class='n'>").text("Liczba odpowiedzi: " + suma));
      var $tab = $("<table class='tabela'>").append($("<thead>").append($("<tr>").append(
        $("<th>").text("Odpowiedź"), $("<th>").text("Liczba osób"), $("<th>").text("Procent"))));
      var $tb = $("<tbody>");
      q.odpowiedzi.forEach(function (o) {
        var p = procent(o.liczba, suma);
        var szer = (o.liczba / max * 68) + "%";   // 68% – zostawiamy miejsce na podpis wartości
        var opis = o.etykieta + ": " + o.liczba + " os. (" + p + "%)";
        $fig.append($("<div class='slupek'>").attr("title", opis).append(
          $("<span class='etykieta-slupka'>").text(o.etykieta),
          $("<span class='tor' aria-hidden='true'>").css("--w", szer).append(
            $("<span class='wypelnienie'>").attr("data-w", szer),
            $("<span class='wartosc'>").text(p + "% (" + o.liczba + ")"))));
        $tb.append($("<tr>").append($("<td>").text(o.etykieta), $("<td>").text(o.liczba), $("<td>").text(p + "%")));
      });
      $fig.append($("<details class='tabela-danych'>").append($("<summary>").text("Pokaż tabelę z danymi"), $tab.append($tb)));
      $w.append($fig);
    });
    // animacja słupków, gdy wykresy pojawią się na ekranie
    function pokaz() { $w.find(".wypelnienie").each(function () { $(this).css("width", $(this).attr("data-w")); }); }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { pokaz(); io.disconnect(); } }, { threshold: .2 });
      io.observe($w[0]);
    } else { pokaz(); }
  }

  /* ---------- galeria z powiększeniem ---------- */
  function galeria() {
    var $g = $(".galeria");
    if (!$g.length) { return; }
    var $lb = $("<div class='lightbox' role='dialog' aria-modal='true' aria-label='Powiększone zdjęcie'>")
      .append($("<button type='button' class='btn btn-ikona' aria-label='Zamknij'>").text("✕"), $("<img alt=''>"), $("<p>"));
    $("body").append($lb);
    var ostatni = null;
    function zamknij() { $lb.removeClass("otwarty"); if (ostatni) { ostatni.focus(); } }
    $g.on("click", "a", function (e) {
      e.preventDefault();
      ostatni = this;
      var $img = $(this).find("img");
      $lb.find("img").attr({ src: $(this).attr("href"), alt: $img.attr("alt") });
      $lb.find("p").text($img.attr("alt"));
      $lb.addClass("otwarty").find("button").trigger("focus");
    });
    $lb.on("click", function (e) { if (e.target === this || $(e.target).is("button")) { zamknij(); } });
    $(document).on("keydown", function (e) { if (e.key === "Escape" && $lb.hasClass("otwarty")) { zamknij(); } });
  }

  /* ---------- plakat: kod QR z adresu strony ---------- */
  function plakat() {
    var $qr = $("#qr");
    if (!$qr.length) { return; }
    var url = GRA.ustawienia.adresStrony;
    if (!url) {
      $qr.addClass("do-uzupelnienia").css({ display: "grid", placeItems: "center", textAlign: "center", fontSize: "12px" })
        .text("Wpisz adres strony w dane.js → ustawienia.adresStrony, a kod QR pojawi się tutaj.");
      $("#adres-strony").text("[adres strony po publikacji]");
      return;
    }
    $("#adres-strony").text(url.replace(/^https?:\/\//, ""));
    if (window.QRCode) {
      new window.QRCode($qr[0], { text: url, width: 400, height: 400, colorDark: "#141a26", colorLight: "#ffffff", correctLevel: window.QRCode.CorrectLevel.M });
    }
  }

  /* ---------- pola z ustawień (szkoła, ankieta) ---------- */
  function ustawienia() {
    var u = GRA.ustawienia;
    $("body").toggleClass("tryb-roboczy", !!u.trybRoboczy);
    $("[data-ustawienie='szkola']").text(u.szkola || "");
    $("[data-ustawienie='tytul']").text(u.tytul || "");
    var $a = $("[data-ustawienie='ankieta']");
    if (u.ankietaUrl) { $a.attr("href", u.ankietaUrl).prop("hidden", false); }
    else { $a.prop("hidden", true); }
    $(".rok").text(new Date().getFullYear());
  }

  $(function () {
    ustawienia();
    menu();
    kartyMiejsc();
    zrodla();
    wykresy();
    galeria();
    plakat();
  });
})(jQuery);
