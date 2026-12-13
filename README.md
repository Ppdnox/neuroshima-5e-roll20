# Neuroshima 5e — karta postaci do Roll20

Fanowska karta do gry **Neuroshima 5e. Ostatnia Era** autorstwa Polakko. Wersja **6.0.0-beta.10** łączy kartę gracza i statblok NPC. Obejmuje testy, walkę, zdrowie, ekwipunek, rozwój i notatki fabularne.

## Instalacja w Roll20

Do samej karty wystarczą dwa pierwsze pliki. Trzeci dodaje funkcje wspólne dla całej drużyny.

| Plik | Miejsce w Roll20 | Zawartość |
| --- | --- | --- |
| [neuroshima.html](neuroshima.html) | **HTML Layout** | Karta, szablony rzutów i wbudowany Sheet Worker |
| [neuroshima.css](neuroshima.css) | **CSS Styling** | Układ i wygląd karty |
| [NS5-Druzyna.js](NS5-Druzyna.js) | **Mod Scripts** | Opcjonalny moduł drużyny, wersja 6.0.0-beta.6 |

1. Upewnij się, że właściciel gry ma dostęp do własnych arkuszy **Custom**. Przy aktualizacji zachowaj kopię poprzednich plików. Przy przejściu z 4.7 sprawdź najpierw kopię gry z istniejącymi postaciami.
2. Wejdź w ustawienia gry i w sekcji **Character Sheet Template** wybierz **Custom**.
3. Na GitHubie otwórz plik HTML, wybierz **Raw** i skopiuj całą treść do **HTML Layout**. Zrób to samo z plikiem CSS w **CSS Styling**. Oba pliki muszą pochodzić z tej samej wersji. Skrypt na końcu HTML zostaw na miejscu.
4. Kliknij **Save Changes**. Odśwież otwarte okna gry, otwórz kartę i w **Ustawieniach** sprawdź numer wersji.
5. Na karcie testowej ustaw 150 PD przy włączonej opcji **Poziom automatycznie z PD**. Karta powinna pokazać poziom 3 i premię z biegłości +2. Po ponownym otwarciu sprawdź także PW, zdolności i zawartość plecaka.

> Przy aktualizacji z wcześniejszych wydań sprawdź wyszkolenie i typ pancerza, stare wpisy ręczne oraz przypisania zapasów. Przejście bezpośrednio z 4.7 wymaga sprawdzenia na danych konkretnej kampanii. Aktualizacja repozytorium nie podmienia szablonu w istniejących grach.

**Aktualizacja z beta.9** wymaga tylko podmiany pliku HTML i odświeżenia gry. CSS oraz opcjonalny moduł pozostają bez zmian.

## Pierwsza sesja

W **Ustawieniach** wybierz tryb **Gracz** albo **NPC / przeciwnik**. Oba tryby korzystają z tej samej nazwy i tych samych PW. Osobną postać utwórz jako nowy wpis w dzienniku.

| Zakładka gracza | Co możesz zrobić |
| --- | --- |
| **Postać** | Wpisz klasę, profesję, pochodzenie, PD i opis. Przy ręcznym ustawianiu poziomu wyłącz automatyczne przeliczanie z PD. |
| **Testy** | Ustaw cechy, biegłości i specjalizacje. Kliknij nazwę, żeby wykonać rzut. Pole **B** dodaje premię z biegłości, **S** liczy ją podwójnie. |
| **Walka** | Sprawdź przypisane sloty, przedmioty podręczne, zdolności i ich pozostałe użycia. **Edytuj uzbrojenie** pokazuje także puste miejsca i ustawienia. |
| **Zdrowie** | Wpisz kość wytrzymałości i liczbę dostępnych kości. Tutaj obsłużysz odpoczynek, zranienia, wyczerpanie i rzuty przeciw śmierci. |
| **Ekwipunek** | Dodawaj przedmioty do plecaka lub juków, ustaw pancerz i sprawdzaj obciążenie. |
| **Rozwój** | Wyszukaj umiejętności, Sztuczki i zdolności z klasy lub profesji. |
| **Ściąga** | Zajrzyj do skrótu zasad w trakcie sesji. |

Na górnej belce ustaw tryb rzutu i modyfikator sytuacyjny. **Reset** przywraca normalny rzut i zeruje ten modyfikator. Przyciski **− PW** i **+ PW** stosują wartość z pola **Zmiana**. **Cofnij** dotyczy ostatniej zmiany wykonanej przyciskami.

### Rozwój i zdolności

Wybierz grupę, wpisz fragment nazwy, profesji lub regionu i naciśnij **Tab**. Możesz pominąć polskie znaki. Strzałkami przechodzisz między wynikami. Wybranie pozycji z pełnej listy czyści poprzedni filtr.

- Katalog obejmuje 18 umiejętności, 53 Sztuczki, 63 zdolności klasowe, 60 wpisów z 18 profesji i 36 zdolności z 12 pochodzeń. Łącznie 230 wpisów.
- **Dodaj zdolność** zapisuje wpis w **Walka → Zdolności i Sztuczki**. Pole **Premia lub limit z katalogu** steruje powiązanymi efektami i limitami użyć. Własne wpisy pozostają ręczne.
- Wymagania, wybory cech, wyjątki i efekty sytuacyjne rozstrzygajcie z MG. Samo dodanie Sztuczki z wyborem cechy nie przydziela punktów za gracza.

### Zdolności z pochodzenia

1. W **Postać → Pochodzenie** wpisz region, np. Nowy Jork. W **Rozwoju** kliknij **Moje pochodzenie**. Strzałkami przejrzysz trzy zdolności regionu. Możesz też wybrać grupę **Pochodzenie** i wyszukać region lub nazwę. Działają m.in. obie pisownie Missisipi i Mississippi.
2. Wybierz zdolność zgodnie z zasadami postaci i kliknij **+ Dodaj zdolność**. Trafi do **Walka → Zdolności i Sztuczki** wraz z numerem strony. Ponowne dodanie zachowuje dotychczasowy opis i pozostałe użycia. Zmiana regionu na karcie nie usuwa wpisów.
3. **Premia lub limit z katalogu** steruje stałymi efektami i licznikami gracza. Karta uwzględnia ustalone biegłości w umiejętnościach i RO na KON bez zmiany ręcznych zaznaczeń B i S. W **Testach** sprawdzisz premie. Specjalizacja ma pierwszeństwo. Górnik podwaja udźwig, a przyznane na stałe Ułatwienia uwzględniają Utrudnienia. Szybkość pływania Człowieka-aligatora zobaczysz w pasku ruchu.
4. Wybory biegłości, narzędzia, wzrost cech, sytuacyjne premie i skutki fabularne uzupełnia gracz z MG. Sam wybór pochodzenia wyłącznie filtruje listę. Przykładowo **Edukacja** pozwala wybrać dwie biegłości. Jeżeli są już na karcie, zachowaj swoje zaznaczenia.

| Zdolność | Pula | Odnowienie |
| --- | --- | --- |
| Czas patriotów, Zawzięty sukinkot, Wierzę | 1 na każdą | Długi odpoczynek |
| Fart | 1 | Krótki lub długi odpoczynek |

Przycisk **Użyj** rozlicza licznik. Decyzję o przerzucie, modyfikatorze, zmianie PW lub znalezionym przedmiocie podejmujecie przy stole. W trybie NPC karta dodaje opis, a pule ustala MG.

| Pochodzenie | Zdolności | Strona |
| --- | --- | ---: |
| Asgard | Nówka sztuka · Przedwojenna edukacja · Nano-Tech | 60 |
| Człowiek pustyni | Dieta cud · Duch pustyni · Polegam tylko na sobie | 60 |
| Detroit | Siódme poty · Jeśli ma silnik, to ruszy · Ale jazda! | 61 |
| Federacja Appalachów | Górnik z dziada pradziada · Wychuchana spluwa · Szlachetne urodzenie | 61 |
| Miami | Człowiek-aligator · Ja już swoje odchorowałem · Włóczykij | 62 |
| Missisipi | Coś mi tu śmierdzi · Kwas w żyłach · Chodźmy, na pewno już utonął | 62 |
| Nowy Jork | Edukacja · Gambling we krwi · Czas patriotów | 63 |
| Południowa Hegemonia | Urodzony morderca · Wiesz, zjadłem własnego psa · Zawzięty sukinkot | 63 |
| Posterunek | Na symulatorach to działało · Hi-Tech · Moloch? Coś słyszałem | 64 |
| Salt Lake City | Cholerny kaznodzieja · Przed wojną wszystko było lepsze · Wierzę | 64 |
| Teksas | Człowiek zwany koniem · Doktor Quinn · Zdrowa okolica | 65 |
| Vegas | Hazardzista · Telepata · Fart | 65 |

### Ekwipunek i sloty

Katalog zawiera 456 pozycji. Gracz wskazuje konkretny przedmiot i liczbę sztuk ustaloną z MG. Sam wybór na liście niczego nie dodaje. Karta nie losuje towarów i nie pobiera gambli.

1. Wpisz część nazwy lub kategorii i naciśnij **Tab**. Sprawdź podgląd, wybierz liczbę sztuk i kliknij **+ Plecak** lub **+ Juki**.
2. Przy obsługiwanym przedmiocie możesz od razu wybrać numer w **Dodaj 1 szt. do slotu**. Ten przycisk tworzy jeden egzemplarz bezpośrednio w zakładce **Walka**.
3. Jeśli egzemplarz jest już w ekwipunku, użyj **Przenieś 1 szt.** przy jego wierszu. Karta odejmie sztukę ze stosu. Przekreślone numery oznaczają zajęte miejsca.
4. **Odłóż** zwraca niezmieniony przedmiot na poprzednie miejsce. Przedmiot dodany prosto z katalogu trafia do plecaka. Własne modyfikacje lub niezerowy licznik mogą zablokować zwrot, aby zachować dane.

Waga i wartość w wierszu dotyczą jednej sztuki. Waga plecaka klasowego uwzględnia zawartość. Jeśli rozpisujesz ją osobno, skoryguj wagę zestawu. Wartości oznaczone **n.d.** trafiają do ekwipunku jako zero i można je poprawić ręcznie. Juki nie obciążają postaci.

W sekcji **Pancerz** zaznacz wyszkolenie. **Wstaw wzór** zastępuje dane wybranego miejsca i zaznacza **Założony**. Przy zapasowym pancerzu wyłącz tę opcję. Karta nadal uwzględni jego wagę.

### Liczniki amunicji

W **Ustawieniach** zaznacz **Zużywaj amunicję przy ataku**. W zakładce **Walka** przy każdym slocie widać źródło zapasu.

- **Plecak · auto** zastępuje dawne **brak**. Jeden rodzaj z katalogu karta rozpozna sama. Przy kilku rodzajach wybierz jeden z listy. Po pierwszym pobraniu karta zapamięta wybór, także po wyczerpaniu zapasu.
- **Ręcznie · slot 1–3** zachowuje wcześniejsze przypisania oraz obsługuje własne nazwy. Nie wpisuj drugi raz zapasu z plecaka. **Bez śledzenia** wyłącza licznik tylko dla wybranego slotu.
- **Atak** zmniejsza stan przy slocie. **Przeładuj** przenosi brakujące sztuki z wybranego zapasu. Dwa sloty z tym samym źródłem dzielą zapas. Juki i magazyn drużyny są liczone osobno.

| Przykład na karcie | Licznik slotu | Zapas w plecaku |
| --- | ---: | ---: |
| Stan początkowy | 5/5 | 30 |
| Po akcji o koszcie 1 | 4/5 | 30 |
| Po uzupełnieniu | 5/5 | 29 |

### NPC dla Mistrza Gry

Wybierz **Edytuj NPC**, aby przejść do profilu, akcji, importu, rozwoju i sprzętu. W zakładce **Import** skorzystaj z przykładu w pustym polu. Sprawdź podsumowanie przed zastosowaniem danych. Import dodaje wiersze list, więc przed powtórzeniem sprawdź istniejące wpisy. **Graj** zwija edycję i pozostawia statblok.

## Opcjonalny moduł drużyny

Karta, rzuty, katalogi, przenoszenie do slotów i liczniki działają samodzielnie. Moduł dodaje wspólny magazyn, przekazywanie rzeczy między postaciami, znaczniki stanów i obsługę rund z kolejki inicjatywy.

1. Jeśli gra ma dostęp do **Mod Scripts**, utwórz tam jeden skrypt, wklej pełną zawartość [NS5-Druzyna.js](NS5-Druzyna.js) i zapisz. Jeśli działa już moduł 6.0.0-beta.6, pozostaw go bez zmian.
2. Jako MG wpisz na czacie `!ns5 status`. Prawidłowa para wersji to **karta beta.10** i **moduł beta.6**.
3. W ustawieniach tokenu wybierz kartę w **Represents Character**. Sama zgodność nazw nie tworzy powiązania. Kilka tokenów tej samej karty dzieli jej stany i pule.
4. Gracz, który chce otrzymywać przedmioty, wybiera **Ekwipunek → Przekaż / odłóż → Pokaż drużynie jako odbiorcę**. Nadawca wskazuje przedmiot, odbiorcę i ilość w prywatnym menu czatu. Po zmianie zapasu lub po 10 minutach otwórz menu ponownie.

**Magazyn drużyny** jest wspólny dla całej gry. Gracz sterujący aktywną kartą może pobrać z niego rzeczy na tę kartę. Ukrycie postaci na liście odbiorców nie blokuje dostępu do magazynu.

| Polecenie MG | Działanie |
| --- | --- |
| `!ns5 status` | Pokazuje wersję modułu, liczbę pozycji w magazynie i rundę. |
| `!ns5 start` | Rozpoczyna walkę po ułożeniu kolejki inicjatywy i odnawia zasoby walki oraz rundy. |
| `!ns5 runda` | Rozpoczyna następną rundę ręcznie, np. przy jednym tokenie. |
| `!ns5 sync` | Synchronizuje stany na zaznaczonych, powiązanych tokenach. |
| `!ns5 historia` | Pokazuje MG dziesięć ostatnich operacji magazynu i przekazań. |

Przy co najmniej dwóch wpisach przesuwaj kolejkę do przodu w **Turn Order**. Pełny obrót odnawia zasoby rundy raz na postać. Przycisk **Nowa runda** na karcie dotyczy tylko tej postaci.

## Gdy coś nie działa

- **Stary wygląd lub brak zakładek** — sprawdź, czy podmieniono oba pliki i odświeżono wszystkie otwarte okna gry.
- **Brak reakcji na kliknięcia** — sprawdź, czy HTML zawiera końcowy blok Sheet Workera i zamykający znacznik skryptu.
- **Brak zapasu przy slocie** — sprawdź wybór źródła, nazwę pozycji katalogowej, liczbę sztuk i miejsce przechowywania.
- **Brak odpowiedzi modułu** — jako MG sprawdź `!ns5 status`, konsolę **Mod Scripts** i liczbę aktywnych kopii skryptu.

Repozytorium zawiera szablon i instrukcję. Postacie, historia sesji oraz stan magazynu pozostają w grze na Roll20.
