registerFusionLessons([
  [
    "8.1",
    40,
    "Zbudujesz element obrotowy na podstawie przekroju bocznego.",
    [
      "Przekrój|Szkic XZ → Linia / D|Narysuj zamknięty prostokąt o współrzędnych X=8–12, Z=0–25 mm; położenie względem osi Z określ wymiarami.~Pokaż oś Z z początku układu.~Zakończ szkic.|Profil po jednej stronie osi tworzy pierścień po obrocie.|Mam przekrój ścianki grubości 4 mm.|Nie prowadź profilu przez oś, jeśli chcesz pustą rurę.|revolve",
      "Obrót|Bryła → Utwórz → Obrót|Kliknij profil, następnie selektor osi i oś Z (lub linię konstrukcyjną).~Ustaw pełny obrót 360°, Nowa bryła.~Zatwierdź i obejrzyj model.|Obrót wytwarza kształt osiowo symetryczny z przekroju.|Rura ma Ø24 na zewnątrz, Ø16 wewnątrz i 25 mm wysokości.|Jeśli profil przecina oś lub jest otwarty, popraw szkic.|revolve",
      "Zmiana kształtu|Edytuj szkic → D|Dodaj stopień do przekroju: na górnych 8 mm zwiększ zewnętrzny promień do 15 mm, zachowaj wewnętrzny 8 mm.~Zakończ szkic i sprawdź przeliczenie.~Zmierz oba zewnętrzne stopnie.|Jedna operacja obrotu może zastąpić kilka walców i wycięć.|Mam rurę stopniowaną.|Nie myl promienia na szkicu z docelową średnicą.|section"
    ],
    "Wykonaj tuleję Ø30/Ø20 o wysokości 40.|Dodaj kołnierz Ø36 na dole.|Sprawdź grubość i wymiary.",
    [
      "Jaka średnica powstaje z promienia 12 mm?|24 mm|12 mm|6 mm|Średnica to dwa promienie.",
      "Czego wymaga Obrót?|Profilu i osi|Dwóch zdjęć|Tylko płaszczyzny|Oś określa symetrię obrotową."
    ]
  ],
  [
    "8.2",
    45,
    "Zbudujesz bryłę przez prowadzenie profilu po ścieżce.",
    [
      "Ścieżka|Szkic XY → Linia / Łuk|Narysuj odcinek od początku wzdłuż X na 30 mm, potem styczny łuk 90° o promieniu 20 mm, kończący się w kierunku Y.~Zakończ szkic.~Pokaż początek układu.|Gładka ścieżka zmniejsza ryzyko nieudanego przejścia.|Ścieżka jest ciągła, bez ostrych załamań.|Jeśli łuk nie jest styczny, dodaj wiązanie styczności.|sweep",
      "Profil|Szkic YZ → Okrąg|Na YZ, prostopadłej do pierwszego odcinka, narysuj okrąg Ø8 ze środkiem w początku.~Zakończ szkic.~Sprawdź, że środek okręgu dotyka początku ścieżki.|Profil musi być prawidłowo położony względem toru.|Mam okrąg i oddzielny tor.|Nie rysuj profilu w tej samej płaszczyźnie co tor.|axes",
      "Przeciągnięcie|Bryła → Utwórz → Przeciągnięcie|Wybierz zamknięty profil, następnie tor i wskaż odcinek z łukiem.~Wybierz Nowa bryła; sprawdź podgląd pełnej ścieżki i zatwierdź.~W osobnej próbie zastąp okrąg dwoma współśrodkowymi Ø8 i Ø5, wybierz pierścień.|Przeciągnięcie utrzymuje przekrój wzdłuż toru; pierścień tworzy rurę.|Mam zakrzywiony pręt i wariant rury.|Jeśli operacja nie działa, sprawdź ciągłość toru, promień zakrętu i położenie profilu.|sweep"
    ],
    "Zaprojektuj zakrzywiony uchwyt Ø10 z promieniem toru 25.|Zmień tor i sprawdź wynik.|Zapisz, dlaczego ciasny zakręt może się nie udać.",
    [
      "Czego potrzebuje przeciągnięcie?|Profilu i ścieżki|Tylko zdjęcia|Osi obrotu i 360°|Profil jest prowadzony po torze.",
      "Jak uniknąć przecięcia bryły na łuku?|Zwiększyć promień toru względem profilu|Zwiększyć profil bez ograniczeń|Wyłączyć siatkę|Zbyt ciasne zakręty mogą powodować samoprzecięcie."
    ]
  ],
  [
    "8.3",
    45,
    "Utworzysz płynne przejście między różnymi przekrojami.",
    [
      "Dwa przekroje|Szkic XY / Konstrukcja → Płaszczyzna odsunięta|Narysuj okrąg Ø40 na XY ze środkiem w początku, zakończ.~Utwórz płaszczyznę odsuniętą o 35 mm w +Z.~Na niej narysuj okrąg Ø25 ze środkiem na osi Z, zakończ szkic.|Przekroje wyznaczają początek i koniec przejścia.|Mam dwa okręgi na różnych wysokościach.|Sprawdź położenie w widoku bocznym; nie wybieraj obu w tym samym szkicu.|loft",
      "Wyciągnięcie złożone|Bryła → Utwórz → Wyciągnięcie złożone|Kliknij pierwszy profil i drugi profil w kolejności od dołu do góry.~Wybierz Nowa bryła i zatwierdź po sprawdzeniu płynnego podglądu.~W osobnym wariancie zamień górny profil na prostokąt o środku w osi, 24 × 16 mm.|Operacja interpoluje kształt między profilami.|Mam przejście okrąg–okrąg oraz próbę okrąg–prostokąt.|Jeśli przejście jest skręcone, sprawdź punkty połączenia i orientację profili.|loft",
      "Wydrąż|Bryła → Zmień → Skorupa|Kliknij obie końcowe ściany w operacji Skorupa i ustaw grubość 2 mm, jeśli podgląd jest poprawny.~Sprawdź przekrój i drożność.~Jeśli skorupa nie działa, użyj oddzielnego wyciągnięcia złożonego mniejszych profili jako wycięcia, sprawdzając ściankę.|Wewnętrzny kanał musi mieć ciągły przebieg.|Mam przejście otwarte z obu stron.|Przy ostrych zmianach kształtu zmniejsz grubość lub złagodź kontur.|section"
    ],
    "Zbuduj przejście Ø50 do Ø32 na wysokości 45.|Sprawdź przekrój.|Zaproponuj wariant z trzecim profilem.",
    [
      "Ile profili potrzeba co najmniej do wyciągnięcia złożonego?|Dwa|Jeden punkt|Zero|Operacja przechodzi między przekrojami.",
      "Dlaczego sprawdzamy przekrój po Skorupie?|Aby zweryfikować drożność i ściankę|Aby zmienić kolor|Aby usunąć historię|Kanał ma być rzeczywiście otwarty."
    ]
  ],
  [
    "8.4",
    40,
    "Wykorzystasz płaszczyzny odsunięte, środkowe i rzutowanie do dokładnej konstrukcji.",
    [
      "Płaszczyzna odsunięta|Konstrukcja → Płaszczyzna odsunięta|Utwórz płytkę 80 × 50 × 12.~Wybierz XY z Początek, podaj odsunięcie 20 mm w +Z.~Narysuj na nowej płaszczyźnie okrąg Ø10 z położeniem X=40,Y=25.~Zakończ.|Płaszczyzna może istnieć poza powierzchnią bryły.|Szkic znajduje się 8 mm ponad górą płytki.|Jeśli jest pod płytką, zmień znak odsunięcia.|projection",
      "Płaszczyzna środkowa|Konstrukcja → Płaszczyzna środkowa|Wybierz dwie przeciwległe równoległe ściany bryły o X=0 i X=80.~Zatwierdź; powinna powstać płaszczyzna w X=40.~Zmień szerokość bryły na 100 i sprawdź, czy przesunęła się do X=50.|Płaszczyzna środkowa utrzymuje symetrię.|Mam płaszczyznę pośrodku.|Jeśli ściany nie są równoległe, użyj innego odniesienia.|axes",
      "Rzut geometrii|Szkic na płaszczyźnie → Rzutowanie (P)|Utwórz szkic na odsuniętej płaszczyźnie.~Wywołaj P, wskaż dwie krawędzie podstawy, pozostaw powiązanie.~Zakończ szkic i zmień wymiar podstawy; sprawdź rzut.~Użyj rzutów jako odniesień, nie jako przypadkowych granic nowej bryły.|Rzutowanie pozwala użyć istniejącej geometrii na innej płaszczyźnie.|Rzut aktualizuje się po zmianie źródła.|Jeśli źródło zniknęło, napraw odniesienie zamiast rysować linię na oko.|projection"
    ],
    "Zbuduj trzy równoległe płaszczyzny co 10 mm.|Umieść profil na każdej.|Przetestuj zmianę wysokości.",
    [
      "Co wyznacza płaszczyzna środkowa?|Połowę odległości między dwiema równoległymi ścianami|Środek monitora|Promień okręgu|Płaszczyzna utrzymuje symetrię.",
      "Czy rzut powiązany może się aktualizować?|Tak|Nie|Tylko po eksporcie|Jest zależny od źródła."
    ]
  ],
  [
    "8.5",
    45,
    "Dodasz wzmocnienia i pochylenia do prostych części użytkowych.",
    [
      "Żebro|Szkic boczny XZ → E|Utwórz podstawę 60 × 40 × 5 i pionową ściankę 5 × 40 × 30 od jednej krawędzi.~Na płaszczyźnie środkowej Y=20 narysuj zamknięty trójkąt 20 × 20 przy wewnętrznym narożu (nogi zachodzą na bazę i ścianę).~Wyciągnij symetrycznie 4 mm łącznie, Połącz; sprawdź podgląd.|Żebro zwiększa przekrój konstrukcji w istotnym miejscu.|Trójkąt łączy podstawę i ściankę.|Jeśli żebro jest osobne, sprawdź kontakt profilu z bryłą.|strength",
      "Pochylenie|Bryła → Zmień → Pochylenie (S)|Na osobnym walcu Ø30 × 20 wybierz Pochylenie.~Jako płaszczyznę neutralną wybierz dolną ścianę, jako ścianę do pochylenia bok walca; ustaw niewielki kąt 2° i sprawdź kierunek.~Jeśli ta geometria nie jest obsługiwana, użyj prostopadłościanu i jego płaskich boków.|Pochylenie zmienia przekrój stopniowo; przydaje się przy wsuwaniu i dopasowaniu.|Widzę przewidywalną zmianę górnego rozmiaru.|Nie używaj pochylenia bez sprawdzenia minimalnej grubości.|draft",
      "Łagodne przejście|Zmień → Zaokrąglenie / Pomiar|Wróć do wspornika, wybierz wewnętrzną krawędź przy żebrze lub narożu i wypróbuj R2.~Sprawdź przekrój i minimalny materiał.~Porównaj w slicerze model z żebrem i bez.|Łagodne przejścia mogą ograniczać koncentrację naprężeń; wynik wymaga testu.|Mam wariant ze wzmocnieniem.|Nie traktuj samego żebra jako gwarancji nośności; unikaj zastosowań krytycznych.|strength"
    ],
    "Zaprojektuj niewielki wspornik do lekkiego niekrytycznego przedmiotu.|Dodaj dwa żebra.|Porównaj zużycie filamentu i orientację.",
    [
      "Po co stosujemy żebro?|Do lokalnego wzmocnienia konstrukcji|Do zmiany licencji|Do pomiaru średnicy|Zwiększa materiał w miejscu przenoszenia sił.",
      "Czy zaokrąglenie gwarantuje wytrzymałość?|Nie|Tak|Tylko dla PLA|Potrzebne są właściwe warunki i testy."
    ]
  ],
  [
    "8.6",
    55,
    "Zaprojektujesz prostą redukcję do dwóch zmierzonych średnic, bez obciążeń ciśnieniowych.",
    [
      "Pomiary|Suwmiarka / karta pomiarowa|Zmierz średnice dwóch króćców i długości osadzenia; przykładowo 32 i 25 mm, po 15 mm.~Określ, czy adapter wchodzi do środka czy na zewnątrz; zaplanuj nominalny luz z 6.4.~Zapisz oba wymiary projektowe, np. wewnętrzne Ø32,4 i Ø25,4, jeśli adapter zakłada się na króćce.|Kierunek pasowania decyduje, czy zwiększamy otwór, czy zmniejszamy trzpień.|Mam osobno odczyt i wymiar CAD.|Nie używaj modelu do instalacji ciśnieniowej, gorącej ani gazowej.|caliper",
      "Model przekroju|Szkic XZ → Linia → D → Obrót|Przy przykładowych średnicach narysuj przekrój ścianki 2,5 mm: od Z=0 do 15 promień wewnętrzny 16,2, od Z=15 do 35 przejście liniowe do 12,7, od Z=35 do 50 promień 12,7.~Zewnętrzne promienie zwiększ o 2,5 mm (grubość radialna, na skosie rzeczywista normalna nieco mniejsza).~Połącz końce i obróć profil 360° wokół Z.|Przekrój pozwala kontrolować kanał i odcinki osadzenia.|Mam drożną redukcję długości 50 mm.|Jeżeli profil jest otwarty, zamknij końce; nie wybieraj osi przypadkowej.|revolve",
      "Walidacja|Analiza przekroju → slicer|Sprawdź oba otwory, długości osadzenia i minimalną ściankę.~Dodaj fazę 0,5 mm na wejściach, jeśli nie osłabia ścianki.~Przygotuj krótkie próbki pierścieni o obu średnicach do testu przed drukiem całej części.|Próbka ogranicza koszt błędu dopasowania.|Model i próbki są przygotowane.|Bez fizycznego testu oznacz dopasowanie jako nominalne.|fit"
    ],
    "Zaprojektuj redukcję według własnych pomiarów albo użyj Ø40/Ø32.|Sprawdź obie średnice w Fusion.|Zaplanuj dwa wydruki próbne.",
    [
      "Dlaczego mierzymy długość osadzenia?|Aby adapter miał odpowiedni kontakt i nie kolidował|Aby wybrać kolor|Aby ustawić kamerę|Średnica nie wystarcza do określenia montażu.",
      "Co testować przed wydrukiem całej redukcji?|Krótkie pierścienie pasowania|Tylko render|Napis na modelu|Próbki potwierdzają średnice."
    ]
  ]
], [["Autodesk — tworzenie brył","https://help.autodesk.com/cloudhelp/PLK/Fusion-Assemble/files/GUID-4A0FC166-2FBE-47AE-8F87-52178B05441F.htm"],["Prusa — projektowanie FDM","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"]]);