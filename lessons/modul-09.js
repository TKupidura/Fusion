registerFusionLessons([
  [
    "9.1",
    45,
    "Nauczysz się tworzyć gwinty i rozpoznawać gwint kosmetyczny oraz modelowany.",
    [
      "Zmierz gwint|Suwmiarka / grzebień do gwintów|Zmierz zewnętrzną średnicę znanej śruby M6 i rozstaw kilku zwojów; typowy M6 zwykły ma skok 1 mm, ale sprawdź rzeczywisty element.~Zapisz średnicę, skok i długość zazębienia.|Ta sama średnica może występować z różnymi skokami.|Mam rozpoznany gwint.|Nie identyfikuj gwintu tylko na podstawie średnicy.|thread",
      "Utwórz gwint|Bryła → Utwórz → Gwint|Zbuduj walec Ø6 × 15 mm, kliknij powierzchnię walcową w Gwint.~Wybierz metryczny typ gwintu, odpowiedni rozmiar i skok, długość pełną lub 10 mm.~Zaznacz Modelowany, aby uzyskać fizyczną geometrię; sprawdź podgląd i zatwierdź.|Gwint kosmetyczny nie tworzy zwojów do druku.|Widzę rzeczywiste zwoje.|Jeśli opcja jest niedostępna, sprawdź wybraną powierzchnię i typ gwintu; nie obiecuj poprawności wydruku bez prób.|thread",
      "Zaprojektuj próbkę|Otwór / Gwint → slicer|W osobnej bryle wykonaj otwór przeznaczony dla gwintu wewnętrznego, korzystając z polecenia otworu gwintowanego albo poprawnej średnicy dla wybranego gwintu.~Włącz modelowany gwint i sprawdź przekrój.~Wydrukuj krótką próbkę lub zaplanuj test; nie wymuszaj montażu siłą.|Wydrukowane małe gwinty wymagają kontroli rozdzielczości i pasowania.|Mam nominalną parę i plan testu.|Dla małych gwintów często praktyczniejsze są metalowe śruby i nakrętki; nie zakładaj wytrzymałości wydruku.|fit"
    ],
    "Zbuduj próbkę większego gwintu np. M12 według tabeli Fusion.|Porównaj modelowany i kosmetyczny.|Sprawdź geometrię w slicerze.",
    [
      "Czy gwint kosmetyczny tworzy zwoje w STL?|Nie|Tak|Tylko przy obrocie|Do wydruku potrzebna jest geometria.",
      "Co poza średnicą określa gwint?|Skok|Kolor|Jednostka monitora|Skok opisuje odległość kolejnych zwojów."
    ]
  ],
  [
    "9.2",
    45,
    "Zaprojektujesz małą próbkę połączenia wsuwanego i elastycznego zatrzasku.",
    [
      "Pasowanie wsuwane|Szkic XY → E|Utwórz trzpień 10 × 10 × 15 i osobną tuleję z otworem kwadratowym 10,5 × 10,5 mm, grubość ścian 3 mm.~Zaokrąglij lub fazuj wejście 0,5 mm.~Sprawdź nominalny luz 0,25 mm na stronę.|Połączenie wciskane i wsuwane różnią się oczekiwaną siłą montażu.|Mam dwie części.|Jeśli narożniki kolidują, dopasuj promienie obu części.|fit",
      "Zatrzask próbny|Szkic boczny XZ → E|Narysuj małą belkę sprężystą długości 25 mm, grubości 2 mm, szerokości 8 mm z hakiem wysokości 1 mm i łagodnym wejściem.~Dodaj zaokrąglenie u nasady, jeśli geometria pozwala.~Zaprojektuj prostą szczelinę odbiorczą, pozostawiając miejsce na ugięcie.|Zatrzask musi mieć miejsce na elastyczne odkształcenie.|Mam próbkę haka i gniazda, nie finalny element obciążony.|Jeżeli belka jest zbyt krótka lub sztywna, może pęknąć; dobierz materiał i testuj ostrożnie.|snap",
      "Porównaj|Analiza przekroju / slicer|Sprawdź nominalny ruch i kierunek wsuwania, odstępy w gnieździe.~Ułóż belkę tak, aby ograniczyć niekorzystne rozwarstwienie; porównaj warianty w slicerze.~Jeśli drukujesz, testuj delikatnie kilka razy i zapisuj uszkodzenia.|Geometria CAD nie potwierdza trwałości zatrzasku.|Mam plan testu i kryterium sprawności.|Nie stosuj próbki do trzymania ciężkich przedmiotów lub zabezpieczenia urządzenia.|strength"
    ],
    "Przygotuj trzy luzy dla połączenia kwadratowego.|Zaprojektuj wariant belki z dłuższym ramieniem.|Opisz warunki testu.",
    [
      "Co jest potrzebne zatrzaskowi?|Miejsce na ugięcie|Brak jakiejkolwiek szczeliny|Wyłącznie gwint|Belka musi się odkształcić podczas montażu.",
      "Czy nominalny wcisk gwarantuje fizyczne pasowanie?|Nie|Tak|Tylko dla PLA|Wynik zależy od tolerancji i materiału."
    ]
  ],
  [
    "9.3",
    45,
    "Zaprojektujesz prowadnicę i przesuwany element z kontrolowanym luzem.",
    [
      "Prowadnica|Szkic przekroju XZ → E|Narysuj profil litery U: dno szerokości 24, grubość 3; dwie ściany grubości 3 i wysokości 10 mm nad dnem.~Wyciągnij na długość 50 mm w osi prostopadłej do szkicu.~Sprawdź szerokość wewnętrzną 18 mm.|Przekrój definiuje prowadzenie i miejsce na element ruchomy.|Mam kanał 18 mm.|Jeśli wnętrze jest pełne, sprawdź zamknięty profil U zamiast prostokąta.|slide",
      "Element wsuwany|Nowa bryła → szkic → E|Narysuj prostokąt 17,5 × 30 mm na płaszczyźnie dna kanału na wysokości 3 mm, wycentruj w kanale.~Wyciągnij na 6 mm jako nową bryłę.~Dodaj fazę wejściową 0,5 mm, jeśli nie zmniejsza za bardzo powierzchni prowadzenia.|Nominalny luz 0,25 mm na stronę daje przestrzeń na ruch.|Mam dwie bryły z luzem.|Nie połącz ich w jedną bryłę.|fit",
      "Kontrola przesuwu|Pomiar / analiza przekroju|Sprawdź szerokość i wysokość, położenie elementu względem dna.~W kopii ćwiczeniowej przesuń element wzdłuż kanału i sprawdź, czy nie koliduje ze ścianami.~Dodaj ogranicznik końcowy tylko po ustaleniu drogi montażu.|Ruch wymaga zarówno luzu, jak i możliwości wsunięcia.|Rozumiem kierunek przesuwu.|Jeżeli ogranicznik zamyka drogę montażu, dodaj go jako oddzielną część lub zmień konstrukcję.|slide"
    ],
    "Zaprojektuj prowadnicę o szerokości wewnętrznej 25.|Ustal luz 0,3 mm na stronę.|Sprawdź, czy element można wsunąć.",
    [
      "Jaka szerokość wkładki dla kanału 18 i luzu 0,25 na stronę?|17,5 mm|17,75 mm|18,5 mm|Odejmujemy po 0,25 z obu stron.",
      "Dlaczego kontrolujemy drogę montażu?|Część może nie dać się wsunąć mimo dobrych wymiarów|Aby zmienić kolor|Aby zwiększyć skalę|Montaż wymaga dostępnej ścieżki."
    ]
  ],
  [
    "9.4",
    45,
    "Wykonasz gniazda dla elementów metalowych na podstawie danych rzeczywistego producenta.",
    [
      "Pomiar śruby i nakrętki|Suwmiarka / karta producenta|Wybierz zwykłą śrubę M3 lub M4 i nakrętkę; zmierz średnicę trzonu, szerokość nakrętki między płaskimi bokami, wysokość i średnicę łba.~Jeśli planujesz wkładkę termiczną, odczytaj zalecany otwór i głębokość z dokumentacji konkretnego modelu.~Zapisz wartości oddzielnie.|Rozmiar otworu pod wkładkę nie jest uniwersalny.|Mam tabelę rzeczywistych wymiarów.|Nie przyjmuj, że każda wkładka M3 ma tę samą średnicę.|caliper",
      "Gniazdo nakrętki|Szkic na płytce → Wielokąt / D → E Wytnij|Utwórz płytkę 30 × 30 × 8.~Narysuj sześciokąt wpisany/opisany tak, by wymiar między przeciwległymi płaskimi bokami wynosił zmierzony wymiar + luz próbny (sprawdź D).~Wytnij na wysokość nakrętki + luz osiowy, a następnie wykonaj otwór przelotowy pod śrubę.~Sprawdź, czy dno gniazda ma materiał.|Sześciokąt ogranicza obrót nakrętki.|Mam gniazdo i otwór osiowy.|Nie myl średnicy okręgu opisanego z wymiarem między płaskimi bokami.|cut",
      "Wkładka i próbka|Bryła → Otwór / przekrój|Na osobnej próbce zaprojektuj otwór według dokumentacji wkładki, zostaw odpowiednią ściankę i dno.~Jeżeli testujesz fizycznie, stosuj narzędzie i temperaturę zalecaną przez producenta oraz unikaj oparzeń; bez sprzętu wykonaj kontrolę cyfrową.~Przygotuj małą próbkę zamiast dużej części.|Wkładka wymaga właściwego materiału i montażu, nie tylko otworu.|Mam geometrię według danych producenta.|Jeśli producent nie podaje wymiarów, nie zgaduj; zmierz i wykonaj bezpieczny test.|thread"
    ],
    "Wykonaj gniazdo pod posiadaną nakrętkę.|Sprawdź wymiar między płaskimi bokami.|Przygotuj próbkę otworu pod wkładkę, jeśli masz jej specyfikację.",
    [
      "Który wymiar nakrętki jest kluczowy dla sześciokątnego gniazda?|Między płaskimi bokami|Długość całej śruby|Kolor|Gniazdo ma ograniczać obrót.",
      "Skąd wziąć średnicę pod wkładkę?|Z dokumentacji konkretnej wkładki i próby|Z samej nazwy M3|Z rozdzielczości monitora|Różne wkładki mają różne średnice."
    ]
  ],
  [
    "9.5",
    50,
    "Poznasz trzy sposoby łączenia: zawias, zatrzask i bagnet.",
    [
      "Zawias ćwiczeniowy|Szkic → E / Otwór|Utwórz dwie płytki 30 × 20 × 3, każdej dodaj cylindryczne ucha na wspólnej osi Ø8 z otworem pod trzpień Ø3 z luzem próbnym.~Rozmieść ucha naprzemiennie wzdłuż osi, z odstępem osiowym 0,3 mm jako punktem startowym.~Przygotuj osobny trzpień, sprawdź współosiowość.|Zawias wymaga wspólnej osi i szczelin między uchami.|Mam geometrię zawiasu w trzech częściach.|Jeśli ucha nakładają się, zmień ich długość lub położenie.|joint",
      "Bagnet|Szkic walca → wycięcia / szyk kołowy|Na tulei Ø30 zaplanuj dwa przeciwległe występy szerokości 4 mm i odpowiadające im rowki w kołnierzu odbiorczym: wejście osiowe, potem krótki odcinek obrotowy.~Wykonaj ćwiczeniowy model rowka jako szkic na płaskiej rozłożonej powierzchni lub prostą kombinację wycięć w sektorze; użyj wyciągnięcia/obrotu w zależności od geometrii.~Zostaw luz próbny i ograniczenie ruchu.|Bagnet łączy ruch osiowy i obrót; droga montażu jest ważniejsza niż sam wygląd.|Mam szkic drogi i model próbny.|Jeśli modelowanie pełnego rowka jest za trudne, zacznij od jednego sektora i sprawdź ruch cyfrowo.|slide",
      "Zatrzask i wybór|Porównanie z 9.2|Porównaj zawias, bagnet i zatrzask: sposób montażu, możliwość demontażu i wymagania materiałowe.~Wybierz połączenie do małej obudowy, uzasadnij wybór.~Przygotuj tylko próbkę wybranego połączenia, zanim wykonasz pełną obudowę.|Nie każda funkcja wymaga złożonego mechanizmu.|Mam uzasadniony wybór i plan testu.|Nie stosuj tych prób jako zabezpieczeń w urządzeniach krytycznych.|snap"
    ],
    "Zaplanuj zawias do lekkiej pokrywki.|Narysuj drogę ruchu bagnetu.|Wybierz połączenie i przygotuj małą próbkę.",
    [
      "Co musi być wspólne dla uch zawiasu?|Oś obrotu|Kolor|Grubość całej pokrywki|Współosiowość umożliwia przejście trzpienia.",
      "Jaki ruch wykorzystuje bagnet?|Wsunięcie i obrót|Wyłącznie pionowe wyciągnięcie CAD|Tylko przesunięcie kamery|Występ przechodzi przez wejście i blokuje się po obrocie."
    ]
  ],
  [
    "9.6",
    60,
    "Zbudujesz obudowę z oddzielną, demontowalną pokrywą do niekrytycznego zastosowania.",
    [
      "Korpus|Parametry → E → Skorupa|Utwórz parametry szer=90, gleb=60, wys=25, scianka=2,5, luzStr=0,3 mm.~Zbuduj pojemnik zgodnie z 7.1.~Sprawdź, czy wnętrze odpowiada 85 × 55 i 22,5 wysokości.|Wymiary funkcjonalne wynikają z dostępnej przestrzeni, nie wyglądu.|Mam korpus.|Jeśli obudowa ma mieścić przedmiot, zmierz go i dodaj wymagany luz zamiast przyjmować przykład.|shell",
      "Pokrywa|Nowa bryła → E|Utwórz pokrywę 90 × 60 × 2,5 na wysokości wys jako Nowa bryła.~Na jej spodzie dodaj wycentrowany kołnierz o zewnętrznych wymiarach szer-2*scianka-2*luzStr i gleb-2*scianka-2*luzStr, wysokość 4 mm w dół; możesz użyć pełnej wkładki na próbę lub ramki grubości 2 mm.~Połącz wyłącznie z pokrywą.|Kołnierz ustala położenie pokrywy i zapewnia nominalny luz.|Mam dwie bryły, przekrój bez kolizji.|Nie łącz pokrywy z korpusem; ukryj korpus podczas modelowania, jeśli potrzebujesz.|fit",
      "Montaż i druk|Pomiar → analiza → slicer|Dodaj nacięcie ułatwiające podważenie pokrywy, np. wycięcie 12 × 3 mm przy rancie z zachowaniem ściany.~Sprawdź drogę montażu, grubość i nominalne luzy.~Przygotuj oddzielne wydruki obu części, płaskimi powierzchniami do stołu; przetestuj mały fragment rantu.|Demontowalność i orientacja są częścią projektu.|Mam gotową konstrukcję i plan próby.|Nie używaj obudowy jako zabezpieczenia sieci elektrycznej bez odpowiedniego projektu i badań.|section"
    ],
    "Dopasuj obudowę do małego przedmiotu z domu.|Zmień parametry na inny rozmiar.|Zaplanuj próbkę kołnierza i sprawdź montaż.",
    [
      "Dlaczego korpus i pokrywa muszą być osobnymi bryłami?|Aby można je wydrukować i rozdzielić|Aby zmienić jednostki|Aby ukryć historię|Demontaż wymaga osobnych części.",
      "Co weryfikuje przekrój?|Nominalny luz i grubość ścian|Fizyczną wytrzymałość bez testu|Dokładność drukarki|Przekrój pokazuje geometrię CAD."
    ]
  ]
], [["Autodesk — tworzenie brył","https://help.autodesk.com/cloudhelp/PLK/Fusion-Assemble/files/GUID-4A0FC166-2FBE-47AE-8F87-52178B05441F.htm"],["Prusa — projektowanie FDM","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"]]);