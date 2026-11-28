registerFusionLessons([
  [
    "15.1",
    45,
    "Zaczniesz od analizy funkcji istniejącego lub uszkodzonego elementu.",
    [
      "Wybierz bezpieczny obiekt|Przedmiot z domu / zdjęcia|Wybierz zaślepkę, klips organizerowy lub pokrętło niekrytyczne, nie element odpowiedzialny za bezpieczeństwo.~Zapisz, gdzie się montuje, jak jest obciążany i jak się go demontuje.~Zrób zdjęcia wszystkich stron; zaznacz uszkodzone fragmenty.|Inżynieria odwrotna odtwarza funkcję, nie tylko wygląd.|Mam opis funkcji i zdjęcia.|Nie odtwarzaj części instalacji gazowych, sieci elektrycznej, ciśnieniowych ani elementów nośnych bez specjalistycznej walidacji.|photo",
      "Wyznacz bazy|Suwmiarka / szkic|Zaznacz stabilną płaszczyznę montażu i oś lub krawędź odniesienia.~Zmierz kluczowe gniazda, rozstawy, ograniczenia i powierzchnie stykowe.~Jeśli część jest złamana, porównaj z symetrycznym fragmentem lub drugim egzemplarzem; oznacz domniemane wymiary jako hipotezę.|Uszkodzona geometria może nie reprezentować oryginalnych wymiarów.|Mam tabelę pomiarów i niepewności.|Nie kopiuj zużytej powierzchni bez oceny funkcji.|caliper",
      "Zaplanuj model|Fusion → szkice / parametry|Rozpisz kolejność: obrys, główna objętość, gniazdo, otwory, detale.~Wybierz parametry krytyczne dla pasowania i przygotuj małą próbkę montażową.~Zapisz kryteria: mieści się, montuje bez nadmiernej siły, spełnia niekrytyczną funkcję.|Planowanie ułatwia późniejszą korektę.|Mam plan konstrukcji i testu.|Nie modeluj wszystkich ozdobnych szczegółów przed sprawdzeniem mocowania.|drawing"
    ],
    "Przygotuj dokumentację niekrytycznej części.|Zaznacz trzy wymiary montażowe.|Rozpisz pięć operacji modelowania.",
    [
      "Co jest priorytetem odtwarzania części?|Funkcja i powierzchnie montażowe|Identyczny kolor|Najwięcej detali|Najpierw zapewnij dopasowanie.",
      "Jak traktować brakujący wymiar uszkodzonej części?|Jako hipotezę do sprawdzenia|Jako pewny pomiar|Zignorować zawsze|Odtworzenie wymaga walidacji."
    ]
  ],
  [
    "15.2",
    55,
    "Odtworzysz zaślepkę lub lekkie pokrętło z rzeczywistych pomiarów.",
    [
      "Pomiary|Suwmiarka / karta pomiarowa|Wybierz zaślepkę do końca rury meblowej albo pokrętło prostego niekrytycznego przedmiotu.~Zmierz obrys, grubość, kształt i głębokość gniazda; przy osi D zmierz średnicę oraz odległość od płaskiego boku do przeciwległego brzegu.~Zapisz wymiary nominalne z wybranym luzem próbnym.|Gniazdo jest ważniejsze niż wygląd zewnętrzny.|Mam profil mocowania.|Nie używaj pokrętła do kuchenki, grzejnika ani urządzenia, którego awaria może być niebezpieczna.|caliper",
      "Model|Szkic → D → E / Wytnij|Dla próbnej okrągłej zaślepki z rurą Ø25 wewnętrznie zbuduj kołnierz Ø30 × 3, a następnie trzpień dopasowany do zmierzonej średnicy i wybranego pasowania, długość np. 10 mm.~Dla pokrętła narysuj obrys walca i wytnij gniazdo według rzeczywistego przekroju (okrąg z płaskim bokiem, jeśli potrzebne).~Nadaj fazę wejściową i zachowaj minimalną ściankę.|Wymiary gniazda i trzpienia muszą wynikać z pomiarów.|Mam model z kontrolowanym mocowaniem.|Jeśli gniazdo D jest obrócone, sprawdź orientację płaskiej krawędzi względem obrysu.|revolve",
      "Próbka|Pomiar / slicer / test|Wydziel krótki pierścień lub fragment gniazda, przygotuj 2–3 wartości luzu.~Sprawdź w slicerze i jeśli możesz, wydrukuj próbki.~Dopasuj parametr do wyniku, potem przygotuj pełną część.~Bez sprzętu zachowaj status projekt nominalny.|Mała próbka oszczędza czas i materiał.|Mam model, próbkę i kryterium pasowania.|Nie wymuszaj pasowania na rzeczywistym przedmiocie nadmierną siłą.|fit"
    ],
    "Odtwórz własną zaślepkę albo niekrytyczne pokrętło.|Zapisz rzeczywiste pomiary.|Wykonaj trzy warianty gniazda i przygotuj próbę.",
    [
      "Co najlepiej testować przed pełnym pokrętłem?|Mały fragment gniazda|Tylko kolor obrysu|Całą instalację|Gniazdo jest krytyczne dla montażu.",
      "Czy zmierzony otwór zawsze ma mieć taki sam wymiar CAD?|Nie|Tak|Tylko dla plastiku|Pasowanie zależy od funkcji i procesu."
    ]
  ],
  [
    "15.3",
    60,
    "Stworzysz adapter do dwóch rzeczywistych końcówek odkurzacza.",
    [
      "Zmierz złącza|Suwmiarka / szkic przekroju|Odłącz urządzenie od zasilania; zmierz obie końcówki w kilku kierunkach i na różnych głębokościach.~Sprawdź, czy są cylindryczne czy lekko stożkowe; zaznacz długość osadzenia i kierunek montażu.~Zapisz, czy adapter wchodzi do środka czy nakłada się na końcówkę.|Średnica nominalna nie opisuje stożka ani głębokości.|Mam dwa przekroje z odczytami.|Nie używaj adaptera do gorących, ciśnieniowych, palnych lub niebezpiecznych substancji.|caliper",
      "Zbuduj przekrój|Parametry → Szkic XZ → Obrót|Utwórz parametry dla obu średnic CAD, długości osadzenia i grubości ścianki.~Na szkicu XZ narysuj zamknięty przekrój z dwoma odcinkami osadzenia i łagodnym przejściem; przy stożku użyj dwóch zmierzonych promieni.~Obróć wokół osi Z o 360°, sprawdź drożność i fazy wejść.|Obrót pozwala sterować wymiarami kanału i zewnętrza jednocześnie.|Mam drożny adapter.|Nie myl wymiaru średnicy z promieniem w przekroju; sprawdź minimalną ściankę na skosie.|revolve",
      "Przetestuj dopasowanie|Przekrój / slicer / próbki|Zaprojektuj dwa krótkie pierścienie z właściwymi stożkami lub średnicami.~Sprawdź podgląd orientacji pionowej, drożność i ścieżki.~Po fizycznej próbie dopasuj wymiary; nie zakładaj szczelności bez testu.~Zapisz parametry i wynik.|Próbki rozdzielają dwie niezależne strefy pasowania.|Mam dokumentację i plik do testu.|Jeżeli pierścień wchodzi zbyt głęboko, popraw stożek lub ogranicznik.|fit"
    ],
    "Zaprojektuj adapter do własnych dwóch końcówek.|Wykonaj oba pierścienie próbne.|Sprawdź przekrój całego adaptera.",
    [
      "Dlaczego mierzymy średnice na różnych głębokościach?|Aby wykryć stożek lub zmianę przekroju|Aby zmienić kolor|Aby ustawić widok|Złącze może nie być walcem.",
      "Co zrobić, jeśli adapter nie pasuje?|Zmierz próbkę i popraw parametry|Wymuś montaż|Zwiększ wszystkie wymiary losowo|Najpierw ustal, który obszar nie pasuje."
    ]
  ],
  [
    "15.4",
    60,
    "Zaprojektujesz dodatek dopasowany do istniejącego urządzenia, np. stojak pilota.",
    [
      "Analiza urządzenia|Pomiary i zdjęcia|Wybierz niekrytyczny przedmiot: pilot, małą szczotkę lub lekki gadżet.~Zmierz obrys, wystające elementy, strefy nacisku, miejsce wkładania i wyjmowania.~Zaznacz przyciski, otwory i złącza, których nie wolno zasłaniać.|Funkcja dodatku wymaga przestrzeni użytkowej.|Mam kartę wymiarów i stref dostępu.|Nie wybieraj elementu do mocowania ciężkiego sprzętu, instalacji lub urządzenia nad głową.|photo",
      "Zaprojektuj uchwyt|Komponent referencyjny → komponent Uchwyt|Zbuduj uproszczony model referencyjny urządzenia.~Utwórz osobny komponent uchwytu, parametryzuj wnętrze według wymiarów i luzu.~Dodaj dno, ściany i odpowiednie wycięcie palca lub kabla; w razie potrzeby fazuj wejście.~Zachowaj płaską podstawę do druku.|Oddzielenie referencji od części umożliwia kontrolę montażu.|Mam model uchwytu i referencję.|Jeśli dostęp jest ograniczony, zmniejsz wysokość ściany lub dodaj wycięcie.|shell",
      "Sprawdź funkcję|Interferencja / Pomiar / slicer|Sprawdź nominalny luz i drogę wyjmowania urządzenia.~Ukryj referencję, wyeksportuj wyłącznie uchwyt.~Przygotuj mały fragment dopasowania, potem pełny model; przeprowadź bezpieczny test, jeśli masz drukarkę.|Dodatek musi być wygodny i nie uszkadzać urządzenia.|Mam model i plan montażu.|Nie deklaruj poprawności fizycznej bez pomiarów i próby.|collision"
    ],
    "Wybierz własne urządzenie i zmierz je.|Zbuduj osobną referencję oraz dodatek.|Sprawdź dostęp i nominalną geometrię.",
    [
      "Co trzeba ukryć lub wykluczyć przed eksportem?|Model referencyjny urządzenia|Wszystkie bryły uchwytu|Oś czasu|Drukujemy tylko zaprojektowaną część.",
      "Dlaczego sprawdzamy drogę wyjmowania?|Urządzenie może pasować, ale nie dać się wygodnie wyjąć|Aby zmienić kolor|Aby dodać gwint|Funkcja zależy od przestrzeni użytkowej."
    ]
  ],
  [
    "15.5",
    60,
    "Odtworzysz prosty klips lub zatrzask organizerowy z uwzględnieniem materiału i ugięcia.",
    [
      "Zbadaj oryginał|Suwmiarka / zdjęcia|Wybierz lekki klips bez znaczenia dla bezpieczeństwa; zmierz długość ramienia, grubość, wysokość haka i przestrzeń ugięcia.~Jeśli klips jest złamany, poszukaj nieuszkodzonego odpowiednika lub symetrii.~Zanotuj kierunek montażu i odkształcenia.|Klips działa dzięki geometrii i sprężystości, nie tylko obrysowi.|Mam wymiary i szkic funkcji.|Nie kopiuj zatrzasków zabezpieczających pokrywy elektryczne, pasy ani elementy ochronne.|snap",
      "Modeluj próbkę|Szkic boczny → D → E / Zaokrąglenie|Narysuj profil belki z hakiem według pomiarów, wyciągnij na zmierzoną szerokość.~Dodaj łagodny promień u nasady, jeśli nie zmienia funkcji, oraz fazę wejściową haka.~Zaprojektuj mały odpowiednik gniazda z miejscem na ugięcie.|Modelowanie przekroju daje kontrolę nad miejscem pracy zatrzasku.|Mam dwie próbne części.|Jeśli hak jest zbyt wysoki lub gniazdo za ciasne, popraw wymiar przed drukiem.|snap",
      "Waliduj|Slicer / test powtarzalny|Dobierz materiał na podstawie właściwości i zaleceń producenta; porównaj orientacje warstw.~Jeśli drukujesz, wykonaj małe próbki i delikatne cykle montażu, sprawdź pęknięcia i odkształcenie.~Zmień pojedynczy parametr, np. długość ramienia, i zapisz wynik.|Drukowany klips nie ma automatycznie tych samych właściwości co wtryskowy oryginał.|Mam plan porównania lub wyniki prób.|Nie stosuj bez potwierdzenia trwałości w wymagającym zastosowaniu.|strength"
    ],
    "Odtwórz lekki klips.|Porównaj dwie długości ramienia.|Zapisz wpływ orientacji i plan testu.",
    [
      "Dlaczego materiał oryginału i wydruku może działać inaczej?|Proces i struktura warstw zmieniają właściwości|Tylko kolor|Bo CAD nie ma osi|Nie należy zakładać identycznej trwałości.",
      "Co kontrolujesz u nasady belki?|Koncentrację naprężeń i grubość|Tylko etykietę|Liczbę monitorów|Nasada jest często miejscem największego obciążenia."
    ]
  ],
  [
    "15.6",
    50,
    "Nauczysz się modyfikować istniejące modele STEP i STL, kiedy nie ma oryginalnej historii.",
    [
      "Rozpoznaj format|Własny model → eksport STEP / STL|Utwórz prostą tuleję i wyeksportuj ją w obu dostępnych formatach (jeśli STEP jest dostępny w licencji).~Wstaw lub otwórz pliki w oddzielnych projektach, sprawdź jednostki i rodzaj geometrii.~Zachowaj oryginalną wersję parametryczną.|STEP może przenosić geometrię bryłową, STL przechowuje fasetowaną siatkę; żaden nie musi zachować historii Fusion.|Rozpoznaję różnicę.|Nie zakładaj, że import zawiera edytowalne szkice.|mesh",
      "Zmień model STEP|Projekt → Bryła → Naciśnij/Ciągnij lub szkic i wycięcie (S)|Jeżeli import dał poprawną bryłę, wybierz płaską ścianę i użyj dostępnej operacji przesunięcia ściany o 2 mm lub dodaj nowe wyciągnięcie.~Dodaj otwór przez nowy szkic i wycięcie.~Sprawdź wymiary; jeżeli polecenie bezpośredniej edycji nie działa, użyj nowej operacji parametrycznej.|Importowaną bryłę można modyfikować bez odtwarzania całej historii.|Mam zmodyfikowaną bryłę.|Jeśli import jest powierzchnią, sprawdź jej domknięcie; nie zakładaj poprawności.|cut",
      "Zmień model STL|Siatka / odtworzenie z pomiarów|Wybierz prosty STL i spróbuj dostępnej konwersji jak w 11.4.~Jeśli siatka jest fasetowa i zmiana wymiaru trudna, odtwórz tuleję na podstawie pomiarów w nowym szkicu, zamiast przesuwać wiele trójkątów.~Porównaj końcowy wymiar i przygotuj plik do druku.|W przypadku dokładnych części nowy model parametryczny często jest lepszy.|Mam uzasadniony sposób modyfikacji obu formatów.|Korzystaj wyłącznie z modeli, do których masz prawo; nie używaj funkcji niedostępnych w licencji.|revolve"
    ],
    "Zmodyfikuj własny STEP lub bryłę bez historii.|Odtwórz własny prosty STL.|Porównaj dokładność i łatwość kolejnej zmiany.",
    [
      "Który format zwykle przechowuje siatkę trójkątów?|STL|STEP zawsze|PNG|STL jest fasetowanym opisem powierzchni.",
      "Czy STEP musi zachować historię Fusion?|Nie|Tak|Tylko przy PLA|Może przechowywać bryłę bez historii."
    ]
  ],
  [
    "15.7",
    75,
    "Samodzielnie zaprojektujesz zamiennik lub dodatek do jednego przedmiotu w domu.",
    [
      "Zadanie|Wybór i dokumentacja|Wybierz niekrytyczny element, którego potrzebujesz: zaślepkę, organizer, adapter do odkurzacza, uchwyt pilota lub klips.~Zapisz problem, funkcję, warunki użytkowania i kryteria poprawności.~Wykonaj pomiary i dwa rzuty; zapisz założenia oraz niepewne wymiary.|Samodzielność zaczyna się od zdefiniowania problemu.|Mam pełną kartę wymagań.|Jeśli nie jesteś pewien bezpieczeństwa zastosowania, wybierz inny przedmiot.|drawing",
      "Model bez pełnej instrukcji|Fusion → własny plan|Wybierz płaszczyznę i kolejność operacji samodzielnie.~Utwórz nazwane parametry dla wymiarów krytycznych, zdefiniuj szkice i wykonaj model.~Sprawdź geometrię, oś czasu, przekrój i pasowanie.~Dopiero przy problemie wróć do odpowiedniego modułu.|Ćwiczysz rozwiązywanie problemu zamiast kopiowania instrukcji.|Mam własny edytowalny model.|Podpowiedź: zacznij od powierzchni montażowych, później dodaj pozostałe detale.|project",
      "Walidacja i konsultacja|Slicer / prototyp / karta zmian|Przygotuj małą próbkę wymiarów krytycznych i podgląd pełnego modelu.~Jeśli masz drukarkę, wykonaj test, zmierz wynik i popraw parametr.~Jeżeli nie masz, przygotuj plan próby i oznacz status jako cyfrowy.~Zapisz, czego nauczyłeś się bez instrukcji; zrzuty możesz przesłać do konsultacji w czacie.|Projekt kończy się kontrolą funkcji, nie tylko wyglądem.|Mam kompletną dokumentację i status walidacji.|Nie deklaruj gotowego zamiennika fizycznego przed bezpiecznym sprawdzeniem.|fdm"
    ],
    "Wykonaj własny projekt bez gotowego modelu z internetu.|Sprawdź trzy wymiary i przygotuj próbkę.|Zapisz trzy wnioski do projektu końcowego.",
    [
      "Co należy zrobić przed modelowaniem?|Określić funkcję i pomiary|Wybrać losowy kształt|Wysłać do druku|Najpierw trzeba znać problem.",
      "Kiedy projekt jest zwalidowany fizycznie?|Po odpowiednich próbach i pomiarach|Po samym wyglądzie w CAD|Po zapisaniu STL|Fizyczne działanie trzeba zweryfikować."
    ]
  ]
], [["Prusa — projektowanie FDM","https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135"]]);