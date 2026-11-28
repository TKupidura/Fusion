registerFusionLessons([
  [
    "14.1",
    35,
    "Nauczysz się rozpoznawać, dlaczego narzędzie jest wyszarzone lub nie przyjmuje zaznaczenia.",
    [
      "Sprawdź kontekst|Selektor obszaru roboczego / karta Bryła|Otwórz model ćwiczeniowy i przejdź do aktywnego szkicu.~Spróbuj znaleźć operację Skorupa; zauważ, że nie jest zwykłym narzędziem szkicu.~Kliknij Zakończ szkic, wróć do Bryła i wyszukaj Skorupa przez S.|Polecenia zależą od aktywnego obszaru i trybu.|Rozumiem różnicę między narzędziem szkicu a bryły.|Jeśli polecenie nadal jest niedostępne, sprawdź, czy inna operacja nie jest otwarta.|workspace",
      "Sprawdź wybór|Przeglądarka / panel Zaznacz|Wyłącz aktywne polecenie Esc.~Wybierz krawędź zamiast ściany, a potem całą bryłę w drzewie.~Uruchom Zaokrąglenie na odpowiedniej krawędzi i anuluj po podglądzie.~Powtórz z ukrytą bryłą, przywracając jej widoczność.|Polecenie może oczekiwać konkretnej geometrii oraz kontekstu komponentu.|Potrafię zmienić typ zaznaczenia.|Jeśli aktywny jest inny komponent, przełącz na właściciela modelu lub główny poziom.|selection",
      "Sprawdź licencję i komunikat|Pomoc Autodesk / notatki|Przeczytaj komunikat polecenia lub etykietę po najechaniu.~Sprawdź, czy funkcja jest dostępna w licencji osobistej oraz czy dotyczy bryły, siatki lub powierzchni.~Zapisz w notatkach kolejność kontroli: tryb, polecenie, komponent, wybór, licencja.|Diagnoza eliminuje losowe zmiany ustawień.|Mam listę kontrolną.|Nie kupuj rozszerzenia tylko dlatego, że polecenie jest chwilowo niedostępne.|timeline"
    ],
    "Celowo wejdź w szkic i znajdź przyczynę braku narzędzia bryłowego.|Sprawdź aktywny komponent.|Opracuj własną listę diagnostyczną.",
    [
      "Co sprawdzamy najpierw przy wyszarzonym narzędziu?|Aktywny obszar i tryb|Wersję drukarki|Kolor tła|Dostęp zależy od kontekstu.",
      "Czy ukrycie bryły usuwa ją z projektu?|Nie|Tak|Tylko w licencji osobistej|Widoczność nie usuwa geometrii."
    ]
  ],
  [
    "14.2",
    45,
    "Naprawisz przerwy, nadmierne wiązania i utracone powiązania w szkicu.",
    [
      "Zlokalizuj przerwę|Edytuj szkic → profile / powiększenie|Narysuj otwarty prostokąt z małą przerwą (model ćwiczeniowy, nie ważny projekt).~Włącz wyświetlanie profili, powiększ narożnik.~Zastosuj wiązanie zgodności do końców i sprawdź wypełnienie.~Usuń ewentualne nakładające się odcinki.|Zamknięty profil jest warunkiem typowego wyciągnięcia bryłowego.|Otwarty szkic stał się zamknięty.|Nie próbuj maskować przerwy wyciągnięciem cienkościennym, jeśli potrzebujesz pełnego profilu.|profile",
      "Usuń konflikt|Szkic → D / wiązania|Narysuj prostokąt o szerokości 50, spróbuj dodać drugi sterujący wymiar 60 dla tej samej odległości.~Gdy program ostrzega, anuluj; jeśli używasz wymiaru odniesienia, nie próbuj nim zmieniać kształtu.~Sprawdź istniejące wiązania i usuń tylko to, które jest zbędne.|Sprzeczne warunki nie mogą być jednocześnie spełnione.|Rozpoznaję konflikt i potrafię go usunąć.|Nie usuwaj wszystkich wiązań, bo utracisz zamysł projektowy.|constraints",
      "Napraw rzut|Oś czasu → Edytuj szkic / Rzutowanie|W kopii ćwiczeniowej z 7.3 zmień operację źródłową tak, by zniknęła rzutowana krawędź.~Odczytaj ostrzeżenie w zależnym szkicu.~Jeśli dostępne, użyj zarządzania utraconymi rzutami i ponownie wskaż poprawne źródło; inaczej usuń wadliwe odniesienie i utwórz nowy rzut lub stabilny wymiar.~Przelicz późniejsze operacje.|Naprawiamy źródło zależności, nie tylko widoczny skutek.|Szkic i późniejsze operacje ponownie się przeliczają.|Gdy nie możesz odzyskać źródła, zastąp je stabilną płaszczyzną i kontrolowanym wymiarem.|projection"
    ],
    "Przygotuj trzy kontrolowane przypadki błędów.|Napraw je bez kasowania całego szkicu.|Zapisz pierwszą przyczynę każdego problemu.",
    [
      "Co oznacza brak zamkniętego profilu?|Może być przerwa, nakładanie lub wyłączony podgląd profili|Zawsze błąd licencji|Za duża prędkość dyszy|Najpierw sprawdź geometrię.",
      "Co robić przy utraconym rzucie?|Naprawić źródło lub zastąpić stabilnym odniesieniem|Zmienić kolor linii|Ukryć błąd|Zależność musi być prawidłowa."
    ]
  ],
  [
    "14.3",
    45,
    "Nauczysz się diagnozować błędy osi czasu od pierwszej przyczyny.",
    [
      "Wywołaj kontrolowany błąd|Kopia płytki z 4.3 → Edytuj element|Wybierz operację zaokrąglenia i spróbuj ustawić promień większy niż dostępna geometria.~Jeśli program nie pozwala zatwierdzić, obserwuj komunikat i anuluj.~Aby przetestować historię, zmniejsz wymiar wcześniejszej bryły, tak aby późniejsza operacja mogła przestać się mieścić.|Wczesna zmiana może unieważnić późniejszy detal.|Widziałem komunikat lub ostrzeżenie.|Wykonuj to na kopii, nie na jedynym ważnym projekcie.|timeline",
      "Znajdź pierwszą przyczynę|Oś czasu → pierwsza ikona błędu|Przejdź do początku historii i wskaż pierwszą operację z komunikatem.~Otwórz edycję i sprawdź selekcję, promień lub odległość.~Zmniejsz promień lub ponownie wskaż właściwą krawędź, jeśli geometria tego wymaga.~Zatwierdź i obserwuj późniejsze operacje.|Jedna awaria może powodować serię kolejnych błędów.|Pierwsza operacja działa ponownie.|Jeśli problem pozostaje, przesuń znacznik przed operację i sprawdź stan geometrii.|timeline",
      "Sprawdź cały model|Znacznik końca / Pomiar|Przywróć znacznik na koniec osi czasu.~Sprawdź, czy nie pozostały komunikaty i czy model zachował kluczowe wymiary.~Zapisz rozwiązanie i, jeśli potrzeba, zmień wcześniejsze odniesienia na stabilniejsze.|Brak błędu nie wystarczy, jeśli model utracił funkcję.|Mam model bez nieoczekiwanych błędów i zgodny z planem.|Nie uznawaj projektu za naprawiony bez kontroli wymiarowej.|section"
    ],
    "Zmień wymiar wcześniejszego szkicu w kopii projektu.|Wskaż pierwszą błędną operację, jeśli wystąpi.|Napraw ją i zweryfikuj geometrię.",
    [
      "Od której ikony zaczynasz przy wielu błędach?|Od najwcześniejszej w historii|Od ostatniej losowej|Od ikony kostki|Późniejsze operacje zależą od wcześniejszych.",
      "Co robisz po naprawie?|Sprawdzasz całą historię i wymiary|Od razu drukujesz bez kontroli|Kasujesz szkice|Naprawa musi zachować funkcję."
    ]
  ],
  [
    "14.4",
    45,
    "Poznasz najczęstsze przyczyny błędów operacji bryłowych i siatek.",
    [
      "Nieudana operacja|Kopia bryły → Zaokrąglenie / Skorupa|Na małej bryle spróbuj zbyt dużego R i zbyt grubej skorupy; nie zatwierdzaj nieprawidłowego podglądu.~Stopniowo zmniejsz wartości i sprawdź, kiedy operacja jest możliwa.~Rozpoznaj, czy problemem jest mały obszar, ciasny narożnik lub samoprzecięcie.|Operacje podlegają ograniczeniom geometrii.|Potrafię ograniczyć problem do konkretnego miejsca.|Nie próbuj dowolnie zmieniać wielu parametrów na raz.|fillet",
      "Brak kontaktu i zerowa grubość|Bryła → Utwórz kombinację|Utwórz dwie kostki, które stykają się tylko jedną krawędzią.~Spróbuj je połączyć, obserwuj komunikat; nie wymuszaj niepoprawnej geometrii.~Zmień położenie, aby objętości się nakładały, i ponów operację.|Kontakt wyłącznie w punkcie lub krawędzi może prowadzić do nieprawidłowej topologii.|Rozumiem różnicę między stykiem a wspólną objętością.|Jeśli części mają być niezależne, pozostaw osobne bryły.|combine",
      "Siatka|Siatka → kontrola/naprawa, jeśli dostępne|Wstaw prostą własną siatkę STL i sprawdź jej strukturę.~Odczytaj ostrzeżenia, jeśli występują; użyj dostępnych narzędzi naprawy tylko na kopii.~Porównaj wynik z oryginalnym wymiarem; w razie utraty dokładności odtwórz model z pomiarów.|Automatyczna naprawa może zmienić geometrię.|Potrafię zdecydować, czy naprawiać, czy odtwarzać.|Nie zakładaj, że każda siatka nadaje się do automatycznej konwersji.|mesh"
    ],
    "Zdiagnozuj zbyt dużą fazę lub promień.|Wykonaj poprawne połączenie dwóch brył.|Porównaj siatkę z parametryczną bryłą.",
    [
      "Co może spowodować błąd Skorupa?|Grubość większa niż dostępna geometria|Zbyt jasne tło|Nazwa bryły|Wewnętrzne powierzchnie mogą się przecinać.",
      "Czy styk tylko w krawędzi daje pewną jednolitą bryłę?|Nie|Tak|Tylko przy FDM|Może powstać geometria o zerowej grubości."
    ]
  ],
  [
    "14.5",
    55,
    "Samodzielnie naprawisz trzy celowo przygotowane sytuacje błędów.",
    [
      "Przypadek A|Model ćwiczeniowy: otwarty szkic|Narysuj płytkę 60 × 40 z niedomkniętą krawędzią i spróbuj wyciągnąć pełny profil.~Bez instrukcji naprawy sprawdź, co powoduje brak podglądu.~Przywróć zamknięcie i wyciągnij na 5 mm.|Ćwiczymy diagnozę przed zmianą geometrii.|Płytka ma prawidłowy profil i grubość.|Podpowiedź: sprawdź końce linii, wyświetlanie profili i 2.7.|profile",
      "Przypadek B|Model ćwiczeniowy: złe pasowanie|Przygotuj trzpień Ø12 i otwór Ø12, oba jako osobne bryły.~Założenie: swobodny montaż z nominalnym luzem 0,4 mm średnicowo.~Znajdź przyczynę, zmień wymiar otworu i sprawdź przekrój.|Brak błędu CAD nie oznacza poprawnego pasowania.|Otwór Ø12,4, luz na stronę 0,2.|Podpowiedź: sprawdź formułę luzu z 3.6.|fit",
      "Przypadek C|Model ćwiczeniowy: niewłaściwe odniesienie|W kopii modelu z 7.3 zmodyfikuj wcześniejszy obrys, aby wybrana później krawędź mogła zniknąć.~Zdiagnozuj pierwszy komunikat, popraw odniesienie albo zmień strategię na płaszczyznę kontrolowaną parametrem.~Sprawdź wszystkie wymiary po naprawie.|Samodzielna diagnoza pozwala odzyskać projekt.|Mam kartę A/B/C z przyczyną i rozwiązaniem.|Jeśli nie uda się wywołać błędu, opisz, dlaczego model zachował stabilność i przetestuj inny wariant na kopii.|timeline"
    ],
    "Rozwiąż trzy przypadki bez czytania wcześniejszych lekcji w pierwszej próbie.|Zapisz każdą przyczynę i poprawkę.|Zrób zrzut modeli po naprawie.",
    [
      "Czy brak czerwonych ikon potwierdza pasowanie?|Nie|Tak|Tylko dla gwintów|Trzeba sprawdzić wymiary i fizyczne dopasowanie.",
      "Jaka jest właściwa kolejność diagnozy?|Objaw, pierwsza przyczyna, poprawka, kontrola|Losowe usuwanie, druk, pomiar|Zmiana jednostek, koniec|Systematyczna diagnoza ogranicza błędy."
    ]
  ]
], [["Prusa — projektowanie FDM","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"]]);