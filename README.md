# Fusion Academy — v1.0

Niezależna platforma edukacyjna po polsku dla początkującego użytkownika Autodesk Fusion, macOS (Apple M4, mysz z rolką), licencja osobista. Cel: modelowanie użytkowe pod druk FDM/FFF, pomiary, części zamienne i adaptery.

**Podgląd:** https://tkupidura.github.io/Fusion/

## Zawartość
- 16 modułów, 98 lekcji, 299 kroków instruktażowych, 198 pytań testowych, 295 punktów ćwiczeń.
- Pierwsza lekcja zachowana w osobnym pliku. Modułowe materiały JS, rysunki i animacje SVG, lokalne postępy, notatki, testy, biblioteka, skróty i materiały.
- Projekt końcowy: modułowa stacja biurkowa, 8 etapów.
- Przykładowy model STL i szablony pomiarowe do pobrania.

## Struktura
- `data/course.js` — program i stabilne identyfikatory lekcji. Nie zmieniaj istniejących ID bez migracji lokalnego postępu.
- `lessons/01-01.js` — pierwsza lekcja konfiguracji.
- `lessons/register.js` — format rejestracji treści.
- `lessons/modul-01.js` … `lessons/modul-16.js` — materiały poszczególnych modułów.
- `js/visuals.js` — schematy poglądowe i interaktywne demonstracje; `js/app.js` — obsługa platformy.
- `css/style.css` — styl; `downloads/` — materiały.

## Uruchomienie
Strona statyczna bez zewnętrznych bibliotek, bazy danych i logowania. GitHub Pages: gałąź main, katalog / (root). Do lokalnego uruchomienia można użyć `python3 -m http.server 8000` w katalogu repozytorium i otworzyć http://localhost:8000. Postępy są przechowywane lokalnie w przeglądarce pod kluczem `fusion-academy-v1`; zalecany jest eksport kopii przed zmianami.

## Standard i ograniczenia
Instrukcje są autorskie; schematy nie są zrzutami programu. Nazwy poleceń oparto na dokumentacji Autodesk i mogą się różnić w konkretnym wydaniu lub licencji. Część zaawansowanych funkcji może wymagać alternatywnego procesu dostępnego w licencji osobistej. Nie wykonano testów w rzeczywistym Fusion na macOS ani fizycznych prób wszystkich projektów. Zakończenie lekcji nie potwierdza bezpieczeństwa lub wytrzymałości części. Weryfikuj wydruki na rzeczywistym urządzeniu; unikaj niezweryfikowanych części krytycznych dla bezpieczeństwa.

## Źródła techniczne
- [Autodesk — ćwiczenia Fusion (PL)](https://help.autodesk.com/cloudhelp/PLK/Fusion-GetStarted/files/GS-TUTORIALS.htm)
- [Autodesk — skróty (PL)](https://help.autodesk.com/cloudhelp/PLK/Fusion-GetStarted/files/GUID-F0491540-0324-470A-B651-2238D0EFAC30.htm)
- [Autodesk — ograniczenia licencji osobistej (EN)](https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Fusion-360-Free-License-Changes.html)
- [Prusa — projektowanie pod druk (EN)](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135)

## Kontrola wersji 1.0
Sprawdzono składnię i rejestrację wszystkich 98 lekcji, kompletność kroków, pytań, typów wizualizacji oraz plików do pobrania. Testy logiczne na symulowanym DOM: renderowanie lekcji, przejście przez kroki/ćwiczenie/notatkę/test/zaliczenie w wybranych lekcjach oraz wyszukiwanie i nawigacja. Test rzeczywistej publikacji i przeglądarki pozostaje do wykonania. STL dystansu: 512 trójkątów, zamknięta siatka, obrys 20 × 20 × 8 mm.
