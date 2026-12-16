# Śladami mazowieckich legend – instrukcja dla zespołu

Ta strona to gotowy szkielet gry. Działa od razu, ale **musicie ją uzupełnić własną pracą**: nagraniami, rysunkami, zdjęciami, danymi zespołu i wynikami ankiety. Za to właśnie Komisja przyznaje punkty.

## Jak uruchomić stronę na komputerze

Kliknijcie dwa razy plik `index.html`. Otworzy się w przeglądarce. Nie trzeba niczego instalować.

Po każdej zmianie w plikach odświeżcie stronę klawiszem **F5**.

## Co jest w których plikach

| Plik / folder | Co tam jest | Kto edytuje |
|---|---|---|
| `js/dane.js` | **Wszystkie teksty gry**: legendy, fakty, pytania, „Fakt czy legenda?”, ustawienia | Uczeń 1 i Uczeń 2 |
| `js/ankieta.js` | Wyniki ankiety (liczby osób) | Uczeń 3 |
| `o-projekcie.html` | Opis projektu dla Komisji: zespół, daty, galeria, wnioski | Uczeń 3 |
| `audio/` | Nagrania legend (mp3) | Uczeń 2 |
| `img/ilustracje/` | Ilustracje legend (wasze rysunki) | Uczeń 2 |
| `img/przystanki/` | Zdjęcia zamków (Wikimedia Commons lub własne) | Uczeń 1 i Uczeń 2 |
| `img/galeria/` | Zdjęcia z pracy zespołu i z lekcji | Uczeń 3 |
| `css/`, `js/gra.js`, `js/stan.js`, `js/wspolne.js` | Wygląd i logika gry – **nie trzeba ich zmieniać** | – |

Plik `dane.js` otwórzcie w Notatniku albo lepiej w darmowym edytorze (np. Visual Studio Code). Zmieniajcie tylko tekst w cudzysłowach `"..."`. Nie usuwajcie przecinków ani nawiasów. Jeśli po zmianie gra przestanie działać, najpewniej brakuje przecinka albo cudzysłowu.

## Lista zadań (szukajcie napisów `[DO UZUPEŁNIENIA]`)

Dopóki w `dane.js` jest ustawione `trybRoboczy: true`, wszystkie brakujące miejsca na stronie są zaznaczone **żółtymi ramkami**.

1. **Sprawdzenie tekstów.** Przeczytajcie z nauczycielem historii legendy, fakty i stwierdzenia „Fakt czy legenda?” w `dane.js` i poprawcie, co trzeba.
2. **Nagrania audio.** Nagrajcie każdą legendę telefonem (własny głos, cichy pokój, ok. 1–2 min). Zapiszcie plik jako mp3 w folderze `audio/`, np. `audio/czersk.mp3`. W `dane.js` wpiszcie ścieżkę: `audio: "audio/czersk.mp3"`.
3. **Ilustracje.** Narysujcie Białą Damę z perłami, Żółtą Damę, Bazyliszka i Złotą Kaczkę. Zeskanujcie albo sfotografujcie rysunki i zapiszcie je w `img/ilustracje/` (np. `bazyliszek.jpg`). W `dane.js` zmieńcie `plik:` oraz `autor: "rys. Ania, kl. 6b"` i `licencja: "utwór własny zespołu"`.
4. **Zdjęcia zamków.** Pobierzcie je tylko z [Wikimedia Commons](https://commons.wikimedia.org) albo zróbcie własne. Przy każdym zdjęciu wpiszcie w `dane.js`:
   ```js
   zdjecie: { plik: "img/przystanki/czersk.jpg", opis: "Ruiny zamku w Czersku",
              autor: "Imię Nazwisko z Commons", licencja: "CC BY-SA 4.0",
              zrodloUrl: "https://commons.wikimedia.org/wiki/File:..." }
   ```
   Podpis pod zdjęciem i strona „Źródła” uzupełnią się same.
5. **Zespół i daty.** Uzupełnijcie `o-projekcie.html`. Podajcie tylko imiona i klasy, i tylko za zgodą rodziców (Zał. 3).
6. **Ankieta.** Zróbcie formularz Google Forms i wklejcie link do `dane.js` → `ankietaUrl`. Po lekcji przepiszcie wyniki do `js/ankieta.js` i ustawcie `przykladowe: false`.
7. **Galeria.** Wrzućcie zdjęcia do `img/galeria/` i dodajcie je w `o-projekcie.html` (przykład jest w komentarzu nad galerią).
8. **Szkoła.** Wpiszcie nazwę szkoły w `dane.js` → `szkola`.
9. **Muzyka (opcjonalnie).** Gra ma własną muzykę generowaną w przeglądarce (przycisk 🎵). Jeśli chcecie użyć nagrania, np. zagranej przez kogoś z klasy melodii, wrzućcie plik do `audio/` i wpiszcie go w `dane.js` → `muzykaPlik`. Wolno użyć tylko utworu własnego albo na licencji CC0 / CC BY i trzeba go dopisać na stronie „Źródła”.
10. **Przed publikacją** zmieńcie `trybRoboczy: true` na `false`.

## Publikacja w internecie (GitHub Pages)

Konto na GitHubie zakłada **nauczyciel lub opiekun** (regulamin GitHub wymaga ukończenia 13 lat).

1. Na [github.com](https://github.com) utwórzcie nowe publiczne repozytorium, np. `slady-legend`.
2. Kliknijcie **Add file → Upload files** i przeciągnijcie **zawartość** folderu `www` (nie sam folder). Zatwierdźcie przyciskiem **Commit changes**.
3. Wejdźcie w **Settings → Pages**. W polu *Source* wybierzcie **Deploy from a branch**, gałąź `main`, folder `/ (root)`, i kliknijcie **Save**.
4. Po 1–2 minutach strona będzie dostępna pod adresem `https://NAZWA-KONTA.github.io/slady-legend/`.
5. Wpiszcie ten adres do `dane.js` → `adresStrony`, wyślijcie zmieniony plik jeszcze raz i wydrukujcie **plakat** (`plakat.html` → przycisk „Drukuj”). Kod QR utworzy się sam.
6. Sprawdźcie link w oknie prywatnym (incognito) i na telefonie. Ten link wpisujecie do sprawozdania.

## Wskazówki na lekcję pokazową

- Grajcie w drużynach na tablicy interaktywnej. Każda drużyna wpisuje swoją nazwę, a wyniki trafiają do **Księgi Rekordów** (przycisk 📖).
- Po każdej drużynie kliknijcie ↺ „Zacznij od nowa”. Księga Rekordów zostaje.
- Każda nowa gra losuje pytania w zagadkach, kolejność odpowiedzi i rozmieszczenie liter hasła, więc kolejne drużyny nie mogą po prostu zapamiętać odpowiedzi poprzedników.
- Uczniowie mogą też grać na telefonach przez kod QR z plakatu.
- Zróbcie 2–3 zdjęcia z lekcji do galerii i poproście o wypełnienie ankiety (link jest na dyplomie po ukończeniu gry).

## Prywatność

Gra nie wysyła żadnych danych. Pseudonim, postęp i ranking są zapisane tylko w przeglądarce na danym urządzeniu.
