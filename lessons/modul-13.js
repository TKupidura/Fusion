registerFusionLessons([
  [
    "13.1",
    35,
    "Nauczysz się czytać rzuty i podstawowe symbole rysunku technicznego.",
    [
      "Rozpoznaj rzuty|Rysunek płytki|Obejrzyj schemat: widok z góry pokazuje obrys i otwory, widok z przodu pokazuje szerokość i grubość, bok głębokość i grubość.~Zidentyfikuj wspólne krawędzie między rzutami.~Sprawdź oznaczenie sposobu rzutowania, jeśli występuje.|Rzuty pokazują różne kierunki bez perspektywy.|Umiem powiązać trzy widoki.|Nie odczytuj wymiarów wyłącznie ze skali wydrukowanego obrazka.|drawing",
      "Symbole|Ø / R / linie osiowe|Odczytaj Ø6 jako średnicę 6 mm, R3 jako promień 3 mm.~Rozpoznaj linie osiowe i linie ukryte (typ linii zależy od normy i rysunku).~Zidentyfikuj wymiary ogólne oraz montażowe.|Symbole pozwalają opisać geometrię bez długich podpisów.|Rozróżniam średnicę i promień.|Nie myl R6 z Ø6.|dimension",
      "Porównaj w Fusion|Kostka widoku → Góra / Przód / Bok|Otwórz płytkę z 4.1.~Kliknij kolejne ściany kostki, porównaj z rysunkiem.~Zapisz, który rzut najlepiej pokazuje otwory i który grubość.|Łączenie rzutów pomaga odtworzyć przestrzenny kształt.|Potrafię powiązać rysunek i model.|Przy innym układzie orientacji sprawdź osie, nie zgaduj nazw widoków.|camera"
    ],
    "Narysuj trzy rzuty dystansu Ø20/Ø6 × 8.|Oznacz średnice i grubość.|Porównaj z modelem.",
    [
      "Co oznacza Ø10?|Średnicę 10 mm|Promień 10 mm|Długość 20 mm|Ø oznacza średnicę.",
      "Czy można polegać na rozmiarze obrazka na monitorze?|Nie|Tak|Tylko w widoku domowym|Stosuj podane wymiary."
    ]
  ],
  [
    "13.2",
    40,
    "Zrozumiesz przekrój i odczytasz wnętrze, które nie jest widoczne na rzucie zewnętrznym.",
    [
      "Przygotuj obiekt|Fusion → bryła z otworami 4.2|Otwórz płytkę z otworem przelotowym i nieprzelotowym.~Obejrzyj Góra, zauważ że oba otwory są okręgami.~Zapisz, czego nie da się ustalić z samego widoku z góry.|Rzut nie zawsze ujawnia głębokość wnęki.|Wiem, które dane wymagają przekroju.|Nie zakładaj, że każdy okrąg oznacza otwór na wylot.|plate",
      "Przekrój|Sprawdź → Analiza przekroju|Utwórz przekrój przez osie otworów, np. płaszczyzną XZ odsuniętą do Y środków.~Sprawdź dno otworu ślepego i otwór przelotowy.~Narysuj ręcznie przekrój z kreskowaniem materiału oraz wymiarami głębokości.|Przekrój pokazuje materiał na płaszczyźnie cięcia i istotną geometrię.|Potrafię rozróżnić oba otwory.|Jeśli płaszczyzna nie przechodzi przez środki, przesuń ją do odpowiedniej pozycji.|section",
      "Detal|Rysunek pomocniczy|Wybierz małą fazę lub gniazdo, narysuj powiększony fragment i oznacz właściwą skalę.|Powiększony detal ułatwia czytanie małych wymiarów bez zgadywania.|Mam opis detalu.|Wymiar na rysunku jest wartością rzeczywistą, nie wartością powiększoną.|drawing"
    ],
    "Narysuj przekrój przez pokrywę i pojemnik.|Oznacz grubość ścian i szczelinę.|Wykonaj detal fazy.",
    [
      "Co oznacza kreskowanie przekroju?|Materiał przecięty płaszczyzną|Pustą przestrzeń|Kolor filamentu|Kreskowanie pomaga odróżnić materiał od wnęk.",
      "Czy otwór widoczny jako okrąg zawsze jest przelotowy?|Nie|Tak|Tylko dla Ø6|Potrzebny jest opis lub przekrój."
    ]
  ],
  [
    "13.3",
    40,
    "Stworzysz jednoznaczny zestaw wymiarów wykonawczych bez nadmiarowych sprzecznych danych.",
    [
      "Zdefiniuj bazy|Rysunek płytki 100 × 60|Wybierz lewą i dolną krawędź jako bazy, podaj wymiary ogólne.~Umieść otwory Ø6 z położeniem środków X=10,90, Y=10,50.~Podaj grubość 4 mm na bocznym widoku.~Nie powtarzaj tych samych wymiarów w kilku miejscach jako niezależnych wymagań.|Wymiary powinny jednoznacznie opisywać kształt i położenie.|Rysunek pozwala odtworzyć płytkę.|Jeżeli wymiar jest wyliczalny, oznacz go jako pomocniczy, jeśli chcesz go dodać.|dimension",
      "Ustal tolerancję|Tabela wymiarów|Wybierz krytyczny otwór i określ, jaki luz ma zapewnić dla znanego trzpienia.~Zapisz wymiar CAD i dopuszczalny zakres rzeczywistego wyniku (przykładowe wartości dopiero po próbie).~Rozróżnij tolerancję wymiaru od luzu pomiędzy częściami.|Tolerancja to dopuszczalne odchylenie, luz to różnica rozmiarów.|Mam oddzielne wymagania.|Nie stosuj tolerancji, których nie potrafisz zweryfikować.|fit",
      "Sprawdź kompletność|Rysunek → kontrola|Poproś siebie o odtworzenie modelu wyłącznie z danych rysunku, bez patrzenia na wcześniejszy CAD.~Wypisz brakujące informacje: położenie otworów, głębokość, materiał lub funkcja.~Uzupełnij wyłącznie niezbędne dane.|Dobra dokumentacja eliminuje domysły.|Rysunek opisuje wszystkie istotne cechy.|Nie traktuj grafiki bez wymiarów jako dokumentacji wykonawczej.|drawing"
    ],
    "Zwymiaruj własną płytkę z otworami.|Oznacz wymiary krytyczne dla montażu.|Sprawdź, czy da się ją odtworzyć.",
    [
      "Co oznacza tolerancja wymiaru?|Dopuszczalny zakres odchylenia|Automatyczny luz każdego połączenia|Skala rysunku|Tolerancja dotyczy wymagania wymiarowego.",
      "Dlaczego unikamy nadmiarowych wymiarów?|Mogą stać się sprzeczne|Bo zmieniają kolor|Bo nie można drukować|Rysunek ma być jednoznaczny."
    ]
  ],
  [
    "13.4",
    45,
    "Przygotujesz podstawowy arkusz rysunkowy w funkcjach dostępnych w licencji osobistej.",
    [
      "Rozpocznij rysunek|Projekt → Rysunek z projektu (wyszukaj polecenie lub menu Plik)|Otwórz prostą płytkę, zakończ wszystkie polecenia.~Wywołaj utworzenie rysunku z projektu; wybierz istniejący model, jednostki mm, dostępny rozmiar arkusza i standard.~Jeżeli licencja nie udostępnia wybranej opcji, zastosuj pojedynczy arkusz lub ręczny rysunek.|Rysunek jest oddzielną dokumentacją modelu.|Mam arkusz lub przygotowany zamiennik.|Nie aktywuj płatnej funkcji bez potrzeby; sprawdź ograniczenia licencji osobistej.|drawing",
      "Dodaj widoki|Rysunek → Widok bazowy / Widok rzutowany|Umieść widok bazowy w czytelnym miejscu, wybierz orientację i skalę.~Dodaj dostępne widoki rzutowane zgodnie z monitami, zostaw miejsce na wymiary.~Jeśli dostępny jest przekrój, dodaj go przez osie otworów; jeśli nie, wykonaj osobny schemat pomocniczy.|Rzuty i przekroje ułatwiają czytanie kształtu.|Mam widok główny oraz widoki pomocnicze.|Nie zakładaj, że każda funkcja rysunkowa jest dostępna na licencji osobistej.|drawing",
      "Dodaj wymiary i wydruk|Rysunek → Wymiar / druk|Kliknij polecenie wymiarowania, wybierz krawędzie lub środki, umieść etykiety.~Dodaj średnice i grubość, jeśli narzędzia są dostępne.~Sprawdź czytelność; użyj drukowania z programu. Gdy eksport jest ograniczony, zapisz pomocniczą dokumentację ręczną lub użyj dostępnego wydruku macOS.|Rysunek powinien dać się odczytać bez modelu CAD.|Mam pojedynczy czytelny arkusz.|Jeśli opcja eksportu PDF jest niedostępna, nie omijaj ograniczeń licencji; wykorzystaj legalne dostępne funkcje drukowania.|dimension"
    ],
    "Utwórz arkusz prostej płytki.|Dodaj podstawowe wymiary.|Zapisz, które narzędzia są dostępne w Twojej licencji.",
    [
      "Czy licencja osobista daje pełny zakres rysunku komercyjnego?|Nie|Tak|Tylko na M4|Zakres jest ograniczony i może się zmieniać.",
      "Co sprawdzamy po dodaniu wymiarów?|Czytelność i kompletność|Tylko kolor tła|Rozdzielczość rolki|Rysunek ma komunikować geometrię."
    ]
  ],
  [
    "13.5",
    50,
    "Odtworzysz część z podanych wymiarów bez gotowych operacji CAD.",
    [
      "Zadanie|Rysunek: płytka montażowa|Przyjmij obrys 90 × 50, grubość 6 mm, naroża R4.~Dwa otwory przelotowe Ø8: środki X=15 i 75,Y=25.~Jedno gniazdo ślepe Ø16: środek X=45,Y=25, głębokość 2 mm od góry.~Wypisz kolejność działań, zanim otworzysz narzędzia.|Najpierw interpretacja dokumentacji, potem modelowanie.|Mam plan i wszystkie wymiary.|Nie myl głębokości gniazda z grubością płytki.|plate",
      "Model samodzielny|Projekt → szkice / E / otwór / zaokrąglenie|Utwórz obrys na XY, wykonaj bryłę na 6 mm.~Dodaj dwa otwory i gniazdo zgodnie z planem, użyj wymiarów od początku.~Zaokrąglij pionowe narożniki R4.~Nie korzystaj z instrukcji poprzednich lekcji, chyba że utkniesz.|Ćwiczymy dobór narzędzi na podstawie wymagania.|Mam poprawny model.|Jeśli nie działa otwór, sprawdź profil, kierunek i operację Wytnij.|cut",
      "Weryfikacja|Pomiar / przekrój|Sprawdź obrys 90 × 50, grubość 6, rozstaw 60, średnice 8 i 16 oraz dno gniazda 4 mm.~Zrób przekrój przez otwory.~Porównaj własną dokumentację z zadaniem.|Poprawność oceniamy na podstawie wymiarów i funkcji.|Wszystkie wartości zgodne.|Jeśli wynik się różni, wróć do pierwszej błędnej operacji.|section"
    ],
    "Zaprojektuj wariant 110 × 60 × 8 z rozstawem otworów 80.|Stwórz własny rysunek.|Sprawdź model z dokumentacją.",
    [
      "Jaki rozstaw mają X=15 i X=75?|60 mm|90 mm|50 mm|Różnica współrzędnych wynosi 60.",
      "Ile materiału pozostaje pod gniazdem 2 mm w płytce 6 mm?|4 mm|2 mm|8 mm|Grubość minus głębokość."
    ]
  ]
], [["Prusa — projektowanie FDM","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"],["Autodesk — ograniczenia licencji osobistej","https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Fusion-360-Free-License-Changes.html"]]);