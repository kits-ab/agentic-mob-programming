# Agentic Mob Programming – avgränsningar och medvetna utelämnanden

Det är viktigt att även beskriva vad modellen **inte föreskriver**. Annars finns risken att man successivt återinför traditionella arbetssätt utan att ifrågasätta om de fortfarande fyller en funktion.

## Klassificering

- **Överflödigt** – behovet tillgodoses på annat sätt.
- **Inte föreskrivet** – får användas, men är inte en grundläggande del av modellen.
- **Medvetet undviket** – motverkar en eller flera av grundprinciperna.
- **Utanför scope** – hanteras på en annan organisatorisk eller teknisk nivå.
- **Inte utrett** – frågan behöver undersökas ytterligare.

## 1. Projekt- och ärendehantering

| Traditionellt arbetssätt | Bedömning | Motivering |
|---|---|---|
| Separat ärendehanteringssystem | Överflödigt internt | Specifikation, verifieringsresultat och prioriteringar kan tillsammans utgöra underlag för arbetsfördelning. |
| Manuellt underhållen produktbacklogg | Överflödigt | Backloggen kan till stor del härledas från skillnaden mellan önskat och faktiskt produktbeteende. |
| Sprintbacklogg | Överflödigt | Arbete prioriteras kontinuerligt. |
| Epics och user stories | Inte föreskrivet | Funktionella mål och beteendespecifikationer kan fylla motsvarande funktion. |
| Story points | Medvetet undviket | Historiska uppskattningar av mänskligt implementationsarbete blir mindre relevanta. |
| Planning poker | Överflödigt | Kostnad, risk och komplexitet kan bedömas när det behövs. |
| Velocity | Medvetet undviket | Mäter arbetsproduktion snarare än produktvärde. |
| Burndown charts | Överflödigt | Verifierad funktionalitet ger en mer direkt bild av produktens tillstånd. |
| Individuell tilldelning av utvecklingsuppgifter | Medvetet undviket | Teamet äger arbetet kollektivt och agentmobben fördelar implementationsarbetet. |
| Långsiktig leveransplanering | Inte utrett | Externa åtaganden och beroenden kan fortfarande kräva prognoser. |

Ett externt ärendehanteringssystem kan fortfarande behövas för kundsupport, incidenter och kommunikation med andra organisationer. Agentmobben har fortfarande arbetsuppgifter, men dessa är huvudsakligen härledda och operativa, inte en separat manuellt underhållen kravbild.

## 2. Roller och teamorganisation

| Traditionellt arbetssätt | Bedömning | Motivering |
|---|---|---|
| Scrum Master | Inte föreskrivet | Teamet ansvarar gemensamt för sitt arbetssätt och sin förbättringsförmåga. |
| Dedikerad Product Owner | Inte föreskrivet | Produktansvar behövs, men behöver inte motsvara en separat heltidsroll. |
| Business Analyst | Inte föreskrivet | Analys och specifikation sker gemensamt med stöd av agenter. |
| Separat testteam | Medvetet undviket inom teamet | Verifiering är en integrerad del av produktutvecklingen. |
| Dedikerad testare | Inte föreskrivet | Testkompetens behövs, men behöver inte vara en separat roll. |
| Teamarkitekt | Inte föreskrivet | Arkitektur ägs kollektivt och styrs genom dokumenterade beslut. |
| Individuellt komponentägarskap | Medvetet undviket | Skapar kunskapssilos och begränsar kollektivt ansvar. |
| Projektledare | Utanför scope | Kan behövas för externa åtaganden, ekonomi och organisatorisk koordinering. |
| Separat UX-team | Inte utrett | Behovet av användarstudier, designkompetens och samarbete med specialister kvarstår. |
| Skalning till flera team | Inte utrett | Modellen fokuserar initialt på det enskilda produktteamet. |

**En roll kan försvinna utan att dess ansvar försvinner.** Produktprioritering, arkitekturkompetens och kvalitetsarbete behövs fortfarande.

## 3. Ceremonier och arbetsprocess

| Traditionellt arbetssätt | Bedömning | Motivering |
|---|---|---|
| Sprintar | Inte föreskrivet | Kontinuerligt arbete och kontinuerlig prioritering är grundmodellen. |
| Daily standup | Potentiellt överflödigt | En mänsklig mobb har redan kontinuerlig kommunikation och gemensam arbetskontext. |
| Sprint planning | Överflödigt | Prioriteringar förändras när ny information blir tillgänglig. |
| Backlog refinement | Överflödigt som separat aktivitet | Ersätts av kontinuerlig kurering av specifikationen. |
| Sprint review | Inte föreskrivet | Produkten kan verifieras och demonstreras kontinuerligt. |
| Retrospektiv | Inte föreskrivet | Kontinuerlig förbättring är viktig, men kräver inte en viss ceremoni. |
| Definition of Ready | Inte föreskrivet | Agentmobben kan själv identifiera oklarheter och saknade förutsättningar. |
| Definition of Done | Delvis ersatt | Verifieringsresultat, arkitekturregler och leveranspolicy ger mer konkreta kriterier. |
| PI Planning och liknande | Utanför scope | Hanterar huvudsakligen koordinering på större organisatorisk nivå. |
| Fasta utvecklingsfaser | Medvetet undviket | Analys, design, implementation och verifiering kan överlappa. |

Modellen är inte emot möten. Ett möte ska ha ett konkret syfte snarare än genomföras för att metodiken föreskriver det.

## 4. Kravhantering och kvalitetssäkring

| Traditionellt arbetssätt | Bedömning | Motivering |
|---|---|---|
| Separat kravdatabas | Potentiellt överflödigt | Den levande specifikationen utgör den gemensamma funktionella kravbilden. |
| Statiska kravdokument | Medvetet undviket | Kravbilden utvecklas kontinuerligt tillsammans med produkten. |
| Separata manuella testfall för redan specificerat beteende | Överflödigt | Duplicerar information och riskerar att komma ur synk. |
| Krav på att alla acceptanstester alltid är gröna | Medvetet undviket | Kända avvikelser kan accepteras genom medvetna produktbeslut. |
| Permanent växande testsvit | Medvetet undviket | Specifikationen och testsviten behöver kureras, förenklas och omprövas. |
| Kodtäckningsmål | Inte föreskrivet | Kodtäckning är ett diagnostiskt hjälpmedel, inte ett självständigt kvalitetsmått. |
| Testpyramiden | Inte föreskrivet | Verifieringens struktur anpassas efter produkten och arkitekturen. |
| TDD | Inte föreskrivet | Kan vara en lämplig arbetsteknik för agenter och människor. |
| Manuella regressionstester | Medvetet undviket där automatisering är rimlig | Långsamma återkopplingscykler begränsar agentmobbens effektivitet. |
| Explorativ testning | Inte utrett | Viktigt för att upptäcka problem som specifikationen ännu inte beskriver. |
| Oberoende acceptanstestning | Inte utrett | Kan vara nödvändigt för att undvika att agenter verifierar sina egna felaktiga antaganden. |
| Formell kravspårbarhet | Utanför scope | Kan krävas i reglerade verksamheter och säkerhetskritiska system. |

Oberoende verifiering förtjänar ytterligare uppmärksamhet. En agent som har missförstått ett krav kan annars både implementera det felaktigt och skriva ett test som bekräftar den felaktiga implementationen.

## 5. Arkitektur och datahantering

Här finns traditionella teknikval som inte är metodiker i sig, men som påverkar hur effektivt agentmobben kan arbeta.

| Traditionellt arbetssätt eller teknikval | Bedömning | Motivering |
|---|---|---|
| Gemensam relationsdatabas för alla komponenter | Medvetet undviket som standard | Skapar implicit koppling mellan komponenter och behov av koordinerade schemaändringar. |
| Centralt gemensamt databasschema | Medvetet undviket som standard | Försvårar självständig och parallell utveckling. |
| Omfattande databasmigreringar | Försöker minimera | Återskapningsbara projektioner och tydligt dataägarskap kan minska behovet. |
| Centraliserad domänmodell för hela systemet | Medvetet undviket | Riskerar att skapa stark koppling mellan annars självständiga komponenter. |
| Mikroservicearkitektur | Inte föreskrivet | Logisk självständighet kräver inte separata driftsenheter. |
| Monolitisk driftsättning | Inte föreskrivet | En modulär monolit kan vara fullt förenlig med modellen. |
| Event sourcing | Inte föreskrivet, lovande | Kan stödja stabila kontrakt, självständigt dataägarskap och återskapningsbart tillstånd. |
| CQRS | Inte föreskrivet | Kan underlätta separation mellan beteende och dataprojektioner. |
| In-memory-databaser | Inte föreskrivet, lovande | Kan minska migrationsbehovet om tillståndet kan återskapas från beständiga data. |
| Centralt arkitekturråd | Utanför scope | Organisationen kan ha övergripande arkitekturkrav som teamet måste respektera. |
| Omfattande initial systemdesign | Medvetet undviket | Arkitekturen utvecklas kontinuerligt genom dokumenterade beslut. |
| Hantering av distribuerade transaktioner | Inte utrett | Självständigt dataägarskap kan introducera nya konsistensproblem. |
| Migrering av befintliga legacy-system | Inte utrett | Befintliga beroenden kan kraftigt begränsa agentmobbens handlingsfrihet. |

### Gemensam relationsdatabas kontra självständigt dataägarskap

```mermaid
flowchart TD
  A[Komponent A] --> D[Gemensam databas]
  B[Komponent B] --> D
  C[Komponent C] --> D
  D --> S[Gemensamt schema och migreringar]
```

Ändringar i datamodellen riskerar att påverka flera arbetsströmmar samtidigt.

```mermaid
flowchart TD
  K[Stabila, verifierbara kontrakt] --- A[Komponent A]
  K --- B[Komponent B]
  K --- C[Komponent C]
  A --> DA[Eget tillstånd och datamodell]
  B --> DB[Eget tillstånd och datamodell]
  C --> DC[Eget tillstånd och datamodell]
```

Interna förändringar kan genomföras självständigt så länge kontrakten respekteras.

Det är inte relationsdatabasen som är problemet, utan **delat ägande av muterbart tillstånd och implicita beroenden**. Flera komponenter kan använda samma fysiska databasserver men ha separata datamodeller och tydligt dataägarskap.

## 6. Versionshantering och leverans

| Traditionellt arbetssätt | Bedömning | Motivering |
|---|---|---|
| GitFlow | Medvetet undviket | Långlivade grenar fördröjer integration och gemensam återkoppling. |
| Långlivade feature branches | Medvetet undviket | Agentmobben behöver arbeta utifrån en så aktuell gemensam kodbas som möjligt. |
| Separat develop-branch | Överflödigt | Trunk är den gemensamma integrationspunkten. |
| Release branches | Inte föreskrivet | Kan behövas när äldre produktversioner måste underhållas. |
| Obligatorisk manuell granskning av varje kodändring | Inte föreskrivet | Granskning bör anpassas efter förändringens risk och verifierbarhet. |
| Stora periodiska kodgranskningar | Medvetet undviket | Skapar köer och fördröjer återkoppling. |
| Code freeze | Medvetet undviket som normalförfarande | Kontinuerlig integration och isolering av ofärdig funktionalitet ska minska behovet. |
| Stora samordnade releaser | Medvetet undviket | Integration, driftsättning och aktivering separeras. |
| Manuell releasehantering | Inte föreskrivet | Leverans bör i möjligaste mån vara reproducerbar och automatiserad. |
| Parallellt underhåll av flera produktversioner | Inte utrett | Kan medföra särskilda krav på versionshantering och agentorkestrering. |
| Permanent feature flag-skuld | Medvetet undviket | Inaktuella flaggor och alternativa kodvägar behöver kontinuerligt avvecklas. |

## 7. Styrning av människor och agenter

| Traditionellt arbetssätt | Bedömning | Motivering |
|---|---|---|
| En personlig kodagent per utvecklare | Medvetet undviket som huvudmodell | Agentkapaciteten betraktas som en gemensam resurs. |
| Individuell prestationsmätning | Medvetet undviket | Motverkar kollektivt ägande och optimering av teamets resultat. |
| Resursallokering baserad på utvecklartimmar | Inte föreskrivet | Mänsklig tid och agentkapacitet är olika typer av resurser. |
| Detaljstyrning av implementationsuppgifter | Medvetet undviket | Agenter ska kunna agera självständigt inom givna ramar. |
| Fast organisatorisk hierarki mellan agenter | Inte föreskrivet | Agentmobbens struktur anpassas efter uppgiften. |
| Maximalt autonom agentisk utveckling | Medvetet undviket som självändamål | Människorna behåller ansvar för produktens riktning och konsekvenser. |
| Gemensamt agentminne utanför versionshanterad kunskap | Inte utrett | Kan vara användbart, men riskerar att skapa en osynlig och inkonsekvent kunskapsbas. |
| Agenternas behörighetsmodell | Inte utrett | Kräver regler för åtkomst, befogenheter och ansvar. |
| Budgetstyrning av agentarbete | Inte utrett | Agentmobben kan förbruka betydande resurser utan att skapa motsvarande värde. |
| Hantering av motstridiga agentbeslut | Inte utrett | Det behövs mekanismer för konfliktlösning och eskalering. |

## 8. Organisation, drift och affärsverksamhet

Följande områden är huvudsakligen utanför utvecklingsmodellens nuvarande scope. Det betyder inte att de är oviktiga eller att de ska avskaffas.

| Område | Bedömning | Motivering |
|---|---|---|
| Portföljstyrning | Utanför scope | Prioritering mellan olika produkter och investeringar. |
| Ekonomistyrning | Utanför scope | Budget, finansiering och lönsamhetskrav. |
| HR och personalutveckling | Utanför scope | Organisationens ansvar för sina medarbetare. |
| Kundsupport | Utanför scope | Kan däremot ge direkt återkoppling till specifikationen. |
| Incidenthantering | Utanför scope | Operativ process som måste samverka med utvecklingsteamet. |
| ITIL och tjänstehantering | Utanför scope | Hanterar ett bredare operativt ansvar. |
| SLA och kundavtal | Utanför scope | Externa åtaganden som kan påverka leveranspolicyn. |
| ISO 27001 och regulatorisk efterlevnad | Utanför scope | Externa krav som måste respekteras oavsett utvecklingsmodell. |
| Formell change management | Utanför scope | Kan vara obligatoriskt i vissa organisationer. |
| Oberoende säkerhetsgranskning | Utanför scope | Ska inte ersättas enbart av agentmobbens egen verifiering. |
| Infrastrukturplattform | Inte föreskrivet | Modellen ska vara oberoende av molnleverantör och driftsmiljö. |
| Val av programmeringsspråk | Inte föreskrivet | Hanteras genom produktens arkitekturbeslut. |

## 9. Vilka traditionella artefakter ersätts?

| Traditionell artefakt | Ersätts helt eller delvis av |
|---|---|
| Kravdokument | Levande specifikation |
| Produktbacklogg | Specifikation + avvikelser + prioriteringar |
| Testfallsdatabas | Exekverbar specifikation och kompletterande verifiering |
| Statusrapport | Aktuella verifieringsresultat |
| Arkitekturdokument | ADR + arkitekturmodeller + verifierbara kontrakt |
| Sprintbacklogg | Agentmobbens aktuella arbetsgraf |
| Definition of Done | Integrations- och leveranspolicy |
| Individuell arbetsplan | Gemensamma produktmål |
| Releaseplan | Prioriteringar + verifierad produktstatus |
| Kunskapsöverföringsdokument | Gemensam, versionshanterad projektkunskap |

```mermaid
flowchart LR
  subgraph T[Separata artefakter]
    K[Kravdokument]
    B[Backlogg]
    F[Testfallsdatabas]
    S[Statusrapporter]
    A[Arkitekturdokument]
    R[Releaseplan]
  end
  T --> G[Gemensamma auktoritativa källor]
  G --> LS[Levande specifikation]
  G --> ADR[Arkitekturbeslut]
  G --> V[Verifieringsresultat]
  G --> P[Produktprioriteringar]
```

Mindre duplicerad information innebär mindre administration och färre möjligheter till inkonsekvens. Traditionella rapporter och vyer kan fortfarande finnas, men ska i möjligaste mån genereras från de auktoritativa informationskällorna snarare än underhållas separat.

## 10. Öppna forsknings- och utvecklingsfrågor

| Fråga | Betydelse |
|---|---|
| Optimal teamstorlek | Hur många människor behövs för kompetensbredd och beslutsförmåga? |
| Optimal agentparallellism | När börjar integrations- och granskningskostnader överstiga vinsterna? |
| Specifikationens kurering | Hur förhindrar vi att den blir ohanterligt stor eller inkonsekvent? |
| Oberoende verifiering | Hur upptäcker vi gemensamma felaktiga antaganden hos agenter? |
| Specifikationens granularitet | Hur detaljerad behöver den vara för att ge handlingsfrihet utan tvetydighet? |
| Konflikthantering | Hur hanteras motstridiga krav, ADR:er och agentbeslut? |
| Mänsklig systemförståelse | Hur behåller teamet förmågan att förstå systemet när agenter producerar merparten av koden? |
| Teknisk skuld | Hur identifieras, prioriteras och verifieras icke-funktionella förbättringar? |
| Agenternas säkerhet | Hur begränsas behörigheter, dataåtkomst och skadliga förändringar? |
| Ekonomisk effektivitet | Hur optimeras agentkostnad mot faktisk produktnytta? |
| Skalning till flera team | Hur koordineras flera självständiga mänskliga mobbar? |
| Legacy-system | Hur införs modellen i en befintlig, starkt kopplad arkitektur? |
| Reglerade verksamheter | Hur kombineras modellen med formella krav på spårbarhet och oberoende kontroll? |
| Kompetensutveckling | Hur utvecklar mindre erfarna människor teknisk kompetens när agenter utför implementationen? |
| Långsiktig produktförvaltning | Fungerar modellen lika bra för förvaltning som för nyutveckling? |

## Förslag till kompletterande grundprincip

### 11. Minimal nödvändig administration och informationsduplicering

Varje process, roll, informationsmängd och administrativ aktivitet ska motiveras utifrån det behov den tillgodoser, inte utifrån att den traditionellt ingår i en etablerad utvecklingsmetodik.

Information ska i möjligaste mån ha en auktoritativ källa. Rapporter, arbetsuppgifter och beslutsunderlag ska härledas från befintlig information snarare än underhållas parallellt.

Ansvar och nödvändiga förmågor ska bevaras även när traditionella roller, artefakter och ceremonier tas bort.

Arbetssätt och tekniska lösningar som inte är nödvändiga för modellens grundprinciper ska inte föreskrivas.

När ett nytt behov uppstår ska teamet välja den enklaste lösning som tillgodoser behovet utan att skapa onödig samordning, informationsduplicering eller administrativ belastning.

## Sammanfattande ställningstagande

Agentic Mob Programming bör inte vara en heltäckande metodik som försöker föreskriva allt från programmering till företagsledning. Den bör vara en sammanhängande uppsättning principer för hur människor och agenter tillsammans utvecklar och förvaltar en produkt. Den ska vara **minimal men utbyggbar**.

Genomgången innehåller föreslagna ställningstaganden som inte uttryckligen har beslutats tidigare, bland annat kring Scrumroller, kodgranskning, estimat och vissa kvalitetssäkringsmetoder. De bör betraktas som diskussionsunderlag, inte fastställda delar av modellen.

Event sourcing, in-memory-databaser och andra specifika arkitekturmönster bör inte göras obligatoriska. Det grundläggande är deras bakomliggande syfte: självständighet, verifierbarhet, begränsade beroenden och låg koordinationskostnad.

**Behåll behovet, ifrågasätt lösningen och eliminera det överflödiga.**
