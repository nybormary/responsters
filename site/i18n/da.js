// Danish: every text on the site in one file (RSP-85). Keys must match i18n/en.js; check with: node scripts/check-locales.mjs
// Drafted by Claude, reviewed by Maryna (2026-10-13). Status names and creature names stay in English (they live in data/).
// Terminology: "request" in What to test and Traps (testers' language); the formal term in card meanings.
export default {
  // Interface. Functions build texts that contain numbers or names.
  ui: {
    tag: 'Originale væsner, der hjælper dig med at huske HTTP-statuskoder. Hver kode har sin egen Responster, og hvert træk forklarer, hvad koden betyder.',
    appTitle: 'Husk, forstå og test HTTP-statuskoder · Mnemozoo',
    tabs: ['Samling', 'Træning', 'Fælder'],
    all: 'Alle',
    mastered: (a, b) => `${a} af ${b} lært`,
    known: 'kan',
    modeArt: 'Billede → kode',
    modeCode: 'Kode → væsen',
    modeArtHint: 'Se væsenet, vælg koden',
    modeCodeHint: 'Se koden, find væsenet',
    modeNerd: 'Nerd mode',
    modeNerdHint: 'Kun tekst: læs, hvad den betyder, vælg koden',
    modeHard: 'Hardcore',
    modeHardHint: 'Kun koden: vælg statusnavnet',
    modes: 'Træningstilstand',
    qArt: 'Hvilken kode er det?',
    qCode: 'Hvem er det?',
    qHard: 'Hvad hedder denne status?',
    peek: 'Kigger du i DevTools? Ja, billedets filnavn er svaret. Det er ikke snyd, det er udforskende test 😉',
    hint: 'Hint',
    hintIs: (n) => `Det er ${n}`,
    hintUsed: 'Med hint: tæller med i scoren, men ikke til ✓.',
    score: (r, t, s) => `${r}/${t} · stime ${s}`,
    ok: 'Ja!',
    no: 'Ikke den.',
    next: 'Næste',
    mean: 'Hvad den betyder',
    when: 'Hvor du møder den',
    conf: 'Forveksles ofte med',
    qa: 'Hvad skal testes',
    tryIt: 'Prøv det', // RSP-176
    tryItLabel: (code) => `Prøv det i curl-karrusellen: ${code}`,
    links: 'Værktøjer og læs mere',
    traps: 'Par af koder, som folk oftest forveksler. Læs reglen, og sortér så situationerne.',
    lang: 'Sprog',
    close: 'Luk',
    back: 'Tilbage til samlingen',
    top: 'Til toppen',
    howto: 'Sådan bruger du det',
    howtoSteps: [
      '<b>Samling.</b> Tryk på et kort for at møde væsenet: hvad koden betyder, hvor du møder den, og hvad du skal teste.',
      '<b>Træning.</b> „Billede → kode“, „Kode → væsen“, „Nerd mode“ (kun tekst) eller „Hardcore“ (kun koden). To rigtige svar i træk giver koden sit ✓.',
      '<b>Fælder.</b> Par af koder, som folk forveksler: en regel og situationer, der skal sorteres.',
    ],
    howtoNote: 'Dine fremskridt gemmes kun i denne browser.',
    howtoClose: 'Forstået',
  },
  // Status classes 1xx–5xx: name and one-line rule.
  classes: {
    1: { name: 'Æg', rule: 'Klækker stadig: serveren har fået forespørgslen og arbejder på den.' },
    2: { name: 'Venner', rule: 'Det lykkedes.' },
    3: { name: 'Vandrere', rule: 'Det, du leder efter, er et andet sted.' },
    4: { name: 'Portvogtere', rule: 'Klientfejl: ret forespørgslen.' },
    5: { name: 'Serverbæster', rule: 'Serverfejl: det er ikke din skyld.' },
  },
  // Cards: what it means, where you meet it, and the card line in the creature's voice (max ~55 characters).
  cards: {
    102: {
      mean: 'Serveren har modtaget forespørgslen og arbejder stadig på den. Der er intet svar endnu.',
      when: 'Tidligere ved lange WebDAV-operationer. Koden blev fjernet fra specifikationen i 2007 (RFC 4918), men står stadig i IANA-registret. Den ses normalt ikke i Network-fanen: der vises kun det endelige svar.',
      line: 'Jeg er i gang! Intet resultat endnu.',
      art: 'Et lille rundt væsen kigger op over kanten af et revnet æg; skallen er malet som et indlæsningshjul og snurrer rundt.',
    },
    200: {
      mean: 'Forespørgslen lykkedes, og svaret indeholder resultatet.',
      when: 'GET af en side eller liste, en POST, der ikke oprettede en ressource.',
      line: 'Hvad kan jeg sige? Alt er godt!',
      art: 'En rolig, pjusket lille yak med små horn står på græsset og nikker tilfreds.',
    },
    201: {
      mean: 'En ny ressource er oprettet. Dens adresse står i Location-headeren.',
      when: 'POST /orders oprettede en ordre.',
      line: 'Splinterny! Jeg byggede den selv!',
      art: 'En bæver med gul sikkerhedshjelm står stolt ved en skinnende, splinterny bjælkehytte ved siden af et skilt, hvor der står „NEW“.',
    },
    204: {
      mean: 'Succes, men svaret har ingen body.',
      when: 'DELETE eller PUT uden noget at returnere.',
      line: 'Klaret! Der er bare intet at vise.',
      art: 'Et blegt, luftigt møl med glasagtige vinger sidder mæt og glad på et bræt ved siden af en tom bøjle og lidt uldkrummer; et grønt flueben svæver over det.',
    },
    301: {
      mean: "Ressourcen er flyttet permanent. Klienter og søgemaskiner bør opdatere URL'en.",
      when: 'Flytning til et nyt domæne eller fra http til https.',
      line: 'Flyttet for altid. Brug den nye adresse.',
      art: 'En eremitkrebs sidder i et skinnende nyt hus; bag den har det gamle, tomme hus et træskilt med en pil, der peger væk.',
    },
    302: {
      mean: 'Ressourcen er midlertidigt et andet sted. Den oprindelige URL er stadig korrekt.',
      when: 'Omdirigering efter login, en midlertidig kampagneside.',
      line: 'Væk lige nu. Tilbage snart.',
      art: 'En rund flagermus hænger med hovedet nedad og blinker ved siden af et skilt, hvor der står „BRB“; en buet pil peger på en lillebitte hule mærket „HOME“.',
    },
    304: {
      mean: 'Intet er ændret, siden du cachede det. Brug din kopi.',
      when: 'Browseren sendte If-None-Match eller If-Modified-Since.',
      line: 'Uændret. Tjek din cache.',
      art: 'En grøn kamæleon på en gren holder et polaroidbillede op af sig selv i præcis samme stilling, med et lighedstegn imellem.',
    },
    400: {
      mean: 'Forespørgslen er forkert udformet: syntaks, format eller ugyldige data.',
      when: 'Ødelagt JSON, et manglende obligatorisk felt, ugyldige query-parametre, en body, der er skåret over midtvejs.',
      line: 'Sikke noget vrøvl! Jeg forstår ikke et ord.',
      art: 'En nisse med runde briller myser forvirret på en krøllet seddel fuld af kragetæer, med spørgsmålstegn over hovedet.',
    },
    401: {
      mean: 'Godkendelse kræves: legitimationsoplysninger mangler eller er ugyldige.',
      when: 'Ingen Authorization-header, et udløbet token.',
      line: 'Hvem er du? Kender jeg dig?',
      art: 'En rund, luftig ugle står bag en lille låge med den ene vinge løftet som en vagt og spørger „Who?“.',
    },
    403: {
      mean: 'Din identitet er kendt, men du mangler tilladelse.',
      when: 'En almindelig bruger åbner adminpanelet.',
      line: 'Nå, det er dig? Du kommer ikke ind!',
      art: 'En buttet pelikan med krydsede vinger står fast foran en murstensvæg og en dør låst med kæde og hængelås.',
    },
    404: {
      mean: 'Der findes intet på denne adresse.',
      when: "En tastefejl i URL'en, et slettet produkt.",
      line: 'Her er ingen. Kig selv et andet sted.',
      art: 'En ilder, kun tegnet som en svag, prikket omrids, står ved siden af et tomt hul; kun dens nysgerrige øjne er tydelige.',
    },
    405: {
      mean: 'Serveren kender adressen, men accepterer ikke denne metode.',
      when: 'En DELETE sendt til et endpoint, der kun accepterer GET.',
      line: 'Ikke sådan! Skift metode.',
      art: 'En grævling med dørmandskasket står ved en dør med skiltet „GET POST“ og løfter en pote for at stoppe en kuvert mærket „DELETE“, streget over med rødt.',
    },
    408: {
      mean: 'Klienten var for længe om at sende forespørgslen, så serveren holdt op med at vente.',
      when: 'En langsom forbindelse, en upload, der er gået i stå.',
      line: 'Sov over mig. Serveren gav op.',
      art: 'Et dovendyr hænger og sover på en gren midt i et gab; under det ligger et ufærdigt brev og en kuglepen ved siden af et timeglas.',
    },
    409: {
      mean: 'Forespørgslen er i konflikt med ressourcens nuværende tilstand.',
      when: 'En e-mail, der allerede er i brug ved tilmelding, en versionskonflikt under redigering.',
      line: 'Jeg var her først! Træd tilbage!',
      art: 'To stædige geder på en smal planke har låst hornene sammen med en stor gnist imellem sig; ingen af dem kan komme forbi.',
    },
    413: {
      mean: 'Forespørgslens body er større end den tilladte grænse.',
      when: 'Upload af en for stor fil.',
      line: 'For meget! Det kan ikke være her!',
      art: 'En lille mus skubber en kæmpe ost ind i sit musehul; osten sidder fast, og væggen revner under et skilt „MAX 10 MB“.',
    },
    415: {
      mean: 'Serveren understøtter ikke dette dataformat.',
      when: 'XML i stedet for JSON, en forkert Content-Type.',
      line: 'Adr! Det spiser jeg ikke! Tjek, hvad jeg kan lide.',
      art: 'En koala med hagesmæk vender sig væk og skubber en tallerken med en „XML“-æske ud over bordkanten, mens den krammer et eukalyptusblad mærket „JSON“.',
    },
    418: {
      mean: 'En spøgekode fra RFC 2324: en tekande nægter at brygge kaffe.',
      when: "Easter eggs i API'er. En fin bonus til en jobsamtale.",
      line: 'Jeg er en tekande. Ingen kaffe.',
      art: 'En rund flodhest formet som en porcelænstekande damper; ved siden af står en kop kaffe og kaffebønner ved et „ingen kaffe“-skilt.',
    },
    422: {
      mean: 'Forespørgslen blev læst, men dataene består ikke valideringen.',
      when: 'En tekst i stedet for et tal, en negativ alder, „email: banana“.',
      line: 'Læst. Men alder -5? Seriøst?',
      art: 'En spætte med runde briller sidder på en pæn formular: „name: Ann“ har et grønt flueben, „age: -5“ og „email: banana“ har røde krydser.',
    },
    429: {
      mean: 'For mange forespørgsler på kort tid; en rate limit slog til.',
      when: 'Et script uden pauser, en Retry-After-header i svaret.',
      line: 'Stop! For mange. Lad mig trække vejret.',
      art: 'En svedende hamster spurter i et hjul, mens en strøm af kuverter flyver ud; en klemme under hjulet bremser det.',
    },
    500: {
      mean: 'Noget uventet gik i stykker på serveren.',
      when: 'En ubehandlet exception i backend-koden.',
      line: 'Det er ikke dig, det er mig.',
      art: 'En lille enhjørning i panik, med pjusket manke og sved, der flyver, trækker en lang hale af sammenfiltret kode efter sig.',
    },
    502: {
      mean: 'En gateway eller proxy sendte forespørgslen videre, men fik et ugyldigt svar fra serveren.',
      when: 'Nginx foran en backend, der er gået ned.',
      line: 'Det kom i stykker. Jeg sender det bare videre!',
      art: 'En papegøje på et kabel mellem to servere skræpper en uforståelig taleboble; serveren bag den ryger under en rød advarselslampe.',
    },
    503: {
      mean: 'Serveren er midlertidigt utilgængelig: overbelastning eller vedligeholdelse.',
      when: 'Planlagt vedligeholdelse, en overbelastet server.',
      line: 'Lukket for reparation. Kom tilbage senere.',
      art: 'En stor bjørn med nathue sover i en hyggelig hule ved et „Closed for maintenance“-skilt og en skruenøgle.',
    },
    504: {
      mean: 'En gateway eller proxy sendte forespørgslen videre, men fik aldrig svar fra serveren.',
      when: 'En langsom backend bag nginx eller et CDN.',
      line: 'Jeg ventede og ventede. Intet svar fra serveren.',
      art: 'En alligator læner sig op ad en åben havelåge med et stopur og venter; en lang, tom sti fører til en lillebitte server langt væk.',
    },
  },
  // "What to test": short test cases, steps → expected result (RSP-11).
  qa: {
    102: [
      'Start en lang operation (fx import af en stor fil eller kopiering af en stor mappe), og vent uden at røre siden → siden venter og viser resultatet, ingen timeout-fejl.',
      'Hvis serveren skal sende 102, så gentag den lange forespørgsel i terminalen med curl -v → først ses 102 Processing og derefter den endelige status, fx 200.',
    ],
    200: [
      'Gem en post med kendte værdier, og åbn den derefter (eller listen, den står i) → hvert felt viser præcis det, der blev gemt, intet mangler og intet er i overskud.',
      'Åbn en liste uden elementer endnu (fx ordrer på en ny konto) → en venlig „Her er intet endnu“ og status 200, ikke en fejlside.',
      'Indsend en formular med ugyldige data, og tjek Network-fanen → status er 4xx, ikke 200 med en fejlbesked gemt indeni.',
    ],
    201: [
      'Opret et nyt element (fx en kommentar eller en ordre), og åbn listen → det nye element står der med præcis de værdier, du indtastede.',
      'Udfyld en oprettelsesformular, og dobbeltklik hurtigt på Send → der oprettes kun ét element.',
      'Opret et element, kopiér dets link, og åbn det i en ny fane → elementet åbner.',
    ],
    204: [
      'Slet et element fra en liste → det forsvinder med det samme uden fejlbesked og er stadig væk efter genindlæsning af siden.',
      'Kopiér linket til et element, slet elementet, og åbn så det kopierede link → en „ikke fundet“-side (404), ikke det gamle element.',
      'Åbn en post i to browserfaner. Slet den i den første fane, og prøv så at slette den i den anden → systemet håndterer det pænt (fx „Elementet blev ikke fundet“) uden serverfejl.',
    ],
    301: [
      'Åbn en gammel URL, der er flyttet (fx et gammelt produktlink) → du lander på den nye side, og Network-fanen viser ét 301-hop, ikke en kæde.',
      'Åbn den gamle URL med parametre tilføjet (fx ?page=2&sort=price) → den nye side åbner med de samme parametre.',
      'Åbn http://-versionen af en vilkårlig side → du sendes videre til https:// med status 301, ikke 302 eller en kopi af siden med 200.',
    ],
    302: [
      'Log ud, åbn en side, der kræver login, via et direkte link, og log så ind → du lander der, hvor kravene siger (tilbage på den side eller fx på kontoens forside), ikke på en fejlside eller en tom side.',
      "Find omdirigeringsparameteren i login-URL'en (fx ?next=/orders), erstat den med et eksternt site (?next=https://example.com), og log ind → du bliver på vores site.",
      'Indsend en formular (fx checkout), og tryk så F5 på bekræftelsessiden → ingen advarsel om at sende formularen igen og ingen ordre nummer to.',
    ],
    304: [
      'Åbn en side, og genindlæs den så med Network-fanen åben → billeder, scripts og styles, der ikke er ændret, kommer tilbage som 304.',
      'Ændr noget synligt (fx en produkttitel i admin), og genindlæs så siden normalt → den nye værdi vises, ikke den gamle fra cachen.',
      'Efter en deploy, åbn sitet i en browser, der har besøgt det før, uden at rydde cachen → sitet virker uden fejl (ingen blanding af gamle og nye filer), og den nye version vises med det samme eller inden for den angivne cachetid.',
    ],
    400: [
      'Send ødelagt JSON eller udelad et påkrævet felt → status 400, ikke 500.',
      'Send den samme ødelagte request, og læs fejlbeskeden → den siger, hvad der præcis er galt (hvilket felt, hvilket format).',
      'Se hele fejlsvaret igennem → ingen stack trace, filstier eller SQL indeni.',
    ],
    401: [
      'Log ud, og åbn en privat side (eller kald dens API) via et direkte link → du får login-siden eller status 401, ikke indholdet.',
      'Log ind, vent til sessionen udløber (eller slet session-cookien), og klik så på noget → du bliver bedt om at logge ind igen, og efter login kan du fortsætte.',
      'Log ud, tryk Tilbage i browseren, og prøv en handling på den gamle side → ingen adgang, du bliver bedt om at logge ind.',
    ],
    403: [
      'Log ind som almindelig bruger, og åbn en admin-URL via et direkte link (fx /admin) → adminsiden åbner ikke (ingen adgang, en login-side eller en 404, som kravene siger).',
      "Log ind som bruger A, åbn en af dine ordrer, og ret id'et i URL'en til bruger B's ordre → B's ordre vises ikke.",
      'Som admin, kopiér requesten for en handling kun for admins fra DevTools; send den samme request som almindelig bruger → status 403, intet ændres.',
    ],
    404: [
      'Åbn en URL med en tastefejl (fx /prodcts) → en venlig 404-side med en vej tilbage (menu, søgning eller et link til forsiden).',
      "Åbn et element, og ret dets id i URL'en til et, der ikke findes (fx 999999) → en 404-side, ikke en serverfejl.",
      'Åbn en manglende side med Network-fanen åben → status er virkelig 404, ikke 200 (en „soft 404“).',
    ],
    405: [
      'Send DELETE til et endpoint, der kun læser data (fx en offentlig liste) → status 405, intet bliver slettet.',
      'Se på headerne i det 405-svar → der er en Allow-header med de metoder, du kan bruge.',
      'Prøv hver ikke-understøttet metode på endpointet → altid 405, aldrig 404 eller 500.',
    ],
    408: [
      'Sæt netværket til Slow 3G i DevTools, og indsend en stor formular eller upload en stor fil → efter et stykke tid vises en tydelig timeout-besked, ikke en spinner, der aldrig stopper.',
      'Efter timeout-beskeden, sæt netværket tilbage til normal, og prøv igen → det virker, og de data, du skrev, står stadig i formularen.',
    ],
    409: [
      'Tilmeld dig med en e-mail, der allerede har en konto → der oprettes ingen ny konto, og beskeden er som kravene siger (direkte „Denne e-mail er allerede i brug“ eller neutralt „Tjek din indbakke“).',
      'Åbn den samme post i to faner. Ret og gem den i den første fane, ret og gem den så i den anden → den anden gemning advarer om konflikten i stedet for stille at overskrive den første ændring.',
      'Læs konfliktbeskeden → den siger, hvad der præcis er i konflikt (hvilket felt eller hvilken version).',
    ],
    413: [
      'Find upload-grænsen (fx 10 MB), og upload filer lige under, præcis på og lige over den → adfærden ved grænsen matcher kravene (≤ eller <), og alt større bliver afvist.',
      'Sammenlign grænsen i hjælpeteksten ved upload-feltet med den størrelse, der faktisk bliver afvist → de passer.',
      'Upload en fil, der tydeligt er for stor → en klar besked med den tilladte størrelse, ikke en afbrudt forbindelse eller en upload, der aldrig slutter.',
    ],
    415: [
      'Send gyldig JSON med Content-Type: text/plain → status 415, ikke 500.',
      'Send de samme data som XML eller form-data til et endpoint, der kun tager JSON → status 415 med en besked om, hvilket format der forventes.',
    ],
    418: [
      'Hvis produktet har et easter egg (fx /teapot), så kald det og derefter nogle rigtige endpoints → de rigtige virker stadig normalt.',
      'Tjek overvågning og alarmer efter kaldet til easter egget → ingen alarm om en ukendt fejl.',
    ],
    422: [
      'Skriv -5 i aldersfeltet (eller en ugyldig e-mail: „banana“, „anna@“, „@mail.com“, „anna@@mail.com“, „anna k@mail.com“), og indsend → en fejlbesked lige under feltet, og formularen bliver ikke sendt.',
      'Udfyld flere felter med ugyldige værdier og resten med gyldige, og indsend → alle fejl vises på én gang, og de gyldige værdier bliver stående.',
      'Prøv grænseværdier én ad gangen: et tomt obligatorisk felt, maks. længde + 1 tegn, en fødselsdato i fremtiden, 29. februar i et ikke-skudår → hver bliver afvist med en klar begrundelse.',
    ],
    429: [
      'Find den angivne grænse (dokumentation, svar-header, eller spørg en udvikler), fx 5 loginforsøg i minuttet; lav præcis så mange forsøg og så ét mere → kun det ekstra bliver blokeret.',
      'Når blokeringstiden er gået, prøv igen → det virker igen.',
      'Ram grænsen som bruger A, og prøv så straks som bruger B i en anden browser → bruger B bør ikke være blokeret.',
    ],
    500: [
      "Fjern maxlength, required eller pattern fra feltet i DevTools (Elements-fanen), og indsend formularen med uventede data: emoji, en tekst ét tegn over backendens eller databasens grænse, <script>, ' OR 1=1 → ingen 500: enten et normalt resultat eller en valideringsfejl.",
      'Hvis formularen tjekker data med JavaScript, så send de samme data uden om formularen, direkte til serveren → igen ingen 500.',
      'Hvis en 500 alligevel opstår, så se på siden → en besked til brugeren uden tekniske oplysninger (fx „Noget gik galt, prøv igen“).',
      'Efter en 500, tjek logs eller overvågning → fejlen står der med tidspunkt, URL og detaljer om requesten.',
    ],
    502: [
      'Stop backend-servicen i et testmiljø, og åbn sitet → en venlig fejlside, ikke en rå nginx- eller proxyside.',
      'Læs fejlsiden og dens svar → ingen interne IP-adresser, værtsnavne eller serverversioner.',
      'Start backenden igen, og genindlæs sitet → det virker uden ekstra trin.',
    ],
    503: [
      'Slå planlagt vedligeholdelsestilstand til (eller åbn sitet under en deploy) → en vedligeholdelsesside med forventet tidspunkt for, hvornår sitet er tilbage, ikke et ødelagt layout.',
      'Åbn vedligeholdelsessiden med Network-fanen åben → status 503, ikke 200.',
      'Under en belastningstest, hold øje med svarene, mens belastningen stiger → ved overbelastning får nogle requests 503, men sitet går ikke helt ned og kommer sig, når belastningen falder.',
    ],
    504: [
      'Start den langsomste operation, du kan finde (fx en årsrapport eller en fuld eksport) → efter timeouten vises en klar besked, ikke en spinner, der aldrig stopper.',
      'Start en meget lang operation, og forlad siden → den fortsætter i baggrunden, og du får en notifikation (eller en færdig fil), når den er klar.',
      'Efter timeout-beskeden, tryk på Prøv igen → operationen starter igen uden at du skal indtaste filtre eller data igen.',
    ],
  },
  // Traps: title, rule and the situations to sort, in the order of data/http/traps.js (the answers live there).
  traps: {
    '401-403': {
      title: 'Whoowl eller Nopelican?',
      rule: '401: vis, hvem du er, så kommer du ind. 403: vi ved, hvem du er, og svaret er stadig nej.',
      s: [
        'Tokenet er udløbet.',
        'En logget ind bruger sletter en andens ordre.',
        'Requesten har ingen Authorization-header.',
        'En almindelig bruger åbner /admin.',
      ],
    },
    '301-302': {
      title: 'Relocrab eller Brbat?',
      rule: '301: flyttet for altid. 302: midlertidigt et andet sted, den gamle adresse er stadig rigtig.',
      s: [
        'Sitet er flyttet permanent til et nyt domæne.',
        'Efter login sendes du tilbage til den side, du kom fra.',
        "Alle http-URL'er peger nu permanent på https.",
        'Under et udsalg omdirigerer forsiden til kampagnesiden.',
      ],
    },
    '200-201-204': {
      title: 'Okayak, Buildbeaver eller Nullwing?',
      rule: '200: her er resultatet. 201: noget nyt er oprettet. 204: klaret, intet at vise.',
      s: [
        'GET /orders returnerede listen over ordrer.',
        'POST /orders oprettede en ny ordre.',
        'DELETE /orders/42 lykkedes uden body.',
      ],
    },
    '408-503': {
      title: 'Slowth eller Hibearnate?',
      rule: '408: du, klienten, er for langsom. 503: serveren sover.',
      s: ['Klienten begyndte at uploade en stor fil og gik i stå.', 'Serveren er under planlagt vedligeholdelse.'],
    },
    '500-502': {
      title: 'Panicorn eller Parroxy?',
      rule: '500: serveren selv gik i stykker. 502: proxyen sendte forespørgslen videre og fik skrald tilbage fra serveren.',
      s: ['En ubehandlet exception i backend-koden.', 'Nginx fik intet gyldigt svar fra backenden.'],
    },
    '429-503': {
      title: 'Spamster eller Hibearnate?',
      rule: '429: for mange requests fra dig. 503: serveren er nede for alle.',
      s: ['Dit script sender tusind requests i sekundet.', 'Serveren er overbelastet og svarer ingen.'],
    },
    '400-404': {
      title: 'Garblin eller Nowherret?',
      rule: '400: requesten kan ikke læses. 404: den blev læst, men der er intet.',
      s: ["JSON'en mangler en afsluttende krøllet parentes.", 'GET /users/99999, og den bruger findes ikke.'],
    },
    '404-405': {
      title: 'Nowherret eller Verbadger?',
      rule: '404: ingen bor på denne adresse. 405: adressen findes, men denne metode accepteres ikke her.',
      s: [
        'DELETE /products, selvom produktlisten kun kan læses.',
        'GET /prodcts med en tastefejl i adressen.',
        'PUT til /login, som kun accepterer POST.',
        'GET /orders/777 for en ordre, der er slettet.',
      ],
    },
    '409-422': {
      title: 'Clashgoat eller Nitpecker?',
      rule: '409: dataene er fine, men støder sammen med det, der allerede findes. 422: selve dataene giver ingen mening.',
      s: [
        'Tilmelding med en e-mail, der allerede er i brug.',
        'Tilmelding med e-mailen „banana“.',
        'To personer redigerer den samme post, og den anden ændring bygger på en forældet version.',
        'Aldersfeltet siger −5.',
      ],
    },
    '400-422': {
      title: 'Garblin eller Nitpecker?',
      rule: '400: requesten kan slet ikke læses. 422: den blev læst, men værdierne giver ingen mening. 400 er den generelle klientfejl: når en mere specifik kode passer, bruger serveren den.',
      s: [
        "JSON'en har et uafsluttet anførselstegn, og parseren fejler.",
        "JSON'en er gyldig, men fødselsdatoen ligger i fremtiden.",
        'Requestens body er skåret over midtvejs.',
        'En ordre på −3 stk.',
      ],
    },
    '400-415': {
      title: 'Garblin eller Pickoala?',
      rule: '400: det rigtige format, men en ødelagt request. 415: serveren accepterer slet ikke dette format. 400 er den generelle klientfejl: når en mere specifik kode passer, bruger serveren den.',
      s: [
        'Content-Type: application/xml til et endpoint, der kun accepterer JSON.',
        "Content-Type: application/json, men body'en er ødelagt JSON.",
        'En avatar uploades som .exe i stedet for .png.',
        "JSON'en har et komma efter det sidste felt.",
      ],
    },
    '502-504': {
      title: 'Parroxy eller Waitgator?',
      rule: '502: proxyen sendte forespørgslen videre og fik skrald tilbage fra serveren. 504: den fik aldrig svar fra serveren.',
      s: [
        'Nginx fik et ugyldigt svar fra backenden.',
        'Backenden bruger 2 minutter på at lave en rapport, men proxyen venter kun 60 sekunder.',
        'Backenden genstarter og afbryder forbindelsen midt i svaret.',
        'Databasen hang, så backenden svarede aldrig gatewayen.',
      ],
    },
    '408-504': {
      title: 'Slowth eller Waitgator?',
      rule: '408: en langsom klient; serveren holdt op med at vente på requesten. 504: en langsom server bag gatewayen; gatewayen holdt op med at vente på svaret.',
      s: [
        'En telefon på svag mobildata begynder at sende en formular, og requesten går i stå midtvejs.',
        "CDN'et fik ikke svar fra din server i tide.",
        'Klienten åbnede en forbindelse og sender intet.',
        'Proxyen ventede på betalings-microservicen, som forbliver tavs.',
      ],
    },
  },
  // Sidehoved og sidefod (RSP-156): de samme på alle sider i zooen.
  site: {
    home: 'Forside', // breadcrumbs, first level (RSP-234)
    crumbs: 'Brødkrummer', // breadcrumbs landmark name
    git: 'Git', // breadcrumbs, the git rubric
    nav: 'Sidemenu',
    langHint: {
      label: 'Sidens sprog',
      text: 'Mnemozoo findes også på dansk.',
      open: 'Åbn',
      close: 'Luk',
    },
    map: 'Kort',
    about: 'Om projektet',
    foot: 'Originale figurer og tekster; statusnavne fra IANA-registret.',
    news: 'Nyheder', // footer and "How to use" link to the What's new page (RSP-145)
    contact: 'Fejl? Feedback?', // footer mail link (RSP-139, RSP-147)
    mail: 'e-mail', // screen-reader note after the footer mail link
    page: 'Side', // first line of the feedback mail: "Side: <address>"
    ext: 'ekstern side', // screen-reader note after LinkedIn and GitHub in the footer
  },
  // "What's new" page /<lang>/news/ (RSP-145): page texts; entries in the order of data/news.js, items in the
  // order of its kinds. Plain language, what the visitor gets, no ticket numbers.
  news: {
    title: 'Nyheder · Mnemozoo',
    h1: 'Nyheder',
    lead: 'Hvad der er ændret på Mnemozoo, nyeste først.',
    kinds: { new: 'Nyt', improved: 'Forbedret', fixed: 'Rettet' },
    bug: 'Ser du en bug? Skriv til dyrepasseren', // link under every entry: mail about a mistake in it (RSP-230, Maryna 2026-11-29)
    bugSubject: (t) => `Bug i udgivelsen »${t}«`, // subject of that mail; t = the entry's title
    reported: 'Tak for tippet!', // mark on a news item reported by a visitor (RSP-238)
    entries: {
      'small-fixes': {
        title: 'Små rettelser',
        items: [
          'Situationerne i Fælder kommer i ny rækkefølge hver gang, så et mønster ikke længere afslører svarene.',
          'I Træning står kodegruppens symbol nu i billedets nederste venstre hjørne.',
        ],
      },
      'git-open': {
        title: 'Alle git-kort er åbne',
        line: 'Julekalenderen er slut: 25 git-kommandoer er nu samlet på én side.',
        items: [
          'Kortene kan sorteres efter proces, alfabetisk eller efter gruppe.',
          'Grupperne er forklaret, f.eks. „Loftet: commits, branches og tags“.',
        ],
      },
      'test-algebra': {
        title: 'Testalgebra',
        line: 'En ny rubrik i Laboratoriet. Den første opgave: “Bussen, der aldrig kom”.',
        items: ['Fire testniveauer på én virkelig rejse. Find ud af, hvilket der er hvilket.'],
      },
      pebbles: {
        title: 'Småsten og rettelser',
        items: [
          'Udseendet af gæsternes huskeregler.',
          '“Prøv det”-linket er på alle kort, du kan øve i curl-karrusellen.',
          'Skærmlæseren læser op, når du skifter tilstand i Træning.',
        ],
      },
      guests: {
        title: 'Gæsteudstilling',
        line: 'Huskeregler og heuristikker fra andre forfattere, som jeg holder af, bor nu i zooen.',
        items: [
          'SPIES, SFDIPOT og SPIFFy, hver med forklaring, ophav og link til den oprindelige kilde.',
          'Til hver hører en testet prompt eller en færdig skill til en AI-assistent, afprøvet på selve Mnemozoo.',
        ],
      },
      playground: {
        title: 'Legepladsen',
        line: 'Et nyt legeområde i zooen, vores “sandkasse”. Vi starter med curl.',
        items: [
          'curl-karrusellen: kopiér en request fra browseren, ret den i terminalen og få 11 forskellige svar fra serveren, fra 301 til 429.',
          'På kortene har de punkter under “Hvad skal testes”, som du kan øve, nu et “Prøv det”-link til karrusellen.',
          'DevTools-linket på kortene fører til dokumentationen for netop din browser.',
        ],
      },
      breadcrumbs: {
        title: 'Brødkrummer',
        line: 'Du kan altid se, hvor du er på sitet, og gå et skridt tilbage.',
        items: [
          'Brødkrummer på hver side: Forside › Git › git status.',
          'Kortet git status forklarer de korte mærker M, A, ?? og U, og »osv.« fører til hele listen i dokumentationen.',
        ],
      },
      'git-fixes': {
        title: 'Rettelser på git-kortene',
        line: 'To små ting, der var i vejen, når man læste git-kortene.',
        items: [
          'På brede skærme glider »Dokumentation« ikke længere ind over git-kortet, når du scroller.',
          '»Forveksles ofte med« åbner ikke længere kommandoer, hvis dag i julekalenderen ikke er kommet endnu.',
        ],
      },
      lab: {
        title: 'Laboratoriet',
        line: 'Huskeregler lavet til eget brug.',
        items: [
          '„Test i ring“: BVT, smoke, sanity, regression og retest på én produktcirkel.',
          '„Dokumentation“ på git-kortene har nu samme størrelse og skrifttype overalt, også på Mac.',
          'Laboratoriet og gæsteudstillingen er nu på zookortet på forsiden.',
        ],
      },
      'git-launch': {
        title: 'Git åbner dørene',
        line: 'Julekalenderen er begyndt: fra 1. til 25. december åbner en ny git-kommando hver dag, forklaret med en scene fra hjemmet.',
        items: [
          'Julekalender-væggen: en låge åbner på sin dag, glemte dage kan også åbnes, og væggen husker dem, du har åbnet.',
          'Hver kommando har en associativ illustration: en scene fra hjemmet, ofte med et lille dyr som hint.',
          'En side for hver kommando: hvad den gør, nyttige parametre som hele kommandoer og en forklaring fra hjemmet til hver.',
          'Farlige kommandoer har et „!“ og en „Pas på“-boks: sådan mister du ikke det, du har lavet.',
          '„Dokumentation“ på hvert kort: kommandoen til git help og et link til manualen på git-scm.com.',
          'Under kortet er der cirkler for nabodagene, så du ikke behøver at gå tilbage til væggen.',
        ],
      },
      'site-look': {
        title: 'Sitet har fået nyt udseende',
        line: 'Sitet er lettere at læse, og du kan melde en bug fra enhver nyhed.',
        items: [
          'Større skrift, jævne afstande og varme farver på hele sitet.',
          'Under hver nyhed er der et link til at melde en bug. Tips fra modersmålstalere er meget velkomne.',
        ],
      },
      'advent-preview': {
        title: 'Git flytter ind',
        line: 'Git i Mnemozoo: fra 1. december en ny kommando hver dag, forklaret med en scene fra hjemmet.',
        items: [
          'Julekalender-væg: 25 låger, den første åbner 1. december.',
          'Grupper af git-kommandoer har ikoner, ikke kun farve.',
          'Adresser uden sprog åbner straks den engelske side med et tilbud om at skifte til dit sprog.',
        ],
      },
      'footer-news': {
        title: 'Sidefod og nyheder',
        line: 'Nu er det let at skrive til os og se, hvad der er ændret på siden.',
        items: [
          'Nu kan du give feedback eller melde en fejl via linket i sidefoden.',
          'Alle ændringer på siden er nu samlet ét sted — her.',
          'Links til LinkedIn og GitHub er nu nederst på alle sider.',
        ],
      },
      visitors: {
        title: 'Besøgende',
        line: 'Siden husker dit sprog og åbner hurtigere på telefonen.',
        items: [
          'Siden åbner på det sprog, du valgte sidst.',
          'Siderne vises hurtigere på telefonen.',
          'Vi tæller besøg uden cookies og følger dig ikke.',
        ],
      },
    },
  },
  // Laboratoriet /<lang>/lab/ (RSP-209) og "Test i ring" /<lang>/lab/geometry/circles/ (RSP-211). Udkast.
  lab: {
    title: 'Laboratoriet · Mnemozoo',
    description: 'Mine egne huskeregler og skemaer for testere: testtyper på én produktcirkel og mere.',
    sign: 'Egne metoder',
    h1: 'Laboratoriet',
    name: 'Laboratoriet',
    toGuests: 'Huskeregler fra andre forfattere findes i gæsteudstillingen.',
    toGuestsGo: 'Til gæsteudstillingen →',
    geometry: {
      title: 'Testgeometri · Laboratoriet · Mnemozoo',
      name: 'Testgeometri',
      short: 'Geometri', // the rubric's heading on the Lab page (review 10); its own page keeps the full name
      description: 'Testtyper som figurer: hvilken del af produktet vi tjekker, og hvor dybt.',
    },
    circles: {
      title: 'Test i ring · Laboratoriet · Mnemozoo',
      description: 'BVT, smoke, sanity, regression, retest og en helt almindelig tirsdag på én produktcirkel.',
      name: 'Test i ring',
      crumb: 'I ring',
      card: 'BVT, smoke, sanity, regression, retest og en helt almindelig tirsdag på én produktcirkel.',
      go: 'Se cirklen →',
      lead: 'Lad os prøve at vise forskellen mellem testtyper på cirkler. Diagrammet er forenklet: det viser seks typer, ikke dem alle. Men tjek selv, om det passer med din erfaring.',
      howTitle: 'Sådan læser du cirklen',
      legend: {
        core: 'kritisk funktionalitet',
        build: 'build (deploy)',
        new: 'ny funktionalitet',
        bug: 'rettet fejl',
        shallow: 'overfladisk',
        deep: 'i dybden',
        either: 'testens dybde afhænger af, hvor vigtig funktionaliteten er',
      },
      panelsLabel: 'Seks testtyper',
      panels: {
        bvt: {
          name: 'BVT',
          caption: 'buildet lever',
          line: 'Kun midten er skraveret: vi tjekker, at buildet er deployet og starter. Funktionaliteten rører vi ikke endnu.',
          alt: 'Kun den lilla midte er skraveret.',
        },
        smoke: {
          name: 'Smoke',
          caption: 'det kritiske, overfladisk',
          line: 'Den kritiske funktionalitet er skraveret: vi går alle hovedscenarier igennem, men ikke i dybden. Kan dette build overhovedet testes?',
          alt: 'Den indre cirkel er skraveret, midten ikke.',
        },
        sanity: {
          name: 'Sanity',
          caption: 'et snit ind til det kritiske',
          line: 'En tynd fuld kile: én vej gennem den nye funktionalitet helt ind til den kritiske funktionalitet. Er ændringen værd at teste videre?',
          alt: 'En tynd fuld kile fra den nye sektor gennem den kritiske funktionalitet til midten.',
        },
        regression: {
          name: 'Regression',
          caption: 'det gamle er helt',
          line: 'Alt det gamle er stribet: vi tjekker, at ændringen ikke har ødelagt noget. Overfladisk eller i dybden, alt efter risikoen.',
          alt: 'Hele cirklen er stribet undtagen den nye sektor og midten.',
        },
        retest: {
          name: 'Retest',
          aka: '(confirmation testing)',
          caption: 'kun denne fejl',
          line: 'Kun ringen om fejlen er fyldt: vi tjekker, at netop denne fejl er rettet, og intet omkring den.',
          alt: 'Kun en fuld ring om fejlen.',
        },
        tuesday: {
          name: 'En helt almindelig tirsdag',
          caption: 'det hele på én gang',
          line: 'Buildet er skraveret, det nye fuldt helt ind til den kritiske funktionalitet, det gamle stribet, plus retest-ringen: sådan ser test af en release med ny funktionalitet og en rettet fejl ud.',
          alt: 'En skraveret midte, den nye sektor fuld helt ind til midten, resten stribet, en fuld ring om fejlen.',
        },
      },
      istqbTitle: 'Hvad ISTQB kalder det',
      istqb:
        'I ISTQB-ordlisten er sanity test et synonym for smoke test. I praksis skelner man ofte: smoke er bredt og overfladisk, sanity smalt og i dybden. Denne side viser den praktiske betydning. ISTQB kalder en retest confirmation testing.',
    },
    algebra: {
      title: 'Testalgebra · Laboratoriet · Mnemozoo',
      name: 'Testalgebra',
      short: 'Algebra',
      description: 'Test som tekstopgaver: fra punkt A til punkt B, med ubekendte, der skal løses.',
    },
    bus: {
      title: 'Bussen, der aldrig kom: testniveauer · Laboratoriet · Mnemozoo',
      description:
        'Testniveauer på én rigtig rejse: hvad enhedstest, integrationstest, systemtest og accepttest tjekker, og hvilket niveau man bruger til hvad.',
      name: 'Bussen, der aldrig kom',
      crumb: 'Bussen, der aldrig kom',
      card: 'Enhedstest, integrationstest, systemtest og accepttest på én rigtig rejse: løs niveauerne A–D.',
      go: 'Løs niveauerne →',
      lead: 'Lørdag, Høje Taastrup. Appen lover: toget ankommer kl. 12:25, 5 minutters gang, bussen afgår kl. 12:28, 27 minutter i alt. Lyder godt, så længe man ikke regner efter.\nPå skærmen er der fire ukendte testniveauer: A, B, C og D.\nFind ud af, hvilket der er hvilket.',
      art: {
        screenAlt:
          'Appens ruteskærm: tog RE til Høje Taastrup kl. 12:25, 5 minutters gang, bus 115 kl. 12:28 efter køreplan, også kl. 13:28; 27 minutter, ankomst 12:35. A omkranser hele skærmen, C de enkelte tider, D forbinder togets ankomst med bussens afgang.',
        stopAlt: 'B omkranser stoppestedet: en person venter under 115-skiltet, og den rigtige bus kommer kl. 12:44.',
        train: 'tog RE, 2 stop',
        min: 'min',
        walk: 'gå, 300 m',
        scheduled: 'Efter køreplan',
        also: 'Også kl. 13:28',
        arrival: 'ankomst 12:35',
      },
      quizLabel: 'De ukendte niveauer A–D',
      question: (letter) => `Niveau ${letter} = ?`,
      options: (letter) => `Niveau ${letter}`,
      answers: 'Svar',
      right: (name) => `Ja: ${name}.`,
      wrong: (name) => `Nej, ikke ${name}. Prøv igen.`,
      showAll: 'Vis alle svar',
      hideAll: 'Skjul svarene',
      more: 'Gennemgangen: testniveauer, hvad hvert niveau ser, og hvordan man vælger',
      levels: {
        unit: 'Enhedstest',
        integration: 'Integrationstest',
        system: 'Systemtest',
        acceptance: 'Accepttest',
      },
      why: {
        A: 'Hele ruten fra forespørgsel til svar: 27 minutter, ankomst 12:35, mærket »Efter køreplan«. Produktet som helhed tjekkes mod kravene.',
        B: 'En person ved stoppestedet, og bussen kommer kl. 12:44. Nåede personen frem til tiden? Nej: bussen kom 16 minutter for sent.',
        C: 'Hvert tal for sig: 12:25, 5 min, 12:28. Og hvert tal er rigtigt.',
        D: 'Sømmen mellem toget og bussen: 12:25 + 5 min = 12:30, men bussen kører kl. 12:28. Et skift på minus to minutter.',
      },
      misses: 'Ser ikke:',
      sections: {
        unit: {
          h: 'Enhedstest (unit testing): hvert tal for sig',
          p: 'Vi tjekker én funktion isoleret.',
          items: [
            ['walkTime(300 m)', '5 min ✓'],
            ['getDeparture(115, Høje Taastrup St.)', '12:28 ✓'],
            ['getArrival(RE, Høje Taastrup)', '12:25 ✓'],
          ],
          after: [],
          misses: ['hvad der sker, når funktionerne mødes.'],
        },
        integration: {
          h: 'Integrationstest (integration testing): tallene sammen',
          p: 'Vi tjekker, hvordan delene giver deres resultat videre til hinanden.',
          items: ['ankomst 12:25 + 5 min gang = 12:30', 'bus kl. 12:28'],
          after: [
            'Et skift på minus to minutter. En test, der ville fange det: »ingen rute tilbydes, hvis ankomst + skift + buffer > afgang«.',
          ],
          misses: ['om hele ruten vises rigtigt: rejsetid, ankomst, mærker.'],
        },
        system: {
          h: 'Systemtest (system testing): hele ruten',
          p: 'Vi tjekker hele appen, fra forespørgsel til svar, mod kravene.',
          items: [
            'ruten vises i sin helhed: 27 min, ankomst 12:35',
            'ved bussen står »Efter køreplan«: der er ingen live-data, og appen siger det',
          ],
          after: ['Test: »uden live-data markeres tiderne som efter køreplan«.'],
          misses: ['om kravene tager højde for, at bussen kan komme for sent.'],
        },
        acceptance: {
          h: 'Accepttest (acceptance testing): en person ved stoppestedet',
          p: 'Vi tjekker, om produktet løser personens problem, ikke kun om det opfylder specifikationen.',
          items: [],
          after: [
            'Acceptkriteriet »en passager, der følger ruten, kommer frem til tiden« er ikke opfyldt: bussen kom 16 minutter for sent. Forsinkelsen afhænger ikke af appen, så den ses kun i overvågning, der sammenligner planlagte afgange med de faktiske.',
          ],
          misses: [],
        },
      },
      decideTitle: 'Testniveauer: hvor man skal kigge, og hvilket niveau til hvad',
      decideRows: {
        question: 'Hvad jeg vil tjekke',
        object: 'Under test',
        real: 'Virkelighed / Kulisse (stubs, mocks)',
        basis: 'Tjekkes mod',
        who: 'Hvem',
        when: 'Hvornår: SDLC-fase',
        trip: 'På vores tur',
      },
      decide: {
        unit: {
          question:
            'Virker *én* regel eller beregning rigtigt for sig selv? (For eksempel: hvor mange minutter det tager at gå 300 m.)',
          object: 'én funktion eller klasse, resten erstattet af stubs',
          real: 'Ægte: én funktion. Kulisse: alt andet, også køreplanen.',
          basis: 'koden og udviklerens hensigt: hvad funktionen returnerer for et givet input',
          who: 'udviklere, mens de skriver koden',
          when: 'Udvikling. Udvikleren skriver testen sammen med koden og kører den lokalt og i CI ved hvert push. Resultat på sekunder.',
          trip: '12:25, 5 min og 12:28 hver for sig: hvert tal er rigtigt, testene er grønne',
        },
        integration: {
          question: 'Giver *delene hinanden* de rigtige data: format, enheder, tid?',
          object: 'en søm: hvordan én del giver sit resultat videre til en anden, også til en ekstern leverandør',
          real: 'Ægte: tog og bus sammen. Kulisse: køreplanens leverandør (et optaget svar).',
          basis: 'aftalen (kontrakten) mellem delene: format, enheder, tid, regler',
          who: 'udviklere sammen med QA',
          when: 'Udvikling og build, derefter test. Sømme mellem moduler tjekkes i CI på pull requesten, før merge. På testmiljøet (internal test) kører integrationstest side om side med systemtest: her tjekkes de sømme, man kun kan se i det samlede produkt, mellem egne services og med andres systemer, som køreplansfeedet.',
          trip: '12:25 + 5 min = 12:30, og bussen kører kl. 12:28: et skift på minus to minutter',
        },
        system: {
          question: 'Gør hele appen, fra forespørgsel til svar, det, der står i *kravene*?',
          object: 'hele appen fra forespørgsel til svar, sådan som brugeren ser den',
          real: 'Ægte: hele appen. Kulisse: kun live-data.',
          basis: 'produktets krav og specifikation',
          who: 'QA (testere)',
          when: 'Testfase. En ny feature deployes til et testmiljø (internal test, staging) sammen med hele produktet. Testeren tjekker selve featuren mod kravene, og at den ikke har ødelagt noget omkring sig. Før release køres hele produktet igennem igen (regression).',
          trip: 'ruten vises i sin helhed: 27 min, ankomst 12:35 og mærket »Efter køreplan«',
        },
        acceptance: {
          question: 'Kommer personen faktisk til at *nå sit mål i den virkelige verden*?',
          object: 'om produktet løser en persons problem i den virkelige verden',
          real: 'Ægte: alt, også bussen på vejen. Ingen kulisse.',
          basis: 'acceptkriteriet: »den, der følger ruten, kommer frem til tiden«',
          who: 'produkt og brugere; efter release overvågning',
          when: 'Accepttest før release (UAT, en beta med rigtige mennesker), derefter vedligeholdelse: overvågning og feedback fra produktion.',
          trip: 'en person ved stoppestedet, og bussen kommer kl. 12:44',
        },
      },
      moral:
        'Grønne enhedstest betyder endnu ikke »produktet virker«, og »det virker« betyder endnu ikke »det virker, som det skal«.',
      debugTitle: 'Skal vi debugge?',
      debugIntro: 'Samme tur, fire nye bugs. På hvilket niveau bliver hver af dem fundet?',
      debugLabel: 'Fire nye bugs',
      debugNext: '4 af 4. Skal vi debugge? ↓',
      debug: {
        walk: [
          'Til fods',
          '`walkTime(300 m)` returnerer 50 minutter.',
          'En fejl inde i én funktion: den dividerer med 6 i stedet for 60.',
        ],
        tz: [
          'Tidszoner',
          'Togets ankomst kommer i UTC, bussens afgang i lokal tid. Appen regner 11:25 + 5 = 11:30 og foreslår bussen kl. 12:28 som et nemt skift.',
          'Hver del har ret, og i sømmen blandes tidsenhederne.',
        ],
        label: [
          'Mærkatet',
          'Alle tider er rigtige, men mærkatet „Efter køreplan“ mangler, selvom der heller ikke er live-data.',
          'En afvigelse fra et krav, som kun ses i hele produktet.',
        ],
        live: [
          'Live',
          'Appen viser bussen live kl. 12:31, og den kommer kl. 12:44.',
          'Koden har ret ud fra de data, den fik, og personen kommer alligevel ikke frem til tiden. Kontrakten er også værd at tjekke: hvor friske live-data er.',
        ],
      },
      seriousTitle: 'Og nu lidt mere seriøst',
      serious: [
        [
          'En regel, ingen skrev ned',
          'Den mindste skiftetid er en forretningsregel. I vores app står den ingen steder. Derfor er alle unit-tests grønne, og det samme er de tests, en AI ville generere til koden: de tjekker koden mod sig selv, ikke mod reglen. En regel, der kun findes i nogens hoved, fanger intet niveau. Skriv den ned først: *ankomst + skift + buffer ≤ afgang*. Hvor mange minutters buffer er en produktbeslutning, ikke en testbeslutning.',
        ],
        [
          'En invariant i stedet for et eksempel',
          'En eksempeltest tjekker ét skift: 12:25 + 5 > 12:28. En invariant tjekker dem alle. En property-based test genererer tusindvis af ruter, og for hver foreslået rute skal *ankomst + skift + buffer ≤ afgang* holde. Hvis ikke, viser generatoren den mindste rute, der bryder reglen.',
        ],
        [
          'Én bug, to niveauer: behold det billigste',
          'Minus to minutter ses også i en systemtest af hele ruten. Men der er testen langsommere, afhænger af data og siger ikke, hvor fejlen er, når den fejler. Én integrationsregel fanger det samme på millisekunder. Behold kun det højere niveau, hvis det vogter en kendt søm, for eksempel køreplanens rigtige format. Og omvendt: hvis en bug blev fundet højt oppe, så tjek, hvilken test der mangler længere nede.',
        ],
        [
          'Kulisser bliver gamle: kontrakten med leverandøren',
          'I integrationstests er køreplanen et optaget svar. Leverandøren ændrer formatet, optagelsen forbliver gammel, og testene er stadig grønne. En kontrakttest tjekker selve aftalen: format, friskhed, hvor længe data gælder. Køreplanen og live-data er to forskellige kontrakter. Mærkatet „Efter køreplan“ viser, hvor tiden kommer fra: køreplanen, ikke live-data.',
        ],
        [
          '12:44: der er intet niveau før release',
          'At bussen er forsinket, afhænger ikke af koden, så ingen test før release kan fange det. Accepten fortsætter i produktion: overvågningen tæller, hvor stor en andel af afgangene fra stoppestedet der afveg mere end 5 minutter fra køreplanen. Hvis andelen vokser, er leverandørens køreplan kommet ud af trit med virkeligheden, og leverandøren skal have besked.',
        ],
        [
          'Værktøjet bestemmer ikke niveauet',
          'Niveauet afhænger af to spørgsmål: hvad er ægte i testen, og hvad sammenligner du resultatet med? Minus to minutter er en integrationsbug, uanset om Vitest eller Playwright fangede den. En browsertest med en udskiftet køreplan er ikke en accepttest. E2E er en form for systemtest, ikke et særskilt niveau. Accept betyder ikke „ingen bugs“. Det betyder, at personen når sit mål, så et produkt med kendte små bugs kan stadig accepteres.',
        ],
      ],
      bonusTitle: 'En bonus til filologer',
      bonus: {
        unit: ['Stavekontrol', 'hvert ord for sig er stavet rigtigt.'],
        integration: ['Korrektur', 'ordene sammen: bøjning, tegnsætning, overgangene mellem sætninger.'],
        system: ['Redaktion', 'hele teksten mod forfatterens hensigt.'],
        acceptance: [
          'Læsning',
          'forstår læseren teksten og bruger den til dens erklærede formål: afslapning, læring og så videre.',
        ],
      },
      istqbTitle: 'Hvad ISTQB kalder det',
      istqbLink: 'ISTQB Foundation Level-pensum v4.0, afsnit 2.2.1 Test levels (PDF, engelsk)',
      istqb:
        'ISTQB (Foundation Level v4) nævner fem testniveauer: komponenttest, komponentintegrationstest, systemtest, systemintegrationstest og accepttest. Her deler de to integrationer ét bogstav: sømmen med køreplansleverandøren er netop systemintegration. »Enhedstest« (unit) er det udbredte navn for komponenttest.',
    },
  },
  // The Playground /<lang>/sandbox/ (RSP-26). The Chrome DevTools labels stay in English, as Chrome shows them.
  sandbox: {
    title: 'Legepladsen · Mnemozoo',
    description: 'Øvelse for testere: et trygt sted at lave fejl og lære.',
    sign: 'Sjove eksperimenter',
    h1: 'Legepladsen',
    name: 'Legepladsen',
    curl: {
      title: 'curl-karrusellen · Legepladsen · Mnemozoo',
      description:
        'Kopiér en request fra Chrome DevTools som cURL, ret den i terminalen og se, hvad serveren svarer: fra 301 til 429.',
      name: 'curl-karrusellen',
      crumb: 'curl-karrusellen',
      card: 'Kopiér en request fra browseren, ret den i terminalen og se, hvad serveren svarer: fra 301 til 429.',
      go: 'Tag en tur i karrusellen →',
      art: 'En rund karrusel. Rytterne er curl-flag: i, L, v og et par krøllede parenteser, som hver vifter med et lille flag.',
      lead: 'Formularen på siden tjekker data allerede i browseren, men serveren skal også selv tjekke dem. Her snyder vi formularen: kopiér en request fra DevTools, ret den i terminalen og se, hvad serveren svarer.',
      note: 'En øvetur. Kopieringen er ægte: kommandoen havner i din udklipsholder og virker også i en rigtig terminal. Browseren, DevTools, terminalen og serveren her er på skrømt: ingen request forlader siden.',
      presetsLabel: 'Det tjekker vi',
      prevPreset: 'Forrige eksempel',
      nextPreset: 'Næste eksempel',
      count: (n, total) => `${n} / ${total}`,
      steps: ['Send formularen', 'Copy as cURL', 'Ret og kør'],
      browser: 'Browservindue med DevTools',
      folded: 'Browser og DevTools foldet sammen. Requesten ligger i udklipsholderen.',
      unfolded: 'Browser og DevTools',
      show: 'Vis browseren',
      hide: 'Fold browseren sammen',
      empty: 'Ingen requests endnu. Brug siden ovenfor, så dukker requesten op her.',
      row: (name, status) => `Request ${name}, status ${status}. Højreklik, Shift+F10 eller knappen ⋮ åbner dens menu.`,
      more: 'Requestens menu',
      next: 'Næste: højreklik på requesten → Copy → Copy as cURL (bash)',
      closePane: 'Luk requestens panel',
      step2Title: 'Trin 2: find requesten i Network',
      step2:
        'Klik på requesten for at se Headers og Payload. Højreklik så på den (eller ⋮, eller Shift+F10) → Copy → Copy as cURL (bash).',
      step3Title: 'Trin 3: indsæt kommandoen i terminalen',
      pasteOk:
        'Kommandoen ligger i udklipsholderen. Klik i terminalen og indsæt den: Cmd+V på en Mac, Ctrl+V på Windows og Linux. Eller tryk på Indsæt.',
      pasteFail:
        'Browseren gav ikke siden adgang til udklipsholderen. Tryk på Indsæt, så dukker kommandoen op i terminalen.',
      changeTitle: 'Trin 3: ret kommandoen og kør den',
      noClip: 'Intet kopieret endnu: kopiér først requesten i Network (Copy → Copy as cURL (bash)).',
      urlOnly: 'Det kopierede kun adressen. Terminalen skal bruge hele requesten: Copy → Copy as cURL (bash).',
      urlFail:
        'Browseren gav ikke siden adgang til udklipsholderen, så intet blev kopieret. Terminalen skal alligevel bruge hele requesten: Copy → Copy as cURL (bash).',
      cmd: 'Copy as cURL (cmd) er til Windows’ Kommandoprompt. Denne terminal virker som den på en Mac: vælg Copy as cURL (bash).',
      newPage:
        'Det er allerede den nye adresse, den svarer 200 med det samme. Til denne opgave skal du kopiere den første request, det gamle link med status 301.',
      terminal: 'Terminal',
      command: 'curl-kommando',
      placeholder: 'Indsæt den kopierede kommando her: Cmd+V eller Ctrl+V',
      run: 'Kør (Enter)',
      newline: 'Shift+Enter: ny linje, ↑: den sidste kommando',
      paste: 'Indsæt',
      wait: '60 sekunder er gået',
      waited: 'Skrømte-uret gik 60 sekunder frem.',
      noStatus: '# Ingen status vist. Tilføj -i lige efter curl.',
      errors: {
        empty: 'Skriv eller indsæt en kommando først.',
        quote: 'Kommandoen har et anførselstegn, der aldrig lukkes. Tjek slutningen af --data-raw.',
        command: (w) => `zsh: command not found: ${w}`,
        url: 'curl: no URL specified',
        emulator: 'Det her er en emulator, og den kan ikke det. Fortsæt i din egen terminal 🙂',
      },
      creature: (name) => `Væsenets kort: ${name} →`,
      done: (code) => `Klaret: serveren svarede ${code}, ikke 500. Sådan skal det være.`,
      still: (code) => `Serveren svarede ${code}: requesten er stadig korrekt. Ret den, som opgaven siger.`,
      other: (code) => `Serveren svarede ${code}. Ikke 500, godt, men opgaven handlede om noget andet. Prøv igen.`,
      blind: 'Svaret kom, men uden -i kan du ikke se status. Tilføj -i lige efter curl.',
      real: {
        title: 'Nu på et rigtigt site',
        lead: 'Hvor du kopierer, afhænger af browseren; hvor du indsætter, afhænger af terminalen.',
        tabs: 'Browser',
        steps: 'Trin',
        docs: 'Dokumentation',
        browsers: {
          chrome: {
            name: 'Chrome og Edge',
            steps: [
              'Åbn DevTools: F12 eller Ctrl+Shift+I (på en Mac Cmd+Option+I), og derefter fanen Network.',
              'Gør handlingen på siden. Requesten dukker op på listen; filteret Fetch/XHR viser kun API-kald.',
              'Højreklik på requesten → Copy → Copy as cURL. På Windows er der to: Copy as cURL (bash) og Copy as cURL (cmd).',
            ],
          },
          firefox: {
            name: 'Firefox',
            steps: [
              'Åbn Network Monitor: Ctrl+Shift+E (på en Mac Cmd+Option+E), eller F12 og derefter Network.',
              'Gør handlingen på siden. Requesten dukker op på listen; filteret XHR viser kun API-kald.',
              'Højreklik på requesten → Copy Value → Copy as cURL. På Windows er der to: Copy as cURL (POSIX) og Copy as cURL (Windows).',
            ],
          },
          safari: {
            name: 'Safari',
            steps: [
              'Én gang: Safari → Settings → Advanced → sæt flueben ved “Show features for web developers”.',
              'Åbn Web Inspector: Cmd+Option+I, derefter fanen Network, og gør handlingen på siden.',
              'Højreklik på requesten → Copy as cURL. Safari har ingen Copy-undermenu.',
            ],
          },
        },
        pasteTitle: 'Hvor du indsætter',
        terminals: [
          'macOS og Linux: Terminal. På en Mac giver browseren én variant; på Linux tager du bash (Chrome, Edge) eller POSIX (Firefox).',
          'Windows, Kommandoprompt: tag cmd (Chrome, Edge) eller Windows (Firefox).',
          'Windows, Git Bash eller WSL: tag bash (Chrome, Edge) eller POSIX (Firefox).',
          'Windows PowerShell: den kopierede kommando kan ikke indsættes, som den er, og ordet curl kan være en anden kommando der (Invoke-WebRequest). Brug Kommandoprompt eller Git Bash.',
        ],
      },
      flags: {
        title: 'Karrusellens flag',
        lead: 'curls valgmuligheder kaldes flag. Karrusellen kender disse: prøv dem med et hvilket som helst eksempel.',
        items: [
          'viser status og svarets headers',
          'følger en omdirigering (301, 302) til den nye adresse',
          'sender en anden metode',
          'tilføjer eller ændrer en header',
          'sender en body (metoden bliver POST)',
          'kun headers: metoden HEAD, ingen body',
          'hele udvekslingen: hvad der gik ud (>) og hvad der kom tilbage (<)',
          'kun statuskoden: praktisk i scripts og hurtige tjek',
        ],
      },
      pages: {
        add: {
          h: 'Nyt væsen',
          name: 'Navn',
          code: 'HTTP-kode',
          send: 'Tilføj væsenet',
          sent: 'Væsenet er tilføjet. Kig nu ned på Network.',
          check: 'Formularen: koden skal være fra 100 til 599. (Det er et JavaScript-tjek i browseren.)',
        },
        list: {
          h: 'Væsener i indhegningerne',
          send: 'Opdatér listen',
          sent: 'Listen er opdateret. Kig ned på Network.',
        },
        one: { h: 'Væsenets kort', send: 'Åbn Teapot', sent: 'Kortet er åbnet. Kig ned på Network.' },
        me: {
          h: 'Min profil',
          send: 'Åbn min profil',
          sent: 'Profilen er åbnet (du er logget ind som Anna). Kig ned på Network.',
        },
        admin: {
          h: 'Admin-side',
          token: 'Anna, en almindelig bruger, har tokenet anna-7f3c.',
          send: 'Slet Owl',
          sent: 'Owl er slettet (du er admin). Kig ned på Network.',
        },
        register: {
          h: 'Opret konto',
          email: 'E-mail',
          password: 'Adgangskode',
          send: 'Opret en konto',
          sent: 'Kontoen er oprettet. Kig ned på Network.',
          taken: 'anna@zoo.example har allerede en konto.',
        },
        login: {
          h: 'Log ind',
          user: 'Brugernavn',
          password: 'Adgangskode',
          send: 'Log ind',
          sent: 'Logget ind. Kig ned på Network.',
        },
        old: {
          h: 'Et gammelt link',
          link: 'Teapot (et gammelt bogmærke)',
          sent: 'Den gamle adresse førte dig til den nye side. Kig ned på Network: filteret Doc.',
        },
      },
      presets: {
        301: {
          chip: '301 gammelt link',
          title: 'Gammel adresse: 301, og -L følger med',
          now: 'Kopiér i Network requesten med status 301, ikke den nye side. Tilføj -i lige efter curl og kør: du ser 301 og Location. Tilføj så også -L og kør igen: curl følger med til den nye side.',
        },
        304: {
          chip: '304 uændret',
          title: 'Intet ændret: 304 i stedet for hele listen',
          now: 'Åbn fanen Headers og find etag under Response Headers. Lige efter curl tilføjer du hele stykket -i -H \'if-none-match: "v7"\', og glem ikke mellemrummet før adressen. Efter kørslen: 304 og en tom body.',
        },
        400: {
          chip: '400 ødelagt JSON',
          title: 'Ødelagt JSON: 400, ikke 500',
          now: 'Slet den afsluttende } i --data-raw (eller fjern "name"), tilføj -i lige efter curl og tryk Enter.',
        },
        401: {
          chip: '401 ikke logget ind',
          title: 'Uden login: 401 og ingen data',
          now: 'Slet linjen med authorization (-H og dens anførselstegn), tilføj -i efter curl og tryk Enter.',
        },
        403: {
          chip: '403 ikke tilladt',
          title: 'En admin-handling som almindelig bruger: 403',
          now: 'Kommandoen bærer admin-tokenet. Skift admin-91d2 ud med Annas token anna-7f3c, tilføj -i efter curl og tryk Enter.',
        },
        404: {
          chip: '404 intet sådant id',
          title: 'Et id, der ikke findes: 404, ikke 500',
          now: 'Ret 42 til 999999 i adressen, tilføj -i efter curl og tryk Enter.',
        },
        405: {
          chip: '405 forkert metode',
          title: 'En liste, der kun kan læses: 405 for DELETE',
          now: 'Tilføj -i -X DELETE lige efter curl og tryk Enter.',
        },
        409: {
          chip: '409 findes allerede',
          title: 'En e-mail, der allerede har en konto: 409',
          now: 'Ret e-mailen i --data-raw til anna@zoo.example, tilføj -i efter curl og tryk Enter.',
        },
        415: {
          chip: '415 forkert type',
          title: 'Forkert indholdstype: 415, ikke 500',
          now: 'Ret application/json til text/plain (eller slet den -H-linje), tilføj -i efter curl og tryk Enter.',
        },
        422: {
          chip: '422 uden om formularen',
          title: 'Gå uden om formularens tjek: 422, aldrig 500',
          now: 'Formularen lukker ikke 999 igennem, det gør curl. Ret 418 til 999 i --data-raw, tilføj -i efter curl og tryk Enter.',
        },
        429: {
          chip: '429 for mange',
          title: 'For mange forsøg: 429 og Retry-After',
          now: 'Tilføj -i efter curl og kør kommandoen 6 gange (↑ henter den tilbage). Den sjette får 429. Tryk “60 sekunder er gået”, så virker det igen; "user":"bob" har sin egen grænse.',
        },
      },
    },
  },
  // Forside /<lang>/ (RSP-156).
  guests: {
    title: 'Gæsteudstilling · Mnemozoo',
    description:
      'Huskeregler og heuristikker for testere fra andre forfattere: SPIES, SFDIPOT og SPIFFy, forklaret og med links til kilderne.',
    sign: 'En samling af yndlingsfund',
    h1: 'Gæsteudstilling',
    name: 'Gæsteudstilling',
    lead: 'Adélie- og æselpingviner bringer glatte sten til den, de bygger rede med. Derfra kommer ordet [pebbling](#pebbling): i neurodivergente fællesskaber betyder det en lille gave uden mange ord, fx et meme, en artikel eller en pæn sten, der siger „det her fik mig til at tænke på dig“. Se, det er mine småsten: de bedste huskeregler og heuristikker. På hvert kort står, hvad bogstaverne betyder, hvornår den bruges, og nogle gange en testet prompt.',
    kinds: { i18n: 'Internationalisering', exploratory: 'Udforskende test', automation: 'Automatisering' },
    back: 'Til gæsteudstillingen',
    tileBy: 'af',
    tileByFull: 'af',
    say: 'Udtales som',
    by: { mnemonic: 'Huskereglens ophav', heuristic: 'Heuristikkens ophav' },
    prompt: 'Prompt til en AI-assistent',
    promptNote: {
      mnemonic:
        'Et forsøg på at automatisere tjekket med denne huskeregel, afprøvet på selve Mnemozoo. Udfyld vinkelparenteserne, før du sender den.',
      heuristic:
        'Et forsøg på at automatisere tjekket med denne heuristik, afprøvet på selve Mnemozoo. Udfyld vinkelparenteserne, før du sender den.',
    },
    skill: 'Færdig skill til en AI-assistent',
    skillNote: {
      mnemonic: (a) =>
        `${a}s skill, der blandt andet bruger denne huskeregel. Vi har afprøvet den på selve Mnemozoo og kunne lide resultatet.`,
      heuristic: (a) =>
        `${a}s skill, der blandt andet bruger denne heuristik. Vi har afprøvet den på selve Mnemozoo og kunne lide resultatet.`,
    },
    skillCharter: 'Vores charter til kørslen. Udfyld vinkelparenteserne, før du sender den.',
    when: 'Hvornår den bruges',
    author: 'Kilde',
    noAuthor: 'Vi har ikke fundet forfatteren endnu.',
    noAuthorAsk: 'Ved du, hvem det er? Skriv til os.',
    newTab: '(åbner i en ny fane)',
    toLab: 'DIY-huskeregler bor i Laboratoriet.',
    toLabGo: 'Til Laboratoriet →',
    cards: {
      spies: {
        alt: 'Ordet SPIES med store bogstaver under en lampe; bag det smalle I gemmer en spion med hat sig, og i hullet i P lyser et andet par øjne.',
        when: 'Før et produkt udkommer på et nyt sprog eller på et nyt marked.',
        letters: [
          [
            'Specialtegn',
            'Udvidet latin (ä, ł, ė), kyrillisk, CJK, emoji, anførselstegn: overlever de i felter, søgning, sortering og links?',
          ],
          [
            'Sider og indhold',
            'Er alt oversat, kan længere tekst være der, og sidder der tekst fast i koden eller på billeder?',
          ],
          ['Integrationer', 'Bevarer mails, PDF’er, betalinger og andre tjenester sproget og bogstaverne?'],
          ['Fejl og advarsler', 'Beskederne er også oversat, giver mening og bruger de rigtige flertalsformer.'],
          [
            'Særlige formater',
            'Datoer, klokkeslæt, tal, valuta, adresser, telefonnumre og enheder følger de lokale regler.',
          ],
        ],
      },
      sfdipot: {
        alt: 'Bogstaverne SFDIPOT som kabelsporvogne, der kører op ad en bakke ud af den brede port i et stort murstensdepot; en konduktørkasket kigger ud af O, T ringer med sin klokke, og langt væk står en bro i tågen.',
        when: 'I starten af en udforskende session, eller når du planlægger test af et produkt, du ikke kender endnu: den viser, hvad du har overset.',
        letters: [
          ['Struktur', 'Hvad produktet består af: kode, filer, tjenester, dokumenter.'],
          ['Funktion', 'Hvad produktet gør, fejlhåndtering medregnet.'],
          ['Data', 'Hvad der går ind og ud, hvad der gemmes, hvad der kan være forkert.'],
          ['Grænseflader', 'Alle veje ind og ud: skærme, API’er, import og eksport.'],
          ['Platform', 'Hvad det afhænger af udefra: systemet, browseren, andre tjenester.'],
          ['Drift', 'Hvem der bruger det og hvordan: det almindelige, det sjældne og det ekstreme.'],
          ['Tid', 'Hurtigt eller langsomt, samtidig eller efter tur, på tværs af tidszoner.'],
        ],
      },
      spiffy: {
        alt: 'Ordet SPIFFy i elegant kursiv: en butterfly på I, et lommetørklæde i F, halen på y ender i et gyldent stokkehåndtag, og et glimt ved S.',
        when: 'Når du skriver eller gennemgår unittests: lad hver test passere de fem egenskaber.',
        letters: [
          ['Lille', 'Tjekker én lille ting og er let at læse.'],
          ['Præcis', 'Når den fejler, ved du præcis, hvad der gik i stykker.'],
          ['Isoleret', 'Har ikke brug for andre tests, netværk, database eller en bestemt rækkefølge.'],
          ['Hurtig', 'Kører på millisekunder, så det koster intet at køre den.'],
          ['Kørt ofte', 'Kører efter hver ændring, ikke en gang om ugen.'],
        ],
      },
    },
  },
  notFound: {
    title: '404: her bor ingen · Mnemozoo',
    h1: 'Der bor ingen på denne adresse',
    text: 'Måske er siden flyttet, eller der er en tastefejl i adressen.',
    back: 'Tilbage til zooen →',
  },
  home: {
    title: 'Mnemozoo: teknisk zoo for din hukommelse',
    description:
      'Det er normalt at glemme. Her bliver regler til billeder og historier, og så er de nemmere at huske. Et hyggeligt sted, hvor det er okay at tage fejl.',
    kicker: 'IT memo zoo',
    h1: 'Spørg ikke AI en tredje gang.',
    h1Line2: 'Lad hukommelsen arbejde.', // RSP-239: second line, in the mark colour
    lead: 'Det er normalt at glemme. Her bliver regler til billeder og historier, og så er de nemmere at huske. Et hyggeligt sted, hvor det er okay at tage fejl.',
    mapTitle: 'Zookort',
    httpSign: 'Vilde dyr · åbent', // zone sign with its status (RSP-170)
    httpName: 'HTTP-statuskoder',
    httpText: (n, first, last) =>
      `${n} ${n === 1 ? 'væsen' : 'væsner'} fra ${first} til ${last}. Et kort for hver kode, træning i fire tilstande, fælder med koder, som folk forveksler.`,
    enter: 'Mød beboerne →',
    // announcement sign (RSP-195): the date is the advent start (ADVENT_START), in the page language
    gitSign: (date) => `Kæledyr · åbner ${date}`,
    // from the advent start: the Git enclosure is open and links to the advent wall
    gitOpenSign: 'Kæledyr · åbent',
    gitEnter: 'Åbn julekalenderen →',
    gitText: 'Git-kommandoer som scener fra hverdagen. Åbn et nyt kort hver dag.',
    pavilionSign: 'Temapavillon', // singular: the sign hangs on the pavilion itself
    pairsName: 'Arter, der ligner hinanden',
    pairsText: 'Par, som folk forveksler: 401 og 403, 502 og 504. En regel og situationer, der skal sorteres.',
    pairsLink: (n) => `${n} par i HTTP-anlægget →`,
    // the Lab and the guest exhibition on the zoo map (RSP-233): the guest exhibition is "soon", without a date
    labSign: 'Laboratoriet · åbent',
    labName: 'DIY-huskeregler',
    labText: 'Og også visualiseringer og oversættelser.',
    labEnter: 'Gå ind i laboratoriet →',
    guestSign: 'Gæsteudstilling · åben',
    guestName: 'En samling af yndlingsfund',
    guestText: 'Se, mine småsten: pebbling',
    guestEnter: 'Til udstillingen →',
    // the Playground on the zoo map (RSP-26)
    sandboxSign: 'Legepladsen · åben',
    sandboxName: 'Sjove eksperimenter',
    sandboxText: 'Tryg øvelse: ret en request og se, hvad serveren svarer.',
    sandboxEnter: 'Til legepladsen →',
    howTitle: 'Sådan virker det',
    steps: [
      ['Mød væsenet', 'Væsenets kort: hvad koden betyder, hvor du møder den, og hvad du skal teste.'],
      ['Træn', 'Fra billede til kode og omvendt. To rigtige svar i træk, og koden får sit ✓.'],
      ['Forveksl dem ikke', 'Fælder med koder, der ligner hinanden: én regel og nogle situationer, der skal sorteres.'],
    ],
    whyTitle: 'Hvorfor træne hukommelsen, når der er AI?',
    why: [
      'Den svarer på spørgsmål. Men du kan kun spørge om det, du ved findes. Hvis en 429 glimter forbi i logfilerne, og du ved, hvorfor netop denne status opstår, sparer du et par spørgsmål og tokens.',
      'Mnemozoo træner netop genkendelsen. Siden er også lavet med AI, men det er stadig dig, der skal genkende en 429 i loggen.',
    ],
    aboutTitle: 'Om projektet',
    aboutText: 'Et selvstændigt QA-projekt af Maryna Bortnyk.',
    gitLogo: 'Git-logo:',
  },
  // "Tools and Read more": labels for data/http/links.js TOOLS, in the same order.
  tools: ['Chrome DevTools: Network-panelet', 'curl Tutorial'],
  // Git rubric (RSP-199, RSP-200): labels of the git card page, the household names of the git groups (data/git/groups.js),
  // and the card texts git.cards.<id> (scene title, caption, "$" line, page sections), added card by card with RSP-200.
  git: {
    ui: {
      back: 'Til julekalenderen',
      does: 'Hvad den gør',
      tip: 'Tip',
      opts: 'Tilvalg',
      file: 'Linjer i filen',
      cmds: 'Kommandoer',
      careful: 'Pas på',
      conf: 'Forveksles ofte med',
      // c = the list where git help shows the command's section, already as HTML (<code>git help -a</code>)
      help: (c) => `Afsnit i ${c}`,
      // before `git help <command>`, the command's own manual
      manual: 'git-scm.com (på engelsk)',
      danger: 'Farlig kommando',
      // heading of the outside links on a git card page
      docs: 'Dokumentation',
      // the day row under the card (RSP-226): n = advent day, date = the day it opens
      nav: {
        label: 'Adventsdage',
        day: (n) => `Dag ${n}`,
        from: (date) => `fra ${date}`,
        prev: 'Forrige:',
        next: 'Næste:',
      },
    },
    // the advent wall /<lang>/git/ (RSP-195): door labels for screen readers, the flags on the paper
    wall: {
      title: 'Git-julekalender',
      // n = the number of advent days (25 since 2026-11-17)
      lead: (date, n) =>
        `${n} git-kommandoer, én låge om dagen fra ${date}. Dage, du er gået glip af, kan åbnes senere.`,
      intro:
        'Den officielle Git™-dokumentation er fuld af ord fra hjemmet: de daglige kommandoer kaldes »porcelæn« (porcelain), og alt, hvad der arbejder under dem, »VVS« (plumbing); halvfærdigt arbejde gemmes væk (`git stash`), døde grene beskæres (`git prune`), skraldet samles op (`git gc`), og det vigtige får et mærkat (`git tag`). Det blev grundlaget for at lære git-kommandoer gennem associationer: scener fra hjemmet og kæledyr, som du finder på hvert kort.',
      today: 'i dag',
      // short, it has to fit a small door on a phone (Maryna, 2026-11-17: «забули?»)
      missed: 'glemt?',
      // phone: the big door of today above the wall (prototype AdventPhone, 2026-11-17)
      todayHint: 'Åbn dagens låge',
      legend: 'Grupper',
      locked: (n, date) => `Dag ${n}, åbner ${date}`,
      paperToday: (n) => `Dag ${n}, i dag, åbn lågen`,
      paperMissed: (n) => `Dag ${n}, glemt? Åbn lågen`,
      bigToday: (n) => `Dag ${n}, i dag. Åbn dagens låge`,
      open: (n, cmd) => `Dag ${n}: ${cmd}, åbn kortet`,
      revealed: (n, cmd) => `Dag ${n}: ${cmd}. Tryk igen for at åbne kortet.`,
    },
    groups: { start: 'Indflytning', home: 'Hjemme', visit: 'Besøg', archive: 'Loftet', post: 'Posten' },
    after: {
      title: 'Git',
      lead: (n) => `${n} git-kommandoer i fem grupper. Tryk!`,
      sort: { label: 'Kortenes rækkefølge', process: 'Efter proces', alphabet: 'Alfabetisk', groups: 'Efter gruppe' },
      groups: {
        start: 'nyt repository',
        home: 'ændringer før et commit',
        visit: 'status og historik',
        archive: 'commits, branches og tags',
        post: 'udveksling med serveren',
      },
      back: 'Til alle git-kort',
      homeText: 'Git-kommandoer som scener fra hverdagen.',
      homeEnter: 'Se git-kortene →',
    },
    cards: {
      // Pictures ready (RSP-191, RSP-192): only their text for now; the other card texts come with RSP-200.
      init: {
        title: 'En tom lejlighed',
        line: 'Lad os starte på en frisk.',
        move: '$ git init',
        hint: 'et nyt repository i den aktuelle mappe',
        does: {
          text: 'Opretter et nyt, tomt repository i den aktuelle mappe: den skjulte mappe `.git`, hvor git gemmer hele historikken. Filerne i mappen bliver, som de er; git sporer dem ikke endnu. Der er ingen commits endnu, så `git branch` viser intet: grenen opstår med det første commit.',
          meta: 'En ny lejlighed: væggene er der, møblerne mangler, og katten går ind først.',
        },
        tip: 'Ligger projektet allerede på GitHub eller et andet sted? Så ikke init, men `git clone <url>`: den opretter selv mappen og henter hele historikken.',
        opts: [
          {
            cmd: 'git init <mappe>',
            text: '— opretter en mappe med det navn (hvis den ikke findes) og repository’et i den.',
            meta: 'Du bygger en ny lejlighed og sætter navneskiltet op med det samme.',
          },
          {
            cmd: 'git init -b main',
            text: '— sætter navnet på den første gren; uden det bruger git 2.43 `master` og viser et tip om, hvordan man ændrer det.',
            meta: 'Hvad det første værelse skal hedde, bestemmer du.',
          },
        ],
        art: 'En grå kat står på tærsklen til en vidt åben dør og er den første, der sætter poten ind i den tomme lejlighed: ingen møbler, kun en tom ramme på væggen. Bag den en person med kufferter, den ene med et pære-klistermærke. Ved døren et enkelt nyt navneskilt.',
      },
      gitignore: {
        title: 'Ketchup lige foran næsen',
        line: 'Mor, hvor er ketchuppen?',
        move: '$ git check-ignore -v <fil>',
        hint: 'hvilken regel skjuler filen',
        does: {
          text: 'Ikke en kommando, men en fil i repository’ets rod: en liste over mønstre (`*.log`, `node_modules/`, `.env`), som git ikke viser blandt usporede filer (untracked) og ikke tilføjer med `git add .`. Den virker kun på filer, git ikke sporer endnu; selve `.gitignore` committes, så alle har de samme regler.',
          meta: 'Listen på køleskabsdøren: hvad man ikke skal lægge mærke til, selv om det står lige foran én.',
        },
        tip: 'Er filen allerede committet? `.gitignore` skjuler den ikke: først `git rm --cached <fil>` — git holder op med at spore den, og kopien på disken bliver.',
        file: [
          {
            line: '*.log',
            text: 'Et mønster: alle filer med den endelse i alle mapper; `/` til sidst (`build/`) betyder kun mapper.',
            meta: 'Læg ikke mærke til nogen tom flaske, hvor den end står.',
          },
          {
            line: '!keep.log',
            text: '`!` forrest henter en fil frem igen, som en regel ovenfor skjulte.',
            meta: 'Undtagen denne her — den skal blive.',
          },
        ],
        opts: [
          {
            cmd: 'git add -f <fil>',
            text: '— tilføjer en fil trods `.gitignore`; derefter sporer git den.',
            meta: 'Du lægger bevidst noget i kurven, som du normalt ikke lægger mærke til.',
          },
        ],
        art: 'På væggen et portræt af en kat, der sidder med ryggen til sin skål med fisk. En person står ved det åbne køleskab, klør sig i nakken og undrer sig over, hvor ketchuppen er, mens ketchupflasken står lige foran dem på den midterste hylde. På køleskabsdøren hænger en liste under en magnet.',
      },
      restore: {
        title: 'Som på billedet',
        line: 'Pas på, mor rydder op — vi står ikke til ansvar for følgerne',
        move: '$ git restore <fil>',
        hint: 'smid ændringerne i en fil væk',
        does: {
          text: 'Sætter en fil i arbejdsmappen tilbage til dens tilstand i indekset, dvs. smider ændringer væk, der ikke er tilføjet endnu. `git restore --staged <fil>` gør det modsatte: tager filen ud af indekset og lader arbejdsmappen være. Ændrer ikke commit-historikken.',
          meta: 'Mor rydder op i værelset, så det ligner billedet: det halvfærdige forsvinder.',
        },
        tip: 'En sti er påkrævet: `git restore .` gendanner hele mappen. Før gjorde man det med `git checkout -- <fil>`.',
        opts: [
          {
            cmd: 'git restore --staged <fil>',
            text: '— tager filen ud af indekset (unstage); ændringerne i arbejdsmappen bliver.',
            meta: 'Du tager en ting op af kurven, men lægger den ikke på plads.',
          },
          {
            cmd: 'git restore --source <commit> <fil>',
            text: '— henter filen fra det angivne commit, fx `HEAD~1`.',
            meta: 'Du rydder op efter et ældre billede.',
          },
        ],
        careful: [
          'Ændringer, der smides væk, er væk for altid: de findes hverken i historikken eller i `git reflog`.',
          'Kig i `git diff`, før du kører `git restore`. Er det synd at smide væk, så først `git stash`.',
        ],
        art: 'På væggen et portræt af en kanin, der har gnavet i en hjemmesko. Mor holder et foto af den ryddelige hylde op, "som det var", og fejer resolut et halvlagt puslespil fra gulvet op i fejebakken, så brikkerne flyver. I døråbningen skriger et barn med armene oppe. Til højre ser hylden allerede ud som på fotoet: pæne kasser, blandt dem æsken til puslespillet.',
      },
      stash: {
        title: 'Gæster ved døren',
        line: 'Lige en hurtig oprydning!',
        move: '$ git stash',
        hint: 'læg ikke-committede ændringer til side',
        does: {
          text: 'Lægger ikke-committede ændringer i sporede filer (både i indekset og i arbejdsmappen) til side i et særskilt lager og sætter arbejdsmappen tilbage til det sidste commit. Senere kan de hentes frem igen, også på en anden gren.',
          meta: 'Det ringer på døren: du stopper det halvfærdige ind i skabet, så værelset ser pænt ud.',
        },
        tip: 'Der kan være flere stashes: `git stash list` viser dem alle, `stash@{0}` er den nyeste.',
        opts: [
          {
            cmd: 'git stash pop',
            text: '— henter den sidste stash tilbage i arbejdsmappen og fjerner den fra listen; `git stash apply` henter den tilbage, men lader den blive på listen.',
            meta: 'Gæsterne er gået — du tager sweateren ud af skabet.',
          },
          {
            cmd: 'git stash -u',
            text: '— gemmer også nye filer, som git ikke sporer endnu. Et almindeligt `git stash` lader dem blive i arbejdsmappen; filer fra `.gitignore` gemmer kun `git stash -a`.',
            meta: 'Ind i skabet ryger også det, der endnu ikke har sin egen plads.',
          },
          {
            cmd: 'git stash -m "…"',
            text: '— en stash med en beskrivelse, så du kan finde den igen i `git stash list`.',
            meta: 'En seddel på garnnøglet: hvad det er, og hvorfor.',
          },
        ],
        careful: [
          '`git stash drop` og `git stash clear` sletter stashes for altid: de findes ikke i `git reflog`.',
          'Kig indenfor, før du sletter: `git stash show -p`. Lige slettet? `git stash drop` skriver stashens hash, og `git stash apply <hash>` henter den stadig tilbage.',
        ],
        art: 'På væggen et portræt af en hamster med fyldte kinder. Mens det ringer på døren, stopper en person på tæer hurtigt en sweater og et garnnøgle ind i det øverste skab, hvis låge står åben mod os; på den midterste hylde står ens krus.',
      },
      branch: {
        title: 'Et nyt navneskilt',
        line: 'Åh, det her bliver mit værelse.',
        move: '$ git branch',
        hint: 'listen over grene, den aktuelle med *',
        does: {
          text: 'Uden argumenter viser den de lokale grene og markerer den aktuelle med `*`. Med et navn opretter den en ny gren på det aktuelle commit, men skifter ikke til den: det gør `git switch`.',
          meta: 'Du sætter et navneskilt på døren til et nyt værelse, men bliver selv stående, hvor du er.',
        },
        tip: 'Har I oprettet en gren, men går jeres commits stadig til den gamle? `git branch` — det er kun navneskiltet. For at skifte skal I bruge `git switch <gren>`, og for at oprette og skifte på én gang `git switch -c <gren>`.',
        opts: [
          {
            cmd: 'git branch -a',
            text: '— viser også de fjerne grene (`remotes/origin/…`).',
            meta: 'Navneskiltene på alle døre, også naboernes.',
          },
          {
            cmd: 'git branch -m <nyt navn>',
            text: '— omdøber den aktuelle gren.',
            meta: 'Du skriver navneskiltet om.',
          },
          {
            cmd: 'git branch -d <gren>',
            text: '— sletter grenen, hvis den allerede er flettet; en ikke-flettet gren sletter kun `git branch -D <gren>`.',
            meta: 'Du tager navneskiltet ned fra et værelse, der er tømt.',
          },
        ],
        art: 'På væggen et portræt af en papegøje på en pind. To åbne døre side om side fører ind til to ens rum med samme lænestol og vindue; en løber på gulvet deler sig til begge døre. Ved den venstre dør et gammelt navneskilt; en person sætter et nyt gult navneskilt op ved den højre dør.',
      },
      switch: {
        title: 'Et nyt værelse',
        line: 'Tid til at flytte ind i et andet værelse',
        move: '$ git switch <gren>',
        hint: 'gå til en anden gren',
        does: {
          text: 'Skifter til en anden gren: arbejdsmappen og indekset bliver som i dens sidste commit. Ikke-committede ændringer følger med; hvis de støder sammen med filer på den gren, stopper git og beder dig committe dem eller lægge dem til side (`git stash`).',
          meta: 'Du går ad løberen ind i et andet værelse, og det, du har i hænderne, følger med.',
        },
        tip: '`git switch` har overtaget en del af det gamle `git checkout`, som både skifter gren og gendanner filer.',
        opts: [
          {
            cmd: 'git switch -c <gren>',
            text: '— opretter en ny gren og skifter til den med det samme.',
            meta: 'Du sætter navneskiltet op og går ind.',
          },
          {
            cmd: 'git switch -',
            text: '— går tilbage til den forrige gren.',
            meta: 'Tilbage til det værelse, du lige kom fra.',
          },
          {
            cmd: 'git switch --detach <commit>',
            text: '— går til et commit uden gren (detached HEAD) for at kigge; nye commits her går let tabt.',
            meta: 'Du kigger ind i værelset fra et gammelt billede, men der skal man ikke bo.',
          },
        ],
        careful: [
          '`git switch --discard-changes <gren>` og `git switch -f <gren>` smider ikke-committede ændringer væk for altid: de findes hverken i historikken eller i `git reflog`.',
          'Uden disse valgmuligheder stopper git selv, når ændringerne står i vejen. Er det synd at smide væk, så commit først eller `git stash`.',
        ],
        art: 'På væggen et portræt af en papegøje: af to pinde sidder den på den øverste, den nederste er tom. To åbne døre side om side fører ind til to ens rum; en løber på gulvet deler sig til begge døre; den højre dør er gul. En person går med lange skridt fra den venstre dør ind i det højre rum, fodspor på løberen fører fra venstre gren til højre.',
      },
      clone: {
        title: 'Møbleret lejlighed',
        art: 'En person med kufferter, den ene med et pæreklistermærke, står ved en vidt åben dør. Inde i lejligheden står de tidligere lejeres lænestol allerede med et ringbind med gamle regninger på, og på væggen hænger et portræt af to ens killinger. Ved døren et nyt navneskilt; det gamle er ved at falde af.',
        line: 'Her har boet nogen, nu er det mig.',
        move: '$ git clone <url>',
        hint: 'en kopi af et repository med hele historikken',
        does: {
          text: 'Kopierer et fjernrepository til en ny mappe: hele historikken og grenene (som `origin/…`), og skifter til hovedgrenen. git husker adressen som `origin`, så `git fetch`, `git pull` og `git push` virker bagefter.',
          meta: 'Du flytter ind i en møbleret lejelejlighed: alt, hvad de tidligere lejere efterlod, er der stadig, selv ringbindet med gamle regninger.',
        },
        tip: 'Findes projektet ikke nogen steder endnu? Så ikke clone, men `git init`: den opretter et tomt repository i den aktuelle mappe. Og fork er ikke en git-kommando, men en knap på GitHub: en kopi af en andens repository på din konto, som du så kloner.',
        opts: [
          {
            cmd: 'git clone <url> <mappe>',
            text: '— kopierer til en mappe med dit navn i stedet for repositoryets.',
            meta: 'Du vælger selv, hvad der skal stå på døren til den nye lejlighed.',
          },
          {
            cmd: 'git clone -b <gren> <url>',
            text: '— skifter straks til den angivne gren i stedet for hovedgrenen.',
            meta: 'Du går direkte ind i det rum, du skal bruge.',
          },
          {
            cmd: 'git clone --depth 1 <url>',
            text: '— kun den seneste commit og kun én gren; hurtigt, men uden historik.',
            meta: 'En møbleret lejlighed, men uden ringbindet med gamle regninger.',
          },
        ],
      },
      status: {
        title: 'Tre bunker',
        art: 'På væggen et portræt af en kat med lup. En person ser roligt på tre bunker tøj: en sok, et ærme og et håndklæde stikker op af kurven på hjul, brugt tøj ligger på gulvet, og ved siden af ligger en sammenfoldet ny skjorte med et stort prismærke.',
        line: 'Hvad har vi her? Lad os tjekke.',
        move: '$ git status',
        hint: 'hvad der er ændret, og hvad der kommer med i committen',
        does: {
          text: 'Viser tilstanden i arbejdsmappen og indekset: hvilke ændringer der allerede er klar til commit (staged), hvilke der er ændret, men ikke klargjort endnu, og hvilke filer git ikke følger (untracked). Ændrer ingenting.',
          meta: 'Du sorterer tingene i tre bunker og ser, hvad der er hvor.',
        },
        tip: 'Kør den før hver `git add` og `git commit`: så kommer der ikke noget overflødigt med i committen.',
        opts: [
          {
            cmd: 'git status -s',
            text: '— en kort form: kun filerne med korte statusmærker (`M` ændret, `A` tilføjet, `??` ikke sporet, `U` konflikt — løs den, [osv.](#output)).',
            meta: 'Samme overblik, én linje pr. ting.',
          },
          {
            cmd: 'git status --ignored',
            text: '— viser også de filer, som `.gitignore` skjuler.',
            meta: 'Du kigger også der, hvor du normalt ikke kigger.',
          },
        ],
      },
      add: {
        title: 'I kurven',
        art: 'På væggen et portræt af en kat, der sover i en kurv. En person lægger et blåt bundt ting i kurven på hjul, hvor der allerede ligger en sok, et ærme og et håndklæde; en sweater og en sok ligger stadig på gulvet, ikke tilføjet.',
        line: 'Ryd op på dit værelse, tak.',
        move: '$ git add .',
        hint: 'vi indekserer alle ændringer i mappen',
        does: {
          text: 'Tilføjer filens aktuelle tilstand til indekset (staged): præcis det kommer med i næste commit. En ny fil begynder git at følge efter `git add`.',
          meta: 'Du lægger ting i kurven for senere at pakke dem i en kasse.',
        },
        tip: 'Har du ændret filen efter `git add`? Tilføj den igen: indekset har tilstanden fra det øjeblik, du tilføjede den. Og efter en merge-konflikt er det netop `git add <fil>`, der markerer filen som løst.',
        opts: [
          {
            cmd: 'git add <fil>',
            text: '— tilføjer én fil (eller mappe).',
            meta: 'Én ting i kurven.',
          },
          {
            cmd: 'git add -p',
            text: '— viser ændringerne i stykker (hunks) og spørger til hvert; nye (untracked) filer tilbydes ikke.',
            meta: 'Du går bunken igennem og lægger kun det nødvendige i kurven.',
          },
        ],
      },
      commit: {
        title: 'Mærket kasse',
        art: 'Et loft. En stak kasser, hver med et billedmærke: nederst et juletræ, ovenover en julekugle. En person sætter et mærke med et lille hus på den nye gule kasse øverst. Ved siden af står en tom kurv på hjul, og et gammelt portræt af et egern med en kogle står lænet op ad stakken.',
        line: 'Hvad er der i kassen?',
        move: '$ git commit -m "…"',
        hint: 'beskeden med det samme, uden editor',
        does: {
          text: 'Gemmer indholdet af indekset som en ny commit i historikken for den aktuelle gren: med forfatter, dato og besked. Arbejdsmappen ændres ikke; committen forbliver lokal, indtil du laver `git push`.',
          meta: 'Du pakker ting i en kasse, mærker den og bærer den op på loftet.',
        },
        tip: 'Én commit, én tanke; skriv »hvorfor« i beskeden, ikke kun »hvad«.',
        opts: [
          {
            cmd: 'git commit -a',
            text: '— tilføjer først selv ændringerne i fulgte filer (ændrede og slettede), men ikke nye filer. Skrives som regel sammen med beskeden: `git commit -am "…"`.',
            meta: 'Det kendte op på loftet, det nye bliver.',
          },
          {
            cmd: 'git commit --amend',
            text: '— erstatter den seneste commit med en ny (med det aktuelle indeks og/eller en ny besked). Gør det ikke med en commit, der allerede er sendt med `git push`.',
            meta: 'Du skifter mærket på kassen fra loftet, før den bliver sendt.',
          },
        ],
      },
      log: {
        title: 'Familiealbum',
        art: 'Et opslået familiealbum med grønt omslag. Fire fotos, ældste først: et lille hus med et træ, en skildpadde, to mennesker side om side, havet og solen; under hvert en ulæselig billedtekst og en dato, fra 09.11.1996 til 15.07.2007.',
        line: 'Vil I se albummet?',
        move: '$ git log',
        hint: 'commit-historikken, nyeste først',
        does: {
          text: 'Viser commit-historikken for den aktuelle gren, nyeste først: hash, forfatter, dato, besked.',
          meta: 'Du blader albummet igennem fra det sidste foto og bagud.',
        },
        tip: 'En lang liste åbner i en pager: `q` for at afslutte, `/` for at søge.',
        opts: [
          {
            cmd: 'git log --oneline',
            text: '— forkortet hash og første linje af beskeden.',
            meta: 'Kun billedteksterne under fotoene.',
          },
          {
            cmd: 'git log --graph',
            text: '— tegner grene og merges med streger.',
            meta: 'Et stamtræ i stedet for en bunke fotos.',
          },
          {
            cmd: 'git log -p',
            text: '— viser ændringerne i hver commit.',
            meta: 'Under hvert foto: hvad der præcis ændrede sig.',
          },
          {
            cmd: 'git log -- <fil>',
            text: '— kun de commits, der ændrede denne fil.',
            meta: 'Alle fotos af én person.',
          },
        ],
      },
      diff: {
        title: 'Alt efter planen?',
        art: 'En person i en stue holder lejlighedens plantegning og sammenligner den med det, vedkommende ser. På tegningen er der et rundt bord, men i stuen er kun omridset tilbage på gulvet; på tegningen står standerlampen ved lænestolen, i stuen i den anden ende; den gamle lænestol er den samme. På væggen et portræt af en kamæleon, der holder et foto af sig selv i en anden farve, med et ikke-lig-med-tegn imellem.',
        line: 'Find tre forskelle',
        move: '$ git diff',
        hint: 'ændret, men endnu ikke indekseret',
        does: {
          text: 'Viser linje for linje, hvad der er ændret: `-` en fjernet linje, `+` en tilføjet. Uden tilvalg sammenligner den arbejdsmappen med indekset, altså de ændringer, der endnu ikke er tilføjet med `git add`; nye (untracked) filer vises ikke.',
          meta: 'Du sammenligner »før« og »efter« ned til mindste detalje.',
        },
        tip: 'Efter `git add` er en almindelig `git diff` tom, men ændringerne er ikke væk: de ligger nu i indekset, og `git diff --staged` viser dem.',
        opts: [
          {
            cmd: 'git diff --staged',
            text: '— indekset mod den seneste commit, altså det, der kommer med i næste commit.',
            meta: 'Du kigger i kurven, før du bærer den op på loftet.',
          },
          {
            cmd: 'git diff HEAD',
            text: '— alle ændringer i forhold til den seneste commit, tilføjede og ikke-tilføjede.',
            meta: 'Du sammenligner hele stuen med det seneste foto i albummet.',
          },
          {
            cmd: 'git diff --stat',
            text: '— kun hvilke filer der er ændret, og hvor mange linjer.',
            meta: 'En liste over forskelle uden detaljer.',
          },
        ],
      },
      merge: {
        title: 'En ny nabo',
        line: 'Lad os prøve at bo sammen',
        move: '$ git merge <gren>',
        hint: 'flet en gren ind i den aktuelle',
        does: {
          text: 'Fletter en anden grens commits ind i den aktuelle gren. Hvis den aktuelle gren ikke har fået nye commits siden, flytter git den bare frem (fast-forward); ellers opretter git en merge-commit med to forældre. Hvis begge grene har ændret de samme linjer, stopper git ved en konflikt og venter, til den er løst.',
          meta: 'Nogen flytter ind hos dig med deres kasser; hvor to ens elkedler vil stå på samme plads, bestemmer du.',
        },
        tip: 'En konflikt? Ret de markerede filer, så `git add <fil>` og `git commit`. Fortrudt? `git merge --abort` sætter alt tilbage, som det var før merge.',
        opts: [
          {
            cmd: 'git merge --no-ff <gren>',
            text: '— altid en merge-commit, også når en fast-forward ville være nok: historikken viser, at grenen var for sig selv.',
            meta: 'Du kan se, hvad naboen flyttede ind med.',
          },
          {
            cmd: 'git merge --squash <gren>',
            text: '— lægger alle grenens ændringer i indekset som én ændring, uden merge-commit og uden forbindelse til grenen; derefter `git commit`.',
            meta: 'Du pakker alle naboens kasser ud og lægger tingene i én af dine egne.',
          },
          {
            cmd: 'git merge --abort',
            text: '— under en konflikt går tilbage til tilstanden før merge.',
            meta: 'Naboen flytter ud med sine ting.',
          },
        ],
        art: 'Til venstre kommer en smilende person ind ad den åbne hoveddør med en kasse med en gul mærkat; flere kasser af samme slags står allerede i stuen. Til højre står værten med hånden ved hagen og kigger på køkkenbordet, hvor to ens elkedler står side om side, værtens lyse og den nyankomnes gule, med et spørgsmålstegn imellem. På hylden over bordet står værtens egne kasser uden mærkater. På væggen et portræt af to katte, en grå og en lys, der snuser næse mod næse.',
      },
      fetch: {
        title: 'Hvad fik vi?',
        line: 'Skal vi lige hurtigt kigge på gaverne under træet?',
        move: '$ git fetch',
        hint: 'hvad der er nyt på serveren, uden ændringer hos dig',
        does: {
          text: 'Henter nye commits og grene fra fjernrepositoriet og opdaterer `origin/…`. Dine egne grene og din arbejdsmappe ændres ikke: det nye kan du se med `git log origin/main` og hente ind med `git merge` eller `git rebase`.',
          meta: 'Gaverne ligger allerede under træet: du må ryste dem og læse til- og fra-kortene, men det er for tidligt at pakke dem op.',
        },
        tip: 'En sikker kommando: kør den når som helst for at se, hvad der er ændret på serveren.',
        opts: [
          {
            cmd: 'git fetch --prune',
            text: '— fjerner lokale `origin/…`, som ikke længere findes på serveren.',
            meta: 'Du smider kortene fra gaver, der allerede er hentet, ud.',
          },
          {
            cmd: 'git fetch --all',
            text: '— fra alle fjernrepositorier, ikke kun `origin`.',
            meta: 'Du tjekker alle steder, hvor der kan være gemt gaver.',
          },
          {
            cmd: 'git fetch origin <gren>',
            text: '— kun én gren.',
            meta: 'Du ryster kun én gave.',
          },
        ],
        art: 'Til højre et juletræ med en stjerne og indpakkede gaver med orange bånd under det. En person på ét knæ ved træet holder en gave op til øret og ryster den for at gætte, hvad der er i, uden at pakke den op. På væggen et portræt af en hund med en gave i munden.',
      },
      pull: {
        title: 'Pak gaven op',
        line: 'Åh, sådan en har jeg aldrig haft',
        move: '$ git pull',
        hint: 'hent det nye fra serveren og flet det med det samme',
        does: {
          text: 'Det er `git fetch` og straks en merge af det hentede ind i den aktuelle gren. Hvis historikkerne er gået hver sin vej (nye commits både på serveren og hos dig), stopper git 2.43 og beder dig vælge: merge eller `git pull --rebase` (indstillingen `pull.rebase`); kan der bare spoles frem, går det igennem uden spørgsmål.',
          meta: 'Gaven er ikke bare bragt ind: du pakker den op med det samme, og den får sin plads i dit hjem.',
        },
        tip: 'Før `git pull`: commit dine ændringer eller læg dem til side (`git stash`), så er en eventuel konflikt nemmere at rede ud.',
        opts: [
          {
            cmd: 'git pull --rebase',
            text: '— efter fetch lægger dine lokale commits oven på dem, der kom ind; historikken forbliver lige.',
            meta: 'Andres gaver kommer først i stakken, dine øverst.',
          },
          {
            cmd: 'git pull --ff-only',
            text: '— opdaterer kun, hvis der bare kan spoles frem; ellers stopper den og ændrer intet.',
            meta: 'Du pakker kun op, hvis du er sikker på, at der er plads.',
          },
          {
            cmd: 'git pull origin <gren>',
            text: '— fra én bestemt fjerngren.',
            meta: 'Du pakker kun gaven fra en, der står dig nær, op.',
          },
        ],
        art: 'Til venstre en stak af husets egne pakkede ting: kasser uden farve, hver med et skilt med et billede (et lille hus, en bog, en kop). Ved siden af står gaver med orange bånd; en person på knæ holder en sweater op, lige taget ud af en åben kasse, et bånd hænger ud over kanten og der ligger krøllet papir ved siden af. Til højre et juletræ. På væggen et portræt af en killing, der trækker det orange bånd af en gave.',
      },
      push: {
        title: 'En fuld hylde',
        line: 'Tid til at sende gaverne',
        move: '$ git push',
        hint: 'send dine commits til serveren',
        does: {
          text: 'Sender dine commits til fjerngrenen. Har den commits, du ikke har, afviser git dit push (rejected): først `git pull`, så `git push` igen.',
          meta: 'Du bringer din pakke til posthuset, hvor alle kan se den.',
        },
        tip: 'Efter et push kan alle se dine commits: omskriv dem ikke (`git commit --amend`, `git rebase`), ellers må du sende dem med magt.',
        opts: [
          {
            cmd: 'git push -u origin <gren>',
            text: '— det første push af en ny gren: husker, hvilken fjerngren din hører sammen med, så derefter er `git push` nok.',
            meta: 'Posthuset husker din adresse.',
          },
          {
            cmd: 'git push --force-with-lease',
            text: '— overskriver fjerngrenen kun, hvis ingen andre har lagt nye commits der.',
            meta: 'Du bytter din pakke efter at have tjekket, at ingen har lagt deres ved siden af.',
          },
          {
            cmd: 'git push origin --delete <gren>',
            text: '— sletter grenen på serveren.',
            meta: 'Du tager dit navn af postkassen.',
          },
        ],
        careful: [
          '`git push --force` overskriver fjerngrenen: andres commits, som du ikke har, forsvinder fra serveren.',
          'Skal du virkelig omskrive, så brug `git push --force-with-lease`, og gør det aldrig på en fælles gren (`main`).',
        ],
        art: 'En fælles hylde på posthuset, fuld af andres pakker med adresser og frimærker, med et skilt med en kuvert over. En person til venstre skubber af al kraft sin egen pakke med orange bånd ind på den fulde hylde, og i den anden ende falder en andens pakke på gulvet. På væggen et portræt af en brevdue med et brev.',
      },
      show: {
        title: 'Ét billede',
        line: 'Den dag, da',
        move: '$ git show <commit>',
        hint: 'én commit i sin helhed',
        does: {
          text: 'Viser ét objekt: for en commit forfatter, dato, besked og ændringer (diff); de første 7 tegn af hashen er nok. Uden argumenter viser den den seneste commit (`HEAD`). Ændrer intet.',
          meta: 'Du tager ét billede ud af familiealbummet og ser nøje på det, dato og det hele.',
        },
        tip: '`git log` for at finde en commit, `git show <hash>` for at se på den.',
        opts: [
          {
            cmd: 'git show <commit>:<fil>',
            text: '— filen, som den var i den commit.',
            meta: 'Hvordan værelset så ud den dag.',
          },
          {
            cmd: 'git show --stat <commit>',
            text: '— kun listen over ændrede filer og hvor mange linjer der er ændret.',
            meta: 'Kun billedteksten.',
          },
        ],
        art: 'Et opslået familiealbum med grønt omslag på et bord; ét sted er der kun fotohjørnerne og datoen 25.12.2026 tilbage, billedet er væk. En person står ved siden af og ser tæt på netop det billede: to mennesker på hver sin side af et juletræ, med samme dato nedenunder. På væggen et portræt af en hund med en grøn vinderroset som på en hundeudstilling.',
      },
      revert: {
        title: 'Det gamle tapet',
        line: 'De gamle var bedre. Lad os sætte dem op igen',
        move: '$ git revert <commit>',
        hint: 'en ny commit, der fortryder en gammel',
        does: {
          text: 'Opretter en ny commit, der fortryder ændringerne i den angivne commit; en editor åbner til beskeden. Historikken omskrives ikke, så det er den sikre måde at fortryde noget, der allerede er sendt med `git push`.',
          meta: 'Du river ikke det nye tapet ned: du klistrer det gamle mønster oven på som et nyt lag.',
        },
        tip: 'En commit, som ingen har set endnu, kan også fjernes med `git reset`; en, der allerede ligger på serveren, kun med `git revert`. En merge-commit fortrydes med `git revert -m 1 <merge-commit>`, hvor 1 er nummeret på den gren, du vender tilbage til (som regel hovedgrenen).',
        opts: [
          {
            cmd: 'git revert --no-edit <commit>',
            text: '— det samme, med standardbeskeden »Revert "…"«, uden editor.',
            meta: 'Du klistrer med det samme, uden at prøve først.',
          },
          {
            cmd: 'git revert HEAD',
            text: '— fortryder den seneste commit.',
            meta: 'Du sætter kun den sidste bane op igen.',
          },
          {
            cmd: 'git revert --no-commit <commit>',
            text: '— fortryder ændringerne i arbejdsmappen og indekset uden en commit, så flere fortrydelser kan samles i én commit.',
            meta: 'Du tager flere baner ned og sætter dem op i én omgang.',
          },
        ],
        art: 'Til venstre på væggen det gamle tapet med bølgede striber, til højre det nye med prikker. En person på en skammel klistrer det gamle bølgede mønster op igen oven på det nye tapet: én gul bane sidder allerede, den nederste ende af den næste er stadig i hånden; kanten viser, at det nye tapet er tilbage nedenunder. På gulvet en spand klister med en pensel. På væggen et portræt af en gul krabbe med en pil mod venstre.',
      },
      'cherry-pick': {
        title: 'Mormors opskrift',
        line: 'Åh, min yndlingstærte. Den må jeg skrive af til mig selv',
        move: '$ git cherry-pick <commit>',
        hint: 'en kopi af én commit i den aktuelle gren',
        does: {
          text: 'Tager ændringerne fra én commit på en anden gren og lægger dem på den aktuelle som en ny commit med en ny hash. Originalen bliver på sin gren.',
          meta: 'Du skriver én opskrift af fra mormors hæfte til dit eget; mormor har den stadig.',
        },
        tip: 'En konflikt? Ret den, `git add <fil>`, så `git cherry-pick --continue`. Fortrudt? `git cherry-pick --abort`.',
        opts: [
          {
            cmd: 'git cherry-pick <fra>..<til>',
            text: '— flere commits i træk, uden selve `<fra>`.',
            meta: 'Flere opskrifter i træk.',
          },
          {
            cmd: 'git cherry-pick -x <commit>',
            text: '— tilføjer linjen »(cherry picked from commit …)« til beskeden.',
            meta: 'Du skriver under opskriften: »fra mormor«.',
          },
          {
            cmd: 'git cherry-pick -n <commit>',
            text: '— lægger commitens ændringer i arbejdsmappen og indekset uden en commit, så du kan rette dem eller samle flere i én commit.',
            meta: 'Du skriver opskriften af og tilføjer dine egne ændringer, før du skriver den rent.',
          },
        ],
        art: 'To opslåede opskriftshæfter på et bord. Til venstre bedstemors: stort og gammelt, med slidt omslag og et bogmærkebånd; en gryde på den ene side, en kirsebærtærte på den anden. Til højre et mindre spiralhæfte med gult omslag: en skål med spisepinde på den ene side og den samme tærte, kun halvt tegnet, på den anden. En person står foran bordet, læner sig over sit eget hæfte og tegner tærten af med en kuglepen. På væggen et portræt af en drossel med to gule kirsebær i næbbet.',
      },
      reset: {
        title: 'Træet eller skraldespanden',
        line: 'Den her på træet, den her i skraldespanden. Bare ikke byt om',
        move: '$ git reset HEAD~1',
        hint: 'tag den seneste commit af, ændringerne bliver i filerne',
        does: {
          text: 'Flytter den aktuelle gren til en anden commit (fx `HEAD~1`, én tilbage). Hvad der sker med ændringerne fra de fjernede commits, afhænger af tilstanden: med `git reset --soft` bliver de i indekset, med det almindelige `git reset` kun i arbejdsmappen, med `git reset --hard` er de væk.',
          meta: 'Du pakker en kasse fra loftet ud: noget kommer på træet, noget i skraldespanden.',
        },
        tip: 'Med en fil i stedet for en commit tager `git reset <fil>` bare filen ud af indekset, ligesom `git restore --staged <fil>`.',
        opts: [
          {
            cmd: 'git reset --soft HEAD~1',
            text: '— tager den seneste commit af; ændringerne bliver i indekset, klar til en ny commit.',
            meta: 'Julekuglen bliver i kassen lige ved hånden.',
          },
          {
            cmd: 'git reset --hard HEAD~1',
            text: '— tager commiten af og sletter ændringerne i indekset og arbejdsmappen.',
            meta: 'Julekuglen ryger i skraldespanden.',
          },
        ],
        careful: [
          '`git reset --hard` sletter ikke-committede ændringer for altid.',
          'Fjernede commits kan stadig findes i `git reflog`, indtil git rydder op. Commits, der allerede ligger på serveren, skal ikke tages af med `git reset`: til dem er der `git revert`.',
        ],
        art: 'Hjemme et pyntet juletræ med en åben gul kasse fra loftet under. En person står mellem en skraldespand og træet: med den ene hånd hænger personen en hel julekugle på træet og smider med den anden en knust i skraldespanden. På væggen et portræt af en guldfisk i en glasskål.',
      },
      reflog: {
        title: 'Listen over kugler',
        line: 'Små kugler: der var 10, nu er der 8',
        move: '$ git reflog',
        hint: 'hvor HEAD har været, skridt for skridt',
        does: {
          text: 'Viser den lokale log over alle steder, `HEAD` har været, nyeste først: commits, gren-skift, `git reset`, `git rebase`. Sådan finder man en commit, der er forsvundet fra `git log`.',
          meta: 'Listen noterer hver ændring: der var 10 kugler, nu er der 8, og man kan se, hvornår to forsvandt.',
        },
        tip: 'reflog er lokal og midlertidig: serveren har den ikke, og git rydder gamle linjer væk med tiden (som standard efter 90 dage, linjer om commits, der ikke kan nås, efter 30).',
        opts: [
          {
            cmd: 'git reflog show <gren>',
            text: '— loggen for én gren.',
            meta: 'Kun linjen om de små kugler.',
          },
          {
            cmd: 'git branch <navn> HEAD@{2}',
            text: '— henter en tabt commit tilbage som en ny gren.',
            meta: 'Listen viser dig, hvornår alt stadig var på plads.',
          },
        ],
        art: 'Hjemme et pyntet juletræ og i hjørnet en skraldespand med en knust julekugle. En person ved træet læser en liste på et grønt clipboard: hver linje har en lille julekugle og tællestreger, én linje er ringet ind; personen kaster et blik på træet og tæller. På væggen et portræt af en rotte på kanten af en skraldespand.',
      },
      rebase: {
        title: 'Et nyt fundament',
        line: 'Vi stabler dem pænt, så de ikke vælter!',
        move: '$ git rebase main',
        hint: 'dine commits oven på en frisk main',
        does: {
          text: 'Flytter den aktuelle grens commits, som om grenen var startet et andet sted (fx fra en nyere `main`): hver commit lægges på igen og får en ny hash. Historikken bliver lige, uden merge-commits.',
          meta: 'Der er skubbet en ny kasse ind under dine, og du stabler dine ovenpå igen, forsigtigt, så de ikke vælter.',
        },
        tip: 'En konflikt? Ret den, `git add <fil>`, så `git rebase --continue`. Fortrudt? `git rebase --abort`.',
        opts: [
          {
            cmd: 'git rebase -i HEAD~3',
            text: '— åbner en liste over de tre seneste commits: slå sammen, omdøb, smid væk, byt om.',
            meta: 'Du stabler de tre øverste kasser om.',
          },
          {
            cmd: 'git rebase --abort',
            text: '— afbryder en rebase midt i det hele.',
            meta: 'Du sætter kasserne tilbage, som de stod.',
          },
        ],
        careful: [
          'En rebase omskriver commits: er de allerede sendt (`git push`), går din historik og de andres hver sin vej.',
          'Lav kun rebase af dine egne commits, der ikke er sendt endnu. Går noget galt, finder du den gamle tilstand i `git reflog`.',
        ],
        art: 'Et loft. En stak kasser med billedskilte: bøger nederst, over dem en nyere kasse med et halloweengræskar, og øverst sætter en person forsigtigt to gule kasser, én med en fødselsdagskage og én med en bamse, og holder dem, så de ikke vælter. På væggen et portræt af en grå kat, der sidder på kasser.',
      },
      blame: {
        title: 'Listen på køleskabet',
        line: 'Hvem tager vindruerne med?',
        move: '$ git blame <fil>',
        hint: 'hvem der ændrede hver linje, og hvornår',
        does: {
          text: 'For hver linje i en fil viser den, i hvilken commit, hvornår og af hvem den sidst blev ændret. Ændrer intet.',
          meta: 'Ved hver linje på listen til middagen et lille ansigt på den, der skrev den: så ved du, hvem du skal spørge.',
        },
        tip: 'Fundet commiten? Se den i sin helhed: `git show <hash>`. »Blame« handler her ikke om skyld, men om hvem du skal spørge om en linje.',
        opts: [
          {
            cmd: 'git blame -L 10,20 <fil>',
            text: '— kun linje 10 til 20.',
            meta: 'Du kigger kun på linjen med vindruerne.',
          },
          {
            cmd: 'git blame -w <fil>',
            text: '— ser bort fra ændringer i mellemrum.',
            meta: 'En linje, hvor kun indrykningen er rettet, tilhører stadig den første forfatter.',
          },
          {
            cmd: 'git blame <commit> -- <fil>',
            text: '— filen, som den var i den angivne commit.',
            meta: 'Listen, som den så ud i går.',
          },
        ],
        art: 'På køleskabet hænger en liste over, hvem der tager hvad med til middagen, under en grøn magnet: hver linje begynder med et billede af varen, er skrevet med en anden håndskrift og slutter med et lille ansigt på den, der skrev den; de samme ansigter hænger som fotomagneter på frysedøren. En person holder et forstørrelsesglas over enden af linjen med grønne vindruer, og i glasset ses et ansigt med en sløjfe. Ved fødderne en tom indkøbspose. På væggen et portræt af en hund med en grøn sok i munden.',
      },
      bisect: {
        title: 'Den sprungne pære',
        line: 'Ah, der er problemet',
        move: '$ git bisect start',
        hint: 'begynd at lede efter den commit, der ødelagde det',
        does: {
          text: 'Finder den commit, der ødelagde noget, ved at halvere: du siger, hvor det stadig virkede (`git bisect good <commit>`), og hvor det ikke længere gør (`git bisect bad`), git skifter til commiten i midten, du tester og melder tilbage. Efter få skridt er den skyldige commit fundet.',
          meta: 'Lyskæden lyser ikke: du tjekker den ene halvdel, så halvdelen af det, der er tilbage, og så videre helt ned til den ene pære.',
        },
        tip: 'Til sidst fører `git bisect reset` dig tilbage til den gren, hvor søgningen begyndte.',
        opts: [
          {
            cmd: 'git bisect run <kommando>',
            text: '— git kører selv kommandoen ved hvert skridt og læser dens exitkode: 0 er »god«, 125 er »spring over«, 1 til 124 og 126–127 er »dårlig«, over 127 stopper søgningen.',
            meta: 'Du tester pærerne med en tester, ikke med øjnene.',
          },
          {
            cmd: 'git bisect skip',
            text: '— denne commit kan ikke testes (fx bygger den ikke): git tager en nabo-commit.',
            meta: 'En pære vil ikke skrues i, så du tager den næste.',
          },
          {
            cmd: 'git bisect reset',
            text: '— afslutter søgningen og går tilbage til startgrenen.',
            meta: 'Du hænger lyskæden op igen.',
          },
        ],
        art: 'En lyskæde hænger på tværs af væggen på to søm, og ingen af pærerne lyser. Under den venstre halvdel og den næste fjerdedel er der klammer med flueben: de dele er tjekket, med grønne tøjklemmer ved grænserne. En person har taget en pære ud af den resterende del og holder den op mod lyset: glasset er mørkt, glødetråden knækket; en reservepære i den anden hånd. På væggen et portræt af et marsvin, der gnaver i lyskædens ledning.',
      },
      tag: {
        title: 'Et mærkat på glasset',
        line: 'Så er den nemmere at finde',
        move: '$ git tag v1.0',
        hint: 'et mærke på den aktuelle commit',
        does: {
          text: 'Sætter et fast mærke på en commit, som regel et versionsnummer (`v1.0`). I modsætning til en gren flytter et tag sig ikke med nye commits: det peger altid på den samme commit.',
          meta: 'Blandt ens syltetøjsglas sætter du et mærkat på dit yndlingsglas, så det er nemmere at finde senere.',
        },
        tip: 'Et almindeligt `git push` sender ikke tags: du skal bruge `git push origin v1.0` eller `git push --tags`.',
        opts: [
          {
            cmd: 'git tag',
            text: '— viser listen over tags.',
            meta: 'Du kigger alle glas med mærkat igennem.',
          },
          {
            cmd: 'git tag -a v1.0 -m "…"',
            text: '— et annoteret tag med forfatter, dato og besked, til udgivelser.',
            meta: 'Et mærkat med årstal og navnet på den, der kogte syltetøjet.',
          },
          {
            cmd: 'git tag -d v1.0',
            text: '— sletter tagget lokalt; på serveren bliver det, til du kører `git push origin --delete v1.0`.',
            meta: 'Du piller mærkatet af dit eget glas.',
          },
        ],
        art: 'Et reol i spisekammeret fuld af ens syltetøjsglas under stofdækkener; to glas har lyse etiketter, 2024 og 2025. En person på ét knæ ved reolen trykker en gul 2026-etiket fast på det nyeste glas på nederste hylde. En rulle gule etiketter ved siden af. På væggen et portræt af en hund med et gult navneskilt på halsbåndet.',
      },
    },
  },
};
