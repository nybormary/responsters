// Polish: every text on the site in one file (RSP-85). Keys must match i18n/en.js; check with: node scripts/check-locales.mjs
// Drafted by Claude, reviewed by Maryna (2026-10-13). Status names and creature names stay in English (they live in data/).
// Terminology: "request" in What to test and Traps (testers' language); the formal term in card meanings.
// Plural form for a number (RSP-156): 1 stworek, 2 stworki, 5 stworków.
const plural = (n, forms) => forms[new Intl.PluralRules('pl').select(n)] ?? forms.other;

export default {
  // Interface. Functions build texts that contain numbers or names.
  ui: {
    tag: 'Oryginalne stworki do zapamiętywania kodów statusu HTTP. Każdy kod ma swojego Responstera, a każdy jego ruch wyjaśnia, co kod znaczy.',
    appTitle: 'Zapamiętaj, zrozum i testuj kody statusu HTTP · Mnemozoo',
    tabs: ['Kolekcja', 'Trening', 'Pułapki'],
    all: 'Wszystkie',
    mastered: (a, b) => `${a} z ${b} opanowanych`,
    known: 'znam',
    modeArt: 'Rysunek → kod',
    modeCode: 'Kod → stworek',
    modeArtHint: 'Widzisz stworka, wybierasz kod',
    modeCodeHint: 'Widzisz kod, szukasz, kto to',
    modeNerd: 'Nerd mode',
    modeNerdHint: 'Sam tekst: czytasz opis, wybierasz kod',
    modeHard: 'Hardcore',
    modeHardHint: 'Tylko kod: wybierasz nazwę statusu',
    modes: 'Tryb treningu',
    qArt: 'Jaki to kod?',
    qCode: 'Który to?',
    qHard: 'Jak nazywa się ten status?',
    peek: 'Zaglądasz do DevTools? Tak, nazwa pliku obrazka to odpowiedź. To nie oszustwo, to testowanie eksploracyjne 😉',
    hint: 'Podpowiedź',
    hintIs: (n) => `To ${n}`,
    hintUsed: 'Z podpowiedzią: liczy się do wyniku, ale nie do ✓.',
    score: (r, t, s) => `${r}/${t} · seria ${s}`,
    ok: 'Tak!',
    no: 'Nie ten.',
    next: 'Dalej',
    mean: 'Co to znaczy',
    when: 'Gdzie go spotkasz',
    conf: 'Często mylony z',
    qa: 'Co testować',
    tryIt: 'Wypróbuj', // RSP-176
    tryItLabel: (code) => `Wypróbuj na karuzeli curl: ${code}`,
    links: 'Narzędzia i więcej',
    traps: 'Pary kodów, które najczęściej się mylą. Przeczytaj regułę, potem przyporządkuj sytuacje.',
    lang: 'Język',
    close: 'Zamknij',
    back: 'Wróć do kolekcji',
    top: 'Do góry',
    howto: 'Jak korzystać',
    howtoSteps: [
      '<b>Kolekcja.</b> Dotknij karty, żeby poznać stworka: co znaczy kod, gdzie go spotkasz i co testować.',
      '<b>Trening.</b> „Rysunek → kod”, „Kod → stworek”, „Nerd mode” (sam tekst) albo „Hardcore” (tylko kod). Dwie poprawne odpowiedzi z rzędu dają kodowi ✓.',
      '<b>Pułapki.</b> Pary kodów, które się mylą: reguła i sytuacje do przyporządkowania.',
    ],
    howtoNote: 'Postęp zapisuje się tylko w tej przeglądarce.',
    howtoClose: 'Jasne',
  },
  // Status classes 1xx–5xx: name and one-line rule.
  classes: {
    1: { name: 'Jajka', rule: 'Jeszcze się wykluwają: serwer dostał żądanie i nad nim pracuje.' },
    2: { name: 'Przyjaciele', rule: 'Udało się.' },
    3: { name: 'Wędrowcy', rule: 'To, czego szukasz, jest gdzie indziej.' },
    4: { name: 'Strażnicy', rule: 'Błąd po stronie klienta: popraw żądanie.' },
    5: { name: 'Serwerowe bestie', rule: 'Błąd serwera: to nie twoja wina.' },
  },
  // Cards: what it means, where you meet it, and the card line in the creature's voice (max ~55 characters).
  cards: {
    102: {
      mean: 'Serwer przyjął żądanie i wciąż je przetwarza. Odpowiedzi jeszcze nie ma.',
      when: 'Dawniej przy długich operacjach WebDAV. W 2007 roku kod usunięto ze specyfikacji (RFC 4918), ale w rejestrze IANA pozostał. W zakładce Network zwykle go nie widać: jest tam tylko ostateczna odpowiedź.',
      line: 'Już się robi! Wyniku jeszcze brak.',
      art: 'Malutkie okrągłe stworzonko wygląda zza krawędzi pękniętego jajka; skorupka jest pomalowana jak wskaźnik ładowania i się kręci.',
    },
    200: {
      mean: 'Żądanie się powiodło, a odpowiedź zawiera wynik.',
      when: 'GET strony lub listy, POST, który nie utworzył zasobu.',
      line: 'Co mogę powiedzieć? Wszystko gra!',
      art: 'Spokojny, kudłaty mały jak z niewielkimi rogami stoi na trawie i z zadowoleniem kiwa głową.',
    },
    201: {
      mean: 'Utworzono nowy zasób. Jego adres jest w nagłówku Location.',
      when: 'POST /orders utworzył zamówienie.',
      line: 'Nowiutkie! Sam zbudowałem!',
      art: 'Bóbr w żółtym kasku stoi dumnie przy lśniącej, nowiutkiej chatce z bali; obok tabliczka „NEW”.',
    },
    204: {
      mean: 'Sukces, ale odpowiedź nie ma treści.',
      when: 'DELETE lub PUT, gdy nie ma nic do zwrócenia.',
      line: 'Zrobione! Tylko nie ma czego pokazać.',
      art: 'Blada, puszysta ćma o szklanych skrzydełkach siedzi syta i zadowolona na desce obok pustego wieszaka i okruchów wełny; nad nią zielony znaczek.',
    },
    301: {
      mean: 'Zasób przeniósł się na stałe. Klienci i wyszukiwarki powinni zaktualizować URL.',
      when: 'Przeprowadzka na nową domenę albo z http na https.',
      line: 'Przeniosłem się na stałe. Używaj nowego adresu.',
      art: 'Pustelnik siedzi w błyszczącej nowej muszli; za nim stara, pusta muszla z drewnianą tabliczką ze strzałką wskazującą w dal.',
    },
    302: {
      mean: 'Zasób jest tymczasowo gdzie indziej. Oryginalny URL pozostaje poprawny.',
      when: 'Przekierowanie po zalogowaniu, tymczasowa strona promocji.',
      line: 'Na razie mnie nie ma. Zaraz wracam.',
      art: 'Okrągły nietoperz wisi głową w dół i mruga obok tabliczki „BRB”; wygięta strzałka wskazuje maleńką jaskinię z napisem „HOME”.',
    },
    304: {
      mean: 'Nic się nie zmieniło, odkąd zapisałeś to w cache. Użyj swojej kopii.',
      when: 'Przeglądarka wysłała If-None-Match lub If-Modified-Since.',
      line: 'Bez zmian. Zajrzyj do cache.',
      art: 'Zielony kameleon na gałęzi trzyma zdjęcie z natychmiastowego aparatu, na którym jest on sam w tej samej pozie; między nimi znak równości.',
    },
    400: {
      mean: 'Żądanie jest błędne: składnia, format lub nieprawidłowe dane.',
      when: 'Zepsuty JSON, brak wymaganego pola, błędne parametry zapytania, treść żądania ucięta w połowie.',
      line: 'Co za bzdury! Nic nie rozumiem.',
      art: 'Goblin w okrągłych okularach mruży oczy, zdezorientowany, nad zmiętą kartką pełną bazgrołów; nad głową znaki zapytania.',
    },
    401: {
      mean: 'Wymagana autentykacja: brak danych logowania lub są nieprawidłowe.',
      when: 'Brak nagłówka Authorization, wygasły token.',
      line: 'Kim jesteś? Znamy się?',
      art: 'Okrągła, puszysta sowa stoi za małą furtką, z uniesionym skrzydłem jak strażnik, i pyta „Who?”.',
    },
    403: {
      mean: 'Wiadomo, kim jesteś, ale brakuje ci autoryzacji.',
      when: 'Zwykły użytkownik otwiera panel admina.',
      line: 'A, to ty? Nie wpuszczę!',
      art: 'Pulchny pelikan ze skrzyżowanymi skrzydłami stoi stanowczo przed ceglanym murem i drzwiami zamkniętymi na łańcuch i kłódkę.',
    },
    404: {
      mean: 'Pod tym adresem nic nie ma.',
      when: 'Literówka w URL, usunięty produkt.',
      line: 'Nikogo tu nie ma. Szukaj gdzie indziej.',
      art: 'Fretka narysowana tylko jako blady, kropkowany kontur stoi obok pustej nory; wyraźne są tylko jej ciekawskie oczy.',
    },
    405: {
      mean: 'Serwer zna ten adres, ale nie przyjmuje tej metody.',
      when: 'DELETE wysłany do endpointu, który przyjmuje tylko GET.',
      line: 'Nie tak! Zmień metodę.',
      art: 'Borsuk w czapce portiera stoi przy drzwiach z tabliczką „GET POST” i uniesioną łapą zatrzymuje kopertę „DELETE”, przekreśloną na czerwono.',
    },
    408: {
      mean: 'Klient za długo wysyłał żądanie, więc serwer przestał czekać.',
      when: 'Wolne połączenie, zatrzymane przesyłanie.',
      line: 'Zaspałem. Serwer przestał czekać.',
      art: 'Leniwiec śpi zwisając z gałęzi, w połowie ziewnięcia; pod nim niedokończony list i długopis, obok klepsydra.',
    },
    409: {
      mean: 'Żądanie jest sprzeczne z obecnym stanem zasobu.',
      when: 'Zajęty e-mail przy rejestracji, konflikt wersji podczas edycji.',
      line: 'Byłem tu pierwszy! Odsuń się!',
      art: 'Dwie uparte kozy na wąskiej desce zwarły się rogami, między nimi duża iskra; żadna nie może przejść.',
    },
    413: {
      mean: 'Treść żądania przekracza dozwolony limit.',
      when: 'Wysyłanie za dużego pliku.',
      line: 'Za dużo! Nie zmieszczę!',
      art: 'Mała mysz wpycha ogromny krąg sera do swojej norki; ser utknął, a ściana pęka pod tabliczką „MAX 10 MB”.',
    },
    415: {
      mean: 'Serwer nie obsługuje tego formatu danych.',
      when: 'XML zamiast JSON, zły Content-Type.',
      line: 'Fuj! Tego nie jem! Sprawdź, co lubię.',
      art: 'Koala w śliniaczku odwraca się i zsuwa ze stołu talerz z pudełkiem „XML”, przytulając liść eukaliptusa z napisem „JSON”.',
    },
    418: {
      mean: 'Żartobliwy kod z RFC 2324: czajnik odmawia parzenia kawy.',
      when: 'Easter eggi w API. Miły bonus na rozmowie rekrutacyjnej.',
      line: 'Jestem czajnikiem. Kawy nie będzie.',
      art: 'Okrągły hipopotam w kształcie porcelanowego czajniczka wypuszcza parę; obok filiżanka kawy i ziarna przy znaku „zakaz kawy”.',
    },
    422: {
      mean: 'Żądanie przeczytano, ale dane nie przechodzą walidacji.',
      when: 'Tekst zamiast liczby, ujemny wiek, „email: banana”.',
      line: 'Przeczytałem. Ale wiek -5? Serio?',
      art: 'Dzięcioł w okrągłych okularach siedzi na porządnym formularzu: „name: Ann” ma zielony znaczek, „age: -5” i „email: banana” czerwone krzyżyki.',
    },
    429: {
      mean: 'Za dużo żądań w krótkim czasie; zadziałał limit.',
      when: 'Skrypt bez przerw, nagłówek Retry-After w odpowiedzi.',
      line: 'Stop! Za dużo. Daj odetchnąć.',
      art: 'Spocony chomik pędzi w kołowrotku, a z niego wylatuje strumień kopert; zacisk pod kołem je hamuje.',
    },
    500: {
      mean: 'Na serwerze zepsuło się coś nieoczekiwanego.',
      when: 'Nieobsłużony wyjątek w kodzie backendu.',
      line: 'To nie ty, to ja.',
      art: 'Mały jednorożec w panice: grzywa potargana, pot leci, a za nim ciągnie się długi ogon splątanego kodu.',
    },
    502: {
      mean: 'Bramka lub proxy przekazały żądanie dalej, ale dostały od serwera nieprawidłową odpowiedź.',
      when: 'Nginx przed backendem, który padł.',
      line: 'Przyszło zepsute. Ja tylko przekazuję!',
      art: 'Papuga na kablu między dwoma serwerami skrzeczy niezrozumiały dymek pełen symboli; serwer za nią dymi pod czerwoną lampką alarmową.',
    },
    503: {
      mean: 'Serwer jest chwilowo niedostępny: przeciążenie lub prace serwisowe.',
      when: 'Planowane prace serwisowe, przeciążony serwer.',
      line: 'Zamknięte z powodu remontu. Wróć później.',
      art: 'Duży niedźwiedź w szlafmycy śpi w przytulnej jaskini obok tabliczki „Closed for maintenance” i klucza.',
    },
    504: {
      mean: 'Bramka lub proxy przekazały żądanie dalej, ale nie doczekały się odpowiedzi od serwera.',
      when: 'Wolny backend za nginx lub CDN.',
      line: 'Czekałem i czekałem. Serwer milczy.',
      art: 'Aligator opiera się o otwartą furtkę ze stoperem w łapie i czeka; długa pusta ścieżka prowadzi do maleńkiego serwera w oddali.',
    },
  },
  // "What to test": short test cases, steps → expected result (RSP-11).
  qa: {
    102: [
      'Uruchom długą operację (np. import dużego pliku albo kopiowanie dużego folderu) i czekaj, niczego nie dotykając → strona czeka i pokazuje wynik, bez błędu timeoutu.',
      'Jeśli serwer ma wysyłać 102, powtórz długie żądanie w terminalu z curl -v → najpierw widać 102 Processing, a potem ostateczny status, np. 200.',
    ],
    200: [
      'Zapisz rekord ze znanymi wartościami, potem go otwórz (albo listę, w której jest) → każde pole pokazuje dokładnie to, co zapisano, niczego nie brakuje i nic nie jest zbędne.',
      'Otwórz listę, w której jeszcze nic nie ma (np. zamówienia nowego konta) → przyjazne „Na razie nic tu nie ma” i status 200, a nie strona błędu.',
      'Wyślij formularz z błędnymi danymi i sprawdź zakładkę Network → status 4xx, a nie 200 z komunikatem o błędzie ukrytym w środku.',
    ],
    201: [
      'Utwórz nowy element (np. komentarz lub zamówienie) i otwórz listę → nowy element jest na liście z dokładnie tymi wartościami, które wpisano.',
      'Wypełnij formularz tworzenia i szybko kliknij dwa razy „Wyślij” → tworzy się tylko jeden element.',
      'Utwórz element, skopiuj jego link i otwórz w nowej karcie → element się otwiera.',
    ],
    204: [
      'Usuń element z listy → znika od razu, bez komunikatu o błędzie, i nie wraca po odświeżeniu strony.',
      'Skopiuj link do elementu, usuń element, potem otwórz skopiowany link → strona „nie znaleziono” (404), a nie stary element.',
      'Otwórz rekord w dwóch kartach przeglądarki. Usuń go w pierwszej karcie, potem spróbuj usunąć w drugiej → system radzi sobie z tym łagodnie (np. „Nie znaleziono elementu”), bez błędu serwera.',
    ],
    301: [
      'Otwórz stary URL, który się przeniósł (np. stary link do produktu) → trafiasz na nową stronę, a zakładka Network pokazuje jedno przekierowanie 301, a nie łańcuch.',
      'Otwórz stary URL z dodanymi parametrami (np. ?page=2&sort=price) → nowa strona otwiera się z tymi samymi parametrami.',
      'Otwórz wersję http:// dowolnej strony → następuje przekierowanie na https:// ze statusem 301, a nie 302 ani kopia strony z 200.',
    ],
    302: [
      'Wyloguj się, otwórz stronę wymagającą logowania przez bezpośredni link, potem się zaloguj → lądujesz tam, gdzie mówią wymagania (z powrotem na tej stronie albo np. w panelu konta), a nie na stronie błędu czy pustej stronie.',
      'Znajdź parametr przekierowania w URL logowania (np. ?next=/orders), zamień go na zewnętrzną stronę (?next=https://example.com) i zaloguj się → zostajesz na naszej stronie.',
      'Wyślij formularz (np. checkout), potem naciśnij F5 na stronie potwierdzenia → brak ostrzeżenia o ponownym wysłaniu formularza i brak drugiego zamówienia.',
    ],
    304: [
      'Otwórz stronę, potem przeładuj ją z otwartą zakładką Network → obrazy, skrypty i style, które się nie zmieniły, wracają jako 304.',
      'Zmień coś widocznego (np. nazwę produktu w panelu admina), potem zwyczajnie przeładuj stronę → widać nową wartość, a nie starą z cache.',
      'Po wdrożeniu otwórz stronę w przeglądarce, która już ją odwiedzała, bez czyszczenia cache → strona działa bez błędów (bez mieszanki starych i nowych plików), a nowa wersja pokazuje się od razu albo w zadeklarowanym czasie cache.',
    ],
    400: [
      'Wyślij zepsuty JSON albo pomiń wymagane pole → status 400, a nie 500.',
      'Wyślij ten sam zepsuty request i przeczytaj komunikat o błędzie → mówi, co dokładnie jest nie tak (które pole, jaki format).',
      "Obejrzyj całą odpowiedź z błędem → w środku nie ma stack trace'a, ścieżek plików ani SQL.",
    ],
    401: [
      'Wyloguj się i otwórz prywatną stronę (albo wywołaj jej API) przez bezpośredni link → dostajesz stronę logowania albo status 401, a nie treść.',
      'Zaloguj się, poczekaj, aż sesja wygaśnie (albo usuń ciasteczko sesji), potem coś kliknij → system prosi o ponowne logowanie, a po zalogowaniu można kontynuować.',
      'Wyloguj się, naciśnij Wstecz w przeglądarce i spróbuj wykonać akcję na starej stronie → brak dostępu, system prosi o zalogowanie.',
    ],
    403: [
      'Zaloguj się jako zwykły użytkownik i otwórz URL admina przez bezpośredni link (np. /admin) → strona admina się nie otwiera (brak dostępu, strona logowania albo 404, zgodnie z wymaganiami).',
      'Zaloguj się jako użytkownik A, otwórz jedno ze swoich zamówień i zmień id w URL na zamówienie użytkownika B → zamówienie B się nie pokazuje.',
      'Jako admin skopiuj z DevTools request akcji dostępnej tylko dla admina; jako zwykły użytkownik wyślij ten sam request → status 403, nic się nie zmienia.',
    ],
    404: [
      'Otwórz URL z literówką (np. /prodcts) → przyjazna strona 404 z drogą powrotu (menu, wyszukiwarka albo link do strony głównej).',
      'Otwórz element i zmień jego id w URL na nieistniejące (np. 999999) → strona 404, a nie błąd serwera.',
      'Otwórz nieistniejącą stronę z otwartą zakładką Network → status to naprawdę 404, a nie 200 („soft 404”).',
    ],
    405: [
      'Wyślij DELETE do endpointu, który tylko odczytuje dane (np. publiczna lista) → status 405, nic nie zostaje usunięte.',
      'Obejrzyj nagłówki tej odpowiedzi 405 → jest nagłówek Allow z listą dozwolonych metod.',
      'Wypróbuj na endpoincie każdą nieobsługiwaną metodę → zawsze 405, nigdy 404 ani 500.',
    ],
    408: [
      'W DevTools ustaw sieć na Slow 3G i wyślij duży formularz albo duży plik → po chwili pojawia się jasny komunikat o przekroczeniu czasu, a nie niekończące się kółko ładowania.',
      'Po komunikacie o timeoucie przełącz sieć z powrotem na normalną i spróbuj ponownie → działa, a wpisane dane wciąż są w formularzu.',
    ],
    409: [
      'Zarejestruj się na e-mail, który ma już konto → nowe konto nie powstaje, a komunikat jest taki, jak mówią wymagania (wprost „Ten e-mail jest już używany” albo neutralne „Sprawdź skrzynkę”).',
      'Otwórz ten sam rekord w dwóch kartach. Zmień i zapisz go w pierwszej, potem zmień i zapisz w drugiej → drugie zapisanie ostrzega o konflikcie, zamiast po cichu nadpisać pierwszą zmianę.',
      'Przeczytaj komunikat o konflikcie → mówi, co dokładnie się kłóci (które pole albo która wersja).',
    ],
    413: [
      'Znajdź limit uploadu (np. 10 MB) i wyślij pliki tuż poniżej, dokładnie na limicie i tuż powyżej → zachowanie na granicy zgadza się z wymaganiami (≤ czy <), a wszystko większe jest odrzucane.',
      'Porównaj limit z podpowiedzi przy polu uploadu z rozmiarem, który faktycznie jest odrzucany → zgadzają się.',
      'Wyślij plik wyraźnie za duży → jasny komunikat z dozwolonym rozmiarem, a nie zerwane połączenie czy niekończący się upload.',
    ],
    415: [
      'Wyślij poprawny JSON z Content-Type: text/plain → status 415, a nie 500.',
      'Wyślij te same dane jako XML albo form-data do endpointu, który przyjmuje tylko JSON → status 415 z komunikatem, jakiego formatu oczekuje.',
    ],
    418: [
      'Jeśli produkt ma easter egga (np. /teapot), wywołaj go, a potem kilka prawdziwych endpointów → prawdziwe działają normalnie.',
      'Po wywołaniu easter egga sprawdź monitoring i alerty → brak alarmu o nieznanym błędzie.',
    ],
    422: [
      'Wpisz -5 w polu wieku (albo błędny e-mail: „banana”, „anna@”, „@mail.com”, „anna@@mail.com”, „anna k@mail.com”) i wyślij → komunikat o błędzie tuż pod tym polem, formularz nie zostaje wysłany.',
      'Wypełnij kilka pól błędnymi wartościami, a resztę poprawnymi, potem wyślij → wszystkie błędy widać naraz, a poprawne wartości zostają w polach.',
      'Sprawdzaj wartości graniczne po kolei: puste pole wymagane, maksymalna długość + 1 znak, data urodzenia w przyszłości, 29 lutego w roku nieprzestępnym → każda jest odrzucana z jasnym powodem.',
    ],
    429: [
      'Znajdź zadeklarowany limit (dokumentacja, nagłówek odpowiedzi albo zapytaj developera), np. 5 prób logowania na minutę; zrób dokładnie tyle prób, potem jeszcze jedną → zablokowana jest tylko ta dodatkowa.',
      'Gdy czas blokady minie, spróbuj ponownie → znów działa.',
      'Dojdź do limitu jako użytkownik A, potem od razu spróbuj jako użytkownik B w innej przeglądarce → użytkownik B nie powinien być zablokowany.',
    ],
    500: [
      "W DevTools (zakładka Elements) usuń z pola maxlength, required lub pattern i wyślij formularz z nieoczekiwanymi danymi: emoji, tekst o jeden znak dłuższy niż limit backendu lub bazy, <script>, ' OR 1=1 → brak 500: albo normalny wynik, albo błąd walidacji.",
      'Jeśli formularz sprawdza dane JavaScriptem, wyślij te same dane z pominięciem formularza, prosto do serwera → znów brak 500.',
      'Jeśli 500 jednak wystąpi, spójrz na stronę → komunikat dla użytkownika bez informacji technicznych (np. „Coś poszło nie tak, spróbuj ponownie”).',
      'Po 500 sprawdź logi lub monitoring → błąd tam jest, z czasem, URL i szczegółami requesta.',
    ],
    502: [
      'Na środowisku testowym zatrzymaj usługę backendu i otwórz stronę → przyjazna strona błędu, a nie surowa strona nginx czy proxy.',
      'Przeczytaj tę stronę błędu i jej odpowiedź → brak wewnętrznych adresów IP, nazw hostów i wersji serwera.',
      'Uruchom backend ponownie i przeładuj stronę → działa bez żadnych dodatkowych kroków.',
    ],
    503: [
      'Włącz tryb planowanych prac serwisowych (albo otwórz stronę podczas wdrożenia) → strona serwisowa z przewidywanym czasem powrotu, a nie rozsypany layout.',
      'Otwórz stronę serwisową z otwartą zakładką Network → status 503, a nie 200.',
      'Podczas testu obciążeniowego obserwuj odpowiedzi przy rosnącym ruchu → przy przeciążeniu część requestów dostaje 503, ale strona nie pada całkowicie i wraca do normy, gdy ruch spada.',
    ],
    504: [
      'Uruchom najwolniejszą operację, jaką znajdziesz (np. raport roczny albo pełny eksport) → po timeoucie pojawia się jasny komunikat, a nie niekończące się kółko ładowania.',
      'Uruchom bardzo długą operację i opuść stronę → operacja trwa w tle, a po zakończeniu dostajesz powiadomienie (albo gotowy plik).',
      'Po komunikacie o timeoucie naciśnij „Spróbuj ponownie” → operacja startuje od nowa bez ponownego wpisywania filtrów czy danych.',
    ],
  },
  // Traps: title, rule and the situations to sort, in the order of data/http/traps.js (the answers live there).
  traps: {
    '401-403': {
      title: 'Whoowl czy Nopelican?',
      rule: '401: pokaż, kim jesteś, i wejdziesz. 403: wiemy, kim jesteś, wciąż nie.',
      s: [
        'Token wygasł.',
        'Zalogowany użytkownik usuwa cudze zamówienie.',
        'Request nie ma nagłówka Authorization.',
        'Zwykły użytkownik otwiera /admin.',
      ],
    },
    '301-302': {
      title: 'Relocrab czy Brbat?',
      rule: '301: przeniósł się na stałe. 302: tymczasowo gdzie indziej, stary adres wciąż jest właściwy.',
      s: [
        'Strona przeniosła się na stałe na nową domenę.',
        'Po zalogowaniu wracasz na poprzednią stronę.',
        'Wszystkie adresy http na stałe prowadzą na https.',
        'Na czas wyprzedaży strona główna przekierowuje na stronę promocji.',
      ],
    },
    '200-201-204': {
      title: 'Okayak, Buildbeaver czy Nullwing?',
      rule: '200: oto wynik. 201: powstało coś nowego. 204: zrobione, nie ma czego pokazać.',
      s: [
        'GET /orders zwrócił listę zamówień.',
        'POST /orders utworzył nowe zamówienie.',
        'DELETE /orders/42 się udał, bez treści odpowiedzi.',
      ],
    },
    '408-503': {
      title: 'Slowth czy Hibearnate?',
      rule: '408: to ty, klient, jesteś za wolny. 503: serwer śpi.',
      s: ['Klient zaczął wysyłać duży plik i utknął.', 'Na serwerze trwają planowane prace serwisowe.'],
    },
    '500-502': {
      title: 'Panicorn czy Parroxy?',
      rule: '500: zepsuł się sam serwer. 502: proxy przekazało żądanie dalej i dostało od serwera śmieci.',
      s: ['Nieobsłużony wyjątek w kodzie backendu.', 'Nginx nie dostał poprawnej odpowiedzi od backendu.'],
    },
    '429-503': {
      title: 'Spamster czy Hibearnate?',
      rule: '429: za dużo requestów od ciebie. 503: serwer leży dla wszystkich.',
      s: ['Twój skrypt wysyła tysiąc requestów na sekundę.', 'Serwer jest przeciążony i nikomu nie odpowiada.'],
    },
    '400-404': {
      title: 'Garblin czy Nowherret?',
      rule: '400: nie da się przeczytać requesta. 404: przeczytany, ale nic tam nie ma.',
      s: ['W JSON-ie brakuje zamykającego nawiasu klamrowego.', 'GET /users/99999, a taki użytkownik nie istnieje.'],
    },
    '404-405': {
      title: 'Nowherret czy Verbadger?',
      rule: '404: pod tym adresem nikt nie mieszka. 405: adres istnieje, ale ta metoda nie jest tu przyjmowana.',
      s: [
        'DELETE /products, choć lista produktów jest tylko do odczytu.',
        'GET /prodcts z literówką w adresie.',
        'PUT na /login, który przyjmuje tylko POST.',
        'GET /orders/777 dla zamówienia, które usunięto.',
      ],
    },
    '409-422': {
      title: 'Clashgoat czy Nitpecker?',
      rule: '409: dane są w porządku, ale kłócą się z tym, co już istnieje. 422: same dane nie mają sensu.',
      s: [
        'Rejestracja na e-mail, który jest już zajęty.',
        'Rejestracja na e-mail „banana”.',
        'Dwie osoby edytują ten sam rekord, a druga zmiana opiera się na nieaktualnej wersji.',
        'W polu wieku jest −5.',
      ],
    },
    '400-422': {
      title: 'Garblin czy Nitpecker?',
      rule: '400: requesta nie da się nawet przeczytać. 422: przeczytano go, ale wartości nie mają sensu. 400 to ogólny błąd klienta: gdy pasuje bardziej konkretny kod, serwer używa tamtego.',
      s: [
        'JSON ma niezamknięty cudzysłów i parser się wykłada.',
        'JSON jest poprawny, ale data urodzenia jest w przyszłości.',
        'Body requesta jest ucięte w połowie.',
        'Zamówienie na −3 sztuki.',
      ],
    },
    '400-415': {
      title: 'Garblin czy Pickoala?',
      rule: '400: format właściwy, ale request zepsuty. 415: serwer w ogóle nie przyjmuje tego formatu. 400 to ogólny błąd klienta: gdy pasuje bardziej konkretny kod, serwer używa tamtego.',
      s: [
        'Content-Type: application/xml do endpointu, który przyjmuje tylko JSON.',
        'Content-Type: application/json, ale treść to zepsuty JSON.',
        'Awatar wysłany jako .exe zamiast .png.',
        'JSON ma przecinek po ostatnim polu.',
      ],
    },
    '502-504': {
      title: 'Parroxy czy Waitgator?',
      rule: '502: proxy przekazało żądanie dalej i dostało od serwera śmieci. 504: nie doczekało się odpowiedzi od serwera.',
      s: [
        'Nginx dostał nieprawidłową odpowiedź od backendu.',
        'Backend buduje raport 2 minuty, a proxy czeka tylko 60 sekund.',
        'Backend się restartuje i zrywa połączenie w środku odpowiedzi.',
        'Baza danych się zawiesiła, więc backend nigdy nie odpowiedział bramce.',
      ],
    },
    '408-504': {
      title: 'Slowth czy Waitgator?',
      rule: '408: wolny klient; serwer przestał czekać na request. 504: wolny serwer za bramką; bramka przestała czekać na odpowiedź.',
      s: [
        'Telefon na słabym internecie mobilnym zaczyna wysyłać formularz, a request utyka w połowie.',
        'CDN nie dostał na czas odpowiedzi od twojego serwera.',
        'Klient otworzył połączenie i nic nie wysyła.',
        'Proxy czekało na mikroserwis płatności, który milczy.',
      ],
    },
  },
  // Nagłówek i stopka strony (RSP-156): takie same na każdej stronie zoo.
  site: {
    home: 'Strona główna', // breadcrumbs, first level (RSP-234)
    crumbs: 'Okruszki', // breadcrumbs landmark name
    git: 'Git', // breadcrumbs, the git rubric
    nav: 'Menu strony',
    langHint: {
      label: 'Język strony',
      text: 'Mnemozoo jest też w języku polskim.',
      open: 'Otwórz',
      close: 'Zamknij',
    },
    map: 'Mapa',
    about: 'O projekcie',
    foot: 'Oryginalne postacie i teksty; nazwy statusów według rejestru IANA.',
    news: 'Co nowego', // footer and "How to use" link to the What's new page (RSP-145)
    contact: 'Błąd? Opinia?', // footer mail link (RSP-139, RSP-147)
    mail: 'e-mail', // screen-reader note after the footer mail link
    page: 'Strona', // first line of the feedback mail: "Strona: <address>"
    ext: 'strona zewnętrzna', // screen-reader note after LinkedIn and GitHub in the footer
  },
  // "What's new" page /<lang>/news/ (RSP-145): page texts; entries in the order of data/news.js, items in the
  // order of its kinds. Plain language, what the visitor gets, no ticket numbers.
  news: {
    title: 'Co nowego · Mnemozoo',
    h1: 'Co nowego',
    lead: 'Co się zmieniło w Mnemozoo, od najnowszych.',
    kinds: { new: 'Nowe', improved: 'Ulepszone', fixed: 'Naprawione' },
    bug: 'Widzisz buga? Daj znać w zoo', // link under every entry: mail about a mistake in it (RSP-230, Maryna 2026-11-29)
    bugSubject: (t) => `Bug w wydaniu „${t}”`, // subject of that mail; t = the entry's title
    reported: 'Dzięki za cynk!', // mark on a news item reported by a visitor (RSP-238)
    entries: {
      'small-fixes': {
        title: 'Drobne poprawki',
        items: [
          'Sytuacje w Pułapkach pojawiają się za każdym razem w nowej kolejności, więc odpowiedzi nie da się odgadnąć po schemacie.',
          'W Treningu symbol grupy kodów jest teraz w lewym dolnym rogu obrazka.',
        ],
      },
      'git-open': {
        title: 'Wszystkie karty git są otwarte',
        line: 'Adwent się skończył: 25 poleceń gita jest teraz na jednej stronie.',
        items: [
          'Karty można ułożyć według procesu, alfabetycznie albo według grup.',
          'Grupy są objaśnione, np. „Strych: commity, gałęzie i tagi”.',
        ],
      },
      'test-algebra': {
        title: 'Algebra testowania',
        line: 'Nowa rubryka w Laboratorium. Pierwsze zadanie: „Autobus, którego nie było”.',
        items: ['Cztery poziomy testowania na jednej prawdziwej podróży. Rozwiąż, który jest który.'],
      },
      pebbles: {
        title: 'Kamyki i poprawki',
        items: [
          'Wygląd gościnnych mnemonik.',
          'Link „Wypróbuj” jest na wszystkich kartach, które można przećwiczyć na karuzeli curl.',
          'Czytnik ekranu ogłasza zmianę trybu w Treningu.',
        ],
      },
      guests: {
        title: 'Ekspozycja gościnna',
        line: 'Mnemoniki i heurystyki innych autorów, które lubię, zamieszkały teraz w zoo.',
        items: [
          'SPIES, SFDIPOT i SPIFFy, każda z rozszyfrowaniem, autorem i linkiem do pierwotnego źródła.',
          'Do każdej jest przetestowany prompt albo gotowy skill dla asystenta AI, wypróbowany na samym Mnemozoo.',
        ],
      },
      playground: {
        title: 'Plac zabaw',
        line: 'Nowa strefa zabaw w zoo, nasza „piaskownica”. Zaczynamy od curl.',
        items: [
          'Karuzela curl: skopiuj request z przeglądarki, zmień go w terminalu i dostań 11 różnych odpowiedzi serwera, od 301 do 429.',
          'Na kartach punkty „Co testować”, które można przećwiczyć, mają teraz link „Wypróbuj” do karuzeli.',
          'Link do DevTools na kartach prowadzi do dokumentacji Twojej przeglądarki.',
        ],
      },
      breadcrumbs: {
        title: 'Okruszki',
        line: 'Zawsze widać, gdzie jesteś na stronie, i można cofnąć się o krok.',
        items: [
          'Okruszki na każdej stronie: Strona główna › Git › git status.',
          'Karta git status wyjaśnia krótkie oznaczenia M, A, ?? i U, a „itd.” prowadzi do pełnej listy w dokumentacji.',
        ],
      },
      'git-fixes': {
        title: 'Poprawki na kartach git',
        line: 'Dwa drobiazgi, które przeszkadzały w czytaniu kart git.',
        items: [
          'Na szerokich ekranach „Dokumentacja” nie najeżdża już na kartę git podczas przewijania.',
          '„Często mylone z” nie otwiera już komend, których dzień w kalendarzu adwentowym jeszcze nie nadszedł.',
        ],
      },
      lab: {
        title: 'Laboratorium',
        line: 'Mnemoniki stworzone dla siebie.',
        items: [
          '„Testowanie w kółko”: BVT, smoke, sanity, regresja i retest na jednym kole produktu.',
          '„Dokumentacja” na kartach git ma teraz wszędzie ten sam rozmiar i jedną czcionkę, także na Macu.',
          'Laboratorium i ekspozycja gościnna są teraz na mapie zoo na stronie głównej.',
        ],
      },
      'git-launch': {
        title: 'Git otwiera drzwi',
        line: 'Adwent się zaczął: od 1 do 25 grudnia codziennie otwiera się nowe polecenie git, wyjaśnione domową scenką.',
        items: [
          'Ściana adwentowa: okienko otwiera się w swoim dniu, przegapione dni też można otworzyć, a ściana pamięta otwarte.',
          'Każde polecenie ma ilustrację-skojarzenie: domową scenkę, w której często podpowiada zwierzątko.',
          'Strona każdego polecenia: co robi, przydatne parametry jako pełne polecenia i domowe wyjaśnienie do każdego.',
          'Niebezpieczne polecenia mają znak „!” i ramkę „Uwaga”: jak nie stracić tego, co zrobione.',
          '„Dokumentacja” na każdej karcie: polecenie dla git help i link do podręcznika na git-scm.com.',
          'Pod kartą są kółka sąsiednich dni, więc nie trzeba wracać na ścianę.',
        ],
      },
      'site-look': {
        title: 'Nowy wygląd strony',
        line: 'Stronę łatwiej czytać, a o bugu można dać znać z każdej wiadomości.',
        items: [
          'Większe czcionki, równe odstępy i ciepłe kolory na całej stronie.',
          'Pod każdą wiadomością jest link, by zgłosić buga. Wskazówki rodzimych użytkowników języka są bardzo mile widziane.',
        ],
      },
      'advent-preview': {
        title: 'Git się wprowadza',
        line: 'Git w Mnemozoo: od 1 grudnia codziennie nowe polecenie wyjaśnione domową scenką.',
        items: [
          'Ściana adwentowa: 25 okienek, pierwsze otwiera się 1 grudnia.',
          'Grupy poleceń git mają ikony, nie tylko kolor.',
          'Adresy bez języka od razu otwierają stronę po angielsku z propozycją przejścia na Twój język.',
        ],
      },
      'footer-news': {
        title: 'Stopka i nowości',
        line: 'Teraz łatwo do nas napisać i sprawdzić, co zmieniło się na stronie.',
        items: [
          'Teraz możesz zostawić opinię lub zgłosić błąd, klikając link w stopce.',
          'Wszystkie zmiany na stronie są teraz zebrane w jednym miejscu — tutaj.',
          'Linki do LinkedIn i GitHub są teraz na dole każdej strony.',
        ],
      },
      visitors: {
        title: 'Odwiedzający',
        line: 'Strona pamięta Twój język i szybciej otwiera się na telefonie.',
        items: [
          'Strona otwiera się w języku, który wybrano ostatnio.',
          'Na telefonie strony pojawiają się szybciej.',
          'Liczymy wizyty bez plików cookie i nie śledzimy Cię.',
        ],
      },
    },
  },
  // Laboratorium /<lang>/lab/ (RSP-209) i „Testowanie w kółko" /<lang>/lab/geometry/circles/ (RSP-211). Wersja robocza.
  lab: {
    title: 'Laboratorium · Mnemozoo',
    description: 'Moje własne mnemoniki i schematy dla testerów: rodzaje testów na jednym kole produktu i nie tylko.',
    sign: 'Własne metody',
    h1: 'Laboratorium',
    name: 'Laboratorium',
    toGuests: 'Mnemoniki innych autorów są w ekspozycji gościnnej.',
    toGuestsGo: 'Do ekspozycji gościnnej →',
    geometry: {
      title: 'Geometria testowania · Laboratorium · Mnemozoo',
      name: 'Geometria testowania',
      short: 'Geometria', // the rubric's heading on the Lab page (review 10); its own page keeps the full name
      description: 'Rodzaje testów jako figury: którą część produktu sprawdzamy i jak głęboko.',
    },
    circles: {
      title: 'Testowanie w kółko · Laboratorium · Mnemozoo',
      description: 'BVT, smoke, sanity, regresja, retest i zwykły wtorek na jednym kole produktu.',
      name: 'Testowanie w kółko',
      crumb: 'W kółko',
      card: 'BVT, smoke, sanity, regresja, retest i zwykły wtorek na jednym kole produktu.',
      go: 'Zobacz koło →',
      lead: 'Spróbujmy pokazać na kołach różnicę między rodzajami testów. Diagram jest uproszczony: pokazuje sześć rodzajów, a nie wszystkie. Ale sprawdź, czy zgadza się z twoim doświadczeniem.',
      howTitle: 'Jak czytać koło',
      legend: {
        core: 'funkcjonalność krytyczna',
        build: 'build (wdrożenie)',
        new: 'nowa funkcjonalność',
        bug: 'naprawiony błąd',
        shallow: 'płytko',
        deep: 'głęboko',
        either: 'głębokość testów zależy od tego, jak ważna jest funkcjonalność',
      },
      panelsLabel: 'Sześć rodzajów testów',
      panels: {
        bvt: {
          name: 'BVT',
          caption: 'build żyje',
          line: 'Zakreskowany jest tylko środek: sprawdzamy, że build się wdrożył i uruchamia. Funkcjonalności jeszcze nie ruszamy.',
          alt: 'Zakreskowane tylko fioletowe kółko w środku.',
        },
        smoke: {
          name: 'Smoke',
          caption: 'krytyczne, płytko',
          line: 'Funkcjonalność krytyczna jest zakreskowana: przechodzimy wszystkie główne scenariusze, ale płytko. Czy ten build w ogóle da się testować?',
          alt: 'Zakreskowane wewnętrzne koło, środek nie.',
        },
        sanity: {
          name: 'Sanity',
          caption: 'przekrój do krytycznego',
          line: 'Cienki pełny klin: jedna ścieżka przez nową funkcjonalność aż do funkcjonalności krytycznej. Czy zmianę warto testować dalej?',
          alt: 'Cienki pełny klin od nowego sektora przez funkcjonalność krytyczną do środka.',
        },
        regression: {
          name: 'Regresja',
          caption: 'stare w całości',
          line: 'Wszystko stare jest w paski: sprawdzamy, że zmiana niczego nie zepsuła. Płytko lub głęboko — zależnie od ryzyka.',
          alt: 'Całe koło w paski oprócz nowego sektora i środka.',
        },
        retest: {
          name: 'Retest',
          aka: '(confirmation testing)',
          caption: 'tylko ten błąd',
          line: 'Wypełniony jest tylko pierścień wokół błędu: sprawdzamy, że naprawiono właśnie ten błąd, i nic obok.',
          alt: 'Tylko pełny pierścień wokół błędu.',
        },
        tuesday: {
          name: 'Zwykły wtorek',
          caption: 'wszystko razem',
          line: 'Build zakreskowany, nowe — pełne aż do funkcjonalności krytycznej, stare — w paski, do tego pierścień retestu: tak wygląda testowanie wydania z nową funkcjonalnością i poprawionym błędem.',
          alt: 'Zakreskowany środek, nowy sektor pełny aż do środka, reszta w paski, pełny pierścień wokół błędu.',
        },
      },
      istqbTitle: 'Jak to nazywa ISTQB',
      istqb:
        'W glosariuszu ISTQB sanity test to synonim smoke test. W praktyce często się je rozróżnia: smoke — szeroko i płytko, sanity — wąsko i głęboko. Ta strona pokazuje znaczenie praktyczne. Retest w ISTQB to confirmation testing.',
    },
    algebra: {
      title: 'Algebra testowania · Laboratorium · Mnemozoo',
      name: 'Algebra testowania',
      short: 'Algebra',
      description: 'Testowanie jako zadania z treścią: z punktu A do punktu B, z niewiadomymi do rozwiązania.',
    },
    bus: {
      title: 'Autobus, którego nie było: poziomy testowania · Laboratorium · Mnemozoo',
      description:
        'Poziomy testowania na jednej prawdziwej podróży: co sprawdzają testy jednostkowe, integracyjne, systemowe i akceptacyjne i którego poziomu użyć do czego.',
      name: 'Autobus, którego nie było',
      crumb: 'Autobus, którego nie było',
      card: 'Testy jednostkowe, integracyjne, systemowe i akceptacyjne na jednej prawdziwej podróży: rozwiąż poziomy A–D.',
      go: 'Rozwiąż poziomy →',
      lead: 'Sobota, Høje Taastrup. Aplikacja obiecuje: pociąg przyjeżdża o 12:25, 5 minut pieszo, autobus odjeżdża o 12:28, w drodze 27 minut. Brzmi świetnie, dopóki nie zaczniesz liczyć.\nNa ekranie są cztery niewiadome poziomy testowania: A, B, C i D.\nRozwiąż, który jest który.',
      art: {
        screenAlt:
          'Ekran trasy w aplikacji: pociąg RE do Høje Taastrup o 12:25, 5 minut pieszo, autobus 115 o 12:28 według rozkładu, także o 13:28; 27 minut, przyjazd 12:35. A obejmuje cały ekran, C pojedyncze godziny, D łączy przyjazd pociągu z odjazdem autobusu.',
        stopAlt: 'B obejmuje przystanek: człowiek czeka pod tabliczką 115, a prawdziwy autobus przyjeżdża o 12:44.',
        train: 'pociąg RE, 2 stacje',
        min: 'min',
        walk: 'pieszo, 300 m',
        scheduled: 'Według rozkładu',
        also: 'Także o 13:28',
        arrival: 'przyjazd 12:35',
      },
      quizLabel: 'Niewiadome poziomy A–D',
      question: (letter) => `Poziom ${letter} = ?`,
      options: (letter) => `Poziom ${letter}`,
      answers: 'Odpowiedzi',
      right: (name) => `Tak: ${name}.`,
      wrong: (name) => `Nie, to nie ${name}. Spróbuj jeszcze raz.`,
      showAll: 'Pokaż wszystkie odpowiedzi',
      hideAll: 'Ukryj odpowiedzi',
      more: 'Omówienie: poziomy testowania, co widzi każdy z nich i jak wybrać',
      levels: {
        unit: 'Jednostkowe',
        integration: 'Integracyjne',
        system: 'Systemowe',
        acceptance: 'Akceptacyjne',
      },
      why: {
        A: 'Cała trasa od zapytania do odpowiedzi: 27 minut, przyjazd 12:35, oznaczenie „Według rozkładu”. Cały produkt sprawdza się względem wymagań.',
        B: 'Człowiek na przystanku, a autobus przyjeżdża o 12:44. Czy zdążył na czas? Nie: autobus przyjechał 16 minut później.',
        C: 'Każda liczba osobno: 12:25, 5 min, 12:28. I każda jest poprawna.',
        D: 'Połączenie między pociągiem a autobusem: 12:25 + 5 min = 12:30, a autobus odjeżdża o 12:28. Przesiadka na minus dwie minuty.',
      },
      misses: 'Czego nie widzi:',
      sections: {
        unit: {
          h: 'Jednostkowe (unit testing): każda liczba osobno',
          p: 'Sprawdzamy jedną funkcję w izolacji.',
          items: [
            ['walkTime(300 m)', '5 min ✓'],
            ['getDeparture(115, Høje Taastrup St.)', '12:28 ✓'],
            ['getArrival(RE, Høje Taastrup)', '12:25 ✓'],
          ],
          after: [],
          misses: ['co się stanie, gdy te funkcje się spotkają.'],
        },
        integration: {
          h: 'Integracyjne (integration testing): liczby razem',
          p: 'Sprawdzamy, jak części przekazują sobie wynik.',
          items: ['przyjazd 12:25 + 5 min pieszo = 12:30', 'autobus o 12:28'],
          after: [
            'Przesiadka na minus dwie minuty. Test, który by to złapał: „trasa nie jest proponowana, jeśli przyjazd + przejście + zapas > odjazd”.',
          ],
          misses: ['czy cała trasa jest pokazana poprawnie: czas podróży, przyjazd, oznaczenia.'],
        },
        system: {
          h: 'Systemowe (system testing): cała trasa',
          p: 'Sprawdzamy całą aplikację, od zapytania do odpowiedzi, względem wymagań.',
          items: [
            'trasa pokazana w całości: 27 min, przyjazd 12:35',
            'przy autobusie jest „Według rozkładu”: danych na żywo nie ma i aplikacja o tym informuje',
          ],
          after: ['Test: „bez danych na żywo godziny są oznaczone jako według rozkładu”.'],
          misses: ['czy wymagania uwzględniają, że autobus może się spóźnić.'],
        },
        acceptance: {
          h: 'Akceptacyjne (acceptance testing): człowiek na przystanku',
          p: 'Sprawdzamy, czy produkt rozwiązuje problem człowieka, a nie tylko czy spełnia specyfikację.',
          items: [],
          after: [
            'Kryterium akceptacji „pasażer, który jedzie według trasy, dociera na czas” nie jest spełnione: autobus przyjechał 16 minut później. Spóźnienie nie zależy od aplikacji, więc widać je tylko w monitoringu, który porównuje planowane odjazdy z rzeczywistymi.',
          ],
          misses: [],
        },
      },
      decideTitle: 'Poziomy testowania: gdzie patrzeć i którego użyć do czego',
      decideRows: {
        question: 'Co chcę sprawdzić',
        object: 'Co jest testowane',
        real: 'Rzeczywistość / Dekoracje (zaślepki, mocki)',
        basis: 'Względem czego',
        who: 'Kto',
        when: 'Kiedy: faza SDLC',
        trip: 'W naszej podróży',
      },
      decide: {
        unit: {
          question:
            'Czy *jedna* reguła lub obliczenie działa poprawnie samo w sobie? (Na przykład: ile minut zajmuje przejście 300 m.)',
          object: 'jedna funkcja lub klasa, reszta zastąpiona zaślepkami',
          real: 'Prawdziwa jest jedna funkcja. Dekoracje: cała reszta, w tym rozkład.',
          basis: 'kod i zamiar programisty: co funkcja zwraca dla danego wejścia',
          who: 'programiści, w trakcie pisania kodu',
          when: 'Implementacja (development). Programista pisze test razem z kodem i uruchamia go lokalnie oraz w CI przy każdym pushu. Wynik w kilka sekund.',
          trip: '12:25, 5 min i 12:28 osobno: każda liczba jest poprawna, testy są zielone',
        },
        integration: {
          question: 'Czy *części przekazują sobie* właściwe dane: format, jednostki, czas?',
          object: 'punkt styku: jak jedna część przekazuje wynik drugiej, także zewnętrznemu dostawcy',
          real: 'Prawdziwe są pociąg i autobus razem. Dekoracje: dostawca rozkładu (nagrana odpowiedź).',
          basis: 'umowa (kontrakt) między częściami: format, jednostki, czas, reguły',
          who: 'programiści razem z QA',
          when: 'Implementacja i build, potem testowanie. Połączenia między modułami sprawdza się w CI na pull requeście, przed scaleniem. Na środowisku testowym (internal test) testy integracyjne idą obok systemowych: sprawdza się tam połączenia widoczne dopiero w zbudowanym produkcie, między własnymi serwisami i z zewnętrznymi systemami, jak feed rozkładu.',
          trip: '12:25 + 5 min = 12:30, a autobus odjeżdża o 12:28: przesiadka na minus dwie minuty',
        },
        system: {
          question: 'Czy cała aplikacja, od zapytania do odpowiedzi, robi to, co zapisano w *wymaganiach*?',
          object: 'cała aplikacja od zapytania do odpowiedzi, tak jak widzi ją użytkownik',
          real: 'Prawdziwa jest cała aplikacja. Dekoracje: tylko dane na żywo.',
          basis: 'wymagania i specyfikacja produktu',
          who: 'QA (testerzy)',
          when: 'Faza testowania. Nową funkcję wdraża się na środowisko testowe (internal test, staging) razem z całym produktem. Tester sprawdza względem wymagań samą funkcję i to, czy niczego obok nie zepsuła. Przed wydaniem cały produkt przechodzi się jeszcze raz (regresja).',
          trip: 'trasa pokazana w całości: 27 min, przyjazd 12:35 i oznaczenie „Według rozkładu”',
        },
        acceptance: {
          question: 'Czy człowiek naprawdę *osiąga swój cel w prawdziwym świecie*?',
          object: 'czy produkt rozwiązuje problem człowieka w prawdziwym świecie',
          real: 'Prawdziwe jest wszystko, łącznie z autobusem na drodze. Dekoracji brak.',
          basis: 'kryterium akceptacji: „kto jedzie według trasy, dociera na czas”',
          who: 'produkt i użytkownicy; po wydaniu monitoring',
          when: 'Akceptacja przed wydaniem (UAT, beta z prawdziwymi ludźmi), potem utrzymanie: monitoring i opinie z produkcji.',
          trip: 'człowiek na przystanku, a autobus przyjeżdża o 12:44',
        },
      },
      moral:
        'Zielone testy jednostkowe nie znaczą jeszcze „produkt działa”, a „działa” nie znaczy jeszcze „działa tak, jak trzeba”.',
      debugTitle: 'Podebugujemy?',
      debugIntro: 'Ta sama podróż, cztery nowe bugi. Na którym poziomie zostanie znaleziony każdy z nich?',
      debugLabel: 'Cztery nowe bugi',
      debugNext: '4 z 4. Podebugujemy? ↓',
      debug: {
        walk: [
          'Pieszo',
          '`walkTime(300 m)` zwraca 50 minut.',
          'Błąd wewnątrz jednej funkcji: dzieli przez 6 zamiast przez 60.',
        ],
        tz: [
          'Strefy czasowe',
          'Przyjazd pociągu przychodzi w UTC, odjazd autobusu w czasie lokalnym. Aplikacja liczy 11:25 + 5 = 11:30 i proponuje autobus o 12:28 jako wygodną przesiadkę.',
          'Każda część ma rację, a na styku mieszają się jednostki czasu.',
        ],
        label: [
          'Oznaczenie',
          'Wszystkie godziny są poprawne, ale brakuje oznaczenia „Według rozkładu”, choć danych na żywo też nie ma.',
          'Rozbieżność z wymaganiem, widoczna dopiero w całym produkcie.',
        ],
        live: [
          'Na żywo',
          'Aplikacja pokazuje autobus na żywo o 12:31, a on przyjeżdża o 12:44.',
          'Kod ma rację co do danych, które dostał, a człowiek i tak nie dojechał na czas. Warto sprawdzić też kontrakt: świeżość danych na żywo.',
        ],
      },
      seriousTitle: 'A teraz trochę poważniej',
      serious: [
        [
          'Reguła, której nikt nie zapisał',
          'Minimalny czas na przesiadkę to reguła biznesowa. W naszej aplikacji nie jest nigdzie zapisana. Dlatego wszystkie testy jednostkowe są zielone, i testy, które AI wygeneruje do tego kodu, też będą zielone: sprawdzają kod względem samego kodu, a nie względem reguły. Reguły, która istnieje tylko w czyjejś głowie, nie złapie żaden poziom. Najpierw trzeba ją zapisać: *przyjazd + przejście + zapas ≤ odjazd*. Ile minut zapasu, decyduje produkt, a nie test.',
        ],
        [
          'Niezmiennik zamiast przykładu',
          'Test na przykładzie sprawdza jedną przesiadkę: 12:25 + 5 > 12:28. Niezmiennik sprawdza każdą. Test property-based generuje tysiące tras i dla każdej proponowanej musi zachodzić *przyjazd + przejście + zapas ≤ odjazd*. Jeśli nie, generator pokaże najmniejszą trasę, na której reguła się łamie.',
        ],
        [
          'Jeden bug, dwa poziomy: zostaw tańszy',
          'Minus dwie minuty widać też w teście systemowym całej trasy. Ale tam test jest wolniejszy, zależy od danych i, gdy pada, nie mówi, gdzie dokładnie jest błąd. Jedna reguła integracyjna łapie to samo w milisekundy. Wyższy poziom warto zostawić tylko wtedy, gdy pilnuje znanego styku, na przykład prawdziwego formatu rozkładu. I odwrotnie: jeśli bug znaleziono wysoko, sprawdź, jakiego testu brakuje niżej.',
        ],
        [
          'Dekoracje się starzeją: kontrakt z dostawcą',
          'W testach integracyjnych rozkład to nagrana odpowiedź. Dostawca zmieni format, nagranie zostanie stare, a testy dalej będą zielone. Test kontraktowy sprawdza samą umowę: format, świeżość, termin ważności danych. Rozkład i dane na żywo to dwa różne kontrakty. Oznaczenie „Według rozkładu” pokazuje, skąd jest ta godzina: z rozkładu, a nie z danych na żywo.',
        ],
        [
          '12:44: przed wydaniem nie ma takiego poziomu',
          'Spóźnienie autobusu nie zależy od kodu, więc żaden test przed wydaniem go nie złapie. Akceptacja trwa dalej na produkcji: monitoring liczy, jaka część odjazdów z tego przystanku odbiegła od rozkładu o więcej niż 5 minut. Jeśli ta część rośnie, rozkład dostawcy rozjeżdża się z rzeczywistością i trzeba o tym powiadomić dostawcę.',
        ],
        [
          'Poziomu nie wyznacza narzędzie',
          'Poziom zależy od dwóch pytań: co w teście jest prawdziwe i z czym porównujemy wynik. Minus dwie minuty to bug integracyjny, niezależnie od tego, czy złapał go Vitest, czy Playwright. Test w przeglądarce z podmienionym rozkładem nie jest testem akceptacyjnym. E2E to forma testów systemowych, a nie osobny poziom. Akceptacja nie oznacza „braku bugów”. Oznacza, że człowiek osiąga cel, więc produkt ze znanymi drobnymi bugami też można przyjąć.',
        ],
      ],
      bonusTitle: 'Bonus dla filologów',
      bonus: {
        unit: ['Sprawdzanie pisowni', 'każde słowo z osobna jest napisane poprawnie.'],
        integration: ['Korekta', 'słowa razem — odmiana, interpunkcja, przejścia między zdaniami.'],
        system: ['Redakcja', 'cały tekst względem zamysłu autora.'],
        acceptance: [
          'Czytanie',
          'czy czytelnik rozumie tekst i używa go do celu, w jakim po niego sięga: odpoczynku, nauki itd.',
        ],
      },
      istqbTitle: 'Jak to nazywa ISTQB',
      istqbLink: 'Sylabus ISTQB Foundation Level v4.0, rozdział 2.2.1 „Test levels” (PDF, ang.)',
      istqb:
        'ISTQB (Foundation Level v4) wymienia pięć poziomów testowania: testy modułowe (komponentów), integracyjne komponentów, systemowe, integracyjne systemów i akceptacyjne. Tutaj obie integracje mają jedną literę: połączenie z dostawcą rozkładu to właśnie integracja systemów. „Jednostkowe” (unit) to popularna nazwa testów modułowych.',
    },
  },
  // The Playground /<lang>/sandbox/ (RSP-26). The Chrome DevTools labels stay in English, as Chrome shows them.
  sandbox: {
    title: 'Plac zabaw · Mnemozoo',
    description: 'Praktyka dla testerów: tu można bezpiecznie się mylić i uczyć.',
    sign: 'Zabawne eksperymenty',
    h1: 'Plac zabaw',
    name: 'Plac zabaw',
    curl: {
      title: 'Karuzela curl · Plac zabaw · Mnemozoo',
      description:
        'Skopiuj request z Chrome DevTools jako cURL, zmień go w terminalu i zobacz, co odpowie serwer: od 301 do 429.',
      name: 'Karuzela curl',
      crumb: 'karuzela curl',
      card: 'Skopiuj request z przeglądarki, zmień go w terminalu i zobacz, co odpowie serwer: od 301 do 429.',
      go: 'Wsiądź na karuzelę →',
      art: 'Okrągła karuzela. Jadą na niej flagi curl: i, L, v i para nawiasów klamrowych, każda macha chorągiewką.',
      lead: 'Formularz na stronie sprawdza dane już w przeglądarce, ale serwer musi sprawdzać je sam. Tu wyprowadzamy formularz w pole: skopiuj request z DevTools, zmień go w terminalu i zobacz, co odpowie serwer.',
      note: 'To przejażdżka treningowa. Kopiowanie jest prawdziwe: polecenie trafia do schowka i działa też w prawdziwym terminalu. Przeglądarka, DevTools, terminal i serwer są tu na niby: żaden request nie opuszcza strony.',
      presetsLabel: 'Co sprawdzamy',
      prevPreset: 'Poprzedni przykład',
      nextPreset: 'Następny przykład',
      count: (n, total) => `${n} / ${total}`,
      steps: ['Wyślij formularz', 'Copy as cURL', 'Zmień i uruchom'],
      browser: 'Okno przeglądarki z DevTools',
      folded: 'Przeglądarka i DevTools zwinięte. Request jest w schowku.',
      unfolded: 'Przeglądarka i DevTools',
      show: 'Pokaż przeglądarkę',
      hide: 'Zwiń przeglądarkę',
      empty: 'Na razie brak requestów. Użyj strony powyżej, a request pojawi się tutaj.',
      row: (name, status) =>
        `Request ${name}, status ${status}. Prawy przycisk, Shift+F10 albo przycisk ⋮ otwiera jego menu.`,
      more: 'Menu requesta',
      next: 'Dalej: prawy przycisk na requeście → Copy → Copy as cURL (bash)',
      closePane: 'Zamknij panel requesta',
      step2Title: 'Krok 2: znajdź request w Network',
      step2:
        'Kliknij request, żeby zobaczyć Headers i Payload. Potem prawy przycisk na nim (albo ⋮, albo Shift+F10) → Copy → Copy as cURL (bash).',
      step3Title: 'Krok 3: wklej polecenie do terminala',
      pasteOk:
        'Polecenie jest w schowku. Kliknij w terminal i wklej je: Cmd+V na Macu, Ctrl+V w Windows i Linuksie. Albo naciśnij Wklej.',
      pasteFail:
        'Przeglądarka nie dała stronie dostępu do schowka. Naciśnij Wklej, a polecenie pojawi się w terminalu.',
      changeTitle: 'Krok 3: zmień polecenie i uruchom je',
      noClip: 'Jeszcze nic nie skopiowano: najpierw skopiuj request w Network (Copy → Copy as cURL (bash)).',
      urlOnly: 'Skopiowano tylko adres. Terminal potrzebuje całego requesta: Copy → Copy as cURL (bash).',
      urlFail:
        'Przeglądarka nie dała stronie dostępu do schowka, więc nic nie skopiowano. Terminal i tak potrzebuje całego requesta: Copy → Copy as cURL (bash).',
      cmd: 'Copy as cURL (cmd) jest dla Wiersza polecenia Windows. Ten terminal działa jak na Macu: wybierz Copy as cURL (bash).',
      newPage:
        'To już nowy adres, od razu odpowiada 200. W tym zadaniu skopiuj pierwszy request, stary link ze statusem 301.',
      terminal: 'Terminal',
      command: 'polecenie curl',
      placeholder: 'Wklej tu skopiowane polecenie: Cmd+V albo Ctrl+V',
      run: 'Uruchom (Enter)',
      newline: 'Shift+Enter: nowa linia, ↑: ostatnie polecenie',
      paste: 'Wklej',
      wait: 'Minęło 60 sekund',
      waited: 'Udawany zegar przesunął się o 60 sekund.',
      noStatus: '# Status nie jest pokazany. Dodaj -i zaraz po curl.',
      errors: {
        empty: 'Najpierw wpisz albo wklej polecenie.',
        quote: 'W poleceniu jest cudzysłów, który się nie zamyka. Sprawdź koniec --data-raw.',
        command: (w) => `zsh: command not found: ${w}`,
        url: 'curl: no URL specified',
        emulator: 'To emulator i tego nie potrafi. Dalej w swoim terminalu 🙂',
      },
      creature: (name) => `Karta stworka: ${name} →`,
      done: (code) => `Gotowe: serwer odpowiedział ${code}, a nie 500. Tak właśnie powinno być.`,
      still: (code) => `Serwer odpowiedział ${code}: request jest wciąż poprawny. Zmień go tak, jak mówi zadanie.`,
      other: (code) =>
        `Serwer odpowiedział ${code}. To nie 500, dobrze, ale zadanie dotyczyło czegoś innego. Spróbuj jeszcze raz.`,
      blind: 'Odpowiedź przyszła, ale bez -i nie widać statusu. Dodaj -i zaraz po curl.',
      real: {
        title: 'Teraz na prawdziwej stronie',
        lead: 'Gdzie kopiować, zależy od przeglądarki, a gdzie wklejać, zależy od terminala.',
        tabs: 'Przeglądarka',
        steps: 'Kroki',
        docs: 'Dokumentacja',
        browsers: {
          chrome: {
            name: 'Chrome i Edge',
            steps: [
              'Otwórz DevTools: F12 albo Ctrl+Shift+I (na Macu Cmd+Option+I), potem zakładkę Network.',
              'Wykonaj akcję na stronie. Request pojawi się na liście; filtr Fetch/XHR zostawia tylko wywołania API.',
              'Prawy przycisk na requeście → Copy → Copy as cURL. W Windows są dwa: Copy as cURL (bash) i Copy as cURL (cmd).',
            ],
          },
          firefox: {
            name: 'Firefox',
            steps: [
              'Otwórz Network Monitor: Ctrl+Shift+E (na Macu Cmd+Option+E) albo F12, a potem Network.',
              'Wykonaj akcję na stronie. Request pojawi się na liście; filtr XHR zostawia tylko wywołania API.',
              'Prawy przycisk na requeście → Copy Value → Copy as cURL. W Windows są dwa: Copy as cURL (POSIX) i Copy as cURL (Windows).',
            ],
          },
          safari: {
            name: 'Safari',
            steps: [
              'Jednorazowo: Safari → Settings → Advanced → zaznacz „Show features for web developers”.',
              'Otwórz Web Inspector: Cmd+Option+I, potem zakładkę Network, i wykonaj akcję na stronie.',
              'Prawy przycisk na requeście → Copy as cURL. Safari nie ma podmenu Copy.',
            ],
          },
        },
        pasteTitle: 'Gdzie wkleić',
        terminals: [
          'macOS i Linux: Terminal. Na Macu przeglądarka daje jeden wariant, w Linuksie weź bash (Chrome, Edge) albo POSIX (Firefox).',
          'Windows, Wiersz polecenia: weź cmd (Chrome, Edge) albo Windows (Firefox).',
          'Windows, Git Bash albo WSL: weź bash (Chrome, Edge) albo POSIX (Firefox).',
          'Windows PowerShell: skopiowane polecenie nie wkleja się tak, jak jest, a słowo curl może tam być innym poleceniem (Invoke-WebRequest). Użyj Wiersza polecenia albo Git Bash.',
        ],
      },
      flags: {
        title: 'Flagi karuzeli',
        lead: 'Opcje curl nazywają się flagami. Karuzela zna te: wypróbuj je z dowolnym przykładem.',
        items: [
          'pokazuje status i nagłówki odpowiedzi',
          'idzie za przekierowaniem (301, 302) pod nowy adres',
          'wysyła inną metodę',
          'dodaje albo zmienia nagłówek',
          'wysyła ciało (metoda staje się POST)',
          'tylko nagłówki: metoda HEAD, bez ciała',
          'cała wymiana: co poszło (>) i co wróciło (<)',
          'tylko kod statusu: wygodne w skryptach i szybkich sprawdzeniach',
        ],
      },
      pages: {
        add: {
          h: 'Nowy stworek',
          name: 'Imię',
          code: 'Kod HTTP',
          send: 'Dodaj stworka',
          sent: 'Stworek dodany. Teraz spójrz w dół, na Network.',
          check: 'Formularz: kod musi być od 100 do 599. (To sprawdzenie w JavaScripcie, w przeglądarce.)',
        },
        list: {
          h: 'Stworki w wybiegach',
          send: 'Odśwież listę',
          sent: 'Lista odświeżona. Spójrz w dół, na Network.',
        },
        one: { h: 'Karta stworka', send: 'Otwórz Teapot', sent: 'Karta otwarta. Spójrz w dół, na Network.' },
        me: {
          h: 'Mój profil',
          send: 'Otwórz mój profil',
          sent: 'Profil otwarty (zalogowano jako Anna). Spójrz w dół, na Network.',
        },
        admin: {
          h: 'Strona admina',
          token: 'Anna, zwykła użytkowniczka, ma token anna-7f3c.',
          send: 'Usuń Owl',
          sent: 'Owl usunięty (to konto admina). Spójrz w dół, na Network.',
        },
        register: {
          h: 'Rejestracja',
          email: 'E-mail',
          password: 'Hasło',
          send: 'Utwórz konto',
          sent: 'Konto utworzone. Spójrz w dół, na Network.',
          taken: 'anna@zoo.example ma już konto.',
        },
        login: {
          h: 'Logowanie',
          user: 'Nazwa użytkownika',
          password: 'Hasło',
          send: 'Zaloguj się',
          sent: 'Zalogowano. Spójrz w dół, na Network.',
        },
        old: {
          h: 'Stary link',
          link: 'Teapot (stara zakładka)',
          sent: 'Stary adres zaprowadził na nową stronę. Spójrz w dół, na Network: filtr Doc.',
        },
      },
      presets: {
        301: {
          chip: '301 stary link',
          title: 'Stary adres: 301, a -L idzie dalej',
          now: 'W Network skopiuj request ze statusem 301, a nie nową stronę. Dodaj -i zaraz po curl i uruchom: widać 301 i Location. Potem dodaj też -L i uruchom jeszcze raz: curl przechodzi na nową stronę.',
        },
        304: {
          chip: '304 bez zmian',
          title: 'Nic się nie zmieniło: 304 zamiast całej listy',
          now: 'Otwórz zakładkę Headers i znajdź etag w Response Headers. Zaraz po curl dopisz cały kawałek -i -H \'if-none-match: "v7"\' i nie zapomnij o spacji przed adresem. Po uruchomieniu: 304 i puste ciało.',
        },
        400: {
          chip: '400 zepsuty JSON',
          title: 'Zepsuty JSON: 400, a nie 500',
          now: 'W --data-raw usuń zamykający } (albo usuń "name"), dodaj -i zaraz po curl i naciśnij Enter.',
        },
        401: {
          chip: '401 bez logowania',
          title: 'Bez logowania: 401 i żadnych danych',
          now: 'Usuń linię z authorization (-H i jego cudzysłowy), dodaj -i po curl i naciśnij Enter.',
        },
        403: {
          chip: '403 brak zgody',
          title: 'Akcja admina ze zwykłego konta: 403',
          now: 'Polecenie niesie token admina. Zamień admin-91d2 na token Anny anna-7f3c, dodaj -i po curl i naciśnij Enter.',
        },
        404: {
          chip: '404 nie ma takiego id',
          title: 'Id, którego nie ma: 404, a nie 500',
          now: 'W adresie zmień 42 na 999999, dodaj -i po curl i naciśnij Enter.',
        },
        405: {
          chip: '405 zła metoda',
          title: 'Lista tylko do odczytu: 405 dla DELETE',
          now: 'Dodaj -i -X DELETE zaraz po curl i naciśnij Enter.',
        },
        409: {
          chip: '409 już istnieje',
          title: 'E-mail, który ma już konto: 409',
          now: 'W --data-raw zmień e-mail na anna@zoo.example, dodaj -i po curl i naciśnij Enter.',
        },
        415: {
          chip: '415 zły typ',
          title: 'Zły typ treści: 415, a nie 500',
          now: 'Zmień application/json na text/plain (albo usuń tę linię -H), dodaj -i po curl i naciśnij Enter.',
        },
        422: {
          chip: '422 obok formularza',
          title: 'Obejdź sprawdzenie formularza: 422, nigdy 500',
          now: 'Formularz nie przepuszcza 999, curl tak. W --data-raw zmień 418 na 999, dodaj -i po curl i naciśnij Enter.',
        },
        429: {
          chip: '429 za dużo',
          title: 'Za dużo prób: 429 i Retry-After',
          now: 'Dodaj -i po curl i uruchom polecenie 6 razy (↑ przywraca je). Szóste dostaje 429. Naciśnij „Minęło 60 sekund” i znów działa; "user":"bob" ma własny limit.',
        },
      },
    },
  },
  // Strona główna /<lang>/ (RSP-156).
  guests: {
    title: 'Ekspozycja gościnna · Mnemozoo',
    description:
      'Mnemoniki i heurystyki dla testerów od innych autorów: SPIES, SFDIPOT i SPIFFy z rozszyfrowaniem i linkami do źródeł.',
    sign: 'Kolekcja ulubionych znalezisk',
    h1: 'Ekspozycja gościnna',
    name: 'Ekspozycja gościnna',
    lead: 'Pingwiny białookie i białobrewe przynoszą gładkie kamyki temu, z kim budują gniazdo. Od nich pochodzi słowo [pebbling](#pebbling): wśród osób neuroatypowych tak nazywa się mały prezent bez zbędnych słów, na przykład mem, artykuł albo ładny kamyk, który mówi „to mi o tobie przypomniało”. Patrz, to moje kamyczki: najlepsze mnemoniki i heurystyki. Na każdej karcie jest rozszyfrowanie, kiedy stosować, a czasem przetestowany prompt.',
    kinds: { i18n: 'Internacjonalizacja', exploratory: 'Testowanie eksploracyjne', automation: 'Automatyzacja' },
    back: 'Do ekspozycji gościnnej',
    tileBy: 'aut.',
    tileByFull: 'autorstwo:',
    say: 'Czyta się jak',
    by: { mnemonic: 'Autorstwo', heuristic: 'Autorstwo' },
    prompt: 'Prompt dla asystenta AI',
    promptNote: {
      mnemonic:
        'Próba zautomatyzowania sprawdzenia według tej mnemoniki, wypróbowana na samym Mnemozoo. Przed wysłaniem uzupełnij nawiasy ostre.',
      heuristic:
        'Próba zautomatyzowania sprawdzenia według tej heurystyki, wypróbowana na samym Mnemozoo. Przed wysłaniem uzupełnij nawiasy ostre.',
    },
    skill: 'Gotowy skill dla asystenta AI',
    skillNote: {
      mnemonic: (a) =>
        `Skill od ${a}, w którym wśród innych jest ta mnemonika. Wypróbowaliśmy go na samym Mnemozoo i wynik nam się spodobał.`,
      heuristic: (a) =>
        `Skill od ${a}, w którym wśród innych jest ta heurystyka. Wypróbowaliśmy go na samym Mnemozoo i wynik nam się spodobał.`,
    },
    skillCharter: 'Nasz charter do uruchomienia. Przed wysłaniem uzupełnij nawiasy ostre.',
    when: 'Kiedy stosować',
    author: 'Źródło',
    noAuthor: 'Autora jeszcze nie znaleźliśmy.',
    noAuthorAsk: 'Wiesz, kto to? Napisz do nas.',
    newTab: '(otwiera się w nowej karcie)',
    toLab: 'Mnemoniki DIY mieszkają w Laboratorium.',
    toLabGo: 'Do Laboratorium →',
    cards: {
      spies: {
        alt: 'Słowo SPIES wielkimi literami pod lampą; za wąską literą I chowa się szpieg w kapeluszu, a w otworze P świecą oczy drugiego.',
        when: 'Zanim produkt wyjdzie w nowym języku albo na nowy rynek.',
        letters: [
          [
            'Znaki specjalne',
            'Rozszerzona łacinka (ä, ł, ė), cyrylica, znaki CJK, emoji, cudzysłowy: czy przetrwają w polach, wyszukiwaniu, sortowaniu i linkach?',
          ],
          [
            'Strony i treść',
            'Czy wszystko jest przetłumaczone, czy dłuższy tekst się mieści, czy jakiś tekst nie utknął w kodzie albo na obrazkach?',
          ],
          ['Integracje', 'Czy e-maile, PDF-y, płatności i inne usługi zachowują język i litery?'],
          [
            'Błędy i ostrzeżenia',
            'Komunikaty też są przetłumaczone, zrozumiałe i z poprawnymi formami liczby mnogiej.',
          ],
          [
            'Formaty specjalne',
            'Daty, godziny, liczby, waluty, adresy, numery telefonów i jednostki według lokalnych zasad.',
          ],
        ],
      },
      sfdipot: {
        alt: 'Litery SFDIPOT jako wagoniki kolejki linowej wyjeżdżają pod górę z szerokiej bramy dużej ceglanej zajezdni; z okna O wygląda czapka konduktora, na T dzwoni dzwonek, w oddali we mgle stoi most.',
        when: 'Na początku sesji eksploracyjnej albo gdy planujesz testy nieznanego produktu: pokaże, co pominięto.',
        letters: [
          ['Struktura', 'Z czego składa się produkt: kod, pliki, usługi, dokumenty.'],
          ['Funkcje', 'Co produkt robi, łącznie z obsługą błędów.'],
          ['Dane', 'Co wchodzi i wychodzi, co jest zapisywane, co może być błędne.'],
          ['Interfejsy', 'Każda droga do środka i na zewnątrz: ekrany, API, import i eksport.'],
          ['Platforma', 'Od czego zależy z zewnątrz: system, przeglądarka, inne usługi.'],
          ['Operacje', 'Kto i jak z niego korzysta: zwykle, rzadko i w skrajnych przypadkach.'],
          ['Czas', 'Szybko czy wolno, naraz czy po kolei, w różnych strefach czasowych.'],
        ],
      },
      spiffy: {
        alt: 'Słowo SPIFFy elegancką kursywą: muszka na I, poszetka w F, ogonek y kończy się złotą rączką laski, przy S błyszczy iskierka.',
        when: 'Kiedy piszesz albo przeglądasz testy jednostkowe: przepuść każdy przez pięć cech.',
        letters: [
          ['Mały', 'Sprawdza jedną małą rzecz i łatwo go przeczytać.'],
          ['Precyzyjny', 'Kiedy nie przechodzi, wiadomo dokładnie, co się zepsuło.'],
          ['Izolowany', 'Nie potrzebuje innego testu, sieci, bazy danych ani kolejności uruchamiania.'],
          ['Szybki', 'Trwa milisekundy, więc uruchomienie nic nie kosztuje.'],
          ['Uruchamiany często', 'Po każdej zmianie, a nie raz w tygodniu.'],
        ],
      },
    },
  },
  notFound: {
    title: '404: nikt tu nie mieszka · Mnemozoo',
    h1: 'Pod tym adresem nikt nie mieszka',
    text: 'Możliwe, że strona się przeniosła albo w adresie jest literówka.',
    back: 'Wróć do zoo →',
  },
  home: {
    title: 'Mnemozoo: techniczne zoo dla twojej pamięci',
    description:
      'Zapominanie jest czymś normalnym. Tutaj reguły zamieniają się w obrazy i historie, a te łatwiej zapamiętać. Przytulne miejsce, gdzie wolno się mylić.',
    kicker: 'IT memo zoo',
    h1: 'Nie pytaj czatbota po raz trzeci.',
    h1Line2: 'Pozwól pamięci popracować.', // RSP-239: second line, in the mark colour
    lead: 'Zapominanie jest czymś normalnym. Tutaj reguły zamieniają się w obrazy i historie, a te łatwiej zapamiętać. Przytulne miejsce, gdzie wolno się mylić.',
    mapTitle: 'Mapa zoo',
    httpSign: 'Dzikie zwierzęta · otwarte', // zone sign with its status (RSP-170)
    httpName: 'Kody statusu HTTP',
    httpText: (n, first, last) =>
      `${n} ${plural(n, { one: 'stworek', few: 'stworki', many: 'stworków', other: 'stworka' })} od ${first} do ${last}. Karta każdego kodu, trening w czterech trybach, pułapki z kodami, które się mylą.`,
    enter: 'Poznaj mieszkańców →',
    // announcement sign (RSP-195): the date is the advent start (ADVENT_START), in the page language
    gitSign: (date) => `Zwierzęta domowe · otwarcie ${date}`,
    // from the advent start: the Git enclosure is open and links to the advent wall
    gitOpenSign: 'Zwierzęta domowe · otwarte',
    gitEnter: 'Otwórz kalendarz adwentowy →',
    gitText: 'Polecenia gita jako scenki z codzienności. Otwieraj nową kartę codziennie.',
    pavilionSign: 'Pawilon tematyczny', // singular: the sign hangs on the pavilion itself
    pairsName: 'Podobne gatunki',
    pairsText: 'Pary, które się mylą: 401 i 403, 502 i 504. Reguła i sytuacje do przyporządkowania.',
    pairsLink: (n) => `${n} ${plural(n, { one: 'para', few: 'pary', many: 'par', other: 'pary' })} na wybiegu HTTP →`,
    // the Lab and the guest exhibition on the zoo map (RSP-233): the guest exhibition is "soon", without a date
    labSign: 'Laboratorium · otwarte',
    labName: 'Mnemoniki DIY',
    labText: 'A także wizualizacje i tłumaczenia.',
    labEnter: 'Wejdź do laboratorium →',
    guestSign: 'Ekspozycja gościnna · otwarta',
    guestName: 'Kolekcja ulubionych znalezisk',
    guestText: 'Patrz, moje kamyczki: pebbling',
    guestEnter: 'Do ekspozycji →',
    // the Playground on the zoo map (RSP-26)
    sandboxSign: 'Plac zabaw · otwarty',
    sandboxName: 'Zabawne eksperymenty',
    sandboxText: 'Bezpieczna praktyka: zmień request i zobacz, co odpowie serwer.',
    sandboxEnter: 'Na plac zabaw →',
    howTitle: 'Jak to działa',
    steps: [
      ['Poznaj', 'Karta stworka: co znaczy kod, gdzie go spotkasz i co testować.'],
      ['Trenuj', 'Od rysunku do kodu i odwrotnie. Dwie poprawne odpowiedzi z rzędu i kod dostaje ✓.'],
      ['Nie pomyl', 'Pułapki z podobnymi kodami: jedna reguła i kilka sytuacji do przyporządkowania.'],
    ],
    whyTitle: 'Po co ćwiczyć pamięć, skoro jest AI?',
    why: [
      'Odpowiada na pytania. Ale zapytać można tylko o to, o czym wiesz, że istnieje. Jeśli w logach mignie 429, a ty wiesz, dlaczego pojawia się właśnie ten status, oszczędzisz kilka pytań i tokenów.',
      'Mnemozoo ćwiczy właśnie rozpoznawanie. Ta strona też powstała z pomocą AI, ale rozpoznanie 429 w logach i tak należy do ciebie.',
    ],
    aboutTitle: 'O projekcie',
    aboutText: 'Niezależny projekt QA Maryny Bortnyk.',
    gitLogo: 'Logo Git:',
  },
  // "Tools and Read more": labels for data/http/links.js TOOLS, in the same order.
  tools: ['Chrome DevTools: panel Network', 'curl Tutorial'],
  // Git rubric (RSP-199, RSP-200): labels of the git card page, the household names of the git groups (data/git/groups.js),
  // and the card texts git.cards.<id> (scene title, caption, "$" line, page sections), added card by card with RSP-200.
  git: {
    ui: {
      back: 'Do kalendarza adwentowego',
      does: 'Co robi',
      tip: 'Wskazówka',
      opts: 'Opcje',
      file: 'Wiersze w pliku',
      cmds: 'Polecenia',
      careful: 'Uwaga',
      conf: 'Często mylone z',
      // c = the list where git help shows the command's section, already as HTML (<code>git help -a</code>)
      help: (c) => `Sekcja w ${c}`,
      // before `git help <command>`, the command's own manual
      manual: 'git-scm.com (w języku angielskim)',
      danger: 'Niebezpieczne polecenie',
      // heading of the outside links on a git card page
      docs: 'Dokumentacja',
      // the day row under the card (RSP-226): n = advent day, date = the day it opens
      nav: {
        label: 'Dni adwentu',
        day: (n) => `Dzień ${n}`,
        from: (date) => `od ${date}`,
        prev: 'Poprzedni:',
        next: 'Następny:',
      },
    },
    // the advent wall /<lang>/git/ (RSP-195): door labels for screen readers, the flags on the paper
    wall: {
      title: 'Kalendarz adwentowy gita',
      // n = the number of advent days (25 since 2026-11-17)
      lead: (date, n) => `${n} poleceń gita, jedno okienko dziennie od ${date}. Pominięte dni można otworzyć później.`,
      intro:
        'Oficjalna dokumentacja Git™ jest pełna słów z domu: codzienne polecenia nazywa się tam „porcelaną” (porcelain), a wszystko, co działa pod nimi, „hydrauliką” (plumbing); niedokończoną pracę chowa się do schowka (`git stash`), suche gałęzie się przycina (`git prune`), śmieci się wynosi (`git gc`), a do czegoś ważnego przypina się etykietę (`git tag`). To stało się podstawą nauki poleceń gita przez skojarzenia: domowe sceny i zwierzaki domowe, które znajdziesz na każdej karcie.',
      today: 'dziś',
      // short, it has to fit a small door on a phone (Maryna, 2026-11-17: «забули?»)
      missed: 'otwórz',
      // phone: the big door of today above the wall (prototype AdventPhone, 2026-11-17)
      todayHint: 'Otwórz dzisiejsze okienko',
      legend: 'Grupy',
      locked: (n, date) => `Dzień ${n}, otwiera się ${date}`,
      paperToday: (n) => `Dzień ${n}, dziś, otwórz okienko`,
      paperMissed: (n) => `Dzień ${n}, otwórz okienko`,
      bigToday: (n) => `Dzień ${n}, dziś. Otwórz dzisiejsze okienko`,
      open: (n, cmd) => `Dzień ${n}: ${cmd}, otwórz kartę`,
      revealed: (n, cmd) => `Dzień ${n}: ${cmd}. Naciśnij jeszcze raz, aby otworzyć kartę.`,
    },
    groups: { start: 'Przeprowadzka', home: 'W domu', visit: 'Wizyta', archive: 'Strych', post: 'Poczta' },
    after: {
      title: 'Git',
      lead: (n) => `${n} poleceń gita w pięciu grupach. Dotknij!`,
      sort: { label: 'Kolejność kart', process: 'Według procesu', alphabet: 'Alfabetycznie', groups: 'Według grup' },
      groups: {
        start: 'nowe repozytorium',
        home: 'zmiany przed commitem',
        visit: 'stan i historia',
        archive: 'commity, gałęzie i tagi',
        post: 'wymiana z serwerem',
      },
      back: 'Do wszystkich kart gita',
      homeText: 'Polecenia gita jako scenki z codzienności.',
      homeEnter: 'Do kart gita →',
    },
    cards: {
      // Pictures ready (RSP-191, RSP-192): only their text for now; the other card texts come with RSP-200.
      init: {
        title: 'Puste mieszkanie',
        line: 'Zacznijmy od czystej kartki.',
        move: '$ git init',
        hint: 'nowe repozytorium w bieżącym katalogu',
        does: {
          text: 'Tworzy w bieżącym katalogu nowe, puste repozytorium: ukryty katalog `.git`, w którym git trzyma całą historię. Pliki w katalogu zostają, jak były; git ich jeszcze nie śledzi. Nie ma jeszcze commitów, więc `git branch` nic nie pokazuje: gałąź pojawi się z pierwszym commitem.',
          meta: 'Nowe mieszkanie: ściany są, mebli jeszcze nie ma, a pierwszy wchodzi kot.',
        },
        tip: 'Projekt jest już na GitHubie albo gdzie indziej? To nie init, tylko `git clone <url>`: sam utworzy katalog i przyniesie całą historię.',
        opts: [
          {
            cmd: 'git init <katalog>',
            text: '— tworzy katalog o tej nazwie (jeśli go jeszcze nie ma) i repozytorium w nim.',
            meta: 'Budujesz nowe mieszkanie i od razu wieszasz tabliczkę.',
          },
          {
            cmd: 'git init -b main',
            text: '— ustawia nazwę pierwszej gałęzi; bez tego git 2.43 bierze `master` i podpowiada, jak to zmienić.',
            meta: 'Jak nazwać pierwszy pokój, decydujesz ty.',
          },
        ],
        art: 'Szary kot stoi na progu szeroko otwartych drzwi i jako pierwszy stawia łapę w pustym mieszkaniu: nie ma mebli, na ścianie tylko pusta rama. Za nim człowiek z walizkami, na jednej naklejka z żarówką. Przy drzwiach jedna nowa tabliczka z nazwiskiem.',
      },
      gitignore: {
        title: 'Keczup pod nosem',
        line: 'Mamo, gdzie jest keczup?',
        move: '$ git check-ignore -v <plik>',
        hint: 'która reguła ukrywa ten plik',
        does: {
          text: 'To nie polecenie, tylko plik w katalogu głównym repozytorium: lista wzorców (`*.log`, `node_modules/`, `.env`), których git nie pokazuje wśród nieśledzonych (untracked) i nie dodaje przez `git add .`. Działa tylko na pliki, których git jeszcze nie śledzi; sam `.gitignore` się commituje, żeby reguły były wspólne.',
          meta: 'Lista na drzwiach lodówki: czego nie zauważać, nawet jeśli stoi tuż przed oczami.',
        },
        tip: 'Plik jest już w commicie? `.gitignore` go nie ukryje: najpierw `git rm --cached <plik>` — git przestanie go śledzić, a kopia na dysku zostanie.',
        file: [
          {
            line: '*.log',
            text: 'Wzorzec: wszystkie pliki z tą końcówką w dowolnym katalogu; `/` na końcu (`build/`) — tylko katalogi.',
            meta: 'Nie zauważać żadnej pustej butelki, gdziekolwiek stoi.',
          },
          {
            line: '!keep.log',
            text: '`!` na początku przywraca plik, który ukryła reguła wyżej.',
            meta: 'Oprócz tej jednej — tę zostaw.',
          },
        ],
        opts: [
          {
            cmd: 'git add -f <plik>',
            text: '— dodaje plik mimo `.gitignore`; od tej chwili git go śledzi.',
            meta: 'Świadomie wkładasz do kosza to, czego zwykle nie zauważasz.',
          },
        ],
        art: 'Na ścianie portret kota, który siedzi tyłem do swojej miski z rybką. Człowiek stoi przed otwartą lodówką, drapie się w głowę i zastanawia się, gdzie jest keczup, a butelka keczupu stoi tuż przed nim na środkowej półce. Na drzwiach lodówki wisi na magnesie lista.',
      },
      restore: {
        title: 'Jak na zdjęciu',
        line: 'Uwaga, mama sprząta — za skutki nie odpowiadamy',
        move: '$ git restore <plik>',
        hint: 'wyrzucić zmiany w pliku',
        does: {
          text: 'Przywraca plik w katalogu roboczym do stanu z indeksu, czyli wyrzuca zmiany, których jeszcze nie dodano. `git restore --staged <plik>` działa odwrotnie: wyjmuje plik z indeksu, a katalog roboczy zostawia, jak jest. Historii commitów nie zmienia.',
          meta: 'Mama sprząta pokój tak, jak na zdjęciu: co nieskończone, znika.',
        },
        tip: 'Ścieżka jest obowiązkowa: `git restore .` przywraca cały katalog. Dawniej robiło się to przez `git checkout -- <plik>`.',
        opts: [
          {
            cmd: 'git restore --staged <plik>',
            text: '— wyjmuje plik z indeksu (unstage); zmiany w katalogu roboczym zostają.',
            meta: 'Wyjmujesz rzecz z kosza, ale nie odkładasz jej na miejsce.',
          },
          {
            cmd: 'git restore --source <commit> <plik>',
            text: '— bierze plik ze wskazanego commita, np. `HEAD~1`.',
            meta: 'Sprzątasz według starszego zdjęcia.',
          },
        ],
        careful: [
          'Wyrzucone zmiany znikają na dobre: nie ma ich ani w historii, ani w `git reflog`.',
          'Przed `git restore` zajrzyj do `git diff`. Jeśli szkoda wyrzucać, najpierw `git stash`.',
        ],
        art: 'Na ścianie portret królika, który pogryzł kapeć. Mama trzyma w górze zdjęcie uporządkowanej półki, „jak było”, i zdecydowanie zmiata z podłogi na szufelkę niedokończone puzzle, kawałki lecą na szufelkę. W drzwiach pokoju dziecko krzyczy z rękami w górze. Po prawej półka już wygląda jak na zdjęciu: równe pudełka, wśród nich pudełko po puzzlach.',
      },
      stash: {
        title: 'Goście w drzwiach',
        line: 'Szybko posprzątam!',
        move: '$ git stash',
        hint: 'schować niezacommitowane zmiany',
        does: {
          text: 'Chowa niezacommitowane zmiany w śledzonych plikach (i w indeksie, i w katalogu roboczym) do osobnego schowka i przywraca katalog roboczy do ostatniego commita. Później można je wyjąć, nawet na innej gałęzi.',
          meta: 'Dzwonek do drzwi: upychasz niedokończone w szafie, żeby w pokoju było czysto.',
        },
        tip: 'Schowków może być kilka: `git stash list` pokazuje wszystkie, `stash@{0}` to najnowszy.',
        opts: [
          {
            cmd: 'git stash pop',
            text: '— przywraca ostatni schowek do katalogu roboczego i usuwa go z listy; `git stash apply` przywraca, ale zostawia na liście.',
            meta: 'Goście poszli — wyjmujesz sweter z szafy.',
          },
          {
            cmd: 'git stash -u',
            text: '— chowa także nowe pliki, których git jeszcze nie śledzi. Zwykły `git stash` zostawia je w katalogu roboczym; pliki z `.gitignore` chowa tylko `git stash -a`.',
            meta: 'Do szafy leci też to, co nie ma jeszcze swojego miejsca.',
          },
          {
            cmd: 'git stash -m "…"',
            text: '— schowek z opisem, żeby potem znaleźć go w `git stash list`.',
            meta: 'Karteczka na kłębku: co to i po co.',
          },
        ],
        careful: [
          '`git stash drop` i `git stash clear` usuwają schowki na dobre: nie ma ich w `git reflog`.',
          'Przed usunięciem zajrzyj do środka: `git stash show -p`. Właśnie usunięty? `git stash drop` wypisuje hash schowka, a `git stash apply <hash>` jeszcze go przywróci.',
        ],
        art: 'Na ścianie portret chomika z wypchanymi policzkami. Gdy dzwoni dzwonek do drzwi, człowiek na palcach w pośpiechu wpycha sweter i kłębek włóczki do górnej szafki z drzwiczkami uchylonymi w naszą stronę; na środkowej półce stoją jednakowe kubki.',
      },
      branch: {
        title: 'Nowa tabliczka',
        line: 'O, to będzie mój pokój.',
        move: '$ git branch',
        hint: 'lista gałęzi, bieżąca z *',
        does: {
          text: 'Bez argumentów pokazuje lokalne gałęzie, bieżącą oznacza `*`. Z nazwą tworzy nową gałąź na bieżącym commicie, ale na nią nie przełącza: do tego jest `git switch`.',
          meta: 'Wieszasz tabliczkę na drzwiach nowego pokoju, ale nie ruszasz się z miejsca.',
        },
        tip: 'Utworzyliście gałąź, a commity i tak trafiają do starej? `git branch` — to tylko tabliczka. Żeby przejść, potrzebny jest `git switch <gałąź>`, a żeby utworzyć i od razu przejść — `git switch -c <gałąź>`.',
        opts: [
          {
            cmd: 'git branch -a',
            text: '— pokazuje też gałęzie zdalne (`remotes/origin/…`).',
            meta: 'Tabliczki na wszystkich drzwiach, także u sąsiadów.',
          },
          {
            cmd: 'git branch -m <nowa nazwa>',
            text: '— zmienia nazwę bieżącej gałęzi.',
            meta: 'Przepisujesz tabliczkę.',
          },
          {
            cmd: 'git branch -d <gałąź>',
            text: '— usuwa gałąź, jeśli jest już scalona; niescaloną usuwa tylko `git branch -D <gałąź>`.',
            meta: 'Zdejmujesz tabliczkę z pokoju, z którego wszystko już wyniesiono.',
          },
        ],
        art: 'Na ścianie portret papużki na drążku. Dwoje otwartych drzwi obok siebie prowadzi do dwóch jednakowych pokoi z takim samym fotelem i oknem; chodnik na podłodze rozwidla się do obojga drzwi. Przy lewych drzwiach stara tabliczka; człowiek wiesza przy prawych nową żółtą tabliczkę.',
      },
      switch: {
        title: 'Nowy pokój',
        line: 'Czas przeprowadzić się do innego pokoju',
        move: '$ git switch <gałąź>',
        hint: 'przejść na inną gałąź',
        does: {
          text: 'Przełącza na inną gałąź: katalog roboczy i indeks stają się takie, jak w jej ostatnim commicie. Niezacommitowane zmiany idą z tobą; jeśli kolidują z plikami tamtej gałęzi, git się zatrzymuje i prosi, żeby je zacommitować albo schować (`git stash`).',
          meta: 'Przechodzisz chodnikiem do innego pokoju, a to, co masz w rękach, idzie z tobą.',
        },
        tip: '`git switch` przejął część starego `git checkout`, który umie i przełączać gałęzie, i przywracać pliki.',
        opts: [
          {
            cmd: 'git switch -c <gałąź>',
            text: '— tworzy nową gałąź i od razu na nią przełącza.',
            meta: 'Wieszasz tabliczkę i wchodzisz.',
          },
          { cmd: 'git switch -', text: '— wraca na poprzednią gałąź.', meta: 'Z powrotem do poprzedniego pokoju.' },
          {
            cmd: 'git switch --detach <commit>',
            text: '— przechodzi na commit bez gałęzi (detached HEAD), żeby się rozejrzeć; nowe commity łatwo tu zgubić.',
            meta: 'Zaglądasz do pokoju ze starego zdjęcia, ale mieszkać tam nie warto.',
          },
        ],
        careful: [
          '`git switch --discard-changes <gałąź>` i `git switch -f <gałąź>` wyrzucają niezacommitowane zmiany na dobre: nie ma ich ani w historii, ani w `git reflog`.',
          'Bez tych opcji git sam się zatrzymuje, jeśli zmiany przeszkadzają. Jeśli szkoda wyrzucać, najpierw zacommituj albo `git stash`.',
        ],
        art: 'Na ścianie portret papużki: z dwóch drążków siedzi na górnym, dolny jest pusty. Dwoje otwartych drzwi obok siebie prowadzi do dwóch jednakowych pokoi; chodnik na podłodze rozwidla się do obojga drzwi; prawe drzwi są żółte. Człowiek dużym krokiem przechodzi od lewych drzwi do prawego pokoju, ślady na chodniku prowadzą z lewej gałęzi na prawą.',
      },
      clone: {
        title: 'Mieszkanie z meblami',
        art: 'Osoba z walizkami, na jednej naklejka z żarówką, stoi przed szeroko otwartymi drzwiami. W mieszkaniu stoi już fotel poprzednich lokatorów, na nim segregator ze starymi rachunkami, a na ścianie wisi portret dwóch identycznych kociąt. Przy drzwiach nowa tabliczka z nazwiskiem, a stara odpada.',
        line: 'Ktoś tu mieszkał, a teraz ja.',
        move: '$ git clone <url>',
        hint: 'kopia repozytorium z całą historią',
        does: {
          text: 'Kopiuje zdalne repozytorium do nowego katalogu: całą historię i gałęzie (jako `origin/…`), i przełącza na gałąź główną. git zapamiętuje adres pod nazwą `origin`, dlatego potem działają `git fetch`, `git pull` i `git push`.',
          meta: 'Wprowadzasz się do wynajętego mieszkania z meblami: wszystko, co zostawili poprzedni lokatorzy, jest na miejscu, nawet segregator ze starymi rachunkami.',
        },
        tip: 'Projektu jeszcze nigdzie nie ma? Wtedy nie clone, tylko `git init`: tworzy puste repozytorium w bieżącym katalogu. A fork to nie polecenie git, tylko przycisk na GitHubie: kopia cudzego repozytorium na twoim koncie, którą potem klonujesz.',
        opts: [
          {
            cmd: 'git clone <url> <katalog>',
            text: '— kopiuje do katalogu o twojej nazwie zamiast nazwy repozytorium.',
            meta: 'Ty wybierasz, co napisać na drzwiach nowego mieszkania.',
          },
          {
            cmd: 'git clone -b <gałąź> <url>',
            text: '— od razu przełącza na wskazaną gałąź zamiast głównej.',
            meta: 'Wchodzisz od razu do potrzebnego pokoju.',
          },
          {
            cmd: 'git clone --depth 1 <url>',
            text: '— tylko ostatni commit i tylko jedna gałąź; szybko, ale bez historii.',
            meta: 'Mieszkanie z meblami, ale bez segregatora starych rachunków.',
          },
        ],
      },
      status: {
        title: 'Trzy kupki',
        art: 'Na ścianie portret kota z lupą. Osoba spokojnie przygląda się trzem kupkom ubrań: z kosza na kółkach wystają skarpetka, rękaw i ręcznik, na podłodze leżą noszone rzeczy, a obok złożona nowa koszula z dużą metką ze sklepu.',
        line: 'Co tu mamy? Sprawdźmy.',
        move: '$ git status',
        hint: 'co się zmieniło i co trafi do commita',
        does: {
          text: 'Pokazuje stan katalogu roboczego i indeksu: które zmiany są już przygotowane do commita (staged), które są zmienione, ale jeszcze nieprzygotowane, i których plików git nie śledzi (untracked). Niczego nie zmienia.',
          meta: 'Rozkładasz rzeczy na trzy kupki i patrzysz, co gdzie jest.',
        },
        tip: 'Uruchamiaj przed każdym `git add` i `git commit`: wtedy do commita nie trafi nic zbędnego.',
        opts: [
          {
            cmd: 'git status -s',
            text: '— krótki zapis: tylko pliki z krótkimi znacznikami stanu (`M` zmieniony, `A` dodany, `??` nieśledzony, `U` konflikt — rozwiąż go, [itd.](#output)).',
            meta: 'Ten sam przegląd, jedna linijka na rzecz.',
          },
          {
            cmd: 'git status --ignored',
            text: '— pokazuje też pliki, które ukrywa `.gitignore`.',
            meta: 'Zaglądasz tam, gdzie zwykle nie patrzysz.',
          },
        ],
      },
      add: {
        title: 'Do kosza',
        art: 'Na ścianie portret kota śpiącego w koszyku. Osoba wkłada niebieski kłębek rzeczy do kosza na kółkach, w którym leżą już skarpetka, rękaw i ręcznik; na podłodze wciąż leżą sweter i skarpetka, jeszcze niedodane.',
        line: 'Posprzątaj w pokoju, proszę.',
        move: '$ git add .',
        hint: 'indeksujemy wszystkie zmiany w katalogu',
        does: {
          text: 'Dodaje bieżący stan pliku do indeksu (staged): właśnie to trafi do następnego commita. Nowy plik po `git add` git zaczyna śledzić.',
          meta: 'Wkładasz rzeczy do kosza, żeby potem spakować je do pudła.',
        },
        tip: 'Plik zmienił się po `git add`? Dodaj go jeszcze raz: w indeksie leży stan z chwili dodania. A po konflikcie scalania właśnie `git add <plik>` oznacza plik jako rozwiązany.',
        opts: [
          {
            cmd: 'git add <plik>',
            text: '— dodaje jeden plik (albo katalog).',
            meta: 'Jedna rzecz do kosza.',
          },
          {
            cmd: 'git add -p',
            text: '— pokazuje zmiany kawałkami (hunks) i pyta o każdy; nowych (untracked) plików nie proponuje.',
            meta: 'Przebierasz kupkę i wkładasz do kosza tylko to, co potrzebne.',
          },
        ],
      },
      commit: {
        title: 'Podpisane pudło',
        art: 'Strych. Stos pudeł, na każdym naklejka z obrazkiem: na dole choinka, wyżej bombka. Osoba przykleja naklejkę z domkiem na nowe żółte pudło na górze. Obok stoi pusty kosz na kółkach, a o stos oparty jest stary portret wiewiórki z szyszką.',
        line: 'Co jest w tym pudle?',
        move: '$ git commit -m "…"',
        hint: 'opis od razu, bez edytora',
        does: {
          text: 'Zapisuje zawartość indeksu jako nowy commit w historii bieżącej gałęzi: z autorem, datą i opisem. Katalog roboczy się nie zmienia; commit zostaje lokalny, dopóki nie zrobisz `git push`.',
          meta: 'Pakujesz rzeczy do pudła, podpisujesz je i zanosisz na strych.',
        },
        tip: 'Jeden commit — jedna myśl; w opisie pisz „po co”, a nie tylko „co”.',
        opts: [
          {
            cmd: 'git commit -a',
            text: '— najpierw sam dodaje zmiany w śledzonych plikach (zmienionych i usuniętych); nowych plików nie. Zwykle pisze się razem z opisem: `git commit -am "…"`.',
            meta: 'Znane na strych, nowe zostaje.',
          },
          {
            cmd: 'git commit --amend',
            text: '— zastępuje ostatni commit nowym (z bieżącym indeksem i/lub nowym opisem). Nie rób tego z commitem, który już wysłano przez `git push`.',
            meta: 'Przeklejasz naklejkę na pudle ze strychu, zanim zostanie wysłane.',
          },
        ],
      },
      log: {
        title: 'Album rodzinny',
        art: 'Otwarty album rodzinny w zielonej okładce. Cztery zdjęcia od najstarszego: domek z drzewem, żółw, dwoje ludzi obok siebie, morze i słońce; pod każdym nieczytelny podpis i data, od 09.11.1996 do 15.07.2007.',
        line: 'Chcecie obejrzeć album?',
        move: '$ git log',
        hint: 'historia commitów, od najnowszego',
        does: {
          text: 'Pokazuje historię commitów bieżącej gałęzi od najnowszego: hash, autor, data, opis.',
          meta: 'Przeglądasz album od ostatniego zdjęcia wstecz.',
        },
        tip: 'Długa lista otwiera się w pagerze: `q` — wyjście, `/` — szukanie.',
        opts: [
          {
            cmd: 'git log --oneline',
            text: '— skrócony hash i pierwsza linijka opisu.',
            meta: 'Tylko podpisy pod zdjęciami.',
          },
          {
            cmd: 'git log --graph',
            text: '— rysuje liniami gałęzie i scalenia.',
            meta: 'Drzewo genealogiczne zamiast stosu zdjęć.',
          },
          {
            cmd: 'git log -p',
            text: '— pokazuje zmiany każdego commita.',
            meta: 'Pod każdym zdjęciem — co dokładnie się zmieniło.',
          },
          {
            cmd: 'git log -- <plik>',
            text: '— tylko commity, które zmieniały ten plik.',
            meta: 'Wszystkie zdjęcia jednej osoby.',
          },
        ],
      },
      diff: {
        title: 'Wszystko zgodnie z planem?',
        art: 'Osoba w pokoju trzyma plan mieszkania i porównuje go z tym, co widzi. Na planie jest okrągły stół, a w pokoju został po nim tylko kontur na podłodze; na planie lampa stojąca jest przy fotelu, a w pokoju w drugim końcu; stary fotel jest ten sam. Na ścianie portret kameleona, który trzyma swoje zdjęcie w innym kolorze, a między nimi znak „nie równa się”.',
        line: 'Znajdź trzy różnice',
        move: '$ git diff',
        hint: 'zmieniło się, ale jeszcze nie jest w indeksie',
        does: {
          text: 'Pokazuje linijka po linijce, co się zmieniło: `-` usunięta linijka, `+` dodana. Bez opcji porównuje katalog roboczy z indeksem, czyli pokazuje zmiany jeszcze niedodane przez `git add`; nowych (untracked) plików nie pokazuje.',
          meta: 'Porównujesz „jak było” i „jak jest” do najmniejszego szczegółu.',
        },
        tip: 'Po `git add` zwykły `git diff` jest pusty, ale zmiany nigdzie nie zniknęły: są już w indeksie, pokazuje je `git diff --staged`.',
        opts: [
          {
            cmd: 'git diff --staged',
            text: '— indeks względem ostatniego commita, czyli to, co trafi do następnego commita.',
            meta: 'Zaglądasz do kosza, zanim zaniesiesz go na strych.',
          },
          {
            cmd: 'git diff HEAD',
            text: '— wszystkie zmiany względem ostatniego commita, dodane i niedodane.',
            meta: 'Porównujesz cały pokój z ostatnim zdjęciem w albumie.',
          },
          {
            cmd: 'git diff --stat',
            text: '— tylko które pliki się zmieniły i ile linijek.',
            meta: 'Lista różnic bez szczegółów.',
          },
        ],
      },
      merge: {
        title: 'Nowy sąsiad',
        line: 'Spróbujmy zamieszkać razem',
        move: '$ git merge <gałąź>',
        hint: 'dołączyć gałąź do bieżącej',
        does: {
          text: 'Dołącza do bieżącej gałęzi commity innej gałęzi. Jeśli bieżąca gałąź od tamtej pory nie ma nowych commitów, git po prostu przesuwa ją do przodu (fast-forward); w przeciwnym razie tworzy commit scalający z dwoma rodzicami. Jeśli obie gałęzie zmieniły te same wiersze, git zatrzymuje się na konflikcie i czeka, aż ktoś go rozwiąże.',
          meta: 'Ktoś wprowadza się do ciebie ze swoimi pudłami; gdzie dwa takie same czajniki chcą stać w jednym miejscu, decydujesz ty.',
        },
        tip: 'Konflikt? Popraw oznaczone pliki, potem `git add <plik>` i `git commit`. Zmiana planów? `git merge --abort` przywraca wszystko do stanu sprzed scalania.',
        opts: [
          {
            cmd: 'git merge --no-ff <gałąź>',
            text: '— zawsze commit scalający, nawet gdy wystarczyłby fast-forward: w historii widać, że gałąź była osobna.',
            meta: 'Widzisz, z jakimi rzeczami wprowadził się sąsiad.',
          },
          {
            cmd: 'git merge --squash <gałąź>',
            text: '— przenosi wszystkie zmiany gałęzi do indeksu jako jedną zmianę, bez commita scalającego i bez związku z gałęzią; potem `git commit`.',
            meta: 'Rozpakowujesz wszystkie pudła sąsiada i składasz rzeczy do jednego swojego.',
          },
          {
            cmd: 'git merge --abort',
            text: '— w trakcie konfliktu przywraca stan sprzed scalania.',
            meta: 'Sąsiad wyprowadza się ze swoimi rzeczami.',
          },
        ],
        art: 'Po lewej przez otwarte drzwi wejściowe wchodzi uśmiechnięta osoba z pudłem z żółtą naklejką; kilka takich pudeł stoi już w pokoju. Po prawej gospodarz z ręką przy brodzie patrzy na blat, na którym obok siebie stoją dwa jednakowe czajniki, jego jasny i żółty nowego lokatora, a między nimi znak zapytania. Na półce nad blatem jego własne pudła bez naklejek. Na ścianie portret dwóch kotów, szarego i jasnego, obwąchujących się nos w nos.',
      },
      fetch: {
        title: 'Co nam podarowali?',
        line: 'Może szybko sprawdzimy prezenty pod choinką?',
        move: '$ git fetch',
        hint: 'co nowego na serwerze, u ciebie bez zmian',
        does: {
          text: 'Pobiera ze zdalnego repozytorium nowe commity i gałęzie i aktualizuje `origin/…`. Twoje gałęzie i katalog roboczy się nie zmieniają: nowości obejrzysz przez `git log origin/main`, a dołączysz przez `git merge` albo `git rebase`.',
          meta: 'Prezenty już leżą pod choinką: można nimi potrząsnąć i przeczytać podpisy, ale na rozpakowanie jeszcze za wcześnie.',
        },
        tip: 'Bezpieczne polecenie: można je uruchamiać w każdej chwili, żeby sprawdzić, co się zmieniło na serwerze.',
        opts: [
          {
            cmd: 'git fetch --prune',
            text: '— usuwa lokalne `origin/…`, których na serwerze już nie ma.',
            meta: 'Wyrzucasz podpisy od prezentów, które już ktoś zabrał.',
          },
          {
            cmd: 'git fetch --all',
            text: '— ze wszystkich zdalnych repozytoriów, nie tylko z `origin`.',
            meta: 'Sprawdzasz wszystkie miejsca, gdzie mogą być schowane prezenty.',
          },
          {
            cmd: 'git fetch origin <gałąź>',
            text: '— tylko jedna gałąź.',
            meta: 'Potrząsasz tylko jednym prezentem.',
          },
        ],
        art: 'Po prawej choinka z gwiazdą, pod nią zapakowane prezenty z pomarańczowymi wstążkami. Osoba klęczy na jednym kolanie przy choince, trzyma jeden prezent przy uchu i potrząsa nim, żeby zgadnąć, co jest w środku, ale go nie rozpakowuje. Na ścianie portret psa z prezentem w pysku.',
      },
      pull: {
        title: 'Rozpakować prezent',
        line: 'O, czegoś takiego jeszcze u mnie nie było',
        move: '$ git pull',
        hint: 'pobrać nowości z serwera i od razu scalić',
        does: {
          text: 'To `git fetch` i od razu scalenie pobranego z bieżącą gałęzią. Jeśli historie się rozeszły (nowe commity są i na serwerze, i u ciebie), git 2.43 zatrzymuje się i prosi o wybór: scalanie albo `git pull --rebase` (ustawienie `pull.rebase`); jeśli wystarczy przewinąć, wszystko przechodzi bez pytań.',
          meta: 'Prezentu nie tylko przyniesiono: od razu go rozpakowujesz i zajmuje swoje miejsce w twoim domu.',
        },
        tip: 'Przed `git pull` zacommituj albo schowaj swoje zmiany (`git stash`): łatwiej będzie się połapać, jeśli wyjdzie konflikt.',
        opts: [
          {
            cmd: 'git pull --rebase',
            text: '— po fetch przestawia twoje lokalne commity na wierzch pobranych; historia zostaje prosta.',
            meta: 'Cudze prezenty trafiają na stos pierwsze, a twoje — na wierzch.',
          },
          {
            cmd: 'git pull --ff-only',
            text: '— aktualizuje tylko wtedy, gdy wystarczy przewinąć; inaczej zatrzymuje się i nic nie zmienia.',
            meta: 'Rozpakowujesz, tylko jeśli na pewno masz miejsce.',
          },
          {
            cmd: 'git pull origin <gałąź>',
            text: '— z konkretnej zdalnej gałęzi.',
            meta: 'Rozpakowujesz tylko prezent od kogoś bliskiego.',
          },
        ],
        art: 'Po lewej stos własnych spakowanych rzeczy: pudła bez koloru, na każdym tabliczka z obrazkiem (domek, książka, kubek). Obok stoją prezenty z pomarańczowymi wstążkami; osoba na kolanach trzyma przed sobą sweter wyjęty przed chwilą z otwartego pudła, przez brzeg pudła zwisa wstążka, obok zmięty papier. Po prawej choinka. Na ścianie portret kociaka ciągnącego pomarańczową wstążkę z prezentu.',
      },
      push: {
        title: 'Pełna półka',
        line: 'Czas wysyłania prezentów',
        move: '$ git push',
        hint: 'wysłać swoje commity na serwer',
        does: {
          text: 'Wysyła twoje commity do zdalnej gałęzi. Jeśli są tam commity, których nie masz, git odrzuca push (rejected): najpierw `git pull`, potem znowu `git push`.',
          meta: 'Zanosisz swoją paczkę na pocztę, gdzie wszyscy ją zobaczą.',
        },
        tip: 'Po push commity widzą wszyscy: nie przepisuj ich (`git commit --amend`, `git rebase`), bo potem trzeba będzie wysyłać na siłę.',
        opts: [
          {
            cmd: 'git push -u origin <gałąź>',
            text: '— pierwszy push nowej gałęzi: zapamiętuje, z którą zdalną gałęzią jest związana twoja, i dalej wystarcza `git push`.',
            meta: 'Poczta zapamiętuje twój adres.',
          },
          {
            cmd: 'git push --force-with-lease',
            text: '— nadpisuje zdalną gałąź tylko wtedy, gdy nie ma tam cudzych nowych commitów.',
            meta: 'Wymieniasz swoją paczkę, sprawdziwszy, że nikt obok nie położył swojej.',
          },
          {
            cmd: 'git push origin --delete <gałąź>',
            text: '— usuwa gałąź na serwerze.',
            meta: 'Zdejmujesz swoje nazwisko ze skrzynki pocztowej.',
          },
        ],
        careful: [
          '`git push --force` nadpisuje zdalną gałąź: cudze commity, których nie masz, znikają z serwera.',
          'Jeśli naprawdę trzeba przepisać, użyj `git push --force-with-lease` i nigdy nie rób tego na wspólnej gałęzi (`main`).',
        ],
        art: 'Wspólna półka na poczcie pełna cudzych paczek z adresami i znaczkami, nad nią tabliczka z kopertą. Osoba po lewej z całej siły wpycha na pełną półkę swoją paczkę z pomarańczową wstążką, a z drugiego końca cudza paczka spada na podłogę. Na ścianie portret gołębia pocztowego z listem.',
      },
      show: {
        title: 'Jedno zdjęcie',
        line: 'Ten dzień, kiedy',
        move: '$ git show <commit>',
        hint: 'jeden commit w całości',
        does: {
          text: 'Pokazuje jeden obiekt: dla commita — autora, datę, opis i zmiany (diff); wystarczy pierwszych 7 znaków hasha. Bez argumentów pokazuje ostatni commit (`HEAD`). Niczego nie zmienia.',
          meta: 'Wyjmujesz z rodzinnego albumu jedno zdjęcie i oglądasz je z bliska, razem z datą.',
        },
        tip: '`git log` — żeby znaleźć commit, `git show <hash>` — żeby go obejrzeć.',
        opts: [
          {
            cmd: 'git show <commit>:<plik>',
            text: '— plik taki, jaki był w tym commicie.',
            meta: 'Jak wyglądał pokój tamtego dnia.',
          },
          {
            cmd: 'git show --stat <commit>',
            text: '— tylko lista zmienionych plików i liczba zmienionych wierszy.',
            meta: 'Tylko podpis pod zdjęciem.',
          },
        ],
        art: 'Na stole otwarty rodzinny album w zielonej okładce; w jednym miejscu zostały tylko narożniki i data 25.12.2026, zdjęcia nie ma. Osoba stoi obok i ogląda to zdjęcie z bliska: dwoje ludzi po obu stronach choinki, pod spodem ta sama data. Na ścianie portret psa z zieloną rozetą zwycięzcy, jak na wystawie psów.',
      },
      revert: {
        title: 'Stare tapety',
        line: 'Poprzednie były lepsze. Dawaj je',
        move: '$ git revert <commit>',
        hint: 'nowy commit, który cofa stary',
        does: {
          text: 'Tworzy nowy commit, który cofa zmiany wskazanego commita; otwiera się edytor na opis. Historia nie jest przepisywana, więc to bezpieczny sposób, żeby cofnąć coś, co już wysłano przez `git push`.',
          meta: 'Nowych tapet nie zdzierasz: stary wzór kleisz na nie nową warstwą.',
        },
        tip: 'Commit, którego jeszcze nikt nie widział, można usunąć także przez `git reset`; ten, który już jest na serwerze, tylko przez `git revert`. Commit scalający cofa `git revert -m 1 <commit-scalający>`, gdzie 1 to numer gałęzi, do której wracasz (zwykle głównej).',
        opts: [
          {
            cmd: 'git revert --no-edit <commit>',
            text: '— to samo, ale z domyślnym opisem „Revert "…"”, bez edytora.',
            meta: 'Kleisz od razu, bez przymierzania.',
          },
          {
            cmd: 'git revert HEAD',
            text: '— cofa ostatni commit.',
            meta: 'Przeklejasz tylko ostatni pas.',
          },
          {
            cmd: 'git revert --no-commit <commit>',
            text: '— cofa zmiany w katalogu roboczym i indeksie bez commita, żeby zebrać kilka cofnięć w jeden commit.',
            meta: 'Zdejmujesz kilka pasów, a przeklejasz za jednym zamachem.',
          },
        ],
        art: 'Po lewej na ścianie stara tapeta w faliste paski, po prawej nowa w kropki. Osoba na taborecie znowu nakleja stary falisty wzór na nową tapetę: jeden żółty pas już wisi, dolny koniec następnego jest jeszcze w jej ręce; brzeg pokazuje, że nowa tapeta została pod spodem. Na podłodze wiadro z klejem i pędzlem. Na ścianie portret żółtego kraba ze strzałką w lewo.',
      },
      'cherry-pick': {
        title: 'Przepis babci',
        line: 'O, moje ulubione ciasto. Muszę sobie przepisać',
        move: '$ git cherry-pick <commit>',
        hint: 'kopia jednego commita w bieżącej gałęzi',
        does: {
          text: 'Bierze zmiany jednego commita z innej gałęzi i nakłada je na bieżącą jako nowy commit, z nowym hashem. Oryginał zostaje na swojej gałęzi.',
          meta: 'Przepisujesz jeden przepis z zeszytu babci do swojego; u babci też zostaje.',
        },
        tip: 'Konflikt? Popraw, `git add <plik>`, potem `git cherry-pick --continue`. Zmiana planów? `git cherry-pick --abort`.',
        opts: [
          {
            cmd: 'git cherry-pick <od>..<do>',
            text: '— kilka commitów po kolei, bez samego `<od>`.',
            meta: 'Kilka przepisów po kolei.',
          },
          {
            cmd: 'git cherry-pick -x <commit>',
            text: '— dopisuje do opisu wiersz „(cherry picked from commit …)”.',
            meta: 'Podpisujesz pod przepisem: „od babci”.',
          },
          {
            cmd: 'git cherry-pick -n <commit>',
            text: '— przenosi zmiany commita do katalogu roboczego i indeksu bez commita, żeby można je było poprawić albo zebrać kilka w jeden commit.',
            meta: 'Przepisujesz przepis, a swoje zmiany dodajesz, zanim zapiszesz go na czysto.',
          },
        ],
        art: 'Na stole dwa otwarte zeszyty z przepisami. Po lewej duży, stary zeszyt babci z wytartą okładką i wstążką-zakładką: na jednej stronie garnek, na drugiej ciasto z wiśniami. Po prawej mniejszy zeszyt na spirali z żółtą okładką: na jednej stronie miska z pałeczkami, na drugiej to samo ciasto, jeszcze nie dorysowane. Osoba stoi przed stołem, pochyla się nad swoim zeszytem i z długopisem w ręce przerysowuje ciasto. Na ścianie portret drozda z dwiema żółtymi wiśniami w dziobie.',
      },
      reset: {
        title: 'Na choinkę czy do kosza',
        line: 'To na choinkę, to do śmieci. Byle nie pomylić',
        move: '$ git reset HEAD~1',
        hint: 'zdjąć ostatni commit, zmiany zostają w plikach',
        does: {
          text: 'Przesuwa bieżącą gałąź na inny commit (np. `HEAD~1` — jeden wstecz). Co się stanie ze zmianami zdjętych commitów, zależy od trybu: z `git reset --soft` zostają w indeksie, ze zwykłym `git reset` — tylko w katalogu roboczym, z `git reset --hard` znikają.',
          meta: 'Rozpakowujesz pudło ze strychu: coś idzie na choinkę, coś do kosza.',
        },
        tip: 'Z plikiem zamiast commita `git reset <plik>` po prostu wyjmuje plik z indeksu, jak `git restore --staged <plik>`.',
        opts: [
          {
            cmd: 'git reset --soft HEAD~1',
            text: '— zdejmuje ostatni commit; zmiany zostają w indeksie, gotowe do nowego commita.',
            meta: 'Bombka zostaje w pudle pod ręką.',
          },
          {
            cmd: 'git reset --hard HEAD~1',
            text: '— zdejmuje commit i kasuje zmiany w indeksie i katalogu roboczym.',
            meta: 'Bombka leci do kosza.',
          },
        ],
        careful: [
          '`git reset --hard` kasuje niezacommitowane zmiany na dobre.',
          'Zdjęte commity jeszcze znajdziesz w `git reflog`, dopóki git ich nie sprzątnie. Commitów, które już są na serwerze, nie zdejmuj przez `git reset`: do nich jest `git revert`.',
        ],
        art: 'W domu ubrana choinka, pod nią otwarte żółte pudło ze strychu. Osoba stoi między koszem na śmieci a choinką: jedną ręką wiesza całą bombkę na choince, a drugą wrzuca do kosza stłuczoną. Na ścianie portret złotej rybki w akwarium.',
      },
      reflog: {
        title: 'Lista bombek',
        line: 'Małe bombki — było 10 sztuk, teraz 8',
        move: '$ git reflog',
        hint: 'gdzie bywał HEAD, krok po kroku',
        does: {
          text: 'Pokazuje lokalny dziennik wszystkich miejsc, w których był `HEAD`, od najnowszego wpisu: commity, przełączenia gałęzi, `git reset`, `git rebase`. Tak znajduje się commit, który zniknął z `git log`.',
          meta: 'Na liście zapisano każdą zmianę: było 10 bombek, jest 8, i widać, kiedy dwie zniknęły.',
        },
        tip: 'reflog jest lokalny i tymczasowy: na serwerze go nie ma, a stare wpisy git z czasem usuwa (domyślnie po 90 dniach, wpisy o nieosiągalnych commitach — po 30).',
        opts: [
          {
            cmd: 'git reflog show <gałąź>',
            text: '— dziennik jednej gałęzi.',
            meta: 'Tylko wiersz o małych bombkach.',
          },
          {
            cmd: 'git branch <nazwa> HEAD@{2}',
            text: '— przywraca zgubiony commit jako nową gałąź.',
            meta: 'Z listy dowiadujesz się, kiedy wszystko było jeszcze na miejscu.',
          },
        ],
        art: 'W domu ubrana choinka, w kącie kosz ze stłuczoną bombką. Osoba przy choince czyta listę na zielonej podkładce: w każdym wierszu mała bombka i kreski do liczenia, jeden wiersz zakreślony; osoba zerka na choinkę i liczy. Na ścianie portret szczura na brzegu kosza na śmieci.',
      },
      rebase: {
        title: 'Nowa podstawa',
        line: 'Układamy ładnie, żeby nie spadło!',
        move: '$ git rebase main',
        hint: 'twoje commity na wierzch świeżego main',
        does: {
          text: 'Przenosi commity bieżącej gałęzi tak, jakby zaczęła się w innym miejscu (np. od nowszego `main`): każdy commit jest nakładany od nowa i dostaje nowy hash. Historia staje się prosta, bez commitów scalających.',
          meta: 'Pod twoje pudła podsunięto nowe, a ty znowu stawiasz swoje na wierzchu, ostrożnie, żeby nie spadło.',
        },
        tip: 'Konflikt? Popraw, `git add <plik>`, potem `git rebase --continue`. Zmiana planów? `git rebase --abort`.',
        opts: [
          {
            cmd: 'git rebase -i HEAD~3',
            text: '— otwiera listę trzech ostatnich commitów: połączyć, zmienić opis, wyrzucić, zmienić kolejność.',
            meta: 'Przekładasz trzy górne pudła.',
          },
          {
            cmd: 'git rebase --abort',
            text: '— przerywa rebase w połowie.',
            meta: 'Odstawiasz pudła tak, jak stały.',
          },
        ],
        careful: [
          'Rebase przepisuje commity: jeśli już je wysłano (`git push`), twoja historia rozejdzie się z historią innych.',
          'Rób rebase tylko swoich, jeszcze niewysłanych commitów. Jeśli coś pójdzie nie tak, stary stan znajdziesz w `git reflog`.',
        ],
        art: 'Strych. Stos pudeł z tabliczkami: na dole pudło z książkami, nad nim nowsze pudło z dynią na Halloween, a na górę osoba ostrożnie stawia dwa żółte pudła, z tortem urodzinowym i z misiem, i przytrzymuje je, żeby nie spadły. Na ścianie portret szarego kota siedzącego na pudłach.',
      },
      blame: {
        title: 'Lista na lodówce',
        line: 'Kto przynosi winogrona?',
        move: '$ git blame <plik>',
        hint: 'kto i kiedy zmienił każdy wiersz',
        does: {
          text: 'Dla każdego wiersza pliku pokazuje, w którym commicie, kiedy i kto ostatnio go zmienił. Niczego nie zmienia.',
          meta: 'Przy każdym wierszu listy na kolację buzia osoby, która go dopisała: wiadomo, kogo zapytać.',
        },
        tip: 'Znalazł się commit? Obejrzyj go w całości: `git show <hash>`. „Blame” nie chodzi tu o winę, tylko o to, kogo zapytać o wiersz.',
        opts: [
          {
            cmd: 'git blame -L 10,20 <plik>',
            text: '— tylko wiersze od 10. do 20.',
            meta: 'Patrzysz tylko na wiersz z winogronami.',
          },
          {
            cmd: 'git blame -w <plik>',
            text: '— nie zwraca uwagi na zmiany w białych znakach.',
            meta: 'Wiersz, w którym poprawiono tylko wcięcie, zostaje przy pierwszym autorze.',
          },
          {
            cmd: 'git blame <commit> -- <plik>',
            text: '— plik w stanie ze wskazanego commita.',
            meta: 'Lista taka, jaka była wczoraj.',
          },
        ],
        art: 'Na lodówce pod zielonym magnesem wisi lista, kto co przynosi na kolację: każdy wiersz zaczyna się obrazkiem produktu, jest napisany innym charakterem pisma i kończy się buzią osoby, która go dopisała; te same buzie wiszą jako magnesy ze zdjęciami na drzwiczkach zamrażarki. Osoba trzyma lupę nad końcem wiersza z zielonymi winogronami, a w lupie widać buzię z kokardką. Przy nogach pusta torba na zakupy. Na ścianie portret psa z zieloną skarpetką w pysku.',
      },
      bisect: {
        title: 'Przepalona żarówka',
        line: 'A, tu jest problem',
        move: '$ git bisect start',
        hint: 'zacząć szukać commita, który zepsuł',
        does: {
          text: 'Szuka commita, który coś zepsuł, dzieląc na pół: mówisz, gdzie jeszcze działało (`git bisect good <commit>`) i gdzie już nie (`git bisect bad`), git przełącza na commit pośrodku, ty sprawdzasz i podajesz wynik. Po kilku krokach winny commit jest znaleziony.',
          meta: 'Lampki nie świecą: sprawdzasz połowę, potem połowę tego, co zostało, i tak aż do tej jednej żarówki.',
        },
        tip: 'Na koniec `git bisect reset` wraca na gałąź, od której zaczęło się szukanie.',
        opts: [
          {
            cmd: 'git bisect run <polecenie>',
            text: '— git sam uruchamia polecenie na każdym kroku i czyta jego kod wyjścia: 0 — „dobry”, 125 — „pominąć”, od 1 do 124 i 126–127 — „zły”, powyżej 127 — przerwać szukanie.',
            meta: 'Sprawdzasz żarówki testerem, a nie na oko.',
          },
          {
            cmd: 'git bisect skip',
            text: '— tego commita nie da się sprawdzić (np. się nie buduje): git bierze sąsiedni.',
            meta: 'Żarówka nie chce się wkręcić — bierzesz sąsiednią.',
          },
          {
            cmd: 'git bisect reset',
            text: '— kończy szukanie i wraca na początkową gałąź.',
            meta: 'Wieszasz lampki z powrotem.',
          },
        ],
        art: 'Przez ścianę na dwóch gwoździach wisi girlanda i cała nie świeci. Pod lewą połową i pod następną ćwiartką nawiasy z ptaszkami: te części są sprawdzone, na granicach zielone klamerki. Osoba wyjęła żarówkę z pozostałej części i trzyma ją pod światło: szkło jest ciemne, włókno przerwane; w drugiej ręce zapasowa żarówka. Na ścianie portret świnki morskiej gryzącej kabel girlandy.',
      },
      tag: {
        title: 'Etykieta na słoiku',
        line: 'Żeby łatwiej znaleźć',
        move: '$ git tag v1.0',
        hint: 'znacznik na bieżącym commicie',
        does: {
          text: 'Stawia na commicie stały znacznik, zwykle numer wersji (`v1.0`). W odróżnieniu od gałęzi tag nie przesuwa się z nowymi commitami: zawsze wskazuje ten sam commit.',
          meta: 'Wśród jednakowych słoików konfitur naklejasz etykietę na ulubiony, żeby potem łatwiej go znaleźć.',
        },
        tip: 'Zwykły `git push` nie wysyła tagów: potrzeba `git push origin v1.0` albo `git push --tags`.',
        opts: [
          {
            cmd: 'git tag',
            text: '— lista tagów.',
            meta: 'Przeglądasz wszystkie słoiki z etykietami.',
          },
          {
            cmd: 'git tag -a v1.0 -m "…"',
            text: '— tag z adnotacją: z autorem, datą i opisem, do wydań.',
            meta: 'Etykieta z rokiem i podpisem, kto gotował.',
          },
          {
            cmd: 'git tag -d v1.0',
            text: '— usuwa tag lokalnie; na serwerze zostaje, dopóki nie wykonasz `git push origin --delete v1.0`.',
            meta: 'Odklejasz etykietę ze swojego słoika.',
          },
        ],
        art: 'W spiżarni regał pełen jednakowych słoików z konfiturą pod płóciennymi przykrywkami; na dwóch słoikach jasne etykiety 2024 i 2025. Osoba klęczy przy regale i dociska żółtą etykietę 2026 do najnowszego słoika na dolnej półce. Obok rolka żółtych etykiet. Na ścianie portret psa z żółtym adresownikiem na obroży.',
      },
    },
  },
};
