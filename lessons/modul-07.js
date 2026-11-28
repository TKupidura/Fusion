registerFusionLessons([
  [
    "7.1",
    40,
    "Zbudujesz model sterowany nazwanymi parametrami zamiast liczb rozproszonych po operacjach.",
    [
      "Parametry|Projekt → Zmień → Zmień parametry (S)|Dodaj parametry użytkownika: szer=80 mm, gleb=50 mm, wys=30 mm, scianka=2 mm.~Każdy parametr musi mieć jednostkę długości; wpisuj krótkie nazwy bez spacji.~Zatwierdź i otwórz ponownie okno, by sprawdzić wartości.|Nazwane parametry pozwalają zmieniać model w jednym miejscu.|Mam cztery parametry.|Jeżeli nazwa jest zajęta, wybierz inną; nie twórz cyklicznych zależności.|parametric",
      "Model sterowany|Szkic XY → D → E → Skorupa|Narysuj prostokąt od początku, wpisz szer i gleb jako wymiary.~Zakończ szkic, E na wys, operacja Nowa bryła.~Wybierz górną ścianę w Skorupa, podaj scianka.~Sprawdź wnętrze.|Wyrażenia w polach operacji zastępują stałe wartości.|Pojemnik ma 80 × 50 × 30, ściana 2.|Jeśli parametr nie jest rozpoznawany, sprawdź pisownię i jednostkę.|shell",
      "Przelicz|Zmień parametry|Zmień szer na 100, wys na 40 i scianka na 3 mm.~Zatwierdź, sprawdź wnętrze 94 × 44 i dno 3.~Przywróć wartości wyjściowe lub zachowaj wariant.|Weryfikacja zmian ujawnia błędne zależności.|Model poprawnie reaguje na trzy zmiany.|Gdy skorupa się nie przelicza, sprawdź, czy grubość nie przekracza możliwości kształtu.|section"
    ],
    "Dodaj parametr gleb=70 i porównaj wnętrze.|Zmień grubość na 1,5 mm.|Sprawdź trzy zestawy wymiarów.",
    [
      "Gdzie dodajemy parametr użytkownika?|W Zmień parametry|W kostce widoku|W slicerze|Parametry Fusion są edytowalne.",
      "Co wpisujesz w polu grubości?|Nazwę scianka|Znak zapytania|Losowy numer|Fusion obliczy wartość parametru."
    ]
  ],
  [
    "7.2",
    40,
    "Nauczysz się wyrażeń matematycznych i zależności między wymiarami.",
    [
      "Zdefiniuj formułę|Zmień parametry|Utwórz szer=80 mm, odstep=10 mm, rozstaw=szer-2*odstep, d=6 mm.~Sprawdź obliczoną wartość rozstaw=60 mm.~Zmień szer na 100 i sprawdź rozstaw=80.|Wyrażenie utrzymuje odległość otworów od krawędzi.|Rozstaw zmienia się automatycznie.|Nie definiuj szer przez rozstaw, jeśli rozstaw już zależy od szer.|dimension",
      "Zastosuj w szkicu|Szkic XY → D|Narysuj płytkę szer × 40 mm od początku.~Utwórz dwa okręgi Ød, na wysokości 20 mm.~Ustal pozycje X pierwszego odstep, drugiego szer-odstep; drugi Y ustaw tylko, jeśli nie jest już związany.~Wyciągnij profil na 5 mm.|Formuły zachowują funkcjonalne odległości.|Dwa otwory mają równe odstępy od krawędzi.|Nie dodawaj jednocześnie wymiaru sterującego rozstawem, jeśli położenia już go definiują.|plate",
      "Zależności dopasowania|Zmień parametry|Dodaj dTrzp=10 mm i luz=0,3 mm (średnicowy).~Utwórz dOtw=dTrzp+luz; oczekuj 10,3 mm.~W osobnym szkicu narysuj otwór o tej średnicy i zmień luz na 0,5.~Sprawdź wynik 10,5.|Jednoznaczne nazwy odróżniają luz średnicowy od promieniowego.|Formuła poprawnie działa.|Uważaj na jednostki: dodawaj długości do długości, a liczbę wystąpień ustaw bez jednostki.|fit"
    ],
    "Przygotuj płytkę 120 mm z odstępem 12 mm i sprawdź rozstaw 96.|Zmień szer na 90.|Dodaj parametr rozmiaru otworu i luzu.",
    [
      "Dla szer=80, odstep=10, jaki rozstaw?|60 mm|70 mm|100 mm|Rozstaw = szer-2*odstep.",
      "Co to jest zależność cykliczna?|Parametr pośrednio zależy od siebie|Parametr kąta 360°|Szyk kołowy|Nie można rozwiązać takiej formuły."
    ]
  ],
  [
    "7.3",
    40,
    "Nauczysz się wybierać stabilne odniesienia do płaszczyzn i geometrii.",
    [
      "Płaszczyzna zamiast zmiennej ściany|Konstrukcja → Płaszczyzna odsunięta|Zbuduj bryłę 60 × 40 × 10 sterowaną parametrem wys.~Utwórz płaszczyznę odsuniętą od XY o wys; nie wybieraj zaokrąglonej powierzchni.~Na płaszczyźnie narysuj okrąg Ø12 o środku X=30,Y=20.|Płaszczyzna kontrolowana parametrem istnieje mimo zmian krawędzi modelu.|Okrąg leży na wysokości wys.|Jeśli płaszczyzna jest poniżej modelu, sprawdź znak odsunięcia.|projection",
      "Powiąż operację|Zakończ szkic → E|Wyciągnij okrąg na 5 mm, operacja Połącz, jeśli styka się z bryłą.~Zmień wys z 10 na 15 mm.~Sprawdź, że płaszczyzna i walec przesunęły się wraz z górą.~Nie dodawaj odniesienia do przypadkowego narożnika.|Stabilne odniesienie ogranicza ryzyko zerwania po zmianie modelu.|Walec pozostaje na górze.|Jeśli Połącz nie działa, sprawdź rzeczywisty kontakt brył.|extrude",
      "Porównaj z rzutem krawędzi|Szkic → Rzutowanie (P)|W kopii ćwiczeniowej zrób szkic z rzutem krawędzi bryły.~Dodaj zaokrąglenie przed tym szkicem (tylko w kontrolowanej kolejności).~Sprawdź, czy rzut zachował odniesienie; jeśli nie, edytuj go lub użyj bazy i wymiaru.~Nie wymuszaj celowo awarii w ważnym projekcie.|Krawędzie mogą znikać lub zmieniać tożsamość po zmianie wcześniejszej geometrii.|Rozumiem ryzyko przypadkowych odniesień.|Przy błędzie wróć do pierwszej błędnej operacji.|timeline"
    ],
    "Zaprojektuj płaszczyznę na wys/2.|Zmień wys i sprawdź jej położenie.|Opisz dwie sytuacje, kiedy warto rzutować krawędź.",
    [
      "Co jest często stabilniejszą bazą niż zmienna krawędź?|Płaszczyzna początku sterowana parametrem|Losowy wierzchołek|Zdjęcie monitora|Stałe odniesienia nie znikają po fazowaniu.",
      "Co robi powiązany rzut?|Zachowuje zależność od źródła|Blokuje cały projekt|Zapisuje STL|Może aktualizować się razem ze źródłem."
    ]
  ],
  [
    "7.4",
    40,
    "Sprawdzisz odporność modelu na zmiany wymiarów i nauczysz się przewidywać zakres poprawnych wartości.",
    [
      "Ustal zakres|Karta parametrów|Otwórz pojemnik z 7.1.~Zapisz zakres: szer 60–120, gleb 40–90, wys 20–60, scianka 1,5–4 mm.~Zaznacz warunek, że wymiary wnętrza i dna muszą pozostać dodatnie.|Model ma granice sensownej geometrii.|Mam listę zakresów i warunków.|Nie przyjmuj dowolnych wartości, np. 20 mm ściany w małym pojemniku.|parametric",
      "Test minimalny i maksymalny|Zmień parametry|Przetestuj wartości minimalne; sprawdź bryłę i oś czasu.~Następnie ustaw maksymalne wartości; sprawdź wnętrze i ścianki.~Przetestuj kombinację małego obrysu i dużej grubości.|Skrajne kombinacje często ujawniają błędy zależności.|Trzy warianty przeliczają się albo mam listę błędów.|Jeśli błąd pojawia się przy małym obrysie, sprawdź promienie i grubość.|section",
      "Napraw i udokumentuj|Oś czasu / notatki|W razie błędu przywróć ostatnią poprawną wartość.~Zidentyfikuj pierwszą operację i jej ograniczenie.~Dostosuj zależność, np. promień do dostępnego miejsca, lub zawęź zakres modelu.~Zapisz poprawne kombinacje.|Przewidywalny model jest wartościowszy niż model działający tylko dla jednego rozmiaru.|Mam zweryfikowany zakres.|Nie maskuj błędów przez usuwanie przypadkowych operacji.|timeline"
    ],
    "Wykonaj tabelę trzech zestawów parametrów.|Sprawdź wszystkie warianty w Fusion.|Zapisz ograniczenia geometryczne.",
    [
      "Dlaczego testujemy skrajne wartości?|Mogą ujawnić problemy zależności|Zmieniają licencję|Automatycznie drukują model|Odporność trzeba sprawdzić.",
      "Co zrobić, jeśli zakres powoduje błąd?|Rozpoznać ograniczenie i poprawić model lub zakres|Usunąć całą historię|Ignorować czerwone ikony|Błąd oznacza, że geometria nie została obliczona prawidłowo."
    ]
  ],
  [
    "7.5",
    55,
    "Wykonasz regulowany pojemnik i niezależną pokrywę z parametrami pasowania.",
    [
      "Zdefiniuj system|Zmień parametry|Utwórz szer=80, gleb=60, wys=30, scianka=2, luzStr=0,25 mm, pokGr=2, wsuw=4 mm (wszystkie w mm).~Ustal, że wkładka pokrywki ma wymiary szer-2*scianka-2*luzStr i gleb-2*scianka-2*luzStr.~Zapisz wzory jako parametry wkS i wkG.|Luz na stronę jest odejmowany dwukrotnie w wymiarach wkładki.|wkS=75,5 i wkG=55,5 mm.|Jeżeli wynik jest ujemny, zakres parametrów jest błędny.|fit",
      "Model pojemnika i pokrywy|Szkic XY → E → Skorupa; osobny szkic|Utwórz pojemnik jak w 7.1.~Na płaszczyźnie na wysokości wys utwórz prostokąt szer × gleb, wyciągnij na pokGr jako Nowa bryła.~Na spodzie pokrywki narysuj wycentrowany prostokąt wkS × wkG (środek szer/2,gleb/2) i wyciągnij w dół na wsuw, operacja Połącz wyłącznie z pokrywą. Jeśli program chce połączyć pojemnik, ukryj go na czas operacji i sprawdź wybór brył.|Pokrywa i pojemnik mają być oddzielnymi elementami.|Mam dwie bryły z nominalną szczeliną.|Jeżeli pokrywa przenika ściany, sprawdź formuły i pozycję środka.|shell",
      "Sprawdź warianty|Analiza przekroju / Zmień parametry|Sprawdź przekrój: luzStr po obu stronach wkładki, wsuw 4 mm.~Zmień szer na 100 i gleb na 70; sprawdź obie części.~Wydziel małą próbkę pasowania, jeśli masz drukarkę, zamiast drukować cały pojemnik.~Wyeksportuj części oddzielnie i obejrzyj w slicerze.|Zmiana obrysu powinna automatycznie dopasować pokrywę.|Dwa warianty pasują nominalnie.|Nie potwierdzaj fizycznego pasowania bez wydruku i pomiaru.|section"
    ],
    "Zaprojektuj wariant na wymiar własnej szuflady.|Sprawdź zmianę luzStr z 0,25 na 0,4.|Przygotuj dwie oddzielne części do druku.",
    [
      "Dlaczego od wewnętrznego wymiaru odejmujesz 2*luzStr?|Luz jest po obu stronach|Aby zmienić wysokość|Bo drukarka podwaja wymiar|Wkładka musi mieć miejsce po obu stronach.",
      "Ile brył potrzebujesz?|Dwie: pojemnik i pokrywa|Jedną nierozłączną|Zero|Części muszą być drukowane i montowane oddzielnie."
    ]
  ]
]);