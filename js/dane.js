/* =====================================================================
   ŚLADAMI MAZOWIECKICH LEGEND – TREŚĆ GRY
   ---------------------------------------------------------------------
   To jest JEDYNY plik, który trzeba edytować, aby zmienić teksty gry.
   Zasady:
   • Teksty wpisujemy w cudzysłowach "...". Jeśli w tekście potrzebny jest
     cudzysłów, używamy polskich „…”.
   • Każde zdjęcie MUSI mieć wypełnione: autor, licencja, zrodloUrl
     (np. z Wikimedia Commons) – podpis i strona „Źródła” utworzą się same.
   • Pliki audio wrzucamy do folderu audio/ i wpisujemy ścieżkę,
     np. audio: "audio/czersk.mp3". Pusty tekst "" = brak odtwarzacza.
   • Po każdej zmianie odśwież stronę w przeglądarce (F5).
   ===================================================================== */

window.GRA = {

  /* ---------- USTAWIENIA OGÓLNE ---------- */
  ustawienia: {
    tytul: "Śladami mazowieckich legend",
    podtytul: "Interaktywna mapa tajemnic Mazowsza",
    haslo: "MURY",                   // litery hasła są w każdej grze losowo rozdzielane między przystanki
    // Adres strony po publikacji na GitHub Pages (potrzebny do kodu QR na plakacie)
    adresStrony: "https://jurekszymanski.github.io/MazowieckieLegendy/",
    // Link do ankiety ewaluacyjnej (Google Forms)
    ankietaUrl: "",                // [DO UZUPEŁNIENIA]
    szkola: "Szkoła Podstawowa nr 77 im. Wandy Chotomskiej w Warszawie",
    // Muzyka w tle: "" = muzyka generowana na żywo w przeglądarce (utwór własny, bez licencji).
    // Można wpisać własny plik, np. "audio/muzyka.mp3" (tylko utwór własny lub na licencji CC0 / CC BY!).
    muzykaPlik: "",
    // true = pokazuje żółte ramki „DO UZUPEŁNIENIA”; przed publikacją zmień na false
    trybRoboczy: true
  },

  /* ---------- PUNKTACJA ---------- */
  punktacja: {
    zagadka: [100, 50, 20],        // za trafienie w 1., 2., 3. (i kolejnej) próbie
    faktCzyMit: 20,                // za każde trafione stwierdzenie
    sekret: 50                     // za znalezienie ukrytego sekretu na mapie
  },

  /* ---------- PROLOG (ekran startowy gry) ---------- */
  prolog: [
    "Stary kronikarz z Czerska przez całe życie spisywał mazowieckie legendy. Pewnej burzliwej nocy wiatr porwał jego mapę i rozrzucił strzępy po całym Mazowszu.",
    "Na każdym strzępie ukryta jest jedna litera tajemnego hasła. Kto zbierze wszystkie cztery, otworzy Skarb Mazowsza.",
    "Uważaj jednak: w każdym miejscu legenda miesza się z prawdą. Tylko ten, kto odróżni fakty od zmyśleń, dotrze do końca szlaku."
  ],

  /* ---------- MAPY ---------- */
  mapy: {
    mazowsze: { plik: "img/mapa-mazowsza.svg", opis: "Stylizowana mapa województwa mazowieckiego z rzekami i miejscami legend" },
    warszawa: { plik: "img/warszawa.svg",      opis: "Stylizowany plan Starego Miasta i Skarpy Wiślanej w Warszawie" }
  },
  // Punkt „Warszawa” na mapie Mazowsza – po kliknięciu przybliża plan miasta
  warszawaNaMapie: { x: 472, y: 504, etykieta: "lewo" },

  /* ---------- SEKRETY (ukryte na mapie Mazowsza) ---------- */
  sekrety: [
    { id: "perla", nazwa: "Perła królowej Bony", pozycja: { x: 560, y: 640 },
      ikona: "img/odznaki/perla.svg",
      komunikat: "Znalazłeś jedną z rozsypanych pereł królowej Bony! Tej Biała Dama już nie zgubi." },
    { id: "sroka", nazwa: "Sroka z Liwu", pozycja: { x: 712, y: 410 },
      ikona: "img/odznaki/sroka.svg",
      komunikat: "Oto sroka z Liwu! To w sroczym gnieździe odnalazły się pierścienie Ludwiki." }
  ],

  /* ---------- PRZYSTANKI (kolejność = kolejność na szlaku) ---------- */
  przystanki: [

    /* ============ 1. CZERSK ============ */
    {
      id: "czersk",
      nazwa: "Zamek w Czersku",
      podtytul: "Biała Dama i perły królowej Bony",
      mapa: "mazowsze",
      pozycja: { x: 517, y: 593 },
      etykieta: "prawo",      // położenie podpisu: "dol", "prawo", "lewo" lub "gora"
      odznaka: { id: "bona", nazwa: "Strażnik pereł Bony", ikona: "img/odznaki/bona.svg" },

      legenda: {
        tekst: [
          "Z zamkiem w Czersku wiąże się opowieść o królowej Bonie i zagubionych perłach. Podobno w 1556 roku, kiedy królowa wyjeżdżała z Polski do Włoch, pękł sznur, na którym były nawleczone jej perły. Klejnoty rozsypały się po zamkowej posadzce. Służba chciała je pozbierać, ale królowa nie pozwoliła na to.",
          "Od tamtej pory, jak głosi legenda, w czasie pełni księżyca po zamku pojawia się Biała Dama. Ma zbierać rozsypane perły, ale za każdym razem klejnoty wymykają jej się z rąk i znów spadają na ziemię. Podobno można ją spotkać nocą, gdy na zamkowych murach robi się cicho."
        ],
        audio: "",   // [DO UZUPEŁNIENIA] np. "audio/czersk.mp3" – nagranie uczniów
        ilustracja: { plik: "img/ilustracje/czersk.jpg", opis: "Rysunek kredkami: zamek w Czersku z dwiema wieżami i bramą na zielonym, kwiecistym wzgórzu w słońcu",
                      autor: "Rysunek ucznia – zespół projektu", licencja: "utwór własny zespołu", zrodloUrl: "" }
      },

      fakty: {
        tekst: [
          "Zamek w Czersku powstał na przełomie XIV i XV wieku z inicjatywy księcia mazowieckiego Janusza I Starszego. Zbudowano go na miejscu wcześniejszego grodu. Czersk był wtedy ważnym ośrodkiem Mazowsza i siedzibą książąt.",
          "Dawniej w pobliżu zamkowego wzgórza płynęła Wisła. Z czasem rzeka zmieniła swój bieg, a jej dawne koryto pozostało w postaci jeziora. W XVI wieku zamkiem zajmowała się królowa Bona, która przyczyniła się do jego rozbudowy. W okolicy rozwijały się też uprawy owoców i winorośli. Nie oznacza to jednak, że to właśnie Bona zapoczątkowała je w Czersku.",
          "Zamek został poważnie zniszczony podczas potopu szwedzkiego w 1656 roku. Do dziś można zobaczyć jego ruiny, mury obronne i trzy wieże: bramną oraz dwie okrągłe."
        ],
        zdjecie: { plik: "img/przystanki/czersk.jpg",
                   opis: "Ruiny zamku w Czersku: czworoboczna wieża bramna z herbami, ceglany most i okrągłe wieże na wzgórzu",
                   autor: "Fot. Dogorydnem, via Wikimedia Commons", licencja: "CC BY-SA 4.0",
                   zrodloUrl: "https://commons.wikimedia.org/wiki/File:Zamek_Ksi%C4%85%C5%BC%C4%85t_Mazowieckich_w_Czersku_(widok_o_%C5%9Bwicie).jpg" }
      },

      // Stwierdzenia do mini-gry „Fakt czy legenda?” – DO WERYFIKACJI z nauczycielem historii
      faktCzyMit: [
        { tekst: "Dawniej w pobliżu zamkowego wzgórza w Czersku płynęła Wisła.", fakt: true,
          wyjasnienie: "To fakt! Rzeka zmieniła bieg, a po jej dawnym korycie zostało jezioro." },
        { tekst: "W czasie pełni księżyca po zamku w Czersku chodzi Biała Dama i zbiera perły królowej Bony.", fakt: false,
          wyjasnienie: "To legenda. Opowieść o rozsypanych perłach i Białej Damie jest podaniem, a nie potwierdzonym wydarzeniem." },
        { tekst: "W XVI wieku królowa Bona przyczyniła się do rozbudowy zamku w Czersku.", fakt: true,
          wyjasnienie: "To fakt! Bona zarządzała zamkiem w XVI wieku. Uwaga: to nie znaczy, że to ona zapoczątkowała w okolicy uprawy owoców." }
      ],

      // Pula pytań – w każdej grze losowane jest JEDNO pytanie, a odpowiedzi są tasowane.
      // „poprawna” to numer poprawnej odpowiedzi liczony od 0 (w kolejności zapisanej tutaj).
      nagroda: "Brawo! Biała Dama pozwoliła Ci przejść.",
      zagadki: [
        { pytanie: "Która z poniższych informacji o Zamku w Czersku jest prawdziwa?",
          odpowiedzi: ["Zamek zbudowano w XIX wieku jako pałac letni dla królów Polski.",
                       "Dawniej w pobliżu zamkowego wzgórza płynęła Wisła, zanim zmieniła swój bieg.",
                       "Królowa Bona kazała zburzyć wszystkie zamkowe wieże."],
          poprawna: 1, podpowiedz: "Wróć do części „Prawda historyczna” i poszukaj informacji o rzece." },
        { pytanie: "Który książę mazowiecki wzniósł murowany zamek w Czersku?",
          odpowiedzi: ["Janusz I Starszy", "Bolesław Krzywousty", "Zygmunt III Waza"],
          poprawna: 0, podpowiedz: "Z inicjatywy tego samego księcia zaczęto też budować zamek w Liwie." },
        { pytanie: "Ile wież zamku w Czersku zachowało się do dziś?",
          odpowiedzi: ["Dwie", "Trzy", "Pięć"],
          poprawna: 1, podpowiedz: "Policz wieże wymienione w ostatnim akapicie „Prawdy historycznej”." },
        { pytanie: "Co, według legendy, rozsypało się na zamkowej posadzce, gdy królowa Bona wyjeżdżała do Włoch?",
          odpowiedzi: ["Złote monety", "Perły z zerwanego sznura", "Klucze do skarbca"],
          poprawna: 1, podpowiedz: "Wróć do pierwszego akapitu legendy – co pękło?" }
      ]
    },

    /* ============ 2. LIW ============ */
    {
      id: "liw",
      nazwa: "Zamek w Liwie",
      podtytul: "Klątwa pierścieni i zjawa Żółtej Damy",
      mapa: "mazowsze",
      pozycja: { x: 662, y: 448 },
      etykieta: "gora",
      odznaka: { id: "liw", nazwa: "Detektyw z Liwu", ikona: "img/odznaki/liw.svg" },

      legenda: {
        tekst: [
          "Według legendy na zamku w Liwie pojawia się czasem duch kobiety w żółtej sukni. Nazywa się ją Żółtą Damą, a ma nią być Ludwika z Szujskich Kuczyńska, żona kasztelana liwskiego.",
          "Podobno jej mąż podarował jej trzy cenne pierścienie. Kiedy klejnoty zaginęły, oskarżył żonę o to, że oddała je innemu mężczyźnie. Ludwika przysięgała, że jest niewinna, ale mąż jej nie uwierzył. Kobieta została skazana na śmierć.",
          "Dopiero po jej śmierci pierścienie miały się odnaleźć w gnieździe sroki. Mąż zrozumiał wtedy, że niesłusznie oskarżył żonę. Legenda mówi, że z rozpaczy rzucił się z zamkowej wieży. Od tej pory duch Ludwiki ma czasem pojawiać się na zamku i pokazywać dłonie, jakby chciała udowodnić, że nie miała nic wspólnego ze zniknięciem pierścieni."
        ],
        audio: "",   // [DO UZUPEŁNIENIA] np. "audio/liw.mp3"
        ilustracja: { plik: "img/ilustracje/liw.svg", opis: "Gotycka wieża zamku w Liwie nocą, zjawa w żółtej sukni i sroka na dachu",
                      autor: "Ilustracja tymczasowa (do zastąpienia rysunkiem ucznia)", licencja: "utwór własny zespołu", zrodloUrl: "" }
      },

      fakty: {
        tekst: [
          "Zamek w Liwie zaczęto budować na początku XV wieku z inicjatywy księcia mazowieckiego Janusza I Starszego. Powstał na sztucznej wyspie otoczonej bagnami w dolinie rzeki Liwiec. Takie położenie utrudniało wrogom dotarcie do zamku. Warownia miała pilnować ważnej granicy Mazowsza oraz przeprawy przez rzekę.",
          "Po śmierci Janusza I budowę kontynuował jego wnuk, książę Bolesław IV. W XVI wieku zamek rozbudowano, a w latach 1547–1556 zarządzała nim królowa Bona. Za jej czasów podwyższono między innymi wieżę bramną.",
          "Zamek ucierpiał podczas wojen szwedzkich. W XIX wieku część budowli rozebrano, ponieważ chciano wykorzystać cegły do innych celów. W czasie II wojny światowej Otto Warpechowski zaangażował się w ratowanie ruin. Według znanej opowieści przekonał niemieckie władze, że jest to zamek krzyżacki, dzięki czemu uniknął rozbiórki. Dziś mieści się tu Muzeum Zbrojownia.",
          "Historia Ludwiki i pierścieni jest legendą, a nie potwierdzonym wydarzeniem historycznym."
        ],
        zdjecie: { plik: "img/przystanki/liw.jpg",
                   opis: "Zamek w Liwie: ceglana wieża bramna z czerwonym dachem i biały dwór, w którym mieści się Muzeum Zbrojownia",
                   autor: "Fot. Bladyniec, via Wikimedia Commons", licencja: "CC BY-SA 3.0",
                   zrodloUrl: "https://commons.wikimedia.org/wiki/File:Zamek_w_Liwie_11.JPG" }
      },

      faktCzyMit: [
        { tekst: "Zamek w Liwie zbudowano na sztucznie usypanej wyspie wśród bagien rzeki Liwiec.", fakt: true,
          wyjasnienie: "To fakt! Bagna i woda chroniły zamek przed atakami lepiej niż wysokie mury." },
        { tekst: "Duch Żółtej Damy co noc przechadza się po murach zamku.", fakt: false,
          wyjasnienie: "To legenda – choć muzeum w Liwie chętnie ją opowiada, a w zamku odbywają się nawet nocne zwiedzania." },
        { tekst: "Pierścienie Ludwiki naprawdę odnaleziono w gnieździe sroki.", fakt: false,
          wyjasnienie: "To legenda. Historia Ludwiki i pierścieni nie jest potwierdzonym wydarzeniem historycznym." }
      ],

      nagroda: "Rozwikłałeś zagadkę Żółtej Damy!",
      zagadki: [
        { pytanie: "Gdzie, według legendy, odnaleziono trzy zaginione pierścienie Ludwiki?",
          odpowiedzi: ["W zamkowej studni", "W gnieździe sroki", "W skrzyni w piwnicy"],
          poprawna: 1, podpowiedz: "Przeczytaj jeszcze raz ostatni akapit legendy." },
        { pytanie: "Nad jaką rzeką, wśród bagien, zbudowano zamek w Liwie?",
          odpowiedzi: ["Nad Pilicą", "Nad Liwcem", "Nad Narwią"],
          poprawna: 1, podpowiedz: "Nazwa rzeki jest bardzo podobna do nazwy zamku." },
        { pytanie: "Co mieści się dziś w zamku w Liwie?",
          odpowiedzi: ["Muzeum Zbrojownia – muzeum broni", "Muzeum Fryderyka Chopina", "Szkoła rycerska"],
          poprawna: 0, podpowiedz: "Zajrzyj do ostatniego akapitu „Prawdy historycznej”." },
        { pytanie: "Jak, według znanej opowieści, Otto Warpechowski uratował ruiny zamku podczas II wojny światowej?",
          odpowiedzi: ["Ukrył je pod siatką maskującą", "Przekonał niemieckie władze, że to zamek krzyżacki", "Odkupił ruiny od okupantów"],
          poprawna: 1, podpowiedz: "To był sprytny fortel – chodziło o rzekomych budowniczych zamku." }
      ]
    },

    /* ============ 3. WARSZAWA – KRZYWE KOŁO ============ */
    {
      id: "krzywe-kolo",
      nazwa: "Warszawa – ulica Krzywe Koło",
      podtytul: "Mroczne piwnice i zabójcze spojrzenie Bazyliszka",
      mapa: "warszawa",
      pozycja: { x: 580, y: 192 },
      odznaka: { id: "bazyliszek", nazwa: "Pogromca Bazyliszka", ikona: "img/odznaki/bazyliszek.svg" },

      legenda: {
        tekst: [
          "Dawno temu, według warszawskiej legendy, w piwnicy jednej z kamienic przy ulicy Krzywe Koło mieszkał straszny potwór – Bazyliszek. Podobno narodził się z jajka zniesionego przez starego koguta i wysiedzianego przez ropuchę. Miał wygląd dziwnego gada, a jego spojrzenie było tak groźne, że każdy, kto na niego popatrzył, zamieniał się w kamień.",
          "Wielu śmiałków próbowało pokonać potwora, ale nikt nie wracał z piwnicy. W końcu udało się to człowiekowi, który wykorzystał lustro. Zszedł do podziemi i pokazał Bazyliszkowi jego własne odbicie. Potwór zobaczył samego siebie i zginął od własnego spojrzenia.",
          "W różnych wersjach legendy pojawiają się różni bohaterowie. W jednej z najbardziej znanych opowieści jest to człowiek wypuszczony z lochu ratuszowego, który odważył się zejść do piwnicy z lustrem."
        ],
        audio: "",   // [DO UZUPEŁNIENIA] np. "audio/bazyliszek.mp3"
        ilustracja: { plik: "img/ilustracje/bazyliszek.jpg", opis: "Rysunek kredkami: Bazyliszek z głową koguta, zielonym łuskowatym ciałem, skrzydłem nietoperza i długim ogonem",
                      autor: "Rysunek ucznia – zespół projektu", licencja: "utwór własny zespołu", zrodloUrl: "" }
      },

      fakty: {
        tekst: [
          "Krzywe Koło to jedna z najstarszych ulic warszawskiego Starego Miasta. Jej początki sięgają czasów lokacji miasta, czyli przełomu XIII i XIV wieku. Ulica ma charakterystyczny, zakrzywiony kształt. Jej przebieg wiąże się z dawnym układem miasta i średniowiecznymi murami obronnymi.",
          "W dawnych kamienicach znajdowały się piwnice, w których przechowywano różne towary. Były one ciemne i wilgotne, a zejście do nich bez dobrego oświetlenia mogło być niebezpieczne.",
          "Czasem można spotkać się z wyjaśnieniem, że legenda o Bazyliszku powstała przez niebezpieczne gazy zbierające się w piwnicach. Nie ma jednak pewności, że właśnie tak było. Lepiej traktować to jako jedną z możliwych hipotez, a nie udowodniony fakt.",
          "Legenda o Bazyliszku jest jedną z najbardziej znanych warszawskich opowieści. Przypomina, jak dawniej ludzie próbowali wyjaśniać tajemnicze i niewytłumaczalne wydarzenia."
        ],
        zdjecie: { plik: "img/przystanki/krzywe-kolo.jpg",
                   opis: "Ulica Krzywe Koło na warszawskim Starym Mieście: wąska, brukowana uliczka między kolorowymi kamienicami",
                   autor: "Fot. Darwinek, via Wikimedia Commons", licencja: "CC BY-SA 3.0",
                   zrodloUrl: "https://commons.wikimedia.org/wiki/File:Warszawa_8946.jpg" }
      },

      faktCzyMit: [
        { tekst: "Krzywe Koło to jedna z najstarszych ulic warszawskiego Starego Miasta.", fakt: true,
          wyjasnienie: "To fakt! Początki ulicy sięgają lokacji miasta na przełomie XIII i XIV wieku." },
        { tekst: "Bazyliszek wykluł się z jaja zniesionego przez koguta i wysiedzianego przez ropuchę.", fakt: false,
          wyjasnienie: "To legenda. Koguty nie znoszą jaj – to motyw ze średniowiecznych bestiariuszy." },
        { tekst: "Bazyliszka pokonano za pomocą lustra – potwór zginął od własnego spojrzenia.", fakt: false,
          wyjasnienie: "To legenda. Nawet wyjaśnienie, że legendę wywołały gazy w piwnicach, jest tylko hipotezą, a nie udowodnionym faktem." }
      ],

      nagroda: "Pokonałeś Bazyliszka sprytem!",
      zagadki: [
        { pytanie: "Z czym, według „Prawdy historycznej”, wiąże się zakrzywiony przebieg ulicy Krzywe Koło?",
          odpowiedzi: ["Z krzywym kołem wozu, które zgubił tam król Zygmunt III Waza.",
                       "Z dawnym układem miasta i średniowiecznymi murami obronnymi.",
                       "Z kształtem lustra, którym pokonano potwora."],
          poprawna: 1, podpowiedz: "Spójrz na plan Starego Miasta – jak biegnie ulica względem murów?" },
        { pytanie: "Czym, według legendy, pokonano Bazyliszka?",
          odpowiedzi: ["Mieczem wykutym przez kowala", "Lustrem, w którym potwór zobaczył własne odbicie", "Pochodnią i ogniem"],
          poprawna: 1, podpowiedz: "Potwór zginął od własnego spojrzenia…" },
        { pytanie: "Jak należy traktować wyjaśnienie, że legenda o Bazyliszku powstała przez niebezpieczne gazy w piwnicach?",
          odpowiedzi: ["Jako udowodniony fakt naukowy", "Jako jedną z możliwych hipotez", "Jako dalszy ciąg legendy"],
          poprawna: 1, podpowiedz: "Przeczytaj trzeci akapit „Prawdy historycznej” – czy jest tam pewność?" },
        { pytanie: "Z czego, według legendy, wykluł się Bazyliszek?",
          odpowiedzi: ["Z jaja zniesionego przez koguta i wysiedzianego przez ropuchę", "Z kamienia z murów obronnych", "Z beczki starego wina"],
          poprawna: 0, podpowiedz: "Wróć do pierwszego akapitu legendy." }
      ]
    },

    /* ============ 4. WARSZAWA – ZAMEK OSTROGSKICH ============ */
    {
      id: "ostrogskich",
      nazwa: "Warszawa – Zamek Ostrogskich",
      podtytul: "Podziemne jezioro i próba Złotej Kaczki",
      mapa: "warszawa",
      pozycja: { x: 650, y: 590 },
      etykieta: "lewo",
      odznaka: { id: "kaczka", nazwa: "Dobre serce Lutka", ikona: "img/odznaki/kaczka.svg" },

      legenda: {
        tekst: [
          "Podobno w podziemiach Zamku Ostrogskich znajduje się tajemnicze jezioro, po którym pływa Złota Kaczka. Tak naprawdę jest ona zaklętą księżniczką. Według legendy pewnej nocy do podziemi trafił ubogi szewczyk o imieniu Lutek.",
          "Złota Kaczka obiecała mu wielki skarb. Dała mu sto dukatów, ale postawiła jeden warunek: musiał wydać wszystkie pieniądze w ciągu jednego dnia i nie mógł nikomu nic podarować. Lutek kupował ubrania, jedzenie i różne rzeczy, żeby spełnić polecenie.",
          "Pod koniec dnia spotkał jednak biednego, starszego człowieka i oddał mu część pieniędzy. W ten sposób złamał zakaz Złotej Kaczki. Skarb przepadł, a wszystkie kupione rzeczy zniknęły. Lutek nie zdobył bogactwa, ale zrozumiał, że ważniejsze od złota jest dobre serce. Postanowił uczciwie pracować i sam zapracować na lepsze życie."
        ],
        audio: "",   // [DO UZUPEŁNIENIA] np. "audio/zlota-kaczka.mp3"
        ilustracja: { plik: "img/ilustracje/kaczka.jpg", opis: "Rysunek kredkami: Złota Kaczka w koronie nad wodą, obok pałki wodne",
                      autor: "Rysunek ucznia – zespół projektu", licencja: "utwór własny zespołu", zrodloUrl: "" }
      },

      fakty: {
        tekst: [
          "Budynek przy ulicy Tamka, nazywany Zamkiem Ostrogskich, to barokowy pałac Gnińskich, zaprojektowany przez architekta Tylmana z Gameren. Powstał pod koniec XVII wieku. Nazwa „Zamek Ostrogskich” nawiązuje do wcześniejszej historii tego miejsca i rodziny Ostrogskich.",
          "Pałac stoi na warszawskiej skarpie. Pod budynkiem znajdują się masywne, sklepione pomieszczenia i konstrukcje związane z dawnym bastionem. Nie ma jednak dowodów na to, że pod pałacem naprawdę znajdowało się jezioro – należy ono do legendy o Złotej Kaczce.",
          "Budynek został poważnie zniszczony w 1944 roku, a po wojnie odbudowano go. Obecnie mieści się w nim Muzeum Fryderyka Chopina. Można więc powiedzieć, że miejsce, które kojarzy się z legendą o ukrytym skarbie, dziś jest związane z muzyką jednego z najbardziej znanych polskich kompozytorów."
        ],
        zdjecie: { plik: "img/przystanki/ostrogskich.jpg",
                   opis: "Zamek Ostrogskich przy ulicy Tamka: barokowy pałac na ceglanym bastionie, dziś Muzeum Fryderyka Chopina",
                   autor: "Fot. Polaco77, via Wikimedia Commons", licencja: "domena publiczna",
                   zrodloUrl: "https://commons.wikimedia.org/wiki/File:Zamek_Ostrogskich.jpg" }
      },

      faktCzyMit: [
        { tekst: "Pałac Ostrogskich zaprojektował architekt Tylman z Gameren.", fakt: true,
          wyjasnienie: "To fakt! Tylman z Gameren zaprojektował też wiele innych barokowych budowli w Warszawie." },
        { tekst: "Pod zamkiem znajduje się podziemne jezioro, w którym pływa Złota Kaczka.", fakt: false,
          wyjasnienie: "To legenda. Pod pałacem są masywne, sklepione pomieszczenia związane z dawnym bastionem, ale nie ma dowodów na istnienie jeziora." },
        { tekst: "Zamek Ostrogskich został zniszczony w 1944 roku i odbudowany po wojnie.", fakt: true,
          wyjasnienie: "To fakt! Dziś w odbudowanym budynku mieści się Muzeum Fryderyka Chopina." }
      ],

      nagroda: "Złota Kaczka odsłoniła swój sekret!",
      zagadki: [
        { pytanie: "Co obecnie mieści się w odbudowanym Zamku Ostrogskich przy ulicy Tamka w Warszawie?",
          odpowiedzi: ["Muzeum Fryderyka Chopina", "Siedziba Sejmu Rzeczypospolitej Polskiej", "Muzeum Zbrojownia"],
          poprawna: 0, podpowiedz: "Ten muzyk urodził się w Żelazowej Woli na Mazowszu…" },
        { pytanie: "Kto zaprojektował barokowy pałac Gnińskich, nazywany Zamkiem Ostrogskich?",
          odpowiedzi: ["Dominik Merlini", "Tylman z Gameren", "Jan Matejko"],
          poprawna: 1, podpowiedz: "To architekt pochodzący z Niderlandów, działający w XVII-wiecznej Warszawie." },
        { pytanie: "Czym szewczyk Lutek złamał zakaz Złotej Kaczki?",
          odpowiedzi: ["Kupił sobie nowe buty", "Wrzucił dukaty do Wisły", "Oddał część pieniędzy biednemu, starszemu człowiekowi"],
          poprawna: 2, podpowiedz: "Lutek stracił skarb, ale zrozumiał, że ważniejsze od złota jest dobre serce." },
        { pytanie: "Co naprawdę znajduje się pod pałacem przy ulicy Tamka?",
          odpowiedzi: ["Masywne, sklepione pomieszczenia związane z dawnym bastionem", "Podziemne jezioro", "Tunel prowadzący do Czerska"],
          poprawna: 0, podpowiedz: "Zajrzyj do drugiego akapitu „Prawdy historycznej”." }
      ]
    }
  ],

  /* ---------- FINAŁ ---------- */
  final: {
    pytanie: "Połącz 4 litery zdobyte na mapie Mazowsza. Jakie słowo oznaczające element dawnych warowni powstało?",
    gratulacje: "Gratulacje! Cały szlak mazowieckich legend przebyty, a prawda oddzielona od zmyśleń. Mury Czerska, Liwu i Warszawy skrywały nie tylko legendy, ale i prawdziwą historię Mazowsza – a ta jest prawdziwym skarbem."
  },

  /* ---------- ŹRÓDŁA (bibliografia) – pojawiają się na stronie „Źródła” ----------
     Układ: przystanek → grupa (legenda / historia) → pozycje { tytul, url, opis }.
     Numeracja pozycji w obrębie przystanku tworzy się sama. */
  dostepDoZrodel: "16.12.2026",
  bibliografia: [
    { przystanek: "1. Przystanek – Zamek w Czersku", grupy: [
      { nazwa: "Legenda o Białej Damie i perłach:", pozycje: [
        { tytul: "Co straszy w mazowieckich zamkach? – Mazowsze. Serce Polski",
          url: "https://bip.mazovia.pl/pl/pismo-samorzadu-wojewodztwa-mazowieckiego/mazowsze-serce-polski-nr-2-70-2024/co-straszy-w-mazowieckich-zamkach.html",
          opis: "opowieść o królowej Bonie, zgubionych perłach i Białej Damie." } ] },
      { nazwa: "Historia zamku:", pozycje: [
        { tytul: "Historia zamku w Czersku – oficjalna strona zamku",
          url: "https://zamekczersk.pl/historia_1556",
          opis: "informacje o królowej Bonie, rozbudowie zamku i jego wieżach." },
        { tytul: "Czersk – stolica zapomnianego księstwa – Zintegrowana Platforma Edukacyjna",
          url: "https://zpe.gov.pl/a/ludzie-i-miejsca---z-dziejow-miejscowosci-i-regionu-w-sredniowieczu-czersk---stolica-zapomnianego-ksiestwa/DsXOH4Q0z",
          opis: "początki grodu i zamku, Janusz I Starszy oraz dawne koryto Wisły." } ] }
    ] },
    { przystanek: "2. Przystanek – Zamek w Liwie", grupy: [
      { nazwa: "Legenda o Żółtej Damie:", pozycje: [
        { tytul: "Muzeum Zbrojownia na Zamku w Liwie – wirtualny spacer, legendy zamkowe",
          url: "https://liw.wkraj.pl/html5/index.php?id=81867",
          opis: "historia Ludwiki z Szujskich-Kuczyńskiej, trzech pierścieni i sroczego gniazda. Prezentacja panoramiczna." } ] },
      { nazwa: "Historia zamku:", pozycje: [
        { tytul: "Historia Zamku w Liwie – oficjalna strona Muzeum Zbrojowni",
          url: "https://liw-zamek.pl/o-muzeum/",
          opis: "budowa zamku, sztuczna wyspa, Janusz I Starszy i rozbudowa za czasów królowej Bony." },
        { tytul: "Muzeum Zbrojownia na Zamku w Liwie – Starostwo Powiatowe w Węgrowie",
          url: "https://starostwo.powiatwegrowski.pl/turystyka/katalog/zabytki/muzeum-zbrojownia-na-zamku-w-liwie.558/",
          opis: "zniszczenia zamku i historia jego uratowania przez Otto Warpechowskiego." } ] }
    ] },
    { przystanek: "3. Przystanek – Warszawa, ulica Krzywe Koło", grupy: [
      { nazwa: "Legenda o Bazyliszku:", pozycje: [
        { tytul: "Legenda o Bazyliszku – Muzeum Warszawy",
          url: "https://muzeumwarszawy.pl/wp-content/uploads/2020/04/Bazyliszek-legenda.pdf",
          opis: "wersja legendy o potworze mieszkającym w piwnicy przy Krzywym Kole i pokonaniu go za pomocą lustra." },
        { tytul: "75 lat Archiwum Państwowego w Warszawie w sercu Starówki – Archiwum Państwowe w Warszawie",
          url: "https://warszawa.ap.gov.pl/75-lat-archiwum-panstwowego-w-warszawie-w-sercu-starowki/",
          opis: "informacje o warszawskiej legendzie Bazyliszka i jej pochodzeniu." } ] },
      { nazwa: "Historia ulicy:", pozycje: [
        { tytul: "Krzywe Koło – historia ulicy, Życie Śródmieścia",
          url: "https://cyfrowemazowsze.pl/Content/74467/PDF/00080360_-_Zycie-Srodmiescia-bezpl-2019-nr-11-24-listopad.pdf",
          opis: "informacje o początkach ulicy i jej układzie." },
        { tytul: "Krzywe Koło – Ulice Twojego Miasta",
          url: "https://ulicetwojegomiasta.pl/przewodnik/krzywe-kolo",
          opis: "wyjaśnienie pochodzenia nazwy i charakterystycznego kształtu ulicy." } ] }
    ] },
    { przystanek: "4. Przystanek – Warszawa, Zamek Ostrogskich", grupy: [
      { nazwa: "Legenda o Złotej Kaczce:", pozycje: [
        { tytul: "Legenda o Złotej Kaczce – Muzeum Warszawy",
          url: "https://muzeumwarszawy.pl/wp-content/uploads/2020/04/Zlota-Kaczka-legenda.pdf",
          opis: "opowieść o Lutku, stu dukatach, zaklętej księżniczce i próbie, której został poddany." },
        { tytul: "Legendy warszawskie – Muzeum Warszawy",
          url: "https://muzeumwarszawy.pl/edukacja-online/legendy/",
          opis: "zbiór warszawskich legend, w tym opowieść o Złotej Kaczce." } ] },
      { nazwa: "Historia pałacu:", pozycje: [
        { tytul: "Pałac Ostrogskich – Muzeum Fryderyka Chopina / Muzeum",
          url: "https://www.multimuzeum.com/obiekt/206",
          opis: "historia pałacu Gnińskich, projekt Tylmana z Gameren i powojenna odbudowa." },
        { tytul: "Pałac Ostrogskich – Warszawa1939",
          url: "https://www.warszawa1939.pl/obiekt/tamka-41",
          opis: "informacje o budynku, jego architekturze i zniszczeniach wojennych." } ] }
    ] }
  ]
};
