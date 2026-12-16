# Agentic Mob Programming – Verktygsstöd

Detta dokument kompletterar modellens tio grundprinciper med möjliga verktyg och en tänkbar referensplattform. Verktygen ska stödja arbetssättet, inte diktera det. Öppna format, versionshantering, kommandoradsgränssnitt, maskinläsbara resultat och dokumentation nära koden prioriteras.

## 1. Små, självorganiserande team

| Verktyg | Användningsområde |
|---|---|
| Beads | Persistent arbetsgraf, beroenden och arbetsfördelning |
| GitHub Projects | Gemensam arbetsöversikt |
| Linear | Lättviktig produkt- och uppgiftshantering |
| Miro / Excalidraw | Gemensam problemlösning och modellering |
| JetBrains Code With Me | Gemensamt arbete i utvecklingsmiljön |
| VS Code Live Share | Gemensam kodning och granskning |

Beads är särskilt intressant eftersom arbetsuppgifter, beroenden och kontext kan överleva enskilda agentsessioner. För ett team på två till fyra personer bör man undvika ett omfattande separat processverktyg om specifikationen och arbetsgrafen redan fyller behovet.

## 2. En levande och verifierbar specifikation

Specifikationen ska fungera som mänskligt kommunikationsmedium, instruktion till agenter och exekverbart verifieringsunderlag.

| Verktyg | Format | Lämplighet |
|---|---|---|
| [Cucumber](https://cucumber.io/) | Gherkin | Etablerat ekosystem och tydlig beteendesemantik |
| [Gauge](https://gauge.org/) | Markdown | Kombination av dokumentation och verifiering |
| [fspec](https://github.com/sengac/fspec) | Gherkin | Kandidat för specifikationsdriven agentisk utveckling |
| [Concordion](https://concordion.org/) | Markdown / HTML | Läsbar, exekverbar dokumentation |
| [Reqnroll](https://reqnroll.net/) | Gherkin | BDD för .NET |
| [Karate](https://www.karatelabs.io/) | Gherkin-inspirerat | API-verifiering |
| [Robot Framework](https://robotframework.org/) | Nyckelordsbaserat | Acceptans- och systemtestning |
| [FitNesse](https://fitnesse.org/) | Wiki och tabeller | Datadrivna verksamhetsregler |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | Markdown | Specifikationsdrivet agentarbete; separat verifiering behövs |

### Gherkin kontra Gauge

Gherkin uttrycker skillnaden mellan förutsättningar, händelser och förväntat beteende:

```gherkin
Feature: Beställning
  Scenario: Godkänd beställning
    Given en registrerad kund
    When kunden gör en beställning
    Then bekräftas beställningen
```

Gauge ger större frihet att kombinera berättande text och exekverbara scenarier:

```markdown
# Beställning
## Godkänd beställning
* En registrerad kund
* Kunden gör en beställning
* Beställningen bekräftas
```

Gherkins striktare semantik kan vara en fördel för agenter. Gauge kan vara attraktivare för större sammanhängande specifikationsdokument. Båda stöder taggar och datadrivna specifikationer.

fspec förtjänar en närmare utvärdering eftersom det kombinerar specifikationer med arbetsuppgifter, beroenden, Example Mapping och agentiska arbetsflöden.

## 3. Synlig skillnad mellan önskat och faktiskt beteende

Verifieringsresultat ska utgöra underlag för produktbeslut, inte bara signalera att tester behöver åtgärdas.

| Verktyg | Användningsområde |
|---|---|
| Cucumber Reports | Resultat per funktion och scenario |
| Gauge HTML Reports | Specifikationer med exekveringsresultat |
| Allure Report | Sammanställning, historik och kategorisering |
| ReportPortal | Analys av misslyckade tester |
| Serenity BDD | Levande dokumentation och kravrelaterade resultat |
| Grafana | Historik och visualisering av verifierade förmågor |
| Open Policy Agent (OPA) | Maskinläsbara leveransregler |

### Exempel på produktstatus

| Status | Antal scenarier |
|---|---:|
| Verifierat beteende | 206 |
| Kända, accepterade avvikelser | 18 |
| Ännu ej implementerat | 13 |
| Leveransblockerande avvikelser | 3 |
| Totalt | 240 |

| Funktionalitet | Verifierade | Totalt |
|---|---:|---:|
| Kundhantering | 48 | 48 |
| Beställningar | 64 | 70 |
| Fakturering | 31 | 40 |
| Rapportering | 27 | 42 |
| Behörighet | 36 | 40 |

Siffrorna är illustrativa. Leveransbeslut baseras på avvikelsernas betydelse, inte andelen godkända scenarier. Även accepterade avvikelser bör fortsätta verifieras. Ett eget komplement till befintliga verktyg, eller en vidareutveckling av fspec, kan behövas.

## 4. Arkitekturstyrning genom levande beslut

| Verktyg | Användningsområde |
|---|---|
| [MADR](https://adr.github.io/madr/) | Standardiserad Markdownmall för ADR |
| [adr-tools](https://github.com/npryce/adr-tools) | ADR-hantering via CLI |
| Log4brains | Publicering och navigering av ADR |
| Structurizr | Versionshanterade C4-arkitekturmodeller |
| ArchUnit | Arkitekturregler i Java |
| Konsist | Arkitekturverifiering för Kotlin |
| dependency-cruiser | Beroenderegler i JavaScript och TypeScript |
| Open Policy Agent | Exekverbara styrregler |

Koppla arkitekturbeslut till både agentinstruktioner och automatiserade architecture fitness tests. Exempel: ett ADR som förbjuder komponenter att läsa andra komponenters interna datalager styr implementationen och verifieras automatiskt där det är möjligt.

Agenter får föreslå ersättande ADR, men ska inte godtyckligt frångå etablerade beslut. **ADR blir för arkitekturen vad Gherkin blir för funktionaliteten**, med kompletterande verifiering där beslut kan formaliseras.

## 5. Agentmobben som gemensam implementationsresurs

| Verktyg | Användningsområde |
|---|---|
| [Gas City](https://gascity.com/) | Multiagentorkestrering och arbetsflöden |
| Gas Town | Agentisk arbetsorganisation |
| Beads | Persistent arbetsgraf och beroenden |
| fspec | Specifikationsdriven agentorkestrering |
| Claude Code | Implementerande och granskande agent |
| OpenAI Codex | Implementerande och granskande agent |
| OpenCode | Modelloberoende kodagent |
| LangGraph | Egna agentiska arbetsflöden |
| Microsoft Agent Framework | Programmerbar multiagentorkestrering |
| MCP | Gemensamt gränssnitt till verktyg och informationskällor |
| herdr / tmux | Hantering och övervakning av agentsessioner |

Gas City är intressant som referens för separation av arbetsuppgifter, agentroller, exekveringsmiljöer och arbetsflöden. Den mänskliga mobben bör dock förbli aktiv, inte enbart lämna beställningar till en autonom fabrik. Agentmobben delar upp arbetet men eskalerar oklarheter och konflikter till människorna.

## 6. Trunkbaserad utveckling och kontinuerlig integration

| Verktyg | Användningsområde |
|---|---|
| Git | Gemensam versionshanterad huvudlinje |
| Git worktree | Tillfälliga, isolerade arbetsmiljöer |
| GitHub Actions | Kontinuerlig integration och verifiering |
| GitHub Merge Queue | Koordinering av samtidiga integrationer |
| GitLab CI/CD | Alternativ för integration och leverans |
| [Unleash](https://www.getunleash.io/) | Feature flags med möjlighet till egen drift |
| [OpenFeature](https://openfeature.dev/) | Leverantörsoberoende feature flag-gränssnitt |
| LaunchDarkly | Kommersiell feature flag-hantering |
| Flipt | Alternativ för feature flags |

Git worktrees är förenliga med trunkbaserad utveckling om arbetsgrenarna är kortlivade. Integrera tidigt och skilj integration, aktivering och leverans åt.

| Obligatorisk integrationskontroll | Fullständig produktverifiering |
|---|---|
| Byggbarhet | Hela den levande specifikationen |
| Säkerhetskrav | Framtida funktionalitet |
| Arkitekturregler | Kända brister |
| Skydd mot regressioner | Funktionalitet under utveckling |
| Måste uppfylla integrationspolicyn | Informerar produktbeslut |

En röd acceptansspecifikation behöver inte innebära en röd integrationspipeline.

## 7. Arkitektur som möjliggör parallellt arbete

| Verktyg | Användningsområde |
|---|---|
| [AsyncAPI](https://www.asyncapi.com/) | Händelsebaserade gränssnitt |
| OpenAPI | Synkrona API-kontrakt |
| [Pact](https://pact.io/) | Automatiserad kontraktsverifiering |
| JSON Schema | Validering av datastrukturer och event |
| Protocol Buffers / Buf | Scheman och inkompatibilitetskontroll |
| Structurizr | Gemensam arkitekturmodell |
| ArchUnit | Komponentgränser och beroenden |
| WireMock | Simulering av externa beroenden |
| Testcontainers | Isolerade, reproducerbara testmiljöer |
| EventCatalog | Dokumentation av domäner, event och tjänster |
| Axon Framework / KurrentDB | Möjliga implementationer av event sourcing |

Pact kan låta konsumenter och leverantörer utvecklas oberoende med verifierade kontrakt. Stabila event, event sourcing och återskapningsbara in-memory-projektioner kan minska integrationsberoenden och behovet av datamigreringar. Eventkontrakt måste dock också kunna utvecklas: bakåtkompatibilitet, replay-tester och hantering av äldre event är viktiga.

```mermaid
flowchart TD
  C[Gemensamma verifierbara kontrakt] --> A[Agentgrupp A: komponent A]
  C --> B[Agentgrupp B: komponent B]
  C --> D[Agentgrupp C: komponent C]
  A --> PA[Egen projektion]
  B --> PB[Egen projektion]
  D --> PD[Egen projektion]
```

## 8. Kollektivt ägande och gemensam förståelse

| Verktyg | Användningsområde |
|---|---|
| [AGENTS.md](https://agents.md/) | Gemensamma agentinstruktioner |
| Markdown i Git | Versionshanterad projektkunskap |
| MkDocs / Material for MkDocs | Dokumentationsportal |
| Backstage | System- och komponentkatalog |
| Structurizr | Gemensam arkitekturförståelse |
| Beads | Persistent arbetskontext |
| MCP | Tillgängliggöra gemensam kunskap |
| Mermaid / PlantUML | Redigerbara textbaserade diagram |
| Vale | Språk- och terminologikontroll |

AGENTS.md bör vara en ingång till projektkunskapen, inte duplicera all kunskap.

### Tänkbar repositorystruktur

```text
AGENTS.md         # Agenternas orientering
README.md         # Produktens syfte och översikt
specifications/   # Levande beteendespecifikation
architecture/     # ADR och arkitekturmodeller
contracts/        # Gemensamma komponentkontrakt
domain/           # Domänmodell och terminologi
policies/         # Integrations- och leveransregler
tests/            # Verifieringsimplementation
src/              # Produktimplementation
.beads/           # Agentmobbens arbetskontext
```

Projektkunskap ska inte låsas in i enskilda agentsessioner. En gemensam domänordlista, ett ubiquitous language från DDD, minskar risken för feltolkningar.

## 9. Kontinuerlig återkoppling och anpassning

| Verktyg | Användningsområde |
|---|---|
| GitHub Actions | Automatisk återkoppling efter förändringar |
| OpenTelemetry | Loggar, mätvärden och traces |
| Grafana | Återkoppling från utveckling och produktion |
| Prometheus | Mätvärden och larm |
| Sentry | Fel vid faktisk användning |
| PostHog | Produktanalys och användarbeteenden |
| Unleash | Gradvis aktivering och experiment |
| Playwright | Verifiering av användarflöden |
| k6 | Prestandaverifiering |
| jqwik / Hypothesis | Egenskapsbaserad testning |

Återkopplingen ska även visa när själva specifikationen är otillräcklig eller felaktig. Agenter kan analysera produktionsfel, föreslå nya eller förändrade scenarier och identifiera ADR som behöver omprövas.

```mermaid
flowchart LR
  S[Specifikation] --> I[Implementation] --> V[Verifiering] --> U[Användning] --> S
```

## 10. Produktvärde framför produktionsvolym

| Verktyg eller ramverk | Användningsområde |
|---|---|
| DORA | Leveransförmåga och stabilitet |
| SPACE | Utvecklarproduktivitet ur flera perspektiv |
| PostHog | Faktisk användning och produktutfall |
| Grafana | Sammanställning av mätvärden |
| OpenTelemetry | Teknisk observation |
| Langfuse | Observation och kostnadsanalys av agentarbete |
| Agenternas exekveringsloggar | Väntetider, omarbete och resursförbrukning |
| Specifikationsrapporter | Verifierad funktionalitet |

### Föreslagna mätvärden

| Mätvärde | Vad det visar |
|---|---|
| Tid från specifikation till verifierad funktion | Total utvecklingsledtid |
| Väntetid på mänskliga beslut | Beslutsflaskhalsar |
| Tid från beslut till integration | Agentmobbens effektivitet |
| Oavsiktliga regressioner | Bevarande av befintlig funktionalitet |
| Arkitekturavvikelser | Efterlevnad av gemensamma ramar |
| Agentkostnad per verifierad funktion | Ekonomisk effektivitet |
| Mänsklig granskningstid | Faktisk avlastning |
| Faktisk användning av levererad funktion | Realiserat produktvärde |

Antal kodrader, commits, agenter och avslutade uppgifter bör inte vara primära framgångsmått. Även antal godkända scenarier kan vara missvisande när specifikationens omfattning och granularitet förändras.

---

## En tänkbar referensplattform

```mermaid
flowchart TD
  H[Mänsklig mobb: 2–4 personer] <--> S[Specifikation: Gherkin / Gauge]
  H <--> A[Arkitektur: ADR / Structurizr]
  H <--> C[Kontrakt: AsyncAPI / Pact]
  S <--> O[Agentorkestrering: Gas City + Beads / fspec]
  A <--> O
  C <--> O
  O --> N[Analysagenter]
  O --> I[Implementationsagenter]
  O --> V[Verifieringsagenter]
  N --> T[Gemensam trunk: Git / Worktrees / Merge Queue / CI]
  I --> T
  V --> T
  T --> Q[Verifiering: Cucumber / Gauge / ArchUnit / Pact / OPA]
  T --> D[Leverans: Unleash / OpenFeature]
  Q --> F[Produktstatus och återkoppling]
  D --> F
  F --> H
```

Plattformen är en experimentell utgångspunkt, huvudsakligen baserad på öppna format och utbytbara komponenter.

## Vilka delar behöver utvecklas själva?

| Område | Bedömd tillgång till verktygsstöd |
|---|---|
| Exekverbara specifikationer | God |
| ADR-hantering | God |
| Arkitekturverifiering | God |
| Trunkbaserad utveckling | God |
| Feature flags | God |
| Kontraktsverifiering | God |
| Multiagentorkestrering | Under snabb utveckling |
| Gemensam mänsklig och agentisk arbetsmiljö | Begränsad |
| Specifikationsbaserade leveransbeslut | Begränsad |
| Koppling mellan specifikation, ADR och agentarbete | Begränsad |
| Kontinuerlig kurering av hela produktspecifikationen | Begränsad |

Fyra potentiella utvecklingsområden:

- **Product Capability Dashboard:** visar vilka delar av produktspecifikationen som faktiskt är uppfyllda.
- **Release Policy Engine:** avgör levererbarhet utifrån avvikelsernas betydelse, inte bara testresultat.
- **ADR Governance:** gör arkitekturbeslut tillgängliga och i möjligaste mån verifierbara för agentmobben.
- **Specification-driven Orchestration:** härleder arbetsuppgifter från skillnaden mellan önskat och faktiskt beteende.

## fspec, Gas City eller Spec Kit?

| Egenskap | fspec | Gas City + Beads | Spec Kit |
|---|---|---|---|
| Specifikationsdrivet arbete | Centralt | Kräver anpassning | Centralt |
| Gherkin | Inbyggt stöd | Extern integration | Kräver integration |
| Multiagentorkestrering | Inbyggt stöd enligt tidigare bedömning | Central funktion | Kan byggas genom arbetsflöden |
| Persistent arbetsgraf | Arbetsenheter och beroenden | Central funktion | Uppgiftsartefakter och arbetsflöden |
| Anpassningsbar process | Ja | Ja | Ja |
| Arkitekturstyrning enligt modellen | Behöver utvärderas | Behöver konfigureras | Behöver anpassas |
| Accepterade specifikationsavvikelser | Behöver utvärderas | Kräver egen policy | Kräver egen policy |

Börja med att undersöka fspec som grund för specifikationshantering och Gas City som referens för agentorkestrering. De behöver inte nödvändigtvis användas tillsammans.

## Slutsats: fyra informationsmängder som styr agentmobben

```mermaid
flowchart TD
  S[Specifikation: önskat beteende] --> M[Agentmobben]
  A[Arkitekturbeslut: gemensamma ramar] --> M
  V[Verifieringsresultat: faktiskt beteende] --> M
  P[Produktprioriteringar: viktigaste avvikelser] --> M
  M --> W[Härleder, fördelar, utför och verifierar arbete]
```

Den traditionella produktbackloggen skulle till stor del kunna bli en **härledd vy av den levande specifikationen, verifieringsresultaten och teamets prioriteringar**, snarare än en separat informationsmängd som måste underhållas manuellt.

## Avgränsningar

Detta är en preliminär verktygskartläggning, inte resultatet av praktiska integrationstester. Verktygens licenser, aktuella underhållsstatus och exakta integrationsmöjligheter har inte detaljverifierats. Teamstorleken och referensplattformen är hypoteser för experiment. Verktygen är förslag, inte obligatoriska delar av utvecklingsmodellen.
