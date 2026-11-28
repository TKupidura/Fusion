registerFusionLessons([
  [
    "11.1",
    45,
    "Poznasz różnicę między powierzchnią a pełną bryłą oraz nauczysz się tworzyć prosty kształt krzywoliniowy.",
    [
      "Krzywa szkicu|Szkic XY → Utwórz → Splajn|Narysuj otwartą krzywą przez kilka punktów (np. X,Y: 0,0; 20,5; 40,0).~Zakończ splajn zgodnie z monitami, Esc.~Edytuj uchwyty i obserwuj zmianę krzywizny; nie dodawaj przypadkowych punktów.|Splajn opisuje płynny kontur, ale trudniej go stabilnie wymiarować niż łuk.|Mam otwartą krzywą.|Jeśli potrzebujesz kształtu kołowego, użyj łuku zamiast splajnu.|surface",
      "Powierzchnia|Projekt → Powierzchnia → Utwórz → Wyciągnięcie proste|Wybierz otwartą krzywą, ustaw odległość 20 mm i zatwierdź.~W przeglądarce zobacz bryłę powierzchniową.~Porównaj z zamkniętym szkicem wyciągniętym w karcie Bryła.|Powierzchnia ma geometrię, lecz sama nie jest zamkniętą objętością.|Widzę pojedynczy arkusz powierzchniowy.|Jeżeli wybrano kartę Bryła, standardowe wyciągnięcie może nie przyjąć otwartej krzywej.|surface",
      "Nadaj grubość|Powierzchnia → Pogrubienie (wyszukaj S)|Uruchom Pogrubienie, wskaż powierzchnię, wpisz 2 mm i sprawdź stronę.~Wybierz Nowa bryła i zatwierdź.~Zweryfikuj, że powstała zamknięta bryła o mierzalnej grubości.|Do FDM potrzebujesz zamkniętej objętości.|Mam bryłę ze ścianką 2 mm.|Gdy pogrubienie się nie udaje, zmniejsz wartość lub złagodź krzywiznę.|shell"
    ],
    "Zbuduj zakrzywioną osłonę z prostego splajnu.|Nadaj jej 2 mm grubości.|Sprawdź w slicerze.",
    [
      "Czy otwarta powierzchnia jest pełną bryłą?|Nie|Tak|Tylko w STL|Brakuje zamkniętej objętości.",
      "Co robi Pogrubienie?|Nadaje grubość powierzchni|Obraca kamerę|Tworzy gwint|Tworzy przestrzenną geometrię."
    ]
  ],
  [
    "11.2",
    45,
    "W środowisku Forma poznasz kontrolę organicznych kształtów T-splajn.",
    [
      "Rozpocznij formę|Projekt → Bryła → Utwórz formę (S)|Otwórz pusty projekt i wybierz Utwórz formę.~W karcie Forma wybierz Prostopadłościan, wskaż płaszczyznę XY i podaj przybliżony rozmiar 60 × 30 × 25 mm.~Ustaw kilka segmentów w każdym kierunku, np. 3 × 2 × 2, jeśli pola są dostępne.|Forma korzysta z siatki kontrolnej, nie ze zwykłych płaskich ścian bryły.|Mam zamkniętą formę bazową.|Jeżeli widzisz środowisko Siatka zamiast Forma, anuluj i wybierz właściwe narzędzie.|mesh",
      "Edytuj kształt|Forma → Zmień → Edytuj formę|Wybierz jedną ścianę na górze; uruchom Edytuj formę.~Przeciągnij manipulator niewielką odległość i obserwuj sąsiednie ściany.~Wypróbuj skalowanie i przesunięcie, zachowując prostą, symetryczną geometrię.|Punkty kontrolne wpływają na płynny kształt otoczenia.|Mam łagodnie zmienioną formę.|Nie twórz samoprzecięć ani zbyt gęstej siatki kontrolnej.|surface",
      "Zakończ i sprawdź|Forma → Zakończ formę|Zatwierdź edycję, kliknij Zakończ formę.~Sprawdź w przeglądarce, czy zamknięta forma stała się bryłą.~W razie błędu wróć do edycji formy i cofnij zbyt skrajne przesunięcie.|Zamknięta poprawna forma może zostać przekształcona w bryłę CAD.|Mam poprawny kształt przestrzenny.|Forma nie jest najlepszym wyborem dla dokładnych gniazd mechanicznych; te modeluj bryłowo.|surface"
    ],
    "Utwórz drugą prostą formę o bardziej obłym kształcie.|Sprawdź konwersję do bryły.|Porównaj z bryłą wyciągniętą.",
    [
      "Co kontroluje kształt w Forma?|Siatka punktów, krawędzi i ścian|Tylko wymiary prostokąta|Podpory slicera|T-splajn pozwala modelować płynnie.",
      "Czy Forma najlepiej nadaje się do każdego dokładnego gniazda?|Nie|Tak|Tylko gdy drukarka jest FDM|Wymiarowane gniazda łatwiej tworzyć parametrycznie."
    ]
  ],
  [
    "11.3",
    40,
    "Odtworzysz płaski kontur na podstawie zdjęcia ze skalą.",
    [
      "Przygotuj fotografię|Aparat → płaski obiekt|Połóż przedmiot na płaskiej powierzchni, dodaj linijkę w tej samej płaszczyźnie co mierzony kontur.~Ustaw aparat prostopadle, unikaj bardzo szerokiego kąta i fotografowania z bliska pod kątem.~Zmierz jeden długi wymiar niezależnie suwmiarką lub linijką.|Obraz z perspektywą nie daje wiarygodnej jednej skali dla całej sceny.|Mam zdjęcie i znany wymiar.|Nie używaj zdjęcia ukośnego do dokładnego modelowania całej bryły.|photo",
      "Wstaw i skalibruj|Projekt → Wstaw → Obraz referencyjny / Płótno (S)|Wybierz zdjęcie i płaszczyznę XY, ustaw orientację.~W przeglądarce rozwiń folder obrazów referencyjnych, kliknij prawym przyciskiem obraz i wybierz Kalibruj.~Wskaż dwa punkty odpowiadające znanemu wymiarowi, wpisz rzeczywistą długość w mm.|Kalibracja nadaje obrazowi skalę na płaszczyźnie.|Znana odległość odpowiada wymiarowi.|Jeżeli nazwa Płótno różni się w Twoim interfejsie, szukaj polecenia wstawiania obrazu; zweryfikuj menu.|photo",
      "Odtwórz i zweryfikuj|Szkic XY → Linia / Łuk / D|Utwórz szkic na tej samej płaszczyźnie, odtwórz obrys liniami i łukami.~Nadaj wymiary z pomiarów, zdjęcie traktuj jako pomocniczy kontur.~Ukryj obraz i sprawdź profil, porównaj drugi niezależnie zmierzony wymiar.|Drugi pomiar ujawnia błędy skali lub perspektywy.|Mam szkic i niezależną kontrolę.|Jeśli dwa wymiary się nie zgadzają, popraw fotografię lub opieraj się na pomiarach fizycznych.|dimension"
    ],
    "Odwzoruj kontur płaskiego przedmiotu.|Sprawdź dwa niezależne wymiary.|Zanotuj różnice pomiędzy obrazem a pomiarem.",
    [
      "Co robi kalibracja zdjęcia?|Ustawia skalę według znanej odległości|Naprawia każdą perspektywę|Tworzy automatycznie model 3D|Nie eliminuje zniekształceń optycznych.",
      "Co jest ważniejsze przy dokładnym otworze?|Pomiar fizyczny|Dowolny obrys pikselowy|Kolor zdjęcia|Krytyczne wymiary muszą być sprawdzone."
    ]
  ],
  [
    "11.4",
    45,
    "Poznasz siatkę trójkątów STL i nauczysz się oceniać, kiedy warto odtworzyć część zamiast konwertować ją.",
    [
      "Porównaj geometrię|Projekt → Bryła / Siatka|Wyeksportuj własny prosty dystans jako STL, następnie w pustym projekcie wstaw siatkę przez odpowiednie polecenie Wstaw siatkę.~Ustaw jednostki mm.~Przybliż okrąg i obejrzyj płaskie trójkątne ściany.|STL przechowuje przybliżoną powierzchnię, nie historię szkiców i wymiarów.|Rozpoznaję siatkę i bryłę CAD.|Jeśli rozmiar jest zły, sprawdź jednostkę wstawienia.|mesh",
      "Spróbuj konwersji|Siatka → Zmień → Konwertuj siatkę (S)|Wybierz prostą, zamkniętą siatkę o małej liczbie ścian.~Uruchom Konwertuj siatkę, użyj dostępnej metody fasetowej, jeśli bardziej zaawansowane wymagają licencji.~Zatwierdź i obejrzyj rezultat; sprawdź, czy powstała bryła, czy powierzchnia.|Konwersja może zachować wiele płaskich faset i nie odtwarza automatycznie parametrów.|Potrafię ocenić wynik.|Jeśli siatka jest złożona lub otwarta, nie wymuszaj konwersji; użyj jej jako referencji.|mesh",
      "Odtwórz model|Szkic → D → E|Zmierz referencyjny dystans, narysuj dwa idealne okręgi o zmierzonych średnicach, wyciągnij na wysokość.~Porównaj gładką geometrię CAD z fasetami siatki.~Zmień średnicę parametrycznie i sprawdź wynik.|Dla prostych mechanicznych części ponowne modelowanie często daje lepszą edytowalność.|Mam edytowalną bryłę odtworzoną z siatki.|Nie traktuj średnicy mierzonej z pojedynczej fasety jako dokładnej średnicy oryginału.|revolve"
    ],
    "Wstaw własny STL prostego przedmiotu.|Odtwórz go jako parametryczną bryłę.|Porównaj liczbę i typ powierzchni.",
    [
      "Czy STL zachowuje szkice i historię CAD?|Nie|Tak|Tylko przy 3MF|STL to siatka powierzchniowa.",
      "Kiedy lepiej ponownie modelować?|Gdy prosta część ma być dokładnie wymiarowana i edytowalna|Zawsze, niezależnie od złożoności|Nigdy|Warto rozważyć funkcję i koszt konwersji."
    ]
  ],
  [
    "11.5",
    55,
    "Zaprojektujesz ergonomiczny uchwyt do lekkiego, niekrytycznego zastosowania.",
    [
      "Zbierz wymagania|Pomiary i szkic|Wybierz prosty przedmiot, np. ręczny uchwyt do lekkiej szuflady.~Zmierz rozstaw mocowań, dostępną przestrzeń i wygodną grubość chwytu.~Narysuj widok z przodu i przekrój, uwzględnij palce i mocowania.~Nie planuj uchwytu do noszenia ciężarów.|Ergonomia zależy od funkcji, przestrzeni i użytkownika.|Mam plan i wymiary.|Jeśli nie masz przedmiotu, przyjmij próbny rozstaw 80 mm, potem sprawdź realne pomiary.|drawing",
      "Model krzywoliniowy|Szkice / Przeciągnięcie lub Wyciągnięcie złożone|Narysuj łagodną ścieżkę uchwytu z prostych odcinków i stycznych łuków; na początku ścieżki utwórz zamknięty profil np. Ø16.~Przeciągnij profil po torze, dodaj płaskie zakończenia i gniazda mocowania w bryle zgodnie z pomiarem.~Jeżeli chcesz bardziej miękki kształt, użyj dwóch lub trzech przekrojów w wyciągnięciu złożonym i porównaj.|Łuki i przekroje pozwalają kontrolować kształt bez skomplikowanej formy.|Mam ergonomiczny kształt i miejsca mocowania.|Gdy tor powoduje samoprzecięcie, zwiększ promień krzywizny lub zmniejsz profil.|sweep",
      "Sprawdź użytkowość|Pomiar / slicer / próbka|Zweryfikuj rozstaw mocowań i materiał wokół gniazd.~Zaokrąglij ostre krawędzie, jeśli nie wpływają na dopasowanie.~Porównaj orientację druku i przygotuj małą próbkę chwytu do oceny komfortu.~Nie stosuj bez prób do elementów bezpieczeństwa.|Wygoda i wytrzymałość wymagają fizycznej weryfikacji.|Mam model i plan testu.|Jeżeli uchwyt potrzebuje wielu podpór, rozważ podział lub zmianę przekroju.|strength"
    ],
    "Zaprojektuj wariant chwytu o dwóch grubościach.|Sprawdź mocowania.|Porównaj orientacje w slicerze.",
    [
      "Dlaczego mierzymy rozstaw mocowań przed modelowaniem?|Aby uchwyt pasował do istniejącego obiektu|Aby wybrać kolor|Aby ustawić kamerę|Rozstaw jest krytyczny dla montażu.",
      "Czy gładki kształt gwarantuje wytrzymałość?|Nie|Tak|Tylko przy ABS|Potrzebne są właściwe warunki i testy."
    ]
  ]
], [["Autodesk — tworzenie komponentów i połączeń","https://help.autodesk.com/cloudhelp/PLK/Fusion-Assemble/files/GUID-C16322E5-CE0D-4BDA-AEFB-F8765CE19855.htm"]]);