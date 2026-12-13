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
    adresStrony: "",               // [DO UZUPEŁNIENIA] np. "https://konto.github.io/slady-legend/"
    // Link do ankiety ewaluacyjnej (Google Forms)
    ankietaUrl: "",                // [DO UZUPEŁNIENIA]
    szkola: "[DO UZUPEŁNIENIA: nazwa szkoły]",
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
    sekret: 50                     // za znalezienie ukrytego stworzenia na mapie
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

  /* ---------- SEKRETY (ukryte stworzenia na mapie Mazowsza) ---------- */
  sekrety: [
    { id: "pies",  nazwa: "Czarny pies z Czerska", pozycja: { x: 560, y: 640 },
      ikona: "img/odznaki/pies.svg",
      komunikat: "Oto czarny pies, strażnik lochów Czerska! Nie warczy – chyba Cię polubił." },
    { id: "sroka", nazwa: "Sroka z Liwu", pozycja: { x: 712, y: 410 },
      ikona: "img/odznaki/sroka.svg",
      komunikat: "Oto sroka – złodziejka błyskotek z Liwu! To ona zna prawdę o pierścieniach." }
  ],

  /* ---------- PRZYSTANKI (kolejność = kolejność na szlaku) ---------- */
  przystanki: [

    /* ============ 1. CZERSK ============ */
    {
      id: "czersk",
      nazwa: "Zamek w Czersku",
      podtytul: "Podziemne lochy królowej Bony i strażnicy skarbów",
      mapa: "mazowsze",
      pozycja: { x: 517, y: 593 },
      etykieta: "prawo",      // położenie podpisu: "dol", "prawo", "lewo" lub "gora"
      odznaka: { id: "bona", nazwa: "Strażnik skarbu Bony", ikona: "img/odznaki/bona.svg" },

      legenda: {
        tekst: [
          "Gdy nad doliną Wisły zapada gęsta mgła, z głębokich lochów czerskiego zamku dobiega głuchy szczęk żelaza. Według starych przekazów pod wzgórzem ciągnie się sieć zasypanych tuneli, które miały prowadzić aż do samej Warszawy.",
          "W jednej z ukrytych komnat spoczywają nieprzebrane skarby pozostawione przez królową Bonę, gdy w pośpiechu opuszczała Polskę. Złota strzegą widma dawnych mazowieckich rycerzy zakutych w ciężkie zbroje oraz ogromny, czarny pies o oczach płonących jak rozżarzone węgle.",
          "Śmiałkowie, którzy próbowali odnaleźć wejście do skarbca, słyszeli z ciemności ostrzegawcze warczenie i widzieli cienie przesuwające się wzdłuż ceglanych murów. Mówi się, że skarb ukaże się tylko temu, kto odgadnie tajemnicę trzech zamkowych wież i nie ulęknie się strażników z zaświatów."
        ],
        audio: "",   // [DO UZUPEŁNIENIA] np. "audio/czersk.mp3" – nagranie uczniów
        ilustracja: { plik: "img/ilustracje/czersk.svg", opis: "Nocny widok zamku w Czersku z trzema wieżami i czarnym psem o płonących oczach",
                      autor: "Ilustracja tymczasowa (do zastąpienia rysunkiem ucznia)", licencja: "utwór własny zespołu", zrodloUrl: "" }
      },

      fakty: {
        tekst: [
          "Zamek w Czersku to jedna z najważniejszych warowni dawnego Mazowsza, wzniesiona na przełomie XIV i XV wieku przez księcia mazowieckiego Janusza I Starszego na miejscu wcześniejszego grodu.",
          "Przez stulecia Czersk był stolicą księstwa i ważnym ośrodkiem handlowym – dawniej tuż pod zamkowym wzgórzem płynęła Wisła (rzeka zmieniła swoje koryto dopiero w XVII wieku).",
          "W XVI wieku zamek przeszedł w ręce królowej Bony Sforzy, która rozbudowała warownię i rozwinęła wokół niej uprawę winorośli oraz sadownictwo – stąd do dziś okolice te słyną z sadów.",
          "Zamek został poważnie zniszczony podczas potopu szwedzkiego w 1656 roku. Do dziś zachowały się potężne mury obwodowe oraz trzy charakterystyczne wieże: Bramna (czworoboczna) oraz dwie okrągłe – Zachodnia i Południowa."
        ],
        // [DO UZUPEŁNIENIA] zdjęcie zamku z Wikimedia Commons, np.:
        // zdjecie: { plik: "img/przystanki/czersk.jpg", opis: "Ruiny zamku w Czersku", autor: "Jan Kowalski", licencja: "CC BY-SA 4.0", zrodloUrl: "https://commons.wikimedia.org/wiki/File:..." }
        zdjecie: null
      },

      // Stwierdzenia do mini-gry „Fakt czy legenda?” – DO WERYFIKACJI z nauczycielem historii
      faktCzyMit: [
        { tekst: "Dawniej tuż pod zamkowym wzgórzem w Czersku płynęła Wisła.", fakt: true,
          wyjasnienie: "To fakt! Wisła zmieniła koryto w XVII wieku i dziś płynie kilka kilometrów od zamku." },
        { tekst: "Z lochów zamku w Czersku prowadzi podziemny tunel aż do Warszawy.", fakt: false,
          wyjasnienie: "To legenda. Takiego tunelu nigdy nie odnaleziono – opowieści o tajnych przejściach krążą wokół wielu polskich zamków." },
        { tekst: "Królowa Bona rozwinęła wokół Czerska sadownictwo i uprawę winorośli.", fakt: true,
          wyjasnienie: "To fakt! Dzięki temu okolice Czerska i Grójca do dziś słyną z sadów." }
      ],

      // Pula pytań – w każdej grze losowane jest JEDNO pytanie, a odpowiedzi są tasowane.
      // „poprawna” to numer poprawnej odpowiedzi liczony od 0 (w kolejności zapisanej tutaj).
      nagroda: "Brawo! Ominąłeś strażników lochów.",
      zagadki: [
        { pytanie: "Która z poniższych informacji o Zamku w Czersku jest prawdziwa?",
          odpowiedzi: ["Zamek zbudowano w XIX wieku jako pałac letni dla królów Polski.",
                       "Dawniej tuż u podnóża zamkowego wzgórza płynęła rzeka Wisła, zanim zmieniła swoje koryto.",
                       "Królowa Bona kazała zburzyć wszystkie zamkowe wieże."],
          poprawna: 1, podpowiedz: "Wróć do części „Prawda historyczna” i poszukaj informacji o rzece." },
        { pytanie: "Który książę mazowiecki wzniósł murowany zamek w Czersku?",
          odpowiedzi: ["Janusz I Starszy", "Bolesław Krzywousty", "Zygmunt III Waza"],
          poprawna: 0, podpowiedz: "Ten sam książę zbudował też zamek w Liwie." },
        { pytanie: "Ile wież zamku w Czersku zachowało się do dziś?",
          odpowiedzi: ["Dwie", "Trzy", "Pięć"],
          poprawna: 1, podpowiedz: "Legenda wspomina o „tajemnicy zamkowych wież” – policz je w części o faktach." },
        { pytanie: "Z czego do dziś słyną okolice Czerska dzięki królowej Bonie?",
          odpowiedzi: ["Z kopalni soli", "Z hut szkła", "Z sadów owocowych"],
          poprawna: 2, podpowiedz: "Królowa Bona sprowadziła tu uprawę winorośli i…" }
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
          "O północy, gdy wiatr hula po dziedzińcu zamku w Liwie, na galeriach i w oknach gotyckiej wieży pojawia się eteryczna postać kobiety w długiej, szeleszczącej żółtej sukni. To Ludwika z Szujskich Kuczyńska, żona dawnego kasztelana liwskiego.",
          "Przed wiekami mąż obdarował ją trzema bezcennymi pierścieniami. Gdy biżuteria w tajemniczy sposób zniknęła ze szkatułki, zazdrosny kasztelan oskarżył żonę o niewierność i oddanie klejnotów kochankowi. Nie uwierzył w jej łzy i przysięgi – skazał ją na śmierć przez ścięcie na zamkowym dziedzińcu.",
          "Dopiero po latach, podczas remontu zamkowego dachu, w starym gnieździe sroki odnaleziono wszystkie trzy zaginione pierścienie. Niewinna Ludwika nie zaznała jednak spokoju – jej duch wciąż powraca na mury w żółtej sukni, szukając sprawiedliwości."
        ],
        audio: "",   // [DO UZUPEŁNIENIA] np. "audio/liw.mp3"
        ilustracja: { plik: "img/ilustracje/liw.svg", opis: "Gotycka wieża zamku w Liwie nocą, zjawa w żółtej sukni i sroka na dachu",
                      autor: "Ilustracja tymczasowa (do zastąpienia rysunkiem ucznia)", licencja: "utwór własny zespołu", zrodloUrl: "" }
      },

      fakty: {
        tekst: [
          "Zamek w Liwie wzniesiono w pierwszej połowie XV wieku (również z inicjatywy księcia Janusza I Starszego) na sztucznie usypanej wyspie wśród bagien doliny rzeki Liwiec.",
          "Warownia miała kluczowe znaczenie strategiczne – strzegła wschodniej granicy Księstwa Mazowieckiego oraz przeprawy handlowej prowadzącej na Litwę i Ruś. W XVI wieku zamek przebudowano z inicjatywy królowej Bony, podwyższając m.in. wieżę bramną.",
          "Podobnie jak Czersk, liwska twierdza ucierpiała podczas wojen szwedzkich, a w XIX wieku częściowo ją rozebrano. W czasie II wojny światowej okupanci planowali rozbiórkę ruin na materiał budowlany, lecz uratował je polski archeolog Otto Warpechowski, przekonując Niemców, że to… zabytkowy zamek krzyżacki.",
          "Obecnie w odbudowanym dworze mieści się jedno z największych muzeów broni w Polsce – Muzeum Zbrojownia na Zamku w Liwie."
        ],
        zdjecie: null   // [DO UZUPEŁNIENIA] zdjęcie z Wikimedia Commons (jak w Czersku)
      },

      faktCzyMit: [
        { tekst: "Zamek w Liwie zbudowano na sztucznie usypanej wyspie wśród bagien rzeki Liwiec.", fakt: true,
          wyjasnienie: "To fakt! Bagna i woda chroniły zamek przed atakami lepiej niż wysokie mury." },
        { tekst: "Duch Żółtej Damy co noc przechadza się po murach zamku.", fakt: false,
          wyjasnienie: "To legenda – choć muzeum w Liwie chętnie ją opowiada, a w zamku odbywają się nawet nocne zwiedzania." },
        { tekst: "Zamek ocalał w czasie II wojny światowej, bo archeolog przekonał Niemców, że to budowla krzyżacka.", fakt: true,
          wyjasnienie: "To fakt (według przekazów muzeum)! Otto Warpechowski uratował ruiny sprytnym fortelem." }
      ],

      nagroda: "Rozwikłałeś zagadkę Żółtej Damy!",
      zagadki: [
        { pytanie: "Kto w rzeczywistości ukradł pierścienie kasztelanowej Ludwiki, doprowadzając do jej tragicznej śmierci?",
          odpowiedzi: ["Zazdrosny dworzanin", "Sroka, która ukryła je w gnieździe na dachu", "Wędrowny kupiec z Litwy"],
          poprawna: 1, podpowiedz: "Przeczytaj jeszcze raz zakończenie legendy – co znaleziono podczas remontu dachu?" },
        { pytanie: "Nad jaką rzeką, wśród bagien, zbudowano zamek w Liwie?",
          odpowiedzi: ["Nad Pilicą", "Nad Liwcem", "Nad Narwią"],
          poprawna: 1, podpowiedz: "Nazwa rzeki jest bardzo podobna do nazwy zamku." },
        { pytanie: "Co mieści się dziś w zamku w Liwie?",
          odpowiedzi: ["Muzeum Zbrojownia – muzeum broni", "Muzeum Fryderyka Chopina", "Szkoła rycerska"],
          poprawna: 0, podpowiedz: "Zajrzyj do ostatniego akapitu „Prawdy historycznej”." },
        { pytanie: "Jak archeolog Otto Warpechowski uratował zamek podczas II wojny światowej?",
          odpowiedzi: ["Ukrył go pod siatką maskującą", "Przekonał Niemców, że to zamek krzyżacki", "Odkupił ruiny od okupantów"],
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
          "W głębokich, wilgotnych piwnicach jednej z kamienic przy ulicy Krzywe Koło na warszawskim Starym Mieście zalęgło się niegdyś monstrum zrodzone z jajka zniesionego przez starego koguta i wysiedzianego przez ropuchę.",
          "Bazyliszek miał łeb koguta, błoniaste skrzydła i łuskowaty ogon węża, a jego przerażający wzrok natychmiast zamieniał każdego śmiałka w zimny kamień. Ludzie znikali w lochach bez śladu, a mieszkańcy Starego Miasta drżeli ze strachu, bojąc się zejść po zapasy do własnych piwnic.",
          "Potwora pokonał dopiero sprytny wędrowny krawczyk (według innej wersji – śląski czeladnik). Zszedł do mrocznych podziemi okryty szczelnie płaszczem z naszytymi dziesiątkami małych lusterek. Gdy bestia wyskoczyła z cienia, ujrzała własne odbicie i padła rażona swoim własnym, zabójczym spojrzeniem."
        ],
        audio: "",   // [DO UZUPEŁNIENIA] np. "audio/bazyliszek.mp3"
        ilustracja: { plik: "img/ilustracje/bazyliszek.svg", opis: "Ciemna piwnica z beczkami, sylwetka Bazyliszka o świecących oczach i lustro",
                      autor: "Ilustracja tymczasowa (do zastąpienia rysunkiem ucznia)", licencja: "utwór własny zespołu", zrodloUrl: "" }
      },

      fakty: {
        tekst: [
          "Ulica Krzywe Koło to jedna z najstarszych ulic warszawskiej Starówki, istniejąca już w XIV wieku. Jej charakterystyczny, łukowaty kształt wynika z tego, że biegła wzdłuż wewnętrznej linii średniowiecznych murów obronnych miasta – stąd jej nazwa.",
          "W dawnej Warszawie kamienice kupieckie miały wielopoziomowe, głębokie i ciemne piwnice, w których składowano beczki z winem i towary.",
          "W czasach, gdy nie znano elektryczności, w piwnicach mógł gromadzić się dwutlenek węgla z fermentującego wina – gaz bez zapachu, który powoduje omdlenia, a nawet uduszenie. Ludzie schodzący pod ziemię tracili przytomność lub ginęli. Tak, według popularnego wyjaśnienia, rodziły się opowieści o potworze zabijającym jednym spojrzeniem."
        ],
        zdjecie: null   // [DO UZUPEŁNIENIA]
      },

      faktCzyMit: [
        { tekst: "Ulica Krzywe Koło biegnie łukiem wzdłuż dawnych murów obronnych Starego Miasta.", fakt: true,
          wyjasnienie: "To fakt! Kształt ulicy „odrysowuje” linię średniowiecznych murów." },
        { tekst: "Bazyliszek wykluł się z jaja zniesionego przez koguta i wysiedzianego przez ropuchę.", fakt: false,
          wyjasnienie: "To legenda. Koguty nie znoszą jaj – to motyw ze średniowiecznych bestiariuszy." },
        { tekst: "W głębokich piwnicach z fermentującym winem mógł gromadzić się groźny dla ludzi gaz.", fakt: true,
          wyjasnienie: "To fakt! Dwutlenek węgla jest cięższy od powietrza i zbiera się nisko – w piwnicach." }
      ],

      nagroda: "Pokonałeś Bazyliszka sprytem!",
      zagadki: [
        { pytanie: "Skąd wzięła się nazwa warszawskiej ulicy Krzywe Koło, przy której według legendy mieszkał Bazyliszek?",
          odpowiedzi: ["Od krzywego koła wozu, które zgubił tam król Zygmunt III Waza.",
                       "Od łukowatego kształtu ulicy wytyczonej wzdłuż średniowiecznych murów obronnych miasta.",
                       "Od kształtu lustra, którym pokonano potwora."],
          poprawna: 1, podpowiedz: "Spójrz na plan Starego Miasta – jak biegnie ulica względem murów?" },
        { pytanie: "Czym sprytny krawczyk pokonał Bazyliszka?",
          odpowiedzi: ["Mieczem wykutym przez kowala", "Płaszczem z naszytymi lusterkami", "Pochodnią i ogniem"],
          poprawna: 1, podpowiedz: "Potwór zginął od własnego spojrzenia…" },
        { pytanie: "Co naprawdę mogło powodować omdlenia ludzi w głębokich piwnicach z winem?",
          odpowiedzi: ["Dwutlenek węgla z fermentującego wina", "Jad węży mieszkających w piwnicach", "Duchy dawnych kupców"],
          poprawna: 0, podpowiedz: "Ten gaz jest cięższy od powietrza i zbiera się nisko." },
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
          "Pod potężnymi, ceglanymi podziemiami Zamku Ostrogskich przy ulicy Tamka rozciąga się ponoć mroczne, podziemne jezioro. Po jego czarnej tafli pływa zaklęta w Złotą Kaczkę piękna księżniczka, strzegąca niewyobrażalnych bogactw.",
          "Pewnej nocy do podziemi dotarł ubogi warszawski szewczyk, Lutek. Złota Kaczka wręczyła mu sakiewkę ze stu złotymi dukatami i postawiła jeden warunek: chłopak musi wydać wszystkie pieniądze w ciągu jednego dnia wyłącznie na własne zachcianki – nie wolno mu podzielić się ani jednym groszem z nikim innym. Jeśli wypełni warunek, otrzyma cały podziemny skarbiec.",
          "Lutek przez cały dzień ucztował i kupował drogie stroje, lecz pod wieczór zostało mu zaledwie kilka groszy. Wtedy na jego drodze stanął głodny, stary żołnierz-żebrak. Szewczyk bez wahania oddał mu ostatnie pieniądze. W tej samej chwili rozległ się huk, zamek zadrżał, a Złota Kaczka zniknęła na zawsze – chłopak stracił skarb, ale ocalił dobre serce."
        ],
        audio: "",   // [DO UZUPEŁNIENIA] np. "audio/zlota-kaczka.mp3"
        ilustracja: { plik: "img/ilustracje/kaczka.svg", opis: "Złota Kaczka w koronie na czarnym podziemnym jeziorze pod ceglanymi sklepieniami",
                      autor: "Ilustracja tymczasowa (do zastąpienia rysunkiem ucznia)", licencja: "utwór własny zespołu", zrodloUrl: "" }
      },

      fakty: {
        tekst: [
          "Zamek Ostrogskich (Pałac Gnińskich-Ostrogskich) na warszawskiej Skarpie Wiślanej to barokowa rezydencja z końca XVII wieku, zaprojektowana przez wybitnego architekta Tylmana z Gameren.",
          "Budowlę wzniesiono na ogromnym, ceglanym bastionie z potężnymi sklepionymi kazamatami, które miały wyrównać strome zbocze skarpy i chronić pałac przed osunięciem. To właśnie te monumentalne, tajemnicze podziemia rozpalały wyobraźnię warszawiaków, dając początek legendzie o podziemnym jeziorze.",
          "Zamek został niemal całkowicie zniszczony podczas Powstania Warszawskiego w 1944 roku, a po wojnie pieczołowicie odbudowany. Dziś w jego wnętrzach mieści się nowoczesne Muzeum Fryderyka Chopina."
        ],
        zdjecie: null   // [DO UZUPEŁNIENIA]
      },

      faktCzyMit: [
        { tekst: "Pałac Ostrogskich zaprojektował architekt Tylman z Gameren.", fakt: true,
          wyjasnienie: "To fakt! Tylman z Gameren zaprojektował też wiele innych barokowych budowli w Warszawie." },
        { tekst: "Pod zamkiem znajduje się podziemne jezioro, w którym pływa Złota Kaczka.", fakt: false,
          wyjasnienie: "To legenda. Pod zamkiem są ceglane, sklepione kazamaty bastionu – bez jeziora i bez kaczki." },
        { tekst: "Zamek Ostrogskich został zniszczony w 1944 roku i odbudowany po wojnie.", fakt: true,
          wyjasnienie: "To fakt! Podobnie jak większość zabytków Warszawy po Powstaniu Warszawskim." }
      ],

      nagroda: "Złota Kaczka odsłoniła swój sekret!",
      zagadki: [
        { pytanie: "Co obecnie mieści się w odbudowanym Zamku Ostrogskich przy ulicy Tamka w Warszawie?",
          odpowiedzi: ["Muzeum Fryderyka Chopina", "Siedziba Sejmu Rzeczypospolitej Polskiej", "Muzeum Zbrojownia"],
          poprawna: 0, podpowiedz: "Ten muzyk urodził się w Żelazowej Woli na Mazowszu…" },
        { pytanie: "Kto zaprojektował barokowy Pałac Gnińskich-Ostrogskich?",
          odpowiedzi: ["Dominik Merlini", "Tylman z Gameren", "Jan Matejko"],
          poprawna: 1, podpowiedz: "To architekt pochodzący z Niderlandów, działający w XVII-wiecznej Warszawie." },
        { pytanie: "Co szewczyk Lutek zrobił z ostatnimi groszami od Złotej Kaczki?",
          odpowiedzi: ["Kupił sobie nowe buty", "Wrzucił je do Wisły", "Oddał głodnemu żołnierzowi-żebrakowi"],
          poprawna: 2, podpowiedz: "Lutek stracił skarb, ale ocalił dobre serce." },
        { pytanie: "Na czym zbudowano pałac, którego podziemia dały początek legendzie o jeziorze?",
          odpowiedzi: ["Na ceglanym bastionie z kazamatami", "Na wyspie na Wiśle", "Na dawnym cmentarzu"],
          poprawna: 0, podpowiedz: "Podziemia miały chronić pałac przed osunięciem ze skarpy." }
      ]
    }
  ],

  /* ---------- FINAŁ ---------- */
  final: {
    pytanie: "Połącz 4 litery zdobyte na mapie Mazowsza. Jakie słowo oznaczające element dawnych warowni powstało?",
    gratulacje: "Gratulacje! Cały szlak mazowieckich legend przebyty, a prawda oddzielona od zmyśleń. Mury Czerska, Liwu i Warszawy skrywały nie tylko legendy, ale i prawdziwą historię Mazowsza – a ta jest prawdziwym skarbem."
  },

  /* ---------- ŹRÓDŁA (bibliografia) – pojawiają się na stronie „Źródła” ---------- */
  bibliografia: [
    "„Mazowsze wczoraj, dziś i jutro” – publikacja konkursowa Konkursu wiedzy o Mazowszu.",
    "Mazowiecki Serwis Turystyczny – opisy zamków w Czersku i Liwie. [DO UZUPEŁNIENIA: adres strony]",
    "Muzeum Zbrojownia na Zamku w Liwie – strona muzeum. [DO UZUPEŁNIENIA: adres strony]",
    "Muzeum Fryderyka Chopina (Zamek Ostrogskich) – strona muzeum. [DO UZUPEŁNIENIA: adres strony]",
    "[DO UZUPEŁNIENIA: zbiór legend warszawskich / książka z biblioteki szkolnej]"
  ]
};
