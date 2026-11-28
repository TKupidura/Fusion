registerFusionLessons([
  [
    "3.1",
    30,
    "Poznasz suwmiarkę cyfrową i nauczysz się uzyskiwać powtarzalne odczyty.",
    [
      "Przygotuj suwmiarkę|Narzędzie fizyczne → mm / ZERO|Przetrzyj szczęki i mierzoną powierzchnię.~Zamknij duże szczęki delikatnie; przełącz na mm i naciśnij ZERO, jeśli wskazanie nie wynosi 0.~Otwórz i zamknij ponownie; upewnij się, że wraca do zera.|Zerowanie nie gwarantuje kalibracji, ale eliminuje przesunięcie wskazania.|Suwmiarka wraca do zera.|Jeśli zero pływa, sprawdź brud, baterię i luz prowadnicy; nie wymuszaj wyniku.|caliper",
      "Zmierzyć bez deformacji|Szczęki zewnętrzne|Wybierz sztywną kostkę lub płytkę.~Przyłóż płaskie powierzchnie szczęk prostopadle do mierzonego wymiaru, nie samymi końcówkami.~Dociśnij lekko, odczytaj, odsuń i powtórz trzy razy.|Nacisk i przekoszenie mogą zmieniać wynik, szczególnie w miękkim plastiku.|Mam trzy odczyty w mm.|Jeżeli odczyty się różnią, zmień pozycję i sprawdź powtarzalność, zamiast uśredniać bez zastanowienia.|caliper",
      "Zapisz wynik|Notatnik → tabela|Zapisz wartości, np. 20,02 / 20,04 / 20,03 mm (przykład, użyj własnych).~Oblicz zakres od najmniejszej do największej.~Zanotuj model narzędzia i deklarowaną dokładność producenta, jeśli znasz.|Rozdzielczość wyświetlacza 0,01 mm nie oznacza takiej dokładności pomiaru.|Mam odczyty i informację o ich rozrzucie.|Gdy nie znasz dokładności narzędzia, nie deklaruj jej na podstawie liczby miejsc po przecinku.|dimension"
    ],
    "Zmierz jeden przedmiot trzykrotnie.|Zmierz go ponownie z innym naciskiem i porównaj.|Zapisz rozrzut i warunki pomiaru.",
    [
      "Co robisz przed pomiarem?|Czyścisz i sprawdzasz zero|Mocno ściskasz szczęki|Zmieniasz jednostkę na cale|Prawidłowy punkt zerowy jest podstawą.",
      "Czy 0,01 mm na ekranie oznacza dokładność 0,01 mm?|Nie|Tak|Tylko przy plastiku|Rozdzielczość i dokładność to różne cechy."
    ]
  ],
  [
    "3.2",
    35,
    "Wykonasz pomiary zewnętrzne, wewnętrzne, głębokości i stopni.",
    [
      "Wymiary zewnętrzne|Duże szczęki|Zmierz szerokość i grubość prostego elementu w trzech miejscach.~Przy przedmiocie okrągłym obracaj go i mierz średnicę pod kilkoma kątami.~Zapisz minimum, maksimum i miejsce pomiaru.|Rzeczywisty przedmiot może być owalny lub zwężony.|Mam wymiary zewnętrzne i ich rozrzut.|Nie zaciskaj szczęk na gwincie w przypadkowym miejscu.|caliper",
      "Otwory i wnęki|Małe szczęki wewnętrzne|Rozsuń małe szczęki w otworze, lekko dotknij przeciwległych ścian.~W okrągłym otworze szukaj największego odczytu w danym przekroju, utrzymując suwmiarkę prostopadle do osi.~Powtórz na innej głębokości, jeśli dostępna.|Niecentralna cięciwa zaniża średnicę.|Zmierzyłem średnicę w dwóch kierunkach.|W bardzo małym otworze użyj odpowiedniego sprawdzianu; końcówki mogą nie mieścić się prawidłowo.|clearance",
      "Głębokość i stopień|Wysuwka głębokościowa / powierzchnie stopniowe|Oprzyj koniec belki suwmiarki płasko na powierzchni wokół wnęki.~Wysuń pręt do dna i odczytaj.~Dla stopnia wykorzystaj odpowiednie tylne powierzchnie suwmiarki; oprzyj je o dwa poziomy.~Powtórz na kilku punktach.|Odniesienie do płaszczyzny jest kluczowe; przechylenie zafałszowuje głębokość.|Mam głębokość i różnicę poziomów.|Jeśli dno jest stożkowe, zapisz, gdzie faktycznie dotarł pręt.|depth"
    ],
    "Zmierz zewnętrzną i wewnętrzną średnicę pierścienia.|Zmierz głębokość wnęki.|Porównaj grubość obliczoną (D-d)/2 z pomiarem fizycznym.",
    [
      "Które szczęki mierzą średnicę wewnętrzną?|Małe górne|Duże zewnętrzne|Pręt głębokościowy|Małe szczęki dotykają ścian od środka.",
      "Jak ustawić belkę przy pomiarze głębokości?|Płasko na bazie|Ukośnie|Bez kontaktu z powierzchnią|Płaska baza ogranicza błąd kąta."
    ]
  ],
  [
    "3.3",
    40,
    "Nauczysz się mierzyć rozstaw osi i położenie otworów od stałej bazy.",
    [
      "Wybierz bazę|Przedmiot i szkic na papierze|Wybierz prostokątną płytkę lub obudowę z dwoma otworami.~Oznacz lewą i dolną krawędź jako bazy A i B.~Zmierz szerokość, wysokość i średnice otworów.|Wspólna baza ogranicza sumowanie niepewności.|Mam oznaczone bazy i wymiary.|Jeśli krawędź jest zaokrąglona, wybierz stabilną płaszczyznę lub wyznacz teoretyczną krawędź.|plate",
      "Wyznacz położenie środka|Suwmiarka / obliczenia|Zmierz odległość od bazy do najbliższego brzegu otworu a oraz średnicę d.~Oblicz X=a+d/2, analogicznie Y.~Dla dwóch otworów zmierz odległość między najbliższymi brzegami g; rozstaw wynosi g+(d1+d2)/2, jeśli pomiar jest wzdłuż osi środków.|Suwmiarka zwykle nie mierzy środka bezpośrednio.|Zapisuję współrzędne środków.|Jeśli otwory mają różne średnice, nie dodawaj jedynie jednej średnicy.|spacing",
      "Przenieś do szkicu|Fusion → Szkic XY → D|Narysuj prostokąt o zmierzonych wymiarach od początku.~Nadaj średnice okręgom i współrzędne środków X, Y według tabeli.~Sprawdź odległość osi jako wymiar odniesienia.|CAD potrzebuje lokalizacji środka, nie tylko odległości do brzegu.|Szkic odpowiada pomiarom.|Jeśli rozstaw nie pasuje, wróć do pomiarów; nie dopasowuj na oko.|dimension"
    ],
    "Zmierz dowolne dwa otwory lub użyj próbki 60 × 40, Ø6, środki 10 i 50 mm od lewej.|Oblicz rozstaw i zweryfikuj drugim sposobem.|Utwórz szkic.",
    [
      "Otwór Ø8 zaczyna się 12 mm od bazy. Gdzie jest środek?|16 mm|20 mm|12 mm|Dodaj promień 4 mm.",
      "Dwa otwory Ø6 mają szczelinę między brzegami 34 mm. Rozstaw osi?|40 mm|34 mm|46 mm|Dodaj po jednym promieniu."
    ]
  ],
  [
    "3.4",
    40,
    "Odwzorujesz promienie i kształty niemożliwe do zmierzenia jednym odczytem.",
    [
      "Promień z wzornika|Wzornik promieni / porównanie|Przyłóż wzornik o znanym R do zaokrąglonego narożnika, pod światło.~Porównaj kilka promieni; wybierz najbliższy kształt, nie wciskaj wzornika na siłę.~Zapisz wynik jako przybliżony.|Wzornik pozwala porównać krzywiznę, ale nie zawsze daje dokładny promień.|Mam oszacowanie promienia.|Gdy kontur nie jest kołowy, pojedynczy R nie wystarczy.|radius",
      "Promień z cięciwy|Linijka / suwmiarka|Na łuku zaznacz dwa punkty, zmierz ich odległość c.~Zmierz maksymalną wysokość łuku h nad cięciwą, prostopadle do niej.~Dla łuku kołowego oblicz R=c²/(8h)+h/2. Przykład c=20, h=5 daje R=12,5 mm.|Metoda działa dla łuku kołowego, gdy wysokość jest mierzona poprawnie.|Mam obliczony promień i znam założenie.|Przy małym h błąd pomiaru mocno wpływa na R; użyj większej cięciwy, jeśli możliwe.|radius",
      "Kontur nieregularny|Papier / Fusion → Szkic|Obrysuj płaski element na papierze z dwiema bazami i skalą.~Wybierz punkty charakterystyczne i zmierz ich X,Y.~Narysuj linie i łuki w Fusion; splajn stosuj dopiero, gdy łuki nie wystarczą.~Porównaj kontur w kilku punktach.|Wiele kontrolowanych punktów jest bardziej wiarygodnych niż dowolny obrys.|Mam szkic i zapis odchyleń.|Zdjęcie z ukosa zniekształca proporcje; nie traktuj go jako pomiaru 3D.|photo"
    ],
    "Zmierz promień znanego okrągłego przedmiotu metodą cięciwy.|Porównaj z połową średnicy.|Odwzoruj jeden nieregularny płaski kontur.",
    [
      "Dla jakiego kształtu działa wzór z cięciwy?|Łuku kołowego|Dowolnego splajnu|Każdej elipsy|Zakłada stały promień.",
      "Co robić, gdy kontur nie jest kołowy?|Mierzyć więcej punktów i modelować odpowiedni kształt|Wymusić jeden promień|Założyć R=0|Geometria powinna odpowiadać rzeczywistemu obrysowi."
    ]
  ],
  [
    "3.5",
    40,
    "Przygotujesz czytelną dokumentację pomiarową, a następnie odtworzysz szkic.",
    [
      "Zrób dokumentację|Papier / aparat|Połóż element na płaskiej powierzchni.~Narysuj widok z góry i z boku; zaznacz, gdzie mierzysz każdy wymiar.~Zrób zdjęcie prostopadle do płaszczyzny z linijką w tej samej płaszczyźnie.|Zdjęcie i szkic uzupełniają pomiary, nie zastępują ich.|Mam dwa rzuty i zdjęcie ze skalą.|Nie umieszczaj linijki kilka centymetrów nad przedmiotem, bo skala będzie inna.|photo",
      "Przygotuj tabelę|Notatnik|Nadaj wymiarom nazwy: szerokość, wysokość, grubość, średnica, pozycje.~Wpisz odczyty, rozrzut i planowaną wartość CAD osobno.~Oznacz wymiary krytyczne dla montażu.|Wymiar nominalny projektu może różnić się od fizycznego z powodu luzu.|Mam oddzielone pomiary i projekt.|Nie zaokrąglaj automatycznie wymiarów pasowania do pełnych mm.|drawing",
      "Odtwórz szkic|Fusion → Utwórz szkic → D|Wybierz płaszczyznę dla widoku podstawowego.~Narysuj obrys i nadaj wymiary od wspólnej bazy.~Sprawdź, czy geometria jest zamknięta i stabilna.~Zapisz, które wymiary pozostają niepewne.|Dokumentacja powinna pozwolić wrócić do projektu bez powtarzania wszystkich pomiarów.|Szkic i tabela są zgodne.|Jeśli dwa wymiary się wykluczają, powtórz pomiar zamiast dodawać sprzeczne więzy.|dimension"
    ],
    "Przygotuj własną kartę pomiarową dla zaślepki lub płytki.|Narysuj dwa rzuty.|Przenieś wymiary do szkicu i sprawdź trzy najważniejsze.",
    [
      "Co musi być w tej samej płaszczyźnie co mierzony kontur na zdjęciu?|Skala odniesienia|Lampa|Kamera|Skala w innej płaszczyźnie zniekształca proporcje.",
      "Czy wymiar zmierzony musi być identyczny z projektowym?|Nie, zależy od funkcji i luzu|Tak, zawsze|Tylko w Fusion|Pasowanie może wymagać zmiany nominalnej."
    ]
  ],
  [
    "3.6",
    40,
    "Zrozumiesz luz, tolerancję i różnicę między błędem pomiaru a niedokładnością wydruku.",
    [
      "Policz luz|Przykład trzpienia i otworu|Załóż trzpień Ø10,00 mm i otwór Ø10,30 mm.~Oblicz luz średnicowy 0,30 mm i promieniowy 0,15 mm.~Dla otworu Ø9,90 mm oblicz ujemny luz i rozpoznaj wcisk.|Luz na stronę nie jest tym samym co różnica średnic.|Rozróżniam luz średnicowy i promieniowy.|Nie dodawaj 0,3 mm na każdą stronę, jeśli chcesz 0,3 mm łącznie.|fit",
      "Zaprojektuj próbkę|Fusion → Szkic XY → D|Narysuj pasek 75 × 20 mm.~Rozmieść trzy otwory ze środkami X=15,37,5,60, Y=10 i średnicami 10,2; 10,4; 10,6 mm.~Nadaj wymiary i opisz je w notatkach. Bryłę o grubości 4 mm wykonasz w module 4.|Próbka umożliwi sprawdzenie pasowania bez drukowania całej części.|Mam trzy różne otwory w szkicu.|Jeśli pole liczbowe nie przyjmuje przecinka, zastosuj format akceptowany przez Fusion.|plate",
      "Zaplanuj test|Tabela próbek|Zapisz drukarkę, materiał, orientację i ustawienia, gdy będą znane.~Po wydruku zmierz otwory i sprawdź pasowanie do rzeczywistego trzpienia bez używania dużej siły.~Zapisz najwygodniejszy wymiar CAD i rzeczywistą średnicę.|Tolerancje zależą od procesu i wymagają prób.|Mam plan kalibracji, także gdy jeszcze nie mam drukarki.|Nie zakładaj, że jeden luz będzie działać dla wszystkich materiałów i orientacji.|clearance"
    ],
    "Oblicz otwór dla trzpienia Ø12 i luzu średnicowego 0,4.|Narysuj trzy próbki o różnych luzach.|Zapisz oczekiwany typ pasowania.",
    [
      "Trzpień Ø12, otwór Ø12,4: luz na stronę?|0,2 mm|0,4 mm|0,8 mm|Połowa różnicy średnic.",
      "Jak potwierdzić pasowanie w FDM?|Próbą na konkretnej drukarce|Tylko liczbą miejsc po przecinku|Kolorem szkicu|Wydruk i pomiar potwierdzają rzeczywisty wynik."
    ]
  ],
  [
    "3.7",
    45,
    "Przeprowadzisz samodzielny pomiar bez szczegółowo podanych wymiarów.",
    [
      "Wybierz obiekt|Przedmiot domowy|Wybierz prostą niekrytyczną zaślepkę, pokrętło nieużywane w niebezpiecznym urządzeniu lub płytkę.~Określ funkcję i powierzchnie istotne dla montażu.~Zaznacz bazy na szkicu.|Wiedza o funkcji wskazuje, które wymiary są krytyczne.|Mam bezpieczny obiekt i opis funkcji.|Nie wybieraj elementu gazowego, elektrycznego, ciśnieniowego ani nośnego.|drawing",
      "Zmierz i udokumentuj|Suwmiarka + notatnik|Zmierz obrys, grubość i otwory, co najmniej trzy razy dla wymiarów krytycznych.~Zapisz rozrzut i obliczone środki.~Zrób zdjęcia z góry i z boku oraz zaznacz miejsca pomiarów.|Dokumentacja umożliwia wykrycie niezgodności przed modelowaniem.|Mam komplet pomiarów obrysu i mocowania.|Jeśli nie masz suwmiarki, użyj linijki do ćwiczenia, zaznacz ograniczoną dokładność i odłóż zadania pasowania.|caliper",
      "Zbuduj i zweryfikuj szkic|Fusion → Szkic XY → D|Narysuj obrys i otwory na podstawie tabeli.~Sprawdź odległości od baz, rozstaw oraz stabilność szkicu.~Zapisz plan kolejnych operacji 3D: grubość, wycięcie, faza lub zaokrąglenie.~Zachowaj model do modułu 4.|Odtwarzanie zaczyna się od danych, nie od przypadkowego kształtu.|Mam gotowy szkic, dokumentację i plan bryły.|Jeśli dane nie wystarczają, wróć do obiektu i wykonaj brakujące pomiary.|dimension"
    ],
    "Samodzielnie opracuj kartę pomiarową.|Sprawdź szkic z wymiarami na kartce.|Prześlij do konsultacji zdjęcie obiektu i zrzut szkicu, jeśli chcesz weryfikację.",
    [
      "Co wybieramy jako bazę?|Stabilną powierzchnię lub krawędź|Dowolny piksel zdjęcia|Najbardziej ozdobny fragment|Baza umożliwia powtarzalne określanie pozycji.",
      "Co zrobić, jeśli brakuje wymiaru montażowego?|Wykonać dodatkowy pomiar|Zgadnąć i drukować|Usunąć mocowanie|Wymiary krytyczne wymagają weryfikacji."
    ]
  ]
], [["Prusa — projektowanie pod druk 3D (EN)","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"]]);