registerFusionLessons([
  [
    "16.1",
    60,
    "Rozpoczniesz projekt modułowej stacji biurkowej. Stworzysz kartę wymagań i rzeczywiste pomiary, które poprowadzą cały projekt.",
    [
      "Określ funkcję|Stanowisko pracy / karta projektu|Wybierz miejsce na biurku, zmierz dostępną szerokość i głębokość, sprawdź odległość od monitora i krawędzi.~Zdecyduj, które moduły są potrzebne: stojak telefonu, prowadnica kabli, pojemnik oraz opcjonalna szuflada.~Zapisz ograniczenia, np. dostęp do gniazd i możliwość zdejmowania modułów.~Ustal, że stacja będzie wolnostojąca, dla lekkich przedmiotów.|Projekt rozwiązujemy od potrzeb użytkownika, nie od losowego modelu.|Mam listę funkcji i maksymalny obrys.|Jeśli nie masz miejsca na biurku, wybierz mniejszy system 2 × 2 zamiast powiększać projekt.|project",
      "Zmierz przedmioty|Suwmiarka / linijka / zdjęcia|Zmierz telefon z etui: szerokość, grubość, wysokość, położenie złącza i przycisków.~Zmierz średnice przewodów bez ściskania i przedmioty do pojemników.~Zapisz po trzy odczyty wymiarów krytycznych oraz maksymalne rozmiary.~Zrób zdjęcie biurka i szkic z bazami X,Y.|Rzeczywiste wymiary wyznaczają rozmiar i kształt modułów.|Mam tabelę pomiarową i szkic stanowiska.|Nie zaokrąglaj w dół wymiarów przestrzeni potrzebnej na telefon lub kabel.|caliper",
      "Zdefiniuj kryteria|Karta projektu → wymagania|Przyjmij modułową siatkę np. p=50 mm, 3 kolumny × 2 rzędy, jeśli mieści się w pomiarach; zmień p, jeżeli telefon i inne moduły wymagają innej szerokości.~Zapisz wymaganie: moduły zdejmowane, przewody wyjmowane bez siły, stojak z fizycznym podparciem kąta.~Zapisz ograniczenia przyszłej drukarki, jeśli znane; w przeciwnym razie przewiduj podział dużych części.|Wymagania powinny być mierzalne i możliwe do sprawdzenia.|Mam wymagania i wstępny standard modułu.|Nie przyjmuj przykładowych 50 mm, jeśli nie odpowiadają rzeczywistemu miejscu.|drawing"
    ],
    "Przygotuj własną kartę wymagań.|Zmierz co najmniej trzy przedmioty.|Zachowaj zdjęcia i tabelę, aby skonsultować je z instruktorem.",
    [
      "Co robimy przed pierwszym szkicem CAD?|Pomiary i wymagania|Ustawiamy losowe wymiary|Drukujemy gotowy model|Wymiary wynikają z funkcji.",
      "Co decyduje o wielkości modułu?|Dostępna przestrzeń i przedmioty|Tylko kolor|Wyłącznie nazwa drukarki|Standard musi pasować do zastosowania."
    ]
  ],
  [
    "16.2",
    60,
    "Wybierzesz architekturę modułowej stacji i przygotujesz wspólny standard połączeń.",
    [
      "Warianty|Papier → szkice z góry i z boku|Narysuj trzy koncepcje: siatka z gniazdami, prowadnice liniowe oraz płaska podstawa z kołkami.~Dla każdej zaznacz kierunek montażu i demontażu, powierzchnię stołu i dostęp do kabli.~Porównaj liczbę części, złożoność druku i możliwość rozszerzania.~Wybierz jeden wariant; jako domyślny stosujemy płytę z płytkimi kwadratowymi gniazdami.|Wczesny wybór architektury ogranicza przebudowę modeli.|Mam uzasadniony wariant.|Jeśli prowadnice blokują dostęp do sąsiednich modułów, wybierz pionowo zdejmowane gniazda.|project",
      "Zdefiniuj standard|Rysunek przekroju gniazda|Dla p=50 mm przyjmij gniazdo kwadratowe 46 × 46 mm i głębokość 2 mm, płyta 5 mm.~Moduł ma stopkę 46-2*luzStr, wysokość 2 mm; luzStr rozpocznij od 0,25 mm jako wartość próbną.~Główna bryła modułu powinna mieścić się w obrysie komórki lub zajmować więcej komórek w sposób jawny.~Narysuj przekrój, uwzględnij fazę wejściową 0,5 mm.|Wspólny standard umożliwia wymianę modułów.|Mam przekrój gniazda i stopki.|Nie traktuj wartości luzu jako potwierdzonej bez próbki wydruku.|fit",
      "Plan zespołu|Fusion → przeglądarka / plan komponentów|Rozpisz komponenty: Podstawa, Pojemnik, Prowadnica, Stojak–baza, Stojak–ramię, Podpora kąta, opcjonalna Szuflada.~Zaznacz, które mają wspólne parametry i które będą osobno drukowane.~Zapisz kolejność: najpierw standard i próbka, później moduły, na końcu mechanizm.|Struktura projektu wpływa na edytowalność i montaż.|Mam listę komponentów i schemat zależności.|Nie modeluj całej stacji jako jednej bryły, jeśli elementy mają być wymienne.|workspace"
    ],
    "Porównaj trzy koncepcje.|Wybierz standard połączenia i opisz przekrój.|Przygotuj listę komponentów.",
    [
      "Dlaczego ustalamy standard przed modułami?|Aby wszystkie części były wymienne|Aby ukryć historię|Aby zmienić kolor|Wspólne wymiary określają dopasowanie.",
      "Czy luz 0,25 mm jest ostateczny?|Nie, to wartość próbna|Tak, dla każdej drukarki|Tylko dla STL|Wynik wymaga kalibracji."
    ]
  ],
  [
    "16.3",
    75,
    "Zbudujesz parametryczną podstawę stacji wraz z powtarzalnym standardem gniazd.",
    [
      "Parametry|Projekt → Zmień → Zmień parametry|Utwórz p=50 mm, nx=3 bez jednostki, ny=2 bez jednostki, plyta=5 mm, marg=2 mm, gniazdo=p-2*marg, gniazdoH=2 mm, luzStr=0,25 mm, stopka=gniazdo-2*luzStr.~Jeżeli używasz innych wymiarów, podstaw własne liczby.~Sprawdź szerokość nx*p=150 i głębokość ny*p=100; gniazdo 46, stopka 45,5.|Jedno źródło parametrów steruje wszystkimi zgodnymi częściami.|Mam parametry i poprawne wartości.|Nie używaj liczby z jednostką jako ilości w szyku.|parametric",
      "Podstawa|Nowy komponent Podstawa → szkic XY → E|Aktywuj Podstawa; narysuj prostokąt od początku o wymiarach nx*p i ny*p, wyciągnij na plyta.~Na górnej ścianie narysuj prostokąt o środku X=p/2, Y=p/2, rozmiar gniazdo × gniazdo; ustal położenie od baz.~Wytnij na gniazdoH, tak by zostało plyta-gniazdoH=3 mm materiału.|Powtarzalne gniazdo powstaje z jednej kontrolowanej operacji.|Mam jedno gniazdo w pierwszej komórce.|Sprawdź kierunek wycięcia, nie tworzenie nowej bryły.|cut",
      "Szyk i próbka|Bryła → Utwórz → Szyk prostokątny|Wybierz typ elementy i operację wycięcia na osi czasu; kierunki X i Y wybierz zgodnie z bazą.~Ustaw rozstaw p, ilości nx i ny; sprawdź sześć gniazd i zatwierdź.~Wykonaj osobną jednokomórkową próbkę 50 × 50 oraz stopkę, by zweryfikować pasowanie przed pełnym wydrukiem.~Zmień nx na 4 w kopii, sprawdź czy podstawa i szyk przeliczają się; przywróć wybraną wartość.|Szyk i parametry umożliwiają rozbudowę systemu.|Mam podstawę i próbkę standardu.|Jeśli szyk nie przyjmuje parametru ilości, sprawdź typ bez jednostki i całkowitą wartość.|pattern"
    ],
    "Sprawdź wymiary sześciu gniazd.|Przetestuj zmianę liczby komórek.|Przygotuj parę próbnych elementów do druku.",
    [
      "Dla p=50, marg=2, ile wynosi gniazdo?|46 mm|48 mm|54 mm|Margines jest po dwóch stronach.",
      "Co powinno stać się po zmianie nx na 4?|Płyta i liczba gniazd powinny się przeliczyć|Zmieni się tylko kolor|Wszystkie otwory znikną|Parametry sterują obrysem i szykiem."
    ]
  ],
  [
    "16.4",
    75,
    "Zaprojektujesz wymienne pojemniki i prowadnicę kabli korzystające z tego samego standardu.",
    [
      "Pojemnik|Nowy komponent Pojemnik → szkic / E / Skorupa|Wybierz komórkę, np. X=1,Y=0, jej środek (1,5*p,0,5*p).~Na wysokości plyta utwórz bryłę o obrysie p-1 mm × p-1 mm, wysokości 35 mm; zastosuj Skorupę 2,5 mm od góry.~Na spodzie utwórz stopkę stopka × stopka, wyciągnij w dół na gniazdoH, operacja Połącz wyłącznie z pojemnikiem.~Sprawdź położenie stopki w gnieździe.|Stopka zapewnia wspólną geometrię montażową.|Mam oddzielny komponent pojemnika.|Jeśli stopka łączy się z podstawą, ukryj Podstawę i sprawdź aktywny komponent.|shell",
      "Prowadnica przewodów|Nowy komponent Prowadnica → E / Wytnij|W innej komórce wykonaj bazę p-1 mm × p-1 mm × 10 mm na wysokości plyta, dodaj standardową stopkę.~Na górze narysuj kanał o szerokości zmierzona średnica kabla + luz funkcjonalny, długości przez całą część; wytnij np. 4 mm w dół przy zachowaniu materiału.~Jeśli używasz dwóch kabli, dodaj osobne wycięcia z odstępem i zaokrąglij ostre krawędzie.~Sprawdź, czy kabel można wyjąć od góry bez zgniatania.|Moduł dopasowuje się do przedmiotu, a stopka do standardu systemu.|Mam prowadnicę kompatybilną z podstawą.|Nie stosuj zacisków, które uszkadzają izolację lub wymuszają ostre zgięcie.|cut",
      "Opcjonalna szuflada|Nowe komponenty Obudowa i Szuflada → szkice / E|Zajmij dwie sąsiednie komórki, zaprojektuj obudowę z otwartym frontem i płaskim dnem; pod spodem umieść dwie stopki zgodne z p.~Utwórz osobną szufladę o wymiarach wnętrza minus dwa luzy na szerokość i wysokość zgodnie z planem montażu.~Dodaj uchwyt i ogranicznik tylko po sprawdzeniu drogi wysuwania.~Przygotuj przekrój i próbkę prowadnicy.|Rozbudowa systemu wymaga zachowania siatki i drogi montażu.|Mam projekt szuflady lub udokumentowaną decyzję o pominięciu.|Jeśli projekt robi się zbyt złożony, zacznij od jednego modułu szuflady i sprawdź pasowanie.|slide"
    ],
    "Wykonaj pojemnik i prowadnicę dla własnych przedmiotów.|Sprawdź oba moduły w różnych komórkach.|Wybierz, czy potrzebujesz szuflady i przygotuj jej koncepcję.",
    [
      "Jak zachować kompatybilność modułów?|Używać tego samego parametru stopka i siatki p|Losowo skalować każdą część|Połączyć wszystko w jedną bryłę|Wspólny standard umożliwia wymianę.",
      "Co sprawdzić w prowadnicy kabla?|Średnicę, dostęp i brak uszkadzającego nacisku|Tylko kolor|Wyłącznie nazwę|Funkcja zależy od bezpiecznego prowadzenia."
    ]
  ],
  [
    "16.5",
    90,
    "Zbudujesz regulowany stojak na telefon, wykorzystując parametry, komponenty i mechanizm.",
    [
      "Zdefiniuj wymagania|Karta telefonu / Zmień parametry|Wprowadź szerTel i grubTel z własnych pomiarów, luzTel według funkcji, szerSt=szerTel+2*luzTel+6 mm (dwie ściany po 3 mm).~Ustal, ile komórek potrzebuje stojak; dla telefonu 75 mm rozważ moduł dwóch komórek 2*p-1 mm.~Określ zakres kąta ramienia i dostęp do złącza.~Narysuj przekrój telefonu z podpórką i fizycznym ogranicznikiem.|Telefon musi mieścić się w uchwycie razem z etui i mieć dostęp do kabla.|Mam wymiary stojaka i plan ruchu.|Jeśli szerSt przekracza rozmiar dwóch komórek, zwiększ liczbę komórek lub zmień układ.|drawing",
      "Model podstawy i ramienia|Nowe komponenty StojakBaza, Ramie, Podpora|Na odpowiednich komórkach utwórz bazę, dodaj stopki według standardu.~Zaprojektuj płaskie ramię ze zmierzonym podparciem, dolną półkę i rant, zostaw kanał kabla.~Zaprojektuj ucha z otworami na rzeczywisty trzpień, umieść je współosiowo, dodaj trzpień jako oddzielny komponent lub przewidź metalową śrubę z danych pomiarowych.~Dodaj fizyczną podpórkę lub blokadę, która utrzyma kąt bez samego przegubu.|Połączenie cyfrowe nie utrzymuje obciążenia fizycznie.|Mam oddzielne części oraz zamierzony mechanizm utrzymania kąta.|Jeśli telefon blokuje ruch, przesuń oś lub zmień kształt ramienia.|joint",
      "Sprawdź ruch|Złóż → Połączenie / granice / Interferencja|Utwórz połączenie obrotowe na wspólnej osi i ustaw zakres, np. 20–65° względem wybranej pozycji bazowej.~Dodaj model referencyjny telefonu; sprawdź skrajne i pośrednie położenia oraz kolizje z podstawą, modułami i przewodem.~Zaprojektuj próbkę zawiasu i plan stabilności z lekkim przedmiotem zastępczym przed testem telefonu.~Zapisz, które cechy wymagają fizycznej próby.|Ruch i stabilność są osobnymi wymaganiami projektu.|Mam cyfrowy mechanizm i plan walidacji.|Nie stawiaj cennego telefonu na nieprzetestowanej konstrukcji; bez drukarki status jest cyfrowy.|collision"
    ],
    "Wykonaj stojak zgodny z własnymi wymiarami telefonu.|Sprawdź trzy kąty i zaprojektuj fizyczne podparcie.|Przygotuj próbkę zawiasu i plan stabilności.",
    [
      "Co utrzymuje kąt stojaka fizycznie?|Podpora lub blokada|Samo połączenie obrotowe w Fusion|Kolor filamentu|Model ruchu nie zapewnia fizycznej siły blokującej.",
      "Co sprawdzamy przy skrajnych pozycjach?|Kolizje, dostęp do kabla i stabilność|Tylko nazwę pliku|Tylko kolor|Mechanizm ma działać w całym zakresie."
    ]
  ],
  [
    "16.6",
    65,
    "Zweryfikujesz połączenia i złożenie całej stacji, przygotujesz zestaw małych próbek.",
    [
      "Kontrola nominalna|Sprawdź → Pomiar / Analiza przekroju|Włącz podstawę i wszystkie moduły w pozycjach montażowych.~Zmierz gniazdo, stopkę i luz na stronę; sprawdź głębokość oraz kontakt z powierzchnią podstawy.~W przekroju sprawdź prowadnicę szuflady i gniazda zawiasu.~Zapisz wyniki w tabeli nominalnej.|Spójność CAD trzeba zweryfikować we wszystkich połączeniach.|Mam tabelę wymiarów i przekrojów.|Nie myl różnicy wymiarów całkowitych z luzem na jedną stronę.|section",
      "Próby|Szkice / E → zestaw próbek|Przygotuj jednokomórkową parę gniazdo–stopka, fragment prowadnicy i krótką próbkę zawiasu.~Wykonaj 2–3 wartości luzu dla każdego istotnego pasowania, zachowując oznaczenia.~Dobierz orientację i materiał zgodnie z planem końcowego wydruku.~Jeżeli nie masz drukarki, zapisz pliki i kryteria testów na później.|Próbki mają potwierdzić krytyczne wymiary przed dużymi wydrukami.|Mam zestaw do testów.|Nie łącz różnych materiałów i profili w jednym porównaniu bez opisania różnic.|fit",
      "Montaż cyfrowy|Komponenty / Interferencja|Sprawdź montaż pionowy każdego modułu, dostęp do szuflady i ruch stojaka.~Przesuń po kolei wymienne moduły do alternatywnych komórek w kopii projektu, sprawdź pasowanie.~Sprawdź interferencję w kilku położeniach mechanizmu i przestrzeń przewodów.~Zapisz problemy i popraw pierwszą przyczynę w historii.|System ma być wymienny, a nie tylko wyglądać dobrze w jednym ustawieniu.|Mam sprawdzone cyfrowe pozycje i listę zmian.|Brak interferencji nie potwierdza fizycznych tolerancji ani stabilności.|collision"
    ],
    "Sprawdź kompatybilność wszystkich stopek.|Przygotuj trzy typy próbek.|Zapisz cyfrowe wyniki i status fizycznej walidacji.",
    [
      "Dlaczego drukujemy próbki pasowania przed pełnym projektem?|Ograniczamy koszt zmian i sprawdzamy krytyczne połączenia|Zawsze poprawiamy kolor|Omijamy pomiary|Próbki są szybsze i łatwiejsze do porównania.",
      "Czy nominalne pasowanie gwarantuje wydruk?|Nie|Tak|Tylko na M4|Druk wymaga fizycznych testów."
    ]
  ],
  [
    "16.7",
    65,
    "Przygotujesz pełny zestaw części do druku i kontrolę ich wykonalności.",
    [
      "Kontrola konstrukcji|Przeglądarka / Pomiar / przekrój|Sprawdź każdą część: pełna zamknięta bryła, grubość dna, lokalne ściany, brak przypadkowych osobnych fragmentów.~Sprawdź oś czasu i nazwij części: podstawa, pojemnik, prowadnica, elementy stojaka itd.~Wyklucz modele referencyjne i analizy z eksportu.~W razie przekroczenia stołu drukarki zaplanuj podział i osobne połączenie.|Porządek projektu ułatwia przygotowanie wielu wydruków.|Mam listę wszystkich części i kontrolę geometrii.|Nie eksportuj całego złożenia razem, jeśli ma być demontowalne.|combine",
      "Orientacja i materiały|Slicer → osobne pliki / profil|Wyeksportuj każdą część jako 3MF lub STL w mm.~Ułóż podstawę i pojemniki płaskimi powierzchniami do stołu; porównaj orientacje ramienia i zawiasu pod kątem warstw i podpór.~Wybierz profil drukarki, dyszę i materiał zgodnie z zaleceniami producenta; bez drukarki wykonaj naukę na profilu przykładowym.~Przejrzyj warstwy, oszacuj zużycie i czas.|Każda część może potrzebować innej orientacji, lecz warunki pasowania muszą być kontrolowane.|Mam sprawdzony podgląd każdej części.|Nie używaj przykładowego G-code na niezgodnym urządzeniu.|fdm",
      "Zaplanuj druk etapami|Karta produkcji|Zacznij od małych próbek z 16.6, następnie wydrukuj jeden moduł i jedną komórkę podstawy.~Po zatwierdzeniu pasowania przygotuj pozostałe elementy; mechanizm stojaka testuj bez telefonu.~Zapisz plan kolejności, materiał, orientację i wersje CAD.~Nie drukuj od razu wszystkich elementów, jeśli pasowania nie zostały potwierdzone.|Etapowanie ogranicza odpady i umożliwia poprawę projektu.|Mam plan druku i kontroli każdej części.|Jeśli wydruki nie są dostępne, zapisz to jako plan, a nie wykonany etap.|project"
    ],
    "Przygotuj osobne pliki wszystkich części.|Sprawdź warstwy i podpory każdej części.|Zapisz kolejność prób i druku.",
    [
      "Dlaczego eksportujemy komponenty osobno?|Aby móc je wydrukować i zmontować oddzielnie|Aby ukryć szkice|Aby zwiększyć skalę|Części wymienne nie mogą być złączone w jednej siatce.",
      "Co ma pierwszeństwo przed drukiem wszystkich modułów?|Test małych próbek|Wybór koloru|Zmiana nazwy kursu|Najpierw potwierdź pasowania."
    ]
  ],
  [
    "16.8",
    90,
    "Zamkniesz projekt przez kontrolę, iteracje i dokumentację. To punkt, w którym porównamy efekt z pierwotnym celem.",
    [
      "Prototyp|Próbki i karta wyników|Jeśli masz drukarkę, wykonaj próbki, zmierz je i zapisz rzeczywiste pasowanie, potem wydrukuj jeden moduł oraz fragment podstawy.~Sprawdź montaż i demontaż bez nadmiernej siły; stojak testuj z lekkim zastępnikiem telefonu.~Jeśli nie masz drukarki, wykonaj pełną kontrolę cyfrową i zaznacz, że próby fizyczne pozostają otwarte.|Prototyp ujawnia różnice między modelem a wykonaniem.|Mam wyniki rzeczywiste lub wyraźnie oznaczony plan.|Nie deklaruj zwalidowanej części bez odpowiednich prób.|fit",
      "Iteracja|Fusion → Zmień parametry / historia|Wybierz jeden problem z testu, np. stopka zbyt ciasna.~Zmierz różnicę, zmień właściwy parametr (np. luzStr), przelicz wszystkie zależne moduły i sprawdź oś czasu.~Ponownie przygotuj próbkę i porównaj wynik. Przy kontroli wyłącznie cyfrowej wykonaj warianty parametrów i plan późniejszego testu.~Zapisz wersję i przyczynę każdej zmiany.|Parametryzacja pozwala poprawić cały system konsekwentnie.|Mam dziennik zmian oraz zaktualizowany model.|Nie skaluj całego modelu w slicerze, aby naprawić jedno pasowanie, jeśli inne wymiary mają pozostać stałe.|timeline",
      "Podsumuj i przedstaw|Dokumentacja → karta projektu|Przygotuj zdjęcia lub zrzuty całości, rysunek podstawy, wykaz komponentów i parametrów, pliki druku oraz tabelę prób.~Porównaj wymagania z 16.1 z wynikiem: miejsce na biurku, dostęp, wymienność, ruch i łatwość montażu.~Zaznacz wymagania spełnione, niespełnione i niesprawdzone fizycznie.~W ramach wspólnej konsultacji przekaż zrzuty i kartę; samodzielnie wybierz następną część do domu do zaprojektowania.|Końcowy rezultat to umiejętność zaplanowania, wykonania i poprawiania projektu, a nie tylko gotowy plik.|Mam dokumentację, model i uczciwy status walidacji.|Nie oznaczaj projektu jako gotowego produktu, jeśli wymagania fizyczne nie zostały sprawdzone.|project"
    ],
    "Przygotuj końcową kartę projektu i pliki.|Przejrzyj wymagania i własne decyzje konstrukcyjne.|Zapisz trzy umiejętności opanowane i trzy zagadnienia do dalszej praktyki.",
    [
      "Co jest dowodem poprawnego fizycznego pasowania?|Pomiar i próba wykonanych części|Tylko brak błędów CAD|Wizualizacja w przeglądarce|Wynik musi być obserwowalny.",
      "Co powinien zawierać projekt końcowy?|Model, dokumentację, wyniki i status otwartych testów|Tylko obrazek|Jedynie plik STL bez wymiarów|Dokumentacja umożliwia dalsze poprawki."
    ]
  ]
], [["Prusa — projektowanie FDM","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"]]);