registerFusionLessons([
  [
    "10.1",
    40,
    "Zrozumiesz różnicę między bryłą a komponentem i przygotujesz projekt wieloczęściowy.",
    [
      "Rozpoznaj strukturę|Przeglądarka → Bryły / Komponenty|Otwórz pojemnik z oddzielną pokrywą z 7.5.~Rozwiń Bryły i sprawdź, że oba obiekty znajdują się w jednym komponencie głównym.~Kliknij ich nazwy i obserwuj podświetlenia.|Bryła jest geometrią, komponent ma własny układ, bryły i położenie w zespole.|Rozróżniam oba poziomy.|Nie twórz połączeń ruchowych między samymi bryłami.|workspace",
      "Utwórz komponenty|Projekt → Utwórz → Nowy komponent (lub menu brył)|W nowym projekcie utwórz wewnętrzny komponent Korpus; aktywuj go i zbuduj prostopadłościan 60 × 40 × 10.~Aktywuj główny poziom projektu, utwórz drugi komponent Pokrywa i zbuduj jego bryłę 60 × 40 × 3 na odpowiedniej płaszczyźnie.~Sprawdź, że geometria trafia do właściwego komponentu.|Aktywny komponent określa właściciela nowej geometrii.|Mam dwa odrębne komponenty.|Jeżeli oba obiekty znalazły się w jednym, sprawdź aktywację przed rysowaniem.|combine",
      "Zorganizuj zespół|Przeglądarka → aktywacja / widoczność|Aktywuj główny komponent, ukryj i pokaż Pokrywę.~Sprawdź początki obu komponentów.~Zmień nazwę obiektów na czytelną.~Zanotuj, który komponent pozostanie nieruchomy.|Czytelna struktura ułatwia montaż i kontrolę ruchu.|Mam uporządkowany zespół.|Nie przenoś brył losowo między komponentami, jeśli mają powiązane szkice.|workspace"
    ],
    "Zbuduj zespół składający się z podstawy i dwóch ruchomych części.|Sprawdź drzewo projektu.|Wyjaśnij różnicę między aktywacją a zaznaczeniem.",
    [
      "Co umożliwia komponent?|Niezależne położenie i połączenia w zespole|Wyłącznie kolor|Zmianę jednostek wydruku|Komponent reprezentuje część zespołu.",
      "Gdzie trafia nowy szkic?|Do aktywnego komponentu|Zawsze do pierwszej bryły|Do slicera|Aktywacja wskazuje kontekst tworzenia."
    ]
  ],
  [
    "10.2",
    50,
    "Utworzysz połączenie obrotowe i sprawdzisz jego ruch.",
    [
      "Przygotuj części|Projekt → komponenty|Utwórz nieruchomą podstawę z pionową ścianką oraz oddzielne ramię, każde we własnym komponencie.~W obu zaprojektuj otwory o wspólnej planowanej osi (np. Ø5 z luzem dla wybranego trzpienia).~Jeżeli części nie są w docelowych położeniach, użyj zwykłego połączenia zamiast powykonawczego.|Połączenie dotyczy komponentów, nie tylko powierzchni.|Mam dwie części z otworami.|Sprawdź aktywny komponent przed tworzeniem geometrii.|joint",
      "Utwórz połączenie|Projekt → Złóż → Połączenie (S)|Unieruchom podstawę względem głównego projektu odpowiednią opcją menu komponentu (jeśli potrzebne).~Wywołaj Połączenie; wybierz punkty połączenia w środkach okrągłych krawędzi otworów, sprawdź zwrot osi.~Wybierz typ Obrotowe, ustaw wyrównanie i zatwierdź.~Jeżeli elementy są już ustawione, użyj Połączenie powykonawcze i wskaż oś.|Połączenie obrotowe pozostawia jeden stopień swobody — obrót.|Ramię obraca się wokół zamierzonej osi.|Jeśli ramię przemieszcza się inaczej, edytuj oś i położenie połączenia.|joint",
      "Ustaw ograniczenia|Menu połączenia → edycja ograniczeń ruchu|Otwórz edycję granic ruchu, jeśli jest dostępna; ustaw np. od 0 do 60° względem pozycji bazowej.~Użyj podglądu/napędzania połączenia, sprawdź obie skrajne pozycje.~Zanotuj, gdzie może nastąpić kontakt z podstawą.|Granice cyfrowe nie zastępują fizycznego ogranicznika.|Ruch mieści się w założonym zakresie.|Jeżeli zakres jest odwrócony, sprawdź znak kąta i oś.|joint"
    ],
    "Utwórz połączenie przesuwne w osobnym ćwiczeniu.|Porównaj z obrotowym.|Zapisz zakres ruchu.",
    [
      "Ile swobody daje zwykłe połączenie obrotowe?|Jeden obrót wokół osi|Dowolny ruch w przestrzeni|Brak ruchu|Pozostaje jeden stopień swobody.",
      "Kiedy stosujemy połączenie powykonawcze?|Gdy komponenty są już w odpowiednim położeniu|Gdy nie ma komponentów|Tylko w slicerze|Definiuje ruch bez automatycznego przestawiania części."
    ]
  ],
  [
    "10.3",
    40,
    "Sprawdzisz, czy komponenty nie zajmują tej samej przestrzeni.",
    [
      "Przygotuj kolizję próbną|Projekt → komponenty|Utwórz dwie bryły w osobnych komponentach, np. sześciany 20 mm, przesuń drugi o 10 mm w X.~Włącz widoczność obu.|Części częściowo nałożone są prostym przykładem interferencji.|Mam widoczne nałożenie.|Jeśli model jest połączony w jedną bryłę, utwórz osobne komponenty.|collision",
      "Sprawdź interferencję|Sprawdź → Interferencja (wyszukaj przez S)|Uruchom polecenie Interferencja, wybierz oba komponenty i oblicz.~Obejrzyj wykrytą objętość wspólną; oczekuj 10×20×20=4000 mm³.~Przesuń drugi komponent tak, by nie nachodził, i powtórz sprawdzenie.|Interferencja sprawdza przenikanie geometrii w danym położeniu.|Potrafię wykryć i usunąć kolizję.|Jeśli nie ma wyniku, sprawdź wybór i czy obiekty faktycznie nachodzą.|collision",
      "Sprawdź mechanizm|Połączenia → ruch / Interferencja|Otwórz mechanizm z 10.2.~Ustaw kolejno 0°, 30° i 60°, sprawdź interferencję w każdej pozycji.~Sprawdź również drogę między nimi, nie tylko końce; zapisz wyniki.~W razie kolizji zmień kształt lub zakres.|Brak kolizji w jednym położeniu nie gwarantuje swobodnego ruchu.|Mam tabelę sprawdzonych pozycji.|Cyfrowa analiza nie obejmuje tolerancji, elastyczności ani nieprzetestowanych pozycji.|joint"
    ],
    "Wykryj kolizję celowo nachodzących brył.|Usuń ją i powtórz analizę.|Sprawdź ruch z 10.2.",
    [
      "Co wykrywa interferencja?|Wspólną objętość wybranych obiektów|Wytrzymałość materiału|Temperaturę dyszy|To analiza geometryczna.",
      "Czy brak kolizji w jednej pozycji gwarantuje cały ruch?|Nie|Tak|Tylko przy PLA|Trzeba sprawdzić zakres."
    ]
  ],
  [
    "10.4",
    45,
    "Zaprojektujesz dodatek wokół modelu referencyjnego urządzenia.",
    [
      "Model referencyjny|Suwmiarka → komponent Referencja|Zmierz prosty przedmiot, np. pilota, wraz z wystającymi przyciskami i złączami.~Utwórz uproszczony prostopadłościan o zmierzonych wymiarach w komponencie Referencja; dodaj strefy dostępu jako osobne szkice.~Nie traktuj uproszczenia jako dokładnego skanu.|Ważne jest miejsce zajmowane przez urządzenie i dostęp użytkownika.|Mam model referencyjny i strefy dostępu.|Nie odtwarzaj elektroniki ani elementów pod napięciem.|photo",
      "Uchwyt|Aktywuj nowy komponent Uchwyt → szkic / E|Zaprojektuj kieszeń otwartą od góry: szerokość urządzenia+2*luzStr, głębokość urządzenia+2*luzStr, wysokość tylko taka, by nie zasłonić przycisków.~Dodaj dno 3 mm i ścianki 3 mm; wykorzystaj Skorupę albo wycięcie.~Pozostaw wycięcie na wtyczkę, jeśli potrzebne.|Oddzielny komponent umożliwia kontrolę urządzenia i dodatku.|Referencja mieści się nominalnie w uchwycie.|Jeśli model przenika ściany, sprawdź wymiary wewnętrzne, nie zewnętrzne.|shell",
      "Sprawdź dostęp|Pomiar / analiza przekroju / interferencja|Sprawdź szczelinę po obu stronach i wysokość ścian.~Sprawdź ruch wkładania oraz możliwość wyjęcia i dostęp do złączy.~Ukryj referencję, wyeksportuj tylko uchwyt; przygotuj małą próbkę dopasowania.|Referencja nie powinna trafić do wydruku.|Mam projekt i plan sprawdzenia.|Jeżeli urządzenie ma otwory wentylacyjne, nie blokuj ich; nie projektuj mocowań krytycznych dla bezpieczeństwa.|collision"
    ],
    "Zmierz własny pilot lub drobny przedmiot.|Zbuduj referencję i uchwyt.|Sprawdź drogę wkładania i wyjmowania.",
    [
      "Po co model referencyjny?|Aby kontrolować przestrzeń i dopasowanie|Aby go zawsze wydrukować razem|Aby zmienić licencję|Reprezentuje istniejący przedmiot.",
      "Co sprawdzić poza wymiarami?|Dostęp do przycisków, złączy i drogę montażu|Tylko kolor|Tylko nazwę pliku|Uchwyt musi działać użytkowo."
    ]
  ],
  [
    "10.5",
    65,
    "Zaprojektujesz prosty regulowany stojak na telefon z oddzielnymi częściami.",
    [
      "Zmierz i zaplanuj|Suwmiarka / szkic koncepcji|Zmierz szerokość i grubość telefonu z etui.~Ustal szerokość podparcia, wysokość dolnego rantu oraz miejsce na przewód.~Na papierze zaplanuj podstawę o odpowiedniej głębokości i ruchome ramię; wybierz zakres kąta.~Nie obiecuj stabilności przed fizycznym testem.|Środek ciężkości i droga kabla wpływają na funkcję.|Mam wymiary i szkic stojaka.|Nie projektuj uchwytu do samochodu ani nad głową bez specjalnych testów.|project",
      "Zbuduj części|Komponenty Podstawa i Ramię → szkice / E|Dla próbnego telefonu 75 × 10 mm wykonaj podstawę 90 × 90 × 6, ramię o szerokości 82 i wysokości 95 mm, grubość 5 mm.~Dodaj dolną półkę z rantem i otwór na przewód, dopasuj do własnego telefonu.~Zaprojektuj wspólne ucha zawiasu według 9.5 i osobny trzpień lub śrubę z danych pomiarowych.~Utwórz połączenie obrotowe.|Ruchome części potrzebują wspólnej osi oraz mechanizmu utrzymania kąta, np. ogranicznika lub osobnej podpory.|Model ma oddzielne części i ruch.|Sam przegub nie utrzyma telefonu; zaprojektuj podpórkę lub blokadę kąta i testuj bez urządzenia.|joint",
      "Walidacja|Interferencja / slicer / prototyp|Sprawdź położenia minimalne i maksymalne, odstęp od kabla i drogi montażu.~Zaprojektuj fizyczne ograniczenie ruchu oraz stopkę antypoślizgową, jeżeli potrzebna.~Przygotuj oddzielne orientacje wydruku, próbkę zawiasu i próbę stabilności bez telefonu (np. z lekkim przedmiotem zastępczym).|Nominalny ruch i fizyczna stabilność to dwa różne wymagania.|Mam model, kontrolę cyfrową i plan bezpiecznego testu.|Bez wydruku i prób nie określaj konstrukcji jako zwalidowanej.|strength"
    ],
    "Dopasuj stojak do rzeczywistego telefonu.|Sprawdź trzy kąty i zaprojektuj ogranicznik.|Przygotuj plan próbnego montażu i stabilności.",
    [
      "Czy przegub obrotowy sam utrzyma wybrany kąt?|Nie, potrzebuje oporu lub blokady|Tak, zawsze|Tylko w CAD|Połączenie kinematyczne nie jest blokadą fizyczną.",
      "Co trzeba zweryfikować poza kolizjami?|Stabilność i możliwość montażu|Tylko rozdzielczość ekranu|Kolor filamentu|Fizyczne działanie wymaga próby."
    ]
  ]
], [["Autodesk — tworzenie komponentów i połączeń","https://help.autodesk.com/cloudhelp/PLK/Fusion-Assemble/files/GUID-C16322E5-CE0D-4BDA-AEFB-F8765CE19855.htm"]]);