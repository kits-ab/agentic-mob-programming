import { limitationSlides } from './limitation-slides.js';
import { toolsByPoint } from './tool-slides.js';

export const slides = [
  {
    label: 'Grundläggande principer',
    title: 'Agentic Mob Programming',
    body: 'När agenter ökar implementationskapaciteten får förståelse, beslut, specifikation, arkitektur och verifiering större betydelse.',
    rows: [
      ['Människor', 'Äger avsikten och besluten'],
      ['Agenter', 'Agerar inom gemensamma ramar'],
      ['Verifiering', 'Visar vad produkten faktiskt gör'],
    ],
  },
  {
    label: 'Små, självorganiserande team',
    title: 'Samla de perspektiv produkten behöver',
    body: 'Ett litet team med kompletterande och överlappande kompetenser tar gemensamt ansvar för produkten och dess tekniska utveckling.',
    note: 'Två till fyra personer är en hypotes. Perspektiv, kontinuitet och beslutsförmåga avgör storleken.',
    rows: [
      ['Perspektiv', 'Se problemet ur flera vinklar'],
      ['Kontinuitet', 'Dela kunskap och täck upp för varandra'],
      ['Beslutsförmåga', 'Prioritera och ta ansvar tillsammans'],
    ],
  },
  {
    label: 'En levande och verifierbar specifikation',
    title: 'Beskriv beteendet så att det kan verifieras',
    body: 'Människor och agenter underhåller en gemensam, begriplig specifikation som beskriver vad produkten ska göra och går att verifiera automatiskt.',
    note: 'Specifikationen utvecklas när teamet lär sig mer om verksamheten och produktens behov.',
    cucumber: `Feature: Visa orderstatus

  Scenario: Kunden ser att ordern har skickats
    Given att kundens order har skickats
    When kunden öppnar ordern
    Then visas statusen "Skickad"`,
  },
  {
    label: 'Skillnaden mellan önskat och faktiskt beteende',
    title: 'Gör gapet synligt',
    body: 'Specifikationen kan omfatta beteenden som saknas eller bara fungerar delvis. Verifieringen visar vilka beteenden produkten uppfyller i dag.',
    note: 'Teamet avgör vilka kända avvikelser som är acceptabla inför en leverans.',
    requirements: [
      ['Kunden ser att ordern har skickats', 'verified'],
      ['Orderbekräftelsen skickas via e-post', 'regression'],
      ['Kunden kan ladda ner kvittot som PDF', 'accepted'],
      ['Kunden kan ändra leveransadress före utskick', 'pending'],
    ],
  },
  {
    label: 'Arkitekturstyrning genom levande beslut',
    title: 'Dokumentera besluten som formar systemet',
    body: 'Architecture Decision Records (ADR) fångar betydelsefulla tekniska beslut. Tillsammans med specifikationen ger de människor och agenter ramar att agera inom.',
    note: 'Agenter kan upptäcka problem och föreslå ändringar. Teamet omprövar besluten när förutsättningarna ändras.',
    rows: [
      ['Beslut', 'Dokumentera vägvalet och skälen'],
      ['Tillämpning', 'Använd beslutet i det dagliga arbetet'],
      ['Omprövning', 'Uppdatera det när ny kunskap motiverar det'],
    ],
  },
  {
    label: 'Agentmobben som gemensam resurs',
    title: 'Fördela agenternas arbete efter uppgiften',
    body: 'Teamet använder agenterna gemensamt. De kan arbeta parallellt eller samarbeta kring ett problem, med olika ansvarsområden och perspektiv.',
    note: 'Människorna ansvarar för produktens riktning, kvalitet och konsekvenser.',
    rows: [
      ['Analysera', 'Förstå problemet och dela upp arbetet'],
      ['Implementera', 'Bygg i parallell eller tillsammans'],
      ['Verifiera och granska', 'Kontrollera resultatet och föreslå förbättringar'],
    ],
  },
  {
    label: 'Trunkbaserad utveckling',
    title: 'Integrera ofta på en gemensam huvudlinje',
    body: 'Korta grenar och kontinuerlig verifiering minskar integrationsproblem och ger teamet snabb återkoppling från en aktuell, gemensam kodbas.',
    note: 'Ofärdig funktionalitet kan integreras innan den blir tillgänglig för användarna.',
    rows: [
      ['Integrera', 'För in ändringen i huvudlinjen'],
      ['Aktivera', 'Gör beteendet tillgängligt när det är redo'],
      ['Leverera', 'Bestäm när ändringen når användarna'],
    ],
  },
  {
    label: 'Arkitektur för parallellt arbete',
    title: 'Skapa gränser som agenter kan arbeta inom',
    body: 'Tydliga ansvarsgränser, stabila kontrakt och begränsad koppling låter flera agenter göra ändringar samtidigt med mindre samordning.',
    note: 'Bedöm arkitekturen också utifrån hur väl den stödjer kontinuerlig förändring.',
    rows: [
      ['Ansvarsgräns', 'Var hör ändringen hemma?'],
      ['Kontrakt', 'Vad kan andra delar förlita sig på?'],
      ['Koppling', 'Vilka andra delar behöver ändras samtidigt?'],
    ],
  },
  {
    label: 'Kollektivt ägande',
    title: 'Dela förståelsen för hela produkten',
    body: 'Teamet äger produkten, specifikationen, arkitekturen och implementationen gemensamt. Människorna samarbetar kring problem, prioriteringar och beslut.',
    rows: [
      ['Problemförståelse', 'Bygg en gemensam bild av behovet'],
      ['Prioritering', 'Välj nästa steg tillsammans'],
      ['Kunskap', 'Ge hela teamet och dess agenter tillgång till den'],
    ],
  },
  {
    label: 'Kontinuerlig återkoppling',
    title: 'Låt det ni lär er styra nästa steg',
    body: 'Korta cykler mellan specifikation, implementation, verifiering och faktisk användning hjälper teamet att anpassa produkten, arkitekturen och arbetssättet.',
    note: 'Planera löpande och anpassa parallellismen till teamets förmåga att fatta beslut, verifiera och behålla helhetsbilden.',
    rows: [
      ['Specificera', 'Gör det önskade beteendet tydligt'],
      ['Bygg och verifiera', 'Kontrollera utfallet mot specifikationen'],
      ['Observera användningen', 'Använd det ni lär er i nästa beslut'],
    ],
  },
  {
    label: 'Produktvärde',
    title: 'Mät vad användarna får ut av arbetet',
    body: 'Bedöm framgång genom levererat produktvärde, verifierad funktionalitet, kvalitet och förmåga till förändring.',
    note: 'Kodmängd, antal agenter och avslutade uppgifter beskriver aktivitet. Produktutfallet behöver egna mått.',
    rows: [
      ['Produktvärde', 'Vilket problem har lösts för användaren?'],
      ['Verifierat beteende', 'Vad vet vi fungerar?'],
      ['Förändringsförmåga', 'Hur snabbt kan vi lära oss och anpassa?'],
    ],
  },
  {
    label: 'Avgränsningar',
    title: 'Överflödigt',
    symbol: '−',
    body: 'Härled produktbackloggen från specifikation, verifieringsresultat och prioriteringar. Prioritera löpande och låt den exekverbara specifikationen ersätta duplicerade manuella testfall.',
    note: 'Det minskar behovet av sprintbacklogg, planning poker, burndown och separat backlog refinement. Kundsupport och incidenter kan fortfarande behöva ett ärendesystem.',
  },
  {
    label: 'Avgränsningar',
    title: 'Medvetet undviket',
    symbol: '×',
    body: 'Modellen undviker story points, velocity, individuell uppgiftsfördelning och individuellt komponentägarskap. Teamet äger arbetet och integrerar verifieringen i utvecklingen.',
    note: 'Statiska krav, långlivade GitFlow-grenar, rutinmässiga kodfrysningar och gemensamma muterbara databasscheman försvårar arbetet. Kända acceptansavvikelser kan godkännas genom medvetna produktbeslut.',
  },
  {
    label: 'Avgränsningar',
    title: 'Valfritt',
    symbol: '◇',
    body: 'Teamet väljer om det behöver en Scrum Master, en dedikerad Product Owner, sprintdemo eller retrospektiv. Produktprioritering, arkitektur och kvalitet behöver alltid ägas.',
    note: 'TDD, täckningsmål och manuell granskning av varje ändring är val. Detsamma gäller mikrotjänster, event sourcing och CQRS.',
  },
  {
    label: 'Avgränsningar',
    title: 'Utanför modellens räckvidd',
    symbol: '↗',
    body: 'Modellen fokuserar på produktteamets utvecklingsarbete. Portföljstyrning, ekonomi, HR, kundsupport, incidenthantering och SLA hanteras på andra nivåer.',
    note: 'Regelkrav och oberoende säkerhetsgranskning gäller där verksamheten kräver dem.',
  },
  {
    label: 'Avgränsningar',
    title: 'Fortfarande öppna frågor',
    symbol: '?',
    detailLabel: 'Avgränsningar',
    details: limitationSlides,
    body: 'Skalning mellan team, införande i äldre system, långsiktig förvaltning och styrning av agenters behörigheter, kostnader och konflikter behöver utredas.',
    note: 'En agent kan både misstolka ett krav och skriva ett test som bekräftar samma feltolkning. Därför behöver teamet undersöka oberoende verifiering och explorativ testning.',
  },
  {
    label: 'Sammanfattning',
    title: 'Gemensam avsikt, självständigt arbete',
    body: 'Ett litet team håller avsikten tydlig. Agenterna agerar inom gemensamma ramar. Kontinuerlig integration och verifiering ger teamet underlag för nästa beslut.',
    rows: [
      ['Människorna', 'Äger avsikten'],
      ['Agenterna', 'Ges handlingsfrihet'],
      ['Verifieringen', 'Visar verkligheten'],
    ],
  },
];

export const columns = slides.map((slide, index) => [
  slide,
  ...(slide.details ?? toolsByPoint[index] ?? []),
]);
