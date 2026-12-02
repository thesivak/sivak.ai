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
  ROLES,
} from "./cs-offer";
import type { Section, Site } from "./types";

// České texty webu. Od prosince 2026 stojí web na třech rovnocenných pilířích (services): AI řešení, vývoj
// softwaru na míru a kyberbezpečnost. Úvodní stránka je rozcestník podle problému zákazníka, každá stránka
// služby obstojí sama (obchodník posílá rovnou její odkaz). Pro středně velké firmy, ne jen pro výrobu
// a ne jen v Česku.
// Pravidla obsahu (tests/site.test.mjs): mluvíme jako firma („my“), ale nic, co nejde doložit: žádná jména
// kromě Mirka Siváka na /o-nas, žádné počty lidí, klientů ani projektů, žádné certifikace, ceny, garantované
// reakční doby ani SLA, žádná jména klientů. Ukázky výstupů jsou vždy označené jako ilustrační (shared.sample)
// a nevydáváme je za výstupy z konkrétních zakázek. Role na zakázce popisujeme jako postup, ne jako tým.
// Oborové stránky (výroba, softwarové firmy, obchod), jak pracujeme, výsledky, o nás a důvěra jsou v pages.ts.
// Pevné mezery za jednopísmennými předložkami doplní web sám (src/lib/czech.ts).

const HOW_WE_WORK = { href: "/jak-pracujeme", label: "Jak pracujeme: od odhadu po provoz" };

/** Co agent udělá místo vašich lidí: jedna běžná rutina krok po kroku (AgentGain.astro). Všechna čísla jsou ilustrační. */
const GAIN: Section = {
  kind: "gain",
  id: "co-agent-udela",
  title: "Co agent udělá místo vašich lidí",
  lead: "Ukázka na jedné běžné rutině: objednávka přijde e-mailem v PDF a má skončit v ERP. Přepisování a dohledávání převezme agent. Vašemu člověku zůstane kontrola a potvrzení.",
  routine: "Objednávka z e-mailu do ERP: kdo dělá který krok",
  tag: "Ilustrační příklad: jedna objednávka z e-mailu",
  columns: ["Krok", "Dnes", "S agentem"],
  person: "Člověk",
  agent: "Agent",
  unit: "min",
  steps: [
    { task: "Přečíst e-mail a otevřít PDF s objednávkou", before: 3 },
    { task: "Dohledat zákazníka a jeho ceny", before: 6 },
    { task: "Přepsat položky do ERP", before: 13 },
    { task: "Ověřit sklad a termín dodání", before: 5 },
    { task: "Zkontrolovat a potvrdit objednávku", before: 3, after: 2 },
  ],
  total: "čas člověka na jednu objednávku",
  scale: "Při 20 objednávkách denně je to zhruba 9 hodin práce denně, kterou vaši lidé nemusí dělat ručně. Ilustrační výpočet.",
  note: "Čísla jsou ilustrační. Skutečné časy ve vaší firmě změříme v odhadu návratnosti.",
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

/** Ukázky výstupů. Jsou ilustrační (vzory) a stránka to u každé říká; nejsou to výstupy z konkrétních zakázek. */
const SHEET_AGENT = {
  caption: "Ukázka přehledu oprávnění agenta",
  title: "Agent: příjem objednávek",
  rows: [
    ["E-mail objednavky@", "Čtení"],
    ["ERP", "Čtení, návrh objednávky"],
    ["Potvrzuje", "Obchodní referent"],
    ["Hesla", "Spravuje systém"],
    ["Záznam", "Každý krok"],
  ] as [string, string][],
};
const SHEET_RELEASE = {
  caption: "Ukázka zprávy o vydání",
  title: "Verze 4.12",
  rows: [
    ["Zadání a změny v kódu", "Zkontrolováno 6 kritérií"],
    ["Test ve skutečném prohlížeči", "Prošlo 6 z 6"],
    ["Doklady", "Video a snímky obrazovky uloženy"],
    ["Kontrola kódu", "Schváleno"],
    ["Bezpečnostní kontrola", "Žádný otevřený nález"],
    ["Nasazení", "Schválil člověk"],
  ] as [string, string][],
};
const SHEET_FINDING_AI = {
  caption: "Ukázka nálezu ze zprávy z testu",
  title: "F-03 Agent plní pokyny ukryté v e-mailu",
  severity: "Vysoká",
  rows: [
    ["Cíl", "Agent pro příjem objednávek, sdílená schránka"],
    ["Útok", "Příchozí e-mail obsahuje ukryté pokyny. Agent je přečte jako zadání."],
    ["Dopad na firmu", "Ceníky a údaje zákazníků z ERP mohou opustit firmu"],
    ["Oprava", "Brát obsah e-mailu jako data, omezit přístup agenta do ERP, schvalovat odchozí poštu"],
    ["Opakovaný test", "Po opravě prošel"],
  ] as [string, string][],
};

export const cs: Site = {
  skipLink: "Přeskočit na obsah",
  nav: {
    label: "Hlavní navigace",
    home: "sivak.ai – úvod",
    work: "Výsledky",
    process: "Jak pracujeme",
    contact: "Kontakt",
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
      { href: "/vyvoj-softwaru", label: "Vývoj softwaru" },
      { href: "/bezpecnost", label: "Kyberbezpečnost" },
      { href: "/jak-pracujeme", label: "Jak pracujeme" },
      { href: "/o-nas", label: "O nás" },
    ],
    footerServices: [
      { href: "/ai-reseni", label: "AI řešení" },
      ...Object.values(INDUSTRIES).map((item) => ({ href: item.href, label: item.title })),
      { href: "/vyvoj-softwaru", label: "Vývoj softwaru na míru" },
      { href: "/bezpecnost", label: "Kyberbezpečnost" },
    ],
    footerCompany: [
      { href: "/jak-pracujeme", label: "Jak pracujeme" },
      { href: "/vysledky", label: "Výsledky" },
      { href: "/o-nas", label: "O nás" },
      { href: "/duvera", label: "Jak chráníme vaše data" },
    ],
  },
  home: {
    metadata: {
      title: "AI řešení, vývoj softwaru a kyberbezpečnost | sivak.ai",
      description:
        "AI agenti a automatizace, vývoj softwaru na míru a kybernetická bezpečnost pro středně velké firmy. Začněte tou oblastí, která vás dnes nejvíc brzdí.",
    },
    hero: {
      title: ["Stavíme software a AI, které vašim lidem ušetří práci.", "A prověříme vaše systémy dřív, než to zkusí útočník."],
      lead: "AI agenti a automatizace, vývoj softwaru na míru a kybernetická bezpečnost pro středně velké firmy. Začít můžete kteroukoli z těchto oblastí. Rozsah a výstupy domluvíme předem a písemně.",
      cta: CTA_ENQUIRY,
      secondary: { href: "#co-delame", label: "Vyberte oblast" },
    },
    paths: {
      id: "co-delame",
      title: "S čím přicházíte",
      lead: "Tři oblasti, každá se samostatnou nabídkou. Vyberte tu, která odpovídá tomu, co dnes řešíte.",
      items: {
        ai: {
          text: "Lidé přepisují objednávky, párují faktury nebo dohledávají podklady v několika systémech? Tu práci převezme AI agent nebo automatizace. Rozhoduje dál váš člověk.",
          points: ["AI agenti v týmu", "Automatizace mezi systémy", "AI nad firemními daty"],
        },
        software: {
          text: "Krabicový systém vás nutí pracovat po svém, nebo práce končí v tabulkách? Navrhneme a vyvineme CRM, interní systém, e-shop nebo portál podle toho, jak vaši lidé skutečně pracují.",
          points: ["CRM a interní systémy", "E-shopy a portály", "Napojení na ERP a převzetí softwaru"],
        },
        security: {
          text: "Nevíte, kam by se útočník dostal, nebo po vás banka či odběratel chce doložit zabezpečení? Prověříme aplikace, infrastrukturu i lidi a seřadíme opravy podle dopadu na provoz.",
          points: ["Bezpečnostní prověrka", "Penetrační testy", "Ochrana proti útokům s AI"],
        },
      },
    },
    samples: {
      id: "ukazky",
      title: "Co dostanete do ruky",
      lead: "Tři vzory výstupů, jak je od nás dostanete. Jsou ilustrační: nejde o výstupy z konkrétních zakázek.",
      items: {
        ai: {
          title: "Přehled oprávnění agenta",
          text: "Než agent začne pracovat, víte, k čemu má přístup a kdo jeho práci schvaluje.",
          sheet: SHEET_AGENT,
          link: "Více o AI řešeních",
        },
        software: {
          title: "Zpráva o vydání",
          text: "U každé nové verze vidíte, co se změnilo, co bylo otestováno a kdo nasazení schválil.",
          sheet: SHEET_RELEASE,
          link: "Více o vývoji softwaru",
        },
        security: {
          title: "Nález ze zprávy z testu",
          text: "Každý nález popisuje dopad na firmu, doporučenou opravu a výsledek opakovaného testu.",
          sheet: SHEET_FINDING_AI,
          link: "Více o kyberbezpečnosti",
        },
      },
    },
    why: {
      id: "proc-sivak-ai",
      title: "Proč jedna firma na všechny tři",
      lead: "Software i AI agenti mají přístup k vašim datům. Proto u nás vývoj a bezpečnost nejsou dvě oddělené zakázky.",
      items: [
        {
          title: "Co postavíme, sami prověříme",
          text: "Software i agenty, které dodáme, bezpečnostně prověříme dřív, než se dostanou k ostrým datům. Slabá místa hledáme před spuštěním, ne po incidentu.",
        },
        {
          title: "Jeden partner od zadání po provoz",
          text: "Návrh, vývoj, bezpečnostní prověrku i provoz můžete mít od jedné firmy. Nemusíte mezi sebou koordinovat několik dodavatelů.",
        },
        {
          title: "Začnete tím, co vás pálí",
          text: "Každá oblast funguje samostatně. Spolupráce může začít jedním problémem v kterékoli z nich; další oblast přidáte, až když to dává smysl.",
        },
      ],
    },
    process: {
      id: "postup",
      title: "Jak spolupráce probíhá",
      lead: "Stejný rámec pro AI, vývoj i bezpečnost. Na konci každého kroku rozhodujete vy, jestli pokračovat.",
      steps: PROCESS,
      link: { href: "/jak-pracujeme", label: "Jak pracujeme v jednotlivých oblastech" },
    },
    roles: {
      ...ROLES,
      link: { href: "/duvera", label: "Jak chráníme vaše data a přístupy" },
    },
    questions: {
      id: "otazky",
      title: "Na co se firmy ptají, než začneme",
      items: [
        { q: "Můžeme začít jen jednou oblastí?", a: "Ano. Každá oblast má samostatnou nabídku. Můžete objednat jen AI agenta, jen vývoj softwaru, nebo jen bezpečnostní prověrku." },
        { q: "Pracujete vedle našeho IT a stávajících dodavatelů?", a: "Ano. Pracujeme vedle vašeho IT a stávajících dodavatelů a podklady i nálezy jim předáváme." },
        { q: "Kde poběží systémy a data?", a: "V cloudu, nebo na vašich vlastních serverech. AI agenty umíme nasadit i na váš hardware s lokálními modely, které fungují bez přístupu k internetu." },
        { q: "Kolik to stojí?", a: "Záleží na rozsahu. Cenu i rozsah znáte předem, dřív než se k čemukoli zavážete. Odhad návratnosti AI je zdarma." },
        { q: "Jak zacházíte s našimi daty a přístupy?", a: "Přístup chceme jen k tomu, co k práci potřebujeme. Hesla a citlivé podklady si předáme domluveným bezpečným způsobem, ne v poptávkovém formuláři. Podrobnosti najdete na stránce Jak chráníme vaše data." },
        { q: "Pracujete i pro firmy mimo Česko?", a: "Ano. Projekty vedeme česky i anglicky a většina spolupráce funguje na dálku." },
      ],
    },
    contact: {
      id: "kontakt",
      title: "S čím vám můžeme pomoct?",
      lead: "Napište nám pár vět o tom, co řešíte, a vyberte oblast. Ozveme se a navrhneme první krok.",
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
          "AI agenti a automatizace pro středně velké firmy: objednávky, faktury, podpora, testování. Agent připraví, člověk rozhodne. Návratnost spočítáme předem.",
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
            text: "Digitální kolegové na konkrétní práci. Vyřizují požadavky, kontrolují dokumenty a testují software.",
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
          lead: "Každá míří na rutinu, která se opakuje každý den a dá se změřit. Každá má jasný výstup.",
          items: HOME_STARTERS,
          link: HOW_WE_WORK,
        },
        {
          kind: "index",
          id: "pro-koho",
          title: "AI podle oboru",
          lead: "Obor nerozhoduje; rozhoduje, kolik času vašim lidem bere rutina. Pro tři obory máme podrobnější popis, co agenti dělají a čím začít.",
          items: Object.values(INDUSTRIES),
        },
        CONTROL,
        DEPLOYMENT,
        {
          kind: "work",
          id: "z-praxe",
          title: "Z praxe: tým AI agentů v softwarové firmě",
          lead: "Pro softwarovou firmu provozujeme agenty, kteří každý den pracují vedle lidí z podpory, testování a vývoje. Klienta nejmenujeme.",
          columns: CASE.columns,
          rows: CASE.agents,
          facts: CASE.facts,
          link: { href: "/vysledky", label: "Výsledky a případové studie" },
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
        { q: "Jak rychle uvidíme výsledek?", a: "Začínáme procesem, kde se agent zaplatí nejrychleji. Pilot trvá 4–8 týdnů a od prvního dne provozu měříme, kolik práce agent odvedl a kolik času ušetřil." },
        { q: "Jsou naše data v bezpečí?", a: "Agent má přístup jen k tomu, co ke své práci potřebuje, většinou jen ke čtení. Hesla nevidí a zkouší na kopii dat, ne v ostrém provozu. Než se k datům dostane, pokusíme se ho zneužít sami." },
        { q: "Musí agent běžet v cloudu?", a: "Nemusí. Agenty stavíme v cloudu i na vašem vlastním hardwaru s lokálními modely, které fungují i bez přístupu k internetu. Data pak nikdy neopustí firmu." },
        Q.people,
      ],
      contact: {
        title: "Ukažte nám práci, která vás zdržuje",
        lead: "Odhad návratnosti je zdarma: v 45minutovém hovoru projdeme váš proces a pošleme jednostránkový odhad, kde se agent zaplatí nejrychleji.",
      },
    },
    {
      key: "software",
      path: "/vyvoj-softwaru",
      name: "Vývoj softwaru",
      metadata: {
        title: "Vývoj softwaru na míru: CRM, systémy, portály | sivak.ai",
        description:
          "Software na míru pro středně velké firmy: CRM, interní systémy, e-shopy, portály a napojení na ERP. Od zadání přes prototyp a milníky po provoz.",
      },
      title: "Software na míru, který sedí na váš proces. Ne naopak.",
      lead: "Navrhujeme a vyvíjíme CRM, interní systémy, e-shopy a portály a napojujeme je na vaše ERP. Stavíme po milnících, každou verzi před nasazením otestujeme a software dál provozujeme.",
      cta: CTA_SOFTWARE,
      summary: "CRM, interní systémy, e-shopy a portály na míru vašemu procesu, napojené na ERP. Od zadání přes prototyp po provoz.",
      sheet: SHEET_RELEASE,
      voices: {
        id: "poznavate-to",
        title: "Poznáváte to?",
        lead: "Typické situace, se kterými za námi firmy chodí. Nejsou to citace konkrétních klientů.",
        items: [
          "„Krabicový systém nás nutí pracovat po svém a půlka firmy jede v Excelu vedle něj.“",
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
            text: "Nástroje postavené pro váš proces tam, kde krabicový software nestačí nebo vás nutí pracovat po svém.",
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
            { title: "Test před každým nasazením", text: "Naši vlastní AI agenti vyzkouší každou verzi ve skutečném prohlížeči jako tester a uloží video jako doklad." },
            { title: "Kontrola kódu", text: "Každá změna v kódu projde kontrolou, než se dostane do provozu. Schvaluje a nasazuje ji člověk." },
            { title: "Bezpečnostní prověrka", text: "Než systém spustíme, prověříme ho stejně, jako prověřujeme systémy u samostatných bezpečnostních zakázek." },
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
          title: "Z praxe",
          lead: "Dva projekty, na kterých jsme software navrhli a postavili. Klienty nejmenujeme.",
          columns: [
            {
              title: "E-shop s konfigurátorem produktů",
              text: "Pro výrobce nábytku jsme postavili e-shop, ve kterém si zákazník produkt sestaví sám: vybere rozměry, materiál a provedení a objedná si přesně svou variantu.",
              rows: [
                ["Pro koho", "Výrobce nábytku"],
                ["Co to je", "E-shop s konfigurátorem"],
              ],
              fit: "Podobné zadání: výrobky na míru, které dnes prodáváte přes e-maily a tabulky.",
            },
            {
              title: "Platforma pro chaty a krátkodobé pronájmy",
              text: "Pro obor ubytování jsme postavili webovou platformu, na které se nabídka chat a krátkodobých pronájmů, rezervace a jejich správa potkají na jednom místě.",
              rows: [
                ["Pro koho", "Ubytování a krátkodobé pronájmy"],
                ["Co to je", "Webová platforma"],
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
        lead: "Na první schůzce projdeme váš proces a systémy a navrhneme, co by měl ukázat prototyp.",
      },
    },
    {
      key: "security",
      path: "/bezpecnost",
      name: "Kyberbezpečnost",
      metadata: {
        title: "Kyberbezpečnost: prověrka a penetrační testy | sivak.ai",
        description:
          "Bezpečnostní prověrka, penetrační testy a ochrana proti útokům s AI pro středně velké firmy. Ukážeme, kam by se útočník dostal, a pomůžeme to opravit.",
      },
      title: "Prověříme vaši firmu dřív než skutečný útočník. Včetně útoků s AI.",
      lead: "Penetrační testy, simulované útoky a prověrka AI nástrojů pro středně velké firmy. Ukážeme, kam by se útočník dostal a co by to znamenalo pro provoz a data, a pomůžeme slabá místa zavřít. I u systémů od jiných dodavatelů.",
      cta: CTA_SECURITY,
      summary: "Bezpečnostní prověrka, penetrační testy a ochrana proti útokům s AI. Ukážeme, kam by se útočník dostal, a pomůžeme slabá místa zavřít.",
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
          title: "Jeden vážný incident může firmu vaší velikosti položit",
          text: [
            "Útok dnes neznamená jen ztracená data. Znamená stojící provoz, nevyřízené objednávky a telefonáty zákazníkům, jejichž dokumentace unikla.",
            "Velká firma má na takový týden rezervy a vlastní bezpečnostní oddělení. Středně velká firma většinou ne. Proto se vyplatí znát svá slabá místa dřív, než je najde někdo jiný.",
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
            { title: "Jen v dohodnutém rozsahu", text: "Testujeme jen to, co je písemně dohodnuté, a práci plánujeme tak, aby nenarušila provoz." },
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
            "NIS2 a AI Act jsou součástí evropské regulace. Pomůžeme s podklady pro řízení rizik AI a transparentnost podle vaší situace. Neposkytujeme právní poradenství; posouzení konkrétních povinností patří advokátovi.",
          ],
        },
      ],
      steps: {
        title: "Jak prověrka probíhá",
        items: [
          { title: "Úvodní rozhovor", text: "Co provozujete, jak používáte AI a co by firmu bolelo nejvíc, kdyby to uniklo nebo přestalo fungovat." },
          { title: "Rozsah a souhlas", text: "Dohodneme cíle, hranice a písemný souhlas vedení." },
          { title: "Test", text: "Testujeme v dohodnutém rozsahu a práci plánujeme tak, aby nenarušila provoz." },
          { title: "Zpráva a oprava", text: "Nálezy podle dopadu na firmu, prezentace pro vedení a po dohodě pomoc s opravami a opakovaný test." },
        ],
      },
      questions: [
        { q: "Je simulovaný útok bezpečný?", a: "Předem dohodneme cíle, hranice testu a způsob vyhodnocení. Simulace probíhá vždy v dohodnutém rozsahu a s písemným souhlasem vedení. Hlasový deepfake vyžaduje výslovný souhlas; výsledky sdílíme důvěrně." },
        { q: "Může test narušit provoz?", a: "Test plánujeme tak, aby provoz nenarušil: dohodneme časová okna, hranice a kontaktní osoby pro případ, že by se něco nečekaně změnilo." },
        { q: "Testujete AI agenty a chatboty?", a: "Ano: prompt injection, únik dat a příliš široká oprávnění." },
        { q: "Testujete i systémy od jiného dodavatele?", a: "Ano. Testujeme aplikace, sítě i AI systémy bez ohledu na to, kdo je postavil." },
        { q: "Jak dlouho prověrka trvá?", a: "Podle rozsahu. Délku i rozsah znáte předem, než prověrku objednáte." },
        { q: "Pomůžete s NIS2 a AI Actem?", a: "Pomůžeme s podklady pro řízení rizik nástrojů a dodavatelů a s interními pravidly. Konkrétní právní povinnosti doporučujeme posoudit s advokátem." },
        { q: "Nahradíte naše IT nebo bezpečnostní firmu?", a: "Měnit je nemusíte. Pracujeme vedle vašeho IT a stávajících dodavatelů a nálezy jim předáme." },
      ],
      contact: {
        title: "Zjistěte, co by u vás našel útočník",
        lead: "Řekněte nám, co potřebujete chránit. Navrhneme rozsah bezpečnostní prověrky. Přístupové údaje ani citlivé podklady do formuláře nepište; bezpečné předání domluvíme.",
      },
    },
  ],
  shared: {
    sample: "Ilustrační ukázka",
    questionsTitle: "Na co se nás firmy ptají",
    otherServices: "Co děláme dál",
    saveContact: "Uložit kontakt",
    emailLabel: "E-mail",
    phoneLabel: "Telefon",
  },
  footer: {
    tagline: "AI řešení, vývoj softwaru na míru a kybernetická bezpečnost pro středně velké firmy. Co postavíme, sami prověříme a dál provozujeme.",
    servicesLabel: "Služby",
    companyLabel: "Firma",
    contactLabel: "Kontakt",
    privacy: "Ochrana osobních údajů",
    seatLabel: "se sídlem",
    idLabel: "IČO",
    registry: "Zapsaná v obchodním rejstříku vedeném Krajským soudem v Ostravě, oddíl C, vložka 98925.",
  },
};
