registerFusionLessons([
  [
    "1.2",
    30,
    "Poznasz elementy okna Fusion i nauczysz się rozpoznawać, w jakim trybie pracujesz.",
    [
      "Znajdź obszar Projekt|Selektor obszaru roboczego w lewym górnym rogu|Otwórz pusty projekt.~Kliknij listę obszarów roboczych i wybierz Projekt.~Zwróć uwagę na kartę Bryła i panele Utwórz, Zmień oraz pozostałe panele.|Obszar roboczy decyduje, które polecenia są dostępne.|Widzę kartę Bryła i pasek poleceń.|Gdy widzisz polecenia szkicu, zakończ aktywny szkic; nie zmieniaj obszaru na Wytwarzanie.|workspace",
      "Rozpoznaj drzewo projektu|Przeglądarka po lewej|Rozwiń element główny strzałką.~Rozwiń Początek, aby zobaczyć osie i płaszczyzny.~Kliknij ikonę widoczności płaszczyzny XY, obejrzyj ją, a następnie ukryj.|Drzewo pozwala kontrolować obiekty niezależnie od widoku.|Potrafię pokazać i ukryć XY.|Jeśli przeglądarka jest zwinięta, rozwiń ją przy lewej krawędzi.|axes",
      "Znajdź historię i narzędzia widoku|Dół okna i prawy górny róg obszaru rysunku|Odszukaj oś czasu u dołu (w pustym projekcie może być pusta).~Odszukaj kostkę widoku w prawym górnym rogu.~Kliknij jej ścianę Góra, a następnie ikonę domu, aby przywrócić widok początkowy.|Oś czasu opisuje tworzenie modelu, kostka zmienia tylko kamerę.|Rozróżniam przeglądarkę, oś czasu i kostkę.|Jeżeli brak osi czasu, sprawdź tryb modelowania; nie przełączaj na bezpośredni.|timeline"
    ],
    "Pokaż i ukryj jedną płaszczyznę.|Zmień widok na Góra i wróć do domu.|Narysuj na kartce układ czterech głównych elementów interfejsu.",
    [
      "Co zmienia kostka widoku?|Kamerę|Wymiary bryły|Jednostki|Kostka nie modyfikuje geometrii.",
      "Gdzie znajdują się szkice i bryły?|W przeglądarce projektu|Wyłącznie na osi czasu|W ustawieniach konta|Drzewo projektu grupuje obiekty."
    ]
  ],
  [
    "1.3",
    30,
    "Nauczysz się poruszać kamerą bez przesuwania modelu. Najpierw przygotujesz prostą bryłę ćwiczeniową.",
    [
      "Utwórz bryłę do nawigacji|Projekt → Bryła → Utwórz → Prostopadłościan|Kliknij polecenie Prostopadłościan (możesz wyszukać przez S).~Kliknij płaszczyznę XY, a następnie punkt początku i drugi punkt.~Podaj długość 60, szerokość 40 i wysokość 20 mm w polach operacji; zatwierdź OK.~Jeśli tryb projektu wymaga komponentu, utwórz go według komunikatu programu.|Asymetryczna bryła ułatwia rozpoznawanie widoków.|Mam bryłę o różnych wymiarach.|Jeśli trudno wybrać płaszczyznę, kliknij Góra i pokaż XY w przeglądarce.|extrude",
      "Ćwicz rolkę i orbitę|Schemat myszy Fusion|Obróć rolkę do przodu i do tyłu nad bryłą.~Wciśnij rolkę i przesuń mysz w lewo i prawo.~Przytrzymaj Shift, wciśnij rolkę i przeciągnij mysz; zwolnij oba przyciski.~Powtórz każdą czynność trzy razy.|Powiększenie, przesuwanie i obrót kamery nie zmieniają wymiarów.|Potrafię wykonać wszystkie trzy ruchy.|Jeżeli przesuwasz model zamiast widoku, anuluj aktywne polecenie klawiszem Esc.|mouse",
      "Przywróć orientację|Kostka widoku → Góra / Przód / dom|Kliknij Góra, następnie Przód i prawą ścianę kostki.~Kliknij narożnik kostki, aby zobaczyć trzy ściany naraz.~Kliknij ikonę domu; naciśnij F6 lub użyj polecenia Dopasuj widok, jeśli dostępne.~Sprawdź, czy obiekt mieści się w oknie.|Standardowe widoki pomagają oceniać kierunki i wracać do modelu.|Umiem przywrócić widok po zagubieniu.|Jeżeli F6 działa jako klawisz systemowy, użyj funkcji Fn lub ikony dopasowania na pasku nawigacji.|camera"
    ],
    "Zbliż pojedynczy narożnik i ponownie pokaż cały model.|Obróć widok o około 180° i wróć do Przód.|Wyjaśnij różnicę między orbitą a poleceniem Przesuń.",
    [
      "Jak przesuwasz widok w schemacie Fusion?|Wciśniętą rolką|Lewym kliknięciem bryły|Klawiszem D|Rolka przy wciśnięciu służy do przesuwania widoku.",
      "Czy orbita przesuwa bryłę?|Nie|Tak, zawsze|Tylko w osi Z|Orbita obraca kamerę."
    ]
  ],
  [
    "1.4",
    25,
    "Rozróżnisz współrzędne, osie i trzy podstawowe płaszczyzny. Przyjmujemy Z w górę.",
    [
      "Pokaż początek|Przeglądarka → Początek|W nowym projekcie rozwiń Początek.~Pokaż osie X, Y, Z i płaszczyznę XY.~Kliknij Góra na kostce i obserwuj położenie początku.~Ukryj osie, gdy zasłaniają model.|Punkt 0,0,0 jest stałą bazą dla konstrukcji.|Rozpoznaję trzy osie i punkt początku.|Jeśli Z nie jest pionową osią w widoku domowym, sprawdź ustawienia 1.1.|axes",
      "Porównaj płaszczyzny|Bryła → Utwórz → Utwórz szkic|Kliknij Utwórz szkic, wskaż płaszczyznę XY i zauważ ustawienie kamery.~Bez rysowania kliknij Zakończ szkic.~Powtórz dla XZ i YZ, obserwując kostkę.~Usuń wyłącznie puste szkice, jeśli chcesz posprzątać projekt.|Szkic leży na wybranej płaszczyźnie; wyciągnięcie biegnie zwykle prostopadle do niej.|Wiem, na której płaszczyźnie narysować podstawę i profil boczny.|Jeśli wybrałeś ścianę istniejącej bryły, anuluj i wybierz płaszczyznę z Początek.|axes",
      "Przewiduj kierunek modelowania|Ćwiczenie na papierze|Narysuj układ XY jako stół, Z jako wysokość.~Zaznacz prostokąt podstawy 60 × 40 na XY.~Narysuj strzałkę 20 mm w kierunku +Z i przewiduj, jak powstanie bryła.|Plan płaszczyzny przed szkicowaniem ogranicza późniejsze korekty.|Umiem wskazać podstawę, przekrój i wysokość.|Nie myl osi z płaszczyzną: płaszczyzna ma dwie osie.|extrude"
    ],
    "Wskaż płaszczyznę dla przekroju bocznego XZ.|Pokaż płaszczyznę YZ.|Opisz, dlaczego na podstawę pudełka wybieramy XY.",
    [
      "Która płaszczyzna jest podstawą przy Z w górę?|XY|XZ|YZ|XY jest prostopadła do Z.",
      "Czy szkic XY ma wysokość Z?|Nie, leży na jednej płaszczyźnie|Tak, dowolną|Tylko w perspektywie|Szkic 2D nie ma grubości."
    ]
  ],
  [
    "1.5",
    20,
    "Ustawisz wygodny sposób wywoływania często używanych narzędzi, bez przeładowywania interfejsu.",
    [
      "Znajdź wyszukiwarkę|Klawisz S w obszarze rysunku|Kliknij wolne miejsce w obszarze rysunku.~Naciśnij S.~Wpisz fragment nazwy Utwórz szkic i wybierz wynik, jeśli jest dostępny.~Anuluj Esc.|Wyszukiwanie pomaga, gdy nie pamiętasz panelu.|Potrafię wyszukać narzędzie po nazwie.|Jeżeli S wpisuje znak w polu, kliknij obszar modelu i spróbuj ponownie.|workspace",
      "Poznaj skróty zależne od trybu|Szkic i Bryła|Wejdź w pusty szkic XY.~Naciśnij L, zobacz narzędzie linii i anuluj Esc.~Naciśnij D, zobacz Wymiar szkicu, anuluj i zakończ szkic.~W Bryle naciśnij E i anuluj polecenie Wyciągnięcie proste.|Skróty działają zależnie od aktywnego trybu.|Rozpoznaję S, L, D, E oraz Esc.|Jeśli skrót nie działa, użyj menu i sprawdź fokus klawiatury.|sketch",
      "Zorganizuj własne menu|Panel poleceń / menu S|Odszukaj najczęściej używane polecenia na pasku.~Jeśli menu polecenia oferuje przypięcie do paska lub skrótu, przypnij wyłącznie jedno narzędzie.~Zapisz w notatkach cztery poznane skróty i ich działanie.|Mniejsza liczba ulubionych poleceń jest łatwiejsza do opanowania.|Mam krótką własną ściągę.|Nie zmieniaj skrótów systemowych macOS; jeśli przypięcia nie ma, pomiń je.|workspace"
    ],
    "Wywołaj szkic przez S.|Wywołaj linię i wymiar w szkicu.|Zakończ wszystkie polecenia Esc.",
    [
      "Co robi S w obszarze modelowania?|Otwiera wyszukiwanie/skrót poleceń|Zawsze zapisuje plik|Usuwa bryłę|To skrót menu poleceń.",
      "Kiedy stosujemy D?|W aktywnym szkicu do wymiarowania|Do obracania widoku|Do usuwania komponentów|D wywołuje Wymiar szkicu."
    ]
  ],
  [
    "1.6",
    30,
    "Nauczysz się wybierać dokładnie ten typ obiektu, którego potrzebujesz: ścianę, krawędź, punkt lub bryłę.",
    [
      "Porównaj typy zaznaczenia|Projekt → Bryła; model z 1.3|Otwórz model ćwiczeniowy 60 × 40 × 20.~Najedź na dużą ścianę i kliknij lewym przyciskiem; obserwuj podświetlenie.~Kliknij poza modelem i wybierz krawędź, potem narożnik.~Zwróć uwagę, że polecenia wymagają różnych typów wyboru.|Błędny typ zaznaczenia jest częstą przyczyną niedostępnych poleceń.|Rozpoznaję ścianę, krawędź i wierzchołek.|Jeśli zaznaczenie przeskakuje, przybliż fragment rolką.|selection",
      "Zobacz wybór przez drzewo|Przeglądarka → Bryły|Rozwiń folder Bryły.~Kliknij nazwę bryły i obserwuj zaznaczenie całego obiektu.~Wyłącz widoczność ikoną oka i przywróć ją.~Kliknij prawym przyciskiem bryłę, obejrzyj menu i zamknij Esc.|Drzewo jest wygodniejsze, gdy kilka obiektów nakłada się na siebie.|Umiem wybrać oraz ukryć całą bryłę.|Ukrycie nie jest usunięciem; włącz ponownie widoczność.|workspace",
      "Użyj wyboru w trudnym miejscu|Menu Zaznacz / menu kontekstowe|Przybliż narożnik, gdzie spotykają się trzy krawędzie.~Przytrzymaj lewy przycisk nad nakładającymi się obiektami, jeśli pojawi się lista wyboru; wybierz oczekiwaną krawędź.~Jeżeli dostępne, sprawdź filtry zaznaczenia w panelu Zaznacz, a potem przywróć wszystkie.~Kliknij poza modelem.|Selektywne wybieranie zapobiega przypadkowym zmianom.|Wiem, jak sprawdzić, co zostało zaznaczone.|Nie zmieniaj geometrii podczas ćwiczenia; Esc kończy polecenie.|selection"
    ],
    "Zaznacz dwie różne ściany kolejno.|Wybierz bryłę przez przeglądarkę.|Ukryj bryłę i pokaż ją ponownie.",
    [
      "Co oznacza ukrycie bryły?|Zmianę widoczności|Usunięcie modelu|Zmniejszenie wymiarów|Ukryta bryła pozostaje w projekcie.",
      "Dlaczego narzędzie Zaokrąglenie może nie przyjąć ściany?|Zwykle wymaga odpowiedniej krawędzi|Mysz jest za wolna|Jednostki są błędne|Polecenie ma określone typy selekcji."
    ]
  ],
  [
    "1.7",
    25,
    "Sprawdzisz samodzielnie, czy potrafisz obsługiwać obszar roboczy, zanim rozpoczniemy szkicowanie.",
    [
      "Przygotuj pusty projekt|Projekt → Bryła|Utwórz nowy projekt.~Sprawdź jednostkę mm w ustawieniach dokumentu.~Pokaż XY i wybierz widok Góra.~Przywróć widok domowy.|Powtarzalny start eliminuje błędy ustawień.|Mam mm i widzę początek.|Jeśli jednostki są inne, wróć do lekcji 1.1.|axes",
      "Zbuduj i obejrzyj obiekt|Utwórz → Prostopadłościan|Wykonaj prostopadłościan 50 × 30 × 15 mm jak w 1.3.~Wybierz Przód, Góra i narożnik kostki.~Przesuń, powiększ i obróć widok.~W drzewie pokaż i ukryj bryłę.|Celowo powtarzasz najczęstsze ruchy.|Umiem wykonać ćwiczenie bez cofania do instrukcji.|Jeśli zgubisz obiekt, użyj Dopasuj widok lub domu kostki.|extrude",
      "Sprawdź i zapisz trudności|Przeglądarka / oś czasu / notatki|Wskaż element bryły w przeglądarce.~Wskaż operację tworzenia na osi czasu bez edycji.~Zanotuj jeden skrót i jedną trudność, jeśli wystąpiła.|Rozpoznawanie historii i obiektów przygotowuje do modelowania.|Potrafię wskazać przeglądarkę i oś czasu.|Jeżeli historia jest niewidoczna, nie zmieniaj trybu bez sprawdzenia preferencji.|timeline"
    ],
    "Powtórz ćwiczenie z bryłą 70 × 25 × 10.|Zrób zrzut widoku z przeglądarką i osią czasu.|Upewnij się, że nie pozostało aktywne polecenie.",
    [
      "Który klawisz anuluje aktywne polecenie?|Esc|D|L|Esc kończy/anuluje narzędzie.",
      "Gdzie sprawdzisz historię operacji?|Na osi czasu|Na kostce widoku|Na rolce myszy|Oś czasu pokazuje operacje."
    ]
  ]
]);