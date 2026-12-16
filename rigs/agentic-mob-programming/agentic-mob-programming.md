# Agentic Mob Programming
## Grundläggande principer för agentisk produktutveckling

Agentisk produktutveckling utgår från att implementationskapacitet inte längre behöver vara den främsta begränsningen i mjukvaruutveckling. I stället ligger tyngdpunkten på förståelse, beslutsfattande, specifikation, arkitektur och verifiering.

Människor och agenter arbetar tillsammans mot en gemensam målbild, med kollektivt ansvar för produktens utveckling.

### 1. Små, självorganiserande team

Teamet består av ett litet antal människor med kompletterande och överlappande kompetenser, företrädesvis två till fyra personer.

Teamstorleken bestäms av behovet av perspektiv, kompetens, kontinuitet och beslutsförmåga, snarare än av behovet av implementationskapacitet.

Teamet har ett gemensamt ansvar för produkten och dess tekniska utveckling.

### 2. En levande och verifierbar specifikation

Produktens önskade beteende uttrycks i en gemensam, begriplig och automatiskt verifierbar specifikation.

Specifikationen är inte en statisk kravbild eller en ackumulerad samling regressionstester. Den utvecklas kontinuerligt tillsammans med produktens funktionalitet och teamets förståelse av verksamheten.

Både människor och agenter bidrar till att skapa, förfina och underhålla specifikationen.

Specifikationen beskriver vad produkten ska göra, inte nödvändigtvis hur den ska implementeras.

### 3. Synlig skillnad mellan önskat och faktiskt beteende

Specifikationen får omfatta funktionalitet som ännu inte är implementerad eller som endast delvis fungerar.

Verifieringen ska ge en aktuell och tillförlitlig bild av produktens faktiska förmågor och brister.

Alla avvikelser behöver inte åtgärdas före en leverans. Teamet fattar medvetna beslut om vilka brister som är acceptabla och vilka som måste åtgärdas.

Kända och accepterade avvikelser skiljs tydligt från oavsiktliga regressioner och brott mot obligatoriska kvalitetskrav.

### 4. Arkitekturstyrning genom levande beslut

Betydelsefulla arkitekturella och tekniska beslut dokumenteras genom Architecture Decision Records (ADR).

Besluten utgör tillsammans med den funktionella specifikationen ett gemensamt ramverk inom vilket människor och agenter kan agera självständigt.

Arkitekturbeslut är inte oföränderliga. De omprövas när förutsättningar, kunskap eller behov förändras.

Agenter får identifiera problem och föreslå förändringar, men ska inte godtyckligt frångå etablerade beslut.

### 5. Agentmobben som gemensam implementationsresurs

Agenter betraktas som en gemensam resurs för teamet, inte som individuella assistenter knutna till enskilda utvecklare.

Agentmobben kan analysera problem, dela upp arbete, implementera, verifiera, granska och föreslå förbättringar.

Arbetet organiseras dynamiskt utifrån uppgiftens natur. Agenter kan arbeta parallellt eller tillsammans, med olika ansvarsområden och perspektiv.

Människorna behåller det yttersta ansvaret för produktens riktning, kvalitet och konsekvenser.

### 6. Trunkbaserad utveckling och kontinuerlig integration

All utveckling utgår från en gemensam huvudlinje som kontinuerligt integreras och verifieras.

Långlivade, isolerade utvecklingsgrenar undviks. Ofärdig funktionalitet kan integreras utan att göras tillgänglig för användarna.

Integration, aktivering och leverans betraktas som separata beslut.

Syftet är att minimera integrationsproblem, förkorta återkopplingscykler och säkerställa att människor och agenter arbetar utifrån en aktuell gemensam verklighet.

### 7. Arkitektur som möjliggör parallellt arbete

Systemet organiseras för att minimera onödiga beroenden mellan arbetsområden.

Tydliga ansvarsgränser, stabila kontrakt och begränsad koppling gör det möjligt för flera agenter att arbeta självständigt utan omfattande koordinering.

Arkitekturens kvalitet bedöms därför även utifrån hur väl den stödjer kontinuerlig förändring och parallell utveckling.

### 8. Kollektivt ägande och gemensam förståelse

Teamet äger produkten, specifikationen, arkitekturen och implementationen gemensamt.

Människorna samarbetar kring problemförståelse, prioriteringar och beslut snarare än att dela upp produkten i individuella ansvarsområden.

Kunskap ska vara tillgänglig för hela teamet och dess agenter, inte vara beroende av enskilda individers minne eller privata arbetskontext.

### 9. Kontinuerlig återkoppling och anpassning

Arbetet styrs av korta återkopplingscykler mellan specifikation, implementation, verifiering och faktisk användning.

Såväl produkten som specifikationen, arkitekturen och arbetssättet utvecklas i takt med att teamet lär sig mer.

Planering och prioritering är kontinuerliga aktiviteter snarare än bundna till fasta iterationsgränser.

Parallellismen anpassas efter teamets förmåga att fatta beslut, verifiera resultat och bibehålla en sammanhängande förståelse av produkten.

### 10. Produktvärde framför produktionsvolym

Framgång mäts i levererat produktvärde, verifierad funktionalitet, kvalitet och förmåga till förändring.

Mängden producerad kod, antalet aktiva agenter eller antalet avslutade arbetsuppgifter är inte i sig mått på framgång.

Agentisk utveckling ska göra det möjligt att bygga bättre produkter med kortare återkopplingscykler, inte bara att producera mer mjukvara.

---

## Sammanfattande filosofi

- Små mänskliga team med stor agentisk kapacitet.
- Gemensam förståelse framför individuell arbetsfördelning.
- Levande specifikation framför statisk kravhantering.
- Verifierbar verklighet framför rapporterad framdrift.
- Medvetna kvalitetsbeslut framför krav på att alla tester alltid ska vara gröna.
- Dokumenterade arkitekturbeslut framför implicit styrning.
- Kontinuerlig integration framför isolerad utveckling.
- Självständigt agerande inom gemensamma ramar.
- Kontinuerligt lärande framför rigid process.
- Produktvärde framför kodproduktion.

**Människorna äger avsikten, agenterna ges handlingsfrihet och verifieringen visar verkligheten.**

*Teamstorleken på två till fyra personer är en hypotes, inte en etablerad regel.*
