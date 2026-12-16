/* =====================================================================
   MUZYKA W TLE – utwór generowany na żywo w przeglądarce (Web Audio API).
   ---------------------------------------------------------------------
   Nastrój: średniowieczna, tajemnicza noc nad zamkiem. Tonacja d-moll:
   • burdon (niski, stały dźwięk jak w lirze korbowej / dudach),
   • powolne akordy „chóru” (Dm – C – B – A), z pogłosem jak w kamiennej sali,
   • szarpane dźwięki przypominające lutnię – za każdym razem inna melodia,
   • cichy szum wiatru.
   Wszystko jest syntezowane w kodzie, więc to utwór własny – bez problemów
   z prawami autorskimi. Jeśli w dane.js ustawimy muzykaPlik, zamiast
   generatora odtwarzany jest wskazany plik (w pętli).
   ===================================================================== */
(function (window) {
  "use strict";

  var GLOSNOSC = 0.5;          // głośność całej muzyki (0–1)
  var TAKT = 0.62;             // długość jednej „ćwierćnuty” w sekundach (tempo ~ 97 BPM / 2)
  var BEATY_NA_AKORD = 16;     // ile ćwierćnut trwa jeden akord (~10 s)

  // częstotliwości dźwięków (Hz)
  var N = { A2: 110, Bb2: 116.54, C3: 130.81, Cis3: 138.59, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196, A3: 220,
            D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, Bb4: 466.16, C5: 523.25, Cis5: 554.37, D5: 587.33, E5: 659.25, F5: 698.46, A5: 880 };

  var AKORDY = [
    { glosy: [N.D3, N.F3, N.A3], skala: [N.D4, N.E4, N.F4, N.G4, N.A4, N.C5, N.D5, N.F5] },          // d-moll
    { glosy: [N.C3, N.E3, N.G3], skala: [N.C5, N.E4, N.G4, N.A4, N.D5, N.E5, N.G4, N.C5] },           // C-dur
    { glosy: [N.Bb2, N.D3, N.F3], skala: [N.D4, N.F4, N.G4, N.A4, N.Bb4, N.D5, N.F5, N.A4] },         // B-dur
    { glosy: [N.A2, N.Cis3, N.E3], skala: [N.E4, N.A4, N.Cis5, N.E5, N.A4, N.G4, N.F4, N.E4] }        // A-dur (dominanta)
  ];

  var ctx = null, glowny = null, poglos = null, wejscieEfektow = null;
  var harmonogram = null, nastepnyBeat = 0, beat = 0, pozycjaMelodii = 3;
  var wezlyStale = [];
  var plikAudio = null, ustawienia = { plik: "" };
  var gra = false, przyciszona = false;

  /* ---------- pomocnicze ---------- */
  function impulsPoglosu(sek, zanik) {
    var dl = ctx.sampleRate * sek, bufor = ctx.createBuffer(2, dl, ctx.sampleRate);
    for (var k = 0; k < 2; k++) {
      var d = bufor.getChannelData(k);
      for (var i = 0; i < dl; i++) { d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dl, zanik); }
    }
    return bufor;
  }

  function szum(sek) {
    var dl = ctx.sampleRate * sek, bufor = ctx.createBuffer(1, dl, ctx.sampleRate), d = bufor.getChannelData(0);
    var ost = 0;
    for (var i = 0; i < dl; i++) { ost = (ost + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = ost * 3.5; } // „brązowy” szum
    return bufor;
  }

  function budujTor() {
    var AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    glowny = ctx.createGain();
    glowny.gain.value = 0.0001;
    var kompresor = ctx.createDynamicsCompressor();
    glowny.connect(kompresor); kompresor.connect(ctx.destination);

    poglos = ctx.createConvolver();
    poglos.buffer = impulsPoglosu(4.5, 2.6);
    var mokry = ctx.createGain(); mokry.gain.value = 0.55;
    poglos.connect(mokry); mokry.connect(glowny);

    // wspólne wejście: trochę „na sucho”, dużo w pogłos
    wejscieEfektow = ctx.createGain();
    var suchy = ctx.createGain(); suchy.gain.value = 0.45;
    wejscieEfektow.connect(suchy); suchy.connect(glowny);
    wejscieEfektow.connect(poglos);

    // echo dla „lutni”
    var echo = ctx.createDelay(2); echo.delayTime.value = TAKT * 1.5;
    var sprzezenie = ctx.createGain(); sprzezenie.gain.value = 0.28;
    var filtrEcha = ctx.createBiquadFilter(); filtrEcha.type = "lowpass"; filtrEcha.frequency.value = 1800;
    echo.connect(filtrEcha); filtrEcha.connect(sprzezenie); sprzezenie.connect(echo);
    filtrEcha.connect(wejscieEfektow);
    budujTor.echo = echo;
  }

  /* ---------- warstwy stałe: burdon i wiatr ---------- */
  function startBurdonu() {
    var filtr = ctx.createBiquadFilter(); filtr.type = "lowpass"; filtr.frequency.value = 420; filtr.Q.value = 2;
    var g = ctx.createGain(); g.gain.value = 0.11;
    [[73.42, "sawtooth", 0], [73.42, "sawtooth", 6], [110, "triangle", -4], [36.71, "sine", 0]].forEach(function (o) {
      var osc = ctx.createOscillator(); osc.type = o[1]; osc.frequency.value = o[0]; osc.detune.value = o[2];
      osc.connect(filtr); osc.start(); wezlyStale.push(osc);
    });
    // powolne „oddychanie” barwy burdonu
    var lfo = ctx.createOscillator(); lfo.frequency.value = 0.05;
    var lfoG = ctx.createGain(); lfoG.gain.value = 180;
    lfo.connect(lfoG); lfoG.connect(filtr.frequency); lfo.start(); wezlyStale.push(lfo);
    filtr.connect(g); g.connect(wejscieEfektow);

    // wiatr
    var src = ctx.createBufferSource(); src.buffer = szum(6); src.loop = true;
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 500; bp.Q.value = 0.6;
    var wg = ctx.createGain(); wg.gain.value = 0.05;
    var wlfo = ctx.createOscillator(); wlfo.frequency.value = 0.09;
    var wlfoG = ctx.createGain(); wlfoG.gain.value = 0.045;
    wlfo.connect(wlfoG); wlfoG.connect(wg.gain);
    var flfo = ctx.createOscillator(); flfo.frequency.value = 0.031;
    var flfoG = ctx.createGain(); flfoG.gain.value = 300;
    flfo.connect(flfoG); flfoG.connect(bp.frequency);
    src.connect(bp); bp.connect(wg); wg.connect(glowny);
    src.start(); wlfo.start(); flfo.start();
    wezlyStale.push(src, wlfo, flfo);
  }

  /* ---------- akord „chóru” ---------- */
  function graj_akord(akord, t, dlugosc) {
    var narast = 3, wybrzm = 4;
    var filtr = ctx.createBiquadFilter(); filtr.type = "lowpass"; filtr.frequency.value = 950; filtr.Q.value = 0.7;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + narast);
    g.gain.setValueAtTime(0.06, t + dlugosc - 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dlugosc + wybrzm);
    filtr.connect(g); g.connect(wejscieEfektow);
    akord.glosy.forEach(function (f) {
      [-7, 7].forEach(function (rozstr) {
        var o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; o.detune.value = rozstr;
        o.connect(filtr); o.start(t); o.stop(t + dlugosc + wybrzm + 0.1);
      });
    });
  }

  /* ---------- szarpnięcie „lutni” ---------- */
  function szarpnij(f, t, glosnosc) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(glosnosc, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    var filtr = ctx.createBiquadFilter(); filtr.type = "lowpass";
    filtr.frequency.setValueAtTime(f * 6, t);
    filtr.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.4);
    [[1, "triangle", 1], [2, "sine", 0.35], [3, "sine", 0.12]].forEach(function (h) {
      var o = ctx.createOscillator(); o.type = h[1]; o.frequency.value = f * h[0];
      var hg = ctx.createGain(); hg.gain.value = h[2];
      o.connect(hg); hg.connect(filtr); o.start(t); o.stop(t + 1.7);
    });
    filtr.connect(g); g.connect(wejscieEfektow); g.connect(budujTor.echo);
  }

  /* ---------- planowanie nut z wyprzedzeniem ---------- */
  function zaplanuj() {
    while (nastepnyBeat < ctx.currentTime + 0.6) {
      var nrAkordu = Math.floor(beat / BEATY_NA_AKORD) % AKORDY.length;
      var akord = AKORDY[nrAkordu];
      var wTakcie = beat % BEATY_NA_AKORD;
      if (wTakcie === 0) { graj_akord(akord, nastepnyBeat, BEATY_NA_AKORD * TAKT); }

      // melodia: spokojne frazy z pauzami, błądzenie po skali akordu
      var faza = Math.floor(beat / (BEATY_NA_AKORD * 2)) % 2;      // co drugi „okres” – cisza dla oddechu
      var szansa = faza === 0 ? 0.55 : 0.18;
      if (wTakcie % 2 === 0 || Math.random() < 0.25) {
        if (Math.random() < szansa) {
          pozycjaMelodii += [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
          pozycjaMelodii = Math.max(0, Math.min(akord.skala.length - 1, pozycjaMelodii));
          var lekkieOpoznienie = (Math.random() - 0.5) * 0.03;     // „ludzkie” niedokładności
          szarpnij(akord.skala[pozycjaMelodii], nastepnyBeat + Math.max(0, lekkieOpoznienie), 0.09 + Math.random() * 0.05);
          if (Math.random() < 0.15) { szarpnij(akord.glosy[0] * 2, nastepnyBeat + 0.04, 0.05); } // dwudźwięk
        }
      }
      // rzadki, wysoki „dzwonek” – tajemnica
      if (wTakcie === 8 && Math.random() < 0.35) { szarpnij(N.A5, nastepnyBeat, 0.035); }

      nastepnyBeat += TAKT;
      beat++;
    }
  }

  /* ---------- API ---------- */
  var Muzyka = {
    ustaw: function (opcje) { ustawienia = opcje || ustawienia; },

    gra: function () { return gra; },

    start: function () {
      if (gra) { return; }
      gra = true;
      if (ustawienia.plik) {
        plikAudio = plikAudio || new Audio(ustawienia.plik);
        plikAudio.loop = true;
        plikAudio.volume = przyciszona ? 0.08 : 0.4;
        var p = plikAudio.play();
        if (p && p.catch) { p.catch(function () { gra = false; }); }
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { gra = false; return; }
      if (!ctx) {
        budujTor();
        startBurdonu();
        nastepnyBeat = ctx.currentTime + 0.3;
      }
      ctx.resume();
      if (nastepnyBeat < ctx.currentTime) { nastepnyBeat = ctx.currentTime + 0.3; }
      var t = ctx.currentTime;
      glowny.gain.cancelScheduledValues(t);
      glowny.gain.setValueAtTime(Math.max(glowny.gain.value, 0.0001), t);
      glowny.gain.exponentialRampToValueAtTime(przyciszona ? GLOSNOSC * 0.2 : GLOSNOSC, t + 4);
      zaplanuj();
      harmonogram = setInterval(zaplanuj, 150);
    },

    stop: function () {
      if (!gra) { return; }
      gra = false;
      if (plikAudio) { plikAudio.pause(); return; }
      if (!ctx) { return; }
      clearInterval(harmonogram);
      var t = ctx.currentTime;
      glowny.gain.cancelScheduledValues(t);
      glowny.gain.setValueAtTime(Math.max(glowny.gain.value, 0.0001), t);
      glowny.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      setTimeout(function () { if (!gra && ctx) { ctx.suspend(); } }, 1400);
    },

    // chwilowe ściszenie muzyki (np. gdyby gra odtwarzała inny dźwięk)
    przycisz: function (tak) {
      przyciszona = !!tak;
      if (plikAudio) { plikAudio.volume = tak ? 0.08 : 0.4; return; }
      if (!ctx || !gra) { return; }
      var t = ctx.currentTime;
      glowny.gain.cancelScheduledValues(t);
      glowny.gain.setValueAtTime(Math.max(glowny.gain.value, 0.0001), t);
      glowny.gain.exponentialRampToValueAtTime(tak ? GLOSNOSC * 0.2 : GLOSNOSC, t + 0.8);
    }
  };

  window.Muzyka = Muzyka;
})(window);
