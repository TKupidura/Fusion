registerFusionLessons([
  [
    "12.1",
    45,
    "Zrozumiesz, jak obciążenie wpływa na kształt części i wybór orientacji druku.",
    [
      "Określ siły|Papier → schemat obciążenia|Wybierz niewielki wspornik do lekkiego przedmiotu, narysuj widok boczny.~Zaznacz miejsce przyłożenia siły, mocowanie i kierunek działania obciążenia.~Porównaj krótki i długi wysięg; przy tej samej sile dłuższe ramię zwiększa moment u mocowania.|Kształt i kierunek sił określają obszary wymagające materiału.|Mam prosty schemat obciążenia.|Nie używaj ćwiczenia jako obliczenia bezpiecznej nośności.|strength",
      "Zaprojektuj dwa warianty|Fusion → E / Zaokrąglenie / żebro|Utwórz wspornik L z lekcji 8.5, zachowaj wariant bez żebra.~Dodaj żebro i łagodny promień przy narożu w drugim wariancie.~Sprawdź, czy wzmocnienie nie blokuje montażu.~Porównaj objętość w właściwościach bryły, jeśli dostępne.|Wzmocnienia lokalne mogą być bardziej wydajne od zwiększania całej grubości.|Mam dwa porównywalne warianty.|Nie zakładaj proporcjonalnego wzrostu nośności do ilości materiału.|strength",
      "Próba|Slicer / kontrolowany test|Przygotuj oba warianty w tej samej orientacji i materiale.~Jeśli drukujesz, testuj delikatnie stopniowo, poza użytkowaniem urządzenia; przerwij przy odkształceniu lub pęknięciu.~Zapisz różnice. Bez sprzętu przygotuj wyłącznie plan testu.|Projekt użytkowy musi być oceniany w realnym procesie wytwarzania.|Mam zapis warunków porównania.|Nie wykonuj testów nad ludźmi, cennym sprzętem ani pod dużymi obciążeniami.|fdm"
    ],
    "Narysuj kierunki sił dla uchwytu na lekką szczotkę.|Porównaj dwa warianty wspornika.|Zapisz plan bezpiecznego testu.",
    [
      "Co rośnie przy większym ramieniu tej samej siły?|Moment przy mocowaniu|Średnica dyszy|Dokładność szkicu|Moment zależy od ramienia i siły.",
      "Czy sam model CAD potwierdza nośność wydruku?|Nie|Tak|Tylko w Fusion|Potrzebne są dane materiałowe i badania."
    ]
  ],
  [
    "12.2",
    40,
    "Nauczysz się kontrolować cienkie miejsca, domknięcie i poprawność geometrii.",
    [
      "Sprawdź bryły|Przeglądarka / właściwości|Otwórz obudowę z 9.6.~Sprawdź liczbę brył i czy są bryłami pełnymi, nie powierzchniami.~Ukryj po kolei korpus i pokrywę, sprawdź połączenie ich elementów.|Przed eksportem musisz wiedzieć, które obiekty są osobnymi częściami.|Mam dwie poprawne bryły.|Jeśli element jest osobną niechcianą bryłą, sprawdź jego kontakt z bazą.|combine",
      "Sprawdź przekrój|Sprawdź → Analiza przekroju / Pomiar|Przejdź przez naroże, kołnierz i wycięcie.~Zmierz najmniejsze grubości w miejscach funkcjonalnych, zwłaszcza przy otworach i gniazdach.~Jeśli brakuje materiału, zmień szkic lub grubość, nie sam wygląd modelu.|Minimalna grubość może występować lokalnie, poza głównym obrysem.|Mam listę miejsc i wymiarów.|Jeśli nie możesz kliknąć właściwej powierzchni, ukryj pozostałe komponenty.|section",
      "Sprawdź ścieżki|Zapisz jako siatkę → slicer|Wczytaj części osobno, potnij z właściwym profilem.~Przejrzyj pierwszą warstwę, ściany, otwory, okolice detali i końcową warstwę.~Sprawdź ostrzeżenia o siatce i znikających elementach; w razie potrzeby wróć do modelu.|Poprawna bryła CAD może zawierać detale, których drukarka nie odtworzy.|Mam podgląd bez niezamierzonych braków.|Nie naprawiaj automatycznie siatki bez sprawdzenia, co zmieniło się w geometrii.|fdm"
    ],
    "Skontroluj pojemnik oraz redukcję.|Zapisz trzy minimalne grubości.|Oceń podgląd ścieżek obu części.",
    [
      "Czy zamknięta bryła gwarantuje wydruk każdej cienkiej ściany?|Nie|Tak|Tylko w STL|Slicer musi wygenerować ścieżki.",
      "Co zrobić z lokalnie zbyt cienką ścianką?|Poprawić geometrię i ponownie zweryfikować|Powiększyć widok|Zmienić nazwę|Grubość jest cechą modelu."
    ]
  ],
  [
    "12.3",
    45,
    "Porównasz wpływ kierunku warstw, ostrych narożników i otworów na konstrukcję.",
    [
      "Warstwy i obciążenie|Slicer → podgląd warstw|Wykonaj próbkę w kształcie belki 60 × 12 × 5 mm.~Potnij płasko, a potem ustaw dłuższą osią pionowo i potnij ponownie.~Na schemacie zaznacz kierunek warstw i przewidywane zginanie.|Wydruki FDM często mają różne właściwości wzdłuż i w poprzek warstw.|Rozumiem różnicę orientacji.|Nie przyjmuj, że każdy wydruk pęknie w identyczny sposób; zależy od materiału i profilu.|strength",
      "Łagodne naroża|Fusion → szkic / Zaokrąglenie|Zbuduj dwie próbki z przewężeniem: w jednej ostry stopień, w drugiej przejście z R3.~Zachowaj tę samą minimalną szerokość i grubość.~Porównaj przekroje i kierunki obciążenia.|Ostre zmiany przekroju mogą zwiększać koncentrację naprężeń.|Mam dwa porównywalne kształty.|Zaokrąglenie nie powinno naruszyć wymiarów pasowania.|fillet",
      "Kontroluj otwory i wzmocnienia|Pomiar / slicer|Sprawdź odległość otworu od krawędzi i materiał wokół niego.~Rozważ pogrubienie lokalne, żebro lub zmianę orientacji.~Zapisz plan łagodnej próby porównawczej na niekrytycznych elementach.|Geometria, materiał i proces działają łącznie.|Mam uzasadniony wariant konstrukcji.|Nie obliczaj bezpiecznej nośności wyłącznie z ogólnych reguł.|strength"
    ],
    "Porównaj dwie orientacje belki.|Dodaj promień w przewężeniu.|Zapisz spodziewane miejsce pęknięcia jako hipotezę.",
    [
      "Co oznacza anizotropia?|Właściwości zależą od kierunku|Każdy wymiar jest identyczny|Model nie ma historii|Warstwy mogą dawać różne właściwości kierunkowe.",
      "Dlaczego unikamy ostrego przejścia przekroju?|Może zwiększać koncentrację naprężeń|Zawsze zmienia jednostki|Uniemożliwia obrót kamery|Łagodne przejście bywa korzystne."
    ]
  ],
  [
    "12.4",
    45,
    "Nauczysz się dzielić modele na drukowalne części i ograniczać podpory.",
    [
      "Porównaj wariant|Slicer → podpory|Wczytaj model z wystającą półką z 6.2.~Porównaj położenie na podstawie i na boku.~Zapisz szacowane podpory, czas i powierzchnie wymagające dobrego wykończenia.|Optymalna orientacja zależy od funkcji, warstw i jakości powierzchni.|Mam porównanie dwóch orientacji.|Nie wybieraj wyłącznie najkrótszego czasu, jeśli pogarsza funkcję części.|support",
      "Podziel model|Konstrukcja → płaszczyzna → Podziel bryłę|Otwórz kopię modelu z nawisem.~Wybierz płaszczyznę rozdzielającą wystającą część od podstawy, wykonaj Podziel bryłę.~Zaprojektuj prosty kołek ustalający lub prowadnicę z luzem próbnym, aby elementy można było złożyć.~Sprawdź, że każdą część można ułożyć płasko.|Podział może umożliwić lepsze ułożenie i łatwiejszy druk.|Mam dwie części i sposób montażu.|Nie dziel w miejscu wymagającym nieprzerwanej wytrzymałości bez analizy i testów.|combine",
      "Oceń cały proces|Slicer / karta decyzji|Wyeksportuj obie części oddzielnie i porównaj zużycie podpór z wariantem jednoczęściowym.~Uwzględnij dodatkowy czas montażu i próbę pasowania.~Wybierz wariant na podstawie funkcji i wykonalności.|Oszczędność filamentu nie zawsze uzasadnia dodatkowe połączenia.|Mam uzasadnioną decyzję.|Jeśli połączenie jest niedostępne po złożeniu, zmień kolejność montażu.|slide"
    ],
    "Wybierz model wymagający podpór.|Przygotuj dwa warianty orientacji oraz wariant dzielony.|Porównaj zalety i wady.",
    [
      "Kiedy podział jest korzystny?|Gdy poprawia drukowalność i montaż pozostaje możliwy|Zawsze bez wyjątku|Tylko w dokumentacji|Podział ma kompromisy.",
      "Co uwzględnić oprócz podpór?|Funkcję, wytrzymałość i montaż|Tylko kolor filamentu|Wyłącznie liczbę plików|Wybór dotyczy całego procesu."
    ]
  ],
  [
    "12.5",
    40,
    "Przygotujesz poprawny plik siatki i sprawdzisz go przed drukiem.",
    [
      "Eksport jednej części|Przeglądarka → prawy przycisk bryły → Zapisz jako siatkę|Wybierz wyłącznie przeznaczoną do druku bryłę lub komponent.~Wybierz 3MF, jeśli dostępny, albo STL; ustaw mm oraz odpowiednie uszczegółowienie siatki.~Zapisz plik bez dołączania modeli referencyjnych.|Siatka aproksymuje krzywe; dokładność eksportu wpływa na gładkość.|Mam osobny plik części.|Jeśli plik jest zbyt duży, zmień uszczegółowienie bez utraty istotnych detali.|mesh",
      "Ustaw profil|Slicer → dodaj model / profil drukarki|Wczytaj plik i sprawdź rozmiary w mm względem CAD.~Wybierz profil konkretnej drukarki, dyszy i materiału; jeśli brak urządzenia, używaj profilu wyłącznie do nauki.~Ustaw orientację i potnij model.|3MF może przechowywać jednostki, STL sam ich nie zapisuje.|Model ma poprawną skalę i mieści się na stole.|Nie eksportuj G-code z niewłaściwego profilu do drukarki.|fdm",
      "Kontrola warstw|Slicer → podgląd|Obejrzyj pierwszą warstwę, podpory, otwory, ściany i górne powierzchnie.~Sprawdź ewentualne komunikaty o błędach siatki i brakujących ścieżkach.~Zapisz profil oraz wersję modelu do późniejszego porównania.|Podgląd warstw jest ostatnią kontrolą cyfrową przed drukiem.|Mam sprawdzony podgląd i zapis konfiguracji.|Nie wysyłaj pliku do druku, jeśli geometria lub profil są niepoprawne.|fdm"
    ],
    "Wyeksportuj korpus i pokrywę osobno.|Porównaj rozmiar CAD i w slicerze.|Sprawdź warstwy oraz podpory.",
    [
      "Co eksportuje STL?|Trójkątną siatkę powierzchniową|Parametry i historię CAD|Gotowy G-code|STL jest geometrią, nie instrukcją drukarki.",
      "Co robi slicer?|Przekształca model w warstwy i ścieżki|Wiąże szkic|Mierzy suwmiarką|Profil drukarki określa ścieżki."
    ]
  ],
  [
    "12.6",
    45,
    "Nauczysz się odróżniać błędy konstrukcji od problemów procesu drukowania.",
    [
      "Rozpoznaj objawy|Zdjęcie wydruku / podgląd|Zidentyfikuj przykładowe problemy: odklejenie naroża, słabe połączenie warstw, zanik cienkiej ścianki i niewłaściwy otwór.~Dla każdego zapisz, czy możliwa przyczyna dotyczy geometrii, orientacji, materiału czy ustawień.~Nie przypisuj jednej przyczyny bez weryfikacji.|Ten sam objaw może wynikać z różnych problemów.|Mam listę hipotez.|Jeżeli nie masz wydruku, analizuj przypadki hipotetyczne i nie zapisuj ich jako obserwacji.|fdm",
      "Zmieniaj jeden czynnik|Plan testów|Wybierz jedną wadę, np. zbyt ciasny otwór.~Sprawdź wymiar CAD i zmierz wydruk, jeśli istnieje.~Przygotuj nową próbkę z jedną zmianą, np. luzem; pozostaw profil bez zmian.~Porównaj wyniki.|Zmiana wielu czynników naraz utrudnia rozpoznanie przyczyny.|Mam powtarzalny plan próby.|Nie zwiększaj temperatury lub prędkości poza zakres zaleceń producenta bez uzasadnienia.|fit",
      "Udokumentuj poprawkę|Fusion → parametry / notatki|Zapisz numer wersji, przyczynę, zmianę i wynik.~Wróć do CAD, jeśli problem jest geometryczny; do profilu, jeśli dotyczy procesu.~Po poprawce ponownie obejrzyj warstwy i wykonaj test fizyczny, gdy dostępny.|Iteracje powinny prowadzić do mierzalnej poprawy.|Mam kartę błędu i poprawki.|Nie deklaruj, że problem rozwiązano, jeśli nie wykonano ponownego testu.|timeline"
    ],
    "Przygotuj kartę błędu dla otworu zbyt małego o 0,3 mm.|Zaproponuj pojedynczą zmianę.|Ustal kryterium udanej próby.",
    [
      "Dlaczego zmieniamy jeden czynnik naraz?|Łatwiej ustalić wpływ zmiany|Aby ukryć historię|Aby drukować bez profilu|Porównanie staje się bardziej miarodajne.",
      "Kiedy można potwierdzić poprawę fizyczną?|Po ponownym pomiarze i teście|Po zmianie nazwy modelu|Po samym obróceniu kamery|Weryfikacja wymaga obserwacji."
    ]
  ]
], [["Prusa — projektowanie FDM","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"],["Autodesk — ograniczenia licencji osobistej","https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Fusion-360-Free-License-Changes.html"]]);