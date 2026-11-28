registerFusionLessons([
  [
    "5.1",
    35,
    "Wykonasz pojemnik metodą Skorupa oraz sprawdzisz jego grubość.",
    [
      "Bryła bazowa|Szkic XY → prostokąt → E|Narysuj 80 × 50 mm od początku, wyciągnij na 30 mm.~Zaokrąglij pionowe krawędzie R4, jeśli chcesz łagodny obrys.~Nie zaokrąglaj jeszcze górnej krawędzi.|Skorupa usuwa wnętrze z istniejącej bryły, dlatego najpierw tworzymy pełny obrys.|Mam jedną bryłę 80 × 50 × 30.|Jeśli model ma kilka brył, wybierz wyłącznie właściwą.|extrude",
      "Usuń wnętrze|Bryła → Zmień → Skorupa|Kliknij polecenie Skorupa i górną ścianę prostopadłościanu.~Ustaw grubość wewnętrzną 2 mm, sprawdź kierunek i podgląd.~Zatwierdź OK.|Usunięta ściana staje się otworem, pozostałe tworzą ścianki i dno.|Pojemnik ma otwartą górę i dno 2 mm.|Gdy nie ma podglądu, zmniejsz grubość lub usuń zbyt mały wcześniejszy promień.|shell",
      "Sprawdź wymiar|Sprawdź / Pomiar i Analiza przekroju|Kliknij dwie równoległe płaskie ściany wewnętrzne narzędziem Pomiar; oczekuj 76 × 46 mm poza zaokrągleniami.~Utwórz przekrój przez środek pojemnika i sprawdź dno.~Wyłącz analizę w przeglądarce.|Wymiar zewnętrzny minus dwie ścianki daje wnętrze.|Wnętrze i dno zgodne z planem.|Nie mierz ukośnej odległości między narożnikami.|section"
    ],
    "Zrób wariant 100 × 70 × 40, ścianka 3 mm.|Sprawdź wnętrze 94 × 64 oraz dno.|Zmień grubość na 2,5 mm w osi czasu.",
    [
      "Co wybierasz jako usuwaną ścianę skorupy?|Górną ścianę|Wszystkie pionowe krawędzie|Oś X|Usunięta ściana otwiera pojemnik.",
      "Ile wynosi wnętrze pojemnika szerokości 80 i ścianki 2?|76 mm|78 mm|84 mm|Odejmujemy po 2 mm z dwóch stron."
    ]
  ],
  [
    "5.2",
    45,
    "Zautomatyzujesz powtarzające się otwory i wykorzystasz odbicie lustrzane.",
    [
      "Szyk prostokątny|Bryła → Utwórz → Szyk → Prostokątny|Utwórz płytkę 100 × 60 × 5 i jeden otwór Ø6 w X=10,Y=10.~Włącz Szyk prostokątny, jako typ obiektu wybierz elementy/operacje, wskaż operację otworu na osi czasu.~Kierunek wybierz równoległy do dłuższej krawędzi, ilość 5, rozstaw 20 mm (typ Rozstaw, nie zasięg).~Sprawdź podgląd i zatwierdź.|Szyk pozwala sterować ilością i odstępami wspólnie.|Pięć otworów ma środki X=10,30,50,70,90.|Jeśli otwory wychodzą poza płytkę, sprawdź, czy podano rozstaw zamiast całkowitego zasięgu.|pattern",
      "Odbicie lustrzane|Konstrukcja → Płaszczyzna środkowa; Utwórz → Lustro / Odbicie lustrzane|Wskaż dwie przeciwległe długie ściany płytki, aby utworzyć płaszczyznę w Y=30.~Wybierz odbicie, typ elementy, wskaż otwór i jego szyk; jako płaszczyznę wskaż środkową.~Zatwierdź, gdy podgląd pokazuje drugi rząd w Y=50.|Odbicie zachowuje symetrię względem płaszczyzny.|Mam dwa rzędy po pięć otworów.|Jeśli szyk nie daje się odbić, odbij pierwotny otwór, a następnie wykonaj osobny szyk.|pattern",
      "Szyk kołowy|Bryła → Utwórz → Szyk kołowy|W osobnym projekcie utwórz dysk Ø60 × 5, jeden otwór Ø5 w odległości 20 mm od środka.~Wybierz szyk kołowy operacji otworu, oś Z z początku układu, ilość 6 i pełny kąt 360°.~Sprawdź sześć równomiernych otworów.|Kołowy szyk wykorzystuje oś i zakres kąta zamiast kierunku liniowego.|Otwory rozłożone co 60°.|Nie wybieraj osi przypadkowej krawędzi otworu; użyj osi dysku.|pattern"
    ],
    "Zrób szyk 4 × 3 otworów na płytce 100 × 80.|Wykonaj dysk z 8 otworami.|Zmień liczbę wystąpień i obserwuj podgląd.",
    [
      "Co odróżnia rozstaw od zasięgu?|Rozstaw to odstęp sąsiadów, zasięg to odległość skrajnych|Są identyczne|Zasięg dotyczy tylko koloru|Dla pięciu wystąpień odstęp 20 daje 80 mm zasięgu.",
      "Co jest potrzebne do szyku kołowego?|Oś obrotu|Tylko płaszczyzna XY|Zdjęcie referencyjne|Szyk rozkłada elementy wokół osi."
    ]
  ],
  [
    "5.3",
    40,
    "Nauczysz się rozdzielać, łączyć i odejmować całe bryły.",
    [
      "Dwie oddzielne bryły|Szkic XY → E → Nowa bryła|Utwórz płytkę 60 × 40 × 10.~Na jej górnej ścianie narysuj okrąg Ø20, wyciągnij na 15 mm, wybierając Nowa bryła, a nie Połącz.~W drzewie Bryły sprawdź dwie pozycje.|Bryły mogą się stykać, lecz pozostać niezależne.|Widzę dwie bryły.|Jeśli jest jedna, edytuj drugie wyciągnięcie i wybierz Nowa bryła.|combine",
      "Utwórz kombinację|Bryła → Zmień → Utwórz kombinację|Wybierz płytkę jako bryłę docelową, walec jako narzędzie.~Operacja Połącz, opcjonalne zachowanie narzędzia wyłącz, zatwierdź.~W osobnej kopii lub po cofnięciu przetestuj Wytnij, ale upewnij się, że bryła narzędzia faktycznie przecina docelową (np. wyciągnij walec w dół od górnej ściany).|Kombinacja wykonuje operację logiczną na bryłach.|Potrafię uzyskać jedną połączoną bryłę lub wycięcie.|Brak przecięcia objętości uniemożliwia sensowne cięcie.|combine",
      "Podziel bryłę|Konstrukcja → Płaszczyzna odsunięta; Zmień → Podziel bryłę|Utwórz płaszczyznę równoległą do YZ w X=30.~Wybierz Podziel bryłę, wskaż bryłę i płaszczyznę jako narzędzie podziału.~Zatwierdź; w drzewie ukryj jedną połowę, aby zobaczyć przekrój fizyczny.|Podział tworzy oddzielne bryły, w przeciwieństwie do analizy przekroju.|Mam dwie części.|Jeżeli płaszczyzna nie przecina bryły, sprawdź jej położenie.|section"
    ],
    "Podziel pojemnik na dwie części płaszczyzną środkową.|Sprawdź, czy każda jest osobną bryłą.|Wytłumacz różnicę między analizą a podziałem.",
    [
      "Czym jest bryła narzędzia w operacji Wytnij?|Objętością odejmowaną od docelowej|Kostką widoku|Jednostką mm|Objętość wspólna zostaje usunięta.",
      "Czy analiza przekroju tworzy nowe bryły?|Nie|Tak|Tylko przy STL|Analiza zmienia widok, nie geometrię."
    ]
  ],
  [
    "5.4",
    35,
    "Sprawdzisz rzeczywiste wymiary modelu i zajrzysz do jego wnętrza bez niszczenia geometrii.",
    [
      "Pomiar długości|Projekt → Sprawdź → Pomiar (wyszukaj S: Pomiar)|Otwórz pojemnik z 5.1.~Uruchom Pomiar i kliknij pojedynczą krawędź; odczytaj długość.~Wyczyść wybór, kliknij dwie przeciwległe płaskie ściany wewnętrzne; odczytaj minimalną odległość.~Zamknij narzędzie.|Pomiar weryfikuje model, nie zmienia jego wymiarów.|Potrafię odczytać długość oraz odległość ścian.|Jeśli odczyt jest ukośny, wybierz równoległe powierzchnie zamiast losowych punktów.|dimension",
      "Analiza przekroju|Sprawdź → Analiza przekroju|Pokaż płaszczyznę YZ lub płaszczyznę środkową modelu.~Wybierz Analiza przekroju, wskaż płaszczyznę i przesuń przekrój do środka obiektu.~Zatwierdź; zobacz dno i ścianki.~Sprawdź grubość za pomocą Pomiar na rzeczywistych ścianach, nie na samej kresce analizy.|Przekrój pozwala wykryć ukrytą geometrię.|Widzę wnętrze pojemnika.|Jeśli przekrój jest pusty, przesuń płaszczyznę w stronę modelu.|section",
      "Zakończ kontrolę|Przeglądarka → Analizy|Znajdź utworzoną analizę i wyłącz jej widoczność.~Sprawdź, że bryła jest nadal cała.~Zanotuj trzy wartości kontrolne: szerokość, grubość ścianki i głębokość wnętrza.|Analiza jest nieniszcząca i można wrócić do pełnej bryły.|Mam zapis wyników i pełną bryłę.|Nie usuwaj połowy modelu, aby obejrzeć wnętrze.|section"
    ],
    "Zmierz otwór z 4.2 i głębokość nieprzelotową.|Zrób przekrój przez otwór.|Porównaj wynik z założeniem.",
    [
      "Czy Pomiar steruje wymiarem szkicu?|Nie|Tak|Tylko w trybie parametrycznym|Pomiar służy do odczytu.",
      "Gdzie wyłączasz przekrój?|W folderze Analizy w przeglądarce|W pliku STL|Na rolce myszy|Analiza ma własną widoczność."
    ]
  ],
  [
    "5.5",
    40,
    "Nauczysz się bezpiecznie modyfikować wcześniejsze operacje i rozpoznawać ich zależności.",
    [
      "Obejrzyj historię|Oś czasu pod modelem|Otwórz płytkę z otworami i zaokrągleniem.~Najedź na ikony szkicu, wyciągnięcia, otworu i zaokrąglenia; obserwuj podświetlenia.~Przesuń znacznik końca historii w lewo przed zaokrąglenie, a potem z powrotem do końca.|Oś czasu pozwala zobaczyć wcześniejszy stan modelu.|Potrafię odtworzyć kolejność operacji.|Nie zostawiaj znacznika w środku, jeśli chcesz widzieć cały projekt.|timeline",
      "Edytuj jeden wymiar|Prawy przycisk na szkicu → Edytuj szkic|Zmień szerokość płytki o 10 mm.~Zakończ szkic, poczekaj na przeliczenie modelu.~Sprawdź otwory i krawędzie; jeżeli pojawia się ostrzeżenie, odczytaj jego treść.~W razie potrzeby przywróć poprzedni wymiar.|Późniejsze operacje zależą od wcześniejszych odniesień.|Model reaguje albo wiem, gdzie powstał błąd.|Nie usuwaj wszystkich późniejszych operacji; znajdź pierwszą nieudaną.|timeline",
      "Ustal dobre praktyki|Oś czasu / nazwy obiektów|Zmień nazwę szkicu na Obrys, bryły na Płytka, a istotnych operacji na czytelne nazwy, jeśli menu to umożliwia.~Sprawdź historię od lewej do prawej.~Zapisz, które operacje opierają się na ścianach zmieniających się wraz z geometrią.|Nazwy i stabilne odniesienia ułatwiają naprawę.|Rozumiem strukturę modelu.|Nie przeciągaj operacji na osi czasu na ślepo; mogą mieć zależności.|timeline"
    ],
    "Zmień grubość płytki, a potem średnicę otworu.|Sprawdź, czy zaokrąglenie działa.|Przywróć końcowy znacznik osi czasu.",
    [
      "Co oznacza znacznik w połowie osi czasu?|Widoczny jest stan projektu do tego miejsca|Model został skasowany|Zmieniła się licencja|Można wrócić na koniec historii.",
      "Od czego zacząć naprawę kilku błędów?|Od pierwszej błędnej operacji|Od ostatniej losowej ikony|Od zmiany jednostek|Późniejsze błędy mogą być skutkiem pierwszego."
    ]
  ],
  [
    "5.6",
    50,
    "Zaprojektujesz prosty organizer z trzema kieszeniami, wykorzystując operacje poznane w module.",
    [
      "Pojemnik|Szkic XY → E → Skorupa|Wykonaj prostopadłościan 120 × 80 × 30 mm, skorupa 2,5 mm od góry.~Sprawdź wnętrze 115 × 75 i dno 2,5 mm.~Nazwij bryłę Organizer.|Znana grubość pozwala wymiarować przegrody.|Mam pusty pojemnik.|Gdy skorupa się nie udaje, zmniejsz zbyt małe promienie lub wykonaj wnętrze wycięciem.|shell",
      "Przegrody|Górna powierzchnia dna → szkic → E|Na wewnętrznym dnie utwórz szkic, rzutuj obrys wnętrza, jeśli potrzebujesz.~Narysuj prostokąty przegrody grubości 2,5 mm, w X=40 i 80 (współrzędne środka), rozciągnięte od jednej do drugiej ściany bocznej; nie pozostaw szczeliny.~Wyciągnij profile na 25 mm jako Połącz.~Sprawdź, że górne krawędzie przegród są poniżej rantu.|Przegrody muszą dotykać dna i ścian, aby powstała jedna bryła.|Widzę trzy kieszenie.|Jeśli powstały osobne bryły, sprawdź, czy geometria styka się z pojemnikiem i użyj Połącz.|shell",
      "Kontrola i wariant|Pomiar / slicer / historia|Sprawdź szerokości komór i grubość dna.~Dodaj niewielką fazę na górnym zewnętrznym rancie, jeśli operacja jest poprawna.~Sprawdź model w slicerze, płaskim dnem w dół.~Samodzielnie zaplanuj wariant z dwiema kieszeniami.|Projekt powinien być drukowalny i łatwy w zmianie.|Organizer ma trzy komory i jedną bryłę.|Jeśli przegrody znikają w slicerze, sprawdź ich grubość i połączenie z dnem.|fdm"
    ],
    "Zaprojektuj organizer do własnej szuflady, najpierw mierząc dostępną przestrzeń.|Dobierz 2–4 komory do przedmiotów.|Sprawdź model i przygotuj podgląd druku.",
    [
      "Dlaczego przegrody powinny dotykać dna?|Aby utworzyć spójną bryłę|Aby zmienić kolor|Aby zmniejszyć rozdzielczość|Oderwana przegroda nie będzie prawidłowo połączona.",
      "Jaki jest wymiar wnętrza przy 120 mm i ściankach 2,5?|115 mm|117,5 mm|125 mm|Odejmujemy dwie ścianki."
    ]
  ]
], [["Autodesk — bryły i operacje modyfikacji","https://help.autodesk.com/cloudhelp/PLK/Fusion-Assemble/files/GUID-C1AB4941-D7AD-4D27-A035-2FA9208635B6.htm"]]);