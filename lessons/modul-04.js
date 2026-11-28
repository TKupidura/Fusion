registerFusionLessons([
  [
    "4.1",
    35,
    "Zamienisz szkic w bryłę o określonej grubości.",
    [
      "Przygotuj profil|Projekt → Szkic XY → Zakończ szkic|Otwórz płytkę z 2.10 lub narysuj prostokąt 60 × 40 z otworem Ø10 w środku.~Sprawdź, czy wnętrze jest zamknięte i czy wszystkie wymiary się zgadzają.~Kliknij Zakończ szkic.|Bryła powstaje z obszaru, nie z dowolnej pojedynczej krawędzi.|Widzę zamknięty profil.|Brak wypełnienia: wróć do 2.7.|profile",
      "Wyciągnij materiał|Bryła → Utwórz → Wyciągnięcie proste (E)|Naciśnij E i kliknij obszar prostokąta poza otworem.~Wybierz kierunek jednostronny, odległość 4 mm, operację Nowa bryła.~Sprawdź podgląd; kliknij OK.|Odległość określa grubość, a wybrany profil zachowuje otwór.|Płytka ma 4 mm grubości.|Gdy wypełniasz otwór, usuń z selekcji profil jego wnętrza.|extrude",
      "Zmień grubość|Oś czasu → Edytuj element|Kliknij prawym przyciskiem operację wyciągnięcia i wybierz edycję.~Zmień odległość na 6 mm, zatwierdź.~Sprawdź w narzędziu Pomiar odległość równoległych ścian i wróć do 4 mm.|Historia umożliwia zmianę bez przebudowy szkicu.|Umiem edytować grubość.|Jeśli wybrano szkic zamiast operacji, anuluj i wybierz ikonę wyciągnięcia.|timeline"
    ],
    "Wykonaj bryłę z własnego szkicu 3.7.|Wyciągnij próbkę z 3.6 na 4 mm.|Sprawdź grubość i otwory.",
    [
      "Co wybierasz w E?|Obszar profilu|Punkt środka|Kostkę widoku|Profil określa materiał.",
      "Jak zmienić grubość po wykonaniu bryły?|Edytować operację wyciągnięcia|Zmienić widok|Przesunąć oś|Odległość jest parametrem operacji."
    ]
  ],
  [
    "4.2",
    40,
    "Nauczysz się usuwać materiał i tworzyć otwory o kontrolowanej głębokości.",
    [
      "Przygotuj podstawę|Szkic XY → E|Utwórz prostokąt 60 × 40 mm od początku, wyciągnij na 12 mm jako nową bryłę.~Kliknij górną ścianę i Utwórz szkic.~Narysuj okrąg Ø10 w położeniu X=15,Y=20, względem bazy (w razie potrzeby rzutuj krawędzie).|Szkic na ścianie daje odniesienie do jej powierzchni.|Mam okrąg na górnej ścianie.|Jeśli rysujesz wewnątrz bryły, sprawdź wybraną płaszczyznę.|profile",
      "Wytnij otwór|Zakończ szkic → E|Kliknij wnętrze okręgu, ustaw kierunek do wnętrza bryły.~Wybierz operację Wytnij i typ zasięgu Na wylot (jeśli dostępny), albo odległość większą niż 12 mm w odpowiednim kierunku.~Zatwierdź.|Wycięcie odejmuje objętość z istniejącej bryły.|Widzę otwór przelotowy.|Jeśli program tworzy nową bryłę, odwróć kierunek i wybierz Wytnij.|cut",
      "Otwór nieprzelotowy|Bryła → Utwórz → Otwór (wyszukaj S)|Kliknij górną ścianę, ustaw położenie otworu zgodnie z monitami, z dala od pierwszego.~Wybierz prosty otwór Ø6 i głębokość 5 mm, nie Na wylot.~Sprawdź podgląd przekroju i zatwierdź; zweryfikuj, że dno pozostaje.|Otwór można opisać parametrami bez osobnego wyciągnięcia.|Mam dwa różne otwory.|Jeśli położenie jest przypadkowe, utwórz punkt w szkicu i użyj go do lokalizacji otworu.|section"
    ],
    "Zaprojektuj płytkę 80 × 50 × 10.|Wykonaj otwór Ø8 na wylot i drugi Ø6 głębokości 4.|Sprawdź je w przekroju.",
    [
      "Która operacja usuwa materiał?|Wytnij|Nowa bryła|Przesuń|Wytnij odejmuje objętość.",
      "Co określa Na wylot?|Cięcie przez całą odpowiednią bryłę|Otwór o 1 mm głębokości|Zmianę kamery|Zasięg przechodzi przez materiał."
    ]
  ],
  [
    "4.3",
    35,
    "Odróżnisz zaokrąglenie od fazy i wykorzystasz je na krawędziach.",
    [
      "Zaokrąglij|Bryła → Zmień → Zaokrąglenie|Utwórz prostopadłościan 60 × 40 × 10 mm.~Uruchom Zaokrąglenie; kliknij cztery pionowe krawędzie, obserwując selekcję.~Wpisz promień 3 mm i zatwierdź.|Promień zastępuje ostrą krawędź łagodnym przejściem.|Cztery naroża mają R3.|Gdy promień nie mieści się w geometrii, zmniejsz go i sprawdź zaznaczenie.|fillet",
      "Fazuj|Bryła → Zmień → Fazowanie|Wybierz górną zewnętrzną krawędź obwodu (łańcuch, jeśli dostępny).~Wybierz fazę równych odległości 0,8 mm i zatwierdź.~Obróć bryłę; porównaj płaską fazę z łukowym narożem.|Faza daje płaskie ścięcie, np. ułatwia wsuwanie części.|Widzę fazę na górze.|Jeśli zaznaczono niechciane krawędzie, usuń je z wyboru przed OK.|fillet",
      "Sprawdź kolejność|Oś czasu|Edytuj R3 na R5 i zobacz, czy faza przeliczy się poprawnie.~Jeśli pojawi się błąd, cofnij i zmniejsz promień.~Zanotuj, dlaczego detale krawędzi zwykle tworzymy po głównym kształcie.|Zmiana wcześniejszej geometrii może zmienić krawędzie późniejszej operacji.|Wiem, jak testować zmianę promienia.|Nie kasuj całej bryły z powodu jednej nieudanej fazy.|timeline"
    ],
    "Zrób płytkę 40 × 30 × 5 z R2 i fazą 0,5.|Porównaj wygląd w widoku z góry.|Sprawdź, czy płytka zachowuje główne wymiary.",
    [
      "Czym jest faza?|Płaskim ścięciem|Otworem|Promieniem łuku|Faza tworzy płaską powierzchnię.",
      "Dlaczego zaokrąglenie może się nie udać?|Promień jest za duży lub geometria nie pozwala|Brak koloru|Zły skrót macOS|Operacja musi mieścić się w bryle."
    ]
  ],
  [
    "4.4",
    35,
    "Zaplanujesz pierwszy model pod druk i sprawdzisz jego orientację w slicerze.",
    [
      "Plan|Kartka → widok XY|Wybierz prosty dystans Ø20 z otworem Ø6 i wysokością 8 mm.~Narysuj dwa współśrodkowe okręgi i zaznacz płaską podstawę.~Ustal, że oś otworu będzie równoległa do Z.|Płaskie oparcie ogranicza potrzebę podpór.|Mam szkic koncepcji.|Nie orientuj modelu tylko ze względu na estetykę widoku.|profile",
      "Model|Szkic XY → okręgi → E|Narysuj okręgi od początku Ø20 i Ø6, zakończ szkic.~Wyciągnij pierścień na 8 mm jako nową bryłę.~Fazuj górną krawędź otworu o 0,5 mm.|Proste operacje dają przewidywalną geometrię.|Dystans ma 20 × 8 mm i otwór Ø6.|Jeśli wybrałeś oba profile, edytuj operację i usuń środkowy.|extrude",
      "Podgląd wydruku|Zapisz jako siatkę → slicer|W drzewie kliknij bryłę prawym przyciskiem, wybierz Zapisz jako siatkę, jeśli dostępne; ustaw 3MF lub STL i mm.~Otwórz w slicerze z przykładowym profilem drukarki FDM; nie uruchamiaj rzeczywistego druku bez właściwego profilu.~Umieść płaską ścianę na stole i obejrzyj warstwy po pocięciu.|Podgląd pokazuje, czy geometria jest drukowalna w danej orientacji.|Widzę pierścień z otworem w warstwach.|Gdy rozmiar jest zły, sprawdź mm i jednostkę pliku; STL sam nie zapisuje jednostek.|fdm"
    ],
    "Wykonaj wariant Ø30, otwór Ø10, wysokość 5.|Porównaj podgląd ułożenia pionowego i na boku.|Zanotuj, czy potrzebne byłyby podpory.",
    [
      "Jakiego formatu użyjesz do druku?|3MF lub STL|PNG|DOCX|Slicer potrzebuje geometrii siatki.",
      "Co sprawdzić, jeśli model ma złą skalę?|Jednostki i rzeczywiste wymiary|Kolor tła|Liczbę zakładek|STL nie niesie jednostki."
    ]
  ],
  [
    "4.5",
    45,
    "Zaprojektujesz prosty brelok z otworem i napisem oraz samodzielny wariant.",
    [
      "Obrys|Szkic XY → D|Narysuj prostokąt 60 × 25 mm od początku.~Dodaj okrąg Ø5, środek X=7,Y=12,5 mm.~Zakończ szkic, wyciągnij obszar bez otworu na 4 mm.~Zaokrąglij pionowe narożniki R3.|Otwór i zaokrąglenia muszą pozostawiać odpowiednio dużo materiału.|Brelok ma jeden otwór i R3.|Jeśli zaokrąglenie dochodzi do otworu, zmniejsz R lub przesuń otwór.|plate",
      "Napis|Górna ściana → Utwórz szkic → Tekst|Uruchom Tekst w szkicu.~Wskaż obszar poza otworem, wpisz krótki napis i ustaw wysokość około 8 mm; wybierz prostą czcionkę.~Zakończ szkic; E, wybierz profile tekstu, odległość 0,8 mm, operacja Połącz, jeśli napis dotyka bryły.|Wypukły napis musi być wystarczająco szeroki dla ścieżek dyszy.|Napis jest połączony z brelokiem.|Jeśli tekst nie tworzy poprawnych profili, użyj prostszej czcionki lub większych liter.|extrude",
      "Kontrola|Pomiar / slicer|Sprawdź obrys, grubość i minimalny materiał przy otworze.~Zapisz bryłę jako siatkę i sprawdź w slicerze cienkie litery.~Jeśli ścieżki znikają, zwiększ grubość kreski lub rozmiar tekstu.~Przygotuj drugą wersję z innym napisem.|Slicer pomaga wykryć cechy mniejsze niż możliwości druku.|Model jest zamknięty, tekst czytelny w podglądzie.|Nie zakładaj, że każdy font będzie dobrze drukowalny.|fdm"
    ],
    "Zaprojektuj brelok 50 × 30 mm z własnym napisem.|Sprawdź otwór Ø6 i zachowany materiał.|Porównaj wariant wypukły z wklęsłym.",
    [
      "Dlaczego sprawdzamy tekst w slicerze?|Cienkie kreski mogą zniknąć|Zawsze zmienia kolor CAD|Slicer ustala wiązania|Druk ma ograniczoną szerokość ścieżki.",
      "Co zrobić, gdy napis jest osobną bryłą?|Sprawdzić kontakt z bazą i operację Połącz|Zmienić kamerę|Usunąć otwór|Napis powinien fizycznie łączyć się z bazą."
    ]
  ]
], [["Autodesk — tworzenie brył","https://help.autodesk.com/cloudhelp/PLK/Fusion-Assemble/files/GUID-4A0FC166-2FBE-47AE-8F87-52178B05441F.htm"],["Prusa — projektowanie FDM","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"]]);