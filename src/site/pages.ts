import { MIREK_LINKEDIN_URL } from "../lib/site";
import {
  CASE,
  CONTROL,
  CTA_DIAGNOSTICS,
  CTA_ESTIMATE,
  CTA_SECURITY,
  DEPLOYMENT,
  INDUSTRIES,
  LADDER,
  METHOD,
  NOT_DOING,
  NOT_DOING_ID,
  OFFERS,
  Q,
  STARTERS,
} from "./cs-offer";
import type { Page, Section } from "./types";

// České stránky mimo tři služby: tři oborové stránky (výroba, softwarové firmy, obchod), jak pracujeme,
// výsledky a manifest zakladatele. Pozicování je podle problému (rutinní práce), obory jsou jen vstupy.
// Jen česky (src/i18n/pages.ts → CZECH_ONLY_PAGES), kromě /jak-pracujeme, které má anglickou verzi
// v pages-en.ts. Pravidla obsahu jako v cs.ts: žádná jména klientů, žádná vymyšlená čísla ani certifikace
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
  link: { href: "/vysledky", label: "Výsledky a případové studie" },
});
/** Čtyři fáze spolupráce, na oborových stránkách stejné. */
const LADDER_STEPS: Section = {
  kind: "steps",
  id: "postup",
  title: "Od odhadu k agentovi v provozu",
  lead: "Čtyři fáze. Na konci každé se rozhodujete vy, jestli pokračovat. Bez návratnosti nestavíme.",
  from: 0,
  items: LADDER,
};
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
        lead: "Každá má jasný výstup a každá začíná odhadem návratnosti zdarma.",
        items: STARTERS,
        link: HOW_WE_WORK,
      },
      {
        kind: "prose",
        id: "pro-koho",
        title: "Pro koho pracujeme",
        text: [
          "Pro výrobní a výrobně-obchodní firmy zhruba s 20 až 500 lidmi, kde rozhoduje majitel nebo vedení.",
          "Pro firmy, které jedou na ERP jako Helios, K2, ABRA, Money nebo SAP Business One a hodně práce dělají v e-mailu, PDF a Excelu.",
          "Nebavíme se s vámi o modelech a technologiích. Bavíme se o tom, kolik práce a peněz ušetříte a kdy se investice vrátí. Proto s námi obvykle jedná majitel nebo generální, finanční či provozní ředitel.",
        ],
      },
      CONTROL,
      DEPLOYMENT,
      LADDER_STEPS,
      {
        kind: "questions",
        id: "otazky",
        title: "Na co se výrobní firmy ptají",
        items: [
          Q.erp,
          Q.mistake,
          Q.price,
          Q.noReturn,
          Q.where,
          Q.people,
        ],
      },
      otherIndustries("manufacturing"),
    ],
    contact: {
      title: "Ukažte nám proces, který vás stojí nejvíc",
      lead: "Odhad návratnosti je zdarma: 45minutový hovor a jednostránkový odhad. Když čísla vyjdou, navážeme AI diagnostikou.",
      cta: BOTH,
    },
  },

  software: {
    path: "/ai-pro-softwarove-firmy",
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
        lead: "Každá má jasný výstup a každá začíná odhadem návratnosti zdarma.",
        items: [OFFERS.support, OFFERS.qa, OFFERS.codeReview, OFFERS.securityTests],
        link: HOW_WE_WORK,
      },
      {
        kind: "work",
        id: "z-praxe",
        title: "Z praxe: tým AI agentů v softwarové firmě",
        lead: "Pro softwarovou firmu provozujeme agenty, kteří každý den pracují vedle lidí z podpory, testování a vývoje.",
        columns: CASE.columns,
        rows: CASE.agents,
        facts: CASE.facts,
      },
      {
        kind: "prose",
        id: "pro-koho",
        title: "Pro koho pracujeme",
        text: [
          "Pro softwarové a SaaS firmy zhruba s 20 až 500 lidmi, kde rozhoduje majitel nebo vedení.",
          "Pro firmy, které vyvíjejí a provozují vlastní aplikaci, mají zákaznickou podporu a vydávají často. Agenti pracují vedle vašich lidí z podpory, testování a vývoje, ne místo nich.",
          "Nebavíme se s vámi o modelech. Bavíme se o tom, kolik času vašim lidem ušetříme a kdy se investice vrátí.",
        ],
      },
      CONTROL,
      DEPLOYMENT,
      LADDER_STEPS,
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
          Q.mistake,
          Q.price,
          Q.noReturn,
          Q.where,
        ],
      },
      otherIndustries("software"),
    ],
    contact: {
      title: "Ukažte nám práci, která vám brzdí vydávání",
      lead: "Odhad návratnosti je zdarma: 45minutový hovor a jednostránkový odhad. Když čísla vyjdou, navážeme AI diagnostikou.",
      cta: BOTH,
    },
  },

  commerce: {
    path: "/ai-pro-obchod-a-eshopy",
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
        lead: "Každá má jasný výstup a každá začíná odhadem návratnosti zdarma.",
        items: [OFFERS.orders, OFFERS.productData, OFFERS.support, OFFERS.invoices],
        link: HOW_WE_WORK,
      },
      {
        kind: "prose",
        id: "pro-koho",
        title: "Pro koho pracujeme",
        text: [
          "Pro obchodní firmy, velkoobchody a e-shopy zhruba s 20 až 500 lidmi, kde rozhoduje majitel nebo vedení.",
          "Pro firmy, kde objednávky, produkty a dotazy zákazníků procházejí e-mailem, tabulkami a několika systémy, které spolu nemluví.",
          "Nebavíme se s vámi o modelech a technologiích. Bavíme se o tom, kolik práce a peněz ušetříte a kdy se investice vrátí.",
        ],
      },
      CONTROL,
      DEPLOYMENT,
      LADDER_STEPS,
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
          Q.mistake,
          Q.price,
          Q.noReturn,
          Q.where,
          Q.people,
        ],
      },
      otherIndustries("commerce"),
    ],
    contact: {
      title: "Ukažte nám rutinu, která roste s každou objednávkou",
      lead: "Odhad návratnosti je zdarma: 45minutový hovor a jednostránkový odhad. Když čísla vyjdou, navážeme AI diagnostikou.",
      cta: BOTH,
    },
  },

  process: {
    path: "/jak-pracujeme",
    name: "Jak pracujeme",
    metadata: {
      title: "Jak pracujeme: od odhadu návratnosti k provozu | sivak.ai",
      description:
        "Odhad návratnosti zdarma, AI diagnostika za pevnou cenu, pilot na jednom procesu a provoz s garantovanými reakčními dobami. Bez návratnosti nestavíme.",
    },
    title: "Bez návratnosti nestavíme",
    lead: `Naše metoda se jmenuje ${METHOD}. Má čtyři fáze, každá má pevný rozsah a jasný výstup a na konci každé se rozhodujete vy, jestli pokračovat.`,
    sheet: {
      caption: "Ukázka jednostránkového odhadu návratnosti",
      title: "Proces: příjem objednávek z e-mailu",
      rows: [
        ["Dnes", "Ruční přepis z e-mailu a PDF do ERP"],
        ["Převezme agent", "Čtení objednávky, dohledání položek, návrh v ERP"],
        ["Zůstane lidem", "Kontrola a potvrzení"],
        ["Úspora", "Hodiny měsíčně, spočítané z vašich objemů"],
        ["Návratnost", "V měsících, proti ceně pilotu a provozu"],
        ["Doporučení", "Pokračovat AI diagnostikou"],
      ],
    },
    cta: [CTA_ESTIMATE, CTA_DIAGNOSTICS],
    sections: [
      {
        kind: "index",
        id: "faze",
        title: `Metoda ${METHOD}: čtyři fáze, po každé rozhodujete vy`,
        lead: "Tak říkáme postupu, kterým vedeme každý projekt: nejdřív číslo, potom stavba. Začínáme zdarma a malým krokem. K další fázi se zavazujete, až když ta předchozí ukázala, že to dává smysl.",
        items: [
          {
            title: "0 · Odhad návratnosti",
            text: "Zdarma. V 45minutovém hovoru projdeme proces, který vás stojí nejvíc práce. Potom dostanete jednostránkový odhad. Rozhodnete se, jestli chcete diagnostiku.",
            points: ["45minutový hovor", "Jednostránkový odhad návratnosti", "Zdarma a nezávazně"],
          },
          {
            title: "1 · AI diagnostika",
            text: "Dvoudenní workshop s lidmi, kteří proces denně dělají. Má pevnou cenu, kterou znáte předem; pokud navážete pilotem, odečteme ji z jeho ceny. Rozhodnete se, jestli chcete pilot.",
            points: ["Mapa procesu", "Příležitosti seřazené podle návratnosti", "Klikací prototyp na smyšlených datech", "Nabídka s pevnou cenou"],
          },
          {
            title: "2 · Pilot",
            text: "Postavíme agenta na jeden proces. Trvá 4–8 týdnů, má pevnou cenu a výsledek měříme proti výchozímu stavu, který spolu změříme před startem. Rozhodnete se, jestli agent půjde do provozu.",
            points: ["Jeden proces", "4–8 týdnů, pevná cena", "Měřeno proti výchozímu stavu"],
          },
          {
            title: "3 · Provoz",
            text: "Agenta provozujeme, hlídáme a upravujeme, když se váš proces změní. Platíte měsíční poplatek a reakční doby máte garantované ve smlouvě. Když se osvědčí, rozhodnete, jakou práci převezme dál.",
            points: ["Provoz a monitoring", "Úpravy", "Opakované bezpečnostní testy", "Garantované reakční doby"],
          },
        ],
      },
      {
        kind: "points",
        id: "zasady",
        title: "Zásady, kterých se držíme",
        items: [
          { title: "Bez návratnosti nestavíme", text: "Návratnost spočítáme dřív, než začneme. Když nevychází, řekneme vám to a nestavíme." },
          { title: "Pevná cena předem", text: "Diagnostika i pilot mají pevnou cenu a rozsah. Víte, co dostanete a kolik zaplatíte." },
          { title: "Agent připraví, člověk rozhodne", text: "Důležité kroky schvaluje váš člověk. Každá akce agenta je zaznamenaná." },
          { title: "Stavíme i útočíme", text: "Co postavíme, otestuje náš bezpečnostní tým dřív, než to pustíme k vašim datům." },
        ],
      },
      { ...NOT_DOING, id: NOT_DOING_ID },
      {
        kind: "prose",
        id: "bezpecnostni-proverka",
        title: "Druhé vstupní dveře: bezpečnostní prověrka",
        text: [
          "Někdy firmu víc než rutina trápí riziko: co všechno je vidět z internetu, kdo má přístup do firemních systémů a co by se stalo, kdyby provoz týden stál.",
          "Pak začínáme bezpečnostní prověrkou. Zjistíme, kam by se útočník dostal, a nálezy předáme vedení podle dopadu na provoz. Na AI agenty se dostane potom, na bezpečnějším základu.",
        ],
        link: { href: "/bezpecnost", label: "Bezpečnost a bezpečnostní prověrka" },
      },
      {
        kind: "questions",
        id: "otazky",
        title: "Na co se firmy ptají, než začneme",
        items: [
          Q.noReturn,
          {
            q: "Proč je diagnostika placená?",
            a: `Dva dny pracujeme s vašimi lidmi a odnesete si mapu procesu, seřazené příležitosti, prototyp a nabídku s pevnou cenou. Výstupy jsou vaše, i když s námi dál nepůjdete. Pokud navážete pilotem, cenu diagnostiky odečteme z jeho ceny.`,
          },
          {
            q: "Kolik stojí pilot a provoz?",
            a: "Záleží na procesu. Pevnou cenu pilotu i měsíční poplatek za provoz dostanete v nabídce na konci diagnostiky, dřív než se k čemukoli zavážete.",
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
      title: "Začněte odhadem návratnosti",
      lead: "Je zdarma a k ničemu vás nezavazuje: 45minutový hovor a jednostránkový odhad. Pokud už víte, který proces chcete řešit, objednejte rovnou AI diagnostiku.",
      cta: [CTA_ESTIMATE, CTA_DIAGNOSTICS],
    },
  },

  results: {
    path: "/vysledky",
    name: "Výsledky",
    metadata: {
      title: "Výsledky: AI agenti v provozu | sivak.ai",
      description:
        "Případová studie AI agentů, které stavíme a provozujeme: co agenti dělají, jak běží a co u každého projektu měříme proti výchozímu stavu.",
    },
    title: "Výsledek měříme proti výchozímu stavu",
    lead: "Co naši agenti v provozu dělají, jak běží a jak jejich práci měříme. Případové studie zveřejňujeme anonymně.",
    cta: [CTA_ESTIMATE, CTA_DIAGNOSTICS],
    sections: [
      {
        kind: "work",
        id: "softwarova-firma",
        title: "Tým AI agentů v softwarové firmě",
        lead: "Pro softwarovou firmu provozujeme agenty, kteří každý den pracují vedle lidí z podpory, testování a vývoje.",
        columns: CASE.columns,
        rows: CASE.agents,
        facts: CASE.facts,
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
      lead: "V 45minutovém hovoru projdeme váš proces a pošleme jednostránkový odhad návratnosti. Zdarma.",
      cta: [CTA_ESTIMATE, CTA_DIAGNOSTICS],
    },
  },

  about: {
    path: "/o-nas",
    name: "Proč sivak.ai",
    metadata: {
      title: "Proč sivak.ai: manifest zakladatele | sivak.ai",
      description:
        "Proč sivak.ai prodává výsledek, a ne technologii. Krátký manifest zakladatele Mirka Siváka: návratnost předem, člověk rozhoduje a za provoz ručíme.",
    },
    title: "Firmy nepotřebují další systém. Potřebují, aby práce ubylo.",
    lead: "Proč sivak.ai dělá to, co dělá, a čeho se držíme. Krátký manifest zakladatele. Píše Mirek Sivák.",
    cta: [CTA_ESTIMATE],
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
          "Proto mám v jednom týmu lidi, kteří agenty stavějí, i lidi, kteří systémy napadají. Slabá místa hledáme dřív, než je najde někdo jiný.",
        ],
        link: { href: "/bezpecnost", label: "Bezpečnost" },
      },
      {
        kind: "prose",
        title: "Za provoz ručíme my",
        text: [
          "Agenta vám nepředám s přáním hodně štěstí. Provozujeme ho, hlídáme a upravujeme, když se váš proces změní.",
          "Kde data nesmí opustit firmu, běží agent na vašem vlastním hardwaru, klidně úplně bez internetu.",
        ],
      },
      // Zapfloor, where Mirek works, is named here at his request and nowhere else (tests/site.test.mjs).
      // The page is Czech only (src/i18n/pages.ts → CZECH_ONLY_PAGES). The English copy, ready for a twin:
      //   Label: Founder. Heading: Who is behind it. Caption and alt: Mirek Sivák, founder of sivak.ai.
      //   Link: Mirek Sivák on LinkedIn.
      //   I'm Mirek Sivák. I founded sivak.ai to bring experience from international software projects to Czech
      //   companies. I have been building software for more than twenty years and have worked on projects such
      //   as the Phrase localization platform and the Manboxeo e-shop.
      //   As a Senior AI Engineer, I build Zapfloor, one of the leading office management platforms. I have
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
          "Jako Senior AI Engineer vytvářím platformu Zapfloor, která patří ke špičce mezi softwary pro office management. S jazykovými modely pracuji od doby před ChatGPT a poslední roky navrhuji a provozuji AI agentní systémy pro nadnárodní firmy, například pro technickou podporu nebo automatizované testování.",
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
      title: "Napište mi, co vás ve firmě zdržuje",
      lead: "Začneme 45minutovým hovorem a jednostránkovým odhadem návratnosti. Zdarma.",
      cta: [CTA_ESTIMATE, CTA_SECURITY],
    },
  },
} satisfies Record<string, Page>;
