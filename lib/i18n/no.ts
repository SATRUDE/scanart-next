// The Norwegian (bokmål) dictionary for phase 1 of the Norwegian site: every
// string the /no pages render, organised per page/component. Imported only by
// server components under app/no/, so none of this ships in the client bundle.
// The chrome strings (header, footer, banner) live in lib/i18n.ts because the
// client-rendered Header/Footer need them on every page.
//
// Register: the site's warm, plain British English carried over into equally
// plain, natural bokmål. Translate meaning, never word for word. No em dashes.
// Product names (Eltsjoen, Vinkveld, Morgenstrekk...) and the brand name
// stay as they are in the catalogue.

import type {
  QualityPromiseStrings,
  TestimonialsStrings,
  CrossLinksStrings,
  CategoryLandingCopy,
  CollectionLandingCopy,
  ArtistCopy,
  ArtistEditorialCopy,
  HelpGroupCopy,
} from '@/lib/i18n';
import type { ApplyCopy } from '@/lib/artist-application';
import type { HomeStrings } from '@/lib/home';
import type { ProductPageStrings, GalleryStrings } from '@/lib/product-page-copy';

export const no = {
  shared: {
    galleryWallPlanner: 'Planlegg en bildevegg med disse trykkene (verktøy på engelsk) →',
    readMore: 'Les mer',
    readLess: 'Les mindre',
    backToProducts: 'Tilbake til produktene',
    printsSrHeading: 'Trykk',
    /** "n trykk" reads the same in singular and plural. */
    printOne: 'trykk',
    printOther: 'trykk',
    commonQuestions: 'Vanlige spørsmål',
    /** Prefix on the collection pages' link out to a related journal piece.
     *  The article itself is English: journal articles stay untranslated in
     *  phase 1, so this is a deliberate crossing out of the /no tree. */
    readMoreArticle: 'Les mer',
    outOfStock: 'Utsolgt',
    home: 'Hjem',
    /** The catalogue's step in the visible landing breadcrumb, as the nav says it. */
    prints: 'Trykk',
    /** Before the lowest price in a page header's meta line: "fra 577 kr". */
    fromPrice: 'fra',
    artists: 'Kunstnere',
    viewAllArtists: 'Se alle kunstnerne',
    moreArtists: 'Flere kunstnere',
    /** Catalogue category value -> visible Norwegian label. */
    categoryLabels: {
      Botanical: 'Botanisk',
      Abstract: 'Abstrakt',
      Illustrations: 'Illustrasjoner',
      Photography: 'Fotografi',
    } as Record<string, string>,
    /** Collection slug -> short chip label for the catalogue filter row.
     *  The landing pages have their own longer headings under collections. */
    collectionChips: {
      'birds-and-animals': 'Fugler og dyr',
      'living-room': 'Stue',
      bedroom: 'Soverom',
      'home-office': 'Hjemmekontor',
      kitchen: 'Kjøkken',
    } as Record<string, string>,
  },

  crossLinks: {
    heading: 'Utforsk butikken',
    allPrints: 'Alle trykk',
    wallArt: 'Skandinavisk veggkunst',
    nordicArt: 'Nordisk kunst',
    meetTheArtists: 'Møt kunstnerne',
    categoryLabels: {
      botanical: 'Botaniske trykk',
      abstract: 'Abstrakte trykk',
      illustrations: 'Illustrasjoner',
      photography: 'Fotografi',
    },
    // The English chipLabels translated. Rooms read as the plain room name in
    // Norwegian; "Birds & Animals" needs the "og" rather than an ampersand.
    collectionLabels: {
      'living-room': 'Stue',
      bedroom: 'Soverom',
      'home-office': 'Hjemmekontor',
      kitchen: 'Kjøkken',
      'birds-and-animals': 'Fugler og dyr',
    } as Record<string, string>,
  } satisfies CrossLinksStrings,

  home: {
    meta: {
      title: 'Scandinavian Art Gallery | Nordiske kunsttrykk og plakater',
      description:
        'Nordiske og skandinaviske kunsttrykk fra uavhengige kunstnere. Laget på bestilling, med ramme i tre, svart eller hvit, eller uten. Sendes over hele verden.',
    },
    /** The V2 homepage (lib/home.ts has the English and the shape). */
    v2: {
      // The H1, translated from the approved English one (docs/v2-seo.md item 2).
      heading: 'Original skandinavisk kunst, trykket på bestilling.',
      seePrints: 'Se trykkene',
      meetArtists: 'Møt kunstnerne',
      carouselLabel: 'Trykk i ekte rom',
      newPrints: { heading: 'Nye trykk', link: 'Se alle trykk' },
      wall: {
        heading: 'Start med veggen din',
        inspire: 'La deg inspirere',
        wallLabel: 'Vegg',
        printLabel: 'Trykk',
        seePrint: 'Se trykket',
        walls: { blue: 'Blå', yellow: 'Gul', peach: 'Fersken', green: 'Grønn', white: 'Hvit' },
        wallsInSentence: { blue: 'blå', yellow: 'gul', peach: 'ferskenfarget', green: 'grønn', white: 'hvit' },
        roomDescription: '{print} av {artist}, {size}, innrammet på en {wall} vegg på et hjemmekontor.',
        stillAlt: 'Hummer og Vin av Sia Siamos, 50 × 70 cm, innrammet på en grønn vegg over et skrivebord på et hjemmekontor',
      },
      howItWorks: {
        heading: 'Slik fungerer butikken',
        wallArtBefore: 'Nøye utvalgt ',
        wallArtLink: 'skandinavisk veggkunst',
        wallArtAfter: ' fra talentfulle nordiske kunstnere, som bringer ekte nordisk minimalisme og tidløs design inn i hjemmet ditt.',
        rows: [
          { title: 'Valgt, ikke listet', body: 'Hver kunstner er valgt ut av oss. Ingen registrerer seg og laster opp; vi finner verkene først.' },
          { title: 'Trykket på bestilling', body: 'Hvert trykk lages når du bestiller det, så ingenting blir liggende på lager og ingenting går til spille.' },
          { title: 'Med eller uten ramme', body: 'Velg ramme i tre, svart eller hvit, eller bestill trykket alene.' },
        ],
      },
      // The customer quote from testimonials below, its first sentence.
      statement: {
        quote: 'Jeg kjøpte et trykk til hjemmet mitt, og jeg kommer helt sikkert til å kjøpe flere.',
        name: 'David Steel',
        location: 'London, England',
      },
      artists: {
        heading: 'Kunstnerne',
        all: 'Alle kunstnerne',
        printOne: 'trykk',
        printOther: 'trykk',
        lines: {
          'simen-wahlqvist': 'Grafisk designer og illustratør som fanger øyeblikk med så få streker som mulig.',
          'sia-siamos': 'Halvt gresk, halvt norsk: stilleben, mat og de stille detaljene i hverdagen.',
          'ingunn-dybendal': 'Illustratør i kollektivet Heiaklubben, med arbeider fra en Google Doodle til en vegg på 360 kvadratmeter.',
          'hedvig-wallin': 'Illustratør fra Göteborg som låner fra naivismen: enkle former, skjevt perspektiv, detaljer overalt.',
          'mikko-saarainen': 'Illustratør, barnebokforfatter og tegneserieskaper fra Lahti: kraftig strek, flate farger, detaljer helt ut i kantene.',
          'ishtar-backlund-dakhil': 'Svensk illustratør og visuell kunstner som maler for hånd, utdannet ved Konstfack i Stockholm.',
          'corey-hart': "Oslo-basert fotograf som fremkaller filmen selv. Bekker, sauer og snødekte furuer i Balestrand og på Norefjell.",
          'markus-naarttijarvi': 'Dokumentarfotograf fra Umeå, med langsiktige prosjekter om industri, natur og kultur i Nord-Sverige.',
          'patrik-wennerlund': 'Art director og fotograf fra Borås, med bilder som finner stille dramatikk i tåke, storm og den svenske vestkysten.',
          'emma-iben': 'Illustratør, grafisk designer og motion designer fra København, med melodramatiske, humoristiske tegninger som formidler følelsesmessige opplevelser.',
          'christina-hagerfors': 'Illustratør fra Sverige, nå bosatt i Frankrike, med inspirasjon fra farger, gamle trykk og bokomslag.',
        },
      },
      journal: { heading: 'Journal', all: 'Alle artikler', inEnglish: 'På engelsk' },
      questions: { heading: 'Spørsmål', all: 'All hjelp og levering' },
      apply: {
        heading: 'Er du kunstner?',
        body: 'Vi representerer et lite antall nordiske kunstnere. Fortell oss om arbeidet ditt, så tar vi kontakt hvis det passer.',
        cta: 'Søk om å bli vurdert',
      },
    } satisfies HomeStrings,
    jsonLdDescription:
      'Et kuratert utvalg av utsøkt nordisk kunst og trykk fra talentfulle skandinaviske kunstnere.',
  },

  qualityPromise: {
    heading: 'Vårt kvalitetsløfte',
    sub: 'Vi er stolte av å tilby kunst som holder høyeste standard.',
    features: [
      { title: 'Kuratert', desc: 'Vi håndplukker alle kunstnerne våre.' },
      { title: 'Kvalitet', desc: 'Vi trykker på 200 g ubestrøket papir.' },
      { title: 'Hele verden', desc: 'Kan kjøpes fra hele verden.' },
      { title: 'Profesjonell innramming', desc: 'Profesjonell innramming tilgjengelig for alle trykk.' },
      {
        title: 'Ekthet',
        desc: 'Hvert verk kommer direkte fra skandinaviske kunstnere, og støtter lokale talenter og kreative miljøer.',
      },
      { title: 'Fornøydgaranti', desc: '14 dager til å ombestemme deg på alle kjøp.' },
    ],
  } satisfies QualityPromiseStrings,

  testimonials: {
    heading: 'Kundehistorier',
    sub: 'Hør fra dem som har forvandlet hjemmene sine',
    quote:
      'Jeg kjøpte et trykk til hjemmet mitt, og jeg kommer helt sikkert til å kjøpe flere. Takk for at dere gjør leiligheten min vakrere med kunsten deres!',
    name: 'David Steel',
    location: 'London, England',
  } satisfies TestimonialsStrings,

  about: {
    meta: {
      title: 'Om oss',
      description:
        'Historien om Scandinavian Art: et nettgalleri som samarbeider direkte med skandinaviske kunstnere for å bringe ekte nordiske kunsttrykk inn i hjem over hele verden.',
    },
    heroTitle: 'Skandinavisk kunst til hjem over hele verden',
    heroSub:
      'Et nettgalleri som samarbeider direkte med skandinaviske kunstnere for å gjøre ekte nordiske kunsttrykk tilgjengelige for flere.',
    // heroImageAlt lived here and described the hero as "et innrammet
    // skandinavisk kunsttrykk" without naming it. The hero is a catalogue
    // print, so its alt now comes from lib/about-hero, which names the work and
    // its artist in bokmål from the same vocabulary the product pages use.
    heroCta: 'Utforsk samlingen',
    aboutHeading: 'Om Scandinavian Art',
    aboutPara1:
      'Scandinavian Art finnes for å bringe den særegne skandinaviske estetikken inn i hjem over hele verden, og for å gi kunstnerne bak den muligheten til å nå et større publikum.',
    aboutPara2:
      'Ideen kom fra en samtale med en venn, en kunstner bosatt i Oslo. Vi innså hvor lite skandinavisk kunst som nådde resten av verden, og bestemte oss for å lage et sted der disse talentfulle kunstnerne kunne vise arbeidet sitt til flere.',
    aboutPara3:
      'I bunn og grunn feirer skandinavisk design naturlige materialer, rene linjer og tanken om lagom, akkurat passe. Trykkene vi kuraterer bærer den ånden: rolige, gjennomtenkte og tidløse.',
    viewAllProducts: 'Se alle produkter',
    artistsHeading: 'Samarbeid med kunstnerne',
    artistsPara1:
      'Vi samarbeider direkte med lokale kunstnere og lener oss på kunnskapen deres for å velge de mest ekte verkene, slik at samlingen holder seg frisk, variert og av høyeste kvalitet. Hvert trykk trykkes på 200 g ubestrøket papir, og profesjonell innramming er tilgjengelig.',
    artistsPara2:
      'Hvert kjøp støtter kunstneren bak verket direkte, og hjelper dem å få anerkjennelsen de fortjener og fortsette å skape. Når du velger Scandinavian Art, får du en bit av Skandinavia hjem til deg og støtter menneskene som lager den.',
    readTheJournal: 'Les journalen',
    jsonLdName: 'Om Scandinavian Art',
  },

  delivery: {
    meta: {
      title: 'Levering og retur',
      description:
        'Slik lages og sendes trykkene fra Scandinavian Art til hele verden, og slik fungerer retur og refusjon.',
    },
    pageTitle: 'Levering og retur',
    lastUpdated: '21. oktober 2026',
    lastUpdatedLabel: 'Sist oppdatert:',
    breadcrumbHome: 'Hjem',
    sections: {
      made: {
        heading: 'Slik lages bestillingen din',
        body:
          'Hvert trykk lages på bestilling gjennom trykkpartneren vår, Gelato, og produseres så nært leveringsadressen din som mulig. Det holder kvaliteten høy og fraktavstandene korte.',
      },
      production: {
        heading: 'Produksjonstid',
        bodyBefore: 'Bestillinger produseres og sendes vanligvis innen 1 til 4 virkedager. Leveringstiden begynner ',
        bodyEm: 'etter',
        bodyAfter:
          ' at pakken er sendt og varierer etter leveringssted. Du ser et estimat for adressen din i kassen.',
      },
      times: {
        heading: 'Leveringstider og kostnader',
        body:
          'Leveringskostnaden avhenger av leveringsstedet og størrelsen, rammen og antallet i handlekurven. Vi beregner den fra den gjeldende leveringskostnaden og viser det nøyaktige beløpet før du betaler i kassen.',
        // Free delivery, config/free-delivery.ts (Mark, 2026-10-21).
        free:
          'Frakten er gratis på bestillinger fra 1 500 kr når ingenting i bestillingen er innrammet og den skal til Norge, et EU-land, Storbritannia eller USA. Beløpet regnes etter eventuell rabattkode. Betaler du i en annen valuta, er grensen 1 350 SEK, 900 DKK, 120 EUR, 135 USD eller 100 GBP. Bestillinger med innrammet trykk, og bestillinger til andre land, betaler frakt som vanlig.',
      },
      worldwide: {
        heading: 'Frakt til hele verden og importavgifter',
        // {country} is filled in by the page from COMPANY.country.
        body:
          'Vi sender til hele verden. For bestillinger som leveres utenfor {country}, kan importavgifter, toll eller lokale skatter påløpe ved ankomst, og disse er kjøperens ansvar.',
      },
      cancellations: {
        heading: 'Angrerett og retur ved ombestemmelse',
        // {email} is filled in by the page from COMPANY.email.
        body:
          'Du kan avbestille innen 14 dager etter at du har mottatt bestillingen. Fordi hvert trykk lages på bestilling, trenger du ikke sende noe tilbake. Send oss en e-post på {email} innen fristen, så refunderer vi deg.',
      },
      partCancel: {
        heading: 'Avbestille deler av en bestilling',
        body:
          'Hvis du avbestiller deler av en bestilling og de gjenværende varene til sammen koster mindre enn grensen for fri frakt, trekker vi den vanlige fraktprisen for leveringslandet ditt fra refusjonen. Hvis du avbestiller hele bestillingen, refunderer vi frakten i sin helhet.',
      },
      faulty: {
        heading: 'Feil, skadde, uriktige eller tapte varer',
        body:
          'Hvis bestillingen kommer frem med feil eller skader, er feil vare, eller ikke kommer frem i det hele tatt, send en e-post til {email} innen 30 dager etter levering (eller etter estimert leveringsdato for en tapt pakke). Vi ordner en kostnadsfri erstatning eller refusjon.',
      },
      refunds: {
        heading: 'Slik refunderes du',
        body:
          'Refusjoner går tilbake til den opprinnelige betalingsmåten din via Stripe, normalt innen 14 dager etter avbestillingen eller etter at vi har avtalt en refusjon.',
      },
      contact: {
        heading: 'Kontakt',
        bodyBefore: 'Har du spørsmål? Send en e-post til {email}, eller se ',
        termsLabel: 'vilkårene våre',
        bodyBetween: ' og ',
        privacyLabel: 'personvernerklæringen',
        bodyAfter: '.',
      },
    },
  },

  /** The unlisted artist how-it-works page. Norwegian is not optional here:
   *  most of the roster and most prospects are Norwegian, and this is the link
   *  Mark sends them. Mirrors lib/artist-how-it-works.ts section for section;
   *  keep the two in step when the terms change, and bump both dates. */
  artistsHowItWorks: {
    meta: {
      title: 'Slik fungerer det å selge trykk hos oss',
      description: 'Hva det koster, hva du tjener, hvem som trykker arbeidet og hva du beholder.',
    },
    pageTitle: 'Slik fungerer det å selge trykk hos oss',
    lastUpdated: '30. august 2026',
    lastUpdatedLabel: 'Sist oppdatert:',
    breadcrumbHome: 'Hjem',
    band: {
      heading: 'Klar til å vise oss arbeidet ditt?',
      bodyBefore: 'Det tar noen minutter, og et menneske leser hvert eneste ett. Vil du heller skrive til oss direkte, finner du oss på ',
      bodyAfter: '.',
      cta: 'Fyll ut skjemaet',
    },
    intro:
      'Vi er et lite galleri som selger skandinaviske og nordiske kunsttrykk, og vi tar inn svært få kunstnere. Vurderer du å ta kontakt, er dette nøyaktig hvordan det fungerer: hva det koster deg, hva du tjener, hvem som trykker arbeidet, og hva du beholder. Vi vil heller at du vet alt nå enn at du finner det ut senere. Alt sammen står i den skriftlige avtalen vi ville signert med deg, så ingenting av det hviler på hva noen husker.',
    sections: [
      {
        heading: 'Hvem vi tar inn',
        body: [
          'Vi er små med vilje. Det er bare en håndfull kunstnere på siden, og hver enkelt er her fordi arbeidet står godt ved siden av de andre, ikke fordi de fylte et hull i en katalog.',
        ],
      },
      {
        heading: 'Hva det koster deg',
        body: [
          'Ingenting. Det er gratis å bli lagt ut. Du betaler ikke for å være på siden, du betaler ikke for trykking, og du betaler ikke for innramming, pakking eller frakt. Vi tar alt sammen, og vi tjener bare penger når du gjør det.',
        ],
      },
      {
        heading: 'Hva du tjener',
        body: [
          'Når et trykk selges, trekkes kostnaden ved å trykke det og få det frem til kunden fra salget først. Det som står igjen deles, og 60 % av det er ditt.',
          'Kampanjetrykk fungerer på samme måte. Vil vi sende et trykk til en stylist eller et magasin, spør vi deg først, og du får betalt for det akkurat som om noen hadde kjøpt det.',
        ],
      },
      {
        heading: 'Når du får betalt',
        body: [
          'Månedlig. Et salg regnes som endelig når kundens angrefrist på 14 dager har gått ut, og alt som er gjort opp i løpet av en måned utbetales til deg innen den 15. i den neste.',
          'De 14 dagene er ikke våre å bestemme. Angreretten gir alle som handler på nett den fristen, og vi kan ikke korte den ned, så det er den delen av ventetiden ingen her har valgt.',
        ],
      },
      {
        heading: 'Slik lages trykkene',
        body: [
          'Det begynner med filene dine. Du sender dem én gang, vi tar vare på dem, og ingenting trykkes før noen bestiller. Vi sier nøyaktig hva vi trenger når vi kommer så langt.',
          'Hver bestilling produseres så nært kunden som vi klarer, slik at arbeidet ikke reiser lenger enn det må. Det trykkes på 200 g ubestrøket papir, og kunstnerne som allerede er med oss har sett trykk av sitt eget arbeid og er fornøyde med det som kommer ut.',
          'Kommer et trykk frem skadet eller med feil, er det vårt å ordne og vårt å betale for. Ombestemmer kunden seg innen 14 dager, dekker vi frakten på det også. Ingen av delene går ut over din andel.',
        ],
      },
      {
        heading: 'Arbeidet ditt forblir ditt',
        body: [
          'Du beholder alle immaterielle rettigheter til arbeidet ditt. Vi har lisens til å gjengi det for trykkene vi selger og til å bruke det i vår egen markedsføring av galleriet, og det er hele omfanget. Vi kan ikke selge det videre, lisensiere det til andre eller bruke det til noe annet enn å promotere trykkene.',
          'Ingenting av dette er eksklusivt heller. Du står fritt til å selge det samme bildet gjennom din egen butikk, et annet galleri eller hvor som helst ellers samtidig. Vi ville aldri be deg velge.',
        ],
      },
      {
        heading: 'Du godkjenner hver pris',
        body: [
          'Ingen av trykkene dine legges ut til en pris du ikke har godkjent. Vi foreslår en, du sier ja eller ikke, og ingenting listes før du har gjort det.',
          'Det ene slingringsmonnet vi tar oss, er rabatt. Vi kan kjøre et salg på opptil 20 % uten å komme tilbake til deg hver gang. Går vi dypere enn det, spør vi.',
        ],
      },
      {
        heading: 'Du kan ta ned arbeid, og du kan slutte',
        body: [
          'Du kan trekke et hvilket som helst arbeid fra siden når som helst, og du trenger ikke gi oss en grunn. Vi tar det av salg.',
          'Å avslutte samarbeidet helt krever 30 dagers skriftlig varsel, fra begge sider. Det er ingen bindingstid, ingen minsteperiode og ingenting å betale.',
        ],
      },
      {
        heading: 'Hva du får på siden',
        body: [
          'Alle trykkene dine samlet på ett sted, foran et internasjonalt publikum og ikke bare et lokalt.',
          'Du får også en egen profil med en skrevet biografi, og vi markedsfører arbeidet på Instagram, Facebook og Pinterest.',
        ],
      },
      {
        heading: 'Slik kommer du i gang',
        body: [
          'To veier inn, og ingen av dem tar lang tid. Fyll ut skjemaet på siden, som er noen få minutters arbeid, eller skriv rett til hello@scandinavianart.co.uk. Uansett hvilken du velger: fortell hvor du holder til, hva du lager og hvorfor du tror det ville passe. Et menneske leser hvert eneste ett.',
          'Blir det ja, kommer vi tilbake til deg om hvilke arbeider vi begynner med og hvilke filer vi trenger, og du får se hele avtalen skriftlig før du forplikter deg til noe.',
        ],
      },
    ],
  },

  help: {
    meta: {
      title: 'Hjelp',
      description:
        'Svar på vanlige spørsmål om bestilling, levering, retur og trykkene våre hos Scandinavian Art.',
    },
    pageTitle: 'Hjelp',
    /** "Hva koster frakten?" with the store's from-prices in kroner; the
     *  static answer in groups is lead + close, true without them. */
    deliveryCost: {
      q: 'Hva koster frakten?',
      lead: 'Frakten avhenger av hvor bestillingen skal, og av størrelse, ramme og antall trykk.',
      guide: 'Som en pekepinn, i norske kroner, koster frakten for ett trykk uten ramme fra: {guide}. Med ramme koster det mer.',
      close: 'I kassen ser du nøyaktig beløp, i valutaen du har valgt, før du betaler.',
    },
    intro:
      'Alt du trenger å vite om bestilling, levering og retur. Finner du ikke svaret her, er det bare å sende oss en e-post, så hjelper vi deg gjerne.',
    stillNeedHelp: 'Trenger du fortsatt hjelp?',
    emailUsBefore: 'Send oss en e-post på ',
    emailUsAfter: ', så hjelper vi deg gjerne. Du finner oss også på Instagram og Facebook.',
    seeAlso: 'Se også',
    deliveryLabel: 'Levering og retur',
    termsLabel: 'Vilkår',
    privacyLabel: 'Personvernerklæring',
    groups: [
      {
        category: 'Bestilling og betaling',
        items: [
          {
            q: 'Hvordan bestiller jeg?',
            a: 'Se deg rundt i butikken, velg trykket ditt (med størrelse, og ramme hvis du vil ha en), legg det i handlekurven og gå til kassen. Du får en ordrebekreftelse på e-post når bestillingen er lagt inn.',
          },
          {
            q: 'Hvilke betalingsmåter kan jeg bruke?',
            a: 'Alle vanlige debet- og kredittkort, behandlet trygt av Stripe. Kortopplysningene dine håndteres av Stripe og lagres aldri hos oss.',
          },
          {
            q: 'Hvilken valuta betaler jeg i?',
            a: 'Prisene vises i valutaen du har valgt; bytt fra menyen øverst på siden (vi støtter GBP, EUR, NOK, USD, DKK og SEK; kjøpere i EU utenom Danmark og Sverige ser euro). Alle priser inkluderer eventuelle avgifter; frakt kommer i tillegg i kassen.',
          },
          {
            q: 'Kan jeg legge til en ramme?',
            a: 'Ja. Hvert trykk kan bestilles uten ramme, eller med ramme i tre, sort eller hvitt. Prisen på rammen avhenger av størrelsen på trykket, og vises i din valuta på produktsiden. Velg rammen før du legger trykket i handlekurven.',
          },
          {
            q: 'Kan jeg endre eller avbestille bestillingen min?',
            a: 'Fordi hvert trykk lages på bestilling, send en e-post til hello@scandinavianart.co.uk så snart som mulig. Vi kan som regel gjøre endringer før bestillingen går i produksjon. Se også Retur og refusjon nedenfor.',
          },
        ],
      },
      {
        category: 'Frakt og levering',
        items: [
          { q: 'Hvor sender dere?', a: 'Til hele verden.' },
          {
            q: 'Hvor lang tid tar bestillingen min?',
            a: 'Hvert trykk lages på bestilling, så beregn 1 til 4 virkedager til produksjon, pluss levering for din region: Storbritannia 2-3 virkedager; Norge, Danmark og Sverige 3-5; USA 5-7; resten av verden 7-14.',
          },
          // The from-prices are added where /no/help renders, from the store
          // checkout charges from (help.deliveryCost, lib/server/delivery-guide.ts).
          {
            q: 'Hva koster frakten?',
            a: 'Frakten avhenger av hvor bestillingen skal, og av størrelse, ramme og antall trykk. I kassen ser du nøyaktig beløp, i valutaen du har valgt, før du betaler.',
          },
          {
            q: 'Må jeg betale toll eller importavgifter?',
            a: 'Bestillinger innenfor Norge har ingenting ekstra å betale. For bestillinger som leveres andre steder, kan importavgifter, toll eller lokale skatter påløpe ved ankomst, og disse er kjøperens ansvar.',
          },
          {
            q: 'Hvordan lages trykkene deres?',
            a: 'Trykket ditt produseres på bestilling av trykkpartneren vår, så nært leveringsadressen din som mulig. Det holder kvaliteten høy og fraktavstandene korte.',
          },
        ],
      },
      {
        category: 'Retur og refusjon',
        items: [
          {
            q: 'Kan jeg returnere bestillingen min?',
            a: 'Du har rett til å angre innen 14 dager etter at du har mottatt bestillingen. Fordi trykkene lages på bestilling, trenger du ikke sende noe tilbake. Send en e-post til hello@scandinavianart.co.uk innen 14 dager, så refunderer vi deg.',
          },
          {
            q: 'Bestillingen min kom frem skadet, med feil eller var feil vare.',
            a: 'Det ordner vi. Send en e-post til hello@scandinavianart.co.uk innen 30 dager etter levering med ordrenummeret ditt og et bilde, så ordner vi en kostnadsfri erstatning eller refusjon.',
          },
          {
            q: 'Bestillingen min har ikke kommet frem.',
            a: 'Hvis den ikke har kommet frem innen estimert tid, send oss en e-post innen 30 dager etter estimert leveringsdato, så sender vi en erstatning.',
          },
          {
            q: 'Hvor lang tid tar en refusjon?',
            a: 'Refusjoner går tilbake til den opprinnelige betalingsmåten din, normalt innen 14 dager.',
          },
        ],
      },
      {
        category: 'Produkter og trykk',
        items: [
          {
            q: 'Hva er trykkene deres laget av?',
            a: 'Trykkene våre lages på 200 g ubestrøket papir: en matt overflate, uten plakatglans.',
          },
          {
            q: 'Hvilke størrelser finnes?',
            a: 'Størrelsene varierer fra verk til verk og vises på hver produktside. De fleste trykkene er 50x70 cm eller kvadratiske 50x50 cm.',
          },
          {
            q: 'Er dette originale kunstverk?',
            a: 'Det er høykvalitetstrykk av verk fra de skandinaviske og nordiske kunstnerne vi representerer. Du kan lese om hver kunstner på kunstnerens egen side.',
          },
        ],
      },
    ] satisfies HelpGroupCopy[],
  },

  categories: {
    photography: {
      title: 'Fotokunst fra Norden',
      description: 'Fotografiske kunsttrykk fra uavhengige nordiske fotografer. Utforsk landskap, hverdagslige steder og stille øyeblikk fra Norden.',
      heading: 'Fotokunst',
      intro: 'En snødekt gårdsplass etter mørkets frembrudd, en sti mellom trærne, det siste lyset over en vei i nord. Disse fotografiene retter blikket mot steder og øyeblikk det er lett å gå forbi. Utforsk fotografiske kunsttrykk fra uavhengige fotografer som arbeider i Norden.',
      intro2: 'Se nærmere på lyset, teksturene og de små detaljene, og velg et fotografi du vil bruke tid på. Hver produktside presenterer verket og viser tilgjengelig størrelse og rammealternativer.',
      stylingHeading: 'Fotografier i hjemmet',
      stylingBody: 'Gi et detaljrikt fotografi en plass der du kan se det på nært hold, ved en god stol eller på en vegg du passerer hver dag. Et rolig landskap kan passe fint sammen med bøker og tekstiler. Vil du henge to fotografier sammen, kan du se etter en felles farge eller et beslektet lys. La det være nok luft mellom rammene til at hvert bilde får stå for seg.',
      faqs: [
        {
          question: 'Hva slags fotografier finnes i samlingen?',
          answer: 'Samlingen rommer fotografier av nordiske landskap, natur og hverdagslige steder. Her finner du både åpne utsyn og nære studier av lys og tekstur. På fotografens side kan du lese om prosjektene bak bildene.',
        },
        {
          question: 'Hvilken størrelse har fotografiene?',
          answer: 'Tilgjengelig størrelse står på hver produktside. Sjekk målene der før du velger ramme eller planlegger å henge flere trykk sammen.',
        },
        {
          question: 'Hvordan velger jeg ramme til et fotografi?',
          answer: 'Se fotografiet i sammenheng med fargene og materialene du allerede har i rommet. En enkel ramme gir bildet plass. Hver produktside viser hvilke rammealternativer som er tilgjengelige for verket.',
        },
      ],
    },
    botanical: {
      title: 'Botaniske trykk og kunstplakater',
      description:
        'Botaniske trykk og kunstplakater fra nordiske kunstnere: blomstermotiver, nordiske landskap og fargerike stilleben. Med eller uten ramme.',
      heading: 'Botaniske trykk',
      intro:
        'Botaniske trykk er en av de enkleste veiene inn i kunsten for et hjem i skandinavisk stil, og her spenner de fra blomster til dekkede bord. Ingunn Dybendal tegner folkelige blomstermotiver og et mønstret nordisk landskap, og Sia Siamos maler fargerike stilleben fra kjøkkenbordet. Fra Sverige maler Hedvig Wallin rader av akvarellepler, og Ishtar Bäcklund Dakhil tegner syriner og en side med frukt og grønnsaker med håndskrevne svenske navn. Hvert botanisk kunsttrykk lages på bestilling, med eller uten ramme.',
      intro2:
        'Hvite vegger og lyst treverk er en palett som venter på nettopp denne typen varme, og en botanisk plakat gir rommet det uten at det tipper over i rot. Dette er uavhengige kunstnere vi jobber direkte med, og hvert verk i kategorien trykkes på bestilling på 200 g ubestrøket papir.',
      stylingHeading: 'Slik bruker du botaniske trykk',
      stylingBody:
        'Kjøkken og spiseplasser er det naturlige hjemmet for Sia Siamos’ bordscener; heng en der du faktisk spiser, så gjør den nytte for seg hver dag. De mildere verkene, spesielt Rosa Blomster, passer på soverom og i lesekroker, mens det tette mønsteret i Eltsjoen belønner en vegg du passerer langsomt, en gang eller en trappeavsats. De fleste verkene her deler formatet 50 x 70 cm, så par kommer lett: prøv en Dybendal ved siden av en Siamos og la fargene snakke sammen.',
      faqs: [
        {
          question: 'Er botaniske trykk bare blomster?',
          answer:
            'Ikke her. Ved siden av blomstermotivene finner du et mønstret nordisk landskap, fugler blant grener og fargesterke stilleben fra kjøkkenbordet. Det som samler kategorien er motivet, naturen og livet som leves rundt den, snarere enn ett bestemt uttrykk.',
        },
        {
          question: 'Hvilken størrelse har de botaniske trykkene?',
          answer:
            'De fleste trykkene i denne kategorien er 50 x 70 cm, en tilgivende størrelse som fungerer alene over en kommode, eller i par over en sofa eller et spisebord, og hver produktside viser størrelsen. Sentrer verkene i øyehøyde, omtrent 145 til 150 cm fra gulvet.',
        },
        {
          question: 'Kan jeg bestille et botanisk trykk med ramme?',
          answer:
            'Ja. Velg uten ramme, eller en ramme i tre, sort eller hvitt, på hver produktside. Trykkene lages på bestilling og leveres til hele verden, med fraktkostnadene vist i kassen.',
        },
      ],
    },
    abstract: {
      title: 'Abstrakte trykk og kunstplakater',
      description:
        'Abstrakte trykk og kunstplakater fra nordiske kunstnere: geometriske landskap i trygge farger, laget på bestilling. Med eller uten ramme.',
      heading: 'Abstrakte trykk',
      intro:
        'Leter du etter abstrakt kunst som plakat eller trykk, er dette den rolige, nordiske enden av sjangeren: former skrelles ned til bare den essensielle silhuetten står igjen, og én eller to flate farger gjør jobben til ti. Ishtar Bäcklund Dakhil i Stockholm deler et ørkenlandskap i overlappende hvite sirkler, der rustfargede klipper, kaktuser og støvrosa åser gjentas i mønsteret og klare turkise åpninger bryter gjennom. Markus Naarttijärvi finner de samme enkle formene i naturen med kameraet: is som virvler over mørkt vann uten horisont, og en lav sol over en flat, svart skogkant. Hvert trykk kan bestilles med eller uten ramme.',
      intro2:
        'Abstrakt veggkunst av dette slaget passer i stuer og soverom som allerede nærmer seg ro. Hvis rommet ditt heller mot det minimalistiske, lyst treverk, rolige tekstiler, rikelig med lys, gir et abstrakt trykk øyet ett trygt sted å lande uten å rope over rommet. Og fordi komposisjonene er enkle, leses de like godt fra andre siden av rommet som på nært hold.',
      stylingHeading: 'Slik bruker du abstrakte trykk',
      stylingBody:
        'Ett stort abstrakt verk kan bære en vegg alene; heng det med midten av verket omtrent 145 til 150 cm fra gulvet. Velg et trykk der bunnfargen speiler noe som allerede finnes i rommet, en pute, et teppe, en rad bokrygger, så faller veggen på plass.',
      faqs: [
        {
          question: 'Hva gjør abstrakt kunst skandinavisk?',
          answer:
            'Mest av alt tilbakeholdenhet. Der mye abstrakt kunst legger på tekstur og store gester, forenkler den nordiske retningen: flate farger, rene silhuetter, og former som kan spores tilbake til naturen, landskap, vann. Hvert abstrakte trykk her er laget av en uavhengig kunstner som lever og arbeider i Norden.',
        },
        {
          question: 'Hvilke størrelser finnes de abstrakte trykkene i?',
          answer:
            'Størrelsen varierer fra trykk til trykk: Desert Circles er et kvadrat på 50 x 50 cm, og de andre er rektangulære. Størrelsen står på produktsiden, med prisen oppgitt før du legger trykket i kurven.',
        },
        {
          question: 'Kan jeg kjøpe abstrakte trykk med ramme?',
          answer:
            'Ja. Hvert trykk kan bestilles uten ramme eller med ramme i tre, sort eller hvitt, valgt på produktsiden. Vi leverer til hele verden, med fraktkostnadene vist i kassen.',
        },
      ],
    },
    illustrations: {
      title: 'Illustrasjonstrykk og plakater',
      description:
        'Nordiske illustrasjonstrykk av uavhengige kunstnere: tørr humor på få streker, tegneseriesider fulle av detaljer og fantasiverdener. Med eller uten ramme.',
      heading: 'Illustrasjoner',
      intro:
        'Illustrasjon betyr her tegninger med humor, og kategorien trekker i to retninger. Simen Wahlqvist i Oslo fanger et øyeblikk rett før det skjer, med så få streker som mulig; regelen hans er enkel: får en tegning ham til å le, er den ferdig. Mikko Saarainen i Lahti gjør det motsatte og fyller kvadratet til hver eneste krok har en spøk i seg, og ett av trykkene hans er en hel tegneserieside. Hedvig Wallins tusjhav ligger midt imellom, og Ishtar Bäcklund Dakhil i Stockholm bidrar med byen sin, en surfer og skapninger fra fantasiverdener. Morgenstrekk fanger dagens aller første helkroppsstrekk, og kvadratene rundt bærer sin egen humor.',
      intro2:
        'Dette er den karakterfulle enden av nordisk kunst, og et enkelt første trykk å kjøpe. Det passer i ganger, på hjemmekontor, på barnerom og i ethvert rom som er blitt litt for smakfullt og trenger én ting med glimt i øyet. Dette er uavhengige kunstnere vi jobber direkte med, fra hele Norden, og hvert trykk lages på 200 g ubestrøket papir.',
      stylingHeading: 'Slik bruker du illustrasjonstrykk',
      stylingBody:
        'Mange av disse trykkene er 50 x 50 cm, og det kvadratiske formatet er stillferdig nyttig: det sitter godt på en bildehylle, holder en smal vegg der et rektangel ville trengt seg på, og danner et ryddig par eller trio langs en gang. De større verkene, blant dem Morgenstrekk og Journey, fungerer som ankeret i en gruppe med kvadratene rundt seg. Hold rammevalget likt gjennom et sett, alt i tre, alt i sort eller alt i hvitt, så leses miksen som tilsiktet. Kvadratene til Saarainen er det høylytteste i kategorien, så gi dem en vegg som tåler det.',
      faqs: [
        {
          question: 'Hva gjør disse illustrasjonene skandinaviske?',
          answer:
            'Delvis økonomien: nordisk illustrasjon foretrekker så få streker som nødvendig og ikke én mer, og lar luften og en begrenset palett gjøre tungløftet, som er hele metoden til Simen Wahlqvist. Mikko Saarainen er motstykket, og regionen rommer begge: Finland har en lang tradisjon for tegneserier og barnebøker som fyller siden i stedet. Disse er tegnet av kunstnere fra Norden, så merkelappen er bokstavelig så vel som stilistisk.',
        },
        {
          question: 'Hvilke størrelser finnes illustrasjonstrykkene i?',
          answer:
            'Mange er kvadratiske 50 x 50 cm, og resten kommer i større formater; hver produktside viser størrelsen. Kvadratene passer til hyller, ganger og grupperte vegger, mens de større verkene kan holde en vegg alene.',
        },
        {
          question: 'Kan jeg få et illustrasjonstrykk innrammet og levert til utlandet?',
          answer:
            'Ja. Hvert trykk kan bestilles uten ramme eller med ramme i tre, sort eller hvitt, og vi leverer til hele verden. Fraktkostnadene vises i kassen.',
        },
      ],
    },
  } as Record<string, CategoryLandingCopy>,

  // Norwegian collection landings (phase 2, 2026-08-21). Same shape as the
  // English config in lib/collections.ts, copy only: productSlugs, the styling
  // card images and the related-article slugs all still come from there, so the
  // curation can never drift between the two languages.
  //
  // The paper: the English copy used to claim "museum-quality archival paper",
  // which stopped being true when Mark chose Gelato's 200gsm uncoated over the
  // 250gsm archival on 2026-08-12 (printed in Norway, the archival is not).
  // Both languages now name the real paper, 200gsm uncoated / 200 g ubestrøket.
  collections: {
    'living-room': {
      title: 'Skandinavisk veggkunst til stua',
      description:
        'Utvalgt skandinavisk og nordisk veggkunst til stua: varme trykk med karakter fra uavhengige nordiske kunstnere. Velg med eller uten ramme, sendes over hele verden.',
      heading: 'Skandinavisk veggkunst til stua',
      intro:
        'Stueveggen er den gjestene faktisk ser på, så den fortjener et trykk du har valgt med vilje, ikke en plakat som fulgte med rammen. Dette utvalget samler den skandinaviske veggkunsten vår som har nok nærvær for en stue: Sia Siamos sine varme bordscener, Ingunn Dybendals mønstrede innsjølandskap og Simen Wahlqvists tørrvittige strek, blant andre. Hvert verk lages på bestilling og kan kjøpes med ramme i tre, svart eller hvitt, eller helt uten.',
      intro2:
        'Stua er også rommet der et trykk blir sett mest, både i morgenlys og i lampelys, så det lønner seg å velge noe du fortsatt liker ved hundrede blikk og ikke bare ved det første. Skandinavisk veggkunst til stua får den holdbarheten gjennom tilbakeholdenhet: trygg farge og ren form framfor travle detaljer. Start med ett verk du er sikker på, og bygg veggen rundt det. En gallerivegg blir sjelden god når alt kommer opp samtidig.',
      stylingHeading: 'Slik henger du kunst i stua',
      stylingTips: [
        'Heng midten av verket i øyehøyde, omtrent 145 til 150 cm over gulvet. Over en sofa bør du la det stå 15 til 25 cm mellom rammen og sofaryggen.',
        'Ett stort trykk gir en blikkfangervegg; et par eller en trio (Eye Nose Eye og Half Man går fint sammen) gir en enkel gallerivegg.',
        'Varme toner som Hyttefrokost myker opp et minimalistisk rom, mens et djervt abstrakt verk løfter en roligere palett.',
      ],
      stylingCards: [
        {
          label: 'Høyde',
          tip: 'Heng midten av verket i øyehøyde, omtrent 145 til 150 cm over gulvet. Over en sofa bør du la det stå 15 til 25 cm mellom rammen og sofaryggen.',
          alt: 'Innrammet skandinavisk veggkunst hengt over en grønn sofa i en rolig stue',
        },
        {
          label: 'Gruppering',
          tip: 'Ett stort trykk gir en blikkfangervegg; et par eller en trio (Eye Nose Eye og Half Man går fint sammen) gir en enkel gallerivegg.',
          alt: 'To innrammede skandinaviske trykk side om side over et skjenk i en stue',
        },
        {
          label: 'Tone',
          tip: 'Varme toner som Hyttefrokost myker opp et minimalistisk rom, mens et djervt abstrakt verk løfter en roligere palett.',
          alt: 'Ett djervt rødt kunsttrykk på en nøytral vegg i en skandinavisk stue',
        },
      ],
      relatedArticleLabel: 'Slik styler du skandinavisk veggkunst i stua',
      faqs: [
        {
          question: 'Hvilken veggkunst passer best i en skandinavisk stue?',
          answer:
            'Sikt mot ett verk med nok nærvær til å bære hovedveggen, og hold resten av rommet roligere rundt det. Et djervt, fargesterkt abstrakt verk løfter en lys, minimalistisk innredning, mens et rolig botanisk landskap demper et rom som allerede har mye farge og mønster. Trikset er å la én ting lede framfor å henge flere verk som konkurrerer.',
        },
        {
          question: 'Hvor stort bør et trykk over sofaen være?',
          answer:
            'Velg stort. Ett enkelt verk fungerer best når det dekker en god del av sofaens bredde, eller du kan henge et par eller en trio som dekker samme spenn. Størrelsene varierer med verket og står på hver produktside, og det største formatet, 50 x 70 cm, passer en sofavegg. Sentrer verket i øyehøyde, omtrent 145 til 150 cm over gulvet, og la det stå 15 til 25 cm mellom rammen og sofaryggen.',
        },
        {
          question: 'Kan jeg bestille et stuetrykk med ramme, og hvordan sendes det?',
          answer:
            'Ja. Alle trykk kan bestilles uten ramme, eller med ramme i tre, svart eller hvitt. Du velger på produktsiden før du legger det i kurven, og der ser du prisen for størrelsen du har valgt. Trykkene lages på bestilling og sendes over hele verden, med frakten oppgitt i kassen.',
        },
      ],
    },

    bedroom: {
      title: 'Skandinavisk veggkunst til soverommet',
      description:
        'Rolig skandinavisk og nordisk veggkunst til soverommet: dempede botaniske motiv og myke abstrakte verk fra uavhengige nordiske kunstnere. Med eller uten ramme, sendes over hele verden.',
      heading: 'Skandinavisk veggkunst til soverommet',
      intro:
        'Soverommet ber om ro, og disse trykkene lener seg inn i den. Dempede botaniske motiv, myke landskap og stille abstrakte verk i varsomme paletter, valgt for å hjelpe rommet med å roe ned framfor å konkurrere med det. Hvert verk lages på bestilling, i størrelser som passer veggen over en seng eller en stille lesekrok.',
      intro2:
        'I motsetning til rommene du viser fram, velges soverommet for et publikum på én, så stol på det som faktisk roer deg og ikke på det som ser riktig ut på et bilde. Den beste skandinaviske veggkunsten til soverommet er verket du liker å våkne til og det siste du ser om kvelden, og da betyr det oftest mykt framfor slående. Hold paletten nær veggene og sengetøyet, og la rommet holde seg lavt og hvilende.',
      stylingHeading: 'Slik henger du kunst på soverommet',
      stylingTips: [
        'Sentrer et verk over sengen, omtrent 15 til 20 cm over hodegavlen, og hold det innenfor sengens bredde så det føles forankret.',
        'Mykere, kjøligere toner roer et soverom. Spar de djerveste verkene til rommene du går gjennom, ikke dem du hviler i.',
        'Ett bredt trykk passer plassen over en hodegavl; et likt par fungerer på hver side av sengen eller over nattbordene.',
      ],
      stylingCards: [
        {
          label: 'Plassering',
          tip: 'Sentrer et verk over sengen, omtrent 15 til 20 cm over hodegavlen, og hold det innenfor sengens bredde så det føles forankret.',
          alt: 'Et innrammet skandinavisk trykk på veggen ved en oppredd seng',
        },
        {
          label: 'Palett',
          tip: 'Mykere, kjøligere toner roer et soverom. Spar de djerveste verkene til rommene du går gjennom, ikke dem du hviler i.',
          alt: 'Ett innrammet kunsttrykk i et rolig, grønntonet skandinavisk soverom',
        },
        {
          label: 'Parvis',
          tip: 'Ett bredt trykk passer plassen over en hodegavl; et likt par fungerer på hver side av sengen eller over nattbordene.',
          alt: 'To innrammede skandinaviske trykk på veggen over en seng',
        },
      ],
      relatedArticleLabel: 'En komplett guide til å velge størrelse på trykk',
      faqs: [
        {
          question: 'Hvilken kunst passer på et soverom?',
          answer:
            'Hold det mykt. Varsomme botaniske motiv, tilslørte landskap og stille abstrakte verk i dempede eller kjølige toner hjelper soverommet med å roe ned, der et djervt verk med sterke kontraster kan holde rommet våkent. Match paletten i trykket til veggene og sengetøyet, så veggen leses som en del av rommet framfor en kunngjøring.',
        },
        {
          question: 'Hvor bør jeg henge kunst over sengen?',
          answer:
            'Sentrer verket over sengen, omtrent 15 til 20 cm over hodegavlen, og hold det innenfor sengens bredde så det føles forankret. Ett bredt trykk passer plassen over en hodegavl, mens et likt par fungerer på hver side av sengen eller over nattbordene. Størrelsene varierer med verket og står på hver produktside.',
        },
        {
          question: 'Hva om trykket ikke passer i rommet når det først henger?',
          answer:
            'Du har 14 dager på å ombestemme deg, så det er rom for å leve med et verk før du bestemmer deg. Det hjelper å bestille den rammen som matcher de andre du har: uten ramme, eller ramme i tre, svart eller hvitt, alt valgt på produktsiden, der prisen for størrelsen du velger står. Trykkene lages på bestilling og sendes over hele verden, med frakten oppgitt i kassen.',
        },
      ],
    },

    'home-office': {
      title: 'Skandinavisk veggkunst til hjemmekontoret',
      description:
        'Skandinavisk og nordisk veggkunst til hjemmekontoret: illustrasjoner med karakter og djerve abstrakte verk fra uavhengige nordiske kunstnere. Med eller uten ramme, sendes over hele verden.',
      heading: 'Skandinavisk veggkunst til hjemmekontoret',
      intro:
        'Et godt hjemmekontor holder interessen din uten å stjele fokuset. Disse trykkene gir litt personlighet til veggen bak skrivebordet: håndtegnede illustrasjoner med karakter og djerve abstrakte verk med nok energi til å bære en arbeidsdag. Alle lages på bestilling, i størrelser fra ett enkelt trykk over pulten til en hel vegg bak deg på møter.',
      intro2:
        'Hjemmekontoret er ofte det ene hjørnet av huset du får innrede helt etter egen smak, uten andre å ta hensyn til, så det er verdt et verk med litt karakter. God skandinavisk veggkunst til hjemmekontoret gjør seg fortjent til plassen ved å løfte stemningen i rommet uten å kreve oppmerksomhet: en lun illustrasjon eller et trygt abstrakt verk som gjør pulten mindre lik en arbeidsstasjon. Velg farger som trives sammen med skjermen og skrivebordet framfor å slåss med dem.',
      stylingHeading: 'Slik henger du kunst på hjemmekontoret',
      stylingTips: [
        'Heng et verk i synsfeltet fra pulten, i eller rett over skjermhøyde, så det gir deg noe når du ser opp.',
        'Et lite rutenett av illustrasjoner passer en smal vegg ved pulten; ett djervt abstrakt verk bærer en større flate bak deg på møter.',
        'Grafiske verk med karakter holder en arbeidsplass fra å føles flat. Spar de roligste botaniske motivene til rommene du slapper av i.',
      ],
      stylingCards: [
        {
          label: 'Synslinje',
          tip: 'Heng et verk i synsfeltet fra pulten, i eller rett over skjermhøyde, så det gir deg noe når du ser opp.',
          alt: 'Et innrammet skandinavisk trykk hengt i øyehøyde over et skrivebord på et hjemmekontor',
        },
        {
          label: 'Oppsett',
          tip: 'Et lite rutenett av illustrasjoner passer en smal vegg ved pulten; ett djervt abstrakt verk bærer en større flate bak deg på møter.',
          alt: 'To innrammede skandinaviske kunsttrykk over et skrivebord på et hjemmekontor',
        },
        {
          label: 'Karakter',
          tip: 'Grafiske verk med karakter holder en arbeidsplass fra å føles flat. Spar de roligste botaniske motivene til rommene du slapper av i.',
          alt: 'Et djervt grafisk skandinavisk trykk over et skrivebord på et hjemmekontor',
        },
      ],
      relatedArticleLabel: 'Kunsten å velge kunst: en grundig guide',
      faqs: [
        {
          question: 'Hvilken kunst fungerer på et hjemmekontor?',
          answer:
            'Noe med personlighet som fortsatt lar deg konsentrere deg. Illustrasjoner med karakter og djerve, grafiske abstrakte verk holder en arbeidsplass fra å føles flat, mens de roligste botaniske motivene passer bedre i rommene du slapper av i. Sikt mot ett verk med et glimt i seg framfor en travel vegg som konkurrerer med skjermen.',
        },
        {
          question: 'Hvor bør jeg henge et trykk på hjemmekontoret?',
          answer:
            'Sett det i synsfeltet fra pulten, i eller rett over skjermhøyde, så det gir deg noe når du ser opp. Et lite rutenett av trykk passer en smal vegg ved pulten, mens ett større verk bærer flaten bak deg på møter. Størrelsene varierer med verket og står på hver produktside, fra ett enkelt trykk over pulten til et format som fyller veggen.',
        },
        {
          question: 'Kan jeg bestille et kontortrykk med ramme, og hvor raskt kommer det?',
          answer:
            'Ja. Velg uten ramme, eller ramme i tre, svart eller hvitt, på produktsiden før du legger det i kurven, der prisen for størrelsen du velger står. Hvert trykk lages på bestilling, normalt 1 til 4 virkedager i produksjon i tillegg til frakt til din region, med frakten oppgitt i kassen.',
        },
      ],
    },

    kitchen: {
      title: 'Skandinavisk veggkunst til kjøkkenet',
      description:
        'Veggkunst til kjøkkenet med skandinavisk karakter: mat- og bordmotiver av uavhengige nordiske kunstnere, med tips til hvordan du henger dem. Med eller uten ramme.',
      heading: 'Skandinavisk veggkunst til kjøkkenet',
      intro:
        'Til sammen en hel hummer, to karafler, en presskanne og flere tomater enn ett bord trenger. De fleste er av Sia Siamos, en gresk og norsk illustratør bosatt i Bergen, som maler mat slik du faktisk møter den: midt i måltidet, med hender som strekker seg inn fra kanten og korken alt ute av flasken. Hedvig Wallin bidrar med en søndagsbrunsj i pastell i Sunday Brunch og rekker av akvarellepler i Massa Äpplen, og Frukt & Grönt av Ishtar Bäcklund Dakhil legger fram en side med frukt og grønnsaker med håndskrevne svenske navn. På et kjøkken gjør de det et landskap ikke kan, nemlig å være enige med rommet. Hvert av dem selges med ramme i tre, svart eller hvitt, eller uten.',
      intro2:
        'Kjøkken er hardere mot et trykk enn noe annet rom, og det er verdt å vite før du henger noe du er glad i der. Damp, matsprut og en vegg med ettermiddagssol treffer alle her, så hold verket unna arbeidssonen mellom platetopp og vask, og unna direkte lys hvis rommet tillater det. Alt annet slapper av: et kjøkken tåler mer farge enn en stue gjør, fordi det alt finnes farge der, fliser og panner og frukt og resten. Disse trykkene har nok farge til å holde stand mot alt det.',
      stylingHeading: 'Ideer til veggkunst på kjøkkenet',
      stylingTips: [
        'Heng det der du spiser, ikke der du lager mat. Veggen bak kjøkkenbordet, en frokostkrok eller spiseenden av rommet tar et trykk langt bedre enn stretchen over benken, og det er veggen du faktisk sitter og ser på.',
        'Ingen ledig vegg? Gå opp og bortover. Ett trykk over en døråpning, på enden av en innredningsrekke eller lent på en hylle mellom glassene fungerer alt, og et verk på 50 x 70 cm som står lent mot en tallerkenhylle ser bevisst ut framfor hjemløst.',
        'Heng to og la dem se på hverandre tvers over rommet: Vinkvelds mørke kveldsfliser mot Morgenleverings morgenlys. Det paret leses som en hel dag, som er en bedre grunn til å kjøpe to trykk enn symmetri er.',
        'Rammefargen gjør mer arbeid på et kjøkken enn andre steder. Svart skjerper en innredning i hvitt og lyst tre, en treramme varmer opp et kjøkken som har blitt litt klinisk, og hvit forsvinner nesten inn i en malt vegg.',
      ],
      relatedArticleLabel: 'De norske ordene bak trykkene',
      faqs: [
        {
          question: 'Hvilken veggkunst fungerer på et kjøkken?',
          answer:
            'Mat, hvis du vil ha det enkle svaret. En bordscene eller et stilleben hører hjemme på et kjøkken på en måte et portrett eller et landskap aldri helt gjør, og det tåler mer farge enn du ville hengt i et roligere rom. Trykkene her er nettopp det: en hummermiddag, en hyttefrokost, et morgenbord, en vinkveld, en søndagsbrunsj, rekker av epler og en side med frukt og grønnsaker, alle djerve nok til å konkurrere med fliser og åpne hyller.',
        },
        {
          question: 'Hvor bør jeg henge kunst på et lite kjøkken?',
          answer:
            'Se over øyehøyde og mot endene. Veggen over et lite bord, den flate enden av en innredningsrekke, plassen over en døråpning og gapet over en radiator er alle brukbare, og et trykk som står lent på en hylle eller tallerkenhylle trenger ingen vegg i det hele tatt. Det ene stedet du bør unngå, er arbeidsstrekket mellom platetopp og vask, der damp og sprut havner.',
        },
        {
          question: 'Hvilken størrelse har kjøkkentrykkene, og kan jeg bestille dem med ramme?',
          answer:
            'De fleste er 50 x 70 cm, som passer de fleste kjøkkenvegger uten at du trenger å måle opp, og hver produktside viser størrelsen. Velg uten ramme, eller ramme i tre, svart eller hvitt, på produktsiden før du legger det i kurven, der prisen for den størrelsen står. Trykkene lages på bestilling og sendes over hele verden med frakten oppgitt i kassen, og du har 14 dager fra levering på å ombestemme deg.',
        },
      ],
    },

    'birds-and-animals': {
      title: 'Skandinavisk fugle- og dyrekunst',
      description:
        'Nordiske fugle- og dyretrykk av uavhengige kunstnere: en svane på en tåkete innsjø, en kråke i desembertåke, sauer på en gårdsvei. Med eller uten ramme.',
      heading: 'Fugle- og dyrekunst fra nordiske kunstnere',
      intro:
        'Hvert dyr her lever inne i landskapet sitt i stedet for å posere for det. Ishtar Bäcklund Dakhil i Stockholm sender et blekt fly, som også kan leses som en fugl, over en grønn dal, og halvt skjuler et vesen med horn blant blå blader. Markus Naarttijärvi fotograferer en ensom svane som driver over en tåkete innsjø i morgenlyset, og en liten flokk mørke sauer som ser rett inn i kameraet fra en gjørmete vei. Patrik Wennerlund fanget kråka si en desembermorgen med tykk tåke. Det er dette som gjør at et dyretrykk sitter godt i et skandinavisk rom: stemning og form framfor detaljer fra en fuglebok. Hvert trykk her kan kjøpes med ramme i tre, svart eller hvitt, eller uten ramme.',
      intro2:
        'Stemningene skiller seg mer enn motivene. Swan on Still Water er den roligste, nesten speilblank, med den lille hvite fuglen som eneste lyse punkt i bildet. Sheep on the Track er litt lun, og kråka er den mest dystre, en fugl holdt i en tåke sola aldri helt brøt gjennom. Ishtars to illustrasjoner bringer fargen: grønn dal, blå elver og rosa fjell under flyet, kjølige blå blader med innslag av oker rundt vesenet. Velg etter lyset framfor dyret. Tåkegrått og mykt hvitt er stille mot lyse vegger og tre, og de malte verkene bærer en vegg som trenger farge.',
      stylingHeading: 'Slik henger du fugle- og dyretrykk',
      stylingTips: [
        'Ett enkelt dyretrykk gjør seg best med en vegg for seg selv. Sentrer det i øyehøyde, omtrent 145 til 150 cm over gulvet, og la plassen på hver side stå tom, så landskapet rundt dyret får rom.',
        'Match lyset til rommet, ikke til dyret. De tåkete fotografiene trives på hvite vegger og lyst tre, mens Ishtars malte verk vil ha varme og farge rundt seg.',
        'De to fotografiene til Markus Naarttijärvi henger godt sammen fordi de deler fotografens blikk og et fuktig nordisk lys. Samme ramme, en jevn åpning på 5 til 8 cm, og de leses som et bevisst par.',
        'Vil du heller holde deg til én kunstner over en større vegg, deler Ishtar Bäcklund Dakhils andre illustrasjoner det samme håndmalte språket som flyet og vesenet.',
      ],
      relatedArticleLabel: 'Slik lager du en kunstvegg med flere verk',
      faqs: [
        {
          question: 'Hva gjør at et dyretrykk føles skandinavisk?',
          answer:
            'Stemning og form, stort sett. Dyrene her er en del av et nordisk landskap framfor studier av seg selv: Markus Naarttijärvis svane driver på en tåkete innsjø, Patrik Wennerlunds kråke sitter i desembertåke, og Ishtar Bäcklund Dakhils fly krysser dalen sin som én blek form. Alle tre kunstnerne lever og arbeider i Norden, og derfor leses dette som nordiske dyretrykk og ikke som noe fra tradisjonen med naturhistoriske plansjer.',
        },
        {
          question: 'Hvilke størrelser kommer disse trykkene i, og kan jeg få dem med ramme?',
          answer:
            'Størrelsene står på hver produktside, der du også velger uten ramme eller ramme i tre, svart eller hvitt, med prisen for størrelsen du har valgt oppgitt før du legger det i kurven. Hvert trykk lages på bestilling og sendes over hele verden, med frakten oppgitt i kassen.',
        },
      ],
    },
  } as Record<string, CollectionLandingCopy>,

  artistsIndex: {
    meta: {
      title: 'Skandinaviske illustratører og fotografer',
      description:
        'Møt de skandinaviske illustratørene, malerne og fotografene bak samlingen, med historiene deres og alle trykkene de selger gjennom galleriet.',
    },
    heading: 'Kunstnere',
    /** {count} kunstnere */
    countLabel: 'kunstnere',
    intro:
      'Møt kunstnerne bak samlingen, en liten gruppe illustratører og grafikere fra hele Norden.',
    jsonLdDescription: 'De skandinaviske og nordiske kunstnerne bak samlingen.',
    /** The way in to /no/artists/apply. The English hub has carried this band
     *  since the form was built; the Norwegian one had no link to it at all. */
    apply: {
      heading: 'Er du kunstner?',
      body: 'Vi er et lite galleri og tar inn svært få, men et menneske leser alt som kommer inn. Fortell oss om arbeidet ditt.',
      cta: 'Be om å bli vurdert',
    },
  },

  artistPage: {
    breadcrumbHome: 'Hjem',
    breadcrumbArtists: 'Kunstnere',
    /** "Trykk av {name}" */
    printsBy: 'Trykk av',
    moreArtists: 'Flere kunstnere',
    viewAllArtists: 'Se alle kunstnerne',
    /** Fallback meta description: "Kunsttrykk av {name} - Scandinavian Art Gallery" */
    metaDescriptionPrefix: 'Kunsttrykk av',
    /** JSON-LD: "Kunsttrykk av {name}, {location}, hos Scandinavian Art Gallery." */
    jobTitle: 'Kunstner',
    // V2 profile (Figma 199:1621): the hero line, "At a glance" and the map.
    /** "5 trykk, fra 600 kr" */
    from: 'fra',
    allArtists: 'Alle kunstnere',
    atAGlance: 'Kort fortalt',
    factBasedIn: 'Bosted',
    /** For an artist living outside the Nordics (data/artists.ts `from`). */
    factFrom: 'Fra',
    factFormats: 'Formater',
    factInShop: 'I butikken',
    factFraming: 'Innramming',
    /** Joins the formats: "50 × 50 cm, og 50 × 70 cm for Morgenstrekk" */
    and: 'og',
    for: 'for',
    framingPrefix: 'Uten ramme, eller',
    /** "{by} Oslo, der Simen arbeider." */
    mapWhere: 'der',
    mapWorks: 'arbeider',
    /** "Karlstad, der Christina kommer fra." for an artist living outside the map. */
    mapFrom: 'kommer fra',
    printsHeadingCount: 'trykk',
  },


  // Norwegian versions of data/artists.ts bios and locations, keyed by slug.
  // Fall back to the English data for any artist missing here.
  artists: {
    'simen-wahlqvist': {
      location: 'Oslo, Norge',
      bio: 'Simen Wahlqvist er en norsk grafisk designer og illustratør bosatt i Oslo. I arbeidet sitt prøver han å fange øyeblikk, ofte før de skjer, med så få streker som mulig. Får en illustrasjon ham til å le, er den ferdig.',
    },
    'ingunn-dybendal': {
      location: 'Oslo, Norge',
      bio: 'Ingunn Dybendal er illustratør, bosatt og arbeidende i Oslo, med illustrasjonsutdanning fra Falmouth og en plass i kollektivet Heiaklubben. Arbeidene hennes strekker seg fra en Google Doodle til en vegg på 360 kvadratmeter på Hamar, og mottoet hennes er more is more is more is more.',
    },
    'sia-siamos': {
      location: 'Bergen, Norge',
      bio: 'Sia Siamos er en halvt gresk, halvt norsk illustratør bosatt i Bergen, med sansen for stilleben, mat og hverdagsøyeblikk. Hun kom til illustrasjonen fra grafisk design, tiltrukket av de stille detaljene som sier mest, og arbeider digitalt eller analogt alt etter hva motivet ber om.',
    },
    'hedvig-wallin': {
      location: 'Göteborg, Sverige',
      bio: 'Hedvig Wallin er illustratør og grafisk designer fra Göteborg i Sverige. Hun begynte å illustrere barnebøker som attenåring og gjør det fortsatt, ved siden av redaksjonell illustrasjon, veggmalerier, logoer, etiketter og plakater. Hun henter mye av inspirasjonen fra naivistisk kunst og dens barnlige enkelhet, og blander tusj, blyant, mykpastell, akvarell og digitale verktøy til lekne, detaljrike bilder med et skjevt perspektiv, der nye detaljer dukker opp hver gang du ser.',
    },
    'mikko-saarainen': {
      location: 'Lahti, Finland',
      bio: 'Mikko Saarainen er en prisbelønt illustratør, barnebokforfatter og tegneserieskaper fra Lahti i Finland. Bildene hans er morsomme, uttrykksfulle og fulle av detaljer: et cruiseskip der hver eneste passasjer har fått øye på noe forskjellig, en familiebil lastet langt over taket, en ridder som taper en diskusjon mot en drage. Han jobber med kraftig strek og flate, litt kornete farger, og lar detaljene fortsette helt ut i kantene, så tegningene blir lest like mye som sett.',
    },
    'ishtar-backlund-dakhil': {
      location: 'Stockholm, Sverige',
      bio: 'Ishtar Bäcklund Dakhil er en svensk illustratør og visuell kunstner med en MFA i visuell kommunikasjon fra Konstfack. Bildebøkene hennes er utgitt av Natur och Kultur og Seven Stories Press, og har fått en BolognaRagazzi Award og utmerkelsen Best Book fra New York Public Library. Hun leder workshops over hele verden der personlige historier uttrykkes gjennom visuell og fortellende formidling og vokser til kollektivt skapte kunstverk. Originalene hennes er håndmalt i akvarell, naturlige pigmenter og blandet teknikk.',
    },
    'corey-hart': {
      location: 'Oslo, Norge',
      bio: "Corey Hart er en amerikansk fotograf bosatt i Oslo. Han utdannet seg i USA og Tyskland og har fotografert på avsidesliggende steder i Sentral-Asia, Øst-Afrika og Europa. De siste femten årene har han arbeidet i svart-hvitt med eldre mellom- og storformatkameraer. Serien vokste frem gjennom flere år med turer i skogene og langs fjordene rundt Balestrand. Han fremkaller filmen hjemme og skanner negativene selv.",
    },
    'markus-naarttijarvi': {
      location: 'Umeå, Sverige',
      bio: 'Markus Naarttijärvi er dokumentarfotograf med base i Umeå i Sverige. De langsiktige prosjektene hans følger industri, natur og kultur i Nord-Sverige, med temaer som ensomhet, utholdenhet og tidens gang.',
    },
    'patrik-wennerlund': {
      location: 'Borås, Sverige',
      bio: 'Patrik Wennerlund er art director og fotograf, og eier av PWM AB / PWMFoto. Han har jobbet med reklame og markedsføring store deler av livet, og fotografi har alltid spilt en sentral rolle i arbeidet hans, både som kunde og som bildemaker innen reklame, redaksjonelt stoff og annen kommunikasjon. I 2011 kjøpte han sitt første ordentlige systemkamera for å prøve noe nytt, og reising og fotografi viste seg å være en uslåelig kombinasjon. På sine mange reiser fanger han gjenstander, natur, bygninger og vesener og forvandler dem til forlokkende kunstverk. Målet er å lage bilder han selv ville hengt på sin egen vegg. Arbeidene hans har blitt stilt ut flere ganger.',
    },
    // Norwegian translation by Peggy, 4 Oct 2026; reviewed for the go-live PR 7 Oct 2026, Mark to confirm.
    'emma-iben': {
      location: 'København, Danmark',
      bio: 'Emma Iben er illustratør, grafisk designer og motion designer med base i København i Danmark. Hun lager visuelt materiale til albumcovere, plakater, tatoveringer, undervisningsressurser, fiktive kortfilmer og public service-TV, både profesjonelt og for moro skyld. Tegningene hennes er melodramatiske og humoristiske og formidler følelsesmessige opplevelser gjennom gjentakende motiver: vanskelige kropper, unormale størrelser og floker.',
    },
    // Norwegian by Peggy from her approved English bio, 29 Sep 2026; Mark to confirm.
    'christina-hagerfors': {
      location: 'Cérons, Frankrike',
      from: 'Karlstad, Sverige',
      bio: 'Christina Hägerfors er illustratør fra Sverige, nå bosatt i Frankrike, og har jobbet som illustratør siden hun tok en BA (Hons) ved London College of Communication. Hun henter inspirasjon fra farger, gamle trykk og bokomslag, og håper bildene hennes har et slags nostalgisk preg. Blant kundene hennes er The Guardian, The New York Times, The Observer og Time Out.',
    },
  } as Record<string, ArtistCopy>,

  // The product page's artist statement (lib/artist-statements.ts), each
  // taken from the Norwegian bio or editorial above, keyed by slug.
  artistStatements: {
    'simen-wahlqvist': 'Han prøver å fange øyeblikk, ofte før de skjer, med så få streker som mulig.',
    'hedvig-wallin': 'Hold tegningen enkel, la perspektivet bli skjevt, og fyll på med detaljer til det andre blikket.',
    'ingunn-dybendal': 'More is more is more is more.',
    'sia-siamos': 'Tiltrukket av de stille detaljene som sier mest.',
    'mikko-saarainen': 'Han lar detaljene fortsette helt ut i kantene, så tegningene blir lest like mye som sett.',
    'ishtar-backlund-dakhil': 'Bildene hennes beveger seg mellom nøye observerte detaljer og fantasiverdener.',
    'corey-hart': "Svart-hvitt-fotografier fra norske skoger og fjorder, tatt på film og fremkalt og skannet hjemme i Oslo.",
    'markus-naarttijarvi': 'Langsiktige fotoprosjekter fra Nord-Sverige utforsker ensomhet, utholdenhet og tidens gang.',
    'patrik-wennerlund': 'Fotografiene hans finner stille dramatikk i tåke, storm og den svenske vestkysten.',
    'emma-iben': 'Melodramatiske, humoristiske tegninger som formidler følelsesmessige opplevelser.',
    'christina-hagerfors': 'Hun håper bildene hennes har et slags nostalgisk preg.',
  } as Record<string, string>,

  // Norwegian versions of lib/artist-editorial.ts, keyed by slug. para2 keeps
  // the same inline Markdown-link form; links point into the /no tree where a
  // Norwegian page exists, otherwise to the English route. Collection links
  // moved into /no on 2026-08-21 when the Norwegian collection pages landed
  // (PR #160); they had been left pointing at English because no twin existed
  // when this copy was written, which is exactly the kind of link that goes
  // stale silently when the tree grows.
  artistEditorial: {
    'simen-wahlqvist': {
      heading: 'Så få streker som mulig',
      para1:
        'Simen Wahlqvist er en norsk grafisk designer og illustratør bosatt i Oslo, og regelen hans er enkel: fang øyeblikket, ofte rett før det skjer, med så få streker som mulig. Får en tegning ham til å le, er den ferdig. Den testen forklarer hvert eneste av trykkene hans her. Slingshot lader en tilfreds figur inn i et fredstegn gjort om til sprettert; Mean Snothing gir en mann en Newton-pendel til øyne; Half Man deler en figur rent i to. Hvert av dem er en håndfull streker og to eller tre flate farger, der tegningen bærer hele vitsen.',
      para2:
        'Tørr humor viser seg å være utmerket selskap ved et skrivebord. Wahlqvists kvadratiske trykk passer naturlig på [hjemmekontoret](/no/collection/home-office), der Mean Snothing gjør seg fortjent til veggplassen bedre enn noen motivasjonsplakat, og Slingshot beholder et ordentlig glimt i øyet. Morgenstrekk, det mildeste verket hans, passer på et soverom eller i gangen du passerer på vei ut. Er det den sparsomme, vittige streken som treffer deg, er det arbeidet hans som bærer [illustrasjonene](/no/category/illustrations) våre, og to av disse henger sammen som ruter fra samme tegneseriestripe.',
    },
    'ingunn-dybendal': {
      heading: 'Mønster hele veien ned',
      para1:
        'Ingunn Dybendal, kunstner og illustratør bosatt i Oslo, tegner med fargeblyant og en usedvanlig tålmodighet, og trykkene hennes er de tettest arbeidede verkene i galleriet. Eltsjoen gjør et nordisk innsjølandskap om til ornament: skyer strukket til bånd, skog gjort om til folkemotiver, vann som samler seg i bleke ringer rundt en bro. Trysilkaffe stapper et grønt krus med en umulig bukett, hver blomst sin egen oppfinnelse over en rutete duk. Begge står støtt i den nordiske folkekunsttradisjonen, mønster på mønster, bygget strøk for strøk snarere enn i store flater.',
      para2:
        'Dette er verk som belønner nærhet. Heng [Eltsjoen](/no/product/eltsjoen) der du faktisk sitter, ved siden av en lesestol eller over et skrivebord, så fortsetter det å by på nye hjørner å oppdage; det hundrede blikket betaler seg like godt som det første. Trysilkaffe har den samme tettheten med mer skøyerstrek, og finner seg naturlig til rette på en kjøkken- eller gangvegg. Begge står godt sammen med de roligere verkene blant de [botaniske trykkene](/no/category/botanical) våre, der detaljrikdommen spiller mot enklere silhuetter i stedet for å konkurrere med dem.',
    },
    'sia-siamos': {
      heading: 'Trekk frem en stol',
      para1:
        'Athanasia Siamos, kjent som Sia, er en gresk-norsk illustratør bosatt i Bergen, og trykkene hennes er alle varianter av den samme rause ideen: bordet med mennesker rundt. De er malt løst og djervt, og hvert av dem bærer en norsk tittel som sier nøyaktig hva det rommer. Hummer og Vin ser ned på en hummermiddag midt i skålen; Morgenlevering er et frokostbord som nettopp har kommet på plass; Hyttefrokost har roen fra en hytteferie; Vinkveld, det mest stemningsfulle av dem, er en vinkveld der korken allerede er på avveie.',
      para2:
        'Siamos hører hjemme der maten skjer. En kjøkken- eller spisestuevegg er det opplagte hjemmet, spesielt for [Vinkveld](/no/product/vinkveld), men Morgenlevering er lys nok til å løfte en gang eller et soverom som fanger morgensolen. Scenene er malt som søsken, så et par fungerer nydelig: frokost på én vegg, vin på den andre, som dagens to ender. De ligger i den varmeste enden av de [botaniske trykkene](/no/category/botanical) våre, fulle av tomater, druer og snittblomster snarere enn blader og grener.',
    },
    'hedvig-wallin': {
      heading: 'Se igjen, og igjen',
      para1:
        'Hedvig Wallin, illustratør og grafisk designer fra Göteborg, er den første svenske kunstneren i galleriet, og trykkene hennes deler en vane lånt fra naivistisk kunst: hold tegningen enkel, la perspektivet bli skjevt, og fyll på med detaljer til det andre blikket. Sunday Brunch dekker et frokostbord i pastell, sett ovenfra mot grønne kjøkkenfliser. Rosa Blomster fyller en vase med rosa og rødt. Massa Äpplen stiller opp rekke på rekke med små akvarellepler, ikke to like. Small House Big Ocean dropper fargen helt: ett hus, én klippe, og et hav tegnet bølge for bølge i svart tusj.',
      para2:
        'Wallin hører hjemme i rommene folk faktisk bruker. [Sunday Brunch](/no/product/sunday-brunch) og [Massa Äpplen](/no/product/massa-applen) er laget for en kjøkken- eller spisestuevegg, der de holder Sia Siamos’ bordscener med selskap blant de [botaniske trykkene](/no/category/botanical) våre. [Rosa Blomster](/no/product/rosa-blomster) er myk nok for et soverom. [Small House Big Ocean](/no/product/small-house-big-ocean) er det stille bildet, en strektegning som passer like godt på et barnerom som i en stue, og som henger fint ved siden av alt som har farge i seg. Alle er 50 x 70 cm, og selges med ramme i tre, svart eller hvit, eller uten ramme.',
    },
    'mikko-saarainen': {
      heading: 'Alt skjer på én gang',
      para1:
        'Mikko Saarainen, illustratør, barnebokforfatter og tegneserieskaper fra Lahti, er den første finske kunstneren i galleriet, og alle trykkene hans gir noe tilbake ved andre og tredje blikk. Cruise seiler et skip gjennom grønne bølger med en saluterende kaptein, en jente med flettene flagrende etter seg og en fisk som hopper klar av vannet. Family Trip laster en oransje bil langt over taket og fyller den med barn, en flirende hund, en katt og en mus. URF! er en hel tegneserieside i ett trykk, en ridder i blå rustning som taper en diskusjon mot en grønn drage. Journey er det stille bildet: en rød bil over en steinbro under fjell, i en dempet høstpalett.',
      para2:
        'Saarainen passer i rommene der ingen passer seg. Cruise, Family Trip og URF! er 50 x 50 cm, kvadratformatet som står godt på en bildehylle eller i en gruppe, og de henger fint på et barnerom, i en lekestue eller på et kjøkken ved siden av Simen Wahlqvists kvadrater blant [illustrasjonstrykkene](/no/category/illustrations) våre. [Journey](/no/product/journey) er bildet for stua eller gangen: 50 x 70 cm, roligere i fargen, og sterkt nok til å bære en vegg alene. Hvert av dem selges med ramme i tre, svart eller hvit, eller uten ramme.',
    },
    'ishtar-backlund-dakhil': {
      heading: 'Byer, planter og fantasiverdener',
      para1:
        'Ishtars bilder beveger seg mellom nøye observerte detaljer og fantasiverdener. Stockholms tårn og bygninger langs vannet står side om side med lag på lag av blader, geometriske landskap og et fly som svever over en dal og kan leses som en fugl. Små merker og fargenyanser gir mye å oppdage på nært hold. Alt Ishtar lager er håndmalt, med akvarell, naturlige pigmenter og blandingsteknikk.',
      para2:
        'Uttrykket varierer, men sansen for farger går igjen. [Frukt & Grönt](/no/product/frukt-och-gront) samler grønt, rødt og gult på kjøkkenveggen, mens [Surfer with Orange Sun](/no/product/surfer-with-orange-sun) er tegnet med færre former og tydeligere fargeflater. [Creature Among Blue Leaves](/no/product/creature-among-blue-leaves) passer et roligere sted der det er tid til å se detaljene.',
    },
    // Norwegian translation by Peggy, 5 Oct 2026; reviewed for the go-live PR 7 Oct 2026, Mark to confirm.
    'emma-iben': {
      heading: 'Floker, vanskelige kropper og et tørt smil',
      para1:
        'Emma Ibens tegninger er melodramatiske og humoristiske, og de formidler følelsesmessige opplevelser gjennom gjentakende motiver som vanskelige kropper, unormale størrelser og floker. I [Fitting in](/no/product/fitting-in) er en figur i kjole bygget av en floke av kropper mot et felt av rosa; i [Pressure](/no/product/pressure) har en person en veldig stor klesklype på hodet.',
      para2:
        'Samlingen består av fire illustrasjoner av Emma Iben. [Precautions](/no/product/precautions) får deg til å stille spørsmål ved uskylden til et marsvin i et piggete halsbånd, og [Good conversation](/no/product/good-conversation) tar for seg hvordan ukonstruktiv kommunikasjon føles, med to anstrengte ansikter stablet til en åtter på en klar gul bunn.',
    },
    'corey-hart': {
      heading: "Vann, stein og vinterlys",
      para1: "I [Bridges](/no/product/bridges) går en smal gangbro over strykene nedenfor en skogkledd li. Hart vendte tilbake til Balestrand med et Mamiya-kamera i kvadratformat og fotograferte fossen i [Spring Rush II](/no/product/spring-rush-ii). Sammen fører bildene blikket fra dalsiden til vannet som deler seg rundt en enkelt stein.",
      para2: "I [Sheep Stare](/no/product/sheep-stare) ser én sau rett mot kameraet mens de andre beiter i det mørke gresset. To år senere fotograferte Hart furutrær i snøen på Norefjell. [Harvest](/no/product/harvest) er det lyseste bildet i serien. De fjerneste trærne går nesten i ett med himmelen.",
    },
    'markus-naarttijarvi': {
      heading: 'Lys, vann og stille steder',
      para1:
        'En elv sett gjennom løv, furuer under en stjernehimmel og en svane på disig vann. Fotografiene beveger seg mellom åpne landskap og stillere detaljer, fra en lav sol over skogen til lys som faller inn gjennom et hyttevindu.',
      para2:
        'Samlingen består av ti fotografier av Markus Naarttijärvi. Hvert bilde vises i sin helhet, med hvit kant der fotografiet og papiret har ulike proporsjoner.',
    },
  } as Record<string, ArtistEditorialCopy>,
  inspire: {
    meta: {
      title: 'Inspirasjon til skandinaviske kunsttrykk | Ideer til rom',
      description:
        'Inspirasjon til skandinaviske kunsttrykk: innrammede nordiske trykk stylet i soverom, kjøkken, spisestuer og hjemmekontor. Klikk deg videre for å handle scenene.',
      socialTitle: 'Inspirasjon til skandinaviske kunsttrykk',
    },
    /** Names inside the CollectionPage/ImageGallery JSON-LD. */
    jsonLdName: 'Inspirasjon til skandinaviske kunsttrykk',
    galleryName: 'Skandinaviske kunsttrykk stylet i virkelige rom',
    heading: 'Inspirasjon',
    intro:
      'Trykkene våre, stylet i rom som ditt eget. Bla gjennom veggen etter en følelse heller enn et søkeord, og når en scene får deg til å stoppe, er trykket den viser ett klikk unna.',
    scenesSrHeading: 'Stylede scener',
    /** Reads as "Viser <navn> av <kunstner>" under each scene. */
    featuring: 'Viser',
    and: 'og',
    by: 'av',
    roomsIntro: 'Ser du etter et bestemt rom i stedet?',
    livingRoom: 'Stue',
    bedroom: 'soverom',
    homeOffice: 'hjemmekontor',
    roomsOutro: 'har hver sin egen kuraterte vegg, eller bla gjennom',
    fullCollection: 'hele samlingen',
  },

  products: {
    grid: {
      heading: 'Alle trykk',
      searchPrefix: 'Søk',
      /** "16 trykk" - same word in singular and plural. */
      printsSuffix: 'trykk',
      allChip: 'Alle trykk',
      artistAny: 'Alle kunstnere',
      sizeAny: 'Alle størrelser',
      moreFilters: 'Mer',
      lessFilters: 'Mindre',
      sortLabel: 'Sorter trykkene',
      sortFeatured: 'Anbefalt',
      sortName: 'Navn',
      sortPriceLow: 'Pris: lav til høy',
      sortPriceHigh: 'Pris: høy til lav',
      outOfStock: 'Utsolgt',
      emptyHeading: 'Ingen trykk funnet',
      emptyCta: 'Se alle trykkene',
      printsSrHeading: 'Trykk',
      artistAll: 'Kunstner',
      artistFilterLabel: 'Filtrer etter kunstner',
      sizeAll: 'Størrelse',
      sizeFilterLabel: 'Filtrer etter størrelse',
      sortPrefix: 'Sorter:',
      clearSearch: 'Tøm søket',
    },
    /** The V2 catalogue page's own copy. It deliberately does not repeat the
     *  /nordic-art text (docs/v2-seo.md, item 4); /nordic-art is English only,
     *  so the Norwegian page points at the wall-art landing instead. */
    page: {
      /** Fixed: no artist count or country list, so it never goes stale. */
      lead: 'Trykk av uavhengige kunstnere fra hele Norden. Hvert trykk lages på bestilling, med eller uten ramme, og sendes over hele verden.',
      // Left for the committed /no/products page, which still fills {artists}
      // and {countries} (now absent from the lead, so it is a no-op). Remove
      // these three once the shop layout (components/v2/shop) lands.
      countries: { Norway: 'Norge', Sweden: 'Sverige', Denmark: 'Danmark', Finland: 'Finland', Iceland: 'Island' } as Record<string, string>,
      and: 'og',
      numbers: ['ingen', 'én', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti'],
      contentHeading: 'Slik kjøper du et trykk',
      contentP1:
        'Hvert trykk lages på bestilling når du kjøper det, på 200 g ubestrøket papir, i stedet for å hentes fra en lagerhylle. De fleste er 50 x 70 cm, og de kvadratiske illustrasjonene er 50 x 50 cm. Hver produktside viser størrelsen og prisen før noe havner i handlekurven.',
      contentP2:
        'Velg trykket uten ramme, eller med ramme i tre, svart eller hvitt, tilpasset trykket. Vi sender over hele verden, og fraktkostnaden vises i kassen.',
      contentP3Before: 'Vet du allerede hvilket rom trykket skal henge i? ',
      contentP3Link: 'Skandinavisk veggkunst og nordiske kunsttrykk',
      contentP3After: ' tar for seg hele galleriet, rom for rom.',
    },
    meta: {
      title: 'Alle trykk: bla gjennom samlingen etter kunstner og størrelse',
      description:
        'Bla gjennom alle trykkene i galleriet etter kunstner, størrelse og motiv. Laget på bestilling av uavhengige nordiske kunstnere, med eller uten ramme, med levering over hele verden.',
    },
  },

  journal: {
    page: {
      heading: 'Journal',
      /** Phase 1 keeps the articles in English, so the index says so up front
       *  rather than letting a reader click through and be surprised. */
      intro: 'Artiklene er foreløpig på engelsk.',
      allChip: 'Alle artikler',
      /** "18 artikler". */
      articlesSuffix: 'artikler',
      empty: 'Ingen artikler ennå. Kom tilbake snart.',
      booksSeriesHeading: 'Serien om nordiske bøker',
      startHere: '(start her)',
      moreToReadHeading: 'Mer å lese',
      moreToReadIntro: 'Guider, bøker og utstillinger, nyeste først.',
      readTheStory: 'Les artikkelen',
      minRead: '{n} min lesing',
      dateLocale: 'no' as const,
      categoryLabels: {
        About: 'Om oss',
        Design: 'Design',
        Exhibitions: 'Utstillinger',
        Guide: 'Guide',
        'Home Decor': 'Interiør',
        Styling: 'Styling',
      },
    },
    meta: {
      // The English page is also titled "Journal", so /no/journal was the one
      // duplicate title on the site (T-0204). Name it in Norwegian.
      title: 'Journal om skandinavisk kunst og design',
      description:
        'Guider og artikler om skandinavisk kunst, nordisk design og kunstnerne bak samlingen vår, med råd om å velge og henge trykk. Artiklene er foreløpig på engelsk.',
    },
    /** Phase 1 keeps the articles themselves in English, so the index says so
     *  rather than letting a reader click through and be surprised. */
    englishNote: 'Artiklene er på engelsk.',
    /** The quiet label on a Norwegian journal card: the article it opens is
     *  in English (a caption, next to the date and read time). */
    inEnglish: 'På engelsk',
    /** The article body's modules (NotionBlockRenderer), for the day an
     *  article is rendered under /no. */
    article: { seePrint: 'Se trykket' },
  },

  /** Catalogue copy per print. The English catalogue descriptions carried
   *  sentences like "the title is Norwegian for lobster and wine", which are
   *  redundant to a Norwegian reader, so those are rewritten to carry the same
   *  intent rather than translated. Print names stay as the catalogue has them.
   *  buyerDescription is the <155 char search/social snippet; where it is
   *  absent the page falls back to the first sentence of description, exactly
   *  as the English page does. */
  /** The Norwegian wall-art landing. Two deliberate departures from a literal
   *  translation, both flagged for Mark:
   *  - The English page targets "buy Scandinavian art prints"; the Norwegian
   *    one targets what a Norwegian actually types. The slug stays English.
   *  - The English FAQ "Scandinavian, Nordic or Scandi: is there a
   *    difference?" is an English-search-term question that means nothing in
   *    Norwegian, so it is replaced by one a Norwegian buyer does ask. */
  /** The artist application page and form. The English copy deliberately does
   *  NOT promise a reply (that decision is still open), and the Norwegian does
   *  not either. */
  apply: {
    h1: 'Vis oss arbeidet ditt',
    intro:
      'Vi er et lite galleri: en liten gruppe illustratører og grafikere fra hele Norden. Vi leser alt som kommer inn, og vi tar inn svært få.',
    intro2:
      'Lager du trykk og tror dine ville stått godt ved siden av det som alt er her, så fortell oss om dem. Det tar noen minutter, og et menneske leser hver enkelt.',
    onlyRoute: 'Søknader kommer bare gjennom dette skjemaet, så du behøver ikke sende e-post i tillegg.',
    offeringLegend: 'Hva spør du om?',
    aboutYou: 'Om deg og arbeidet ditt',
    linksLegend: 'Hvor kan vi se arbeidet ditt?',
    linksHint: 'Én er nok.',
    required: 'Påkrevd',
    optional: 'Valgfritt',
    keepOnFile: 'Passer det ikke nå, behold opplysningene mine og se på dem igjen senere',
    privacy:
      'Vi bruker det du sender kun til å vurdere arbeidet ditt. Ingenting havner på en e-postliste, og ingenting deles.',
    submit: 'Send det inn',
    submitting: 'Sender',
    thanksHeading: 'Takk, det er hos oss nå',
    thanksBody:
      'Et menneske kommer til å lese det. Passer det, tar vi kontakt; gjør det ikke, er ikke det en dom over arbeidet, bare over hva dette lille galleriet kan bære.',
    errorSummary: 'Det er litt mer å fylle ut.',
    sendFailed: 'Noe gikk galt under sendingen. Prøv igjen om et øyeblikk.',
    offeringLabels: {
      Prints: 'Å selge trykk gjennom galleriet',
      Commission: 'Et oppdrag eller et samarbeid',
      Unsure: 'Ikke sikker ennå',
    },
    recommendedHint: 'Trykk er det vi driver mest med',
    fieldLabels: {
      name: 'Navnet ditt',
      basedIn: 'Hvor du holder til',
      styleNote: 'Litt om arbeidet ditt',
      whyFit: 'Hvorfor du tror det passer her',
      email: 'E-post',
      website: 'Nettside',
      instagram: 'Instagram',
    },
    fieldPlaceholders: {
      basedIn: 'Bergen, Norge',
      styleNote: 'Hva du lager, og hvordan. Noen setninger holder.',
      whyFit: 'Når du har sett på kunstnerne vi viser, hvor ville ditt eget passet inn?',
      email: 'deg@eksempel.no',
      website: 'https://',
      instagram: '@navnetditt',
    },
    // V2 (Figma Apply 221:4130 / 270:11159): the radio cards' explanations,
    // the numbered sections' subtitle, the Form error and the fit check.
    offeringHint: 'Velg det som ligger nærmest det du har i tankene.',
    offeringDescriptions: {
      Prints: 'Vi trykker arbeidet ditt på bestilling og selger det i butikken.',
      Commission: 'Et verk til et sted, et merke eller et prosjekt.',
      Unsure: 'Fortell oss om arbeidet ditt, så finner vi ut av resten.',
    },
    errorTitle: 'Søknaden din ble ikke sendt',
    errorMarked: 'Feltene som trenger en titt, er merket over.',
    seeWhoWeShow: 'Før du skriver, se hvem vi allerede viser.',
    meetTheArtists: 'Møt kunstnerne',
  } satisfies ApplyCopy,

  wallArt: {
    title: 'Skandinavisk veggkunst | Innrammede nordiske kunsttrykk',
    description:
      'Kjøp skandinavisk veggkunst og nordiske kunsttrykk av uavhengige kunstnere fra hele Norden: med ramme i tre, svart eller hvit, eller uten ramme, laget på bestilling.',
    heading: 'Skandinavisk veggkunst og nordiske kunsttrykk',
    intro:
      'Denne siden er hele galleriet av skandinavisk veggkunst: nordiske kunsttrykk, hvert av dem av en uavhengig nordisk kunstner, og hvert av dem solgt med eller uten ramme. Ingunn Dybendal tegner folkeblomster og mønstret innsjølandskap i fargeblyant, Sia Siamos fyller bord med hummer, vin og hyttefrokost, Simen Wahlqvist får plass til en hel vits i en håndfull streker, Hedvig Wallin dekker et frokostbord fra Göteborg i tusj og akvarell, Mikko Saarainen fyller hver krok av en finsk tegneserieside, og Ishtar Bäcklund Dakhil beveger seg mellom Stockholms havnefront og fantasiverdener. Ikke et fyllbilde blant dem.',
    intro2:
      'Å kjøpe skandinaviske kunsttrykk på nett betyr vanligvis å skrolle gjennom et marked med ti tusen plakater som aldri har vært i nærheten av en fjord. Dette er det motsatte. Et lite galleri, kunstnere vi jobber direkte med, og hvert trykk laget på bestilling framfor hentet fra et lager. Velg bildet først og rammen etterpå, og klarer du ikke å velge mellom to, er kvadratene til Wahlqvist laget for å henge sammen.',
    framedHeading: 'Med eller uten ramme',
    framedBody:
      'Hvert trykk her kommer med valget mellom tre rammer, tre, svart eller hvit, tilpasset trykket. Tre passer de varmere botaniske bildene og rom som allerede har tre i seg; svart skjerper de grafiske abstraktene og illustrasjonene; hvit forsvinner nesten mot en lys skandinavisk vegg og lar fargen snakke. Skal du henge flere sammen? Hold rammen lik gjennom hele gruppen, og veggen leses som én beslutning. Og har du en innrammer du stoler på, selges hvert bilde uten ramme også.',
    stylingHeading: 'Skandinavisk veggkunst, rom for rom',
    backToProducts: 'Tilbake til trykkene',
    printsSrHeading: 'Trykk',
    printsSuffix: 'trykk',
    commonQuestions: 'Vanlige spørsmål',
    breadcrumbPrints: 'Kunsttrykk',
    /** The styling paragraph is rendered as JSX so the room mentions can carry
     *  real links, so it is split around them. */
    styling: {
      p1: 'Hvor trykket skal henge avgjør hvilket du bør kjøpe. I stua bør ett selvsikkert bilde bære sofaveggen, og ',
      livingRoomLink: 'stuesamlingen',
      p2: ' samler trykkene med den typen nærvær. Soverommet belønner den mykere enden av galleriet, dempede botaniske motiver og rolige abstrakter du gjerne våkner til, samlet i ',
      bedroomLink: 'soveromsutvalget',
      p3: '. Hjemmekontoret passer den tørre humoren i katalogen, en Wahlqvist-illustrasjon hengt i synsfeltet fra skrivebordet, og det finnes ',
      homeOfficeLink: 'en egen side for hjemmekontor',
      p4: ' til nettopp det. Uansett hvor det henger: sentrer bildet omtrent 145 til 150 cm over gulvet.',
    },
    faqs: [
      {
        question: 'Hvor kan jeg kjøpe skandinaviske kunsttrykk?',
        answer:
          'Her, fra galleriet selv framfor et markedsplass. Vi jobber direkte med uavhengige kunstnere fra hele Norden, og hvert trykk lages på bestilling når du kjøper det: velg størrelse og ramme på produktsiden, og det går i trykk for deg.',
      },
      {
        question: 'Kan jeg kjøpe trykkene innrammet?',
        answer:
          'Ja. Hver produktside tilbyr ramme i tre, svart eller hvit ved siden av trykket uten ramme, tilpasset bildet, så et innrammet trykk kommer ferdig framfor som et prosjekt. Uten ramme passer den som har en ramme klar hjemme eller en innrammer de allerede bruker.',
      },
      {
        question: 'Hvilke størrelser kommer trykkene i?',
        answer:
          'De fleste trykk er 50 x 70 cm eller kvadratiske 50 x 50 cm. Hver produktside lister størrelsene for det bildet; som en tommelfingerregel bærer de større formatene en sofa- eller sengevegg alene, mens de mindre står fint på en billedhylle eller i en gruppe.',
      },
      {
        question: 'Hva betyr det at trykkene lages på bestilling?',
        answer:
          'Det betyr at ingenting ligger på lager og venter. Når du kjøper, går bildet i trykk i den størrelsen og med den rammen du valgte, og blir sendt til deg derfra. Det tar noen dager lenger enn et lagervare, og til gjengjeld finnes trykket ditt ikke før du bestiller det.',
      },
    ],
  },

  productCopy: {
    // Emma Iben, Norwegian translation by Peggy 4 Oct 2026; reviewed for the go-live PR 7 Oct 2026, Mark to confirm.
    'fitting-in': {
      description:
        'Et verk som reflekterer over kjønn, kropp og forholdet mellom individuell menneskelig erfaring og den offentlige forventningen om å passe inn i en bestemt ramme. Tegnet med kraftig svart strek: en figur i kjole, bygget av en floke av kropper, mot et felt av rosa.',
    },
    'precautions': {
      description:
        'En illustrasjon som får deg til å stille spørsmål ved både marsvinets uskyld og forholdsreglene som tas rundt det. Et lite marsvin sitter inni et piggbesatt halsbånd, tegnet i fin blå skravur på hvitt.',
    },
    'pressure': {
      description:
        'En illustrasjon av en person med en veldig stor klesklype på hodet, eller en visuell fremstilling av en psykologisk opplevelse. Tegnet med ren svart strek på hvitt.',
    },
    'good-conversation': {
      description:
        'Et blikk på hvordan ukonstruktiv kommunikasjon føles. To anstrengte ansikter, hver av dem løpende inni sitt eget hjul, er stablet til et åttetall mot en klar gul bakgrunn.',
    },
    eltsjoen: {
      description:
        'Eltsjoen av Ingunn Dybendal gjenskaper et nordisk innsjølandskap som tett fargeblyantmønster: rosa himmel, mørkt fjell, mønstret skog, blått vann. Hvert bånd i motivet blir ornament, med skyer strukket ut til bånd, trær forvandlet til folkemotiver og vannet som samler seg i bleke ringer rundt en bro. Det er det mest detaljerte trykket i galleriet, tegnet strøk for strøk, og det belønner det hundrede blikket like godt som det første.',
      buyerDescription:
        'Et nordisk innsjølandskap tegnet om til tett fargeblyantmønster, strøk for strøk. Kjøp Eltsjoen innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    'eye-nose-eye': {
      description:
        'Eye Nose Eye av Simen Wahlqvist gjør et ansikt om til et venndiagram: to overlappende sirkler merket eye og eye, og der de møtes, nose. Et skallet, kremhvitt hode mot nesten svart bakgrunn bærer diagrammet som briller, med gule og røde sirkler som møtes i blått. Wahlqvist jobber med så få linjer som mulig og regner en tegning som ferdig når den får ham til å le; denne kvalifiserte tydeligvis. Tørt, ryddig og stillferdig latterlig.',
    },
    'half-man': {
      description:
        'Half Man av Simen Wahlqvist deler en rosa figur rent i to mot en klar grønn bakgrunn, med overkroppen som buer bakover mens beina står støtt. Hodet svever i gapet mellom halvdelene, med et uttrykk et sted mellom anstrengelse og mild klage. Den er tegnet med Wahlqvists vanlige økonomi, en håndfull linjer og to farger som gjør hele jobben, og den blir et absurd, tørrvittig ankerpunkt for en gang eller veggen over skrivebordet.',
    },
    'hummer-og-vin': {
      description:
        'Hummer og Vin av Sia Siamos ser rett ned på et sommerbord: en hel hummer på et blått fat, sitroner, kvisttomater og glass med rødvin. Hender strekker seg inn fra kantene, stearinlys heller i vennlige vinkler, og druer og gulrøtter trenger seg sammen på den grønne duken, alt malt løst nok til at scenen føles midt i en samtale. Trykket holder nøyaktig det tittelen lover: en lang, raus kveld, fanget midt i skålen.',
      buyerDescription:
        'Hummer, sitroner og rødvin på et fullt sommerbord, malt midt i samtalen. Kjøp Hummer og Vin innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    hyttefrokost: {
      description:
        'Hyttefrokost av Sia Siamos stabler modne tomater, druer og en vannkaraffel mot grønne kjøkkenfliser, tegnet i djerve, glade farger. Tegningen har nøyaktig den ferieroen tittelen lover: store tomater i haug på et stripet brett, cherrytomater strødd utover et lilla bord, en gulrutet duk kastet ned heller enn lagt. Hver kontur er rask og selvsikker, nærmere en side i en skissebok enn et formelt stilleben.',
    },
    'mean-snothing': {
      description:
        'Mean Snothing av Simen Wahlqvist gir en oransje mann en Newtons vugge til øyne, med én kule fanget midt i svingen, mot en flat grønn bakgrunn. Ansiktet under holder seg helt uttrykksløst, og det er hele poenget: fysikk som utspiller seg på en panne uten at noen reagerer. Tegnet i Wahlqvists sparsomme, sikre strek er det den typen trykk som får et nytt blikk fra hver gjest, og det gjør seg bedre på et hjemmekontor enn noen motivasjonsplakat.',
    },
    morgenlevering: {
      description:
        'Morgenlevering av Sia Siamos maler et frokostbord i full gang: kaffe på presskanne, croissanter på en rutet duk, rosa nelliker i en rød vase. Morgenlyset faller inn gjennom vinduet på et varmt terrakottabord fullt av kopper, skåret brød og en vannkaraffel, alt vippet mot deg som om du nettopp har trukket fram en stol. Hele bordet føles nyankommet, akkurat som tittelen lover.',
    },
    morgenstrekk: {
      description:
        'Morgenstrekk av Simen Wahlqvist fanger dagens første ordentlige strekk, en figur som strekker seg etter en liten sol med en ladekabel viklet rundt seg. Kabelen løper ned til en stikkontakt ved gulvlisten, som om han nettopp har koblet seg fra natten og lader på morgenen i stedet. Oker på varm fersken, tegnet med Wahlqvists håndfull linjer, er det det mildeste og mest optimistiske av trykkene hans.',
      buyerDescription:
        'Dagens første ordentlige strekk, tegnet med en håndfull linjer. Kjøp Morgenstrekk innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    slingshot: {
      description:
        'Slingshot av Simen Wahlqvist strekker en strikk mellom to hevede fingre og laster en liten, fornøyd figur i håndflaten under, klar til å fly. Et fredstegn gjort om til sprettert, tegnet i hvitt mot en klar tomatrød bakgrunn med de færreste linjene vitsen tillater. Figuren ser helt avslappet ut med tanke på hva som venter, og det er på et vis det morsomste av alt. Et kvadratisk trykk med ordentlig glimt i øyet.',
    },
    trysilkaffe: {
      description:
        'Trysilkaffe av Ingunn Dybendal proppfyller et grønt krus med en umulig bukett, folkeblomster i rødt, lilla og blågrønt over en rutet duk. Hver blomst er en ny oppfinnelse, med prestekrager, rosetter og frøhoder tegnet kronblad for kronblad i fargeblyant, og selv kruset bærer sitt eget tulipanmotiv. Det er mønster på mønster på mønster, muntert altfor mye i den beste nordiske folketradisjonen, og det vekker opp hvilken som helst vegg det henger på.',
    },
    vinkveld: {
      description:
        'Vinkveld av Sia Siamos maler en vinkveld i tykke, blanke strøk: et glass rødvin, grønne oliven, mørke druer og kvisttomater mot rutede fliser. En flaske står i forgrunnen med korken allerede på avveie, og det sier deg hvor kvelden er på vei. Penselarbeidet er enig med tittelen, tykkere og mer stemningsfullt enn de andre bordscenene til Siamos, med de rutede flisene som løser seg opp i løse strøk bak. Ett for en kjøkken- eller spisestuevegg.',
    },
    'sunday-brunch': {
      description:
        'Sunday Brunch av Hedvig Wallin dekker et frokostbord i pastell: yoghurt med bær, croissanter, agurksmørbrød og en kopp kaffe på en blå duk. Sett ovenfra buer bordet seg mot grønne kjøkkenfliser og en rosa vegg, med et syltetøyglass, en delt grapefrukt og en bukett snittblomster som trenger seg på i kantene. Tegnet i tusj og akvarell med et bevisst skjevt perspektiv har det den løse, håndlagde varmen fra en morgen ingen har det travelt, og jo lenger du ser, jo mer dukker opp på bordet.',
      buyerDescription:
        'Et frokostbord i pastell sett ovenfra, med croissanter, bær og kaffe. Kjøp Sunday Brunch innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    'rosa-blomster': {
      description:
        'Rosa Blomster av Hedvig Wallin fyller en glassvase med en bukett i rosa og rødt, satt mot en vegg av myke rosa fliser. Tittelen er svensk for rosa blomster, og det er hele ideen: georginer, knopper og stripete blader tegnet i tusj over akvarell, hvert kronblad sin egen omhyggelige form, med stilkene synlige gjennom vannet. Det er en enkel måte å få ordentlig farge inn i et rom, og bildet trives like godt på et soverom som på et kjøkken.',
      buyerDescription:
        'En bukett i rosa og rødt i en glassvase, mot myke rosa fliser. Kjøp Rosa Blomster innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    'massa-applen': {
      description:
        'Massa Äpplen av Hedvig Wallin stiller opp rekke på rekke med små akvarellepler i rødt, grønt og alt imellom, hvert av dem avsluttet med et tusjstrøk. Tittelen er svensk for masse epler, og gleden ligger i gjentakelsen: ikke to har samme form eller farge, så et rutenett som leses som mønster fra den andre siden av rommet, blir hundre små portretter på nært hold. Laget for en kjøkken- eller spisestuevegg, der det henger som en velfylt fruktskål.',
      buyerDescription:
        'Rekke på rekke med små akvarellepler, ikke to like. Kjøp Massa Äpplen innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    'small-house-big-ocean': {
      description:
        'Small House Big Ocean av Hedvig Wallin setter et lite hus på en klippe midt i et hav av rullende bølger, tegnet utelukkende i svart tusjstrek. Hver bølge er bygget av tålmodige parallelle streker, så et stormfullt motiv ender opp underlig rolig, og blikket vender stadig tilbake til den ene døren og den håndfullen vinduer. Det er en strektegning som passer like godt på et barnerom som i en stue, og som henger fint ved siden av alt som har farge i seg.',
      buyerDescription:
        'Et lite hus på en klippe i et hav av tusjtegnede bølger. Kjøp Small House Big Ocean innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    cruise: {
      description:
        'Cruise av Mikko Saarainen seiler et skip gjennom grønne bølger, med saluterende kaptein, en jente med flagrende fletter og en fisk som hopper. Oransje fugler sirkler rundt skorsteinen, en gutt med lue sikter et gult kamera mot vannet, og hver eneste passasjer har fått øye på noe forskjellig. Tegnet med kraftig strek og flate, litt kornete farger i turkis, oransje og gult har det den muntre overfloden fra et feriebilde der ingen ser i kameraet.',
      buyerDescription:
        'Et tegneserieskip i grønne bølger, med kaptein, fugler og en fisk som hopper. Kjøp Cruise innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    'family-trip': {
      description:
        'Family Trip av Mikko Saarainen laster en oransje bil langt over taket: kofferter, piknikkurv, en sammenrullet matte og en mus på takgrinden. Inni flirer en gul hund ut av det ene vinduet og en grønn katt henger ut av det andre, med fire barn og en sjåfør med briller klemt inn imellom, en fugl på antennen og eksos som pøser bak. Tegnet med kraftig svart strek over flate farger er det hele det kaotiske ved å dra på ferie, samlet i ett kvadrat.',
      buyerDescription:
        'En oransje bil lastet over taket, full av barn, hund og katt. Kjøp Family Trip innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    journey: {
      description:
        'Journey av Mikko Saarainen tar en rød bil over en steinbro under snødekte fjell, gjennom høsttrær i oransje og gult. Det er det stilleste av trykkene hans og det mest grafiske: store, rullende skyer, blomstrende busker som trenger seg på i forgrunnen, to fugler oppe i furuene, og brobuen gjentatt i sitt eget speilbilde. Den dempede paletten og de flate formene skylder de gamle jernbaneplakatene noe, og bildet er rolig nok til å bære en vegg alene.',
      buyerDescription:
        'En rød bil over en steinbro, under fjell og høsttrær. Kjøp Journey innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    urf: {
      description:
        'URF! av Mikko Saarainen er en hel tegneserieside i ett trykk: en ridder i blå rustning som taper en diskusjon mot en grønn drage, i tre ruter. Han blir blåst av en mur i den første, svinger sverdet mot dragehalen i den andre, og er nede på brannslukningsapparat i den tredje, mens en annen ridder sniker seg gjennom en ruin mot en rød dør. Høsttrær og grå borgstein fyller hver eneste luke, og det ligger en spøk i nesten alle sammen.',
      buyerDescription:
        'En tegneserieside i ett trykk: ridder mot grønn drage, i tre ruter. Kjøp URF! innrammet i tre, svart eller hvit, eller uten ramme.',
    },
    'stockholm': {
      description:
        "Stockholms tak, tårn og bygninger langs vannet samles i en fargerik illustrasjon av Ishtar Bäcklund Dakhil. Oransje murstein, gule fasader og grønne spir reiser seg over to båter, mens den lyseblå himmelen gir luft til det detaljerte motivet. Se nærmere etter vindusrekker, blomstrende trær og de små detaljene som gir byen liv. Et trykk av Ishtars håndmalte original.",
    },
    'frukt-och-gront': {
      description:
        "Frukt, grønnsaker og håndskrevne svenske navn fyller Frukt & Grönt av Ishtar Bäcklund Dakhil. En dyp lilla aubergine ligger over ananas, mais, grønne blader og røde tomater, mens røtter og stilker slynger seg mellom motivene. Det er en rik samling av hverdagslige råvarer, med nye detaljer å oppdage hver gang du går forbi. Et trykk av Ishtars håndmalte original.",
    },
    'desert-circles': {
      description:
        "Overlappende hvite sirkler deler et ørkenlandskap i buede fragmenter i dette verket av Ishtar Bäcklund Dakhil. Rustrøde klipper, kaktuser og støvrosa åser gjentas i mønsteret, avbrutt av klare turkise felt. Formene trekker blikket mot midten, mens spredte merker og ujevne fargetoner gjør hver del forskjellig. Et trykk av Ishtars håndmalte original.",
    },
    'month-of-may': {
      description:
        "Syrinblomster, bier og lyse sirkler omgir en fin geometrisk stjerne i Month of May, et verk av Ishtar Bäcklund Dakhil. Lilla blomsterklaser brer seg langs kantene, med grønne blader, gule blomster og mindre planter nederst. Gjentatte buer samler hagedetaljene i et mønster i midten, mot en myk rosa himmel og en dempet blå bakgrunn. Et trykk av Ishtars håndmalte original.",
    },
    'flight-over-the-valley': {
      description:
        "Et lyst fly med en rekke vinduer glir over en grønn dal i denne illustrasjonen av Ishtar Bäcklund Dakhil, et oppslag fra barneboken hennes. Vingene strekker seg over buktende blå elver, rosa klippevegger og tett vegetasjon. Den hvite formen skiller seg ut mot det detaljerte landskapet under, og kan også leses som en fugl på vingene. Et trykk av Ishtars håndmalte original.",
    },
    'creature-among-blue-leaves': {
      description:
        "En lys, hornet skapning titter frem gjennom lag av blå blader i denne illustrasjonen av Ishtar Bäcklund Dakhil. Brede vifter og spisse blader fyller den mørke bakgrunnen og skjuler deler av det flekkete ansiktet og de buede hornene. Små innslag av oker bryter den kjølige paletten, mens plantene lukker seg rundt skapningen. Et trykk av Ishtars håndmalte original.",
    },
    'surfer-with-orange-sun': {
      description:
        "En surfer balanserer over en turkis bølge med en klar oransje sol bak seg i denne illustrasjonen av Ishtar Bäcklund Dakhil. Utstrakte armer og et bøyd kne gir figuren en lett, balansert bevegelse. Mørke klær danner en tydelig form mot solen, mens hvitt skum bryter over den nedre delen av bildet. Et trykk av Ishtars håndmalte original.",
    },
    'bridges': {
      description: "En gangbro krysser en steinete bekk nedenfor barskogen. Det hvite vannet tegner en vei mellom de mørke steinene i forgrunnen. Bak trærne stiger et lyst fjell. Corey Hart tok bildet i Balestrand i 2019 med et Intrepid 4x5 og Ilford FP4+ 125-film. Han fremkalte og skannet negativet selv.",
    },
    'sheep-stare': {
      description: "Én sau ser mot kameraet mens de andre beiter. De lyse ryggene skiller seg ut mot det mørke gresset, og et smalt vannløp fører blikket innover mellom trærne. Corey Hart tok bildet i Balestrand i 2022 med et Mamiya C220 og Ilford FP4+ 125-film. Han fremkalte og skannet negativet selv.",
    },
    'spring-rush-ii': {
      description: "Vannet deler seg rundt mørke steiner og faller ned gjennom et bratt gjel. Det myke, hvite vannet møter den ru steinen, og tåken skjuler den øverste delen av fossen. Corey Hart tok bildet i Balestrand i 2022 med et Mamiya C220 og Ilford FP4+ 125-film. Han fremkalte og skannet negativet selv.",
    },
    'harvest': {
      description: "En høy furu står tydelig mot snøen. Lenger bak forsvinner mindre trær gradvis inn i vinterdisen, til himmelen og bakken nesten har samme hvitfarge. Corey Hart tok bildet på Norefjell i 2024 med et Mamiya C220 og Ilford HP5+ 400-film. Han fremkalte og skannet negativet selv.",
    },
    'through-the-willows': {
      description:
        'Through the Willows av Markus Naarttijärvi er et fotografi av en elv som gløder gyllen under et slør av pile- og eikeløv. En enkelt fugl krysser disen over vannet, og mørke greiner rammer inn lyset på begge sider. Nesten hele bildet står i varme gulltoner, så bladene står som mørk blonde mot gløden, og stillheten er myk og ventende. Et trykk i stående format.',
    },
    'pines-under-starlight': {
      description:
        'Pines Under Starlight av Markus Naarttijärvi er et nattfotografi av snølastede furutrær under en klar himmel full av stjerner. Hele bildet ligger i dypt blått, med lys snø i forgrunnen og trærne mørke mot himmelen. Stjernene er svake og spredt over hele himmelen, ikke samlet ett sted. Ingenting beveger seg: en dempet, kald og klar vinternatt, holdt helt stille. Et trykk i stående format.',
    },
    'boathouses-in-winter': {
      description:
        'Boathouses in winter av Markus Naarttijärvi fanger et opplyst vindu og en ensom gatelykt i en mørk, snøtung natt ved naustene. Fallende snø lyser opp der lyset treffer den, og svake spor krysser snøen foran byggene. Alt utenfor lyset blir liggende i skygge, så de få varme punktene gjør hele jobben. Et trykk i stående format.',
    },
    'frozen-currents': {
      description:
        'Frozen currents av Markus Naarttijärvi er et nærbilde av bleke isrygger som virvler over mørkt vann, dekket av et tynt lag nysnø. Det finnes ingen horisont og ingenting som viser størrelsen, så bildet ligner mer på et abstrakt maleri enn et landskap. Blågrått og hvitt mot nesten svart, en studie i bevegelse og kulde. Et trykk i stående format.',
    },
    'the-road-at-sunset': {
      description:
        'The Road at Sunset av Markus Naarttijärvi følger en liten gruppe syklister rundt en svingete vei mot lav kveldssol. Skog og åser fortoner seg i disen bakenfor, og veimerkingene leder blikket rundt svingen. Sett ovenfra er syklistene små mot den brede veien: en varm, stille avslutning på dagen, fanget midt på reisen. Et trykk i stående format.',
    },
    'sun-over-the-forest': {
      description:
        'Sun Over the Forest av Markus Naarttijärvi viser en enorm, disig sol som henger lavt over en mørk rekke med trær. Himmelen brenner oransje rundt den, med tynne skybånd som krysser skiven. Trelinjen er en flat silhuett, så bildet består av ingenting annet enn sol, himmel og skog, uten bakke i bildet, bare det mørke trebåndet og gløden over. Et trykk i liggende format, enkelt og elementært.',
    },
    'swan-on-still-water': {
      description:
        'Swan on Still Water av Markus Naarttijärvi viser en ensom svane som glir over en disig innsjø ved første lys. Mørkt siv står i forgrunnen, og skog hever seg i myk dis bak. Dis ligger lavt over vannet og myker linjen mellom innsjøen og trærne. Vannet ligger nesten speilblankt, og den lille hvite fuglen er det eneste lyse punktet i bildet. Et trykk i liggende format, rolig og dempet.',
    },
    'morning-cabin-room': {
      description:
        'Morning, Cabin Room av Markus Naarttijärvi viser mykt lys som faller gjennom blondegardiner over en enkel seng i en trehytte. Et høyt vindu åpner mot grønt løv, sengen har et mørkeblått sengeteppe og stripete puter, og det grønne presser seg tett inn mot rommet. Det er et uoppredd, helt vanlig hjørne, fanget i stillheten tidlig om morgenen. Et trykk i liggende format.',
    },
    'path-through-the-trees': {
      description:
        'Path Through the Trees av Markus Naarttijärvi følger en gangbro av planker som slynger seg gjennom tett, mørk skog mot en lys glenne. Slanke stammer presser seg inn fra begge sider, og plankene fanger litt blekt lys der de svinger bort. Lyset i enden drar blikket med seg: den typen sti som får deg til å lure på hva som kommer etterpå. Et trykk i liggende format.',
    },
    'sheep-on-the-track': {
      description:
        'Sheep on the Track av Markus Naarttijärvi viser en liten flokk mørke sauer på en gjørmete kjerrevei mellom hekker, med blikket rett mot kameraet. Det står vann i hjulsporene, trær buer seg over, og en grønn beitemark åpner seg bak dem. Lyset er fuktig og overskyet, og hele scenen er gjennomført landlig. Et trykk i stående format, med et lite glimt i øyet.',
    },
    'in-to-the-woods-ii': {
      description:
        "Bare en kort spasertur fra der jeg bor ligger det en liten innsjø. Når tåke og litt snø kommer om vinteren, trer de mørke furuene tydelig frem og tar imot deg inn i skogen.",
    },
    'storm': {
      description:
        "En virkelig fin, stormfull dag på Sveriges vestkyst. Jeg ble gjennomvåt, men svært fornøyd med alle bildene.",
    },
    'tjurpannan-bathus': {
      description:
        "Sveriges vestkyst har mange verneområder. Dette heter Tjurpannan og har noen små, gamle båthus.",
    },
    'wake-up': {
      description:
        "Tatt tidlig en vårmorgen mens vi gikk tur med hundene, omtrent 20 minutters gange fra der jeg bor.",
    },
    'moody-19-the-crow': {
      description:
        "En del av en serie jeg tok i desember for et par år siden, på en av de sjeldne, fantastiske dagene med ekstremt tett tåke. Solen prøvde å bryte gjennom, men lyktes ikke. Jeg løp rundt på landsbygda og tok masse bilder. Tåken varte i omtrent 45 minutter, og jeg har ikke opplevd noe lignende siden.",
    },
    // Christina Hägerfors: Norwegian by Peggy from the English descriptions built on her own lines (30 Sep 2026).
    'big-whale': {
      description:
        'Big Whale av Christina Hägerfors deler havet i to: et lite dampskip og måkene øverst, og under det lyse hodet til en hval som stiger opp fra dypet. Halen til en annen skimtes i mørket. «Jeg har alltid vært redd for store ting i vannet», sier Christina, «og jeg ble tiltrukket av tanken på å forestille meg hva som kan skjule seg under overflaten.» Hun likte også komposisjonen med den store hvalen og den lille båten.',
    },
    'funny-mermaid': {
      description:
        'Funny Mermaid av Christina Hägerfors plasserer en havfrue rett under vannflaten, der hun strekker seg opp mot duppen til en fisker på en brygge. Bak bryggen står et rødt naust. Over vannet er det en ferje, måker og en stor gul sol, under vannet fisk og rastermønster, i en palett holdt til blågrønt, gult, oransje og krem. «Jeg har hatt sans for havfruer og maritime motiver så lenge jeg kan huske», sier Christina. Her ville hun ha et retropreg og enkle farger.',
    },
    'mushroom-picking': {
      description:
        'Mushroom Picking av Christina Hägerfors sender en soppsanker i rød jakke løpende gjennom en høstskog, med kurv i hånden og en liten grå hund ved siden av. Rundt omkring er den mørke skogbunnen full av fluesopp, kantareller, bær, en hare, en rødstrupe på en stubbe, en meitemark og en maur. «Jeg ville lage en skog full av detaljer og moro, og for meg er en høstskog det beste», sier Christina. «Jeg elsker å plukke sopp, og jeg gjør det ikke ofte nok.»',
    },
    'polar-bear-castle': {
      description:
        'Polar Bear Castle av Christina Hägerfors bygger et slott av is under en stjerneklar vinterhimmel, med tre isbjørner foran, to av dem med krone. Pingviner står på avsatsene. «Jeg liker virkelig å lage vinterillustrasjoner», sier Christina, «og jeg liker å tegne bjørner. De har en stor, slapp kropp som er veldig fin å tegne.» Hun ville lage en julescene som føltes litt annerledes.',
    },
    // Seagull on Bin: from Christina's own words (email of 24 Oct 2026).
    'seagull-on-bin': {
      description:
        'Seagull on Bin av Christina Hägerfors setter en måke på toppen av en grønn søppelkasse, med en rød smule i nebbet og flere strødd på bakken under. Hun kaller det en detalj fra livet i en by ved vannet. «Jeg liker måker ganske godt, og synes de er morsomme og griseete», sier Christina. Måker dukker også opp i Big Whale og Funny Mermaid, men her har én av dem bildet for seg selv.',
    },
  } as Record<string, { description: string; buyerDescription?: string }>,

  productPage: {
    actions: {
      size: 'Størrelse',
      frame: 'Ramme',
      decreaseQuantity: 'Færre',
      increaseQuantity: 'Flere',
      soldOut: 'Utsolgt',
      selectSize: 'Velg størrelse',
      addToCart: 'Legg i kurven',
      frameLabels: {
        'no-frame': 'Uten ramme',
        wood: 'Tre',
        black: 'Svart',
        white: 'Hvit',
      },
      // V2 assurance lines under Add to basket. {price} is the store's
      // cheapest delivery for an unframed print outside the UK, in the
      // buyer's currency (lib/server/delivery-guide.ts).
      assurance: {
        free: 'Fri frakt på bestillinger fra {amount} uten innrammede trykk, til Norge, EU, Storbritannia og USA',
        printed: 'Trykkes på bestilling på 200 g ubestrøket papir, ferdig på 1–4 virkedager',
        delivery: 'Levering i Storbritannia på 2–3 virkedager, resten av verden fra {price} uten ramme',
        returns: '14 dagers angrerett',
      },
    },
    /** The V2 page body (lib/product-page-copy.ts has the English). */
    page: {
      breadcrumbHome: 'Hjem',
      breadcrumbPrints: 'Kunsttrykk',
      readMore: 'Les mer',
      readLess: 'Les mindre',
      questions: {
        details: 'Detaljer',
        delivery: 'Levering og retur',
        about: 'Om {name}',
      },
      detailsBody: '{sizes}, trykket på bestilling på 200 g ubestrøket papir.',
      detailsFrames:
        'Velg det uten ramme, eller med ramme i tre, sort eller hvitt. Prisen på rammen avhenger av størrelsen og legges til prisen over.',
      deliveryBody:
        'Hvert trykk lages på bestilling, så beregn 1 til 4 virkedager til produksjon, pluss levering for din region: Storbritannia 2-3 virkedager; Norge, Danmark og Sverige 3-5; USA 5-7; resten av verden 7-14. Frakten beregnes i kassen.',
      returnsBody:
        'Du har 14 dager fra du mottar bestillingen til å ombestemme deg. Fordi trykkene lages på bestilling, trenger du ikke sende noe tilbake: send oss en e-post, så refunderer vi deg.',
      deliveryLink: 'Alt om levering og retur',
      aboutLink: 'Alle trykk av {name}',
      facts: {
        basedIn: 'Bor i',
        from: 'Fra',
        sizes: 'Størrelser',
        inTheShop: 'I butikken',
        printsFromOne: '{count} trykk, fra',
        printsFromOther: '{count} trykk, fra',
      },
      allPrintsOne: 'Trykket',
      allPrintsOther: 'Alle {count} trykkene',
      moreLikeThis: 'Flere trykk som dette',
      moreByArtist: 'Mer av {name}',
      moreByArtistAndSimilar: 'Mer av {name} og lignende trykk',
      youMayAlsoLike: 'Kanskje du også liker',
      allInCategory: 'Alle {label}',
    } satisfies ProductPageStrings,
    gallery: {
      allImages: 'Alle {count} bildene',
      imageCount: '{count} bilder',
      close: 'Lukk',
      previous: 'Forrige',
      next: 'Neste',
      captions: {
        print: 'Trykket',
        scene: 'Innrammet i et nordisk interiør',
        video: 'Innrammet, mens lyset beveger seg',
      },
    } satisfies GalleryStrings,
    breadcrumbPrints: 'Kunsttrykk',
    youMayAlsoLike: 'Du vil kanskje også like',
    /** Meta title pattern: "<navn> av <kunstner> | Innrammet nordisk kunsttrykk" */
    titleSuffix: 'Innrammet nordisk kunsttrykk',
    by: 'av',
  },

  checkout: {
    page: {
      heading: 'Kasse',
      subheading: 'Fullfør kjøpet ditt nedenfor',
      cartEmpty: 'Kurven din er tom',
      continueShopping: 'Fortsett å handle',
      email: 'E-post',
      firstName: 'Fornavn',
      lastName: 'Etternavn',
      address: 'Adresse',
      country: 'Land',
      city: 'Sted',
      searchCountry: 'Søk etter landet ditt',
      noCountry: 'Ingen land med det navnet.',
      cardDetails: 'Kortopplysninger',
      processing: 'Behandler...',
      /** Reads as "Betal NOK 1234,00". */
      payPrefix: 'Betal',
      orderSummary: 'Ordresammendrag',
      discountPlaceholder: 'Rabattkode',
      apply: 'Bruk',
      percentOff: 'rabatt lagt til',
      unframedOnly: 'Gjelder trykk uten ramme. Rammer og innrammede trykk har full pris.',
      subtotal: 'Delsum',
      shipping: 'Levering',
      free: 'Gratis',
      freeAway: 'Du er {amount} unna fri frakt, regnet etter eventuell rabatt.',
      freeFramed: 'Fri frakt gjelder ikke bestillinger med innrammet trykk.',
      freeDestination: 'Fri frakt gjelder bare Norge, EU, Storbritannia og USA.',
      discount: 'Rabatt',
      total: 'Totalt',
      secureHeading: 'Trygg betaling',
      secureBody:
        'Betalingsopplysningene dine er kryptert og trygge. Vi lagrer aldri kortopplysningene dine.',
      shipsMostHeading: 'Dit vi sender mest',
      elsewhereHeading: 'Alle andre steder',
      payNotice: 'Det kan ta opptil et minutt. La siden være åpen.',
      invalidCode: 'Ugyldig rabattkode',
      couldNotCheckCode: 'Fikk ikke sjekket koden, prøv igjen',
      orderTotalChanged: 'Ordresummen er endret, oppdater siden og prøv igjen',
      paymentFailed: 'Betalingen gikk ikke gjennom',
      // V2 checkout and order confirmation. Delivery facts match
      // app/(no)/no/delivery and config/shipping.ts.
      v2: {
        contactTitle: 'Kontakt',
        contactNote: 'Stripe sender kvitteringen til denne adressen.',
        deliveryTitle: 'Leveringsadresse',
        paymentTitle: 'Betaling',
        cardNote: 'Kortopplysningene går rett til Stripe. Vi ser dem aldri og lagrer dem aldri.',
        loadingCard: 'Laster inn betalingsskjemaet …',
        codePlaceholder: 'Kode',
        remove: 'Fjern',
        yourOrder: 'Bestillingen din',
        showOrder: 'Vis bestillingen ({count})',
        hideOrder: 'Skjul bestillingen',
        printCount: '{n} trykk',
        printCountOne: '1 trykk',
        quantity: 'Antall {n}',
        deliveryNote: 'Levert {from} til {to} virkedager etter at det er laget',
        assuranceMade: 'Trykket på bestilling på 200 g ubestrøket papir, laget på 1 til 4 virkedager',
        assuranceReturns: '14 dager til å ombestemme deg',
        assuranceStripe: 'Trygg betaling med Stripe',
        paymentFailedTitle: 'Betalingen gikk ikke gjennom',
        paymentFailedHint: 'Ingenting er trukket. Sjekk kortopplysningene eller prøv et annet kort.',
        paymentPending: 'Betalingen behandles fortsatt. Ikke betal på nytt. Stripe sender kvitteringen din på e-post når betalingen er fullført.',
        contactHelp: 'Står du fast? Send en e-post til {email}, så hjelper vi deg.',
        unavailableTitle: 'Betalingen er ikke tilgjengelig akkurat nå',
        unavailableBody: 'Betalingsskjemaet fra Stripe ble ikke lastet inn. Prøv igjen om litt.',
        testMode: 'Testmodus: hopp over betalingen',
        frameLabels: {
          'no-frame': 'uten ramme',
          wood: 'treramme',
          black: 'svart ramme',
          white: 'hvit ramme',
        },
        thanks: 'Takk, {name}.',
        thanksNoName: 'Takk.',
        placed: 'Bestillingen er lagt inn. Stripe har sendt kvitteringen til {email}.',
        nextHeading: 'Dette skjer nå',
        steps: {
          made: { title: 'Laget på bestilling', body: 'Trykkene lages på 200 g ubestrøket papir, og rammes inn hvis du valgte ramme, på 1 til 4 virkedager.' },
          sent: { title: 'Sendt til deg', body: 'Leveringen tar {from} til {to} virkedager etter at det er laget.' },
          sentNoEstimate: 'Leveringstiden begynner når bestillingen er sendt, og varierer med hvor den skal.',
          decide: { title: 'Fjorten dager til å bestemme deg', body: 'Hvis det ikke passer på veggen, har du 14 dager til å ombestemme deg.' },
        },
        keepBrowsing: 'Se flere trykk',
        deliveringTo: 'Leveres til',
      },
    },
    meta: {
      title: 'Kasse',
      description: 'Fullfør kjøpet ditt - Scandinavian Art Gallery',
    },
  },

  feedback: {
    meta: {
      title: 'Si hva du mener',
      description:
        'Tre raske spørsmål om besøket ditt. Det hjelper oss å finne ut hva vi bør rette neste gang, og et menneske leser hvert svar.',
      socialDescription: 'Tre raske spørsmål om besøket ditt.',
    },
    heading: 'Si hva du mener',
    intro:
      'Tre spørsmål, ingen av dem obligatoriske. Vi er et lite galleri og vi leser hvert svar, så hvis noe gjorde at du ikke kjøpte, vil vi mye heller vite det enn å gjette.',
  },

  /** /no/credits: Norwegian copy for lib/credits.ts (titles, authors and
   *  licence names stay as the sources give them). */
  credits: {
    meta: {
      title: 'Kreditering',
      description: 'Kreditering for filmklippene og fotografiene på Scandinavian Art som kommer fra Wikimedia Commons.',
    },
    intro:
      'Filmen i ordmerket nederst på siden og noen av fotografiene på Om oss-siden kommer fra Wikimedia Commons, delt av dem som laget dem under Creative Commons-lisenser. Vi har bearbeidet hver av dem som angitt. Der lisensen er Del på samme vilkår, deler vi vår bearbeidede versjon under den samme lisensen.',
    groups: { footer: 'Film i bunnteksten', photos: 'Fotografier på Om oss' },
    notes: {
      croppedLoopedToned: 'Beskåret, satt i sløyfe og fargetonet',
      croppedToned: 'Beskåret og fargetonet',
      croppedBlurredToned: 'Beskåret, gjort uskarp og fargetonet',
    },
    where: {
      winter: 'Vinter, i ordmerket i bunnteksten',
      spring: 'Vår, i ordmerket i bunnteksten',
      summer: 'Sommer, i ordmerket i bunnteksten',
      autumn: 'Høst, i ordmerket i bunnteksten',
      moss: 'Mosen bak kundesitatet på Om oss og forsiden, og i overskriften på Om oss',
      'forest-floor': 'Skogbunn, i overskriften på Om oss',
      'sea-ripples': 'Krusninger i sjøen, i overskriften på Om oss',
      lupins: 'Lupiner, i overskriften på Om oss',
      spruce: 'Granskog, i overskriften på Om oss',
    } as Record<string, string>,
    by: 'av',
    basedOn: 'bakgrunnsbilde av',
    lastUpdated: '26. september 2026',
    lastUpdatedLabel: 'Sist oppdatert:',
  },

};

export type NoDictionary = typeof no;
