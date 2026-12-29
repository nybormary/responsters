// Estonian: every text on the site in one file (RSP-85). Keys must match i18n/en.js; check with: node scripts/check-locales.mjs
// Drafted by Claude, native review on the site pending (RSP-111). Status names and creature names stay in English (they live in data/).
// Terminology: "request" in What to test and Traps (testers' language); the formal term in card meanings.
export default {
  // Interface. Functions build texts that contain numbers or names.
  ui: {
    tag: 'Originaalsed olendid HTTP olekukoodide meeldejätmiseks. Igal koodil on oma Responster ja iga liigutus selgitab, mida kood tähendab.',
    appTitle: 'Jäta meelde, mõista ja testi HTTP olekukoode · Mnemozoo',
    tabs: ['Kogu', 'Harjutamine', 'Lõksud'],
    all: 'Kõik',
    mastered: (a, b) => `${a}/${b} selgeks õpitud`,
    known: 'tean',
    modeArt: 'Pilt → kood',
    modeCode: 'Kood → olend',
    modeArtHint: 'Näed olendit, vali kood',
    modeCodeHint: 'Näed koodi, leia olend',
    modeNerd: 'Nerd mode',
    modeNerdHint: 'Ainult tekst: loe tähendust, vali kood',
    modeHard: 'Hardcore',
    modeHardHint: 'Ainult kood: vali oleku nimi',
    modes: 'Harjutusrežiim',
    qArt: 'Mis kood see on?',
    qCode: 'Kes see on?',
    qHard: 'Mis on selle oleku nimi?',
    peek: 'Piilud DevToolsi? Jah, pildi failinimi ongi vastus. See pole sohk, see on uuriv testimine 😉',
    hint: 'Vihje',
    hintIs: (n) => `See on ${n}`,
    hintUsed: 'Vihjega: läheb punktide sisse, aga mitte ✓ jaoks.',
    score: (r, t, s) => `${r}/${t} · seeria ${s}`,
    ok: 'Jah!',
    no: 'Mitte see.',
    next: 'Edasi',
    mean: 'Mida see tähendab',
    when: 'Kus sa sellega kokku puutud',
    conf: 'Aetakse sageli segi',
    qa: 'Mida testida',
    tryIt: 'Proovi', // RSP-176
    tryItLabel: (code) => `Proovi curli karussellil: ${code}`,
    links: 'Tööriistad ja lisalugemine',
    traps: 'Koodipaarid, mida aetakse kõige sagedamini segi. Loe reeglit ja sorteeri olukorrad.',
    lang: 'Keel',
    close: 'Sulge',
    back: 'Tagasi kogusse',
    top: 'Üles',
    howto: 'Kuidas kasutada',
    howtoSteps: [
      '<b>Kogu.</b> Puuduta kaarti, et olendiga tutvuda: mida kood tähendab, kus sellega kokku puutud ja mida testida.',
      '<b>Harjutamine.</b> „Pilt → kood“, „Kood → olend“, „Nerd mode“ (ainult tekst) või „Hardcore“ (ainult kood). Kaks õiget vastust järjest annavad koodile ✓.',
      '<b>Lõksud.</b> Koodipaarid, mida aetakse segi: reegel ja olukorrad sorteerimiseks.',
    ],
    howtoNote: 'Edusammud salvestatakse ainult selles brauseris.',
    howtoClose: 'Selge',
  },
  // Status classes 1xx–5xx: name and one-line rule.
  classes: {
    1: { name: 'Munad', rule: 'Alles kooruvad: server sai päringu ja töötab selle kallal.' },
    2: { name: 'Sõbrad', rule: 'Õnnestus.' },
    3: { name: 'Rändurid', rule: 'See, mida otsid, on mujal.' },
    4: { name: 'Väravavahid', rule: 'Kliendi viga: paranda päringut.' },
    5: { name: 'Serverielukad', rule: 'Serveri viga: see pole sinu süü.' },
  },
  // Cards: what it means, where you meet it, and the card line in the creature's voice (max ~55 characters).
  cards: {
    102: {
      mean: 'Server võttis päringu vastu ja töötleb seda veel. Vastust veel pole.',
      when: 'Kunagi pikkades WebDAV toimingutes. 2007. aastal eemaldati kood spetsifikatsioonist (RFC 4918), kuid IANA registrisse jäi see alles. Network vahekaardil seda tavaliselt näha pole: seal on ainult lõplik vastus.',
      line: 'Tegelen sellega! Tulemust veel pole.',
      art: 'Pisike ümar olevuke piilub üle pragunenud munakoore serva; koor on maalitud nagu laadimisratas ja keerleb.',
    },
    200: {
      mean: 'Päring õnnestus ja vastuses on tulemus.',
      when: 'Lehe või loendi GET, POST, mis ressurssi ei loonud.',
      line: 'Mis ma oskan öelda? Kõik on hästi!',
      art: 'Rahulik, karvane väike jakk väikeste sarvedega seisab murul ja noogutab rahulolevalt.',
    },
    201: {
      mean: 'Loodi uus ressurss. Selle aadress on päises Location.',
      when: 'POST /orders lõi tellimuse.',
      line: 'Uhiuus! Ehitasin ise!',
      art: 'Kollase kiivriga kobras seisab uhkelt särava, uhiuue palkmaja juures; kõrval silt kirjaga „NEW”.',
    },
    204: {
      mean: 'Õnnestus, aga vastusel pole sisu.',
      when: 'DELETE või PUT, kui pole midagi tagastada.',
      line: 'Tehtud! Lihtsalt pole midagi näidata.',
      art: 'Kahvatu, kohev klaasjate tiibadega koi istub kõhutäiena ja rahulolevalt laual tühja riidepuu ja villapuru kõrval; tema kohal hõljub roheline linnuke.',
    },
    301: {
      mean: 'Ressurss kolis jäädavalt. Kliendid ja otsingumootorid peaksid URL-i uuendama.',
      when: 'Kolimine uuele domeenile või http-lt https-ile.',
      line: 'Kolisin jäädavalt. Kasuta uut aadressi.',
      art: 'Erakvähk istub läikivas uues kojas; tema taga on vana tühi koda puust sildiga, mille nool osutab eemale.',
    },
    302: {
      mean: 'Ressurss on ajutiselt mujal. Algne URL jääb õigeks.',
      when: 'Ümbersuunamine pärast sisselogimist, ajutine kampaanialeht.',
      line: 'Hetkel eemal. Tulen varsti tagasi.',
      art: 'Ümar nahkhiir ripub pea alaspidi ja pilgutab silma sildi „BRB” kõrval; kaarjas nool osutab pisikesele koopale kirjaga „HOME”.',
    },
    304: {
      mean: 'Pärast vahemällu salvestamist pole midagi muutunud. Kasuta oma koopiat.',
      when: 'Brauser saatis If-None-Match või If-Modified-Since.',
      line: 'Pole muutunud. Vaata oma vahemälu.',
      art: 'Roheline kameeleon oksal hoiab käes kiirfotot iseendast täpselt samas poosis, nende vahel võrdusmärk.',
    },
    400: {
      mean: 'Päring on vigane: süntaks, vorming või kehtetud andmed.',
      when: 'Katkine JSON, puuduv kohustuslik väli, vigased päringuparameetrid, poolelt katkenud päringu sisu.',
      line: 'Mis jama see on! Ma ei saa sõnagi aru.',
      art: 'Ümarate prillidega goblin vaatab segaduses kissis silmi kortsunud sedelit täis kritseldusi; pea kohal küsimärgid.',
    },
    401: {
      mean: 'Vaja on autentimist: sisselogimisandmed puuduvad või on vigased.',
      when: 'Puudub Authorization päis, aegunud token.',
      line: 'Kes sa oled? Kas me tunneme?',
      art: 'Ümar kohev öökull seisab väikese värava taga, üks tiib tõstetud nagu valvuril, ja küsib „Who?”.',
    },
    403: {
      mean: 'On teada, kes sa oled, aga sul pole õigusi.',
      when: 'Tavakasutaja avab halduspaneeli.',
      line: 'Ah, see oled sina? Sisse ei saa!',
      art: 'Lihav pelikan, tiivad risti, seisab kindlalt telliskiviseina ja keti ning tabalukuga lukustatud ukse ees.',
    },
    404: {
      mean: 'Sellel aadressil pole midagi.',
      when: 'Kirjaviga URL-is, kustutatud toode.',
      line: 'Siin pole kedagi. Otsi ise mujalt.',
      art: 'Ainult kahvatu punktiirjoonena joonistatud tuhkur seisab tühja uru kõrval; selgelt paistavad vaid ta uudishimulikud silmad.',
    },
    405: {
      mean: 'Server tunneb seda aadressi, aga ei luba seda meetodit.',
      when: 'DELETE saadeti endpointi, mis lubab ainult GET-i.',
      line: 'Mitte nii! Vaheta meetodit.',
      art: 'Uksehoidja mütsiga mäger seisab ukse juures sildiga „GET POST” ja peatab käpaga ümbriku „DELETE”, mis on punaselt läbi kriipsutatud.',
    },
    408: {
      mean: 'Klient saatis päringut liiga kaua ja server lõpetas ootamise.',
      when: 'Aeglane ühendus, takerdunud üleslaadimine.',
      line: 'Magasin sisse. Server loobus ootamast.',
      art: 'Laiskloom magab oksal rippudes, poolel haigutusel; tema all on lõpetamata kiri ja pastakas, kõrval liivakell.',
    },
    409: {
      mean: 'Päring on vastuolus ressursi praeguse olekuga.',
      when: 'Registreerimisel juba kasutusel olev e-post, versioonikonflikt muutmisel.',
      line: 'Mina olin siin esimene! Tagasi!',
      art: 'Kaks jonnakat kitse kitsal plangul on sarved kokku lukustanud, nende vahel suur säde; kumbki ei pääse mööda.',
    },
    413: {
      mean: 'Päringu sisu on lubatud piirist suurem.',
      when: 'Liiga suure faili üleslaadimine.',
      line: 'Liiga palju! Ei mahu!',
      art: 'Väike hiir surub hiiglaslikku juustuketast oma urgu; juust on kinni jäänud ja sein praguneb sildi „MAX 10 MB” all.',
    },
    415: {
      mean: 'Server ei toeta seda andmevormingut.',
      when: 'XML JSON-i asemel, vale Content-Type.',
      line: 'Äkk! Seda ma ei söö! Vaata, mis mulle meeldib.',
      art: 'Pudipõllega koaala pöörab end ära ja lükkab laualt taldriku „XML” karbiga, kallistades eukalüptilehte kirjaga „JSON”.',
    },
    418: {
      mean: 'Naljakood RFC 2324-st: teekann keeldub kohvi keetmast.',
      when: 'Lihavõttemunad API-des. Tore boonus tööintervjuul.',
      line: 'Olen teekann. Kohvi ei tule.',
      art: 'Portselanist teekannu kujuline ümar jõehobu auruab; kõrval tass kohvi ja kohvioad „kohvi ei tohi” sildi juures.',
    },
    422: {
      mean: 'Päring loeti läbi, aga andmed ei läbi valideerimist.',
      when: 'Tekst numbri asemel, negatiivne vanus, „email: banana“.',
      line: 'Lugesin. Aga vanus -5? Tõsiselt?',
      art: 'Ümarate prillidega rähn istub korralikul vormil: „name: Ann” on rohelise linnukesega, „age: -5” ja „email: banana” punaste ristidega.',
    },
    429: {
      mean: 'Liiga palju päringuid lühikese ajaga; rakendus päringupiirang.',
      when: 'Pausideta skript, vastuses Retry-After päis.',
      line: 'Stopp! Liiga palju. Lase hingata.',
      art: 'Higine hamster sprindib rattas, samal ajal lendab välja ümbrike voog; ratta all olev klamber pidurdab seda.',
    },
    500: {
      mean: 'Serveris läks midagi ootamatult katki.',
      when: 'Käsitlemata erand backendi koodis.',
      line: 'Asi pole sinus, asi on minus.',
      art: 'Väike ükssarvik paanitseb: lakk sasitud, higipiisad lendamas, ja ta järel lohiseb pikk sassis koodi saba.',
    },
    502: {
      mean: 'Lüüs või proksi saatis päringu edasi, kuid sai serverilt vigase vastuse.',
      when: 'Nginx kokku jooksnud backendi ees.',
      line: 'Tuli katkisena. Mina ainult annan edasi!',
      art: 'Papagoi kahe serveri vahelisel kaablil kisab arusaamatut sõnamulli; tema taga olev server suitseb punase hoiatustule all.',
    },
    503: {
      mean: 'Server on ajutiselt kättesaamatu: ülekoormus või hooldus.',
      when: 'Plaaniline hooldus, ülekoormatud server.',
      line: 'Remondi tõttu suletud. Tule hiljem.',
      art: 'Suur öömütsiga karu magab hubases koopas sildi „Closed for maintenance” ja mutrivõtme kõrval.',
    },
    504: {
      mean: 'Lüüs või proksi saatis päringu edasi, kuid ei saanud serverilt vastust.',
      when: 'Aeglane backend nginxi või CDN-i taga.',
      line: 'Ootasin ja ootasin. Serverist pole vastust.',
      art: 'Alligaator nõjatub stopperiga avatud aiaväravale ja ootab; pikk tühi rada viib pisikese serverini kaugel eemal.',
    },
  },
  // "What to test": short test cases, steps → expected result (RSP-11).
  qa: {
    102: [
      'Käivita pikk toiming (nt suure faili import või suure kausta kopeerimine) ja oota lehte puudutamata → leht ootab ja näitab tulemust, timeout-viga ei tule.',
      'Kui server peab saatma 102, korda pikka päringut terminalis käsuga curl -v → kõigepealt on näha 102 Processing ja seejärel lõplik olek, nt 200.',
    ],
    200: [
      'Salvesta kirje teadaolevate väärtustega, siis ava see (või loend, kus see on) → iga väli näitab täpselt seda, mis salvestati, midagi ei puudu ega ole üleliigset.',
      'Ava loend, kus pole veel midagi (nt uue konto tellimused) → sõbralik „Siin pole veel midagi“ ja olek 200, mitte vealeht.',
      'Saada vorm vigaste andmetega ja vaata Network vahekaarti → olek on 4xx, mitte 200 koos sisse peidetud veateatega.',
    ],
    201: [
      'Loo uus element (nt kommentaar või tellimus) ja ava loend → uus element on seal täpselt sisestatud väärtustega.',
      'Täida loomisvorm ja topeltklõpsa kiiresti „Saada“ → luuakse ainult üks element.',
      'Loo element, kopeeri selle link ja ava uuel vahekaardil → element avaneb.',
    ],
    204: [
      'Kustuta loendist element → see kaob kohe ilma veateateta ja ei tule pärast lehe värskendamist tagasi.',
      'Kopeeri elemendi link, kustuta element ja ava kopeeritud link → leht „ei leitud“ (404), mitte vana element.',
      'Ava kirje kahel brauseri vahekaardil. Kustuta see esimesel, siis proovi kustutada teisel → süsteem käsitleb seda viisakalt (nt „Elementi ei leitud“), serveri veata.',
    ],
    301: [
      'Ava vana URL, mis on kolinud (nt vana tootelink) → jõuad uuele lehele ja Network vahekaart näitab üht 301 hüpet, mitte ahelat.',
      'Ava vana URL lisatud parameetritega (nt ?page=2&sort=price) → uus leht avaneb samade parameetritega.',
      'Ava suvalise lehe http:// versioon → sind suunatakse https://-le olekuga 301, mitte 302 ega lehe koopiaga olekuga 200.',
    ],
    302: [
      'Logi välja, ava sisselogimist nõudev leht otselingiga ja logi sisse → jõuad sinna, kuhu nõuded ütlevad (tagasi sellele lehele või nt konto töölauale), mitte vea- või tühjale lehele.',
      'Leia sisselogimise URL-ist ümbersuunamise parameeter (nt ?next=/orders), asenda see välise saidiga (?next=https://example.com) ja logi sisse → jääd meie saidile.',
      'Saada vorm (nt kassas), siis vajuta kinnituslehel F5 → pole hoiatust „saada vorm uuesti“ ega teist tellimust.',
    ],
    304: [
      'Ava leht ja laadi see uuesti avatud Network vahekaardiga → muutmata pildid, skriptid ja stiilid tulevad tagasi kui 304.',
      'Muuda midagi nähtavat (nt toote nimi halduses) ja laadi leht tavaliselt uuesti → näha on uus väärtus, mitte vana vahemälust.',
      "Pärast deploy'd ava sait brauseris, mis on seal varem käinud, vahemälu tühjendamata → sait töötab vigadeta (vanad ja uued failid ei segune) ja uus versioon ilmub kohe või lubatud vahemäluaja jooksul.",
    ],
    400: [
      'Saada katkine JSON või jäta kohustuslik väli välja → olek 400, mitte 500.',
      'Saada sama katkine request ja loe veateadet → see ütleb, mis täpselt valesti on (milline väli, milline vorming).',
      "Vaata kogu veavastust → seal pole stack trace'i, failiteid ega SQL-i.",
    ],
    401: [
      'Logi välja ja ava privaatne leht (või kutsu selle API-t) otselingiga → saad sisselogimislehe või oleku 401, mitte sisu.',
      'Logi sisse, oota, kuni seanss aegub (või kustuta seansi küpsis), siis klõpsa midagi → sul palutakse uuesti sisse logida ja pärast sisselogimist saab jätkata.',
      'Logi välja, vajuta brauseris Tagasi ja proovi vanal lehel mõnda toimingut → ligipääsu pole, palutakse sisse logida.',
    ],
    403: [
      'Logi sisse tavakasutajana ja ava halduse URL otselingiga (nt /admin) → halduslehte ei avane (ligipääsu pole, sisselogimisleht või 404, nagu nõuded ütlevad).',
      'Logi sisse kasutajana A, ava üks oma tellimustest ja muuda URL-is id kasutaja B tellimuse omaks → B tellimust ei näidata.',
      'Kopeeri adminina DevToolsist ainult adminile lubatud toimingu request; saada tavakasutajana sama request → olek 403, midagi ei muutu.',
    ],
    404: [
      'Ava kirjaveaga URL (nt /prodcts) → sõbralik 404-leht koos teega tagasi (menüü, otsing või link avalehele).',
      'Ava element ja muuda URL-is selle id olematuks (nt 999999) → 404-leht, mitte serveri viga.',
      'Ava olematu leht avatud Network vahekaardiga → olek on päriselt 404, mitte 200 („soft 404“).',
    ],
    405: [
      'Saada DELETE endpointi, mis ainult loeb andmeid (nt avalik nimekiri) → olek 405, midagi ei kustutata.',
      'Vaata selle 405 vastuse päiseid → seal on Allow päis lubatud meetodite loendiga.',
      'Proovi endpointil iga toetamata meetodit → alati 405, mitte kunagi 404 ega 500.',
    ],
    408: [
      'Sea DevToolsis võrk Slow 3G peale ja saada suur vorm või lae üles suur fail → mõne aja pärast ilmub selge timeout-teade, mitte lõputu laadimisring.',
      'Pärast timeout-teadet pane võrk tavaliseks tagasi ja proovi uuesti → töötab ja sisestatud andmed on vormis alles.',
    ],
    409: [
      'Registreeru e-postiga, millel on juba konto → uut kontot ei looda ja teade on selline, nagu nõuded ütlevad (otse „See e-post on juba kasutusel“ või neutraalne „Vaata oma postkasti“).',
      'Ava sama kirje kahel vahekaardil. Muuda ja salvesta see esimesel, siis muuda ja salvesta teisel → teine salvestus hoiatab konflikti eest, mitte ei kirjuta vaikselt esimest muudatust üle.',
      'Loe konfliktiteadet → see ütleb, millega täpselt konflikt on (milline väli või milline versioon).',
    ],
    413: [
      'Leia üleslaadimise piir (nt 10 MB) ja lae üles failid veidi alla, täpselt piiril ja veidi üle → käitumine piiril vastab nõuetele (≤ või <) ja kõik suurem lükatakse tagasi.',
      'Võrdle üleslaadimisvälja juures olevat piiri suurusega, mis tegelikult tagasi lükatakse → need klapivad.',
      'Lae üles selgelt liiga suur fail → selge teade lubatud suurusega, mitte katkenud ühendus ega lõputu üleslaadimine.',
    ],
    415: [
      'Saada korrektne JSON päisega Content-Type: text/plain → olek 415, mitte 500.',
      "Saada samad andmed XML-i või form-data'na endpointi, mis võtab ainult JSON-it → olek 415 ja teade, millist vormingut oodatakse.",
    ],
    418: [
      'Kui tootes on lihavõttemuna (nt /teapot), kutsu see välja ja siis mõni päris endpoint → päris endpointid töötavad tavapäraselt.',
      'Kontrolli pärast lihavõttemuna väljakutset monitooringut ja hoiatusi → tundmatu vea kohta häiret pole.',
    ],
    422: [
      'Sisesta vanuse väljale -5 (või vigane e-post: „banana“, „anna@“, „@mail.com“, „anna@@mail.com“, „anna k@mail.com“) ja saada → veateade otse selle välja all ja vormi ei saadeta.',
      'Täida mitu välja vigaste ja ülejäänud korrektsete väärtustega ning saada → kõik vead näidatakse korraga ja korrektsed väärtused jäävad alles.',
      'Proovi piirväärtusi ükshaaval: tühi kohustuslik väli, maksimaalne pikkus + 1 märk, sünnikuupäev tulevikus, 29. veebruar mitteliigaastal → igaüks lükatakse selge põhjusega tagasi.',
    ],
    429: [
      'Leia väljakuulutatud piirang (dokumentatsioon, vastuse päis või küsi arendajalt), nt 5 sisselogimiskatset minutis; tee täpselt nii palju katseid ja siis veel üks → blokeeritakse ainult see üleliigne.',
      'Kui blokeerimisaeg on läbi, proovi uuesti → töötab jälle.',
      'Jõua piirini kasutajana A, siis proovi kohe kasutajana B teises brauseris → kasutajat B ei tohiks blokeerida.',
    ],
    500: [
      "Eemalda DevToolsis (Elements vahekaart) väljalt maxlength, required või pattern ja saada vorm ootamatute andmetega: emoji, tekst ühe märgi võrra üle backendi või andmebaasi piiri, <script>, ' OR 1=1 → 500 ei tule: kas tavaline tulemus või valideerimisviga.",
      'Kui vorm kontrollib andmeid JavaScriptiga, saada samad andmed vormist mööda otse serverisse → jälle pole 500.',
      'Kui 500 siiski juhtub, vaata lehte → kasutajale mõeldud teade ilma tehnilise infota (nt „Midagi läks valesti, proovi uuesti“).',
      'Pärast 500 vaata logisid või monitooringut → viga on seal koos aja, URL-i ja requesti üksikasjadega.',
    ],
    502: [
      'Peata testkeskkonnas backendi teenus ja ava sait → sõbralik vealeht, mitte toores nginxi või proksi leht.',
      'Loe seda vealehte ja selle vastust → sisemisi IP-aadresse, hostinimesid ega serveriversioone pole.',
      'Käivita backend uuesti ja laadi sait uuesti → töötab ilma lisasammudeta.',
    ],
    503: [
      'Lülita sisse plaanilise hoolduse režiim (või ava sait deploy ajal) → hooldusleht oodatava tagasituleku ajaga, mitte katkine paigutus.',
      'Ava hooldusleht avatud Network vahekaardiga → olek 503, mitte 200.',
      'Jälgi koormustesti ajal vastuseid koormuse kasvades → ülekoormuse korral saab osa requeste 503, aga sait ei kuku täielikult kokku ja taastub, kui koormus langeb.',
    ],
    504: [
      "Käivita aeglaseim toiming, mille leiad (nt aastaaruanne või täielik eksport) → pärast timeout'i ilmub selge teade, mitte lõputu laadimisring.",
      'Käivita väga pikk toiming ja lahku lehelt → see jätkub taustal ja saad teavituse (või valmis faili), kui see on valmis.',
      'Pärast timeout-teadet vajuta „Proovi uuesti“ → toiming algab uuesti ilma filtreid või andmeid uuesti sisestamata.',
    ],
  },
  // Traps: title, rule and the situations to sort, in the order of data/http/traps.js (the answers live there).
  traps: {
    '401-403': {
      title: 'Whoowl või Nopelican?',
      rule: '401: näita, kes sa oled, ja saad sisse. 403: teame, kes sa oled, ja ikkagi ei.',
      s: [
        'Token on aegunud.',
        'Sisseloginud kasutaja kustutab kellegi teise tellimuse.',
        'Requestil pole Authorization päist.',
        'Tavakasutaja avab /admin.',
      ],
    },
    '301-302': {
      title: 'Relocrab või Brbat?',
      rule: '301: kolis jäädavalt. 302: ajutiselt mujal, vana aadress on endiselt õige.',
      s: [
        'Sait kolis jäädavalt uuele domeenile.',
        'Pärast sisselogimist suunatakse sind tagasi eelmisele lehele.',
        'Kõik http-aadressid viivad nüüd jäädavalt https-ile.',
        'Allahindluse ajal suunab avaleht kampaanialehele.',
      ],
    },
    '200-201-204': {
      title: 'Okayak, Buildbeaver või Nullwing?',
      rule: '200: siin on tulemus. 201: loodi midagi uut. 204: tehtud, pole midagi näidata.',
      s: [
        'GET /orders tagastas tellimuste loendi.',
        'POST /orders lõi uue tellimuse.',
        'DELETE /orders/42 õnnestus ilma sisuta.',
      ],
    },
    '408-503': {
      title: 'Slowth või Hibearnate?',
      rule: '408: sina, klient, oled liiga aeglane. 503: server magab.',
      s: ['Klient hakkas suurt faili üles laadima ja jäi toppama.', 'Serveris käib plaaniline hooldus.'],
    },
    '500-502': {
      title: 'Panicorn või Parroxy?',
      rule: '500: server ise läks katki. 502: proksi saatis päringu edasi ja sai serverilt prügi.',
      s: ['Käsitlemata erand backendi koodis.', 'Nginx ei saanud backendilt korrektset vastust.'],
    },
    '429-503': {
      title: 'Spamster või Hibearnate?',
      rule: '429: sinult tuleb liiga palju requeste. 503: server on maas kõigi jaoks.',
      s: ['Sinu skript saadab tuhat requesti sekundis.', 'Server on ülekoormatud ega vasta kellelegi.'],
    },
    '400-404': {
      title: 'Garblin või Nowherret?',
      rule: '400: requesti ei saa lugeda. 404: loeti läbi, aga seal pole midagi.',
      s: ['JSON-is puudub sulgev looksulg.', 'GET /users/99999, aga sellist kasutajat pole.'],
    },
    '404-405': {
      title: 'Nowherret või Verbadger?',
      rule: '404: sellel aadressil ei ela keegi. 405: aadress on olemas, aga seda meetodit siin ei võeta vastu.',
      s: [
        'DELETE /products, kuigi tooteloend on ainult lugemiseks.',
        'GET /prodcts kirjaveaga aadressis.',
        'PUT aadressile /login, mis võtab vastu ainult POST-i.',
        'GET /orders/777 kustutatud tellimuse kohta.',
      ],
    },
    '409-422': {
      title: 'Clashgoat või Nitpecker?',
      rule: '409: andmed on korras, aga põrkuvad olemasolevaga. 422: andmetel endil pole mõtet.',
      s: [
        'Registreerumine juba kasutusel oleva e-postiga.',
        'Registreerumine e-postiga „banana“.',
        'Kaks inimest muudavad sama kirjet ja teine muudatus põhineb aegunud versioonil.',
        'Vanuse väljal on −5.',
      ],
    },
    '400-422': {
      title: 'Garblin või Nitpecker?',
      rule: '400: requesti ei saa isegi lugeda. 422: see loeti läbi, aga väärtustel pole mõtet. 400 on üldine kliendi viga: kui sobib täpsem kood, kasutab server seda.',
      s: [
        'JSON-is on sulgemata jutumärk ja parser kukub läbi.',
        'JSON on korrektne, aga sünnikuupäev on tulevikus.',
        'Requesti sisu on poolelt katkenud.',
        'Tellimus −3 tükile.',
      ],
    },
    '400-415': {
      title: 'Garblin või Pickoala?',
      rule: '400: vorming on õige, aga request on katki. 415: server ei võta seda vormingut üldse vastu. 400 on üldine kliendi viga: kui sobib täpsem kood, kasutab server seda.',
      s: [
        'Content-Type: application/xml endpointi, mis võtab ainult JSON-it.',
        'Content-Type: application/json, aga sisu on katkine JSON.',
        'Avatar laaditakse üles .exe-na .png asemel.',
        'JSON-is on pärast viimast välja koma.',
      ],
    },
    '502-504': {
      title: 'Parroxy või Waitgator?',
      rule: '502: proksi saatis päringu edasi ja sai serverilt prügi. 504: ta ei saanudki serverilt vastust.',
      s: [
        'Nginx sai backendilt vigase vastuse.',
        'Backend koostab aruannet 2 minutit, aga proksi ootab ainult 60 sekundit.',
        'Backend taaskäivitub ja katkestab ühenduse keset vastust.',
        'Andmebaas hangus, seega backend ei vastanud lüüsile kunagi.',
      ],
    },
    '408-504': {
      title: 'Slowth või Waitgator?',
      rule: '408: aeglane klient; server lõpetas requesti ootamise. 504: aeglane server lüüsi taga; lüüs lõpetas vastuse ootamise.',
      s: [
        'Nõrga mobiilse andmesidega telefon hakkab vormi saatma ja request jääb poolel teel toppama.',
        'CDN ei saanud sinu serverilt õigeks ajaks vastust.',
        'Klient avas ühenduse ega saada midagi.',
        'Proksi ootas makseteenuse mikroteenust, mis vaikib.',
      ],
    },
  },
  // Saidi päis ja jalus (RSP-156): samad loomaaia igal lehel.
  site: {
    home: 'Avaleht', // breadcrumbs, first level (RSP-234)
    crumbs: 'Leivapururada', // breadcrumbs landmark name
    git: 'Git', // breadcrumbs, the git rubric
    nav: 'Saidi menüü',
    langHint: {
      label: 'Saidi keel',
      text: 'Mnemozoo on ka eesti keeles.',
      open: 'Ava',
      close: 'Sulge',
    },
    map: 'Kaart',
    about: 'Projektist',
    foot: 'Originaalsed tegelased ja tekstid; olekute nimed IANA registri järgi.',
    news: 'Mis on uut', // footer and "How to use" link to the What's new page (RSP-145)
    contact: 'Viga? Tagasiside?', // footer mail link (RSP-139, RSP-147)
    mail: 'e-post', // screen-reader note after the footer mail link
    page: 'Leht', // first line of the feedback mail: "Leht: <address>"
    ext: 'väline sait', // screen-reader note after LinkedIn and GitHub in the footer
  },
  // "What's new" page /<lang>/news/ (RSP-145): page texts; entries in the order of data/news.js, items in the
  // order of its kinds. Plain language, what the visitor gets, no ticket numbers.
  news: {
    title: 'Mis on uut · Mnemozoo',
    h1: 'Mis on uut',
    lead: 'Mis Mnemozoos muutus, uuemad eespool.',
    kinds: { new: 'Uus', improved: 'Täiustatud', fixed: 'Parandatud' },
    bug: 'Näed viga? Kirjuta loomatalitajale', // link under every entry: mail about a mistake in it (RSP-230, Maryna 2026-11-29)
    bugSubject: (t) => `Viga väljalaskes „${t}“`, // subject of that mail; t = the entry's title
    reported: 'Aitäh vihje eest!', // mark on a news item reported by a visitor (RSP-238)
    entries: {
      'small-fixes': {
        title: 'Väikesed parandused',
        items: [
          'Olukorrad Lõksudes on iga kord uues järjekorras, nii et muster ei reeda enam vastuseid.',
          'Harjutamises on koodirühma sümbol nüüd pildi alumises vasakus nurgas.',
        ],
      },
      'git-open': {
        title: 'Kõik git-kaardid on avatud',
        line: 'Advent on läbi: 25 git-käsku on nüüd ühel lehel.',
        items: [
          'Kaarte saab järjestada protsessi, tähestiku või rühmade järgi.',
          'Rühmad on lahti seletatud, nt „Pööning: commitid, harud ja sildid“.',
        ],
      },
      'test-algebra': {
        title: 'Testimise algebra',
        line: 'Uus rubriik Laboris. Esimene ülesanne: „Buss, mida polnud“.',
        items: ['Neli testimise taset ühel päris reisil. Lahenda, milline on milline.'],
      },
      pebbles: {
        title: 'Kivikesed ja parandused',
        items: [
          'Külaliste mnemoonikate välimus.',
          'Link „Proovi“ on kõigil kaartidel, mida saab curli karussellil harjutada.',
          'Ekraanilugeja teatab režiimi vahetusest Harjutamises.',
        ],
      },
      guests: {
        title: 'Külalisnäitus',
        line: 'Teiste autorite mnemoonikad ja heuristikad, mida ma armastan, elavad nüüd loomaaias.',
        items: [
          'SPIES, SFDIPOT ja SPIFFy, igaüks koos lahtiseletuse, autori ja lingiga algallikale.',
          'Igaühega on kaasas testitud prompt või valmis oskus tehisintellekti assistendile, proovitud Mnemozoo enda peal.',
        ],
      },
      playground: {
        title: 'Mänguväljak',
        line: 'Loomaaia uus mänguala, meie „liivakast“. Alustame curlist.',
        items: [
          'curli karussell: kopeeri request brauserist, muuda seda terminalis ja saa serverilt 11 erinevat vastust, 301-st 429-ni.',
          'Kaartidel on „Mida testida“ punktidel, mida saab harjutada, nüüd link „Proovi“ karusselli juurde.',
          'DevToolsi link kaartidel viib just sinu brauseri dokumentatsioonini.',
        ],
      },
      breadcrumbs: {
        title: 'Leivapururada',
        line: 'Alati on näha, kus sa saidil oled, ja saad astuda sammu tagasi.',
        items: [
          'Leivapururada igal lehel: Avaleht › Git › git status.',
          'Kaart git status selgitab lühimärke M, A, ?? ja U, ning „jne“ viib dokumentatsioonis täieliku loendini.',
        ],
      },
      'git-fixes': {
        title: 'Git-kaartide parandused',
        line: 'Kaks pisiasja, mis segasid git-kaartide lugemist.',
        items: [
          'Laial ekraanil ei libise „Dokumentatsioon“ kerimisel enam git-kaardi peale.',
          '„Sageli aetakse segi“ ei ava enam käske, mille advendipäev pole veel kätte jõudnud.',
        ],
      },
      lab: {
        title: 'Labor',
        line: 'Enda jaoks loodud mnemoonikad.',
        items: [
          '„Testimine ringiratast“: BVT, smoke, sanity, regressioon ja kordustest ühel tooteringil.',
          '„Dokumentatsioon“ git-kaartidel on nüüd kõikjal sama suuruse ja ühe kirjatüübiga, ka Macis.',
          'Labor ja külalisnäitus on nüüd avalehe loomaaia kaardil.',
        ],
      },
      'git-launch': {
        title: 'Git avab uksed',
        line: 'Advent on alanud: 1.–25. detsembrini avaneb iga päev uus git-käsk, mida selgitab koduelu stseen.',
        items: [
          'Advendisein: uks avaneb oma päeval, vahelejäänud päevi saab samuti avada ja sein mäletab avatuid.',
          'Igal käsul on assotsiatiivne illustratsioon: koduelu stseen, kus sageli annab vihje väike loom.',
          'Iga käsu leht: mida see teeb, kasulikud parameetrid täiskäskudena ja igaühe juurde koduelu selgitus.',
          'Ohtlikel käskudel on märk „!“ ja kast „Ettevaatust“: kuidas tehtut mitte kaotada.',
          '„Dokumentatsioon“ igal kaardil: käsk git help jaoks ja link käsiraamatule git-scm.com-is.',
          'Kaardi all on naaberpäevade ringid, nii et seinale tagasi minna pole vaja.',
        ],
      },
      'site-look': {
        title: 'Saidi uus välimus',
        line: 'Saiti on lihtsam lugeda ja vigadest saab teada anda igast uudisest.',
        items: [
          'Suurem kiri, ühtlased vahed ja soojad värvid kogu saidil.',
          'Iga uudise all on link vea teatamiseks. Emakeelsete kõnelejate vihjed on väga oodatud.',
        ],
      },
      'advent-preview': {
        title: 'Git kolib sisse',
        line: 'Git Mnemozoos: alates 1. detsembrist iga päev uus käsk, mida selgitab kodune stseen.',
        items: [
          'Advendisein: 25 ust, esimene avaneb 1. detsembril.',
          'Git-käskude rühmadel on ikoonid, mitte ainult värv.',
          'Keeleta aadressid avavad kohe ingliskeelse lehe ja pakuvad vahetada sinu keelele.',
        ],
      },
      'footer-news': {
        title: 'Jalus ja uudised',
        line: 'Nüüd on lihtne meile kirjutada ja näha, mis saidil muutus.',
        items: [
          'Nüüd saad jaluses oleva lingi kaudu tagasisidet jätta või veast teatada.',
          'Kõik saidi muudatused on nüüd koos ühel lehel — siin.',
          'Lingid LinkedInile ja GitHubile on nüüd iga lehe allosas.',
        ],
      },
      visitors: {
        title: 'Külastajad',
        line: 'Sait mäletab sinu keelt ja avaneb telefonis kiiremini.',
        items: [
          'Sait avaneb keeles, mille valisid viimati.',
          'Telefonis ilmuvad lehed kiiremini.',
          'Loendame külastusi ilma küpsisteta ega jälgi sind.',
        ],
      },
    },
  },
  // Labor /<lang>/lab/ (RSP-209) ja „Testimine ringiratast" /<lang>/lab/geometry/circles/ (RSP-211). Mustand.
  lab: {
    title: 'Labor · Mnemozoo',
    description: 'Minu enda mnemoonikad ja skeemid testijatele: testiliigid ühel tooteringil ja muud.',
    sign: 'Omad meetodid',
    h1: 'Labor',
    name: 'Labor',
    toGuests: 'Teiste autorite mnemoonikad on külalisnäitusel.',
    toGuestsGo: 'Külalisnäitusele →',
    geometry: {
      title: 'Testimise geomeetria · Labor · Mnemozoo',
      name: 'Testimise geomeetria',
      short: 'Geomeetria', // the rubric's heading on the Lab page (review 10); its own page keeps the full name
      description: 'Testiliigid kujunditena: millist osa tootest me kontrollime ja kui sügavalt.',
    },
    circles: {
      title: 'Testimine ringiratast · Labor · Mnemozoo',
      description: 'BVT, smoke, sanity, regressioon, korduvtest ja tavaline teisipäev ühel tooteringil.',
      name: 'Testimine ringiratast',
      crumb: 'Ringiratast',
      card: 'BVT, smoke, sanity, regressioon, korduvtest ja tavaline teisipäev ühel tooteringil.',
      go: 'Vaata ringi →',
      lead: 'Proovime ringidel näidata, kuidas testiliigid erinevad. Diagramm on lihtsustatud: sellel on kuus liiki, mitte kõik. Aga kontrolli, kas see klapib sinu kogemusega.',
      howTitle: 'Kuidas ringi lugeda',
      legend: {
        core: 'kriitiline funktsionaalsus',
        build: 'build (paigaldus)',
        new: 'uus funktsionaalsus',
        bug: 'parandatud viga',
        shallow: 'pinnapealselt',
        deep: 'sügavuti',
        either: 'testimise sügavus sõltub sellest, kui oluline on funktsionaalsus',
      },
      panelsLabel: 'Kuus testiliiki',
      panels: {
        bvt: {
          name: 'BVT',
          caption: 'build elab',
          line: 'Viirutatud on ainult keskpunkt: kontrollime, et build on paigaldatud ja käivitub. Funktsionaalsust veel ei puuduta.',
          alt: 'Viirutatud on ainult lilla keskpunkt.',
        },
        smoke: {
          name: 'Smoke',
          caption: 'kriitiline, pinnapealselt',
          line: 'Kriitiline funktsionaalsus on viirutatud: läbime kõik peamised stsenaariumid, kuid mitte sügavuti. Kas seda buildi saab üldse testida?',
          alt: 'Sisemine ring on viirutatud, keskpunkt mitte.',
        },
        sanity: {
          name: 'Sanity',
          caption: 'lõige kriitiliseni',
          line: 'Õhuke täidetud kiil: üks tee läbi uue funktsionaalsuse kuni kriitilise funktsionaalsuseni välja. Kas muudatust tasub edasi testida?',
          alt: 'Õhuke täidetud kiil uuest sektorist läbi kriitilise funktsionaalsuse keskpunktini.',
        },
        regression: {
          name: 'Regressioon',
          caption: 'vana jääb terveks',
          line: 'Kõik vana on triibuline: kontrollime, et muudatus ei rikkunud midagi. Pinnapealselt või sügavuti, sõltuvalt riskist.',
          alt: 'Kogu ring on triibuline, välja arvatud uus sektor ja keskpunkt.',
        },
        retest: {
          name: 'Korduvtest',
          aka: '(confirmation testing)',
          caption: 'ainult see viga',
          line: 'Täidetud on ainult rõngas vea ümber: kontrollime, et parandati just see viga, ja mitte midagi selle ümber.',
          alt: 'Ainult täidetud rõngas vea ümber.',
        },
        tuesday: {
          name: 'Tavaline teisipäev',
          caption: 'kõik koos',
          line: 'Build on viirutatud, uus täidetud kuni kriitilise funktsionaalsuseni, vana triibuline, lisaks korduvtesti rõngas: nii näeb välja uue funktsionaalsuse ja parandatud veaga väljalaske testimine.',
          alt: 'Viirutatud keskpunkt, uus sektor täidetud kuni keskpunktini, ülejäänu triibuline, täidetud rõngas vea ümber.',
        },
      },
      istqbTitle: 'Kuidas ISTQB seda nimetab',
      istqb:
        'ISTQB sõnastikus on sanity test smoke testi sünonüüm. Praktikas eristatakse neid sageli: smoke on lai ja pinnapealne, sanity kitsas ja sügav. Sellel lehel on näidatud praktiline tähendus. Korduvtesti nimetab ISTQB confirmation testing.',
    },
    algebra: {
      title: 'Testimise algebra · Labor · Mnemozoo',
      name: 'Testimise algebra',
      short: 'Algebra',
      description: 'Testimine kui tekstülesanded: punktist A punkti B, tundmatutega, mis tuleb lahendada.',
    },
    bus: {
      title: 'Buss, mida polnud: testimise tasemed · Labor · Mnemozoo',
      description:
        'Testimise tasemed ühel päris sõidul: mida kontrollivad ühik-, integratsiooni-, süsteemi- ja vastuvõtutestimine ning millist taset milleks kasutada.',
      name: 'Buss, mida polnud',
      crumb: 'Buss, mida polnud',
      card: 'Ühik-, integratsiooni-, süsteemi- ja vastuvõtutestimine ühel päris sõidul: lahenda tasemed A–D.',
      go: 'Lahenda tasemed →',
      lead: 'Laupäev, Høje Taastrup. Äpp lubab: rong saabub kell 12:25, 5 minutit jalgsi, buss väljub kell 12:28, teel kokku 27 minutit. Kõlab hästi, kuni sa arvutama ei hakka.\nEkraanil on neli tundmatut testimise taset: A, B, C ja D.\nLahenda, milline on milline.',
      art: {
        screenAlt:
          'Äpi marsruudiekraan: rong RE Høje Taastrupi kell 12:25, 5 minutit jalgsi, buss 115 kell 12:28 sõiduplaani järgi, ka kell 13:28; 27 minutit, saabumine 12:35. A ümbritseb kogu ekraani, C üksikuid kellaaegu, D ühendab rongi saabumise ja bussi väljumise.',
        stopAlt: 'B ümbritseb peatust: inimene ootab 115 sildi all ja päris buss tuleb kell 12:44.',
        train: 'rong RE, 2 peatust',
        min: 'min',
        walk: 'jalgsi, 300 m',
        scheduled: 'Sõiduplaani järgi',
        also: 'Ka kell 13:28',
        arrival: 'saabub 12:35',
      },
      quizLabel: 'Tundmatud tasemed A–D',
      question: (letter) => `Tase ${letter} = ?`,
      options: (letter) => `Tase ${letter}`,
      answers: 'Vastused',
      right: (name) => `Jah: ${name}.`,
      wrong: (name) => `Ei, mitte ${name}. Proovi uuesti.`,
      showAll: 'Näita kõiki vastuseid',
      hideAll: 'Peida vastused',
      more: 'Lahtiharutus: testimise tasemed, mida igaüks näeb ja kuidas valida',
      levels: {
        unit: 'Ühik',
        integration: 'Integratsioon',
        system: 'Süsteem',
        acceptance: 'Vastuvõtt',
      },
      why: {
        A: 'Kogu marsruut päringust vastuseni: 27 minutit, saabumine 12:35, märge „Sõiduplaani järgi“. Kogu toodet kontrollitakse nõuete vastu.',
        B: 'Inimene peatuses ja buss tuleb kell 12:44. Kas inimene jõudis õigeks ajaks? Ei: buss tuli 16 minutit hiljem.',
        C: 'Iga arv eraldi: 12:25, 5 min, 12:28. Ja iga arv on õige.',
        D: 'Liitekoht rongi ja bussi vahel: 12:25 + 5 min = 12:30, aga buss väljub kell 12:28. Ümberistumine miinus kaks minutit.',
      },
      misses: 'Mida ei näe:',
      sections: {
        unit: {
          h: 'Ühiktestimine (unit testing): iga arv eraldi',
          p: 'Kontrollime üht funktsiooni isoleeritult.',
          items: [
            ['walkTime(300 m)', '5 min ✓'],
            ['getDeparture(115, Høje Taastrup St.)', '12:28 ✓'],
            ['getArrival(RE, Høje Taastrup)', '12:25 ✓'],
          ],
          after: [],
          misses: ['mis juhtub, kui need funktsioonid kohtuvad.'],
        },
        integration: {
          h: 'Integratsioonitestimine (integration testing): arvud koos',
          p: 'Kontrollime, kuidas osad oma tulemust üksteisele edasi annavad.',
          items: ['saabumine 12:25 + 5 min jalgsi = 12:30', 'buss kell 12:28'],
          after: [
            'Ümberistumine miinus kaks minutit. Test, mis selle kinni püüaks: „marsruuti ei pakuta, kui saabumine + ümberistumine + varu > väljumine“.',
          ],
          misses: ['kas kogu marsruut on õigesti näidatud: sõiduaeg, saabumine, märked.'],
        },
        system: {
          h: 'Süsteemitestimine (system testing): kogu marsruut',
          p: 'Kontrollime kogu äppi, päringust vastuseni, nõuete vastu.',
          items: [
            'marsruut on näidatud tervikuna: 27 min, saabumine 12:35',
            'bussi juures on „Sõiduplaani järgi“: reaalajas andmeid pole ja äpp ütleb seda',
          ],
          after: ['Test: „ilma reaalajas andmeteta on ajad märgitud sõiduplaanijärgseks“.'],
          misses: ['kas nõuded arvestavad, et buss võib hilineda.'],
        },
        acceptance: {
          h: 'Vastuvõtutestimine (acceptance testing): inimene peatuses',
          p: 'Kontrollime, kas toode lahendab inimese probleemi, mitte ainult kas see vastab spetsifikatsioonile.',
          items: [],
          after: [
            'Vastuvõtukriteerium „reisija, kes sõidab marsruudi järgi, jõuab õigeks ajaks“ ei ole täidetud: buss tuli 16 minutit hiljem. Hilinemine ei sõltu äpist, seepärast näeb seda ainult seire, mis võrdleb plaanitud väljumisi tegelikega.',
          ],
          misses: [],
        },
      },
      decideTitle: 'Testimise tasemed: kuhu vaadata ja millist taset milleks kasutada',
      decideRows: {
        question: 'Mida tahan kontrollida',
        object: 'Mida testitakse',
        real: 'Päris / Dekoratsioon (stubid, mockid)',
        basis: 'Mille vastu kontrollitakse',
        who: 'Kes',
        when: 'Millal: SDLC faas',
        trip: 'Meie sõidul',
      },
      decide: {
        unit: {
          question:
            'Kas *üks* reegel või arvutus töötab iseenesest õigesti? (Näiteks: mitu minutit kulub 300 m kõndimiseks.)',
          object: 'üks funktsioon või klass, kõik muu asendatud stubidega',
          real: 'Päris on üks funktsioon. Dekoratsioon: kõik muu, ka sõiduplaan.',
          basis: 'kood ja arendaja kavatsus: mida funktsioon antud sisendi korral tagastab',
          who: 'arendajad, koodi kirjutamise ajal',
          when: 'Arendus. Arendaja kirjutab testi koos koodiga ja käivitab selle lokaalselt ning CI-s iga pushi järel. Tulemus sekunditega.',
          trip: '12:25, 5 min ja 12:28 eraldi: iga arv on õige, testid on rohelised',
        },
        integration: {
          question: 'Kas *osad annavad üksteisele* õiged andmed: vormingu, ühikud, aja?',
          object: 'liitekoht: kuidas üks osa annab oma tulemuse teisele, ka välisele teenusepakkujale',
          real: 'Päris on rong ja buss koos. Dekoratsioon: sõiduplaani pakkuja (salvestatud vastus).',
          basis: 'kokkulepe (leping) osade vahel: vorming, ühikud, aeg, reeglid',
          who: 'arendajad koos QA-ga',
          when: 'Arendus ja build, seejärel testimine. Moodulite liitekohti kontrollitakse CI-s pull requesti juures, enne liitmist. Testkeskkonnas (internal test) jooksevad integratsioonitestid süsteemitestide kõrval: seal kontrollitakse liitekohti, mis paistavad alles kokkupandud tootes, oma teenuste vahel ja võõraste süsteemidega, nagu sõiduplaani andmevoog.',
          trip: '12:25 + 5 min = 12:30, aga buss väljub kell 12:28: ümberistumine miinus kaks minutit',
        },
        system: {
          question: 'Kas kogu äpp, päringust vastuseni, teeb seda, mis on kirjas *nõuetes*?',
          object: 'kogu äpp päringust vastuseni, nii nagu kasutaja seda näeb',
          real: 'Päris on kogu äpp. Dekoratsioon: ainult reaalajas andmed.',
          basis: 'toote nõuded ja spetsifikatsioon',
          who: 'QA (testijad)',
          when: 'Testimisfaas. Uus funktsioon paigaldatakse testkeskkonda (internal test, staging) koos kogu tootega. Testija kontrollib funktsiooni nõuete vastu ja seda, et see ei lõhkunud midagi enda ümber. Enne väljalaset käiakse kogu toode uuesti läbi (regressioon).',
          trip: 'marsruut on näidatud tervikuna: 27 min, saabumine 12:35 ja märge „Sõiduplaani järgi“',
        },
        acceptance: {
          question: 'Kas inimene tegelikult *jõuab oma eesmärgini päris maailmas*?',
          object: 'kas toode lahendab inimese probleemi päris maailmas',
          real: 'Päris on kõik, ka buss teel. Dekoratsiooni pole.',
          basis: 'vastuvõtukriteerium: „kes sõidab marsruudi järgi, jõuab õigeks ajaks“',
          who: 'toode ja kasutajad; pärast väljalaset seire',
          when: 'Vastuvõtt enne väljalaset (UAT, beeta päris inimestega), seejärel hooldus: seire ja tagasiside tootmiskeskkonnast.',
          trip: 'inimene peatuses ja buss tuleb kell 12:44',
        },
      },
      moral: 'Rohelised ühiktestid ei tähenda veel „toode töötab“ ja „töötab“ ei tähenda veel „töötab nii, nagu peab“.',
      debugTitle: 'Debugime?',
      debugIntro: 'Sama sõit, neli uut viga. Millisel tasemel leitakse igaüks neist?',
      debugLabel: 'Neli uut viga',
      debugNext: '4/4. Debugime? ↓',
      debug: {
        walk: [
          'Jalgsi',
          '`walkTime(300 m)` tagastab 50 minutit.',
          'Viga ühe funktsiooni sees: jagatakse 6-ga, mitte 60-ga.',
        ],
        tz: [
          'Ajavööndid',
          'Rongi saabumine tuleb UTC-s, bussi väljumine kohaliku aja järgi. Äpp arvutab 11:25 + 5 = 11:30 ja pakub kella 12:28 bussi mugava ümberistumisena.',
          'Iga osa on õige, aga liitekohas segunevad ajaühikud.',
        ],
        label: [
          'Märge',
          'Kõik ajad on õiged, aga märget „Sõiduplaani järgi“ pole, kuigi ka reaalajas andmeid pole.',
          'Lahknevus nõudest, mis paistab välja ainult kogu tootes.',
        ],
        live: [
          'Reaalajas',
          'Äpp näitab bussi reaalajas kell 12:31, aga see tuleb kell 12:44.',
          'Kood on saadud andmete suhtes õige, aga inimene ei jõua ikkagi õigel ajal kohale. Tasub kontrollida ka lepingut: kui värsked on reaalajas andmed.',
        ],
      },
      seriousTitle: 'Ja nüüd natuke tõsisemalt',
      serious: [
        [
          'Reegel, mida keegi kirja ei pannud',
          'Minimaalne ümberistumisaeg on ärireegel. Meie äpis pole see kuskil kirjas. Seepärast on kõik ühiktestid rohelised, ja ka testid, mille AI sellele koodile genereeriks, on rohelised: need kontrollivad koodi koodi enda, mitte reegli vastu. Reeglit, mis on ainult kellegi peas, ei püüa kinni ükski tase. Kõigepealt tuleb see kirja panna: *saabumine + ümberistumine + varu ≤ väljumine*. Mitu minutit varu, otsustab toode, mitte test.',
        ],
        [
          'Invariant näite asemel',
          'Näitepõhine test kontrollib üht ümberistumist: 12:25 + 5 > 12:28. Invariant kontrollib igaüht. Property-based test genereerib tuhandeid marsruute ja iga pakutud marsruudi puhul peab kehtima *saabumine + ümberistumine + varu ≤ väljumine*. Kui ei kehti, näitab generaator väikseimat marsruuti, millel reegel puruneb.',
        ],
        [
          'Üks viga, kaks taset: jäta odavam',
          'Miinus kaks minutit paistab ka kogu marsruudi süsteemitestis. Aga seal on test aeglasem, sõltub andmetest ega ütle ebaõnnestudes, kus viga täpselt on. Üks integratsioonireegel püüab sama kinni millisekunditega. Kõrgem tase tasub alles jätta ainult siis, kui see valvab teadaolevat liitekohta, näiteks sõiduplaani päris vormingut. Ja vastupidi: kui viga leiti kõrgelt, kontrolli, milline test madalamal puudub.',
        ],
        [
          'Dekoratsioonid vananevad: leping pakkujaga',
          'Integratsioonitestides on sõiduplaan salvestatud vastus. Pakkuja muudab vormingut, salvestus jääb vanaks ja testid on endiselt rohelised. Lepingutest kontrollib kokkulepet ennast: vormingut, värskust, andmete kehtivusaega. Sõiduplaan ja reaalajas andmed on kaks eri lepingut. Märge „Sõiduplaani järgi“ näitab, kust see aeg tuleb: sõiduplaanist, mitte reaalajas andmetest.',
        ],
        [
          '12:44: enne väljalaset sellist taset pole',
          'Bussi hilinemine ei sõltu koodist, nii et ükski test enne väljalaset seda kinni ei püüa. Vastuvõtt jätkub tootmises: seire loeb, kui suur osa selle peatuse väljumistest erines sõiduplaanist rohkem kui 5 minutit. Kui see osa kasvab, on pakkuja sõiduplaan tegelikkusest lahku läinud ja pakkujale tuleb sellest teada anda.',
        ],
        [
          'Taset ei määra tööriist',
          'Tase sõltub kahest küsimusest: mis on testis päris ja millega tulemust võrdleme. Miinus kaks minutit on integratsiooniviga, ükskõik kas selle püüdis kinni Vitest või Playwright. Brauseritest asendatud sõiduplaaniga pole vastuvõtutest. E2E on süsteemitestimise vorm, mitte eraldi tase. Vastuvõtt ei tähenda „vigu pole“. See tähendab, et inimene jõuab oma eesmärgini, nii et teadaolevate väikeste vigadega toote võib samuti vastu võtta.',
        ],
      ],
      bonusTitle: 'Boonus filoloogidele',
      bonus: {
        unit: ['Õigekirjakontroll', 'iga sõna eraldi on õigesti kirjutatud.'],
        integration: ['Korrektuur', 'sõnad koos: ühildumine, kirjavahemärgid, lausete liitekohad.'],
        system: ['Toimetamine', 'kogu tekst autori kavatsuse vastu.'],
        acceptance: [
          'Lugemine',
          'kas lugeja mõistab teksti ja kasutab seda selle väljakuulutatud eesmärgil: puhkuseks, õppimiseks ja nii edasi.',
        ],
      },
      istqbTitle: 'Kuidas ISTQB seda nimetab',
      istqbLink: 'ISTQB Foundation Level õppekava v4.0, jaotis 2.2.1 „Test levels“ (PDF, inglise k.)',
      istqb:
        'ISTQB (Foundation Level v4) nimetab viit testimise taset: komponenditestimine, komponentide integratsioonitestimine, süsteemitestimine, süsteemide integratsioonitestimine ja vastuvõtutestimine. Siin on mõlemal integratsioonil üks täht: liitekoht sõiduplaani pakkujaga ongi süsteemide integratsioon. „Ühiktestimine“ (unit) on komponenditestimise levinud nimi.',
    },
  },
  // The Playground /<lang>/sandbox/ (RSP-26). The Chrome DevTools labels stay in English, as Chrome shows them.
  sandbox: {
    title: 'Mänguväljak · Mnemozoo',
    description: 'Harjutus testijatele: siin võib turvaliselt eksida ja õppida.',
    sign: 'Lõbusad katsed',
    h1: 'Mänguväljak',
    name: 'Mänguväljak',
    curl: {
      title: 'curli karussell · Mänguväljak · Mnemozoo',
      description:
        'Kopeeri request Chrome DevToolsist cURL-ina, muuda seda terminalis ja vaata, mida server vastab: 301-st 429-ni.',
      name: 'curli karussell',
      crumb: 'curli karussell',
      card: 'Kopeeri request brauserist, muuda seda terminalis ja vaata, mida server vastab: 301-st 429-ni.',
      go: 'Karussellile →',
      art: 'Ümmargune karussell. Sellel sõidavad curli lipud: i, L, v ja paar looksulge, igaüks lehvitab väikest lippu.',
      lead: 'Vorm lehel kontrollib andmeid juba brauseris, aga server peab neid ka ise kontrollima. Siin läheme vormist mööda: kopeeri request DevToolsist, muuda seda terminalis ja vaata, mida server vastab.',
      note: 'See on harjutussõit. Kopeerimine on päris: käsk jõuab lõikelauale ja töötab ka päris terminalis. Brauser, DevTools, terminal ja server on siin näilised: ükski request ei lahku lehelt.',
      presetsLabel: 'Mida kontrollime',
      prevPreset: 'Eelmine näide',
      nextPreset: 'Järgmine näide',
      count: (n, total) => `${n} / ${total}`,
      steps: ['Saada vorm', 'Copy as cURL', 'Muuda ja käivita'],
      browser: 'Brauseri aken koos DevToolsiga',
      folded: 'Brauser ja DevTools kokku volditud. Request on lõikelaual.',
      unfolded: 'Brauser ja DevTools',
      show: 'Näita brauserit',
      hide: 'Voldi brauser kokku',
      empty: 'Requeste veel pole. Kasuta ülal olevat lehte ja request ilmub siia.',
      row: (name, status) => `Request ${name}, olek ${status}. Paremklõps, Shift+F10 või nupp ⋮ avab selle menüü.`,
      more: 'Requesti menüü',
      next: 'Edasi: paremklõps requestil → Copy → Copy as cURL (bash)',
      closePane: 'Sulge requesti paneel',
      step2Title: '2. samm: leia request Networkist',
      step2:
        'Klõpsa requestil, et näha Headers ja Payload. Siis paremklõps sellel (või ⋮, või Shift+F10) → Copy → Copy as cURL (bash).',
      step3Title: '3. samm: kleebi käsk terminali',
      pasteOk:
        'Käsk on lõikelaual. Klõpsa terminalis ja kleebi see: Macis Cmd+V, Windowsis ja Linuxis Ctrl+V. Või vajuta Kleebi.',
      pasteFail: 'Brauser ei andnud lehele ligipääsu lõikelauale. Vajuta Kleebi ja käsk ilmub terminali.',
      changeTitle: '3. samm: muuda käsku ja käivita see',
      noClip: 'Midagi pole veel kopeeritud: kopeeri esmalt request Networkis (Copy → Copy as cURL (bash)).',
      urlOnly: 'Kopeeriti ainult aadress. Terminal vajab kogu requesti: Copy → Copy as cURL (bash).',
      urlFail:
        'Brauser ei andnud lehele ligipääsu lõikelauale, nii et midagi ei kopeeritud. Terminal vajab niikuinii kogu requesti: Copy → Copy as cURL (bash).',
      cmd: 'Copy as cURL (cmd) on Windowsi käsuviiba jaoks. See terminal töötab nagu Macis: vali Copy as cURL (bash).',
      newPage:
        'See on juba uus aadress, see vastab kohe 200. Selle ülesande jaoks kopeeri esimene request, vana link olekuga 301.',
      terminal: 'Terminal',
      command: 'curli käsk',
      placeholder: 'Kleebi kopeeritud käsk siia: Cmd+V või Ctrl+V',
      run: 'Käivita (Enter)',
      newline: 'Shift+Enter: uus rida, ↑: viimane käsk',
      paste: 'Kleebi',
      wait: '60 sekundit möödas',
      waited: 'Näiline kell liikus 60 sekundit edasi.',
      noStatus: '# Olekut ei näidata. Lisa -i kohe curli järele.',
      errors: {
        empty: 'Kirjuta või kleebi esmalt käsk.',
        quote: 'Käsus on jutumärk, mis ei sulgu. Kontrolli --data-raw lõppu.',
        command: (w) => `zsh: command not found: ${w}`,
        url: 'curl: no URL specified',
        emulator: 'See on emulaator ja seda ta ei oska. Jätka oma terminalis 🙂',
      },
      creature: (name) => `Olendi kaart: ${name} →`,
      done: (code) => `Tehtud: server vastas ${code}, mitte 500. Nii peabki olema.`,
      still: (code) => `Server vastas ${code}: request on ikka korrektne. Muuda seda nii, nagu ülesanne ütleb.`,
      other: (code) => `Server vastas ${code}. Mitte 500, hea, aga ülesanne oli millestki muust. Proovi uuesti.`,
      blind: 'Vastus tuli, aga ilma -i-ta pole olekut näha. Lisa -i kohe curli järele.',
      real: {
        title: 'Nüüd päris saidil',
        lead: 'Kus kopeerida, sõltub brauserist; kuhu kleepida, sõltub terminalist.',
        tabs: 'Brauser',
        steps: 'Sammud',
        docs: 'Dokumentatsioon',
        browsers: {
          chrome: {
            name: 'Chrome ja Edge',
            steps: [
              'Ava DevTools: F12 või Ctrl+Shift+I (Macis Cmd+Option+I), siis vahekaart Network.',
              'Tee lehel toiming. Request ilmub nimekirja; filter Fetch/XHR jätab alles ainult API-kutsed.',
              'Paremklõps requestil → Copy → Copy as cURL. Windowsis on neid kaks: Copy as cURL (bash) ja Copy as cURL (cmd).',
            ],
          },
          firefox: {
            name: 'Firefox',
            steps: [
              'Ava Network Monitor: Ctrl+Shift+E (Macis Cmd+Option+E) või F12 ja siis Network.',
              'Tee lehel toiming. Request ilmub nimekirja; filter XHR jätab alles ainult API-kutsed.',
              'Paremklõps requestil → Copy Value → Copy as cURL. Windowsis on neid kaks: Copy as cURL (POSIX) ja Copy as cURL (Windows).',
            ],
          },
          safari: {
            name: 'Safari',
            steps: [
              'Üks kord: Safari → Settings → Advanced → märgi „Show features for web developers“.',
              'Ava Web Inspector: Cmd+Option+I, siis vahekaart Network, ja tee lehel toiming.',
              'Paremklõps requestil → Copy as cURL. Safaril pole Copy alammenüüd.',
            ],
          },
        },
        pasteTitle: 'Kuhu kleepida',
        terminals: [
          'macOS ja Linux: Terminal. Macis annab brauser ühe variandi, Linuxis võta bash (Chrome, Edge) või POSIX (Firefox).',
          'Windows, käsuviip: võta cmd (Chrome, Edge) või Windows (Firefox).',
          'Windows, Git Bash või WSL: võta bash (Chrome, Edge) või POSIX (Firefox).',
          'Windows PowerShell: kopeeritud käsk ei kleepu nii, nagu on, ja sõna curl võib seal olla teine käsk (Invoke-WebRequest). Kasuta käsuviipa või Git Bashi.',
        ],
      },
      flags: {
        title: 'Karusselli lipud',
        lead: 'curli valikuid nimetatakse lippudeks. Karussell tunneb neid: proovi neid mis tahes näitega.',
        items: [
          'näitab olekut ja vastuse päiseid',
          'järgib ümbersuunamist (301, 302) uuele aadressile',
          'saadab teise meetodi',
          'lisab või muudab päist',
          'saadab sisu (meetodiks saab POST)',
          'ainult päised: meetod HEAD, sisu pole',
          'kogu vahetus: mis läks välja (>) ja mis tuli tagasi (<)',
          'ainult olekukood: mugav skriptides ja kiiretes kontrollides',
        ],
      },
      pages: {
        add: {
          h: 'Uus olend',
          name: 'Nimi',
          code: 'HTTP-kood',
          send: 'Lisa olend',
          sent: 'Olend lisatud. Nüüd vaata alla, Networki.',
          check: 'Vorm: kood peab olema 100 kuni 599. (See on JavaScripti kontroll brauseris.)',
        },
        list: {
          h: 'Olendid aedikutes',
          send: 'Värskenda nimekirja',
          sent: 'Nimekiri värskendatud. Vaata alla, Networki.',
        },
        one: { h: 'Olendi kaart', send: 'Ava Teapot', sent: 'Kaart avatud. Vaata alla, Networki.' },
        me: {
          h: 'Minu profiil',
          send: 'Ava minu profiil',
          sent: 'Profiil avatud (oled sisse logitud kui Anna). Vaata alla, Networki.',
        },
        admin: {
          h: 'Admini leht',
          token: 'Annal, tavakasutajal, on token anna-7f3c.',
          send: 'Kustuta Owl',
          sent: 'Owl kustutatud (oled admin). Vaata alla, Networki.',
        },
        register: {
          h: 'Registreerumine',
          email: 'E-post',
          password: 'Parool',
          send: 'Loo konto',
          sent: 'Konto loodud. Vaata alla, Networki.',
          taken: 'Aadressil anna@zoo.example on juba konto.',
        },
        login: {
          h: 'Sisselogimine',
          user: 'Kasutajanimi',
          password: 'Parool',
          send: 'Logi sisse',
          sent: 'Sisse logitud. Vaata alla, Networki.',
        },
        old: {
          h: 'Vana link',
          link: 'Teapot (vana järjehoidja)',
          sent: 'Vana aadress viis sind uuele lehele. Vaata alla, Networki: filter Doc.',
        },
      },
      presets: {
        301: {
          chip: '301 vana link',
          title: 'Vana aadress: 301 ja -L järgib seda',
          now: 'Kopeeri Networkis request olekuga 301, mitte uus leht. Lisa -i kohe curli järele ja käivita: näed 301 ja Location. Siis lisa ka -L ja käivita uuesti: curl liigub uuele lehele.',
        },
        304: {
          chip: '304 muutmata',
          title: 'Midagi ei muutunud: 304 kogu nimekirja asemel',
          now: 'Ava vahekaart Headers ja leia etag jaotisest Response Headers. Lisa kohe curli järele terve tükk -i -H \'if-none-match: "v7"\' ja ära unusta tühikut aadressi ees. Pärast käivitamist: 304 ja tühi sisu.',
        },
        400: {
          chip: '400 katkine JSON',
          title: 'Katkine JSON: 400, mitte 500',
          now: 'Kustuta --data-raw lõpust sulgev } (või eemalda "name"), lisa -i kohe curli järele ja vajuta Enter.',
        },
        401: {
          chip: '401 sisse logimata',
          title: 'Ilma sisselogimiseta: 401 ja andmeid pole',
          now: 'Kustuta authorization-rida (-H ja selle jutumärgid), lisa -i curli järele ja vajuta Enter.',
        },
        403: {
          chip: '403 pole lubatud',
          title: 'Admini toiming tavakasutajana: 403',
          now: 'Käsk kannab admini tokenit. Vaheta admin-91d2 Anna tokeni anna-7f3c vastu, lisa -i curli järele ja vajuta Enter.',
        },
        404: {
          chip: '404 sellist id-d pole',
          title: 'Id, mida pole olemas: 404, mitte 500',
          now: 'Muuda aadressis 42 väärtuseks 999999, lisa -i curli järele ja vajuta Enter.',
        },
        405: {
          chip: '405 vale meetod',
          title: 'Ainult lugemiseks nimekiri: DELETE-le 405',
          now: 'Lisa -i -X DELETE kohe curli järele ja vajuta Enter.',
        },
        409: {
          chip: '409 juba olemas',
          title: 'E-post, millel on juba konto: 409',
          now: 'Muuda --data-raw-s e-post väärtuseks anna@zoo.example, lisa -i curli järele ja vajuta Enter.',
        },
        415: {
          chip: '415 vale tüüp',
          title: 'Vale sisutüüp: 415, mitte 500',
          now: 'Muuda application/json väärtuseks text/plain (või kustuta see -H-rida), lisa -i curli järele ja vajuta Enter.',
        },
        422: {
          chip: '422 vormist mööda',
          title: 'Mine vormi kontrollist mööda: 422, mitte kunagi 500',
          now: 'Vorm ei lase 999 läbi, curl laseb. Muuda --data-raw-s 418 väärtuseks 999, lisa -i curli järele ja vajuta Enter.',
        },
        429: {
          chip: '429 liiga palju',
          title: 'Liiga palju katseid: 429 ja Retry-After',
          now: 'Lisa -i curli järele ja käivita käsk 6 korda (↑ toob selle tagasi). Kuues saab 429. Vajuta „60 sekundit möödas“ ja see töötab jälle; kasutajal "user":"bob" on oma limiit.',
        },
      },
    },
  },
  // Avaleht /<lang>/ (RSP-156).
  guests: {
    title: 'Külalisnäitus · Mnemozoo',
    description:
      'Teiste autorite mnemoonikad ja heuristikad testijatele: SPIES, SFDIPOT ja SPIFFy koos lahtiseletuse ja linkidega allikatele.',
    sign: 'Lemmikleidude kogu',
    h1: 'Külalisnäitus',
    name: 'Külalisnäitus',
    lead: 'Adeelia pingviinid ja eeslipingviinid toovad siledaid kivikesi sellele, kellega nad pesa ehitavad. Sealt pärineb sõna [pebbling](#pebbling): neurodivergentsetes kogukondades tähendab see väikest kingitust ilma pikemate sõnadeta, näiteks meemi, artiklit või ilusat kivi, mis ütleb „see tuletas mulle sind meelde“. Vaata, need on minu kivikesed: parimad mnemoonikad ja heuristikad. Igal kaardil on lahtiseletus, millal kasutada, ja vahel ka testitud prompt.',
    kinds: { i18n: 'Rahvusvahelistamine', exploratory: 'Uuriv testimine', automation: 'Automatiseerimine' },
    back: 'Külalisnäitusele',
    tileBy: 'aut.',
    tileByFull: 'autor:',
    say: 'Hääldatakse',
    by: { mnemonic: 'Mnemoonika autor', heuristic: 'Heuristika autor' },
    prompt: 'Prompt tehisintellekti assistendile',
    promptNote: {
      mnemonic:
        'Katse automatiseerida kontrolli selle mnemoonika järgi, proovitud Mnemozoo enda peal. Täida enne saatmist noolsulud.',
      heuristic:
        'Katse automatiseerida kontrolli selle heuristika järgi, proovitud Mnemozoo enda peal. Täida enne saatmist noolsulud.',
    },
    skill: 'Valmis oskus (skill) tehisintellekti assistendile',
    skillNote: {
      mnemonic: (a) =>
        `${a} oskus, mis kasutab teiste seas ka seda mnemoonikat. Proovisime seda Mnemozoo enda peal ja tulemus meeldis meile.`,
      heuristic: (a) =>
        `${a} oskus, mis kasutab teiste seas ka seda heuristikat. Proovisime seda Mnemozoo enda peal ja tulemus meeldis meile.`,
    },
    skillCharter: 'Meie ülesande kirjeldus (charter) käivitamiseks. Täida enne saatmist noolsulud.',
    when: 'Millal kasutada',
    author: 'Allikas',
    noAuthor: 'Autorit me veel ei leidnud.',
    noAuthorAsk: 'Tead, kes see on? Kirjuta meile.',
    newTab: '(avaneb uuel vahelehel)',
    toLab: 'DIY mnemoonikad elavad Laboris.',
    toLabGo: 'Laborisse →',
    cards: {
      spies: {
        alt: 'Sõna SPIES suurte tähtedega lambi all; kitsa I taga peidab end kübaraga spioon ja P avas helgib teine silmapaar.',
        when: 'Enne kui toode jõuab uues keeles või uuele turule.',
        letters: [
          [
            'Erimärgid',
            'Laiendatud ladina (ä, ł, ė), kirillitsa, CJK, emoji, jutumärgid: kas need püsivad väljades, otsingus, sortimisel ja linkides?',
          ],
          [
            'Lehed ja sisu',
            'Kas kõik on tõlgitud, kas pikem tekst mahub, kas mõni tekst on jäänud koodi või piltidele kinni?',
          ],
          ['Integratsioonid', 'Kas e-kirjad, PDF-id, maksed ja muud teenused säilitavad keele ja tähed?'],
          ['Vead ja hoiatused', 'Teated on samuti tõlgitud, arusaadavad ja õigete mitmuse vormidega.'],
          [
            'Erivormingud',
            'Kuupäevad, kellaajad, arvud, valuutad, aadressid, telefoninumbrid ja ühikud kohalike reeglite järgi.',
          ],
        ],
      },
      sfdipot: {
        alt: 'Tähed SFDIPOT köistrammi vagunitena sõitmas mäest üles suure telliskividepoo laiast väravast; O aknast piilub konduktorimüts, T helistab kella, kaugel udus seisab sild.',
        when: 'Uuriva sessiooni alguses või kui plaanid testida veel tundmatut toodet: see näitab, mis on vahele jäänud.',
        letters: [
          ['Struktuur', 'Millest toode koosneb: kood, failid, teenused, dokumendid.'],
          ['Funktsioon', 'Mida toode teeb, kaasa arvatud vigade käsitlemine.'],
          ['Andmed', 'Mis läheb sisse ja välja, mida salvestatakse, mis võib olla vale.'],
          ['Liidesed', 'Kõik teed sisse ja välja: ekraanid, API-d, import ja eksport.'],
          ['Platvorm', 'Millest see väljastpoolt sõltub: süsteem, brauser, muud teenused.'],
          ['Kasutus', 'Kes ja kuidas seda kasutab: tavaline, harv ja äärmuslik.'],
          ['Aeg', 'Kiiresti või aeglaselt, korraga või järjest, eri ajavööndites.'],
        ],
      },
      spiffy: {
        alt: 'Sõna SPIFFy elegantses kursiivis: kikilips I peal, taskurätik F-is, y saba lõpeb kuldse jalutuskepi käepidemega, S juures sädeleb täheke.',
        when: 'Kui kirjutad või vaatad üle ühikteste: lase igaüks viiest omadusest läbi.',
        letters: [
          ['Väike', 'Kontrollib üht väikest asja ja on kergesti loetav.'],
          ['Täpne', 'Kui see kukub läbi, tead täpselt, mis katki läks.'],
          ['Isoleeritud', 'Ei vaja teist testi, võrku, andmebaasi ega käivitamise järjekorda.'],
          ['Kiire', 'Jookseb millisekunditega, nii et käivitamine ei maksa midagi.'],
          ['Sageli käivitatud', 'Pärast iga muudatust, mitte kord nädalas.'],
        ],
      },
    },
  },
  notFound: {
    title: '404: siin ei ela kedagi · Mnemozoo',
    h1: 'Sellel aadressil ei ela kedagi',
    text: 'Võib-olla on leht kolinud või on aadressis trükiviga.',
    back: 'Tagasi loomaaeda →',
  },
  home: {
    title: 'Mnemozoo: tehnikaloomaaed sinu mälule',
    description:
      'Unustamine on normaalne. Siin muutuvad reeglid piltideks ja lugudeks ning neid on lihtsam meelde jätta. Hubane koht, kus võib eksida.',
    kicker: 'IT memo zoo',
    h1: 'Ära küsi juturobotilt kolmandat korda.',
    h1Line2: 'Lase mälul tööd teha.', // RSP-239: second line, in the mark colour
    lead: 'Unustamine on normaalne. Siin muutuvad reeglid piltideks ja lugudeks ning neid on lihtsam meelde jätta. Hubane koht, kus võib eksida.',
    mapTitle: 'Loomaaia kaart',
    httpSign: 'Metsloomad · avatud', // zone sign with its status (RSP-170)
    httpName: 'HTTP olekukoodid',
    httpText: (n, first, last) =>
      `${n} ${n === 1 ? 'olend' : 'olendit'} vahemikus ${first}–${last}. Kaart iga koodi kohta, harjutamine neljas režiimis, lõksud koodidega, mida aetakse segi.`,
    enter: 'Tutvu elanikega →',
    // announcement sign (RSP-195): the date is the advent start (ADVENT_START), in the page language
    gitSign: (date) =>
      `Lemmikloomad · avatakse ${date.replace(/(\S+)$/, (m) => ({ november: 'novembril', detsember: 'detsembril' })[m] || m)}`,
    // from the advent start: the Git enclosure is open and links to the advent wall
    gitOpenSign: 'Lemmikloomad · avatud',
    gitEnter: 'Ava jõulukalender →',
    gitText: 'Git-käsud igapäevaste stseenidena. Ava iga päev uus kaart.',
    pavilionSign: 'Teemapaviljon', // singular: the sign hangs on the pavilion itself
    pairsName: 'Sarnased liigid',
    pairsText: 'Paarid, mida aetakse segi: 401 ja 403, 502 ja 504. Reegel ja olukorrad sorteerimiseks.',
    pairsLink: (n) => `${n} ${n === 1 ? 'paar' : 'paari'} HTTP aedikus →`,
    // the Lab and the guest exhibition on the zoo map (RSP-233): the guest exhibition is "soon", without a date
    labSign: 'Labor · avatud',
    labName: 'DIY mnemoonikad',
    labText: 'Samuti visualiseeringud ja tõlked.',
    labEnter: 'Astu laborisse →',
    guestSign: 'Külalisnäitus · avatud',
    guestName: 'Lemmikleidude kogu',
    guestText: 'Vaata, minu kivikesed: pebbling',
    guestEnter: 'Näitusele →',
    // the Playground on the zoo map (RSP-26)
    sandboxSign: 'Mänguväljak · avatud',
    sandboxName: 'Lõbusad katsed',
    sandboxText: 'Turvaline harjutus: muuda requesti ja vaata, mida server vastab.',
    sandboxEnter: 'Mänguväljakule →',
    howTitle: 'Kuidas see töötab',
    steps: [
      ['Tutvu', 'Olendi kaart: mida kood tähendab, kus sellega kokku puutud ja mida testida.'],
      ['Harjuta', 'Pildist koodini ja vastupidi. Kaks õiget vastust järjest ja kood saab ✓.'],
      ['Ära aja segi', 'Lõksud sarnaste koodidega: üks reegel ja mõned olukorrad sorteerimiseks.'],
    ],
    whyTitle: 'Milleks treenida mälu, kui on AI?',
    why: [
      'See vastab küsimustele. Aga küsida saad ainult selle kohta, millest tead. Kui logides vilksatab 429 ja sa tead, miks just see olek tekib, säästad paar küsimust ja tokenit.',
      'Mnemozoo treenib just äratundmist. Ka see sait on tehtud AI-ga, aga 429 logides pead ikkagi ise ära tundma.',
    ],
    aboutTitle: 'Projektist',
    aboutText: 'Maryna Bortnyki sõltumatu QA-projekt.',
    gitLogo: 'Giti logo:',
  },
  // "Tools and Read more": labels for data/http/links.js TOOLS, in the same order.
  tools: ['Chrome DevTools: Network paneel', 'curl Tutorial'],
  // Git rubric (RSP-199, RSP-200): labels of the git card page, the household names of the git groups (data/git/groups.js),
  // and the card texts git.cards.<id> (scene title, caption, "$" line, page sections), added card by card with RSP-200.
  git: {
    ui: {
      back: 'Tagasi advendikalendrisse',
      does: 'Mida teeb',
      tip: 'Nõuanne',
      opts: 'Valikud',
      file: 'Read failis',
      cmds: 'Käsud',
      careful: 'Ettevaatust',
      conf: 'Sageli aetakse segi',
      // c = the list where git help shows the command's section, already as HTML (<code>git help -a</code>)
      help: (c) => `Jaotis ${c}-is`,
      // before `git help <command>`, the command's own manual
      manual: 'git-scm.com (inglise keeles)',
      danger: 'Ohtlik käsk',
      // heading of the outside links on a git card page
      docs: 'Dokumentatsioon',
      // the day row under the card (RSP-226): n = advent day, date = the day it opens
      nav: {
        label: 'Advendipäevad',
        day: (n) => `Päev ${n}`,
        from: (date) => `alates ${date}`,
        prev: 'Eelmine:',
        next: 'Järgmine:',
      },
    },
    // the advent wall /<lang>/git/ (RSP-195): door labels for screen readers, the flags on the paper
    wall: {
      title: 'Git-jõulukalender',
      // n = the number of advent days (25 since 2026-11-17)
      lead: (date, n) =>
        `${n} git-käsku, iga päev üks luuk. Esimene luuk: ${date}. Vahele jäänud päevi saab hiljem avada.`,
      intro:
        'Git™-i ametlik dokumentatsioon on täis koduseid sõnu: igapäevaseid käske nimetatakse seal „portselaniks“ (porcelain) ja kõike, mis nende all töötab, „torustikuks“ (plumbing); pooleli töö pannakse peitu (`git stash`), kuivad oksad lõigatakse ära (`git prune`), prügi korjatakse kokku (`git gc`) ja tähtsale asjale kinnitatakse silt (`git tag`). Sellest sai git-käskude assotsiatiivse õppimise alus: kodused stseenid ja lemmikloomad, keda leiad igalt kaardilt.',
      today: 'täna',
      // short, it has to fit a small door on a phone (Maryna, 2026-11-17: «забули?»)
      missed: 'ootab',
      // phone: the big door of today above the wall (prototype AdventPhone, 2026-11-17)
      todayHint: 'Ava tänane luuk',
      legend: 'Rühmad',
      locked: (n, date) => `Päev ${n}, avaneb: ${date}`,
      paperToday: (n) => `Päev ${n}, täna, ava luuk`,
      paperMissed: (n) => `Päev ${n}, ootab, ava luuk`,
      bigToday: (n) => `Päev ${n}, täna. Ava tänane luuk`,
      open: (n, cmd) => `Päev ${n}: ${cmd}, ava kaart`,
      revealed: (n, cmd) => `Päev ${n}: ${cmd}. Vajuta uuesti, et kaart avada.`,
    },
    groups: { start: 'Sissekolimine', home: 'Kodus', visit: 'Külaskäik', archive: 'Pööning', post: 'Post' },
    after: {
      title: 'Git',
      lead: (n) => `${n} git-käsku viies rühmas. Puuduta!`,
      sort: {
        label: 'Kaartide järjekord',
        process: 'Protsessi järgi',
        alphabet: 'Tähestiku järgi',
        groups: 'Rühmade järgi',
      },
      groups: {
        start: 'uus repositoorium',
        home: 'muudatused enne commiti',
        visit: 'olek ja ajalugu',
        archive: 'commitid, harud ja sildid',
        post: 'vahetus serveriga',
      },
      back: 'Tagasi kõigi git-kaartide juurde',
      homeText: 'Git-käsud igapäevaste stseenidena.',
      homeEnter: 'Vaata git-kaarte →',
    },
    cards: {
      // Pictures ready (RSP-191, RSP-192): only their text for now; the other card texts come with RSP-200.
      init: {
        title: 'Tühi korter',
        line: 'Alustame puhtalt lehelt.',
        move: '$ git init',
        hint: 'uus hoidla praeguses kaustas',
        does: {
          text: 'Loob praegusesse kausta uue tühja hoidla (repository): peidetud kausta `.git`, kus git hoiab kogu ajalugu. Kausta failid jäävad, nagu olid; git neid veel ei jälgi. Kommitte veel pole, seega `git branch` ei näita midagi: haru tekib koos esimese kommitiga.',
          meta: 'Uus korter: seinad on olemas, mööblit veel pole, ja esimesena astub sisse kass.',
        },
        tip: 'Projekt on juba GitHubis või mujal? Siis mitte init, vaid `git clone <url>`: see loob ise kausta ja toob kogu ajaloo.',
        opts: [
          {
            cmd: 'git init <kaust>',
            text: '— loob sellenimelise kausta (kui seda veel pole) ja sinna hoidla.',
            meta: 'Ehitad uue korteri ja paned kohe nimesildi üles.',
          },
          {
            cmd: 'git init -b main',
            text: '— määrab esimese haru nime; ilma selleta kasutab git 2.43 nime `master` ja näitab vihjet, kuidas seda muuta.',
            meta: 'Kuidas esimest tuba nimetada, otsustad sina.',
          },
        ],
        art: 'Hall kass seisab pärani avatud ukse lävel ja astub esimesena käpaga tühja korterisse: mööblit pole, seinal ainult tühi raam. Tema taga inimene kohvritega, ühel neist lambipirni kleeps. Ukse kõrval üks uus nimesilt.',
      },
      gitignore: {
        title: 'Ketšup nina all',
        line: 'Emme, kus ketšup on?',
        move: '$ git check-ignore -v <fail>',
        hint: 'milline reegel selle faili peidab',
        does: {
          text: 'Mitte käsk, vaid fail hoidla juurkaustas: mustrite loend (`*.log`, `node_modules/`, `.env`), mida git ei näita jälgimata failide (untracked) seas ega lisa käsuga `git add .`. Toimib ainult failidele, mida git veel ei jälgi; `.gitignore` ise kommititakse, et reeglid oleksid kõigil samad.',
          meta: 'Nimekiri külmkapi uksel: mida mitte märgata, isegi kui see seisab otse silme ees.',
        },
        tip: 'Fail on juba kommitis? `.gitignore` seda ei peida: kõigepealt `git rm --cached <fail>` — git lõpetab selle jälgimise ja koopia kettal jääb alles.',
        file: [
          {
            line: '*.log',
            text: 'Muster: kõik selle lõpuga failid igas kaustas; `/` lõpus (`build/`) tähendab ainult kaustu.',
            meta: 'Ära märka ühtegi tühja pudelit, kus iganes see seisab.',
          },
          {
            line: '!keep.log',
            text: '`!` alguses toob tagasi faili, mille ülemine reegel peitis.',
            meta: 'Välja arvatud see — see jääb.',
          },
        ],
        opts: [
          {
            cmd: 'git add -f <fail>',
            text: '— lisab faili hoolimata `.gitignore`-ist; edaspidi git jälgib seda.',
            meta: 'Paned teadlikult korvi selle, mida tavaliselt ei märka.',
          },
        ],
        art: 'Seinal on portree kassist, kes istub selg oma kalakausi poole. Inimene seisab avatud külmkapi ees, sügab kukalt ja mõtleb, kus ketšup on, kuigi ketšupipudel seisab otse tema ees keskmisel riiulil. Külmkapi uksel ripub magneti all nimekiri.',
      },
      restore: {
        title: 'Nagu fotol',
        line: 'Ettevaatust, ema koristab — tagajärgede eest me ei vastuta',
        move: '$ git restore <fail>',
        hint: 'viska faili muudatused ära',
        does: {
          text: 'Viib töökausta faili tagasi indeksi olekusse ehk viskab minema muudatused, mida pole veel lisatud. `git restore --staged <fail>` teeb vastupidi: võtab faili indeksist välja ja jätab töökausta nii, nagu see on. Kommitite ajalugu ei muuda.',
          meta: 'Ema koristab toa nagu fotol: mis pooleli, see kaob.',
        },
        tip: 'Tee on kohustuslik: `git restore .` taastab kogu kausta. Varem tehti seda käsuga `git checkout -- <fail>`.',
        opts: [
          {
            cmd: 'git restore --staged <fail>',
            text: '— võtab faili indeksist välja (unstage); muudatused töökaustas jäävad.',
            meta: 'Võtad asja korvist välja, aga ei pane seda kohale.',
          },
          {
            cmd: 'git restore --source <kommit> <fail>',
            text: '— võtab faili antud kommitist, nt `HEAD~1`.',
            meta: 'Koristad vanema foto järgi.',
          },
        ],
        careful: [
          'Ära visatud muudatused kaovad jäädavalt: neid pole ei ajaloos ega `git reflog`-is.',
          'Enne `git restore` vaata `git diff`. Kui on kahju ära visata, siis kõigepealt `git stash`.',
        ],
        art: 'Seinal on portree jänesest, kes on sussi närinud. Ema hoiab üleval fotot korras riiulist, „nagu oli“, ja pühib otsustavalt pooleli pusle põrandalt kühvlisse, tükid lendavad kühvlisse. Toa uksel karjub laps, käed üleval. Paremal näeb riiul juba välja nagu fotol: korralikud karbid, nende seas puslekarp.',
      },
      stash: {
        title: 'Külalised ukse taga',
        line: 'Koristan kiiresti ära!',
        move: '$ git stash',
        hint: 'peida kommitimata muudatused',
        does: {
          text: 'Peidab jälgitavate failide kommitimata muudatused (nii indeksis kui ka töökaustas) eraldi hoidlasse ja viib töökausta tagasi viimase kommiti olekusse. Hiljem saab need välja võtta, ka teises harus.',
          meta: 'Uksekell heliseb: topid pooleli asjad kappi, et tuba näeks korras välja.',
        },
        tip: 'Peidikuid võib olla mitu: `git stash list` näitab kõiki, `stash@{0}` on uusim.',
        opts: [
          {
            cmd: 'git stash pop',
            text: '— toob viimase peidiku töökausta tagasi ja eemaldab selle loendist; `git stash apply` toob tagasi, aga jätab loendisse alles.',
            meta: 'Külalised läksid — võtad kampsuni kapist välja.',
          },
          {
            cmd: 'git stash -u',
            text: '— peidab ka uued failid, mida git veel ei jälgi. Tavaline `git stash` jätab need töökausta; `.gitignore` faile peidab ainult `git stash -a`.',
            meta: 'Kappi lendab ka see, millel pole veel oma kohta.',
          },
          {
            cmd: 'git stash -m "…"',
            text: '— kirjeldusega peidik, et selle hiljem `git stash list`-ist üles leida.',
            meta: 'Silt lõngakerale: mis see on ja milleks.',
          },
        ],
        careful: [
          '`git stash drop` ja `git stash clear` kustutavad peidikud jäädavalt: neid pole `git reflog`-is.',
          'Enne kustutamist vaata sisse: `git stash show -p`. Just kustutatud? `git stash drop` trükib peidiku räsi ja `git stash apply <räsi>` toob selle veel tagasi.',
        ],
        art: 'Seinal on portree täis põskedega hamstrist. Kui uksekell heliseb, toppib inimene kikivarvul kiiruga kampsuni ja lõngakera ülemisse kappi, mille uks on meie poole lahti; keskmisel riiulil seisavad ühesugused kruusid.',
      },
      branch: {
        title: 'Uus nimesilt',
        line: 'Oh, sellest saab minu tuba.',
        move: '$ git branch',
        hint: 'harude loend, praegune tärniga *',
        does: {
          text: 'Ilma argumentideta näitab kohalikke harusid ja märgib praeguse tärniga `*`. Nimega loob praegusele kommitile uue haru, aga sellele ei lülitu: selleks on `git switch`.',
          meta: 'Paned uue toa uksele nimesildi, aga ise jääd sinna, kus olid.',
        },
        tip: 'Lõite haru, aga kommitid lähevad ikka vanasse? `git branch` on ainult nimesilt. Üle minekuks on vaja `git switch <haru>`, loomiseks ja kohe üleminekuks `git switch -c <haru>`.',
        opts: [
          {
            cmd: 'git branch -a',
            text: '— näitab ka kaugharusid (`remotes/origin/…`).',
            meta: 'Nimesildid kõigil ustel, ka naabritel.',
          },
          {
            cmd: 'git branch -m <uus nimi>',
            text: '— nimetab praeguse haru ümber.',
            meta: 'Kirjutad nimesildi ümber.',
          },
          {
            cmd: 'git branch -d <haru>',
            text: '— kustutab haru, kui see on juba liidetud; liitmata haru kustutab ainult `git branch -D <haru>`.',
            meta: 'Võtad nimesildi maha toast, kust kõik on juba välja viidud.',
          },
        ],
        art: 'Seinal on portree papagoist õrrel. Kaks kõrvuti avatud ust viivad kahte ühesugusesse tuppa, kus on sama tugitool ja aken; põrandal olev vaip hargneb mõlema ukse juurde. Vasaku ukse kõrval on vana nimesilt; inimene paneb parema ukse kõrvale uut kollast nimesilti.',
      },
      switch: {
        title: 'Uus tuba',
        line: 'Aeg kolida teise tuppa',
        move: '$ git switch <haru>',
        hint: 'mine teisele harule',
        does: {
          text: 'Lülitub teisele harule: töökaust ja indeks muutuvad selliseks nagu selle viimases kommitis. Kommitimata muudatused tulevad kaasa; kui need lähevad selle haru failidega vastuollu, git peatub ja palub need kommitida või peita (`git stash`).',
          meta: 'Kõnnid mööda vaipa teise tuppa ja see, mis sul käes, tuleb kaasa.',
        },
        tip: '`git switch` võttis üle osa vanast `git checkout`-ist, mis oskab nii harusid vahetada kui ka faile taastada.',
        opts: [
          {
            cmd: 'git switch -c <haru>',
            text: '— loob uue haru ja lülitub kohe sellele.',
            meta: 'Paned nimesildi üles ja astud sisse.',
          },
          { cmd: 'git switch -', text: '— läheb tagasi eelmisele harule.', meta: 'Tagasi tuppa, kust just tulid.' },
          {
            cmd: 'git switch --detach <kommit>',
            text: '— läheb kommitile ilma haruta (detached HEAD), et ringi vaadata; uued kommitid lähevad siin kergesti kaotsi.',
            meta: 'Piilud vana foto tuppa, aga elada seal ei tasu.',
          },
        ],
        careful: [
          '`git switch --discard-changes <haru>` ja `git switch -f <haru>` viskavad kommitimata muudatused jäädavalt ära: neid pole ei ajaloos ega `git reflog`-is.',
          'Ilma nende valikuteta peatub git ise, kui muudatused segavad. Kui on kahju ära visata, siis kõigepealt kommiti või `git stash`.',
        ],
        art: 'Seinal on portree papagoist: kahest õrrest istub ta ülemisel, alumine on tühi. Kaks kõrvuti avatud ust viivad kahte ühesugusesse tuppa; põrandal olev vaip hargneb mõlema ukse juurde; parem uks on kollane. Inimene astub pika sammuga vasaku ukse juurest paremasse tuppa, jäljed vaibal viivad vasakult harult paremale.',
      },
      clone: {
        title: 'Möbleeritud korter',
        art: 'Kohvritega inimene, ühel kohvril lambipirni kleebis, seisab pärani avatud ukse ees. Korteris on juba eelmiste üürnike tugitool, sellel vanade arvetega kaust, ja seinal ripub kahe ühesuguse kassipoja portree. Ukse kõrval uus nimesilt, vana kukub maha.',
        line: 'Keegi elas siin, nüüd olen mina.',
        move: '$ git clone <url>',
        hint: 'hoidla koopia kogu ajalooga',
        does: {
          text: 'Kopeerib kaughoidla uude kausta: kogu ajaloo ja harud (kui `origin/…`) ning lülitub põhiharule. git jätab aadressi meelde nimega `origin`, nii et hiljem töötavad `git fetch`, `git pull` ja `git push`.',
          meta: 'Kolid möbleeritud üürikorterisse: kõik, mis eelmised üürnikud maha jätsid, on alles, isegi vanade arvetega kaust.',
        },
        tip: 'Projekti pole veel kuskil? Siis mitte clone, vaid `git init`: see loob praegusesse kausta tühja hoidla. Ja fork pole git-käsk, vaid nupp GitHubis: kellegi teise hoidla koopia sinu kontol, mille sa siis kloonid.',
        opts: [
          {
            cmd: 'git clone <url> <kaust>',
            text: '— kopeerib sinu valitud nimega kausta, mitte hoidla nimega.',
            meta: 'Ise valid, mis uue korteri uksele kirjutada.',
          },
          {
            cmd: 'git clone -b <haru> <url>',
            text: '— lülitub kohe antud harule, mitte põhiharule.',
            meta: 'Lähed kohe sellesse tuppa, mida vaja.',
          },
          {
            cmd: 'git clone --depth 1 <url>',
            text: '— ainult viimane commit ja ainult üks haru; kiire, aga ajalugu pole.',
            meta: 'Möbleeritud korter, aga ilma vanade arvete kaustata.',
          },
        ],
      },
      status: {
        title: 'Kolm hunnikut',
        art: 'Seinal luubiga kassi portree. Inimene vaatab rahulikult kolme riidehunnikut: rataste peal korvist paistavad välja sokk, varrukas ja käterätik, põrandal on kantud riided ja nende kõrval kokkuvolditud uus särk suure poesildiga.',
        line: 'Mis meil siin on? Vaatame järele.',
        move: '$ git status',
        hint: 'mis on muutunud ja mis läheb kommitisse',
        does: {
          text: 'Näitab töökausta ja indeksi seisu: millised muudatused on juba commitiks ette valmistatud (staged), millised on muudetud, aga veel ette valmistamata, ja milliseid faile git ei jälgi (untracked). Midagi ei muuda.',
          meta: 'Laotad asjad kolme hunnikusse ja vaatad, mis kus on.',
        },
        tip: 'Käivita see enne igat käsku `git add` ja `git commit`: nii ei satu commiti midagi üleliigset.',
        opts: [
          {
            cmd: 'git status -s',
            text: '— lühike kuju: ainult failid lühikeste olekumärkidega (`M` muudetud, `A` lisatud, `??` jälgimata, `U` konflikt — lahenda see, [jne](#output)).',
            meta: 'Sama ülevaade, üks rida asja kohta.',
          },
          {
            cmd: 'git status --ignored',
            text: '— näitab ka faile, mida `.gitignore` peidab.',
            meta: 'Vaatad ka sinna, kuhu tavaliselt ei vaata.',
          },
        ],
      },
      add: {
        title: 'Korvi',
        art: 'Seinal portree kassist, kes magab korvis. Inimene paneb sinise asjade kimbu rataste peal korvi, kus on juba sokk, varrukas ja käterätik; põrandal on veel kampsun ja sokk, mida pole lisatud.',
        line: 'Korista palun oma tuba ära.',
        move: '$ git add .',
        hint: 'indekseerime kõik kausta muudatused',
        does: {
          text: 'Lisab faili praeguse seisu indeksisse (staged): just see läheb järgmisse commiti. Uut faili hakkab git pärast käsku `git add` jälgima.',
          meta: 'Paned asjad korvi, et need hiljem kasti pakkida.',
        },
        tip: 'Muutsid faili pärast käsku `git add`? Lisa see uuesti: indeksis on seis lisamise hetkest. Ja pärast ühendamiskonflikti märgib just `git add <fail>` faili lahendatuks.',
        opts: [
          {
            cmd: 'git add <fail>',
            text: '— lisab ühe faili (või kausta).',
            meta: 'Üks asi korvi.',
          },
          {
            cmd: 'git add -p',
            text: '— näitab muudatusi tükkidena (hunks) ja küsib iga kohta; uusi (untracked) faile ei paku.',
            meta: 'Sorteerid hunniku läbi ja paned korvi ainult vajaliku.',
          },
        ],
      },
      commit: {
        title: 'Sildiga kast',
        art: 'Pööning. Kastide virn, igal pildiga silt: all kuusk, selle peal jõulukuul. Inimene kleebib majakesega sildi uuele kollasele kastile virna otsas. Kõrval on tühi rataste peal korv ja virna vastu on toetatud vana portree käbiga oravast.',
        line: 'Mis selles kastis on?',
        move: '$ git commit -m "…"',
        hint: 'sõnum kohe, ilma redaktorita',
        does: {
          text: 'Salvestab indeksi sisu uue commitina praeguse haru ajalukku: autori, kuupäeva ja sõnumiga. Töökaust ei muutu; commit jääb kohalikuks, kuni teed `git push`.',
          meta: 'Pakid asjad kasti, paned sildi peale ja viid pööningule.',
        },
        tip: 'Üks commit, üks mõte; kirjuta sõnumisse „miks“, mitte ainult „mis“.',
        opts: [
          {
            cmd: 'git commit -a',
            text: '— lisab kõigepealt ise jälgitavate failide muudatused (muudetud ja kustutatud), aga mitte uusi faile. Tavaliselt kirjutatakse koos sõnumiga: `git commit -am "…"`.',
            meta: 'Tuttav pööningule, uus jääb.',
          },
          {
            cmd: 'git commit --amend',
            text: '— asendab viimase commiti uuega (praeguse indeksi ja/või uue sõnumiga). Ära tee seda commitiga, mis on juba käsuga `git push` ära saadetud.',
            meta: 'Vahetad pööningult toodud kasti sildi, enne kui see ära saadetakse.',
          },
        ],
      },
      log: {
        title: 'Perealbum',
        art: 'Lahtine rohelises kaanes perealbum. Neli fotot vanimast alates: majake puuga, kilpkonn, kaks inimest kõrvuti, meri ja päike; iga foto all loetamatu allkiri ja kuupäev, 09.11.1996 kuni 15.07.2007.',
        line: 'Kas soovite albumit vaadata?',
        move: '$ git log',
        hint: 'kommitite ajalugu, uusim eespool',
        does: {
          text: 'Näitab praeguse haru commitide ajalugu, uusim eespool: räsi, autor, kuupäev, sõnum.',
          meta: 'Lehitsed albumit viimasest fotost tagasi.',
        },
        tip: 'Pikk nimekiri avaneb lehitsejas (pager): `q` väljub, `/` otsib.',
        opts: [
          {
            cmd: 'git log --oneline',
            text: '— lühendatud räsi ja sõnumi esimene rida.',
            meta: 'Ainult allkirjad fotode all.',
          },
          {
            cmd: 'git log --graph',
            text: '— joonistab joontega harud ja ühendamised.',
            meta: 'Sugupuu fotohunniku asemel.',
          },
          {
            cmd: 'git log -p',
            text: '— näitab iga commiti muudatusi.',
            meta: 'Iga foto all: mis täpselt muutus.',
          },
          {
            cmd: 'git log -- <fail>',
            text: '— ainult commitid, mis seda faili muutsid.',
            meta: 'Kõik ühe inimese fotod.',
          },
        ],
      },
      diff: {
        title: 'Kas kõik on plaanipärane?',
        art: 'Inimene toas hoiab korteri plaani ja võrdleb seda sellega, mida näeb. Plaanil on ümmargune laud, aga toas on sellest järel ainult kontuur põrandal; plaanil on põrandalamp tugitooli kõrval, toas aga teises otsas; vana tugitool on sama. Seinal portree kameeleonist, kes hoiab oma fotot, kus ta on teist värvi, ja nende vahel märk „ei võrdu“.',
        line: 'Leia kolm erinevust',
        move: '$ git diff',
        hint: 'muutunud, aga veel indekseerimata',
        does: {
          text: 'Näitab rida-realt, mis muutus: `-` eemaldatud rida, `+` lisatud. Ilma valikuteta võrdleb töökausta indeksiga ehk näitab muudatusi, mida pole veel käsuga `git add` lisatud; uusi (untracked) faile ei näita.',
          meta: 'Võrdled „enne“ ja „pärast“ viimase pisiasjani.',
        },
        tip: 'Pärast käsku `git add` on tavaline `git diff` tühi, aga muudatused pole kuhugi kadunud: need on nüüd indeksis ja `git diff --staged` näitab neid.',
        opts: [
          {
            cmd: 'git diff --staged',
            text: '— indeks võrreldes viimase commitiga ehk see, mis läheb järgmisse commiti.',
            meta: 'Vaatad korvi, enne kui selle pööningule viid.',
          },
          {
            cmd: 'git diff HEAD',
            text: '— kõik muudatused võrreldes viimase commitiga, lisatud ja lisamata.',
            meta: 'Võrdled kogu tuba albumi viimase fotoga.',
          },
          {
            cmd: 'git diff --stat',
            text: '— ainult millised failid muutusid ja mitu rida.',
            meta: 'Erinevuste loend ilma üksikasjadeta.',
          },
        ],
      },
      merge: {
        title: 'Uus naaber',
        line: 'Proovime koos elada',
        move: '$ git merge <haru>',
        hint: 'ühenda haru praegusega',
        does: {
          text: 'Ühendab teise haru kommitid praegusesse harusse. Kui praegusel harul pole vahepeal uusi kommitte, liigutab git selle lihtsalt edasi (fast-forward); muidu loob kahe vanemaga ühendamiskommiti. Kui mõlemad harud muutsid samu ridu, peatub git konfliktil ja ootab, kuni see lahendatakse.',
          meta: 'Keegi kolib sinu juurde oma kastidega; kus kaks ühesugust veekeetjat tahavad samale kohale, otsustad sina.',
        },
        tip: 'Konflikt? Paranda märgitud failid, siis `git add <fail>` ja `git commit`. Mõtlesid ümber? `git merge --abort` taastab kõik nii, nagu oli enne ühendamist.',
        opts: [
          {
            cmd: 'git merge --no-ff <haru>',
            text: '— alati ühendamiskommit, isegi kui fast-forward oleks piisanud: ajaloost on näha, et haru oli eraldi.',
            meta: 'Näed, milliste asjadega naaber sisse kolis.',
          },
          {
            cmd: 'git merge --squash <haru>',
            text: '— viib kõik haru muudatused indeksisse ühe muudatusena, ilma ühendamiskommiti ja haruga seoseta; edasi `git commit`.',
            meta: 'Pakid kõik naabri kastid lahti ja paned asjad ühte enda kasti.',
          },
          {
            cmd: 'git merge --abort',
            text: '— konflikti ajal taastab ühendamiseelse seisu.',
            meta: 'Naaber kolib oma asjadega välja.',
          },
        ],
        art: 'Vasakul astub avatud välisuksest sisse naeratav inimene, kandes kasti kollase kleebisega; mõned samasugused kastid seisavad juba toas. Paremal vaatab pererahvas, käsi lõua juures, tööpinda, kus seisavad kõrvuti kaks ühesugust veekeetjat, tema hele ja uustulnuka kollane, nende vahel küsimärk. Tööpinna kohal riiulil tema enda kastid ilma kleebisteta. Seinal portree kahest kassist, hallist ja heledast, kes nuusutavad teineteist ninapidi.',
      },
      fetch: {
        title: 'Mis meile kingiti?',
        line: 'Kas vaatame kiiresti kuuse all olevad kingid üle?',
        move: '$ git fetch',
        hint: 'mis on serveris uut, sinu juures ei muutu midagi',
        does: {
          text: 'Laadib kaughoidlast alla uued kommitid ja harud ning uuendab `origin/…`. Sinu harud ja töökaust ei muutu: uut näed käsuga `git log origin/main`, liita saad käsuga `git merge` või `git rebase`.',
          meta: 'Kingid on juba kuuse all: neid võib raputada ja silte lugeda, aga lahti pakkida on veel vara.',
        },
        tip: 'Ohutu käsk: seda võib käivitada millal tahes, et teada saada, mis serveris muutus.',
        opts: [
          {
            cmd: 'git fetch --prune',
            text: '— eemaldab kohalikud `origin/…`, mida serveris enam pole.',
            meta: 'Viskad ära sildid kingitustelt, mis on juba ära viidud.',
          },
          {
            cmd: 'git fetch --all',
            text: '— kõigist kaughoidlatest, mitte ainult `origin`-ist.',
            meta: 'Kontrollid kõiki kohti, kuhu kingid võivad olla peidetud.',
          },
          {
            cmd: 'git fetch origin <haru>',
            text: '— ainult üks haru.',
            meta: 'Raputad ainult ühte kinki.',
          },
        ],
        art: 'Paremal kuusk tähega ja selle all pakitud kingid oranžide paeltega. Inimene põlvitab ühel põlvel kuuse juures, hoiab üht kinki kõrva ääres ja raputab seda, et ära arvata, mis sees on, kuid lahti ei paki. Seinal portree koerast, kink suus.',
      },
      pull: {
        title: 'Kingi lahtipakkimine',
        line: 'Oh, sellist mul veel polnud',
        move: '$ git pull',
        hint: 'too serverist uus ja ühenda kohe',
        does: {
          text: 'See on `git fetch` ja kohe saadu ühendamine praeguse haruga. Kui ajalood on lahku läinud (uued kommitid on nii serveris kui ka sinu juures), peatub git 2.43 ja palub valida: ühendamine või `git pull --rebase` (seade `pull.rebase`); kui saab lihtsalt edasi kerida, läheb kõik läbi küsimusteta.',
          meta: 'Kinki ei toodud lihtsalt kohale: pakid selle kohe lahti ja see võtab oma koha sinu kodus.',
        },
        tip: 'Enne `git pull` kommiti või peida oma muudatused (`git stash`): nii on konflikti korral lihtsam asjal silma peal hoida.',
        opts: [
          {
            cmd: 'git pull --rebase',
            text: '— pärast fetch-i tõstab sinu kohalikud kommitid saadute peale; ajalugu jääb sirgeks.',
            meta: 'Teiste kingid lähevad hunnikusse esimesena, sinu omad peale.',
          },
          {
            cmd: 'git pull --ff-only',
            text: '— uuendab ainult siis, kui saab lihtsalt edasi kerida; muidu peatub ja ei muuda midagi.',
            meta: 'Pakid lahti ainult siis, kui sul on kindlasti ruumi.',
          },
          {
            cmd: 'git pull origin <haru>',
            text: '— kindlast kaugharust.',
            meta: 'Pakid lahti ainult lähedase inimese kingi.',
          },
        ],
        art: 'Vasakul virn majapidamise enda pakitud asju: värvita kastid, igaühel pildiga silt (majake, raamat, tass). Nende kõrval seisavad kingid oranžide paeltega; põlvili inimene hoiab enda ees kampsunit, mille ta just avatud kastist välja võttis, üle kasti ääre ripub pael ja kõrval on kortsus paber. Paremal kuusk. Seinal portree kassipojast, kes tõmbab kingilt oranži paela.',
      },
      push: {
        title: 'Täis riiul',
        line: 'Aeg kingid teele saata',
        move: '$ git push',
        hint: 'saada oma kommitid serverisse',
        does: {
          text: 'Saadab sinu kommitid kaugharusse. Kui seal on kommitte, mida sul pole, lükkab git push-i tagasi (rejected): kõigepealt `git pull`, siis uuesti `git push`.',
          meta: 'Viid oma paki postkontorisse, kus kõik seda näevad.',
        },
        tip: 'Pärast push-i näevad kommitte kõik: ära kirjuta neid ümber (`git commit --amend`, `git rebase`), muidu tuleb need jõuga saata.',
        opts: [
          {
            cmd: 'git push -u origin <haru>',
            text: '— uue haru esimene push: jätab meelde, millise kaugharuga sinu oma seotud on, ja edaspidi piisab `git push`-ist.',
            meta: 'Postkontor jätab sinu aadressi meelde.',
          },
          {
            cmd: 'git push --force-with-lease',
            text: '— kirjutab kaugharu üle ainult siis, kui seal pole teiste uusi kommitte.',
            meta: 'Vahetad oma paki, olles kontrollinud, et keegi pole enda oma kõrvale pannud.',
          },
          {
            cmd: 'git push origin --delete <haru>',
            text: '— kustutab haru serverist.',
            meta: 'Võtad oma nime postkastilt maha.',
          },
        ],
        careful: [
          '`git push --force` kirjutab kaugharu üle: teiste kommitid, mida sul pole, kaovad serverist.',
          'Kui on tõesti vaja ümber kirjutada, kasuta `git push --force-with-lease` ja ära tee seda kunagi ühisel harul (`main`).',
        ],
        art: 'Postkontori ühine riiul on täis teiste inimeste pakke aadresside ja markidega, selle kohal ümbrikuga silt. Vasakul olev inimene surub kogu jõust täis riiulile oma paki oranži paelaga ja teises otsas kukub kellegi teise pakk põrandale. Seinal portree kirjatuvist kirjaga.',
      },
      show: {
        title: 'Üks foto',
        line: 'See päev, kui',
        move: '$ git show <kommit>',
        hint: 'üks kommit tervikuna',
        does: {
          text: 'Näitab ühte objekti: kommiti puhul autorit, kuupäeva, sõnumit ja muudatusi (diff); räsi esimesest 7 märgist piisab. Ilma argumentideta näitab viimast kommitit (`HEAD`). Ei muuda midagi.',
          meta: 'Võtad pere fotoalbumist ühe foto ja vaatad seda lähedalt, koos kuupäevaga.',
        },
        tip: '`git log`, et kommit leida, `git show <räsi>`, et seda vaadata.',
        opts: [
          {
            cmd: 'git show <kommit>:<fail>',
            text: '— fail sellisena, nagu see oli selles kommitis.',
            meta: 'Milline tuba sel päeval välja nägi.',
          },
          {
            cmd: 'git show --stat <kommit>',
            text: '— ainult muudetud failide loend ja muudetud ridade arv.',
            meta: 'Ainult foto allkiri.',
          },
        ],
        art: 'Laual on avatud rohelise kaanega pere fotoalbum; ühest kohast on alles ainult fotonurgad ja kuupäev 25.12.2026, fotot pole. Inimene seisab kõrval ja uurib just seda fotot lähedalt: kaks inimest kummalgi pool kuuske, all sama kuupäev. Seinal portree koerast rohelise võitjarosetiga nagu koertenäitusel.',
      },
      revert: {
        title: 'Vanad tapeedid',
        line: 'Eelmised olid paremad. Paneme need tagasi',
        move: '$ git revert <kommit>',
        hint: 'uus kommit, mis tühistab vana',
        does: {
          text: 'Loob uue kommiti, mis tühistab antud kommiti muudatused; sõnumi jaoks avaneb redaktor. Ajalugu ümber ei kirjutata, seega on see ohutu viis tühistada midagi, mis on juba käsuga `git push` saadetud.',
          meta: 'Uusi tapeete maha ei kisu: kleebid vana mustri nende peale uue kihina.',
        },
        tip: 'Kommiti, mida keegi pole veel näinud, saab eemaldada ka käsuga `git reset`; serveris olevat ainult käsuga `git revert`. Ühendamiskommiti tühistab `git revert -m 1 <ühendamiskommit>`, kus 1 on selle haru number, kuhu naased (tavaliselt põhiharu).',
        opts: [
          {
            cmd: 'git revert --no-edit <kommit>',
            text: '— sama, aga vaikesõnumiga „Revert "…"“, ilma redaktorita.',
            meta: 'Kleebid kohe, ilma proovimata.',
          },
          {
            cmd: 'git revert HEAD',
            text: '— tühistab viimase kommiti.',
            meta: 'Kleebid uuesti ainult viimase riba.',
          },
          {
            cmd: 'git revert --no-commit <kommit>',
            text: '— tühistab muudatused töökaustas ja indeksis ilma kommitita, et koguda mitu tühistust ühte kommitisse.',
            meta: 'Võtad maha mitu riba ja kleebid ühe korraga.',
          },
        ],
        art: 'Seina vasakul pool on vana lainelise triibuga tapeet, paremal uus täpiline. Inimene taburetil kleebib vana lainelist mustrit uuesti uue tapeedi peale: üks kollane riba on juba üleval, järgmise alumine ots on veel tal käes; serv näitab, et uus tapeet jäi alla. Põrandal liimiämber pintsliga. Seinal portree kollasest krabist, nool vasakule.',
      },
      'cherry-pick': {
        title: 'Vanaema retsept',
        line: 'Oh, minu lemmikpirukas. Pean endale ümber kirjutama',
        move: '$ git cherry-pick <kommit>',
        hint: 'ühe kommiti koopia praegusesse harusse',
        does: {
          text: 'Võtab ühe kommiti muudatused teisest harust ja rakendab need praeguses harus uue kommitina, uue räsiga. Originaal jääb oma harule.',
          meta: 'Kirjutad ühe retsepti vanaema vihikust oma vihikusse; vanaemal jääb see ka alles.',
        },
        tip: 'Konflikt? Paranda, `git add <fail>`, siis `git cherry-pick --continue`. Mõtlesid ümber? `git cherry-pick --abort`.',
        opts: [
          {
            cmd: 'git cherry-pick <alates>..<kuni>',
            text: '— mitu kommitit järjest, ilma `<alates>`-ita endata.',
            meta: 'Mitu retsepti järjest.',
          },
          {
            cmd: 'git cherry-pick -x <kommit>',
            text: '— lisab sõnumisse rea „(cherry picked from commit …)“.',
            meta: 'Kirjutad retsepti alla: „vanaemalt“.',
          },
          {
            cmd: 'git cherry-pick -n <kommit>',
            text: '— toob kommiti muudatused töökausta ja indeksisse ilma kommitita, et saaksid neid parandada või mitu ühte kommitisse koguda.',
            meta: 'Kirjutad retsepti ümber ja lisad oma muudatused, enne kui puhtalt kirja paned.',
          },
        ],
        art: 'Laual on kaks avatud retseptivihikut. Vasakul vanaema oma: suur ja vana, kulunud kaane ja paelast järjehoidjaga; ühel lehel pott, teisel kirsipirukas. Paremal väiksem spiraalvihik kollase kaanega: ühel lehel kauss söögipulkadega, teisel sama pirukas, alles poolenisti joonistatud. Inimene seisab laua ees, kummardub oma vihiku kohale ja joonistab pastakaga pirukat ümber. Seinal portree rästast, kahe kollase kirsiga nokas.',
      },
      reset: {
        title: 'Kuusele või prügikasti',
        line: 'See kuusele, see prügisse. Peaasi, et segi ei aja',
        move: '$ git reset HEAD~1',
        hint: 'võta viimane kommit maha, muudatused jäävad failidesse',
        does: {
          text: 'Liigutab praeguse haru teisele kommitile (nt `HEAD~1` – üks tagasi). Mis juhtub mahavõetud kommitite muudatustega, sõltub režiimist: `git reset --soft` korral jäävad need indeksisse, tavalise `git reset` korral ainult töökausta, `git reset --hard` korral kaovad.',
          meta: 'Pakid lahti kasti pööningult: midagi läheb kuusele, midagi prügikasti.',
        },
        tip: 'Kui kommiti asemel on fail, võtab `git reset <fail>` faili lihtsalt indeksist välja, nagu `git restore --staged <fail>`.',
        opts: [
          {
            cmd: 'git reset --soft HEAD~1',
            text: '— võtab viimase kommiti maha; muudatused jäävad indeksisse, valmis uueks kommitiks.',
            meta: 'Ehe jääb kasti, käepärast.',
          },
          {
            cmd: 'git reset --hard HEAD~1',
            text: '— võtab kommiti maha ja kustutab muudatused indeksis ja töökaustas.',
            meta: 'Ehe lendab prügikasti.',
          },
        ],
        careful: [
          '`git reset --hard` kustutab kommitimata muudatused jäädavalt.',
          'Mahavõetud kommitid leiab veel `git reflog`-ist, kuni git need ära koristab. Serveris olevaid kommitte ära võta maha käsuga `git reset`: nende jaoks on `git revert`.',
        ],
        art: 'Kodus on ehitud kuusk, selle all avatud kollane kast pööningult. Inimene seisab prügikasti ja kuuse vahel: ühe käega riputab ta terve kuuseehte kuusele, teisega viskab katkise prügikasti. Seinal portree kuldkalast akvaariumis.',
      },
      reflog: {
        title: 'Kuulide nimekiri',
        line: 'Väikesed kuulid — oli 10, nüüd 8',
        move: '$ git reflog',
        hint: 'kus HEAD on käinud, samm-sammult',
        does: {
          text: 'Näitab kohalikku logi kõigist kohtadest, kus `HEAD` on olnud, uusim eespool: kommitid, haruvahetused, `git reset`, `git rebase`. Nii leitakse kommit, mis on `git log`-ist kadunud.',
          meta: 'Nimekirja on kirja pandud iga muutus: oli 10 kuuli, nüüd on 8, ja on näha, millal kaks kadusid.',
        },
        tip: 'reflog on kohalik ja ajutine: serveris seda pole ja vanad kirjed koristab git aja jooksul ära (vaikimisi 90 päeva pärast, kättesaamatute kommitite kirjed 30 päeva pärast).',
        opts: [
          {
            cmd: 'git reflog show <haru>',
            text: '— ühe haru logi.',
            meta: 'Ainult rida väikeste kuulide kohta.',
          },
          {
            cmd: 'git branch <nimi> HEAD@{2}',
            text: '— toob kadunud kommiti tagasi uue haruna.',
            meta: 'Nimekirjast näed, millal kõik oli veel paigas.',
          },
        ],
        art: 'Kodus on ehitud kuusk ja nurgas prügikast katkise kuuseehtega. Inimene kuuse juures loeb rohelisel kirjutusalusel olevat nimekirja: igal real on väike kuusekuul ja loendusjooned, üks rida on ringiga ümbritsetud; inimene heidab pilgu kuusele ja loeb. Seinal portree rotist prügikasti serval.',
      },
      rebase: {
        title: 'Uus alus',
        line: 'Laome ilusti, et ei kukuks!',
        move: '$ git rebase main',
        hint: 'sinu kommitid värske main-i peale',
        does: {
          text: 'Tõstab praeguse haru kommitid nii, nagu oleks haru alustatud mujalt (nt uuemast `main`-ist): iga kommit rakendatakse uuesti ja saab uue räsi. Ajalugu muutub sirgeks, ilma ühendamiskommitideta.',
          meta: 'Sinu kastide alla lükati uus kast ja sina laod enda omad jälle peale, ettevaatlikult, et need ei kukuks.',
        },
        tip: 'Konflikt? Paranda, `git add <fail>`, siis `git rebase --continue`. Mõtlesid ümber? `git rebase --abort`.',
        opts: [
          {
            cmd: 'git rebase -i HEAD~3',
            text: '— avab kolme viimase kommiti loendi: ühenda, nimeta ümber, viska välja, muuda järjekorda.',
            meta: 'Laod kolm pealmist kasti ümber.',
          },
          {
            cmd: 'git rebase --abort',
            text: '— katkestab rebase-i poole pealt.',
            meta: 'Paned kastid tagasi nii, nagu need olid.',
          },
        ],
        careful: [
          'Rebase kirjutab kommitid ümber: kui need on juba saadetud (`git push`), läheb sinu ajalugu teiste omast lahku.',
          'Tee rebase-i ainult oma veel saatmata kommititega. Kui midagi läheb valesti, leiad vana seisu `git reflog`-ist.',
        ],
        art: 'Pööning. Pildisiltidega kastide virn: all kast raamatutega, selle peal uuem kast halloweeni kõrvitsaga ja peale asetab inimene ettevaatlikult kaks kollast kasti, ühe sünnipäevatordi ja teise mängukaruga, ning hoiab neid, et need ümber ei kukuks. Seinal portree hallist kassist, kes istub kastidel.',
      },
      blame: {
        title: 'Nimekiri külmkapil',
        line: 'Kes viinamarjad toob?',
        move: '$ git blame <fail>',
        hint: 'kes ja millal iga rida muutis',
        does: {
          text: 'Näitab faili iga rea kohta, millises kommitis, millal ja kes seda viimati muutis. Ei muuda midagi.',
          meta: 'Õhtusöögi nimekirja iga rea juures on selle näoke, kes rea lisas: tead, keda küsida.',
        },
        tip: 'Kommit leitud? Vaata seda tervikuna: `git show <räsi>`. „Blame“ ei tähenda siin süüd, vaid seda, keda rea kohta küsida.',
        opts: [
          {
            cmd: 'git blame -L 10,20 <fail>',
            text: '— ainult read 10 kuni 20.',
            meta: 'Vaatad ainult viinamarjade rida.',
          },
          {
            cmd: 'git blame -w <fail>',
            text: '— ei arvesta tühikute muudatusi.',
            meta: 'Rida, kus parandati ainult taanet, jääb esimese autori omaks.',
          },
          {
            cmd: 'git blame <kommit> -- <fail>',
            text: '— fail sellisena, nagu see oli antud kommitis.',
            meta: 'Nimekiri sellisena, nagu see oli eile.',
          },
        ],
        art: 'Külmkapil rohelise magneti all ripub nimekiri, kes mida õhtusöögile toob: iga rida algab kauba pildiga, on kirjutatud erineva käekirjaga ja lõpeb selle näokesega, kes rea lisas; samad näokesed ripuvad fotomagnetitena sügavkülmiku uksel. Inimene hoiab suurendusklaasi rohelise viinamarja rea lõpu kohal ja klaasis on näha lipsuga näoke. Jalgade juures tühi ostukott. Seinal portree koerast, roheline sokk suus.',
      },
      bisect: {
        title: 'Läbipõlenud pirn',
        line: 'Ahaa, seal see probleem ongi',
        move: '$ git bisect start',
        hint: 'alusta selle kommiti otsimist, mis asja katki tegi',
        does: {
          text: 'Otsib kommitit, mis midagi katki tegi, poolitades: ütled, kus see veel töötas (`git bisect good <kommit>`) ja kus enam mitte (`git bisect bad`), git lülitub keskmisele kommitile, sina kontrollid ja teatad tulemuse. Mõne sammuga on süüdlane kommit leitud.',
          meta: 'Tulede vanik ei põle: kontrollid ühte poolt, siis poolt sellest, mis jäi, ja nii kuni selle ühe pirnini.',
        },
        tip: 'Lõpus viib `git bisect reset` tagasi harule, kust otsimine algas.',
        opts: [
          {
            cmd: 'git bisect run <käsk>',
            text: '— git käivitab käsu igal sammul ise ja loeb selle väljumiskoodi: 0 on „hea“, 125 on „jäta vahele“, 1 kuni 124 ja 126–127 on „halb“, üle 127 lõpetab otsimise.',
            meta: 'Kontrollid pirne testriga, mitte silma järgi.',
          },
          {
            cmd: 'git bisect skip',
            text: '— seda kommitit ei saa kontrollida (nt see ei kompileeru): git võtab naaberkommiti.',
            meta: 'Pirn ei lähe pessa — võtad kõrvaloleva.',
          },
          {
            cmd: 'git bisect reset',
            text: '— lõpetab otsimise ja viib tagasi algsele harule.',
            meta: 'Riputad vaniku tagasi.',
          },
        ],
        art: 'Üle seina ripub kahe naela küljes jõuluvalgusti ja ükski pirn ei põle. Vasaku poole ja järgmise veerandi all on linnukestega sulud: need osad on kontrollitud, piiridel rohelised pesulõksud. Inimene on ülejäänud osast pirni välja võtnud ja hoiab seda valguse poole: klaas on tume, hõõgniit katki; teises käes varupirn. Seinal portree meriseast, kes närib valguskette juhet.',
      },
      tag: {
        title: 'Silt purgil',
        line: 'Et oleks kergem leida',
        move: '$ git tag v1.0',
        hint: 'märk praegusel kommitil',
        does: {
          text: 'Paneb kommitile püsiva märgi, tavaliselt versiooninumbri (`v1.0`). Erinevalt harust ei liigu silt (tag) uute kommitidega kaasa: see näitab alati samale kommitile.',
          meta: 'Ühesuguste moosipurkide seas kleebid sildi oma lemmikule, et see hiljem kergemini üles leida.',
        },
        tip: 'Tavaline `git push` silte ei saada: vaja on `git push origin v1.0` või `git push --tags`.',
        opts: [
          {
            cmd: 'git tag',
            text: '— siltide loend.',
            meta: 'Vaatad üle kõik sildiga purgid.',
          },
          {
            cmd: 'git tag -a v1.0 -m "…"',
            text: '— annoteeritud silt autori, kuupäeva ja sõnumiga, väljalasete jaoks.',
            meta: 'Silt aastaarvu ja allkirjaga, kes keetis.',
          },
          {
            cmd: 'git tag -d v1.0',
            text: '— kustutab sildi kohalikult; serveris jääb see alles, kuni käivitad `git push origin --delete v1.0`.',
            meta: 'Kraabid sildi oma purgilt maha.',
          },
        ],
        art: 'Sahvris on riiul täis ühesuguseid moosipurke riidest kaantega; kahel purgil on heledad sildid 2024 ja 2025. Inimene põlvitab riiuli juures ja surub kollase sildi 2026 alumisel riiulil kõige uuema purgi külge. Kõrval kollaste siltide rull. Seinal portree koerast, kaelarihmas kollane nimesilt.',
      },
    },
  },
};
