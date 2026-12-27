# Wyrocznik 1.1

Polska aplikacja do nauki i czytania tarota. Działa w przeglądarce, jako jeden plik offline oraz jako program na Windows i macOS (Tauri 2).

## Co jest w środku

- **Wyszukiwarka** kart, symboli i haseł. Rozumie polską odmianę, synonimy, brak ogonków i literówki.
- **Tarot:** jedna zakładka z przeglądem, rozkładami, kartami, symbolami i dziennikiem.
- **Karty:** 78 kart z autorskimi ilustracjami, znaczeniami prostymi i odwróconymi, symboliką, korespondencjami i własnym dziennikiem.
- **Rozkłady:** 32 układy z losowaniem, przewodnikiem, omówieniem i zapisem odczytów. Rozkład *Trzy karty* ma 19 zestawów miejsc do wyboru.
- **Symbole:** słownik 133 haseł z własnymi ikonami i mapą wspólnych motywów.
- **Horoskopy:** jedno miejsce na wszystko, co wynika z daty urodzenia: kosmogram z warstwami i tolerancją aspektów, horoskop na wybrany dzień, okresy, dwie osoby, Vertex i Punkt Szczęścia, liczby, rytm dni oraz imię.
- **Numerologia:** liczby od 0 do 22, siatka kart, rodziny arkanów i liczby w rozkładzie.
- **Astrologia:** niebo na dziś, Księżyc z fazą na każdy dzień, koło roku, znaki, planety, domy i aspekty.
- **Wiedza:** wspólne wyszukiwanie, cztery ścieżki nauki, ćwiczenia (fiszki, podobne karty, odczyt na próbę), Droga Głupca, Drzewo Życia, Intuicja z planem na 31 dni, praktyka, czytanie kart, etyka, historia i słownik pojęć.

Każda dziedzina zaczyna się od sekcji „U ciebie”, ułożonej z zapisanych danych urodzenia i historii czytania.

Aplikacja nie ma konta ani serwera. Notatki i odczyty zostają na urządzeniu, tak samo dane urodzenia, imię i dane drugiej osoby, jeśli zapiszesz je w ustawieniach.

## Pobieranie

W zakładce [Releases](https://github.com/zalprivat/wyrocznik-app/releases/latest) znajdziesz instalator dla Windows (`.exe`), obraz dla macOS (`.dmg`) i plik `wyrocznik-offline.html`, który otwiera się w dowolnej przeglądarce bez internetu. Program wymaga macOS 11 lub nowszego.

### Odczyty z AI

W prawym dolnym rogu czeka duch Wyrocznika: rozmowa z AI, która widzi treść otwartej strony i ją objaśnia. Rozwija też w dymku zaznaczony fragment tekstu. Do modelu trafiają pytania i tekst strony, także twoje znaki, domy i liczby, jeśli są na niej widoczne, bez notatek i pól formularzy poza pytaniem do kart. Ducha i jego zaczepki można wyłączyć w ustawieniach.

AI jest dodatkiem: bez niego aplikacja działa w całości. Odpowiada Gemini. Otwórz ustawienia (ikona suwaków w nagłówku) i wklej własny klucz z https://aistudio.google.com/apikey. Klucz zostaje w pamięci urządzenia albo, po wyłączeniu zapamiętywania, tylko do zamknięcia aplikacji, a pytania i karty trafiają wprost do Google. Strona otwarta w claude.ai nie może łączyć się z innymi serwerami, więc używa tam konta Claude i nie potrzebuje klucza.

### Na iPhonie

Otwórz w Safari https://zalprivat.github.io/wyrocznik-app/, wybierz „Udostępnij”, a potem „Do ekranu początkowego”. Po pierwszym uruchomieniu aplikacja działa bez internetu. Na iPhonie i iPadzie sama włącza układ zbliżony do aplikacji systemowych.

### Na komputerze

Instalatory nie mają płatnego certyfikatu. W Windows wybierz „Więcej informacji”, a potem „Uruchom mimo to”. W macOS po pierwszej próbie otwarcia wejdź w Ustawienia systemowe, Prywatność i ochrona, i wybierz „Otwórz mimo to”.

### Aktualizacje

Przycisk „Sprawdź aktualizacje” w stopce szuka nowej wersji. Program na komputerze i aplikacja na telefonie instalują ją same i uruchamiają się ponownie, a plik offline podaje odnośnik do nowego pliku. Program sprawdza to też po każdym uruchomieniu.

## Nowe wydanie

1. Podnieś numer wersji w `package.json`, `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml` i `src-tauri/Cargo.lock`.
2. Zmień opis w `.github/release-notes.md`.
3. Utwórz na GitHubie wydanie z tagiem `v` i tym samym numerem, np. `v1.2.0`. Pliki dołączą się same po kilku minutach.

Samodzielna aktualizacja programu wymaga sekretu `TAURI_SIGNING_PRIVATE_KEY` w ustawieniach repozytorium. Klucz musi pasować do `pubkey` w `src-tauri/tauri.conf.json`.

## Praca z kodem

Potrzebny jest Node.js 22.

```bash
npm install
npm run dev            # podgląd
npm run build          # wersja produkcyjna w dist/
npm run lint
npm run verify         # kontrola danych kart, wyszukiwarki, obliczeń i odnośników
npm run build:pwa      # wersja instalowana z przeglądarki, z manifestem i pracą offline
npm run build:offline  # jeden plik HTML (wymaga Pythona z biblioteką Pillow)
```

## Układ katalogów

- `src/data/` treści: karty, rozkłady, symbole, numerologia, astrologia, wiedza i menu
- `src/pages/`, `src/components/` widoki, stół rozkładów i diagramy
- `src/utils/` wyszukiwarka, losowanie, analiza rozkładu, obliczenia astronomiczne
- `src/assets/`, `public/cards/` ilustracje, generowane skryptami `scripts/generate-*.mjs`
- `scripts/card-art/` opracowanie rycin (`engraving.py`), poprawki pojedynczych kart (`card_fixes.py`) i rysunki symboli
- `src/ai/` połączenie z Gemini, stałe zasady rozmowy i wiedza dołączana do pytań
- `pwa/` ikony, manifest i pamięć offline wersji na telefon; każda zmiana na `main` trafia na GitHub Pages
- `src-tauri/` program na komputer

## Źródła

Teksty są własnym opracowaniem, a nie cytatami. Powstały na podstawie książek Skye Alexander, Alli Alicji Chrzanowskiej, Wojciecha Jóźwiaka, Jolanty Romualdy Gałązkiewicz-Gołębiewskiej i Brigit Esselmont oraz serwisu otylia.pl. Pełna lista jest w aplikacji: Wiedza, Historia, Źródła. Ilustracje kart to opracowanie rycin Pameli Colman Smith z talii Rider–Waite–Smith (skany wydania z 1910 r., domena publiczna, Wikimedia Commons, za pośrednictwem paczki npm `cortico-world-daily-tarot`): nowa paleta, niebo, stroje i podpisy. Rewers, symbole i tła są autorskie.

Aplikacja służy nauce i refleksji. Nie zastępuje porady lekarskiej, psychologicznej ani prawnej.
