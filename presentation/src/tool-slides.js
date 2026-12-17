export const toolsByPoint = {
  1: [
    {
      title: 'En delad arbetsyta för det lilla teamet',
      body: 'Välj verktyg som gör arbetskontext, beroenden och beslut synliga för hela teamet. Håll administrationen lätt.',
      rows: [
        ['Beads', 'Arbetsgraf, beroenden och kontext som överlever enskilda agentsessioner.'],
        ['GitHub Projects · Linear', 'Gemensam översikt, prioritering och uppgiftshantering.'],
        ['Miro · Excalidraw', 'Modellera ett problem eller en lösning tillsammans.'],
        ['Code With Me · VS Code Live Share', 'Samarbeta i utvecklingsmiljön kring kod och granskning.'],
      ],
    },
  ],
  2: [
    {
      title: 'Välj ett format som går att exekvera',
      body: 'Specifikationen behöver fungera som kommunikation för människor, instruktion till agenter och underlag för verifiering.',
      rows: [
        ['Cucumber · Reqnroll · fspec', 'Gherkin för beteenden. Reqnroll riktar sig mot .NET och fspec kopplar även samman specifikation och arbetsgraf.'],
        ['Gauge · Concordion', 'Exekverbar dokumentation i Markdown, med HTML som ytterligare format i Concordion.'],
        ['Karate · Robot Framework · FitNesse', 'API-verifiering, nyckelordsbaserade systemtester respektive tabeller för datadrivna regler.'],
        ['GitHub Spec Kit', 'Specifikationer i Markdown som guidar agentarbete. Koppla på verifiering separat.'],
      ],
    },
    {
      title: 'Samma beställning i två format',
      body: 'Gherkins fasta struktur kan hjälpa agenter att tolka scenarier. Gauge ger plats åt sammanhängande verksamhetstext.',
      note: 'Båda har stöd för taggar och datadrivna scenarier. Utvärdera fspec om även uppgifter, beroenden och Example Mapping ska hänga ihop med specifikationen.',
      rows: [
        ['Gherkin', 'Given en registrerad kund\nWhen kunden gör en beställning\nThen bekräftas beställningen'],
        ['Gauge', '## Godkänd beställning\n* En registrerad kund\n* Kunden gör en beställning\n* Beställningen bekräftas'],
      ],
    },
  ],
  3: [
    {
      title: 'Gör verifieringen till beslutsunderlag',
      body: 'Visa vilka förmågor som är verifierade och vilka avvikelser som är accepterade, planerade eller leveransblockerande.',
      rows: [
        ['Cucumber Reports · Gauge HTML Reports · Serenity BDD', 'Visa resultat per scenario, specifikation eller krav.'],
        ['Allure Report · ReportPortal', 'Samla historik, kategorisera resultat och analysera fel.'],
        ['Grafana', 'Visualisera produktens verifierade förmågor över tid.'],
        ['Open Policy Agent (OPA)', 'Uttryck leveransregler i maskinläsbar form.'],
      ],
    },
    {
      title: 'Tre blockerare bland 240 scenarier',
      body: 'I det här fiktiva exemplet avgör blockerarnas betydelse leveransbeslutet. Fortsätt verifiera även accepterade avvikelser.',
      rows: [
        ['206 verifierade beteenden', 'Exempelvis 48 av 48 inom kundhantering och 64 av 70 inom beställningar.'],
        ['18 accepterade avvikelser', 'Teamet känner till bristerna och har bedömt dem.'],
        ['13 ännu ej implementerade', 'Beteendena finns redan i specifikationen.'],
        ['3 leveransblockerande avvikelser', 'Kräver åtgärd före leverans.'],
      ],
    },
  ],
  4: [
    {
      title: 'Gör arkitekturbesluten användbara i arbetet',
      body: 'Versionshantera ADR och koppla dem till agentinstruktioner och automatiserade arkitekturkontroller.',
      note: 'En regel om att komponenter äger sina egna datalager kan uttryckas i ett ADR och följas upp med automatiska beroendekontroller.',
      rows: [
        ['MADR · adr-tools · Log4brains', 'Mall, CLI och publicering för arkitekturbeslut.'],
        ['Structurizr', 'Versionshanterade C4-modeller.'],
        ['ArchUnit · Konsist · dependency-cruiser', 'Regler för Java, Kotlin respektive JavaScript och TypeScript.'],
        ['Open Policy Agent', 'Exekverbara styrregler där besluten går att formalisera.'],
      ],
    },
  ],
  5: [
    {
      title: 'Håll ihop arbetsgraf, agenter och arbetsflöden',
      body: 'Gas City är en referens för hur arbetsuppgifter, agentroller, exekveringsmiljöer och arbetsflöden kan samordnas.',
      note: 'Agentmobben delar upp arbetet och lyfter oklarheter och konflikter till det mänskliga teamet.',
      rows: [
        ['Gas City · Gas Town · Beads · fspec', 'Orkestrering, arbetsorganisation, persistent arbetsgraf och specifikationsdrivna flöden.'],
        ['Claude Code · OpenAI Codex · OpenCode', 'Kodagenter för implementation och granskning.'],
        ['LangGraph · Microsoft Agent Framework', 'Programmerbara arbetsflöden för flera agenter.'],
        ['MCP · herdr · tmux', 'Verktygsåtkomst samt hantering och övervakning av sessioner.'],
      ],
    },
  ],
  6: [
    {
      title: 'Bygg korta vägar till trunk',
      body: 'Använd kortlivade arbetsgrenar, integrera tidigt och håll aktivering och leverans som egna beslut.',
      rows: [
        ['Git · Git worktree', 'Gemensam huvudlinje och tillfälliga, isolerade arbetsmiljöer.'],
        ['GitHub Actions · GitLab CI/CD', 'Automatisera byggen och verifiering.'],
        ['GitHub Merge Queue', 'Samordna samtidiga ändringar på väg in i huvudlinjen.'],
        ['Unleash · OpenFeature · LaunchDarkly · Flipt', 'Styr aktivering med feature flags. OpenFeature ger ett leverantörsoberoende gränssnitt.'],
      ],
    },
    {
      title: 'Två kontroller ger två olika besked',
      body: 'Integrationspolicyn anger vad som måste uppfyllas vid varje ändring. Produktverifieringen visar hur hela specifikationen förhåller sig till produkten i dag.',
      rows: [
        ['Obligatorisk integrationskontroll', 'Byggbarhet, säkerhetskrav, arkitekturregler och regressionsskydd.'],
        ['Fullständig produktverifiering', 'Hela specifikationen, inklusive framtida funktionalitet, kända brister och arbete som pågår.'],
      ],
    },
  ],
  7: [
    {
      title: 'Låt verifierade kontrakt bära parallellismen',
      body: 'Med Pact kan konsumenter och leverantörer verifiera gemensamma förväntningar medan de utvecklas oberoende.',
      rows: [
        ['OpenAPI · AsyncAPI', 'Beskriv synkrona API:er respektive händelsebaserade gränssnitt.'],
        ['Pact · JSON Schema · Protocol Buffers / Buf', 'Verifiera konsumentkontrakt, datastrukturer och ändringar i scheman.'],
        ['Structurizr · ArchUnit · EventCatalog', 'Kartlägg komponenter och händelser och kontrollera beroendegränser.'],
        ['WireMock · Testcontainers', 'Simulera externa beroenden och skapa reproducerbara testmiljöer.'],
      ],
    },
    {
      title: 'Utveckla eventkontrakten över tid',
      body: 'Med gemensamma eventkontrakt kan agentgrupper arbeta med egna komponenter och återskapa sina egna projektioner.',
      rows: [
        ['Axon Framework · KurrentDB', 'Möjliga byggstenar för event sourcing.'],
        ['Bakåtkompatibilitet', 'Låt befintliga konsumenter fortsätta fungera när kontraktet utvecklas.'],
        ['Replay-tester', 'Kontrollera att nya projektioner kan återskapas även från äldre event.'],
      ],
    },
  ],
  8: [
    {
      title: 'Gör projektkunskapen gemensam och sökbar',
      body: 'Låt AGENTS.md vara en ingång till kunskapen nära koden. Använd en gemensam domänordlista för att minska feltolkningar.',
      rows: [
        ['AGENTS.md · Markdown i Git · Beads', 'Gemensamma instruktioner, versionshanterad kunskap och persistent arbetskontext.'],
        ['MkDocs · Material for MkDocs · Backstage', 'Publicera dokumentation och hitta system och komponenter.'],
        ['Structurizr · Mermaid · PlantUML', 'Gemensamma, redigerbara arkitekturmodeller och diagram.'],
        ['MCP · Vale', 'Ge agenter tillgång till kunskapen och kontrollera språk och terminologi.'],
      ],
    },
    {
      title: 'Ge varje typ av kunskap en plats i Git',
      body: 'En tydlig katalogstruktur hjälper både människor och agenter att återfinna underlaget för ett beslut.',
      rows: [
        ['AGENTS.md · README.md', 'Orientering för agenter och produktöversikt.'],
        ['specifications/ · architecture/ · contracts/ · domain/', 'Beteende, arkitekturbeslut, komponentkontrakt och terminologi.'],
        ['policies/ · tests/ · src/ · .beads/', 'Styrregler, verifiering, implementation och arbetskontext.'],
      ],
    },
  ],
  9: [
    {
      title: 'Samla återkoppling från kod till användning',
      body: 'Låt observationer från produktion leda tillbaka till specifikationen. Agenter kan föreslå nya scenarier eller ADR som behöver omprövas.',
      rows: [
        ['GitHub Actions · Playwright · k6 · jqwik / Hypothesis', 'Verifiera ändringar, användarflöden, prestanda och generella egenskaper.'],
        ['OpenTelemetry · Prometheus · Grafana', 'Samla loggar, mätvärden och traces. Visualisera och larma.'],
        ['Sentry · PostHog', 'Se fel vid användning och följ upp produktutfall.'],
        ['Unleash', 'Aktivera gradvis och följ upp experiment.'],
      ],
    },
  ],
  10: [
    {
      title: 'Kombinera produktutfall och leveransförmåga',
      body: 'Följ upp användning, verifierade förmågor och leveransstabilitet för att förstå värdet av teamets arbete.',
      rows: [
        ['DORA · SPACE', 'Perspektiv på leveransförmåga, stabilitet och utvecklarproduktivitet.'],
        ['PostHog · specifikationsrapporter', 'Faktisk användning och verifierad funktionalitet.'],
        ['Grafana · OpenTelemetry', 'Sammanställ mätvärden och följ upp tekniskt beteende.'],
        ['Langfuse · agenternas exekveringsloggar', 'Följ kostnad, väntetid, omarbete och resursförbrukning.'],
      ],
    },
    {
      title: 'Välj mått som hjälper teamet att agera',
      body: 'Följ mått som visar var teamet väntar, om kvaliteten håller och om användarna får nytta av det som levereras.',
      rows: [
        ['Ledtid', 'Tid från specifikation till verifierad funktion, från beslut till integration och i väntan på mänskliga beslut.'],
        ['Kvalitet', 'Oavsiktliga regressioner och avvikelser från arkitekturbeslut.'],
        ['Avlastning', 'Agentkostnad per verifierad funktion och tid som människor lägger på granskning.'],
        ['Realiserat värde', 'Faktisk användning av levererad funktion.'],
      ],
    },
  ],
};
