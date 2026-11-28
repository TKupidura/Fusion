registerFusionLessons([
  [
    "2.1",
    30,
    "Utworzysz pierwszy zamknięty szkic na płaszczyźnie XY. Nauczysz się odróżniać geometrię od profilu.",
    [
      "Rozpocznij szkic|Projekt → Bryła → Utwórz → Utwórz szkic|Otwórz pusty projekt w mm.~Kliknij Utwórz szkic, wskaż płaszczyznę XY (poziomą).~Poczekaj na ustawienie kamery; znajdź punkt przecięcia osi i paletę szkicu.|Szkic jest dwuwymiarową bazą operacji 3D.|Widzę siatkę i punkt początku.|Jeśli widok jest ukośny, użyj widoku Góra lub polecenia spojrzenia na szkic.|axes",
      "Narysuj zamknięty prostokąt|Szkic → Utwórz → Prostokąt dwupunktowy|Wybierz prostokąt dwupunktowy z menu Utwórz.~Kliknij punkt początku jako pierwszy narożnik.~Przesuń kursor w prawo i górę, kliknij drugi narożnik; naciśnij Esc.~Zwróć uwagę na wypełnienie zamkniętego obszaru.|Zamknięty profil jest obszarem, który można później wyciągnąć.|Prostokąt ma cztery krawędzie i wypełniony profil.|Jeśli nie widać wypełnienia, sprawdź opcję wyświetlania profili w palecie.|sketch",
      "Zakończ i wróć|Paleta Szkic → Zakończ szkic|Kliknij Zakończ szkic.~Rozwiń folder Szkice w przeglądarce.~Kliknij prawym przyciskiem nowy szkic i wybierz Edytuj szkic.~Zakończ ponownie, bez zmiany geometrii.|Edycja szkicu umożliwia poprawę wymiarów nawet po utworzeniu bryły.|Potrafię wrócić do szkicu.|Jeżeli szkic jest ukryty, włącz jego widoczność w drzewie.|timeline"
    ],
    "Utwórz drugi szkic na XZ i narysuj zamknięty prostokąt.|Pokaż oba szkice w widoku domowym.|Rozpoznaj, który leży poziomo.",
    [
      "Co jest profilem?|Zamknięty obszar ograniczony geometrią|Każda pojedyncza linia|Cała płaszczyzna XY|Profil można wybrać jako obszar.",
      "Jak wrócić do wcześniejszego szkicu?|Edytuj szkic w przeglądarce|Zmień jednostki|Kliknij kostkę widoku|Szkic zachowuje swoją edytowalną geometrię."
    ]
  ],
  [
    "2.2",
    40,
    "Narysujesz prostokąt, okrąg i łuk, poznasz też różnicę między ciągłym narzędziem a zakończeniem polecenia.",
    [
      "Linie|Szkic XY → Utwórz → Linia (L)|Kliknij początek, przesuń kursor poziomo w prawo, kliknij punkt.~Kliknij kolejny punkt wyżej, następnie punkt po lewej i wróć do początku.~Naciśnij Esc; upewnij się, że obszar jest zamknięty.~W razie potrzeby usuń szkic ćwiczeniowy i zacznij ponownie.|Linie łączą się w kontur; automatyczne więzy mogą stabilizować kierunek.|Mam czterokątny profil.|Jeśli ostatni punkt nie zaskoczył na początku, przybliż i połącz końce wiązaniem zgodności.|sketch",
      "Prostokąt i okrąg|Szkic → Utwórz → Prostokąt / Okrąg o środku i średnicy|W nowym szkicu narysuj prostokąt od początku.~Wybierz okrąg o środku i średnicy.~Kliknij środek wewnątrz prostokąta, przesuń kursor i wpisz 10 mm jako średnicę; zatwierdź Enter.~Naciśnij Esc. Kliknij obszar między prostokątem a okręgiem.|Dwie zamknięte pętle tworzą osobne profile; pierścień można wybrać niezależnie.|Wiem, który obszar jest materiałem, a który otworem.|Nie wybieraj samej linii okręgu zamiast obszaru.|profile",
      "Łuk|Szkic → Utwórz → Łuk trzypunktowy|W wolnej części szkicu wybierz łuk trzypunktowy.~Kliknij punkt początkowy, końcowy i trzeci punkt określający krzywiznę.~Po Esc narysuj linię między końcami łuku.~Sprawdź, czy powstał zamknięty obszar.|Łuk nie jest pełnym okręgiem; zamknięcie konturu może wymagać kolejnej linii.|Mam profil ograniczony łukiem i linią.|Jeżeli wybrałeś inną odmianę łuku, anuluj i sprawdź nazwę w menu.|radius"
    ],
    "Narysuj prostokąt z dwoma okręgami w środku.|Utwórz osobny profil półkolisty.|Zaznacz każdy profil i sprawdź jego granice.",
    [
      "Jak zakończyć narzędzie linii?|Esc|Rolka|Command+P|Esc kończy rysowanie bez kończenia całego szkicu.",
      "Co określa średnicę okręgu?|Odległość między skrajnymi punktami przez środek|Długość łuku|Odległość od początku układu|Średnica to dwa promienie."
    ]
  ],
  [
    "2.3",
    35,
    "Wymiaruj szkic zamiast polegać na ruchu myszy. Zbudujesz prostokąt 60 × 40 mm z otworem Ø10.",
    [
      "Wymiary prostokąta|Szkic → Wymiar szkicu (D)|Narysuj prostokąt dwupunktowy od początku, mniej więcej 60 × 40.~Naciśnij D; kliknij dolną poziomą linię, przesuń etykietę pod nią i kliknij.~Wpisz 60 mm, Enter.~Powtórz dla pionowej linii, wpisując 40 mm.|Wymiar sterujący zmienia długość, a nie tylko ją opisuje.|Prostokąt ma 60 × 40.|Jeśli pojawia się ostrzeżenie o nadmiernym zdefiniowaniu, nie dodawaj powtórzonego wymiaru.|dimension",
      "Średnica i położenie otworu|Szkic → Okrąg / Wymiar szkicu|Narysuj okrąg mniej więcej na środku.~D, kliknij okrąg i umieść wymiar średnicy 10 mm.~D, kliknij środek okręgu i początek; ustaw wymiar poziomy 30 mm.~Powtórz z etykietą w kierunku pionowym, wpisując 20 mm. Jeśli wymiar już istnieje, użyj istniejącego.|Średnica opisuje rozmiar, dwa niezależne wymiary ustalają położenie środka.|Otwór Ø10 jest w środku prostokąta.|Jeśli pojawia się wymiar ukośny, przesuń etykietę poziomo lub pionowo przed kliknięciem.|plate",
      "Zmień i sprawdź|Dwuklik wymiaru|Kliknij dwukrotnie wymiar 60, wpisz 80 i zatwierdź.~Obserwuj, że otwór pozostaje w X=30, a nie automatycznie na środku.~Cofnij zmianę lub wpisz 60.~Zakończ szkic.|Wymiar stały nie definiuje automatycznie zamiaru symetrii.|Rozumiem różnicę między rozmiarem i położeniem.|Jeśli szkic się przesunął, sprawdź wiązanie pierwszego narożnika do początku.|constraints"
    ],
    "Zaprojektuj prostokąt 90 × 45 mm.|Dodaj otwór Ø8 w odległości 15 mm od lewej i 20 mm od dolnej krawędzi.|Zmień Ø8 na Ø12 i sprawdź pozycję środka.",
    [
      "Jaki skrót wywołuje Wymiar szkicu?|D|L|E|D otwiera polecenie wymiarowania w szkicu.",
      "Czy Ø10 określa także położenie środka?|Nie|Tak|Tylko w XY|Rozmiar i położenie to różne stopnie swobody."
    ]
  ],
  [
    "2.4",
    40,
    "Nauczysz się wymiarowania długości, rozstawów osi, średnic, promieni i kątów oraz rozróżniania wymiaru sterującego od odniesienia.",
    [
      "Rozstaw otworów od jednej bazy|Szkic → D|Narysuj prostokąt 80 × 50 od początku, dwa okręgi Ø8 w jego wnętrzu.~Ustal pozycję pierwszego środka X=15, Y=25, drugiego X=65, Y=25 (jeśli nie ma już wiązania poziomego).~Zamiast dodatkowo sterować rozstawem 50, spróbuj go odczytać wymiarem odniesienia lub przez Pomiar.|Wymiary od wspólnej bazy ograniczają kumulację błędów.|Środki mają rozstaw 50 mm.|Jeżeli program ostrzega o nadmiarowym wymiarze, zaakceptuj tylko wymiar odniesienia, nie dodawaj kolejnego sterującego.|dimension",
      "Promień i kąt|Szkic → Łuk / Linia → D|W osobnym szkicu narysuj łuk trzypunktowy i nadaj promień R20 przez D.~Narysuj dwie linie spotykające się końcami; jedną poziomą.~D, kliknij kolejno obie linie, umieść wymiar kątowy w odpowiednim sektorze i wpisz 45°.|Kąt zależy od wybranych linii i sektora; promień od geometrii łuku.|Mam łuk R20 i kąt 45°.|Jeśli wymiar jest 135°, umieść etykietę po drugiej stronie lub sprawdź kierunek linii.|radius",
      "Wymiar odniesienia|Menu kontekstowe wymiaru / D|Wróć do szkicu z otworami.~Spróbuj dodać rozstaw środków; jeżeli Fusion proponuje wymiar sterowany (odniesienia), wybierz tę opcję.~Zmień szerokość płytki i obserwuj, czy odczyt zmienia się zgodnie z zależnościami.~Nie używaj wymiaru odniesienia do wymuszania geometrii.|Wymiar odniesienia informuje o wyniku obliczonym przez geometrię.|Rozumiem, który wymiar steruje, a który odczytuje.|Nazwy opcji zależą od lokalizacji; jeśli nie ma propozycji, użyj narzędzia Pomiar.|constraints"
    ],
    "Narysuj płytkę 100 × 60 z otworami Ø6, X=12 i X=88, Y=30.|Sprawdź rozstaw 76 mm.|Narysuj kąt 30° i łuk R12.",
    [
      "Jaki rozstaw mają środki X=12 i X=88?|76 mm|100 mm|88 mm|Rozstaw jest różnicą współrzędnych.",
      "Czy wymiar odniesienia wymusza długość?|Nie, odczytuje wynik|Tak, zawsze|Tylko po zmianie kamery|Nie jest dodatkowym ograniczeniem."
    ]
  ],
  [
    "2.5",
    40,
    "Wiązania geometryczne określają relacje między elementami. Zdefiniujesz szkic bez przypadkowego blokowania wszystkiego.",
    [
      "Wiązania poziome i pionowe|Szkic → Wiązania|Narysuj dwie ukośne, niezależne linie.~Wybierz wiązanie Poziome/Pionowe z panelu Wiązania, kliknij pierwszą linię tak, by stała się pozioma.~Drugą ustaw pionowo.~Przeciągnij końce i sprawdź, które ruchy pozostają możliwe.|Kierunek można ustalić bez wymuszania współrzędnych wszystkich punktów.|Linie zachowują orientację podczas przeciągania.|Jeśli pojawia się konflikt, usuń sprzeczny wymiar lub wiązanie, nie całą geometrię.|constraints",
      "Zgodność, równość i styczność|Szkic → Wiązania|Narysuj dwie linie z końcami blisko siebie, wybierz wiązanie zgodności i kliknij dwa punkty końcowe.~Narysuj dwa okręgi, wybierz Równe i kliknij oba okręgi.~D nadaj jednemu Ø12; drugi powinien mieć tę samą średnicę.~Wypróbuj styczność między odcinkiem a okręgiem w osobnym szkicu.|Relacje odzwierciedlają funkcję części i ograniczają liczbę wymiarów.|Dwa okręgi zmieniają rozmiar razem.|Jeśli wiązanie dotyczy niewłaściwego obiektu, Esc, cofnięcie i wybór właściwej geometrii.|constraints",
      "Sprawdź stopnie swobody|Szkic → D / wiązania|Wróć do prostokąta z lekcji 2.3.~Spróbuj delikatnie przeciągnąć narożniki i środki, obserwuj geometrię.~Dodaj brakujący wymiar lub wiązanie tylko wtedy, gdy jest potrzebne.~Gdy szkic jest w pełni zdefiniowany, zakończ go.|Stabilny szkic nie zmienia kształtu przez przypadkowe przeciągnięcie.|Szkic pozostaje stabilny, w standardowym kolorze pełnego zdefiniowania.|Kolor zależy od motywu i typu geometrii; nie myl fioletowego rzutu ani zielonego ustalenia z czarną geometrią.|sketch"
    ],
    "Utwórz dwa równe otwory, sterowane jednym wymiarem.|Zmień ten wymiar z 8 na 12 mm.|Sprawdź, czy oba zmieniły średnicę.",
    [
      "Co oznacza wiązanie Równe dla okręgów?|Mają równą średnicę|Mają wspólny środek|Są ukryte|Relacja równości łączy rozmiary.",
      "Dlaczego nie blokujemy bez potrzeby całego szkicu?|Utrudnia to późniejsze zmiany|Zwiększa temperaturę wydruku|Zmienia jednostki|Wiązania powinny odpowiadać zamiarowi projektowemu."
    ]
  ],
  [
    "2.6",
    40,
    "Zbudujesz symetryczną płytkę z otworami, która zachowa zamysł konstrukcji po zmianie szerokości.",
    [
      "Oś konstrukcyjna|Szkic XY → Linia / Konstrukcja|Narysuj pionową linię przez początek.~Zaznacz ją i w palecie szkicu przełącz na geometrię konstrukcyjną (skrót X, jeśli działa).~Narysuj prostokąt o środku w początku, jeśli ta odmiana jest dostępna; wymiaruj 80 × 40.~W przeciwnym razie użyj prostokąta dwupunktowego i ustal jego położenie symetrycznie wymiarami.|Linia konstrukcyjna jest odniesieniem, nie granicą profilu.|Oś nie dzieli profilu do wyciągnięcia.|Jeśli oś tworzy osobny profil, sprawdź, czy rzeczywiście ma styl konstrukcyjny.|projection",
      "Symetryczne otwory|Szkic → Wiązania → Symetria|Narysuj dwa okręgi po obu stronach osi.~Wybierz wiązanie symetrii, wskaż środki obu okręgów i pionową oś konstrukcyjną zgodnie z monitami.~Ustal jeden środek 25 mm od osi, na wysokości Y=0, i nadaj obu Ø8 przez Równe.~Jeśli symetria narzuca już rozmiar, pomiń Równe.|Symetria opisuje funkcję, nie dwa niezależne przypadkowe położenia.|Środki są po przeciwnych stronach osi, rozstaw 50 mm.|Gdy powstanie konflikt, usuń redundantny wymiar i sprawdź istniejące relacje.|dimension",
      "Test zmiany|D → edycja wymiarów|Zmień 80 na 100 mm.~Sprawdź, że środek płytki nadal pokrywa się z początkiem, a otwory pozostają symetryczne.~Zmień odległość środka od osi na 30; oczekuj rozstawu 60.~Zapisz w notatkach, czy chcesz w przyszłości utrzymywać rozstaw czy odstęp od krawędzi.|Zamysł projektowy określa, które zależności powinny pozostawać stałe.|Wiem, jak zachowują się otwory po zmianie.|Jeśli szkic przesunął się, sprawdź wiązanie środka prostokąta.|dimension"
    ],
    "Utwórz symetryczny szkic 100 × 60.|Rozmieść dwa otwory z rozstawem 70 mm.|Zmień szerokość i uzasadnij, czy rozstaw ma się zmienić.",
    [
      "Czy linia konstrukcyjna tworzy profil bryły?|Nie|Tak, zawsze|Tylko przy Ø10|Służy jako odniesienie.",
      "Co daje symetria?|Powiązanie położenia względem osi|Automatyczny dobór materiału|Ukrycie wymiarów|Utrzymuje relację geometryczną."
    ]
  ],
  [
    "2.7",
    40,
    "Nauczysz się diagnozować szkice, w których nie powstaje profil lub pojawia się konflikt wiązań.",
    [
      "Celowo otwarty kontur|Szkic → Linia|Narysuj trzy boki prostokąta i czwarty zakończ odrobinę przed pierwszym punktem.~Esc; sprawdź brak wypełnienia profilu.~Przybliż rolką okolice niedomknięcia.~Wybierz wiązanie zgodności i kliknij dwa końce, aby zamknąć pętlę.|Niewielka przerwa potrafi uniemożliwić standardowe wyciągnięcie bryły.|Po naprawie widzę wypełnienie.|Jeśli profil nadal się nie pojawia, sprawdź nakładające się odcinki i opcję Pokaż profil.|profile",
      "Rozpoznaj nadmiarowy wymiar|Szkic → D|Narysuj prostokąt od początku, nadaj szerokość i wysokość.~Spróbuj dodać drugi wymiar tej samej szerokości.~Gdy program ostrzega, anuluj lub wybierz wyłącznie wymiar odniesienia.~Usuń zbędny wymiar, nie wszystkie wiązania.|Zbyt wiele sprzecznych warunków uniemożliwia rozwiązanie szkicu.|Potrafię wskazać powtórzone ograniczenie.|Nie rozwiązuj konfliktu przez ustalenie całej geometrii; to może pogorszyć edytowalność.|constraints",
      "Sprawdź geometrię|Szkic → Pokaż wiązania / przeciąganie|Zidentyfikuj symbole wiązań przy punktach.~Przeciągnij element nieustalony i zobacz, jaki ruch jest możliwy.~Cofnij zmianę, dodaj brakujące wiązanie albo wymiar.~Zakończ szkic, gdy profil i rozmiar są prawidłowe.|Diagnozuj jeden problem naraz i zaczynaj od pierwszej przyczyny.|Umiem naprawić przerwę i nadmiarowy wymiar.|Gdy geometria jest skomplikowana, ukryj inne szkice i przeanalizuj kontur od początku.|profile"
    ],
    "Celowo narysuj przerwę 1 mm, zlokalizuj i zamknij ją.|Spróbuj zduplikować wymiar, następnie usuń nadmiar.|Zrób zrzut naprawionego szkicu.",
    [
      "Co najpierw sprawdzić, gdy brak zamkniętego profilu?|Przerwy i nakładające się linie|Sterownik graficzny|Kolor materiału|Kontur musi wyznaczać obszar.",
      "Co zrobić z nadmiarowym wymiarem?|Usunąć lub zmienić na odniesienia|Dodać jeszcze trzy|Usunąć cały model|Usuń źródło konfliktu."
    ]
  ],
  [
    "2.8",
    35,
    "Przytniesz niepotrzebne fragmenty linii i wykonasz odsunięcie konturu, które przyda się przy ściankach.",
    [
      "Przycinanie|Szkic → Zmień → Przytnij|Narysuj prostokąt i linię przecinającą jego dwa boki.~Wybierz Przytnij i najedź na część linii wystającą poza prostokąt.~Kliknij wyłącznie fragmenty do usunięcia.~Esc; sprawdź, czy kontur ma oczekiwane obszary.|Przytnij usuwa fragment do najbliższego przecięcia; może zmienić więzy.|Linia kończy się na krawędziach prostokąta.|Jeżeli usunięto zły fragment, cofnij i przybliż widok przed wyborem.|profile",
      "Odsunięcie|Szkic → Zmień → Odsunięcie|W nowym szkicu wykonaj prostokąt 60 × 40 mm.~Wybierz Odsunięcie, kliknij zamknięty łańcuch krawędzi.~Przeciągnij podgląd do wnętrza i wpisz odległość 2 mm ze znakiem zgodnym z podglądem.~Zatwierdź OK.|Odsunięcie tworzy kontur w stałej odległości od źródła.|Kontur wewnętrzny ma 56 × 36 mm.|Jeśli przesunięcie jest na zewnątrz, odwróć stronę przed zatwierdzeniem.|shell",
      "Sprawdź relacje|Szkic → D / edycja|Zmień wymiar prostokąta z 60 na 80.~Sprawdź, czy odsunięcie nadal wynosi 2 mm.~Jeżeli chcesz wykonać ramkę, wybierz obszar pomiędzy konturami.~Zakończ szkic.|Powiązane odsunięcie może utrzymać grubość ścianki przy zmianie rozmiaru.|Mam zamknięty profil ramki.|Jeśli kontury się przecinają, zmniejsz odsunięcie lub zmień kształt narożników.|shell"
    ],
    "Wykonaj ramkę 80 × 50 z odsunięciem 3 mm.|Sprawdź rozmiar wewnętrzny 74 × 44.|Wypróbuj przycinanie dwóch przecinających się okręgów.",
    [
      "Jaki rozmiar ma wnętrze przy szerokości 80 i odsunięciu 3 mm?|74 mm|77 mm|83 mm|Odsunięcie działa z obu stron.",
      "Czy przycięcie może zmienić więzy?|Tak|Nie|Tylko w trybie 3D|Zmiana konturu może zmienić jego zależności."
    ]
  ],
  [
    "2.9",
    40,
    "Wykorzystasz geometrię wcześniejszego szkicu i pierwszy nazwany parametr, żeby powiązać wymiary.",
    [
      "Zdefiniuj parametr|Projekt → Bryła → Zmień → Zmień parametry (wyszukaj S)|Zakończ szkic, jeśli jest aktywny.~Otwórz polecenie zmiany parametrów.~W sekcji parametrów użytkownika kliknij dodanie i wpisz nazwa szerokosc, jednostka mm, wyrażenie 60 mm.~Zatwierdź okno.|Nazwany parametr można wykorzystać w wielu wymiarach.|Istnieje parametr szerokosc = 60 mm.|Użyj nazwy bez spacji i znaków specjalnych; nie wpisuj jednostki do pola nazwy.|parametric",
      "Użyj parametru w szkicu|Utwórz szkic XY → D|Narysuj prostokąt od początku i nadaj szerokość, wpisując szerokosc zamiast liczby.~Wysokość ustaw na 40 mm.~Zakończ szkic.~Utwórz drugi szkic XY i wywołaj Rzutowanie (P). Kliknij jedną krawędź pierwszego szkicu, pozostaw powiązanie rzutu, zatwierdź.|Rzutowanie przenosi geometrię z odniesienia; fiolet zwykle oznacza powiązany rzut.|Drugi szkic zawiera rzut krawędzi.|Jeżeli pierwszy szkic jest niewidoczny, pokaż go w przeglądarce; nie wybieraj osi przypadkowo.|projection",
      "Sprawdź zmianę|Zmień parametry|Zmień szerokosc na 80 mm.~Sprawdź, czy pierwszy szkic i rzut zmieniły długość.~W drugim szkicu nie próbuj przeciągać powiązanego rzutu.~Przywróć 60 lub zostaw 80.|Zależności pozwalają sterować kilkoma operacjami z jednego miejsca.|Model reaguje bez ręcznego poprawiania każdego szkicu.|Jeśli rzut nie zmienia się, sprawdź powiązanie i czy wybrałeś właściwą krawędź.|projection"
    ],
    "Dodaj parametr wysokosc = 45 mm.|Użyj go w pierwszym szkicu.|Zmień oba parametry i sprawdź rzut.",
    [
      "Co daje nazwany parametr?|Wspólne sterowanie wymiarami|Zmianę koloru materiału|Automatyczne drukowanie|Parametr jest wyrażeniem wykorzystywanym przez geometrię.",
      "Co zwykle oznacza powiązany fioletowy rzut?|Geometrię pochodzącą z odniesienia|Błąd drukarki|Usunięty szkic|Rzut zachowuje zależność od źródła."
    ]
  ],
  [
    "2.10",
    45,
    "Zaprojektujesz kompletny szkic płytki montażowej. Nie będzie jeszcze bryły; wykonamy ją w module 4.",
    [
      "Zaplanuj wymiary|Rysunek na papierze|Przyjmij płytkę 100 × 60 mm, cztery otwory Ø6 mm, środki 10 mm od każdej odpowiedniej krawędzi.~Zapisz współrzędne (10,10), (90,10), (90,50), (10,50).~Przewiduj rozstawy 80 i 40 mm.~Wybierz narożnik jako punkt 0,0.|Jedna baza pozwala jednoznacznie opisać geometrię.|Mam zapis wymiarów i współrzędnych.|Nie myl odległości od krawędzi z odległością między osiami.|plate",
      "Zbuduj szkic|Projekt → Utwórz szkic XY → D|Narysuj prostokąt od początku, wymiaruj 100 i 60 mm.~Utwórz cztery okręgi, nadaj jednemu Ø6 i użyj Równe dla pozostałych (lub wymiaruj każdy).~Ustal położenie środków wymiarami od początku zgodnie z planem; nie dodawaj wymiaru, jeśli istniejące więzy już go określają.~Sprawdź wypełnienie profilu pomiędzy otworami.|Rozmiar i położenie każdego otworu muszą być kontrolowane.|Mam cztery otwory w zamkniętym obrysie.|Jeśli program dodaje wiązania automatycznie, nie wymuszaj ich ponownie; użyj odniesienia do kontroli.|dimension",
      "Kontrola|Szkic → przeciąganie / D|Spróbuj delikatnie przeciągnąć narożniki i środki.~Dodaj brakujące wymiary, aż szkic będzie stabilny.~Sprawdź średnicę i rozstawy bez dodawania konfliktowych wymiarów.~Zakończ szkic i zachowaj projekt jako bazę do 4.1.|Kontrola przed wyciągnięciem ogranicza późniejsze błędy.|Szkic odpowiada rysunkowi i jest stabilny.|Jeśli pojawia się ostrzeżenie, usuń ostatni nadmiarowy wymiar i sprawdź przyczynę.|plate"
    ],
    "Samodzielnie przygotuj płytkę 120 × 80 z otworami Ø8, odsuniętymi o 12 mm.|Sprawdź rozstaw 96 × 56 mm.|Porównaj oba szkice i opisz sposób definiowania otworów.",
    [
      "Jaki jest rozstaw poziomy dla 100 mm i odsunięcia 10 mm z obu stron?|80 mm|90 mm|110 mm|Odejmujemy 20 mm.",
      "Kiedy szkic jest gotowy do wyciągnięcia?|Gdy poprawny profil i wymiary są sprawdzone|Gdy linie mają losowe długości|Gdy wyłączysz wszystkie więzy|Najpierw kontrolujemy geometrię."
    ]
  ]
]);