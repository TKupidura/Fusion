window.LESSONS['1.1'] = {
  "duration": 30,
  "intro": "Przygotujesz Fusion do precyzyjnego projektowania w milimetrach. Na tym etapie nie tworzymy jeszcze modelu.",
  "steps": [
    {
      "title": "Otwórz preferencje",
      "path": "Mój profil → Preferencje",
      "instructions": [
        "Uruchom Fusion na MacBooku. Jeżeli widzisz stronę główną, otwórz pusty projekt, aby zobaczyć obszar roboczy.",
        "W prawym górnym rogu kliknij lewym przyciskiem ikonę swojego profilu.",
        "W rozwiniętym menu kliknij Preferencje. Po lewej stronie okna zobaczysz kategorie ustawień."
      ],
      "why": "Preferencje dotyczą domyślnego zachowania programu, nie geometrii jednego modelu.",
      "check": "Widzę okno Preferencje.",
      "visual": "profile-menu",
      "trouble": "Jeśli menu zniknie, kliknij ponownie ikonę profilu. Nie wybieraj ustawień konta w przeglądarce."
    },
    {
      "title": "Ustaw orientację Z w górę",
      "path": "Preferencje → Ogólne → Domyślna orientacja modelowania",
      "instructions": [
        "W lewej kolumnie kliknij Ogólne.",
        "Znajdź ustawienie domyślnej orientacji modelowania.",
        "Rozwiń listę i wybierz Z w górę. Jeśli już jest wybrane, nie zmieniaj go.",
        "Po zatwierdzeniu wszystkich preferencji uruchom Fusion ponownie, jeśli zmieniłeś orientację."
      ],
      "why": "W naszym kursie XY będzie płaszczyzną podstawy, a Z wysokością. Jest to wygodne przy myśleniu o stole drukarki.",
      "check": "Orientacja Z w górę jest wybrana.",
      "visual": "axes",
      "trouble": "Starszy projekt może zachować własną orientację. Sprawdź ustawienie w nowym projekcie."
    },
    {
      "title": "Skonfiguruj mysz",
      "path": "Preferencje → Ogólne → Konfiguracja myszy",
      "instructions": [
        "Pozostań w kategorii Ogólne.",
        "Odszukaj konfigurację myszy dotyczącą przesuwania, powiększania i orbitowania.",
        "Wybierz Fusion z listy.",
        "Po zamknięciu preferencji przetestuj obracanie rolki, wciśnięcie rolki i przesunięcie myszy oraz Shift z wciśniętą rolką."
      ],
      "why": "Rolka zmienia powiększenie, wciśnięta rolka przesuwa widok, a Shift z rolką obraca widok. Nie zmieniasz w ten sposób modelu.",
      "check": "Wybrano schemat Fusion.",
      "visual": "mouse",
      "trouble": "Jeśli wciśnięcie rolki nie działa, sprawdź ustawienia oprogramowania myszy w macOS. Nie zmieniaj schematu na inny bez potrzeby."
    },
    {
      "title": "Wybierz modelowanie parametryczne",
      "path": "Preferencje → Ogólne → Projekt (jeżeli dostępne)",
      "instructions": [
        "Rozwiń kategorię Ogólne i przejdź do ustawień projektowania, jeśli widnieją w Twojej wersji.",
        "Odszukaj domyślny tryb modelowania i wybierz parametryczny, jeśli jest dostępny.",
        "Jeśli ustawienie automatycznego widoku szkicu jest dostępne, wybierz widok prostopadły do szkicu.",
        "Pozostałych ustawień szkicu na razie nie zmieniaj."
      ],
      "why": "Historia operacji umożliwia zmianę wcześniejszych wymiarów i ponowne przeliczenie modelu. Suwak poniżej pokazuje tę ideę, nie jest symulatorem Fusion.",
      "check": "Sprawdziłem tryb parametryczny lub zanotowałem brak opcji.",
      "visual": "parametric",
      "trouble": "Jeśli nie widzisz opcji, prześlij zrzut w czacie. W nowym projekcie sprawdzimy oś czasu, zamiast zgadywać nazwę ustawienia."
    },
    {
      "title": "Ustaw jednostki",
      "path": "Preferencje → Jednostki domyślne → Projekt",
      "instructions": [
        "W lewej kolumnie odszukaj Jednostki domyślne i rozwiń kategorię.",
        "Wybierz ustawienia projektowania.",
        "W polu jednostki długości wybierz milimetry (mm).",
        "Jeżeli widzisz opcje masy, pozostaw je domyślne. Nie zmieniaj jednostek produkcji ani symulacji."
      ],
      "why": "W druku 3D typowe wymiary wyrażamy w mm. Przykład: 3 cm to 30 mm. Preferencja dotyczy nowych projektów.",
      "check": "Domyślna jednostka długości to mm.",
      "visual": "plate",
      "trouble": "W istniejącym modelu sprawdź także Jednostki w Ustawieniach dokumentu w przeglądarce projektu."
    },
    {
      "title": "Dokładność wyświetlania",
      "path": "Preferencje → Wyświetlanie jednostek i wartości (nazwa może się różnić)",
      "instructions": [
        "Znajdź kategorię odpowiedzialną za format liczb i jednostek.",
        "Jeżeli dostępna, ustaw dokładność ogólną na trzy miejsca po przecinku, a kątową na dwa.",
        "Pozostaw separator zgodny z ustawieniami programu. Nie zmieniaj pozostałych opcji, jeśli nie są potrzebne."
      ],
      "why": "To dokładność prezentowania liczby, a nie dokładność drukarki. Otwór 10,3 mm i trzpień 10 mm mają nominalny luz średnicowy 0,3 mm.",
      "check": "Sprawdziłem sposób wyświetlania wymiarów.",
      "visual": "clearance",
      "trouble": "Jeśli program pokazuje kropkę zamiast przecinka, korzystaj z formatu przyjmowanego przez pole. Brak kategorii nie blokuje nauki."
    },
    {
      "title": "Grafika i zatwierdzenie",
      "path": "Preferencje → ustawienia grafiki (jeśli dostępne)",
      "instructions": [
        "Sprawdź, czy istnieje osobna kategoria grafiki. Na Macu M4 pozostaw ustawienia automatyczne lub domyślne.",
        "Kliknij OK w oknie Preferencje. Jeżeli pojawi się informacja o restarcie, uruchom program ponownie.",
        "Na dolnym pasku nawigacji kliknij Ustawienia wyświetlania (ikona monitora). Jeżeli dostępne, wybierz ustawienie jakości zamiast wydajności.",
        "Jeśli obracanie widoku jest niepłynne, wróć do ustawienia wydajności."
      ],
      "why": "Czytelność i płynność są ważniejsze niż efekty graficzne. Nie zmieniamy niezweryfikowanych sterowników na macOS.",
      "check": "Preferencje zatwierdzone; grafika jest czytelna.",
      "visual": "display",
      "trouble": "Opcje jakości mogą znajdować się w ustawieniach wyświetlania zamiast w Preferencjach. Nie szukaj ich na siłę."
    },
    {
      "title": "Ustaw kamerę i siatkę",
      "path": "Dolny pasek nawigacji → Ustawienia wyświetlania / Siatka i przyciąganie",
      "instructions": [
        "Otwórz pusty projekt, aby zobaczyć dolny pasek nawigacji.",
        "Kliknij ikonę Ustawienia wyświetlania. W podmenu kamery wybierz widok ortograficzny (prostopadły).",
        "W podmenu stylu wizualnego wybierz cieniowanie z widocznymi krawędziami, jeżeli dostępne.",
        "Otwórz osobne menu siatki i przyciągania na dolnym pasku. Pozostaw siatkę widoczną, wyłącz przyciąganie do siatki, jeśli opcja jest aktywna."
      ],
      "why": "Widok ortograficzny nie zmienia proporcji zależnie od odległości od kamery. Wymiary będziemy podawać liczbowo zamiast polegać na siatce.",
      "check": "Sprawdziłem kamerę, styl i przyciąganie.",
      "visual": "camera",
      "trouble": "Jeżeli nazwy są inne lub opcja nie występuje, prześlij zrzut dolnego menu. Siatka szkicu to osobny temat."
    }
  ],
  "exercise": [
    "Otwórz nowy pusty projekt i sprawdź jego jednostki w przeglądarce.",
    "Przetestuj rolkę i Shift + rolkę na widoku. W pustym projekcie obserwuj siatkę i kostkę widoku.",
    "Zrób zrzuty kategorii Ogólne, ustawień projektu, jednostek i dolnego menu wyświetlania. Skrót macOS: Command + Shift + 4.",
    "Prześlij zrzuty w czacie Fusion z numerem 1.1. Sprawdzimy różnice w nazwach i ustawieniach."
  ],
  "quiz": [
    {
      "q": "Jaka jest domyślna jednostka kursu?",
      "a": [
        "Centymetry",
        "Milimetry",
        "Cale"
      ],
      "correct": 1,
      "why": "Wszystkie wymiary podajemy w mm."
    },
    {
      "q": "Która oś jest wysokością przy orientacji Z w górę?",
      "a": [
        "X",
        "Y",
        "Z"
      ],
      "correct": 2,
      "why": "XY to płaszczyzna podstawy, a Z jest osią wysokości."
    },
    {
      "q": "Co umożliwia modelowanie parametryczne?",
      "a": [
        "Zmianę wymiarów i przeliczenie operacji",
        "Automatyczny wydruk",
        "Zwiększenie dokładności drukarki"
      ],
      "correct": 0,
      "why": "Historia i zależności pozwalają modyfikować wcześniejsze operacje."
    },
    {
      "q": "Czy trzy miejsca po przecinku oznaczają dokładność wydruku 0,001 mm?",
      "a": [
        "Tak",
        "Nie"
      ],
      "correct": 1,
      "why": "To tylko format wyświetlania."
    }
  ],
  "sources": [
    [
      "Preferencje Fusion",
      "https://help.autodesk.com/cloudhelp/PLK/Fusion-GetStarted/files/GUID-878489CD-3A23-4303-8450-C2F4F8E410B1.htm"
    ],
    [
      "Pasek nawigacji",
      "https://help.autodesk.com/cloudhelp/PLK/Fusion-GetStarted/files/GS-NAVIGATION-BAR.htm"
    ]
  ]
};
