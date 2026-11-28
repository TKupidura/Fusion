registerFusionLessons([
  [
    "6.1",
    35,
    "Poznasz FDM/FFF i dobierzesz materiały do zastosowania, zamiast kierować się wyłącznie wyglądem.",
    [
      "Poznaj warstwy|Schemat drukowania FDM|Wyobraź sobie dyszę układającą stopiony filament na stole po jednej warstwie.~Obejrzyj model dystansu w podglądzie warstw slicera.~Przesuń suwak warstw od dołu do góry i znajdź obrysy, wypełnienie oraz górne warstwy.|Model CAD jest idealny, a druk powstaje ze ścieżek o skończonych wymiarach.|Rozpoznaję obrysy, wypełnienie i warstwy.|Nie porównuj rozdzielczości wyświetlania CAD z dokładnością drukarki.|fdm",
      "Dobierz materiał|Tabela właściwości materiałów|Rozważ PLA do prostych prototypów w umiarkowanej temperaturze; PETG do wielu elementów użytkowych, gdy jego właściwości odpowiadają obciążeniom.~TPU traktuj jako elastyczny materiał, a ABS/ASA jako materiały wymagające odpowiednich warunków druku i wentylacji.~Sprawdź kartę producenta konkretnego filamentu i zalecenia drukarki.|Materiały różnią się sztywnością, temperaturą pracy i zachowaniem podczas druku.|Potrafię uzasadnić wybór materiału.|Nie używaj domowych wydruków jako niezweryfikowanych części instalacji gazowych, elektrycznych, ciśnieniowych lub odpowiedzialnych za bezpieczeństwo.|strength",
      "Zaplanuj pierwszy test|Slicer → profil drukarki i filamentu|Wybierz przykładowy profil drukarki i dyszy 0,4 mm wyłącznie do nauki, jeśli nie masz jeszcze sprzętu.~Dodaj dystans z 4.4, ustaw profil PLA zgodny z wybraną drukarką, potnij i obejrzyj podgląd.~Zapisz szacowane zużycie filamentu i czas, bez traktowania ich jako wartości gwarantowanych.|Profil określa sposób wytwarzania; nie jest częścią geometrii CAD.|Mam podgląd testowego modelu.|Nie wysyłaj pliku G-code z obcego profilu do rzeczywistej drukarki.|fdm"
    ],
    "Porównaj PLA, PETG i TPU dla uchwytu na kabel.|Obejrzyj warstwy dystansu w slicerze.|Zapisz, które właściwości są istotne dla Twojego projektu.",
    [
      "Co oznacza FDM/FFF?|Układanie materiału warstwami|Wycinanie z blachy|Obróbkę CNC|Dysza układa materiał termoplastyczny.",
      "Czy PLA jest uniwersalnym materiałem na gorące części?|Nie|Tak|Tylko gdy ma kolor czarny|Sprawdź temperaturę pracy i warunki obciążenia."
    ]
  ],
  [
    "6.2",
    40,
    "Nauczysz się rozpoznawać ściany zbyt cienkie, nawisy oraz mosty.",
    [
      "Przygotuj próbkę ścian|Fusion → Szkic XY → E|Utwórz trzy prostokątne ścianki długości 30 mm o grubościach 0,6; 1,2; 2,4 mm, każdą wyciągnij na 10 mm.~Zachowaj jako osobne bryły lub połącz na podstawie 40 × 30 × 2 mm.~Wyeksportuj do slicera i obejrzyj obrysy.|Grubość ściany musi dać się zrealizować przez ścieżki konkretnego profilu.|Wiem, które ściany mają ciągłe ścieżki.|Nie traktuj średnicy dyszy jako dokładnej szerokości każdej ścieżki; sprawdź podgląd.|fdm",
      "Porównaj nawis i most|Szkic boczny XZ → E|Narysuj zamknięty profil podpory z poziomą wystającą półką (np. słupek 10 × 30 i półka 20 × 4).~Wyciągnij na 10 mm.~W osobnej próbce dodaj drugi słupek pod końcem półki, aby powstał most.~Obejrzyj oba modele w slicerze z podporami wyłączonymi, a potem włączonymi.|Most łączy dwa oparcia, a nawis wystaje poza poprzednią warstwę.|Rozpoznaję oba przypadki w podglądzie.|Nie zakładaj sztywnej granicy 45° dla wszystkich drukarek; zależy od profilu i materiału.|support",
      "Zmień konstrukcję|Fusion → edycja szkicu|Zastąp poziomą dolną powierzchnię wystającej półki ukośnym przejściem, zachowując funkcję.~Przelicz model i ponownie potnij.~Porównaj liczbę podpór i powierzchnie kontaktu ze stołem.|Zmiana geometrii może być lepsza niż dodawanie podpór.|Mam porównanie dwóch wariantów.|Gdy nie możesz zmienić kształtu, rozważ inną orientację lub podział.|support"
    ],
    "Porównaj trzy grubości ścian w podglądzie.|Zaprojektuj most 15 mm i nawis 15 mm.|Zanotuj różnice w podporach.",
    [
      "Czym różni się most od nawisu?|Most ma oparcie na obu końcach|Most zawsze ma podpory|Nawis nie ma warstw|Most jest rozpięty między oparciami.",
      "Jak sprawdzić, czy ściana powstanie?|Podglądem ścieżek slicera|Kolorem CAD|Samą rozdzielczością monitora|Slicer pokazuje rzeczywiste ścieżki."
    ]
  ],
  [
    "6.3",
    40,
    "Nauczysz się dobierać orientację i luz z uwzględnieniem rzeczywistej technologii.",
    [
      "Zdefiniuj pasowanie|Przykład trzpienia Ø12|W CAD narysuj otwory Ø12,2, 12,4 i 12,6 dla trzpienia Ø12.~Zapisz luz średnicowy i na stronę dla każdej próbki.~Określ cel: swobodny przesuw, dopasowanie lub wcisk.|Nominalny luz nie jest wynikiem pomiaru wydruku.|Mam trzy wartości i funkcję połączenia.|Nie zakładaj, że konkretny luz gwarantuje pasowanie.|fit",
      "Porównaj orientacje|Slicer → obrót / podgląd|Dodaj próbkę z otworami; umieść ją płasko na stole.~Potnij i obejrzyj otwory w kolejnych warstwach.~Obróć o 90° i ponownie potnij; porównaj podpory, kształt otworu i obrysy.~Przywróć preferowaną orientację.|Otwory poziome i pionowe mogą drukować się inaczej.|Mam uzasadnioną orientację.|Nie zmieniaj skali modelu, aby poprawić orientację.|support",
      "Zaplanuj kontrolę wymiarową|Karta próbki|Zapisz profil, materiał i orientację.~Po wydruku zmierz rzeczywisty otwór oraz element pasowany, w dwóch kierunkach.~Oceń montaż bez nadmiernej siły; zapisz najlepszą próbkę.|Tolerancję projektową dobieramy po sprawdzeniu procesu.|Mam plan pomiarów po wydruku.|Bez drukarki oznacz test jako cyfrowy, nie jako zwalidowane pasowanie.|clearance"
    ],
    "Zaprojektuj próbkę dla trzpienia o zmierzonej średnicy.|Porównaj orientacje w slicerze.|Zapisz oczekiwany, ale jeszcze niepotwierdzony luz.",
    [
      "Czy ten sam luz zawsze działa dla każdego materiału?|Nie|Tak|Tylko na Macu|Skurcz i ustawienia wpływają na wynik.",
      "Co sprawdzamy przed wyborem orientacji?|Podpory, warstwy i funkcję części|Tylko wygląd widoku|Tylko nazwę pliku|Orientacja wpływa na kształt i wytrzymałość."
    ]
  ],
  [
    "6.4",
    45,
    "Zbudujesz własny wzornik pasowania i przygotujesz tabelę kompensacji wymiarów.",
    [
      "Model próbki|Fusion → Szkic XY → D → E|Narysuj prostokąt 100 × 24 mm, otwory ze środkami X=10,30,50,70,90 i Y=12.~Ustaw średnice 10; 10,2; 10,4; 10,6; 10,8 mm i wyciągnij materiał na 4 mm.~Zrób osobny trzpień Ø10 o wysokości 15 mm z fazą 0,5 mm.|Kilka wartości pozwala porównać pasowanie w jednym wydruku.|Mam płytkę z pięcioma otworami i trzpień.|Jeśli potrzebujesz mniejszego trzpienia, zmień wszystkie średnice konsekwentnie.|plate",
      "Przygotuj zapis|Tabela CAD / wydruk / pasowanie|Zrób tabelę z kolumnami średnica CAD, średnica zmierzona, różnica, odczucie pasowania i uwagi.~Dodaj oznaczenie pozycji otworów, aby nie pomylić wartości.~Przygotuj w slicerze jednolity profil i orientację dla próbki.|Porównywalne warunki ograniczają liczbę zmiennych.|Mam tabelę i przygotowany wydruk.|Nie zmieniaj jednocześnie materiału i kompensacji, gdy chcesz porównać jeden czynnik.|drawing",
      "Wyciągnij wnioski|Suwmiarka / parametry Fusion|Po wydruku zmierz otwory i trzpień, oblicz różnice od CAD.~Wybierz próbkę spełniającą funkcję połączenia.~W przyszłym projekcie użyj parametru luz dla danej pary i procesu; bez drukarki wykonaj tylko plan i podgląd.|Kompensacja jest zależna od geometrii i profilu, nie jest uniwersalną stałą.|Potrafię opisać metodę kalibracji.|Jeśli pasowanie jest nierówne, sprawdź owalność i artefakty pierwszej warstwy.|fit"
    ],
    "Przygotuj wzornik dla średnicy 8 mm.|Zapisz plan próby i kryterium swobodnego montażu.|Jeśli masz drukarkę, zmierz próbkę; inaczej odłóż test fizyczny.",
    [
      "Czy błąd otworu i trzpienia może być różny?|Tak|Nie|Tylko w STL|Różne geometrie drukują się odmiennie.",
      "Co zapisujemy oprócz wymiaru CAD?|Wymiary wydruku, profil i pasowanie|Tylko kolor|Tylko liczbę godzin|Warunki pozwalają odtworzyć wynik."
    ]
  ],
  [
    "6.5",
    50,
    "Zaprojektujesz prostą otwartą prowadnicę na kabel, dopasowaną do jego średnicy.",
    [
      "Zmierz kabel|Suwmiarka / dokumentacja|Zmierz średnicę przewodu bez ściskania izolacji i zanotuj największy odczyt.~Przykładowo d=5 mm; zaplanuj rowek 6 mm na pierwszą próbę, bez ściskania przewodu.~Sprawdź, jak duża ma być podstawa i czy kabel musi wyjmować się bez siły.|Uchwyt nie powinien niszczyć izolacji ani wymuszać ostrego zgięcia.|Mam średnicę i plan luzu.|Nie projektuj zacisku na przewód zasilający pod dużym naciskiem.|caliper",
      "Zaprojektuj rowek|Fusion → Bryła 30 × 20 × 8 → szkic górnej ściany|Utwórz prostokątną bazę 30 × 20 × 8 mm.~Na górnej ścianie narysuj prostokąt rowka o szerokości d+1 mm, długości 30 mm, wycentrowany na szerokości podstawy.~Wytnij na głębokość 4 mm, tak by zostało 4 mm dna.~Zaokrąglij dostępne krawędzie R0,8–1, jeśli geometria pozwala.|Otwarty kanał daje prosty dostęp i nie wymaga podtrzymywania górnej pokrywy.|Mam prowadnicę z otwartym kanałem.|Jeśli wycięcie nie dochodzi do końca, sprawdź pozycję i długość szkicu.|cut",
      "Sprawdź i przygotuj wariant|Pomiar / slicer|Sprawdź szerokość kanału i dno.~Ułóż część płaską podstawą na stole, sprawdź ścieżki.~Zaprojektuj wariant z dwoma równoległymi kanałami przez szyk lub osobne wycięcia, zachowując materiał między nimi.|Warianty pozwalają dopasować organizer do różnych przewodów.|Mam wersję pojedynczą i plan podwójnej.|Jeśli przewód nie mieści się w rzeczywistym wydruku, zmierz kanał i zmień luz, nie wciskaj na siłę.|fdm"
    ],
    "Zmierz własny kabel i zaprojektuj prowadnicę.|Zrób wariant dwóch kanałów.|Sprawdź orientację i, jeśli masz sprzęt, dopasowanie bez naprężeń.",
    [
      "Dlaczego mierzymy przewód delikatnie?|Aby nie zdeformować izolacji|Aby zmienić jego kolor|Aby zwiększyć średnicę|Miękkie przedmioty można łatwo ścisnąć.",
      "Co zrobić, jeśli przewód nie pasuje?|Zmierz wydruk i skoryguj luz|Wciśnij siłą|Zawsze zwiększ temperaturę|Najpierw rozpoznaj błąd dopasowania."
    ]
  ]
], [["Prusa — projektowanie pod druk 3D","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"],["Prusa — orientacja modelu","https://help.prusa3d.com/article/object-orientation_1658"]]);