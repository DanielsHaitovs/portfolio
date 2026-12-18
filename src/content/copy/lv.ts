import type { Copy } from "./types";

// Redzams BUJ sadaļā. Atjaunot, kad mainās grafiks.
const availability = "Šobrīd varu uzņemties jaunus projektus.";

export const lv: Copy = {
  role: "Senior full-stack izstrādātājs",
  seo: {
    title: "Daniels Haitovs · Ārštata full-stack izstrādātājs e-komercijai (ES)",
    description:
      "Senior ārštata full-stack izstrādātājs Rīgā e-komercijai ES: Magento 2, Next.js, NestJS, Stripe, iDEAL un BLIK maksājumi. Fiksēta cena vai 80 €/h.",
    keywords: [
      "ārštata full-stack izstrādātājs", "Magento 2 izstrādātājs", "Next.js izstrādātājs", "NestJS izstrādātājs",
      "Stripe integrācija", "iDEAL integrācija", "BLIK maksājumi", "headless commerce", "e-komercijas izstrādātājs",
      "ārštata programmētājs Latvijā", "ārštata programmētājs Rīgā", "BigCommerce izstrādātājs", "interneta veikala izstrāde",
    ],
  },
  nav: { home: "sākumlapa", work: "Darbi", services: "Pakalpojumi", faq: "BUJ", hire: "Sazināties", linkedin: "LinkedIn profils", language: "Valoda" },
  hero: {
    eyebrow: "Ārštata · Rīga, Latvija · visā ES",
    h1Extra: "ārštata izstrādātājs e-komercijai, Magento 2, Next.js un maksājumiem",
    left: "Senior full-stack",
    right: "Būvēts produkcijai",
    sub: "Pirkuma noformēšana, maksājumi un integrācijas, kas turpina strādāt, kad caur tām plūst īsta nauda.",
    cta: "Bezmaksas apskate",
    seeWork: "Skatīt darbus",
  },
  features: [
    { icon: "card", lines: ["Maksājumi un", "apmaksa"] },
    { icon: "stack", lines: ["Headless", "commerce"] },
    { icon: "node", lines: ["ERP un", "tirdzniecības vietnes"] },
    { icon: "bolt", lines: ["Augstas slodzes", "Node.js"] },
  ],
  intro:
    "Septiņi gadi ar interneta veikaliem, maksājumu plūsmām un platformām Nīderlandē, Latvijā un Lielbritānijā. Headless commerce, Stripe, ERP un tirdzniecības vietņu sinhronizācija, NestJS servisi zem slodzes.",
  outro: "Ja caur to plūst īsta nauda, tam jāstrādā. Es parūpējos, lai tā būtu.",
  bigWord: "Tam jāstrādā",
  stage: {
    label: "Mobilā pirkuma noformēšanas ilustrācija",
    checkout: "Apmaksa",
    items: "2 preces",
    card: "Karte",
    synced: "Webhook saņemts · pasūtījums sinhronizēts",
    pay: "Maksāt",
    localMethods: "Vietējās metodes",
    stock: "Krājumi · 3 noliktavas",
    underLoad: "p95 zem slodzes",
    order: "Pasūtījums",
  },
  work: {
    heading: "Izvēlēti darbi",
    sub: "Sistēmas, ko esmu projektējis, izbūvējis un uzturējis darbībā, ar īstiem pasūtījumiem un īstu naudu.",
    ownHeading: "Paša produkti",
    ownSub: "Produkti, ko projektēju un būvēju pats, ar mākslīgo intelektu tur, kur tas palīdz.",
  },
  cases: [
    {
      meta: "Fintech maksājumu vārteja · Rīga · 2025–šobrīd",
      title: "Maksājumu vārteja, stabila zem slodzes",
      body: "Maksājumu vārteju, kas apstrādā 10 transakcijas sekundē un turpina augt, padarīju no nestabilas par stabilu. Indeksēju un kešoju tabulu ar 4 miljoniem rindu, lēnos uzdevumus pārcēlu uz BullMQ un Redis ar pub/sub un dead-letter rindu, izveidoju callback inbox un pievienoju slodzes un ielaušanās testus, žurnalēšanu un vairāk nekā 10 integrācijas.",
      result: "Galvenais vaicājums no 20 s līdz 0,4 s; 10 callback apstrādāti ātrāk par 3 ms",
    },
    {
      meta: "Nīderlandes ražotājs · 7 valstis · 2022–2025",
      title: "No Magento uz headless BigCommerce",
      body: "Strādāju pie tā, lai ražotāju, kas pārdod Nīderlandē, Vācijā, Francijā, Spānijā, Itālijā, Polijā un Lielbritānijā, kā arī Amazon katrā no šīm valstīm, pārceltu uz headless BigCommerce. Izveidoju un uzturēju NestJS servisus un integrācijas pasūtījumiem, klientiem, atlaidēm, mārketingam, Amazon kanāliem, Stripe, DHL un B2B partneriem.",
      result: "Tūkstošiem pasūtījumu dienā no 14 veikaliem uz produkciju bez manuāliem soļiem",
    },
    {
      meta: "Modes mazumtirgotājs · Rīga · 2023–šobrīd",
      title: "Headless Magento, savienots ar ERP",
      body: "Vadu headless Magento 2 veikala uz ScandiPWA arhitektūru. Integrēju ERP un ar roku atjaunotos krājumus aizstāju ar vienu automātisku sinhronizāciju starp noliktavām un Farfetch, Miinto, Koongo un Moneo, kā arī sezonas precēm, kampaņām, atribūtiem, SEO, atskaitēm un B2B plūsmām.",
      result: "Simtiem tūkstošu SKU sinhronizēti, krājumi vairs netiek atjaunoti ar roku",
    },
    {
      meta: "Magento aģentūra · Rīga · 2021",
      title: "Trīs Magento 2 zīmolu veikali viena gada laikā",
      body: "Full-stack darbs pie B&B Italia, Scarpe&Scarpe un Aspesi veikaliem: frontend, backend un integrācijas multi-store vidē ar vairākām tēmām. Izveidoju pielāgotus moduļus, paplašināju administrācijas paneli un pielāgoju trešo pušu spraudņus katram zīmolam.",
      result: "Trīs starptautisku zīmolu veikali palaisti viena gada laikā",
    },
    {
      meta: "Ceļojumu rezervāciju jaunuzņēmums · Rīga · 2025",
      title: "Ceļojumu rezervāciju platforma",
      body: "No sākuma līdz beigām izveidoju Next.js platformu ceļojumu paketu meklēšanai, filtrēšanai un rezervēšanai, savienotu ar Waavo ceļojumu piedāvājumu API un Paysera maksājumiem rezervācijām reāllaikā.",
      result: "No meklēšanas līdz apmaksātai rezervācijai vienā plūsmā, veidots SEO vajadzībām",
    },
    {
      meta: "Ūdens aku urbšanas uzņēmums · Rīga · 2026",
      title: "Klientu piesaistes vietne ar tiešsaistes pierakstu",
      body: "No sākuma līdz beigām izpētīju, izstrādāju dizainu un izveidoju uzņēmuma Next.js vietni ar REST API pierakstam uz vizītēm, automātiskiem e-pasta apstiprinājumiem un Google Analytics un Search Console uzskaiti.",
      result: "SEO vērtējums 100/100 palaišanas brīdī",
    },
  ],
  products: [
    {
      meta: "Paša produkts · izstrādē · 2023–šobrīd",
      title: "E-komercijas un ERP platforma",
      body: "Platforma, kurā uzņēmums dažos klikšķos var izveidot B2B un B2C veikalu ar iebūvētu ERP, noliktavu, pārdošanu un grāmatvedību. Projektēta un būvēta vienatnē: NestJS servisi vārtejai, lietotājiem un lomām, auditam un katalogam, Next.js darba vide, vairāku nomnieku atbalsts, MFA, mTLS starp servisiem, idempotenti pieprasījumi un uzticama ziņojumu apmaiņa caur RabbitMQ.",
      result: "Arhitektūra, backend, UI, infrastruktūra un monitorings, viss būvēts vienatnē",
    },
    {
      meta: "Paša produkts · MI · 2026",
      title: "MI grāmatvedības asistents",
      body: "Grāmatvedības serviss ar iebūvētu mākslīgo intelektu, kas iesaka un konsultē par privātpersonas un uzņēmuma ienākumiem un finanšu noteikumiem saskaņā ar Latvijas likumiem. Importē bankas izrakstus no PDF, Excel un Word failiem, glabā datus īpašnieka datorā un pieslēdzas ar autentifikatora lietotni.",
      result: "Strādājošs prototips, 196 commit sešās nedēļās",
    },
    {
      meta: "Paša produkts · MI · 2026",
      title: "MI tirdzniecības darbstacija",
      body: "Lasa finanšu ziņas, tiklīdz tās publicētas, novērtē tās ar Claude (ar atslēgvārdu rezerves variantu) un apvieno ar tehniskajiem indikatoriem pirkšanas, pārdošanas vai turēšanas ieteikumos. Salīdzina stratēģijas jebkuram simbolam un sūta orderus uz Interactive Brokers caur REST, aiz riska limitiem, orderu priekšskatījuma, avārijas slēdža un audita žurnāla. Katru orderi apstiprina cilvēks.",
      result: "Simulatora, paper un live režīmi; 246 commit divās nedēļās",
    },
  ],
  numbers: [
    ["7", "gadi e-komercijā un fintech"],
    ["50x", "ātrāks galvenais vaicājums tabulā ar 4 miljoniem rindu maksājumu vārtejā"],
    ["14", "veikali 7 valstīs, pasūtījumi nonāk produkcijā bez manuāliem soļiem"],
    ["3", "Magento zīmolu veikali palaisti viena gada laikā: B&B Italia, Aspesi, Scarpe&Scarpe"],
  ],
  about: {
    heading: "Sveiki, esmu Daniels",
    photoAlt: "Daniela Haitova portrets",
    paragraphs: [
      "Esmu senior full-stack izstrādātājs Rīgā. 2019. gadā sāku Scandiweb, testējot lielus Magento veikalus, pēc tam 77Agency, kas ir Jakala grupas daļa, būvēju Magento 2 veikalus tādiem zīmoliem kā B&B Italia un Aspesi.",
      "2022. gadā mēneša laikā pārcēlos uz Nīderlandi, lai sāktu darbu Goedgemerkt, kur strādāju pie headless commerce platformas, NestJS servisiem un integrācijām ražotājam, kas pārdod visā ES un Lielbritānijā. Šobrīd vadu PlazaFashionStore headless Magento veikala arhitektūru un strādāju ar klientiem caur savu uzņēmumu.",
      "Strādāju MI ātrumā ar senior izstrādātāja spriestspēju: Claude un citi LLM katru dienu kopā ar mani raksta, pārskata un testē kodu, un nekas netiek palaists bez manas pārbaudes un drošības pārbaudēm. Ja klientam vajag, iebūvēju LLM funkcijas arī produktos.",
      "Es nezinu visu. Kad saskaros ar problēmu, ko nesaprotu, turpinu, līdz esmu to atrisinājis.",
    ],
  },
  servicesSection: {
    heading: "Pakalpojumi",
    sub: "Fiksētas cenas maziem darbiem, fiksēta tāme lielākiem projektiem vai senior izstrādātājs uz stundām.",
    start: "Sākt",
  },
  services: [
    {
      title: "Vietējās maksājumu metodes",
      body: "Jūsu veikals sūta preces uz ārzemēm, bet pieņem tikai kartes. Es pievienoju to, ko pircēji katrā valstī sagaida.",
      points: ["iDEAL, Bancontact, BLIK, P24, Klarna", "Iestatīts caur Stripe", "Pilnībā notestēts, arī atmaksas"],
      hot: true,
    },
    {
      title: "Apmaksas un integrāciju labojumi",
      body: "Neizdevušies maksājumi, salūzuši pirkuma soļi, nesaņemti webhook, ERP vai piegādes sinhronizācija, kas novirzās.",
      points: ["Diagnostika un labojums", "Magento 2, BigCommerce, headless", "Rakstisks cēloņa apraksts"],
    },
    {
      title: "Senior papildspēks",
      body: "Senior izstrādātājs aģentūrām un produktu komandām, kuru backlog aug ātrāk nekā komanda.",
      points: ["Magento 2, PHP, NestJS, Next.js", "Jūsu repozitorijā un procesā", "Vispirms neliels apmaksāts testa uzdevums"],
    },
  ],
  price: { from: (eur) => `no ${eur} €`, hourly: (eur) => `${eur} €/h` },
  contact: {
    stepsHeading: "Kā notiek darbs",
    sendHeading: "Atsūtiet man problēmu",
    copyEmail: "Kopēt e-pastu",
    copied: "Nokopēts",
    book: "Pieteikt 15 minūšu zvanu",
    faqHeading: "BUJ",
  },
  steps: [
    ["Bezmaksas apskate", "Atsūtiet problēmu un saiti. Es pateikšu, kas nav kārtībā."],
    ["Fiksēta tāme", "Cena un nodošanas datums, pirms kaut kas sākas."],
    ["Nodošana", "Parasti nedēļas laikā, notestēts jūsu sistēmā."],
    ["Rēķins", "Rēķins eiro no mana Latvijas uzņēmuma, apmaksājams, kad viss strādā."],
  ],
  faq: [
    ["Vai varat sākt šonedēļ?", `Jā. ${availability} Atsūtiet problēmu un saiti, un dienas laikā atbildēšu ar fiksētu cenu vai laika novērtējumu.`],
    ["Ko ietver bezmaksas apskate?", "Es pārbaudu veikalu vai kodu attiecībā uz jūsu aprakstīto problēmu un pasaku, kas nav kārtībā un ko ietver labojums. Jūs izlemjat, vai turpināt; par apskati nav jāmaksā."],
    ["Ar kurām platformām strādājat?", "Mana pieredze produkcijā ir Magento 2, BigCommerce un headless veikali uz Next.js ar NestJS servisiem, Stripe un piegādes un ERP integrācijām. Ja jums ir kas cits, pasakiet, kas tas ir, un es godīgi atbildēšu, vai esmu piemērots."],
    ["Vai varat pievienoties mūsu komandai kā papildspēks?", "Jā. Strādāju jūsu repozitorijā, rīkos un koda pārskatīšanas procesā, un labprāt sāku ar nelielu apmaksātu testa uzdevumu, lai jūs vispirms varētu novērtēt darbu."],
    ["Kā notiek rēķini un laika joslas?", "Izrakstu rēķinus eiro caur savu reģistrēto uzņēmumu Latvijā. Esmu Rīgā (EET), stundu priekšā Centrāleiropai, tāpēc darba laiks gandrīz pilnībā sakrīt ar komandām Nīderlandē, Vācijā un Ziemeļvalstīs."],
  ],
  notFound: { title: "Lapa nav atrasta", home: "Uz sākumlapu" },
  footer: {
    work: "Darbi",
    caseStudies: "Projekti",
    services: "Pakalpojumi",
    process: "Process",
    stack: "Tehnoloģijas",
    languages: "Valodas",
    languageList: ["Angļu", "Latviešu", "Krievu", "Vācu B1"],
    social: "Sociālie tīkli",
    email: "E-pasts",
  },
};
