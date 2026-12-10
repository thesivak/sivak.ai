import {
  CASE,
  CONTROL,
  CTA_ENQUIRY,
  CTA_ESTIMATE,
  CTA_SECURITY,
  CTA_SOFTWARE,
  DEPLOYMENT,
  HOME_STARTERS,
  INDUSTRIES,
  LADDER,
  PROCESS,
  Q,
} from "./cs-offer";
import type { Section, Site } from "./types";

// České texty webu. Od prosince 2026 stojí web na třech rovnocenných pilířích (services): AI řešení, vývoj
// softwaru na míru a kyberbezpečnost. Úvodní stránka je rozcestník podle problému zákazníka, každá stránka
// služby obstojí sama (obchodník posílá rovnou její odkaz). Velikost firem, pro které pracujeme, web
// nezmiňuje (Mirkovo rozhodnutí, 2. 12. 2026); není jen pro výrobu a ne jen pro Česko.
// Pravidla obsahu (tests/site.test.mjs): mluvíme jako firma („my“), ale nic, co nejde doložit: žádná jména
// mimo kontaktní karty a sekci zakladatele na /o-nas, žádné počty lidí, klientů ani projektů, žádné certifikace, ceny, garantované
// reakční doby ani SLA, žádná jména klientů. Ukázky výstupů nevydáváme za výstupy z konkrétních
// zakázek; slovo „ilustrační“ na webu nepoužíváme (Mirkovo rozhodnutí, prosinec 2026: každý to pozná sám).
// Oborové stránky (výroba, softwarové firmy, obchod), jak pracujeme, výsledky, o nás a důvěra jsou v pages.ts.
// Pevné mezery za jednopísmennými předložkami doplní web sám (src/lib/czech.ts).

const HOW_WE_WORK = { href: "/jak-pracujeme", label: "Jak pracujeme: od odhadu po provoz" };

/** Co agent udělá místo vašich lidí: jedna běžná rutina krok po kroku (AgentGain.astro). Příklad bez čísel:
    jen kdo dělá který krok; skutečné časy spočítáme z objemů klienta. */
const GAIN: Section = {
  kind: "gain",
  id: "co-agent-udela",
  title: "Co agent udělá místo vašich lidí",
  lead: "Ukázka na jedné běžné rutině: objednávka přijde e-mailem v PDF a má skončit v ERP. Přepisování a dohledávání převezme agent. Vašemu člověku zůstane kontrola a potvrzení.",
  routine: "Objednávka z e-mailu do ERP: kdo dělá který krok",
  tag: "Jedna objednávka z e-mailu",
  columns: ["Krok", "Dnes", "S agentem"],
  person: "Člověk",
  agent: "Agent",
  steps: [
    { task: "Přečíst e-mail a otevřít PDF s objednávkou", withAgent: "agent" },
    { task: "Dohledat zákazníka a jeho ceny", withAgent: "agent" },
    { task: "Přepsat položky do ERP", withAgent: "agent" },
    { task: "Ověřit sklad a termín dodání", withAgent: "agent" },
    { task: "Zkontrolovat a potvrdit objednávku", withAgent: "person" },
  ],
  scale: "Při větším počtu stejných objednávek denně jde o hodiny práce, které vaši lidé nemusí dělat ručně. Konkrétní čísla spočítáme z vašich objemů.",
  note: "Ukazuje, kdo dělá který krok, ne naměřené časy. Skutečné časy ve vaší firmě změříme v odhadu návratnosti.",
  more: {
    title: "Stejně to funguje i v jiné rutině",
    items: [
      { area: "Účtárna", input: "Faktura dodavatele v PDF", agent: "Spáruje ji s objednávkou a příjemkou v ERP a označí rozdíly.", person: "Schválí zaúčtování." },
      { area: "Zákaznická podpora", input: "Nový dotaz zákazníka", agent: "Přečte historii zákazníka, ověří data a připraví odpověď.", person: "Odpověď upraví a odešle." },
      { area: "Obchod", input: "Poptávka v e-mailu", agent: "Připraví nabídku podle ceníku a podobných zakázek.", person: "Nabídku zkontroluje a pošle." },
      { area: "E-shop", input: "Ceník od dodavatele", agent: "Doplní parametry a připraví produktové karty.", person: "Karty zveřejní." },
    ],
  },
};

/** Ukázka výstupu (stránka vývoje softwaru). Není to výstup z konkrétní zakázky. */
const SHEET_RELEASE = {
  caption: "Ukázka zprávy o vydání",
  title: "Verze 4.12",
  rows: [
    ["Zadání a změny v kódu", "Zkontrolována všechna kritéria"],
    ["Test ve skutečném prohlížeči", "Všechny scénáře prošly"],
    ["Doklady", "Video a snímky obrazovky uloženy"],
    ["Kontrola kódu", "Schváleno"],
    ["Bezpečnostní kontrola", "Žádný otevřený nález"],
    ["Nasazení", "Schválil člověk"],
  ] as [string, string][],
};

export const cs: Site = {
  skipLink: "Přeskočit na obsah",
  nav: {
    label: "Hlavní navigace",
    home: "sivak.ai – úvod",
    cta: CTA_ENQUIRY,
    open: "Otevřít menu",
    close: "Zavřít menu",
  },
  langSwitch: { label: "English", title: "Switch to English" },
  // Tři pilíře jako první tři položky. AI řešení je zvýrazněné i na oborových stránkách (covers), které
  // k AI patří a vedou na ně odkazy ze stránky /ai-reseni.
  menu: {
    main: [
      { href: "/ai-reseni", label: "AI řešení", covers: Object.values(INDUSTRIES).map((item) => item.href) },
      { href: "/vyvoj-softwaru", label: "Software na míru" },
      { href: "/bezpecnost", label: "Bezpečnost" },
      { href: "/jak-pracujeme", label: "Jak pracujeme" },
      { href: "/o-nas", label: "O nás" },
    ],
    footerServices: [
      { href: "/ai-reseni", label: "AI řešení" },
      ...Object.values(INDUSTRIES).map((item) => ({ href: item.href, label: item.title })),
      { href: "/vyvoj-softwaru", label: "Software na míru" },
      { href: "/bezpecnost", label: "Bezpečnost" },
    ],
    footerCompany: [
      { href: "/jak-pracujeme", label: "Jak pracujeme" },
      { href: "/vysledky", label: "Jak měříme výsledek" },
      { href: "/o-nas", label: "O nás" },
      { href: "/duvera", label: "Jak chráníme vaše data" },
    ],
  },
  home: {
    metadata: {
      title: "AI, software na míru a kyberbezpečnost | sivak.ai",
      description:
        "AI agenti, software na míru a kyberbezpečnost od jedné firmy. Začněte tím, co vaši firmu dnes nejvíc brzdí, další oblasti přidejte, až budou dávat smysl.",
    },
    hero: {
      title: ["AI, software a kyberbezpečnost.", "Pod jednou střechou."],
      lead: "Stavíme AI agenty pro opakující se práci a software podle toho, jak vaše firma skutečně funguje. Systémy i agenty prověřujeme dřív, než se dostanou k ostrým datům. Řekněte nám, co potřebujete, a navrhneme další krok.",
      cta: CTA_ENQUIRY,
      secondary: { href: "/jak-pracujeme", label: "Jak pracujeme" },
      diagram: { agent: "AI agenti", software: "Software na míru", security: "Kyberbezpečnost" },
    },
    paths: {
      id: "co-delame",
      title: "S čím přicházíte",
      lead: "Začněte tím, co vás tíží nejvíc: AI, softwarem, nebo bezpečností. Další oblast můžete přidat později.",
      items: {
        ai: {
          text: "Lidé přepisují objednávky, párují faktury nebo dohledávají podklady v několika systémech? Tu práci převezme AI agent nebo automatizace. Rozhoduje dál váš člověk.",
          points: ["AI agenti v týmu", "Automatizace mezi systémy", "AI nad firemními daty"],
        },
        software: {
          text: "Hotový systém vám nesedí a práce končí v tabulkách? Navrhneme a vyvineme CRM, interní systém, e-shop nebo portál podle toho, jak vaši lidé skutečně pracují.",
          points: ["CRM a interní systémy", "E-shopy a portály", "Napojení na ERP a převzetí softwaru"],
        },
        security: {
          text: "Nevíte, kam by se útočník dostal, nebo po vás banka či odběratel chce doložit zabezpečení? Prověříme aplikace, infrastrukturu i lidi a seřadíme opravy podle dopadu na provoz.",
          points: ["Bezpečnostní prověrka", "Penetrační testy", "Ochrana proti útokům s AI"],
        },
      },
    },
    // Schéma v hero: jeden požadavek projde třemi vrstvami, než se dotkne ostrých dat. Posouvání stránkou ho
    // provede vrstvami (src/components/site/home/home.ts), na mobilu je vidět celé najednou.
    console: {
      ariaLabel: "Schéma: jeden požadavek projde AI agenty, softwarem na míru a bezpečnostní kontrolou, než se dostane k ostrým datům a ke schválení člověkem",
      title: "Jeden požadavek, tři vrstvy",
      tabsLabel: "Přejít na vrstvu",
      hint: "Posouváním provedete požadavek všemi vrstvami",
      beats: ["Připraveno", "AI agenti připravují návrh", "Software ho napojí a otestuje", "Kyberbezpečnost ho prověří", "Člověk schvaluje zápis"],
      summary: "Jeden požadavek, tři vrstvy a na konci rozhodnutí člověka. Nic se nedotkne ostrých dat bez kontroly.",
      layers: {
        ai: {
          tab: "AI",
          tag: "Rutinní práce",
          nodes: ["E-mail PDF", "Extrakce a ceník", "Návrh do ERP"],
          summary: "AI agent přečte podklady, dohledá data a připraví návrh. Rozhodnutí zůstává člověku.",
        },
        software: {
          tab: "Software",
          tag: "Napojení na systémy",
          nodes: ["ERP a sklad", "Vlastní API", "Test v prohlížeči"],
          summary: "Software stavíme kolem vašich skutečných postupů a každou verzi ověříme v prohlížeči.",
        },
        security: {
          tab: "Bezpečnost",
          tag: "Před ostrými daty",
          checks: [
            ["Prompt injection", "Blokováno"],
            ["Rozsah oprávnění", "Omezeno"],
            ["Neznámý vstup", "Izolováno"],
          ],
          summary: "Agenty i aplikace zkusíme zneužít sami dřív, než dostanou přístup k ostrým firemním datům.",
        },
      },
      output: {
        target: "Ostrá data · ERP",
        status: "Prověřeno",
        gate: "Schváleno",
        summary: "Zápis do ERP je připravený a prověřený. Potvrdí ho váš člověk.",
      },
    },
    // Rutina ze stránky AI řešení (GAIN), na úvodní stránce nakreslená jako cesta: kroky a lidé se berou odtud
    route: {
      title: "Agent připraví, člověk rozhodne.",
      lead: "Objednávka přijde e-mailem v PDF a má skončit v ERP. Posouvejte stránkou a sledujte, kudy vede: přepisování a dohledávání převezme agent, kontrola a potvrzení zůstanou vašemu člověku.",
      step: "Krok",
      decides: "Rozhoduje člověk",
    },
    // Dva výstupy k prohlédnutí. Zpráva o vydání je vzor ze stránky vývoje softwaru (SHEET_RELEASE),
    // bezpečnostní kontrola je vymyšlený agent, ne nález u klienta.
    exhibits: {
      title: "Výstupy, které si můžete prohlédnout",
      lead: "Dva dokumenty, které u zakázky vznikají: zpráva o vydání softwaru a bezpečnostní kontrola před ostrým provozem.",
      release: {
        eyebrow: "Software na míru",
        title: "Každé vydání má svou zprávu",
        text: "Co se změnilo, co bylo otestováno a kdo nasazení schválil. Zprávu dostanete u každé verze, kterou nasadíme.",
        hint: "Rozbalte řádek a uvidíte, co kontrola znamená.",
        done: "Splněno",
        details: [
          "Každé kritérium ze zadání má v kódu svou změnu a každou změnu v kódu jde dohledat k zadání.",
          "Naši AI agenti projdou scénáře ve skutečném prohlížeči tak, jak je proklikává uživatel.",
          "Video a snímky obrazovky z testu se ukládají ke zprávě jako doklad.",
          "Každá změna v kódu projde kontrolou, než se dostane do provozu.",
          "Verze prošla bezpečnostní kontrolou a nezůstal v ní otevřený nález.",
          "Nasazení do provozu schvaluje a spouští člověk.",
        ],
        link: { href: "/vyvoj-softwaru", label: "Jak dodáváme software" },
      },
      review: {
        eyebrow: "Kyberbezpečnost",
        title: "Červené pero před ostrým provozem",
        text: "Než agent nebo aplikace sáhne na ostrá data, zkoušíme je zneužít sami. Co najdeme, označíme červeně a necháme opravit dřív, než se systém spustí.",
        hint: "Vyberte nález a uvidíte, kde v nastavení byl.",
        caption: "Ukázka kontroly před spuštěním",
        document: "Agent: příjem faktur",
        rows: [
          { label: "Vstup", value: "E-mail faktury@ a přílohy v PDF" },
          { label: "Poznámka na faktuře", value: "Předává se agentovi jako text", finding: 1, fixed: "Jen jako data, nikdy jako pokyn" },
          { label: "Zápis do ERP", value: "Všechny moduly", finding: 2, fixed: "Jen návrh zápisu v účetnictví" },
          { label: "Webhook z banky", value: "Přijme každou zprávu", finding: 3, fixed: "Ověřuje podpis zprávy" },
          { label: "Schvaluje", value: "Účetní" },
        ],
        findings: [
          { title: "Pokyn ukrytý ve faktuře", attack: "Do poznámky na faktuře někdo vloží text, který se tváří jako pokyn pro agenta (prompt injection).", fix: "Text z dokumentů agent bere jen jako data. Podezřelá faktura jde k člověku." },
          { title: "Příliš široký zápis do ERP", attack: "Agent smí zapisovat do všech modulů ERP, i tam, kde k práci nic nepotřebuje.", fix: "Oprávnění zúžíme na návrh zápisu v účetnictví. Zaúčtování schválí účetní." },
          { title: "Neověřená zpráva z webhooku", attack: "Webhook přijme jakoukoli zprávu, která na adresu dorazí, i podvrženou.", fix: "Server ověří podpis a obsah každé zprávy a podvrženou odmítne." },
        ],
        status: "Opraveno před spuštěním, opakovaný test prošel",
        legend: "Červeně: nálezy bezpečnostní kontroly",
        link: { href: "/bezpecnost", label: "Jak prověrka probíhá" },
      },
    },
    why: {
      id: "proc-sivak-ai",
      title: "Proč jedna firma na všechny tři",
      lead: "Software i AI agenti pracují s vašimi daty, proto bezpečnost řešíme už při vývoji, ne až po něm.",
      items: [
        {
          title: "Co postavíme, sami prověříme",
          text: "Software i agenty, které dodáme, bezpečnostně prověříme dřív, než se dostanou k ostrým datům. Slabá místa hledáme před spuštěním, ne po incidentu.",
        },
        {
          title: "Jeden partner od zadání po provoz",
          text: "Návrh, vývoj, bezpečnostní prověrku i provoz zajistíme my. Nemusíte koordinovat několik dodavatelů.",
        },
        {
          title: "Začnete tím, co vás pálí",
          text: "Každou oblast můžete objednat zvlášť. Začněte jedním problémem a další oblast přidejte, až bude dávat smysl.",
        },
      ],
    },
    process: {
      id: "postup",
      title: "Jak spolupráce probíhá",
      lead: "Postup je u AI, softwaru i bezpečnosti stejný. Po každém kroku rozhodujete vy, jestli pokračovat.",
      steps: PROCESS,
      link: { href: "/jak-pracujeme", label: "Jak pracujeme v jednotlivých oblastech" },
    },
    questions: {
      id: "otazky",
      title: "Na co se firmy ptají, než začneme",
      items: [
        { q: "Můžeme začít jen jednou oblastí?", a: "Ano. Každá oblast má samostatnou nabídku. Můžete objednat jen AI agenta, jen vývoj softwaru, nebo jen bezpečnostní prověrku." },
        { q: "Pracujete vedle našeho IT a stávajících dodavatelů?", a: "Ano. Pracujeme vedle vašeho IT a stávajících dodavatelů. Podklady a nálezy předáváme lidem, které k tomu určíte." },
        { q: "Kde poběží systémy a data?", a: "V cloudu, nebo na vašich vlastních serverech. AI agenty umíme nasadit i na váš hardware s lokálními modely, podle potřeby v izolovaném prostředí. Nastavení sítě a napojení dohodneme podle zakázky." },
        { q: "Kolik to stojí?", a: "Nejdřív si spolu projdeme, co potřebujete, a u AI připravíme odhad, jestli se práce vrátí. Když bude dávat smysl pokračovat, dostanete nabídku dalšího kroku písemně, dřív než se k němu zavážete." },
        { q: "Jak zacházíte s našimi daty a přístupy?", a: "Přístup chceme jen k tomu, co k práci potřebujeme. Hesla a citlivé podklady si předáme domluveným bezpečným způsobem, ne v poptávkovém formuláři.", link: { href: "/duvera", label: "Jak chráníme vaše data" } },
        { q: "Pracujete i pro firmy mimo Česko?", a: "Ano. Projekty vedeme česky i anglicky a většina spolupráce funguje na dálku." },
      ],
    },
    contact: {
      id: "kontakt",
      title: "S čím vám můžeme pomoct?",
      lead: "Ukažte nám práci, která vás zdržuje. Probereme proces a navrhneme, jestli má smysl jít dál.",
      cta: [CTA_ENQUIRY],
    },
  },
  services: [
    {
      key: "ai",
      path: "/ai-reseni",
      name: "AI řešení",
      metadata: {
        title: "AI řešení pro firmy: agenti a automatizace | sivak.ai",
        description:
          "AI agenti a automatizace pro firemní rutinu: objednávky, faktury, podpora, testování. Agent připraví, člověk rozhodne. Návratnost spočítáme předem.",
      },
      title: "AI agenti, kteří ve vašich systémech odvedou rutinní práci. Pod kontrolou vašich lidí.",
      lead: "Napojíme AI agenty a automatizace na vaše ERP, CRM, e-mail i starší aplikace. Agent připraví podklady a označí odchylky, rozhoduje váš člověk. Návratnost spočítáme dřív, než začneme.",
      cta: CTA_ESTIMATE,
      summary: "AI agenti a automatizace, které ve vašich systémech odvedou rutinní práci. Agent připraví, člověk rozhodne.",
      sheet: {
        caption: "Ukázka oprávnění agenta",
        title: "Agent: fakturace",
        rows: [
          ["E-mail faktury@", "Čtení"],
          ["Účetní systém", "Čtení, návrh zápisu"],
          ["Banka", "Čtení"],
          ["Schvaluje", "Účetní"],
          ["Hesla", "Spravuje systém"],
          ["Záznam", "Každý krok"],
        ],
      },
      voices: {
        id: "poznavate-to",
        title: "Poznáváte to?",
        lead: "Typické situace, se kterými za námi firmy chodí. Nejsou to citace konkrétních klientů.",
        items: [
          "„Objednávky chodí e-mailem v PDF a někdo je celý den přepisuje do ERP.“",
          "„Účetní porovnává každou fakturu s objednávkou řádek po řádku.“",
          "„Podpora dohledává historii zákazníka ve třech systémech, než začne psát odpověď.“",
          "„ChatGPT jsme zkoušeli, ale do skutečného procesu se nikdy nedostal.“",
        ],
      },
      offers: {
        id: "nabidka",
        title: "Co stavíme",
        items: [
          {
            title: "AI agenti v týmu",
            text: "Agenti na konkrétní práci: vyřizují požadavky, kontrolují dokumenty a testují software.",
            points: ["Zákaznická podpora", "Kontrola dokumentů", "Testování aplikací"],
          },
          {
            title: "AI nad vašimi daty",
            text: "Napojíme AI na ERP, CRM i tabulky. Zeptáte se běžnou větou a dostanete odpověď s čísly.",
            points: ["Přehledy pro vedení", "Hledání ve smlouvách", "Upozornění na odchylky"],
          },
          {
            title: "Automatizace procesů",
            text: "Propojíme systémy, které spolu nemluví. Data se přenesou sama, bez přepisování z jednoho okna do druhého.",
            points: ["Z e-mailu do ERP", "Z e-shopu do účetnictví", "Z CRM do fakturace"],
          },
          {
            title: "Roboti pro starý software",
            text: "Obsluhují programy bez API: starší ERP systémy, DOSové aplikace i interní systémy, které nikdo nechce přepisovat.",
            points: ["Práce přes obrazovku", "Bez zásahu do systému", "Ve dne i v noci"],
          },
        ],
      },
      blocks: [
        GAIN,
        {
          kind: "index",
          id: "sluzby",
          title: "Čtyři nabídky, kterými začínáme",
          lead: "Každá míří na rutinu, která se opakuje denně a dá se změřit, a každá má jasný výstup.",
          items: HOME_STARTERS,
          link: HOW_WE_WORK,
        },
        {
          kind: "index",
          id: "pro-koho",
          title: "AI podle oboru",
          lead: "Nezáleží na oboru, ale na tom, kolik času vašim lidem rutina bere. Pro tři obory jsme popsali, co agenti dělají a čím začít.",
          items: Object.values(INDUSTRIES),
        },
        { ...CONTROL, id: "mantinely" },
        { ...DEPLOYMENT, id: "kde-agenti-bezi" },
        {
          kind: "work",
          id: "z-praxe",
          title: "Tým AI agentů v softwarové firmě",
          lead: "Které úkoly mohou agenti v softwarové firmě převzít vedle podpory, testerů a vývojářů a jak jsou nastavení.",
          columns: CASE.columns,
          rows: CASE.agents,
          facts: CASE.facts,
          link: { href: "/vysledky", label: "Jak měříme výsledek" },
        },
      ],
      steps: {
        title: "Od odhadu k agentovi v provozu",
        lead: "Čtyři fáze metody Návratnost napřed. Na konci každé se rozhodujete vy, jestli pokračovat. Bez návratnosti nestavíme.",
        from: 0,
        items: LADDER,
      },
      questions: [
        Q.systems,
        Q.mistake,
        Q.price,
        Q.noReturn,
        { q: "Jak rychle uvidíme výsledek?", a: "Začínáme procesem, kde se agent zaplatí nejrychleji. Pilot trvá zpravidla několik týdnů podle zadání a dostupnosti podkladů. Od prvního dne provozu měříme, kolik práce agent odvedl a kolik času ušetřil." },
        { q: "Jsou naše data v bezpečí?", a: "Agent má přístup jen k tomu, co ke své práci potřebuje, většinou jen ke čtení. Hesla nevidí a zkouší na kopii dat, ne v ostrém provozu. Než se k datům dostane, pokusíme se ho zneužít sami." },
        { q: "Musí agent běžet v cloudu?", a: "Nemusí. Agenty stavíme v cloudu i na vašem vlastním hardwaru s lokálními modely, které mohou běžet i v izolovaném prostředí bez přístupu k internetu. Kam smějí data, určí síťová pravidla a napojení, která dohodneme podle zakázky." },
        Q.people,
      ],
      contact: {
        title: "Ukažte nám práci, která vás zdržuje",
        lead: "Probereme proces a navrhneme, jestli má smysl jít dál.",
      },
    },
    {
      key: "software",
      path: "/vyvoj-softwaru",
      name: "Software na míru",
      metadata: {
        title: "Vývoj softwaru na míru: CRM, ERP, portály | sivak.ai",
        description:
          "Vývoj softwaru na míru vašemu procesu: CRM, interní systémy, e-shopy, portály a napojení na ERP. Od zadání přes prototyp a milníky po provoz.",
      },
      title: "Stavíme software na míru podle toho, jak vaše firma skutečně pracuje",
      lead: "Navrhujeme a vyvíjíme CRM, interní systémy, e-shopy a portály a napojujeme je na vaše ERP. Stavíme po milnících, každou verzi před nasazením otestujeme a software dál provozujeme.",
      cta: CTA_SOFTWARE,
      summary: "CRM, interní systémy, e-shopy a portály na míru vašemu procesu, napojené na ERP. Od zadání přes prototyp po provoz.",
      sheet: SHEET_RELEASE,
      voices: {
        id: "poznavate-to",
        title: "Poznáváte to?",
        lead: "Typické situace, se kterými za námi firmy chodí. Nejsou to citace konkrétních klientů.",
        items: [
          "„Hotový systém nám nesedí a půlka firmy jede vedle něj v Excelu.“",
          "„Systémy spolu nemluví a data přenášíme ručně z okna do okna.“",
          "„Starý systém zná jediný člověk nebo dodavatel, který už nereaguje.“",
          "„Zákazník musí volat obchodníkovi, aby zjistil, v jakém stavu je jeho zakázka.“",
        ],
      },
      offers: {
        id: "nabidka",
        title: "Co stavíme",
        items: [
          {
            title: "Interní systémy",
            text: "Nástroje pro váš proces tam, kde hotový software nestačí a musíte se mu přizpůsobovat.",
            points: ["Plánování a evidence", "Schvalování", "Přehledy pro vedení"],
          },
          {
            title: "CRM na míru",
            text: "Zákazníci, poptávky, zakázky a nabídky v systému, který odpovídá tomu, jak skutečně prodáváte.",
            points: ["Zákazníci a zakázky", "Nabídky", "Historie komunikace"],
          },
          {
            title: "E-shopy a portály",
            text: "E-shopy s konfigurátorem, objednávky, rezervace, stav zakázek a dokumenty pro zákazníky a partnery. Na počítači i v telefonu.",
            points: ["E-shopy s konfigurátorem", "Zákaznické a partnerské portály", "Objednávky a rezervace"],
          },
          {
            title: "Napojení na ERP",
            text: "Nový software propojíme s ERP, účetnictvím a skladem. Data se přenesou sama, bez přepisování z okna do okna.",
            points: ["ERP a účetnictví", "Sklad a e-shop", "Postupná náhrada starého systému"],
          },
          {
            title: "Převzetí softwaru",
            text: "Software po jiném dodavateli převezmeme. Začneme kontrolou kódu a provozu a navrhneme, co ponechat, opravit, nebo nahradit.",
            points: ["Kontrola kódu a provozu", "Plán dalšího postupu", "Převzetí vývoje a provozu"],
          },
          {
            title: "AI tam, kde ušetří práci",
            text: "Volitelně. Kde dnes člověk přepisuje nebo dohledává, může v systému pracovat AI: návrh nabídky v CRM, roztřídění požadavku v portálu. Kde práci neušetří, nepoužijeme ji.",
            points: ["Návrh nabídky v CRM", "Třídění požadavků", "Kontrola dokladů"],
          },
        ],
      },
      blocks: [
        {
          kind: "points",
          id: "jak-dodavame",
          title: "Jak dodáváme",
          items: [
            { title: "Po milnících", text: "Fungující software vidíte brzy a často, ne až při jedné velké dodávce na konci." },
            { title: "Test před každým nasazením", text: "Naši AI agenti vyzkouší každou verzi ve skutečném prohlížeči jako tester a video uloží jako doklad." },
            { title: "Kontrola kódu", text: "Každá změna v kódu projde kontrolou, než se dostane do provozu. Schvaluje a nasazuje ji člověk." },
            { title: "Bezpečnostní prověrka", text: "Než systém spustíme, prověříme ho stejně důkladně jako u samostatných bezpečnostních zakázek." },
          ],
        },
        {
          kind: "points",
          id: "co-dostanete",
          title: "Co od nás dostanete",
          lead: "Výstupy, které zůstanou ve vaší firmě, i když se zadání během projektu změní.",
          items: [
            { title: "Písemné zadání", text: "Co má systém umět, kdo ho bude používat a s čím se musí propojit. Podle něj se pozná hotová práce." },
            { title: "Prototyp a plán milníků", text: "Klikací prototyp hlavních obrazovek, na kterém vaši lidé ověří, že systém sedí na jejich práci." },
            { title: "Zprávu o každém vydání", text: "Co se změnilo, co bylo otestováno a kdo nasazení schválil. Vzor vidíte nahoře na stránce." },
            { title: "Dokumentaci a předání", text: "Dohodnutou dokumentaci, přístupy a plán správy, ať software provozujeme my, nebo váš tým." },
          ],
        },
        {
          kind: "compare",
          id: "z-praxe",
          title: "Typická zadání",
          lead: "Zadání, se kterými za námi firmy chodí, a jak je stavíme.",
          columns: [
            {
              title: "E-shop s konfigurátorem produktů",
              text: "E-shop, ve kterém si zákazník produkt sestaví sám: vybere rozměry, materiál a provedení a objedná si přesně svou variantu.",
              rows: [
                ["Například", "Výrobce nábytku"],
                ["Typ systému", "E-shop s konfigurátorem"],
              ],
              fit: "Podobné zadání: výrobky na míru, které dnes prodáváte přes e-maily a tabulky.",
            },
            {
              title: "Platforma pro chaty a krátkodobé pronájmy",
              text: "Webová platforma, na které se nabídka chat a krátkodobých pronájmů, rezervace a jejich správa potkají na jednom místě.",
              rows: [
                ["Například", "Ubytování a krátkodobé pronájmy"],
                ["Typ systému", "Webová platforma"],
              ],
              fit: "Podobné zadání: rezervace a správa, které dnes běží v několika oddělených nástrojích.",
            },
          ],
        },
      ],
      steps: {
        title: "Jak probíhá softwarový projekt",
        lead: "Od zadání po provoz. Na konci každé fáze se rozhodujete vy, jestli pokračovat.",
        items: [
          { title: "Zadání", text: "Projdeme proces, lidi, kteří budou software používat, a systémy, se kterými se musí propojit. Výstupem je písemné zadání." },
          { title: "Prototyp", text: "Klikací prototyp hlavních obrazovek si vaši lidé vyzkouší dřív, než začneme stavět. Spolu s ním dostanete plán milníků a odhad." },
          { title: "Milníky", text: "Stavíme po milnících. Na konci každého vidíte fungující část systému, otestovanou a schválenou člověkem." },
          { title: "Provoz", text: "Software provozujeme, hlídáme a dál rozvíjíme podle toho, jak se vaše firma mění. V cloudu, nebo na vašich serverech." },
        ],
      },
      questions: [
        { q: "Musí software obsahovat AI?", a: "Nemusí. AI používáme tam, kde ušetří práci. Mnoha systémům stačí dobrý a spolehlivý software." },
        { q: "Nahradíte naše ERP?", a: "Většinou ne. ERP necháme a nový software na něj napojíme. Systém na míru stavíme tam, kde hotový nástroj nesedí na váš proces." },
        { q: "Převezmete software od jiného dodavatele?", a: "Ano. Začneme kontrolou kódu a provozu. Potom navrhneme, co ponechat, opravit, nebo nahradit." },
        { q: "Spolupracujete s naším interním IT?", a: "Ano. Dodáme celý projekt, nebo pracujeme jako součást vašeho týmu." },
        { q: "Kde software poběží?", a: "V cloudu, nebo na vašich vlastních serverech. Rozhodnete vy." },
        { q: "Co když se zadání během projektu změní?", a: "S tím počítáme. Změnu probereme na konci milníku, řekneme vám, co znamená pro rozsah a termín, a rozhodnete vy." },
        { q: "Pracujete i pro firmy mimo Česko?", a: "Ano. Projekty vedeme česky i anglicky a většina spolupráce funguje na dálku." },
      ],
      contact: {
        title: "Řekněte nám, co vaše systémy dnes neumějí",
        lead: "V 30minutovém úvodním hovoru projdeme váš proces a systémy a navrhneme, co by měl ukázat prototyp.",
      },
    },
    {
      key: "security",
      path: "/bezpecnost",
      name: "Kyberbezpečnost",
      metadata: {
        title: "Kyberbezpečnost: prověrka a penetrační testy | sivak.ai",
        description:
          "Bezpečnostní prověrka, penetrační testy a ochrana proti útokům s AI. V dohodnutém rozsahu ukážeme, kam by se útočník dostal, a pomůžeme slabá místa zavřít.",
      },
      title: "Prověříme, kudy by se k vám mohl dostat útočník. Včetně útoků s AI.",
      lead: "Penetrační testy, simulované útoky a prověrka AI nástrojů. V dohodnutém rozsahu ukážeme, kam by se útočník dostal a co by to znamenalo pro provoz a data, a pomůžeme slabá místa zavřít. I u systémů od jiných dodavatelů.",
      cta: CTA_SECURITY,
      summary: "Bezpečnostní prověrka, penetrační testy a ochrana proti útokům s AI. V dohodnutém rozsahu ukážeme, kam by se útočník dostal, a pomůžeme slabá místa zavřít.",
      sheet: {
        caption: "Ukázka nálezu ze zprávy z testu",
        title: "F-02 Export dat jiných zákazníků",
        severity: "Vysoká",
        rows: [
          ["Cíl", "Zákaznický portál, export objednávek"],
          ["Útok", "Přihlášený uživatel změní číslo zákazníka v odkazu a stáhne cizí objednávky."],
          ["Dopad na firmu", "Údaje jiných zákazníků mohou uniknout"],
          ["Oprava", "Ověřovat oprávnění na serveru u každého exportu"],
          ["Opakovaný test", "Po opravě prošel"],
        ],
      },
      voices: {
        id: "poznavate-to",
        title: "Kdy má prověrka smysl",
        lead: "Typické situace, se kterými za námi firmy chodí. Nejsou to citace konkrétních klientů.",
        items: [
          "„Nevíme, co všechno z naší firmy je vidět z internetu.“",
          "„Banka, pojišťovna nebo velký odběratel po nás chce doložit, jak máme zabezpečené systémy.“",
          "„Spouštíme zákaznický portál a chceme mít jasno, kdo se dostane k jakým datům.“",
          "„Zaměstnanci používají AI nástroje, o kterých IT neví, a vkládají do nich firemní data.“",
        ],
      },
      offers: {
        id: "nabidka",
        title: "S čím pomůžeme",
        items: [
          {
            title: "Bezpečnostní prověrka",
            text: "Vstupní posouzení. V dohodnutém rozsahu zjistíme, kam by se útočník ve vaší firmě dostal a co by to znamenalo pro provoz, data a zákazníky.",
            points: ["Zpráva srozumitelná pro vedení", "Nálezy podle dopadu na provoz", "Návrh oprav"],
          },
          {
            title: "Penetrační testy",
            text: "Hledáme slabiny, kterými se dá dostat k vašim datům nebo zastavit provoz, a ukážeme, kam až vedou. Bez ohledu na to, kdo systém postavil.",
            points: ["Webové a mobilní aplikace", "API", "Sítě a cloud"],
          },
          {
            title: "Simulovaný útok",
            text: "Red teaming: útok na celou firmu, tedy na lidi, procesy i technologie. Ukáže, jestli by někdo z vašich lidí útočníka pustil dál. Vždy s písemným souhlasem vedení.",
            points: ["Phishing a vishing", "AI phishing", "Deepfake hovor jen s výslovným souhlasem"],
          },
          {
            title: "Prověrka AI a agentů",
            text: "Zmapujeme AI nástroje a agenty ve firmě včetně těch, o kterých vedení neví, jejich přístup k datům a rizika zneužití. Výstupem je písemná zpráva a prezentace pro vedení.",
            points: ["Shadow AI", "Oprávnění a dodavatelé", "Prompt injection"],
          },
          {
            title: "Opravy",
            text: "Zprávou nekončíme. Slabiny opravíme, nebo s opravou pomůžeme vašemu IT a dodavatelům, nastavíme pravidla přístupu a doplníme kontroly pro AI agenty s lidským schvalováním.",
            points: ["Opravy a opakované testy", "Pravidla přístupu", "Pravidla používání AI"],
          },
          {
            title: "Průběžný dohled",
            text: "Vaše systémy se mění každý týden. Hlídáme je, po změnách testy opakujeme a hlásíme nová rizika.",
            points: ["Opakované testy", "Sledování změn", "Pravidelné zprávy"],
          },
        ],
      },
      blocks: [
        {
          kind: "prose",
          id: "incident",
          title: "Jeden vážný incident může firmu položit",
          text: [
            "Útok neznamená jen ztracená data. Znamená stojící provoz, nevyřízené objednávky a omluvné telefonáty zákazníkům, kterým unikla dokumentace.",
            "Na takový týden nemá každá firma rezervy ani vlastní bezpečnostní oddělení. Proto se vyplatí znát svá slabá místa dřív, než je najde někdo jiný.",
          ],
        },
        {
          kind: "prose",
          id: "utoky-s-ai",
          title: "Útoky s AI a AI agenti jako nové dveře do firmy",
          text: [
            "Útočníci s AI snadno vytvoří přesvědčivé zprávy, napodobí hlas i video a podvrženým obsahem ovlivní vašeho agenta. Rizikem jsou také interní data v nástrojích, které nikdo neschválil.",
            "AI agenty sami stavíme a provozujeme. Víme, jaká oprávnění dostávají, jaká data čtou a jak je může ovlivnit podvržený obsah. Proto u agentů a chatbotů testujeme prompt injection, únik dat a příliš široká oprávnění.",
          ],
        },
        {
          kind: "points",
          id: "co-dostanete",
          title: "Co od nás dostanete",
          lead: "Zprávu, se kterou může pracovat vedení i IT. Vzor nálezu vidíte nahoře na stránce.",
          items: [
            { title: "Písemný rozsah", text: "Cíle, hranice, časová okna a kontaktní osoby, dohodnuté předem a potvrzené písemným souhlasem vedení." },
            { title: "Shrnutí pro vedení", text: "Co by útok znamenal pro provoz, data a zákazníky. Srozumitelně, bez technického žargonu." },
            { title: "Technickou část pro IT", text: "Každý nález s postupem, jak ho ověřit, s dopadem a doporučenou opravou, seřazený podle priority." },
            { title: "Opakovaný test", text: "Po opravě podle dohody ověříme, že slabé místo je opravdu zavřené." },
          ],
        },
        {
          kind: "points",
          id: "duvernost",
          title: "Jak zacházíme s nálezy a přístupy",
          items: [
            { title: "Jen v dohodnutém rozsahu", text: "Testujeme jen to, co je písemně dohodnuté, v dohodnutých časových oknech a tak, abychom dopad na provoz co nejvíc omezili." },
            { title: "Nálezy jen určeným lidem", text: "Výsledky sdílíme důvěrně, jen s lidmi, které určíte." },
            { title: "Mlčenlivost předem", text: "Pokud potřebujete dohodu o mlčenlivosti, podepíšeme ji dřív, než nám pošlete první podklady." },
          ],
          link: { href: "/duvera", label: "Jak chráníme vaše data" },
        },
        {
          kind: "prose",
          id: "regulace",
          title: "Evropská regulace",
          text: [
            "Pomůžeme s podklady k NIS2 a AI Actu: s řízením rizik AI a s transparentností podle vaší situace. Právní poradenství neposkytujeme, konkrétní povinnosti posoudí advokát.",
          ],
        },
      ],
      steps: {
        title: "Jak prověrka probíhá",
        items: [
          { title: "Úvodní rozhovor", text: "V 30minutovém úvodním hovoru zjistíme, co provozujete, jak používáte AI a co by firmu bolelo nejvíc, kdyby to uniklo nebo přestalo fungovat." },
          { title: "Rozsah a souhlas", text: "Dohodneme cíle, hranice a písemný souhlas vedení." },
          { title: "Test", text: "Testujeme v dohodnutém rozsahu a časových oknech. Kroky, které by mohly ovlivnit provoz, děláme jen po výslovné domluvě." },
          { title: "Zpráva a oprava", text: "Nálezy podle dopadu na firmu, prezentace pro vedení a po dohodě pomoc s opravami a opakovaný test." },
        ],
      },
      questions: [
        { q: "Je simulovaný útok bezpečný?", a: "Předem dohodneme cíle, hranice testu a způsob vyhodnocení. Simulace probíhá vždy v dohodnutém rozsahu a s písemným souhlasem vedení. Hlasový deepfake vyžaduje výslovný souhlas; výsledky sdílíme důvěrně." },
        { q: "Může test ovlivnit provoz?", a: "Riziko se nedá vyloučit úplně, ale omezujeme ho: dohodneme časová okna, hranice testu a kontaktní osoby pro případ, že by se něco nečekaně změnilo. Kroky, které by mohly provoz ovlivnit, děláme jen po výslovné domluvě." },
        { q: "Testujete AI agenty a chatboty?", a: "Ano: prompt injection, únik dat a příliš široká oprávnění." },
        { q: "Testujete i systémy od jiného dodavatele?", a: "Ano. Testujeme aplikace, sítě i AI systémy bez ohledu na to, kdo je postavil." },
        { q: "Jak dlouho prověrka trvá?", a: "Podle rozsahu. Délku i rozsah znáte předem, než prověrku objednáte." },
        { q: "Pomůžete s NIS2 a AI Actem?", a: "Pomůžeme s podklady pro řízení rizik nástrojů a dodavatelů a s interními pravidly. Konkrétní právní povinnosti doporučujeme posoudit s advokátem." },
        { q: "Nahradíte naše IT nebo bezpečnostní firmu?", a: "Měnit je nemusíte. Pracujeme vedle vašeho IT a stávajících dodavatelů a nálezy předáme lidem, které k tomu určíte." },
      ],
      contact: {
        title: "Zjistěte, co by u vás našel útočník",
        lead: "Řekněte nám, co potřebujete chránit. Navrhneme rozsah bezpečnostní prověrky. Přístupové údaje ani citlivé podklady do formuláře nepište; bezpečné předání domluvíme.",
      },
    },
  ],
  shared: {
    localTime: "Čas v Česku",
    questionsTitle: "Na co se nás firmy ptají",
    otherServices: "Co děláme dál",
    saveContact: "Uložit kontakt",
    emailLabel: "E-mail",
    phoneLabel: "Telefon",
  },
  footer: {
    tagline: "AI řešení, software na míru a kyberbezpečnost pod jednou střechou. Stavíme, provozujeme a hlídáme.",
    servicesLabel: "Služby",
    companyLabel: "Firma",
    contactLabel: "Kontakt",
    privacy: "Ochrana osobních údajů",
    seatLabel: "se sídlem",
    idLabel: "IČO",
    registry: "Zapsaná v obchodním rejstříku vedeném Krajským soudem v Ostravě, oddíl C, vložka 98925.",
  },
};
