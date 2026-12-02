import { MIREK_LINKEDIN_URL, PRIVACY_POLICY_URL } from "../lib/site";
import {
  CTA_DIAGNOSTICS,
  CTA_ENQUIRY,
  CTA_ESTIMATE,
  DEPLOYMENT,
  INDUSTRIES,
  METHOD,
  NOT_DOING,
  NOT_DOING_ID,
  OFFERS,
  PROCESS,
  Q,
  ROLES,
  STARTERS,
} from "./cs-offer";
import type { Page, Section } from "./types";

// České stránky mimo tři služby: tři oborové stránky (výroba, softwarové firmy, obchod; patří k AI řešením),
// jak pracujeme, výsledky, manifest zakladatele a jak chráníme vaše data. Pozicování je podle problému,
// obory jsou jen vstupy. Jen česky (src/i18n/pages.ts → CZECH_ONLY_PAGES), kromě /jak-pracujeme a /duvera,
// které mají anglickou verzi v pages-en.ts. Pravidla obsahu jako v cs.ts: žádná jména klientů, žádná vymyšlená čísla ani certifikace
// a žádný zástupný text: co nemáme doložené, na stránce není (tests/site.test.mjs).
// Pevné mezery za jednopísmennými předložkami doplní web sám (src/lib/czech.ts).
const BOTH = [CTA_DIAGNOSTICS, CTA_ESTIMATE];

/** Konec každé oborové stránky: další dva obory a odkaz na výsledky. */
const otherIndustries = (current: keyof typeof INDUSTRIES): Section => ({
  kind: "index",
  id: "dalsi-obory",
  title: "Pro koho ještě pracujeme",
  lead: "Obor nerozhoduje. Rozhoduje, kolik času vašim lidem bere rutinní práce.",
  items: Object.entries(INDUSTRIES).filter(([key]) => key !== current).map(([, item]) => item),
  link: { href: "/vysledky", label: "Jak měříme výsledek" },
});
/** Jak agent v oboru pracuje: jedna oborová věta a odkaz na /ai-reseni, kde jsou mantinely, nasazení a fáze
    popsané jednou (oborové stránky je neopakují, aby se texty webu nepřekrývaly). */
const howItWorks = (specific: string): Section => ({
  kind: "prose",
  id: "jak-to-funguje",
  title: "Jak agent pracuje a kde běží",
  text: [
    specific,
    "Mantinely agenta, nasazení v cloudu nebo na vašem serveru a postup od odhadu návratnosti po provoz popisujeme na stránce AI řešení.",
  ],
  link: { href: "/ai-reseni#mantinely", label: "AI řešení: jak agenti pracují" },
});
/** Oborové stránky patří k AI řešením (drobečková navigace) */
const AI_PARENT = { href: "/ai-reseni", label: "AI řešení" };
const HOW_WE_WORK = { href: "/jak-pracujeme", label: "Jak pracujeme: od odhadu po provoz" };
/** Bolesti slovy klientů: typické situace v oboru, žádné citace konkrétních firem a žádná jména. */
const voices = (who: string, items: string[]): Section => ({
  kind: "voices",
  id: "co-slychame",
  title: "Co od firem jako vy slýcháme",
  lead: `Typické situace, se kterými za námi ${who} chodí. Nejsou to citace konkrétních klientů.`,
  items,
});

export const pages = {
  manufacturing: {
    path: "/ai-pro-vyrobni-firmy",
    area: "ai",
    parent: AI_PARENT,
    name: "AI pro výrobní firmy",
    metadata: {
      title: "AI pro výrobní firmy: agenti přímo ve vašem ERP | sivak.ai",
      description:
        "AI agenti pro výrobní firmy: příjem objednávek, nabídky a faktury dodavatelů přímo v ERP. Návratnost spočítáme předem, agenty provozujeme a hlídáme.",
    },
    title: "AI agenti pro výrobní firmy, kterým rutina žere lidi a peníze",
    lead: "Objednávky v e-mailu, nabídky v Excelu, faktury v PDF. Agenti tu práci připraví přímo ve vašem ERP a vaši lidé ji jen zkontrolují. Návratnost spočítáme dřív, než začneme.",
    sheet: {
      caption: "Ukázka oprávnění agenta",
      title: "Agent: příjem objednávek",
      rows: [
        ["E-mail objednavky@", "Čtení"],
        ["ERP", "Čtení, návrh objednávky"],
        ["Ceník a sklad", "Čtení"],
        ["Potvrzuje", "Obchodní referent"],
        ["Hesla", "Spravuje systém"],
        ["Záznam", "Každý krok"],
      ],
    },
    cta: BOTH,
    sections: [
      voices("výrobní firmy", [
        "„Objednávky z e-mailu přepisujeme do ERP ručně a pořád se v tom někdo splete.“",
        "„Než obchodník dá dohromady nabídku, zákazník už má odpověď od konkurence.“",
        "„Malá objednávka nám dá stejně práce jako velká, jen na ní skoro nic nevyděláme.“",
        "„Účetní na konci měsíce páruje faktury s objednávkami a na nic jiného nemá čas.“",
      ]),
      {
        kind: "points",
        id: "kde-mizi-penize",
        title: "Kde výrobním firmám mizí peníze",
        lead: "Čtyři místa, kde šikovní lidé tráví dny přepisováním a porovnáváním. Tam začínáme.",
        items: [
          { title: "Příjem objednávek", text: "Objednávky chodí e-mailem, v PDF i v Excelu. Někdo je čte a ručně přepisuje do ERP." },
          { title: "Malé objednávky", text: "Malá objednávka dá na vyřízení stejně práce jako velká. Marže se ztrácí v administrativě." },
          { title: "Nabídky", text: "Poptávka čeká, než se k ní obchodník dostane. Podklady hledá v ERP, v ceníku a ve starých nabídkách." },
          { title: "Faktury dodavatelů", text: "Účetní porovnává každou fakturu s objednávkou a příjemkou řádek po řádku." },
        ],
      },
      {
        kind: "index",
        id: "startovni-nabidky",
        title: "Tři nabídky, kterými začínáme",
        lead: "Každá má jasný výstup a každá začíná odhadem návratnosti.",
        items: STARTERS,
        link: HOW_WE_WORK,
      },
      {
        kind: "prose",
        id: "pro-koho",
        title: "Pro koho pracujeme",
        text: [
          "Pro výrobní a výrobně-obchodní firmy, kde rozhoduje majitel nebo vedení.",
          "Pro firmy, které jedou na ERP jako Helios, K2, ABRA, Money nebo SAP Business One a hodně práce dělají v e-mailu, PDF a Excelu.",
          "Nebavíme se s vámi o modelech a technologiích. Bavíme se o tom, kolik práce a peněz ušetříte a kdy se investice vrátí. Proto s námi obvykle jedná majitel nebo generální, finanční či provozní ředitel.",
        ],
      },
      howItWorks("Agent pracuje přímo ve vašem ERP, ať je to Helios, K2, ABRA, Money, SAP Business One, nebo jiný systém; kde chybí napojení, ovládá ho přes obrazovku. Do ERP připraví jen návrh, objednávku nebo zaúčtování potvrzuje váš člověk."),
      {
        kind: "questions",
        id: "otazky",
        title: "Na co se výrobní firmy ptají",
        items: [
          Q.erp,
          {
            q: "Zvládne agent objednávky v PDF i v Excelu?",
            a: "Ano, to je typická práce: agent přečte objednávku z e-mailu, PDF nebo Excelu, dohledá zákazníka a položky a připraví ji v ERP. Nejasnosti označí ke kontrole a objednávku potvrzuje váš člověk.",
          },
          {
            q: "Vyplatí se agent i u malých objednávek?",
            a: "Malá objednávka dá na vyřízení stejně práce jako velká, takže právě u nich bývá rutina nejdražší. Jestli se agent vyplatí, ukáže odhad návratnosti z vašich objemů.",
          },
          Q.people,
        ],
      },
      otherIndustries("manufacturing"),
    ],
    contact: {
      title: "Ukažte nám proces, který vás stojí nejvíc",
      lead: "Ukažte nám práci, která vás zdržuje. Probereme proces a navrhneme, jestli má smysl jít dál.",
      cta: BOTH,
    },
  },

  software: {
    path: "/ai-pro-softwarove-firmy",
    area: "ai",
    parent: AI_PARENT,
    name: "AI pro softwarové firmy",
    metadata: {
      title: "AI agenti pro softwarové a SaaS firmy | sivak.ai",
      description:
        "AI agenti pro softwarové a SaaS firmy: třídění zákaznické podpory, testování před vydáním, pomoc vývojovému týmu a průběžné bezpečnostní testy.",
    },
    title: "AI agenti pro softwarové firmy, kde podpora a testování brzdí vydávání",
    lead: "Požadavky zákazníků, ruční testování před každým vydáním a drobné úpravy, na které nezbývá čas. Agenti tu práci připraví a doloží, vaši lidé ji schvalují. Návratnost spočítáme dřív, než začneme.",
    sheet: {
      caption: "Ukázka oprávnění agenta",
      title: "Agent: testování před vydáním",
      rows: [
        ["Zadání a změny v kódu", "Čtení"],
        ["Testovací prostředí", "Ovládání v prohlížeči"],
        ["Ostrý provoz", "Bez přístupu"],
        ["Doklady", "Snímky obrazovky a video"],
        ["Vydání schvaluje", "Člověk"],
        ["Záznam", "Každý krok"],
      ],
    },
    cta: BOTH,
    sections: [
      voices("softwarové firmy", [
        "„Podpora tráví většinu dne dohledáváním, co se u zákazníka vlastně stalo.“",
        "„Před vydáním proklikáváme pořád ty samé scénáře a stejně nám něco uteče.“",
        "„Drobné opravy leží ve frontě, protože vývojáři dělají na velkých věcech.“",
        "„Bezpečnostní test jsme dělali dávno. Od té doby jsme vydali spoustu verzí.“",
      ]),
      {
        kind: "points",
        id: "kde-mizi-cas",
        title: "Kde softwarovým firmám mizí čas",
        lead: "Čtyři místa, kde zkušení lidé dělají práci, která se opakuje s každým požadavkem a s každým vydáním. Tam začínáme.",
        items: [
          { title: "Zákaznická podpora", text: "Každý požadavek někdo čte, dohledává historii zákazníka a ověřuje data v aplikaci, než vůbec začne psát odpověď." },
          { title: "Testování před vydáním", text: "Před každým vydáním se ručně proklikávají stejné scénáře. Když není čas, testuje se méně." },
          { title: "Drobné změny v kódu", text: "Malé úpravy a opravy čekají ve frontě za velkými úkoly, i když je zadání jasné." },
          { title: "Bezpečnost po každé změně", text: "Aplikace se mění každý týden, ale bezpečnostní test proběhne jednou za čas. Nové AI funkce přidávají nová rizika." },
        ],
      },
      {
        kind: "index",
        id: "startovni-nabidky",
        title: "Čtyři nabídky, kterými začínáme",
        lead: "Každá má jasný výstup a každá začíná odhadem návratnosti.",
        items: [OFFERS.support, OFFERS.qa, OFFERS.codeReview, OFFERS.securityTests],
        link: HOW_WE_WORK,
      },
      {
        kind: "prose",
        id: "pro-koho",
        title: "Pro koho pracujeme",
        text: [
          "Pro softwarové a SaaS firmy, kde rozhoduje majitel nebo vedení.",
          "Pro firmy, které vyvíjejí a provozují vlastní aplikaci, mají zákaznickou podporu a vydávají často. Agenti pracují vedle vašich lidí z podpory, testování a vývoje, ne místo nich.",
          "Nebavíme se s vámi o modelech. Bavíme se o tom, kolik času vašim lidem ušetříme a kdy se investice vrátí.",
        ],
      },
      howItWorks("Agenti pro testování a vývoj pracují mimo ostrý provoz, ve vašem testovacím prostředí. Do firemních systémů mají přístup jen ke čtení a změnu v kódu schvaluje a nasazuje člověk."),
      {
        kind: "questions",
        id: "otazky",
        title: "Na co se softwarové firmy ptají",
        items: [
          {
            q: "Má agent přístup do ostrého provozu?",
            a: "Ne. Agenti pro testování a vývoj pracují mimo ostrý provoz. Do firemních systémů mají přístup jen ke čtení a změnu schvaluje a nasazuje člověk.",
          },
          {
            q: "Odpovídá agent zákazníkům sám?",
            a: "Ne. Agent požadavek prošetří a odpověď připraví. Odesílá ji váš člověk.",
          },
          {
            q: "Jak poznáme, co agent při testu opravdu ověřil?",
            a: "Každý test doloží snímky obrazovky a videem. Výsledek je prošlo, neprošlo, nebo nelze ověřit, takže nejasný případ nevydává za úspěch.",
          },
          {
            q: "Jak často se bezpečnost aplikace prověřuje?",
            a: "Podle toho, jak často vydáváte. Po změnách testy opakujeme a u AI funkcí zkoušíme prompt injection, únik dat a příliš široká oprávnění. Rytmus testů dohodneme podle vašeho vývoje.",
          },
        ],
      },
      otherIndustries("software"),
    ],
    contact: {
      title: "Ukažte nám práci, která vám brzdí vydávání",
      lead: "Ukažte nám práci, která vás zdržuje. Probereme proces a navrhneme, jestli má smysl jít dál.",
      cta: BOTH,
    },
  },

  commerce: {
    path: "/ai-pro-obchod-a-eshopy",
    area: "ai",
    parent: AI_PARENT,
    name: "AI pro obchod a e-shopy",
    metadata: {
      title: "AI agenti pro obchodní firmy a e-shopy | sivak.ai",
      description:
        "AI agenti pro obchod a e-shopy: příjem objednávek, produktová data, dotazy zákazníků a faktury dodavatelů. Návratnost spočítáme předem, agenty provozujeme.",
    },
    title: "AI agenti pro obchod a e-shopy, kde rutina roste s každou objednávkou",
    lead: "Objednávky z e-mailu, produktová data od dodavatelů, dotazy zákazníků a faktury. Agenti tu práci připraví ve vašich systémech a vaši lidé ji jen zkontrolují. Návratnost spočítáme dřív, než začneme.",
    sheet: {
      caption: "Ukázka oprávnění agenta",
      title: "Agent: dotazy zákazníků",
      rows: [
        ["E-mail info@", "Čtení, návrh odpovědi"],
        ["Objednávky a sklad", "Čtení"],
        ["Historie zákazníka", "Čtení"],
        ["Odesílá", "Zákaznická podpora"],
        ["Hesla", "Spravuje systém"],
        ["Záznam", "Každý krok"],
      ],
    },
    cta: BOTH,
    sections: [
      voices("obchodní firmy a e-shopy", [
        "„Objednávky od firemních zákazníků chodí e-mailem a někdo je musí naťukat do systému.“",
        "„Každý dodavatel pošle ceník jinak a produkty zakládáme ručně, kus po kusu.“",
        "„Zákazníci se pořád ptají na totéž: kde je objednávka a kdy bude zboží skladem.“",
        "„V sezóně nestíháme a chyby z přepisování pak opravujeme ještě dlouho po ní.“",
      ]),
      {
        kind: "points",
        id: "kde-mizi-cas",
        title: "Kde obchodním firmám mizí čas",
        lead: "Čtyři místa, kde práce přibývá s každou objednávkou a s každým novým produktem. Tam začínáme.",
        items: [
          { title: "Příjem objednávek", text: "Objednávky od firemních zákazníků chodí e-mailem, v PDF i v Excelu. Někdo je čte a ručně přepisuje do systému." },
          { title: "Produktová data", text: "Každý dodavatel posílá ceník a podklady v jiném formátu. Produkty se zakládají a opravují ručně, položku po položce." },
          { title: "Dotazy zákazníků", text: "Kde je objednávka, kdy bude zboží skladem, jak vyřídit reklamaci. Odpověď se pokaždé dohledává ve více systémech." },
          { title: "Faktury dodavatelů", text: "Účetní porovnává každou fakturu s objednávkou a příjemkou řádek po řádku." },
        ],
      },
      {
        kind: "index",
        id: "startovni-nabidky",
        title: "Čtyři nabídky, kterými začínáme",
        lead: "Každá má jasný výstup a každá začíná odhadem návratnosti.",
        items: [OFFERS.orders, OFFERS.productData, OFFERS.support, OFFERS.invoices],
        link: HOW_WE_WORK,
      },
      {
        kind: "prose",
        id: "pro-koho",
        title: "Pro koho pracujeme",
        text: [
          "Pro obchodní firmy, velkoobchody a e-shopy, kde rozhoduje majitel nebo vedení.",
          "Pro firmy, kde objednávky, produkty a dotazy zákazníků procházejí e-mailem, tabulkami a několika systémy, které spolu nemluví.",
          "Nebavíme se s vámi o modelech a technologiích. Bavíme se o tom, kolik práce a peněz ušetříte a kdy se investice vrátí.",
        ],
      },
      howItWorks("Agent čte objednávky a dotazy ze sdílené schránky a dohledává data v e-shopu, skladu a historii zákazníka. Zákazníkům sám neodpovídá: odpověď připraví a odesílá ji váš člověk."),
      {
        kind: "questions",
        id: "otazky",
        title: "Na co se obchodní firmy ptají",
        items: [
          {
            q: "Musíme kvůli agentům měnit e-shop nebo ERP?",
            a: Q.systems.a,
          },
          {
            q: "Odpovídá agent zákazníkům sám?",
            a: "Ne. Agent dotaz prošetří a odpověď připraví. Odesílá ji váš člověk.",
          },
          {
            q: "Zvládne agent produktová data od různých dodavatelů?",
            a: "Ano. Agent přečte ceník nebo katalogový list dodavatele, doplní parametry a připraví produktové karty ve vašem systému. Chybějící údaje označí a karty zveřejňuje váš člověk.",
          },
          Q.people,
        ],
      },
      otherIndustries("commerce"),
    ],
    contact: {
      title: "Ukažte nám rutinu, která roste s každou objednávkou",
      lead: "Ukažte nám práci, která vás zdržuje. Probereme proces a navrhneme, jestli má smysl jít dál.",
      cta: BOTH,
    },
  },

  process: {
    path: "/jak-pracujeme",
    name: "Jak pracujeme",
    metadata: {
      title: "Jak pracujeme: AI, software a kyberbezpečnost | sivak.ai",
      description:
        "Jak u nás probíhá zakázka: úvodní hovor, písemný rozsah, dodávka po milnících a předání. U AI navíc metoda Návratnost napřed: bez návratnosti nestavíme.",
    },
    title: "Postup, který znáte předem",
    lead: "Podle zadání jdeme jednou ze tří cest: AI agenti, software na míru, nebo bezpečnostní prověrka. U každé víte, co je výstupem, a na konci kroku se rozhodujete vy, jestli pokračovat.",
    sheet: {
      caption: "Ukázka jednostránkového odhadu návratnosti – postup pro AI agenty",
      title: "Proces: příjem objednávek z e-mailu",
      rows: [
        ["Dnes", "Ruční přepis z e-mailu a PDF do ERP"],
        ["Převezme agent", "Čtení objednávky, dohledání položek, návrh v ERP"],
        ["Zůstane lidem", "Kontrola a potvrzení"],
        ["Úspora", "Hodiny měsíčně, spočítané z vašich objemů"],
        ["Návratnost", "Za kolik měsíců se vložená práce vrátí"],
        ["Doporučení", "Pokračovat AI diagnostikou"],
      ],
    },
    cta: [CTA_ENQUIRY, CTA_ESTIMATE],
    sections: [
      {
        kind: "steps",
        id: "spolecny-postup",
        title: "Společný postup pro všechny tři oblasti",
        lead: "Stejný rámec pro AI, vývoj softwaru i kyberbezpečnost. Na konci každého kroku rozhodujete vy, jestli pokračovat.",
        items: PROCESS,
      },
      {
        kind: "index",
        id: "tri-cesty",
        title: "Tři cesty podle zadání",
        lead: "U každé víte, co je výstupem. Podrobný postup najdete na stránce každé oblasti.",
        items: [
          {
            title: "AI agenti",
            href: "/ai-reseni",
            text: `Postupujeme podle metody ${METHOD}: odhad návratnosti, AI diagnostika, pilot na jednom procesu a provoz. Podrobně níže na této stránce.`,
            points: ["Odhad návratnosti", "AI diagnostika", "Pilot", "Provoz"],
          },
          {
            title: "Software na míru",
            href: "/vyvoj-softwaru",
            text: "Od písemného zadání přes klikací prototyp a milníky po provoz. Na konci každého milníku vidíte fungující část systému a rozhodujete, jestli pokračovat.",
            points: ["Zadání", "Prototyp a plán milníků", "Vývoj po milnících", "Provoz a rozvoj"],
          },
          {
            title: "Bezpečnostní prověrka",
            href: "/bezpecnost",
            text: "Úvodní rozhovor, písemný rozsah se souhlasem vedení, test v dohodnutých časových oknech, zpráva pro vedení i IT a po opravě opakovaný test.",
            points: ["Rozsah a písemný souhlas", "Test", "Zpráva podle dopadu na provoz", "Opakovaný test po opravě"],
          },
        ],
      },
      { kind: "points", ...ROLES },
      {
        kind: "index",
        id: "faze",
        title: `AI agenti: metoda ${METHOD}`,
        lead: "Tak říkáme postupu, kterým vedeme každý AI projekt: nejdřív číslo, potom stavba. Začínáme malým krokem. K další fázi se zavazujete, až když ta předchozí ukázala, že to dává smysl.",
        items: [
          {
            title: "0 · Odhad návratnosti",
            text: "V 45minutovém úvodním hovoru projdeme proces, který vás stojí nejvíc práce. Potom dostanete jednostránkový odhad. Rozhodnete se, jestli chcete diagnostiku.",
            points: ["Krátký úvodní hovor", "Jednostránkový odhad návratnosti", "K ničemu vás nezavazuje"],
          },
          {
            title: "1 · AI diagnostika",
            text: "Dvoudenní společná práce s lidmi, kteří proces denně dělají: mapa procesu, příležitosti seřazené podle návratnosti, klikací prototyp a písemná nabídka dalšího kroku. Rozhodnete se, jestli chcete pilot.",
            points: ["Mapa procesu", "Příležitosti seřazené podle návratnosti", "Klikací prototyp na smyšlených datech", "Písemná nabídka dalšího kroku"],
          },
          {
            title: "2 · Pilot",
            text: "Postavíme agenta na jeden proces. Trvá zpravidla několik týdnů podle zadání a dostupnosti podkladů, má dohodnutý rozsah a výsledek měříme proti výchozímu stavu, který spolu změříme před startem. Rozhodnete se, jestli agent půjde do provozu.",
            points: ["Jeden proces", "Zpravidla několik týdnů", "Měřeno proti výchozímu stavu"],
          },
          {
            title: "3 · Provoz",
            text: "Agenta provozujeme, hlídáme a upravujeme, když se váš proces změní. Rozsah a podmínky provozu máte písemně. Když se osvědčí, rozhodnete, jakou práci převezme dál.",
            points: ["Provoz a monitoring", "Úpravy", "Opakované bezpečnostní testy"],
          },
        ],
      },
      {
        kind: "points",
        id: "zasady",
        title: "Zásady, kterých se držíme",
        items: [
          { title: "Bez návratnosti nestavíme", text: "Návratnost spočítáme dřív, než začneme. Když nevychází, řekneme vám to a nestavíme." },
          { title: "Rozsah předem", text: "Každá fáze má dohodnutý rozsah a výstup. Víte, co dostanete, dřív než se rozhodnete." },
          { title: "Agent připraví, člověk rozhodne", text: "Důležité kroky schvaluje váš člověk. Každá akce agenta je zaznamenaná." },
          { title: "Stavíme i útočíme", text: "Co postavíme, bezpečnostně prověříme dřív, než to pustíme k vašim datům." },
        ],
      },
      { ...NOT_DOING, id: NOT_DOING_ID },
      {
        kind: "questions",
        id: "otazky",
        title: "Na co se firmy ptají, než začneme",
        items: [
          Q.price,
          Q.noReturn,
          {
            q: "Co dostanu z diagnostiky?",
            a: "Mapu procesu, příležitosti seřazené podle návratnosti, klikací prototyp a písemnou nabídku dalšího kroku. Výstupy jsou vaše, i když s námi dál nepůjdete.",
          },
          {
            q: "Jak vypadá pilot a provoz?",
            a: "Pilot je jeden proces, zpravidla několik týdnů podle zadání a dostupnosti podkladů; výsledek měříme proti výchozímu stavu. Provoz zahrnuje monitoring, úpravy a opakované bezpečnostní testy a jeho rozsah a podmínky máte písemně.",
          },
          {
            q: "Co když se pilot neosvědčí?",
            a: "Výsledek měříme proti výchozímu stavu, který jsme spolu změřili před startem. Když čísla nevyjdou, do provozu nejdeme. Rozhodnutí je vaše.",
          },
          {
            q: "Kdo se má diagnostiky účastnit?",
            a: "Ten, kdo o procesu rozhoduje, a lidé, kteří ho dnes každý den dělají. Vaše IT přizveme, až půjde o napojení na systémy.",
          },
          Q.systems,
        ],
      },
    ],
    contact: {
      title: "Začněte úvodním hovorem",
      lead: "Napište nám, co potřebujete. Společně vybereme, jestli začít odhadem procesu, zadáním softwaru, nebo bezpečnostní prověrkou.",
      cta: [CTA_ENQUIRY, CTA_ESTIMATE],
    },
  },

  results: {
    path: "/vysledky",
    area: "ai",
    name: "Jak měříme výsledek",
    metadata: {
      title: "Jak měříme výsledek | sivak.ai",
      description:
        "Co AI agenti dělají, jak jsou nastavení a jak jejich práci měříme proti výchozímu stavu: odvedená práce, ušetřený čas a záznam každého kroku.",
    },
    title: "Výsledek měříme proti výchozímu stavu",
    lead: "Jak u AI agentů měříme výsledek: proti výchozímu stavu, který spolu změříme před startem, a od prvního dne provozu. Klienty nejmenujeme.",
    cta: [CTA_ESTIMATE, CTA_DIAGNOSTICS],
    sections: [
      {
        kind: "prose",
        id: "softwarova-firma",
        title: "Ilustrační scénář: tým AI agentů v softwarové firmě",
        text: [
          "Jaké úlohy mohou agenti převzít vedle lidí z podpory, testování a vývoje a jak jsou nastavení, ukazujeme jako ilustrační scénář na stránce AI řešení. Tady popisujeme, jak u každého projektu měříme výsledek.",
        ],
        link: { href: "/ai-reseni#z-praxe", label: "Ilustrační scénář na stránce AI řešení" },
      },
      {
        kind: "points",
        id: "co-merime",
        title: "Co u každého projektu měříme",
        items: [
          { title: "Výchozí stav", text: "Před startem pilotu spolu změříme, kolik práce proces dnes stojí. Proti tomu se počítá výsledek." },
          { title: "Odvedená práce", text: "Od prvního dne provozu vidíte, kolik práce agent odvedl." },
          { title: "Ušetřený čas", text: "Kolik času agent vašim lidem ušetřil a kdy se investice vrátí." },
          { title: "Každý krok", text: "Každá akce agenta je zaznamenaná. Víte, co udělal a proč." },
        ],
      },
      {
        kind: "index",
        id: "obory",
        title: "Kde agenti pomáhají",
        lead: "Stejný postup, jiná rutina. Vyberte obor, který je vám nejblíž.",
        items: Object.values(INDUSTRIES),
        link: HOW_WE_WORK,
      },
    ],
    contact: {
      title: "Zjistěte, jaký výsledek by vyšel u vás",
      lead: "V krátkém úvodním hovoru projdeme váš proces a pošleme jednostránkový odhad návratnosti.",
      cta: [CTA_ESTIMATE, CTA_DIAGNOSTICS],
    },
  },

  about: {
    path: "/o-nas",
    name: "O nás",
    metadata: {
      title: "O nás | sivak.ai",
      description:
        "Kdo stojí za sivak.ai a čeho se držíme: AI agenti, software na míru a kyberbezpečnost pod jednou střechou. Text píše Mirek Sivák.",
    },
    title: "Firmy nepotřebují další systém. Potřebují, aby práce ubylo.",
    lead: "Proč sivak.ai dělá to, co dělá, a čeho se držíme. Píše Mirek Sivák.",
    cta: [CTA_ENQUIRY],
    sections: [
      {
        kind: "prose",
        title: "Prodávám výsledek",
        text: [
          "Majitele firmy nezajímá, jaký model běží na pozadí. Zajímá ho, kolik lidí dnes přepisuje objednávky, třídí požadavky zákazníků nebo ručně testuje každou verzi a co by ti lidé mohli dělat místo toho.",
          "Proto nezačínám u technologie. Začínám u práce, která firmě zbytečně žere lidi a peníze.",
        ],
      },
      {
        kind: "prose",
        title: "Bez návratnosti nestavíme",
        text: [
          "Než cokoli postavíme, spočítám, kdy se to vrátí. Když to nevychází, řeknu vám to a nestavíme. Raději přijdu o zakázku než o důvěru.",
        ],
        link: { href: "/jak-pracujeme", label: "Jak pracujeme" },
      },
      {
        kind: "prose",
        title: "Agent připraví, člověk rozhodne",
        text: [
          "Nevěřím AI, která rozhoduje sama a nikdo neví proč. Naši agenti práci připraví, váš člověk ji schválí a každý krok je zaznamenaný. Když se něco pokazí, víte kdy, kde a proč.",
        ],
      },
      {
        kind: "prose",
        title: "Co postavíme, to sami napadneme",
        text: [
          "Agent má přístup do vašich systémů a k vašim datům. Kdo ho nasadí bez bezpečnostních testů, otevírá do firmy nové dveře.",
          "Proto každý agent před nasazením projde bezpečnostní prověrkou: zkusíme ho zneužít stejně, jako by to zkusil útočník. Slabá místa hledáme před nasazením, ne až po incidentu.",
        ],
        link: { href: "/bezpecnost", label: "Bezpečnost" },
      },
      {
        kind: "prose",
        title: "Provoz po spuštění",
        text: [
          "Agenta vám nepředám s přáním hodně štěstí. Pokud se dohodneme, provozujeme ho, hlídáme a upravujeme, když se váš proces změní. Rozsah provozní podpory je ve smlouvě.",
          "Kde data nemají opouštět firmu, může agent běžet na vašem vlastním hardwaru, i v izolovaném prostředí bez internetu. Nastavení sítě a napojení dohodneme podle zakázky.",
        ],
      },
      // Zapfloor is named here at Mirek's request and nowhere else (tests/site.test.mjs).
      // The page is Czech only (src/i18n/pages.ts → CZECH_ONLY_PAGES). The English copy, ready for a twin:
      //   Label: Founder. Heading: Who is behind it. Caption and alt: Mirek Sivák, founder of sivak.ai.
      //   Link: Mirek Sivák on LinkedIn.
      //   I'm Mirek Sivák. I founded sivak.ai to bring experience from international software projects to Czech
      //   companies. I have been building software for more than twenty years and have worked on projects such
      //   as the Phrase localization platform and the Manboxeo e-shop.
      //   As a Senior AI Engineer, I built Zapfloor, one of the leading office management platforms. I have
      //   worked with language models since before ChatGPT, and in recent years I have designed and run agentic
      //   AI systems for multinational companies, for example for technical support and automated testing.
      //   I lead every project personally, from the first analysis to operations. We build AI agents, custom
      //   software and security to fit together and be secure from the start.
      {
        kind: "founder",
        id: "zakladatel",
        label: "Zakladatel",
        title: "Kdo za tím stojí",
        text: [
          "Jmenuji se Mirek Sivák a sivak.ai jsem založil, abych zkušenosti z mezinárodních softwarových projektů nabídl českým firmám. Software vyvíjím přes dvacet let a podílel jsem se mimo jiné na lokalizační platformě Phrase nebo e-shopu Manboxeo.",
          "Jako Senior AI Engineer jsem vytvářel platformu Zapfloor, která patří ke špičce mezi softwary pro office management. S jazykovými modely pracuji od doby před ChatGPT a poslední roky navrhuji a provozuji AI agentní systémy pro nadnárodní firmy, například pro technickou podporu nebo automatizované testování.",
          "Každý projekt vedu osobně, od první analýzy po provoz. AI agenty, software na míru i bezpečnost stavíme tak, aby do sebe zapadaly a byly bezpečné od začátku.",
        ],
        photo: {
          src: "/about/mirek-sivak.webp",
          fallback: "/about/mirek-sivak.jpg",
          width: 800,
          height: 1000,
          alt: "Mirek Sivák, zakladatel sivak.ai",
          caption: "Mirek Sivák, zakladatel sivak.ai",
        },
        link: { href: MIREK_LINKEDIN_URL, label: "Mirek Sivák na LinkedInu" },
      },
    ],
    contact: {
      title: "Napište nám, co vás ve firmě zdržuje",
      lead: "Probereme, která z našich tří oblastí je pro vás správný začátek.",
      cta: [CTA_ENQUIRY],
    },
  },

  trust: {
    path: "/duvera",
    name: "Jak chráníme vaše data",
    metadata: {
      title: "Jak chráníme vaše data a přístupy | sivak.ai",
      description:
        "Jak zacházíme s daty, přístupy a podklady klientů: jen nutná oprávnění, hesla mimo agenty, provoz v cloudu i u vás, testy jen s písemným souhlasem.",
    },
    title: "Jak chráníme vaše data a přístupy",
    lead: "Pracujeme s vašimi systémy a daty a při bezpečnostních prověrkách i s tím, kde jsou slabá místa. Tady popisujeme, jak s tím zacházíme: odpovědi pro vaše IT a vedení dřív, než nám cokoli svěříte.",
    sheet: {
      caption: "Ukázka přehledu přístupů pro vaše IT",
      title: "Agent: dotazy zákazníků",
      rows: [
        ["E-mail info@", "Čtení, návrh odpovědi"],
        ["Objednávky a sklad", "Čtení"],
        ["Odesílá", "Zákaznická podpora"],
        ["Hesla", "Spravuje systém"],
        ["Zkouší", "Na kopii dat"],
        ["Záznam", "Každý krok"],
      ],
    },
    cta: [CTA_ENQUIRY],
    sections: [
      {
        kind: "points",
        id: "pristupy",
        title: "Přístupy: jen to, co práce potřebuje",
        lead: "Platí pro AI agenty i pro software, který pro vás provozujeme.",
        items: [
          { title: "Jen nutná oprávnění", text: "Agent i systém dostanou přístup jen k tomu, co ke své práci potřebují. Většinou jen ke čtení." },
          { title: "Hesla nevidí", text: "Přístupové údaje spravuje systém. Agent je nikdy nedostane do rukou." },
          { title: "Zkouší na kopii", text: "Nové věci zkoušíme na kopii dat. Do ostrého provozu se při tom nesahá." },
          { title: "Záznam každého kroku", text: "Každá akce agenta je zaznamenaná. Víte, co udělal, kdy a proč." },
          { title: "Schvaluje člověk", text: "Důležité kroky, jako zaúčtování faktury nebo odpověď zákazníkovi, potvrzuje váš člověk." },
          { title: "Prověřeno před spuštěním", text: "Než se agent nebo systém dostane k ostrým datům, pokusíme se ho zneužít sami." },
        ],
      },
      { ...DEPLOYMENT, id: "kde-bezi-data", title: "Kde běží data a systémy" },
      {
        kind: "points",
        id: "bezpecnostni-testy",
        title: "Bezpečnostní testy a nálezy",
        items: [
          { title: "Rozsah a souhlas předem", text: "Testujeme jen to, co je písemně dohodnuté, s písemným souhlasem vedení." },
          { title: "Omezený dopad na provoz", text: "Časová okna, hranice testu a kontaktní osoby pro případ nouze dohodneme dopředu. Kroky, které by mohly provoz ovlivnit, děláme jen po výslovné domluvě." },
          { title: "Nálezy důvěrně", text: "Výsledky sdílíme jen s lidmi, které určíte." },
          { title: "Lidé jen s výslovným souhlasem", text: "Simulovaný phishing nebo hlasový deepfake děláme jen s výslovným písemným souhlasem vedení." },
        ],
      },
      {
        kind: "points",
        id: "podklady",
        title: "Smlouvy a podklady",
        items: [
          { title: "Mlčenlivost", text: "Pokud potřebujete dohodu o mlčenlivosti, podepíšeme ji dřív, než nám pošlete první podklady." },
          { title: "Osobní údaje", text: "Pokud při zakázce zpracováváme osobní údaje vašich zákazníků nebo zaměstnanců, uzavřeme s vámi smlouvu o zpracování osobních údajů." },
          { title: "Hesla a citlivé podklady", text: "Neposílejte je poptávkovým formulářem ani běžným e-mailem. Bezpečný způsob předání domluvíme na začátku zakázky." },
          { title: "Po skončení zakázky", text: "Co se stane s předanými podklady a přístupy, dohodneme ve smlouvě: vrátíme je, nebo smažeme." },
        ],
      },
      {
        kind: "prose",
        id: "poptavkovy-formular",
        title: "Co se děje s poptávkou z webu",
        text: [
          "Poptávku z formuláře uložíme a e-mailem ji dostanou lidé, kteří ji vyřizují. V databázi formuláře ji uchováváme 24 měsíců, potom ji automaticky smažeme.",
          "Vaši IP adresu neukládáme, jen její jednosměrný otisk pro ochranu formuláře před spamem. Měření návštěvnosti běží jen s vaším souhlasem v liště cookies.",
        ],
        link: { href: PRIVACY_POLICY_URL, label: "Zásady zpracování osobních údajů" },
      },
      {
        kind: "questions",
        id: "otazky",
        title: "Na co se ptá IT, než začneme",
        items: [
          { q: "Mohou data zůstat jen u nás ve firmě?", a: "Agenty i AI modely můžeme nasadit na váš server, i v izolovaném prostředí bez přístupu k internetu. Kam smějí data, určí síťová pravidla, napojení a provoz, které dohodneme podle zakázky." },
          { q: "Můžeme agentovi přístup kdykoli odebrat?", a: "Ano. Přístupy agent dostává od vás a vy je můžete kdykoli odebrat." },
          { q: "Kdo uvidí výsledky bezpečnostního testu?", a: "Jen lidé, které určíte. Zprávu předáváme důvěrně." },
          { q: "Testujete i systémy, které provozuje jiný dodavatel?", a: "Ano, v dohodnutém rozsahu a se souhlasem toho, komu systém patří. Nálezy předáme jen lidem, které určíte: vašemu IT nebo dodavateli, pokud je do okruhu příjemců zařadíte." },
        ],
      },
    ],
    contact: {
      title: "Potřebuje vaše IT vědět víc?",
      lead: "Napište nám, na co se chce vaše IT nebo vedení zeptat. Odpovíme a případně domluvíme schůzku i s vaším IT.",
      cta: [CTA_ENQUIRY],
    },
  },
} satisfies Record<string, Page>;
