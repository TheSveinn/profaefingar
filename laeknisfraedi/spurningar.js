"use strict";

// Auðkenni og röð svara í gögnunum haldast föst. Birtingarröð er dregin í upphafi lotu.
const questions = {};
function add(id, part, prompt, options, explanation) {
  const subject = id.split("-")[0];
  if (questions[id]) throw Error(id);
  questions[id] = {id, subject, part, prompt, options, explanation, correct:0};
}

add("nat-01",1,"Hvað verður um dýrafrumu í lausn sem hefur lægri styrk ógegndræpra uppleystra efna en umfrymið? Gerðu ráð fyrir sama þrýstingi í upphafi.",
  ["Hún tekur upp vatn og þenst út","Hún tapar vatni og skreppur saman","Engin nettóhreyfing vatns verður","Uppleystu efnin streyma sjálfkrafa út"],
  "Vatn berst með osmósu til þeirrar hliðar þar sem styrkur ógegndræpra efna er hærri, hér inn í frumuna.");
add("nat-02",1,"Hvaða leið fer prótein sem er myndað á hrjúfu frymisneti og síðan seytt út úr frumunni eftir hefðbundinni seytileið?",
  ["Golgikerfi → seytibóla → frumuhimna","Kjarni → hvatberi → frumuhimna","Ríbósóm → kjarni → leysikorn","Grænukorn → Golgikerfi → kjarni"],
  "Flutningsbólur bera próteinið til Golgikerfisins. Þar er því breytt og pakkað í bólur sem renna saman við frumuhimnuna.");
add("nat-03",1,"Hvar í heilkjörnungafrumu fer öndunarkeðja loftháðrar frumuöndunar fram?",
  ["Á innri himnu hvatbera","Í kjarnakorni","Á ríbósómi","Í Golgikerfi"],
  "Prótein í innri himnu hvatbera mynda róteindastigul sem knýr ATP-myndun.");
add("nat-04",1,"Jónir fara um opin jónagöng niður rafefnastigul sinn. Hvað kallast flutningurinn?",
  ["Auðveldað flæði","Virk dæling","Osmósa","Innfrumun"],
  "Göngin auðvelda jónum óvirkan flutning niður stigulinn. Osmósa lýsir flutningi vatns.");
add("nat-05",1,"Græn planta er geymd í algjöru myrkri í stuttan tíma. Hvaða ferli getur áfram losað CO₂ í lifandi frumum hennar?",
  ["Frumuöndun","Ljósahvörf ljóstillífunar","Vatnsflæði um rætur","Kolefnisbinding í Calvin-hring"],
  "Plöntur geta brotið niður lífræn efni í hvatberum í myrkri. Við það losnar koltvíoxíð.");
add("nat-06",2,"Í tvíþátta DNA eru 18% basanna gúanín. Hvert er hlutfall adeníns?",
  ["32%","18%","36%","64%"],
  "C er jafn algengt og G. Eftir standa 100 − 2 · 18 = 64% fyrir A og T saman, svo A er 32%.");
add("nat-07",2,"Lesið er af DNA-móti 3′–TAC GGA–5′ við umritun. Hvaða RNA-röð verður til?",
  ["5′–AUG CCU–3′","5′–UAC GGA–3′","5′–ATG CCT–3′","5′–UCC GUA–3′"],
  "DNA- og RNA-þræðirnir liggja í gagnstæðar áttir. A í DNA parast við U í RNA, T við A og G við C.");
add("nat-08",2,"Lífvera er með 16 litninga í tvílitna líkamsfrumu. Hve margir litningar eru í hverri kynfrumu að eðlilegri meiósu lokinni?",
  ["8","4","16","32"],
  "Meiósa helmingar litningafjölda. Úr 2n = 16 fæst n = 8.");
add("nat-09",2,"Hvað aðskilst í anafasa fyrri meiósuskiptingar?",
  ["Samstæðir litningar","Systurlitningsþræðir","Basar sömu DNA-sameindar","Ríbósóm og mRNA"],
  "Samstæðir litningar fara að hvorum skauti í fyrri skiptingu. Systurlitningsþræðir skiljast í þeirri seinni.");
add("nat-10",2,"Arfgerðir foreldra eru Aa og aa. A ríkir alveg yfir a. Hverjar eru líkur á víkjandi svipgerð hjá hverju afkvæmi?",
  ["1/2","1/4","3/4","1"],
  "aa gefur alltaf a og Aa gefur a í helmingi tilvika. Svipgerðin er víkjandi hjá aa.");
add("nat-11",2,"Báðir foreldrar hafa arfgerðina Aa. Afkvæmi sýnir ríkjandi svipgerð. Hverjar eru skilyrtar líkur á að það sé arfblendið ef A ríkir alveg?",
  ["2/3","1/2","1/4","3/4"],
  "Útiloka má aa. Af þremur jafn líklegum samsetningum sem eftir standa, AA, Aa og aA, eru tvær arfblendnar.");
add("nat-12",2,"Einn basi í basaþrennd breytist en sama amínósýra er enn sett inn. Hvernig stendur á því?",
  ["Ólíkar basaþrenndir geta táknað sömu amínósýru","Ríbósómið les aðeins fyrsta basa hverrar þrenndar","Öll basaskipti eru leiðrétt við þýðingu","RNA inniheldur enga basa"],
  "Til dæmis tákna bæði UUU og UUC amínósýruna fenýlalanín. Basaskipti af þessu tagi kallast þögul.");
add("nat-13",3,"Hvaða hólf hjartans tekur fyrst við blóði sem kemur beint frá lungum í eðlilegri blóðrás?",
  ["Vinstri gátt","Vinstri slegill","Hægri gátt","Hægri slegill"],
  "Lungnabláæðar flytja súrefnisríkt blóð til vinstri gáttar og þaðan fer það í vinstri slegil.");
add("nat-14",3,"Hvaða æð flytur að jafnaði súrefnissnautt blóð frá hjarta fullorðins einstaklings?",
  ["Lungnaslagæð","Lungnabláæð","Ósæð","Efri holæð"],
  "Lungnaslagæð flytur blóð frá hægri slegli til lungna. Heitið slagæð vísar til stefnu frá hjarta.");
add("nat-15",3,"Hvað knýr beint flæði súrefnis úr lungnablöðrum yfir í háræðablóð?",
  ["Hærri hlutþrýstingur súrefnis í lungnablöðrum","Virk dæling súrefnis með ATP","Hærri hlutþrýstingur súrefnis í blóði","Osmósa rauðra blóðkorna"],
  "Súrefni flæðir frá svæði með hærri hlutþrýsting til svæðis með lægri hlutþrýsting.");
add("nat-16",3,"Hvaða viðbragð er dæmi um neikvæða afturvirkni eftir að styrkur glúkósa í blóði hækkar?",
  ["Aukin losun insúlíns og aukin upptaka glúkósa í vöðva","Aukið niðurbrot glýkógens í lifur og losun glúkósa","Minni upptaka glúkósa í vöðva","Aukin losun glúkósa frá lifur vegna glúkagons"],
  "Neikvæð afturvirkni vegur á móti hækkuninni. Insúlín stuðlar að upptöku og geymslu glúkósa.");
add("nat-17",3,"Við hvaða breytingu má búast þegar verkun ADH í safnrásum nýrna eykst, að öðru óbreyttu?",
  ["Minna rúmmál og þéttara þvag","Meira rúmmál og þynnra þvag","Minni endurupptaka vatns","Óbreytt vatnsflæði en engin síun"],
  "ADH eykur gegndræpi safnrása fyrir vatni. Meira vatn fer þá aftur í blóð og minna skilst út.");
add("nat-18",4,"Framleiðendur binda 80.000 kJ á ári. 10% orkunnar flytjast á næsta þrep í hvert skipti. Hve mikil orka berst til annars stigs neytenda á ári?",
  ["800 kJ","8.000 kJ","80 kJ","16.000 kJ"],
  "Tvær tilfærslur eiga sér stað. 80.000 · 0,10 · 0,10 = 800 kJ.");
add("nat-19",4,"Hvaðan koma flest kolefnisatóm í þurrmassa trés?",
  ["Úr koltvíoxíði loftsins","Úr vatni sem ræturnar taka upp","Úr súrefni loftsins","Úr steinefnum í bergi"],
  "Tréð bindur kolefni úr CO₂ við ljóstillífun og nýtir það meðal annars við myndun sellulósa.");
add("nat-20",4,"Arfgengur breytileiki er í gogglengd fugla. Við breytt fæðuframboð eignast langgogga fuglar fleiri afkvæmi sem lifa til æxlunar. Hvaða ferli lýsir þessu best?",
  ["Náttúruval","Tilviljanakennt erfðarek eitt og sér","Áunninn eiginleiki erfist beint","Flæði gena vegna aðflutnings"],
  "Arfgengur eiginleiki tengist hér kerfisbundnum mun á æxlunarárangri.");
add("nat-21",4,"Hvar myndast að jafnaði ný úthafsskorpa?",
  ["Við gliðnun á úthafshrygg","Á niðurstreymisbelti þar sem skorpa sekkur","Við hreint sniðgengi","Þar sem tvö meginlönd rekast saman"],
  "Þegar flekar gliðna getur kvika risið og storknað sem ný basaltísk úthafsskorpa.");
add("nat-22",4,"Flekar hliðrast lárétt hvor fram hjá öðrum. Hvaða flekamörk eru þetta?",
  ["Sniðgeng flekamörk","Gliðnunarmörk","Samreksmörk","Niðurstreymisbelti"],
  "Við sniðgengi er hreyfingin samsíða mörkunum. Spenna getur safnast upp og losnað í jarðskjálftum.");
add("nat-23",4,"Hvers vegna er bjart lengur á Íslandi í júní en í desember?",
  ["Norðurhvel hallar að sólu í júní","Jörðin snýst hægar um möndul sinn í júní","Sólin er stærri í júní","Tunglið skyggir daglega á sól í desember"],
  "Möndulhalli jarðar veldur því að sólin er lengur ofan sjóndeildarhrings á norðurhveli á sumrin.");
add("nat-24",4,"Hvað lýsir best muninum á kolefni og orku í vistkerfi?",
  ["Kolefni fer í hringrás en orka dreifist sem varmi","Bæði endurnýtast að fullu á hverju þrepi","Orka myndast úr engu við ljóstillífun","Kolefni hverfur við öndun og verður að orku"],
  "Kolefnisatómin fara milli lofts, lífvera og jarðvegs. Ný orka þarf sífellt að berast inn, oftast með sólarljósi.");

add("efn-01",1,"Jón hefur sætistölu 12, massatölu 25 og hleðslu 2+. Hve margar nifteindir og rafeindir hefur hún?",
  ["13 nifteindir og 10 rafeindir","12 nifteindir og 14 rafeindir","13 nifteindir og 14 rafeindir","25 nifteindir og 10 rafeindir"],
  "Nifteindirnar eru 25 − 12 = 13. Tvöföld jákvæð hleðsla merkir að rafeindir eru tveimur færri en róteindir, eða 10.");
add("efn-02",1,"Hvaða formúla sýnir einfaldasta hlutfall Ca²⁺ og PO₄³⁻ í óhlöðnu salti?",
  ["Ca₃(PO₄)₂","Ca₂(PO₄)₃","CaPO₄","Ca₃PO₄"],
  "Minnsta sameiginlega margfeldi 2 og 3 er 6. Þrjár kalsíumjónir jafna hleðslu tveggja fosfatjóna.");
add("efn-03",1,"Hvaða sameind er óskautuð þótt hún hafi skautuð tengi?",
  ["CO₂","H₂O","NH₃","HCl"],
  "Bæði C=O-tengin hafa jafnstór skaut í gagnstæðar áttir því CO₂ er línuleg sameind.");
add("efn-04",1,"Hvaða efni myndar helst vetnistengi milli eigin sameinda?",
  ["CH₃OH","CH₄","CO₂","C₂H₆"],
  "Í metanóli er H tengt súrefni og getur myndað vetnistengi við súrefnisatóm næstu sameindar.");
add("efn-05",1,"Í hvaða flokk fellur CH₃CH₂COOH?",
  ["Karboxýlsýrur","Aldehýð","Eterar","Alkenar"],
  "Endahópurinn –COOH er karboxýlhópur. Sameindin er própansýra.");
add("efn-06",2,"Hve mörg mól eru í 13,2 g af CO₂ ef mólmassinn er 44,0 g/mól?",
  ["0,300 mól","3,33 mól","0,0300 mól","1,32 mól"],
  "Efnamagnið n = m/M = 13,2/44,0 = 0,300 mól.");
add("efn-07",2,"5,85 g af NaCl eru í 250 mL af lausn. Mólmassi NaCl er 58,5 g/mól. Hver er mólstyrkur NaCl?",
  ["0,400 M","0,100 M","0,025 M","2,50 M"],
  "Fyrst fæst n = 5,85/58,5 = 0,100 mól. Síðan er c = 0,100/0,250 = 0,400 M.");
add("efn-08",2,"40 mL af 0,60 M lausn eru þynnt í 240 mL. Hver er nýi styrkurinn?",
  ["0,10 M","0,15 M","0,20 M","3,6 M"],
  "Rúmmál sexfaldast án þess að uppleyst efni bætist við. Styrkurinn verður 0,60/6 = 0,10 M.");
add("efn-09",2,"Hvarfið er 2 H₂ + O₂ → 2 H₂O. Hve mörg mól af vatni geta mest myndast úr 5 mólum H₂ og 2 mólum O₂?",
  ["4 mól","2 mól","5 mól","7 mól"],
  "Tvö mól O₂ þurfa fjögur mól H₂ og gefa fjögur mól vatns. Eitt mól H₂ verður eftir.");
add("efn-10",2,"Hve mörg súrefnisatóm eru í 0,50 mólum af CO₂? Notaðu 6,02 · 10²³ eindir í móli.",
  ["6,02 · 10²³","3,01 · 10²³","1,20 · 10²⁴","9,03 · 10²³"],
  "Tvö O-atóm eru í hverri sameind. 0,50 mól sameinda innihalda því 1,00 mól súrefnisatóma.");
add("efn-11",3,"Hvert er pH þunnrar lausnar með [H₃O⁺] = 1,0 · 10⁻⁴ M?",
  ["4","−4","10","0,0001"],
  "pH ≈ −log₁₀(10⁻⁴) = 4. Talan 10 væri pOH við 25 °C.");
add("efn-12",3,"pH lækkar úr 6,5 í 3,5. Hvernig breytist styrkur oxóníumjóna í þunnri lausn?",
  ["Hann þúsundfaldast","Hann þrefaldast","Hann verður einn þúsundasti","Hann hundraðfaldast"],
  "Hver eining niður á pH-kvarðanum tífaldar styrkinn. Þrjár einingar gefa 10³.");
add("efn-13",3,"Hver er samsvarandi basi H₂PO₄⁻ þegar jónin gefur frá sér eina róteind?",
  ["HPO₄²⁻","H₃PO₄","PO₄³⁻","H₂PO₄²⁺"],
  "Þegar H⁺ fer minnkar vetnisfjöldinn um einn og heildarhleðslan verður einni einingu neikvæðari.");
add("efn-14",3,"Hver er oxunartala brennisteins í SO₄²⁻?",
  ["+6","+4","−2","+8"],
  "Fjögur súrefnisatóm leggja saman til −8. Því er x − 8 = −2 og x = +6.");
add("efn-15",3,"Í hvarfinu Zn + Cu²⁺ → Zn²⁺ + Cu, hvaða efni oxast og af hverju?",
  ["Zn gefur frá sér tvær rafeindir","Cu²⁺ tekur við tveimur rafeindum","Zn tekur við tveimur rafeindum","Cu²⁺ gefur frá sér tvær rafeindir"],
  "Sink fer úr oxunartölu 0 í +2 og oxast. Koparjónin afoxast þegar hún tekur við rafeindunum.");
add("efn-16",4,"N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g). Rúmmál er minnkað við fastan hita. Hvert hliðrast jafnvægið miðað við kjörgas?",
  ["Til hægri því þar eru færri mól af gasi","Til vinstri því þar eru fleiri mól af gasi","Ekkert því hitinn er fastur","Til vinstri því köfnunarefni er frumefni"],
  "Vinstra megin eru fjögur mól af gasi fyrir hver tvö hægra megin. Þjöppun ýtir undir myndun NH₃.");
add("efn-17",4,"Hvaða áhrif hefur hvati á afturkræft hvarf við óbreytt hitastig?",
  ["Jafnvægi næst fyrr og jafnvægisfastinn helst óbreyttur","Aðeins framhvarfið verður hraðara","Jafnvægisfastinn hækkar alltaf","Hvarfvarminn verður núll"],
  "Hvati gefur aðra hvarfleið með lægri virkjunarorku í báðar áttir. Hann breytir ekki orkumun upphafs og loka.");
add("efn-18",4,"Framhvarf er útvermið. Hvað gerist við hækkun hitastigs í lokuðu kerfi í jafnvægi við fast rúmmál fyrir A(g) ⇌ B(g)?",
  ["Hlutfall A eykst","Hlutfall B eykst","Hvorki A né B breytist","Bakhvarfið stöðvast"],
  "Bakhvarfið tekur til sín varma. Hækkun hitastigs gerir því myndun A hagstæðari.");

add("sta-01",1,"Verð hækkar um 25% og lækkar síðan um 20%. Hver er heildarbreytingin?",
  ["0%","5% hækkun","5% lækkun","10% hækkun"],
  "Margfaldaðu þættina. 1,25 · 0,80 = 1,00 og verðið er komið í upphafsgildið.");
add("sta-02",1,"Hverjar eru lausnir jöfnunnar x² − 2x − 8 = 0?",
  ["−2 og 4","2 og −4","−1 og 8","2 og 4"],
  "Þáttun gefur (x − 4)(x + 2) = 0. Annar hvor þátturinn þarf að vera núll.");
add("sta-03",1,"Hvert er x ef 3/(x − 1) = 2/(x + 1)?",
  ["−5","5","−1","1"],
  "Útilokaðu ±1. Krossmargföldun gefur 3x + 3 = 2x − 2 og þá x = −5.");
add("sta-04",1,"Leystu log₂(x − 1) + log₂(4) = 5.",
  ["9","7","17","33"],
  "log₂(4) = 2. Þá er x − 1 = 2³ = 8, svo x = 9.");
add("sta-05",1,"Stærð tvöfaldast á 6 klukkustunda fresti. Hvenær er hún fyrst orðin 32 sinnum upphafsgildið?",
  ["Eftir 30 klst.","Eftir 18 klst.","Eftir 24 klst.","Eftir 36 klst."],
  "32 = 2⁵ og fimm tvöföldunartímabil taka 5 · 6 = 30 klukkustundir.");
add("sta-06",2,"Fallið er f(x) = (2x + 1)³. Hvert er f′(1)?",
  ["54","27","18","9"],
  "Keðjureglan gefur f′(x) = 3(2x + 1)² · 2. Við x = 1 fæst 6 · 9 = 54.");
add("sta-07",2,"Hvar hefur f(x) = x² − 6x + 13 lággildi?",
  ["Við x = 3","Við x = −3","Við x = 4","Við x = 6"],
  "f′(x) = 2x − 6 skiptir úr mínus í plús við x = 3. Sjálft lággildið er f(3) = 4.");
add("sta-08",2,"Hvert er gildi heildisins ∫₀² (3x² + 1) dx?",
  ["10","8","13","6"],
  "Stofnfall er x³ + x. Gildið við 2 er 8 + 2 og gildið við 0 er 0.");
add("sta-09",2,"Rétthyrndur þríhyrningur hefur langhlið 13 og skammhlið 5 á móti horninu θ. Hvert er cos(θ)?",
  ["12/13","5/13","5/12","13/12"],
  "Aðlæg hlið er √(13² − 5²) = 12. Kósínus er aðlæg hlið deilt með langhlið.");
add("sta-10",2,"Lína liggur um (−2, 7) og (4, −5). Hvar sker hún y-ás?",
  ["Við y = 3","Við y = −2","Við y = 11","Við y = −3"],
  "Hallinn er −12/6 = −2. Settu fyrri punkt inn í y = −2x + b. Þá er 7 = 4 + b og b = 3.");
add("sta-11",3,"Tveimur óháðum sanngjörnum teningum er kastað. Hverjar eru líkurnar á að minnst ein sexa komi upp?",
  ["11/36","1/3","1/36","25/36"],
  "Líkur á engri sexu eru (5/6)² = 25/36. Andstæði atburðurinn hefur líkur 1 − 25/36.");
add("sta-12",3,"Af 80 nemendum læra 50 efnafræði, 30 eðlisfræði og 20 báðar greinar. Nemandi er dreginn af handahófi úr eðlisfræðihópnum. Hverjar eru líkurnar á að hann læri líka efnafræði?",
  ["2/3","1/4","2/5","3/8"],
  "Viðmiðið eru 30 eðlisfræðinemar. Af þeim læra 20 báðar greinar, svo hlutfallið er 20/30.");
add("sta-13",3,"Gildin eru 2, 4, 6, 7, 11 og 18. Stærsta gildinu er breytt í 48. Hvað gerist?",
  ["Meðaltal hækkar um 5 og miðgildi helst óbreytt","Bæði hækka um 5","Meðaltal hækkar um 30","Miðgildi hækkar um 15"],
  "Summan hækkar um 30 og gildin eru sex. Miðjutölurnar eru áfram 6 og 7.");
add("sta-14",3,"Öll mæligildi eru margfölduð með 3 og síðan er 5 bætt við hvert þeirra. Upphaflegt staðalfrávik var 4. Hvert er það nú?",
  ["12","17","9","36"],
  "Margföldun þrefaldar fjarlægðir frá meðaltali. Föst viðbót færir meðaltalið líka og breytir engu um dreifinguna.");

add("edl-01",1,"Bíll fer úr 72 km/klst. í kyrrstöðu á 5,0 s við jafna hröðun. Taktu upphafsstefnu sem jákvæða. Hver er hröðunin?",
  ["−4,0 m/s²","−14,4 m/s²","4,0 m/s²","−2,0 m/s²"],
  "72/3,6 = 20 m/s. Hröðunin er (0 − 20)/5 = −4 m/s².");
add("edl-02",1,"Hlutur fer af stað úr kyrrstöðu með fastri hröðun 3 m/s². Hve langt fer hann á fyrstu 4 sekúndunum?",
  ["24 m","12 m","48 m","6 m"],
  "s = at²/2 = 3 · 4²/2 = 24 m. Talan 12 gefur lokahraðann í m/s.");
add("edl-03",1,"Á 4 kg kassa verka tveir láréttir kraftar, 23 N til hægri og 7 N til vinstri. Hver er lárétt hröðun?",
  ["4 m/s² til hægri","7,5 m/s² til hægri","4 m/s² til vinstri","16 m/s² til hægri"],
  "Nettókraftur er 23 − 7 = 16 N til hægri. Notaðu a = F/m = 16/4.");
add("edl-04",2,"Hraði tiltekins hlutar þrefaldast. Hvernig breytist hreyfiorka hans?",
  ["Hún nífaldast","Hún þrefaldast","Hún sexfaldast","Hún helst óbreytt"],
  "Hreyfiorka er mv²/2. Þreföldun hraða gefur stuðulinn 3² = 9.");
add("edl-05",2,"Hve mikið meðalafl þarf til að lyfta 20 kg byrði um 6 m á 4 s ef ekkert orkutap verður og hraðinn er sá sami í upphafi og lokin? Notaðu g = 10 m/s².",
  ["300 W","120 W","1.200 W","30 W"],
  "Breyting stöðuorku er 20 · 10 · 6 = 1.200 J. Deildu með 4 s til að fá 300 W.");
add("edl-06",2,"Hve miklu meiri er þrýstingur 3 m undir vatnsyfirborði en við yfirborðið? Notaðu ρ = 1.000 kg/m³ og g = 10 m/s².",
  ["30 kPa","3 kPa","130 kPa","300 kPa"],
  "Þrýstingsmunur er ρgh = 30.000 Pa = 30 kPa. Loftþrýstingur fellur út þegar munurinn er tekinn.");
add("edl-07",3,"Tvö 8 Ω viðnám eru hliðtengd við 12 V spennugjafa. Hver er heildarstraumurinn?",
  ["3 A","1,5 A","0,75 A","6 A"],
  "Jafngildisviðnámið er 4 Ω. Straumurinn er U/R = 12/4 = 3 A.");
add("edl-08",3,"2 Ω og 4 Ω viðnám eru raðtengd við 9 V. Hver er spennan yfir 4 Ω viðnáminu?",
  ["6 V","3 V","9 V","1,5 V"],
  "Straumurinn er 9/(2 + 4) = 1,5 A. Því fæst U = 1,5 · 4 = 6 V.");
add("edl-09",3,"Hljóðbylgja með tíðni 680 Hz fer um loft á 340 m/s. Hver er bylgjulengdin?",
  ["0,50 m","2,0 m","1,0 m","0,0029 m"],
  "λ = v/f = 340/680 = 0,50 m. Tíðnin segir hve margar sveiflur verða á sekúndu.");
add("edl-10",3,"Ljós fer úr lofti í gler og hraði þess minnkar. Hvað gerist á mörkunum?",
  ["Tíðni helst föst og bylgjulengd styttist","Tíðni lækkar og bylgjulengd helst föst","Bæði tíðni og bylgjulengd aukast","Tíðni helst föst og bylgjulengd lengist"],
  "Uppsprettan ræður tíðninni. Af λ = v/f leiðir að bylgjulengdin minnkar með hraðanum.");

add("isl-01",1,"Hvaða orðmynd á heima í eyðunni samkvæmt hefðbundinni fallstjórn? „___ langar að sækja fyrirlesturinn.“",
  ["Mig","Mér","Ég","Mín"],"Að langa tekur með sér frumlag í þolfalli. Við segjum mig langar.");
add("isl-02",1,"Í hvaða falli er orðið „vinarins“ í setningunni „Hún saknaði vinarins“?",
  ["Eignarfalli","Þágufalli","Þolfalli","Nefnifalli"],"Sögnin sakna stýrir eignarfalli. Spyrja má hvers hún saknaði.");
add("isl-03",1,"Hver er háttur sagnarinnar „væri“ í „Ég vildi að hún væri hér“?",
  ["Viðtengingarháttur","Framsöguháttur","Boðháttur","Nafnháttur"],"Ósk er hér sett fram með viðtengingarhætti þátíðar af vera. Samsvarandi framsöguháttur er var.");
add("isl-04",1,"Hvaða tengsl gefur aukasetningin til kynna? „Við bíðum inni af því að það rignir.“",
  ["Orsök","Skilyrði","Tilgang","Tíma"],"Orðin af því að kynna ástæðu þess að beðið er inni.");
add("isl-05",2,"Hvaða stílbragð er mest áberandi í „Fjallið hneigði sig kurteislega fyrir gestunum“?",
  ["Persónugerving","Viðlíking með samanburðarorði","Ýkjur um fjölda","Endurtekning"],"Fjallinu er gefin mannleg hegðun og kurteisi.");
add("isl-06",2,"„Heimsóknum fjölgaði eftir breytinguna. Samt dvöldu gestir að jafnaði skemur.“ Hver fullyrðing á sér örugga stoð í textanum?",
  ["Meðaldvöl styttist","Samanlagður dvalartími jókst","Hver einasti gestur dvaldi skemur","Breytingin olli fjölguninni"],"Að jafnaði vísar til meðaltals. Heildartími, einstaklingsbundnar breytingar og orsakasamband liggja ekki fyrir.");
add("isl-07",2,"Í hvaða setningu er skýr viðlíking?",
  ["Vatnið lá eins og spegill","Vatnið var spegill","Vatnið hló við bakkanum","Vatnið var óvenjukalt"],"Samanburðarorðin eins og gera samanburðinn beinan. Vatnið var spegill væri myndhverfing.");
add("isl-08",3,"Hvaða lýsing á best við Íslendingasögur?",
  ["Miðaldarit um atburði sem að miklu leyti eru settir á fyrri öldum Íslandsbyggðar","Dagbækur sem landnámsmenn skráðu samdægurs","Leikrit samin á upplýsingaröld","Fréttaskýringar frá 19. öld"],"Ritunartími og sögutími eru aðskildir. Margar sagnanna voru ritaðar á 13. og 14. öld.");
add("isl-09",3,"Hvaða stefna í íslenskum bókmenntum 19. aldar er sérstaklega tengd þjóðernisvakningu og upphafningu náttúrunnar?",
  ["Rómantík","Raunsæi","Módernismi","Barokk"],"Rómantísk skáld lögðu ríka áherslu á náttúru, tilfinningar og þjóðlega arfleifð.");

add("ens-01",1,"“The trial was small. Nevertheless, its findings prompted a larger study.” What does “nevertheless” signal?",
  ["Contrast","A definition","A sequence of instructions","An identical finding"],"Þrátt fyrir smæð rannsóknarinnar urðu niðurstöðurnar tilefni til stærri rannsóknar. Nevertheless merkir engu að síður.");
add("ens-02",1,"“The results suggest that shorter meetings may improve attendance.” Which statement best preserves the author's meaning?",
  ["Shorter meetings could improve attendance.","Shorter meetings always improve attendance.","Attendance determines meeting length.","The results rule out an effect."],"Suggest og may gefa bæði til kynna fyrirvara. Could heldur honum til haga.");
add("ens-03",1,"“The difference was statistically significant, but too small for most users to notice.” Which distinction does the author make?",
  ["Statistical evidence and practical importance","Cost and frequency","Sample size and user age","Cause and intent"],"Munur getur verið tölfræðilega marktækur án þess að skipta notendur miklu í reynd.");
add("ens-04",2,"“The committee eventually agreed to address the shortage.” What did the committee agree to do?",
  ["Tackle the problem","Publish an address","Deny the shortage","Delay the vote forever"],"To address the shortage merkir að taka á skortinum. Eventually merkir að lokum.");
add("ens-05",2,"Choose the standard written form. “The quality of the reports ___ from year to year.”",
  ["varies","vary","have varied","are varying"],"Kjarni frumlagsins er quality í eintölu. Reports tilheyrir forsetningarlið.");
add("ens-06",2,"Complete the sentence. “If the team had checked the figures, it ___ the error yesterday.”",
  ["would have noticed","will notice","would notice tomorrow","notices"],"Óraunverulegt skilyrði í fortíð er hér sett fram með had checked og would have noticed.");
add("ens-07",2,"Which pair fits? “We recorded ___ errors and spent ___ time correcting them.”",
  ["fewer / less","less / fewer","fewer / fewer","few / many"],"Errors eru teljanleg en time er hér óteljanlegt magn.");
add("ens-08",2,"“The students read the articles before summarising them.” What does “them” refer to?",
  ["The articles","The students","The summaries","The authors"],"Nemendurnir tóku greinarnar saman. Ef átt væri við nemendurna sjálfa þyrfti afturbeygt fornafn.");
add("ens-09",1,"“Of the 80 invited participants, 60 responded. All respondents supported the proposal.” Which claim is justified?",
  ["At least 60 invitees supported it.","All invitees supported it.","Exactly 20 invitees opposed it.","Most respondents opposed it."],"Allir 60 sem svöruðu studdu tillöguna. Afstaða hinna 20 er óþekkt.");

add("fel-01",1,"Barn lærir við matarborðið heima að bíða eftir að aðrir ljúki máli. Hvaða hugtak lýsir ferlinu best?",
  ["Frummótun","Félagslegur hreyfanleiki","Lagskipting","Slembival"],"Snemmbúið nám á viðmiðum í nánasta umhverfi barns er dæmi um frummótun.");
add("fel-02",1,"Foreldri á að sækja barn á sama tíma og vinnuveitandi krefst viðveru á fundi. Hvað lýsir þessu best?",
  ["Hlutverkaárekstur","Formleg viðurlög","Menningarmiðlun","Félagsleg einangrun"],"Kröfur úr tveimur ólíkum hlutverkum, foreldris og starfsmanns, rekast á.");
add("fel-03",1,"Hvað er dæmi um óformleg neikvæð viðurlög?",
  ["Vinir sýna vanþóknun með augnaráði","Dómstóll ákveður sekt","Skóli veitir verðlaun","Stjórn gefur skriflega áminningu samkvæmt reglum"],"Augnaráðið sýnir félagslega vanþóknun án formlegs ákvörðunarferlis.");
add("fel-04",2,"Hvaða samanburður mælir helst félagslegan hreyfanleika milli kynslóða?",
  ["Starfsstaða barna á fullorðinsárum og foreldra þeirra á sama aldri","Laun sama fólks tvo mánuði í röð","Fjöldi barna í tveimur bæjum","Ferðatími milli heimilis og vinnu"],"Mælingin þarf að tengja saman tvær kynslóðir og bera saman félagslega stöðu.");
add("fel-05",2,"Könnun um aðstöðu í sundlaug er aðeins lögð fyrir á æfingu sundfélags. Markmiðið er að lýsa skoðun allra bæjarbúa. Hver er helsti veikleikinn?",
  ["Úrtakið nær illa til bæjarbúa utan félagsins","Þýðið er óhjákvæmilega of lítið","Ekki má nota könnun til að kanna skoðanir","Allir bæjarbúar hafa sömu líkur á þátttöku"],"Félagsmenn geta haft aðra reynslu en aðrir bæjarbúar. Fjölgun svara úr sama hópi leysir ekki þennan vanda.");

add("sag-01",1,"Hvaða atburður varð fyrstur?",
  ["Alþingi kom saman á ný í Reykjavík","Ísland fékk stjórnarskrá 1874","Heimastjórn komst á","Ísland varð fullvalda ríki"],"Alþingi kom saman í Reykjavík 1845. Hinir atburðirnir urðu 1874, 1904 og 1918.");
add("sag-02",1,"Hvað lýsir stöðu Íslands árið 1925?",
  ["Fullvalda ríki í konungssambandi við Danmörku","Lýðveldi með forseta","Land án löggjafarþings","Hluti af norska þjóðveldinu"],"Ísland varð fullvalda 1918 en lýðveldi 1944.");
add("sag-03",2,"Hvaða atburðarás er í réttri tímaröð frá elsta til yngsta?",
  ["Franska byltingin → fyrri heimsstyrjöld → kreppan mikla → stofnun SÞ","Fyrri heimsstyrjöld → franska byltingin → stofnun SÞ → kreppan mikla","Kreppan mikla → fyrri heimsstyrjöld → franska byltingin → stofnun SÞ","Franska byltingin → stofnun SÞ → fyrri heimsstyrjöld → kreppan mikla"],"Upphafsárin í réttri röð eru 1789, 1914, 1929 og 1945.");
add("sag-04",2,"Hvaða þróun tengdist iðnbyltingunni í Bretlandi beint?",
  ["Vélvæðing framleiðslu og vöxtur verksmiðjubæja","Afnám allra viðskipta við önnur lönd","Almenn tilfærsla úr borgum til sjálfsþurftarbúskapar","Upphaf landbúnaðar í Evrópu"],"Verksmiðjur söfnuðu vinnuafli á færri stöðum og stuðluðu að vexti þéttbýlis.");
add("sag-05",3,"Rannsaka á hvernig tiltekinn verkamaður upplifði verkfall. Hvaða heimild veitir beinasta innsýn í upplifun hans þá?",
  ["Dagbók hans frá verkfallsdögunum","Nýleg kennslubók um verkalýðssögu","Yfirlit um verðlag eftir verkfall","Skáldsaga um annað verkfall"],"Dagbókin er samtímafrásögn hans sjálfs. Hún lýsir sjónarhorni eins þátttakanda.");

add("sal-01",1,"Hljóð sem áður kallaði ekki fram nein viðbrögð boðar ítrekað mat. Síðar kallar hljóðið eitt fram munnvatnsrennsli. Hvað er hljóðið þá?",
  ["Skilyrt áreiti","Óskilyrt áreiti","Skilyrt svörun","Neikvæð refsing"],"Hljóðið hefur öðlast merkingu við pörun við mat. Munnvatnsrennslið er svörunin.");
add("sal-02",1,"Óþægilegt píphljóð hverfur þegar belti er spennt. Í framhaldinu spennir ökumaðurinn beltið fyrr. Hvað skýrir breytinguna best?",
  ["Neikvæð styrking","Jákvæð styrking","Neikvæð refsing","Jákvæð refsing"],"Hegðunin eykst því óþægilegt áreiti hverfur í kjölfar hennar.");
add("sal-03",2,"Hvaða minnisferli notarðu einkum til að halda milliniðurstöðu tiltækri á meðan þú reiknar næsta skref í huganum?",
  ["Vinnsluminni","Skynminni eingöngu","Minni um atburði frá barnæsku","Ósjálfrátt hreyfiminni eingöngu"],"Vinnsluminni heldur upplýsingum virkum og gerir kleift að vinna með þær í skamman tíma.");
add("sal-04",2,"Nemi les aðeins greinar sem styðja fyrirframgefna hugmynd og hunsar sambærilegar rannsóknir sem mæla gegn henni. Hvað er þetta?",
  ["Staðfestingarskekkja","Klassísk skilyrðing","Slembiskipting","Dreifð upprifjun"],"Hann velur gögn í samræmi við eigin væntingar og veitir mótrökum of litla athygli.");

add("alm-01",1,"Hvaða á rennur bæði um Vín og Búdapest?",["Dóná","Rín","Signa","Volga"],"Dóná tengir þessar höfuðborgir og rennur að lokum í Svartahaf.");
add("alm-02",1,"Hvaða tvö höf tengjast beint um Súesskurð?",["Miðjarðarhaf og Rauðahaf","Kyrrahaf og Atlantshaf","Svartahaf og Kaspíahaf","Norðursjór og Eystrasalt"],"Súesskurður liggur í Egyptalandi milli Miðjarðarhafs og Rauðahafs.");
add("alm-03",1,"Hver er lengsta á Íslands?",["Þjórsá","Ölfusá","Skjálfandafljót","Hvítá í Borgarfirði"],"Þjórsá rennur af hálendinu til sjávar á Suðurlandi. Lengd ár og vatnsmagn eru ólíkir mælikvarðar.");
add("alm-04",1,"Hvar er Hvannadalshnúkur?",["Á Öræfajökli","Á Snæfellsjökli","Á Hofsjökli","Á Langjökli"],"Hvannadalshnúkur er hæsti tindur Öræfajökuls, sem er hluti af Vatnajökli.");
add("alm-05",2,"Hvaða stofnun Sameinuðu þjóðanna tengist helst skrá yfir heimsminjar?",["UNESCO","WHO","UNICEF","FAO"],"UNESCO vinnur meðal annars að vernd menningar- og náttúruminja.");
add("alm-06",2,"Í hvaða borg eru höfuðstöðvar Alþjóðaheilbrigðismálastofnunarinnar?",["Genf","Strassborg","Brussel","Vín"],"WHO hefur höfuðstöðvar í Genf í Sviss.");
add("alm-07",2,"Hver samdi skáldsöguna Sjálfstætt fólk?",["Halldór Laxness","Gunnar Gunnarsson","Þórbergur Þórðarson","Gyrðir Elíasson"],"Sjálfstætt fólk er skáldsaga Halldórs Laxness um Bjart í Sumarhúsum.");
add("alm-08",2,"Hver málaði Guernicu?",["Pablo Picasso","Edvard Munch","Claude Monet","Salvador Dalí"],"Guernica er verk spænska listamannsins Pablo Picasso frá 1937.");
add("alm-09",2,"Hver samdi hljómsveitarverkið Heklu?",["Jón Leifs","Jón Ásgeirsson","Sveinbjörn Sveinbjörnsson","Emil Thoroddsen"],"Jón Leifs sótti innblástur í eldgos í Heklu.");
add("alm-10",3,"Hvaða reikistjarna er næst sólu utan við braut Mars?",["Júpíter","Venus","Satúrnus","Neptúnus"],"Mars er fjórða reikistjarnan frá sólu og Júpíter sú fimmta.");
add("alm-11",3,"Hvað er mælt í ljósárum?",["Vegalengd","Ljósstyrkur","Tími","Geislunarorka"],"Ljósár er sú vegalengd sem ljós ferðast á einu ári í tómarúmi.");
add("alm-12",3,"Hvaða lofttegund er algengust í þurru andrúmslofti jarðar við sjávarmál?",["Nitur","Súrefni","Argon","Koltvíoxíð"],"Nitur er um 78% af rúmmáli þurrs lofts en súrefni um 21%.");

add("rok-01",1,"Öll rit í safni A hafa verið skráð. Ritið X hefur ekki verið skráð. Hvað leiðir af því?",
  ["X er ekki í safni A","X er í safni A","Ekkert rit utan A er skráð","Ekkert rit er í safni A"],
  "Ef X væri í A væri það skráð. Það stangast á við síðari forsenduna.");
add("rok-02",1,"Allir sem tóku námskeiðið fengu kort. Jóna fékk kort. Hvað má fullyrða um þátttöku hennar út frá þessum upplýsingum?",
  ["Hún gæti hafa tekið námskeiðið eða fengið kort á annan hátt","Hún tók námskeiðið örugglega","Hún tók örugglega ekki námskeiðið","Aðeins Jóna tók námskeiðið"],
  "Fullyrðingin útilokar enga aðra leið til að fá kort. Ályktun í hina áttina krefst viðbótarforsendu.");
add("rok-03",1,"Í hópnum eru sumir sundmenn einnig hlauparar. Allir hlauparar í hópnum æfa á miðvikudögum. Hvað hlýtur að vera satt um þennan hóp?",
  ["Einhverjir sundmenn æfa á miðvikudögum","Allir sundmenn eru hlauparar","Enginn hlaupari syndir","Allir sem æfa á miðvikudögum eru sundmenn"],
  "Sundmennirnir sem eru líka hlauparar hljóta að mæta á miðvikudögum samkvæmt seinni forsendunni.");
add("rok-04",2,"Hlutfall hækkar úr 12% í 15%. Hver er hlutfallsleg aukning miðað við upphafsgildið?",
  ["25%","3%","20%","27%"],"Munurinn er þrjú prósentustig. Deilt með upphafsgildi er breytingin 3/12 = 25%.");
add("rok-05",2,"Í fyrri hópi ljúka 18 af 20 verkefni og í seinni hópi 42 af 80. Hvert er hlutfallið í hópunum saman?",
  ["60%","71,25%","52,5%","90%"],"Leggðu fyrst saman fjöldann. 60 ljúka verkefninu af 100. Einfalt meðaltal hlutfallanna gæfi 71,25%.");
add("rok-06",2,"Á dögum þegar margir kaupa ís fjölgar gestum í útisundlaug. Hvaða breyta gæti skýrt hvort tveggja?",
  ["Hár lofthiti","Hækkun á verði íss eingöngu","Breytt talning sundgesta eingöngu","Lengri opnunartími í óskyldu bókasafni"],
  "Hlýtt veður getur aukið hvort tveggja. Fylgni milli íssölu og aðsóknar sýnir því ekki ein og sér orsakasamband.");
add("rok-07",2,"Ár 1 voru 12 seinar ferðir af 200. Ár 2 voru 15 af 300. Hvað gerðist?",
  ["Seinum ferðum fjölgaði en hlutfall þeirra lækkaði","Bæði fjöldi og hlutfall hækkuðu","Fjöldi lækkaði en hlutfall hækkaði","Hlutfallið stóð í stað"],
  "Hlutföllin voru 12/200 = 6% og 15/300 = 5%. Heildarfjöldi ferða óx hraðar en fjöldi seinkana.");
add("rok-08",3,"Þrír fjölmiðlar segja frá sömu niðurstöðu. Allar fréttirnar byggja á einni könnun. Hve mörg óháð gagnasöfn liggja fyrir?",
  ["Eitt","Tvö","Þrjú","Fjögur"],"Margar frásagnir af sömu mælingu fela ekki í sér endurtekna mælingu.");
add("rok-09",3,"Skóli fullyrðir að valfrjáls leshringur hækki einkunnir. Þeir sem mættu fengu hærri einkunnir en hinir. Hvaða viðbótarupplýsing veikir ályktunina mest?",
  ["Þátttakendur voru með sama forskot áður en leshringurinn hófst","Báðir hópar tóku sama lokapróf","Prófið var metið án nafna","Hóparnir fengu sömu kennslubók"],
  "Fyrri árangur getur skýrt muninn. Sjálfval í hópinn gerir samanburðinn erfiðan.");
add("rok-10",2,"Í safni eru 120 greinar. 75 fjalla um menntun og 65 um heilsu. Hve margar hljóta að lágmarki að fjalla um hvort tveggja?",
  ["20","0","45","65"],"Samanlagður fjöldi merkinga er 140. Að minnsta kosti 140 − 120 = 20 greinar þurfa tvær merkingar.");

function essay(id,prompt,criteria,model) {
  questions[id] = {id,subject:"sid",part:1,prompt,criteria,model};
}
essay("sid-01","Þú tekur á móti fullorðinni konu ásamt bróður hennar. Hann svarar öllum spurningum sem beint er til hennar og vill fá að heyra niðurstöður viðtalsins. Hún þegir. Hvernig myndir þú bregðast við og hvaða sjónarmið togast á?",
  ["Þú metur bæði mögulegan stuðning bróðurins og hættu á þrýstingi.","Þú greinir þögn frá upplýstu samþykki.","Þú býður konunni rólegt samtal í einrúmi.","Þú spyrð hvað hún vilji deila og með hverjum.","Þú rökstyður hvernig megi virða val hennar og trúnað í framhaldinu."],
  "Bróðirinn gæti verið mikilvægur stuðningur. Samt veit ég ekki hvort konan vill að hann tali fyrir sig. Ég myndi útskýra að ég bjóði fólki að ræða einslega hluta viðtals og nýta þann tíma til að heyra hennar óskir. Ég myndi spyrja hvaða aðstoð hún vilji og hvaða upplýsingum megi deila. Kjósi hún að fá hann aftur inn myndi ég bjóða honum það, virða mörkin sem hún setur og beina spurningum áfram til hennar.");
essay("sid-02","Tvö jafnbrýn erindi bíða og aðeins eitt laust viðtal er í dag. Annar umsækjandinn er náinn vinur samstarfsmanns sem biður þig að taka hann fram fyrir. Hvernig myndir þú ákveða hver fær tímann?",
  ["Þú lýsir árekstri persónulegra tengsla og jafnræðis.","Þú athugar hvort upplýsingar um þörf og afleiðingar biðar séu sambærilegar.","Þú velur gagnsætt og samræmt viðmið ef þörfin er jöfn.","Þú rökstyður afstöðu til beiðni samstarfsmannsins.","Þú býður þeim sem bíður raunhæft næsta skref án þess að rjúfa trúnað."],
  "Ég skil að samstarfsmaðurinn hafi áhyggjur en vinatengsl eru ósanngjörn forsenda forgangs. Ég myndi staðfesta að afleiðingar biðar væru sambærilegar og nota þá sömu biðlistaröð og fyrir aðra. Ef ég væri í vafa um hlutleysi mitt myndi ég fá óháðan samstarfsmann að ákvörðuninni. Ég myndi útskýra almenna reglu fyrir samstarfsmanninum án upplýsinga um hinn aðilann og bjóða þeim sem bíður næsta tíma og leið til að hafa samband ef staðan breytist.");
essay("sid-03","Samstarfsmaður segir skemmtilega sögu úr viðtali í fullri lyftu. Engin nöfn koma fram en aldur, lítið byggðarlag og óvenjulegt starf eru nefnd. Hvað gerir þú í lyftunni og eftir á? Rökstyddu.",
  ["Þú útskýrir hvernig atriði saman geta auðkennt manneskju.","Þú tekur tillit til nærstaddra og þess sem sagan er um.","Þú bregst strax við án þess að endurtaka upplýsingarnar.","Þú lýsir uppbyggilegu samtali í einrúmi.","Þú fjallar um mat á afleiðingum og viðeigandi eftirfylgd."],
  "Saman gætu þessi atriði nægt til að einhver þekkti viðkomandi. Ég myndi grípa kurteislega inn í og biðja um að við ræddum þetta síðar í næði. Þannig dreg ég úr frekari miðlun án þess að vekja athygli á smáatriðum. Í einrúmi myndi ég útskýra áhyggjur mínar, hlusta á samstarfsmanninn og kanna með ábyrgðaraðila hvaða eftirfylgd eigi við. Ég myndi líka leggja til að hópurinn rifjaði upp hvar hægt sé að ræða viðkvæm mál.");
essay("sid-04","Deild hyggst færa allar tímabókanir yfir á netið til að stytta símatíma. Nokkrir þjónustuþegar segja að þeir geti ekki notað kerfið án aðstoðar. Hvað myndir þú leggja til á starfsmannafundi og hvernig myndir þú meta árangur?",
  ["Þú greinir á milli hagræðis fyrir marga og aðgangshindrana fyrir suma.","Þú nefnir hvers vegna þörf á aðstoð getur skert sjálfstæði eða trúnað.","Þú leitar eftir sjónarmiðum notenda með ólíkar þarfir.","Þú leggur til framkvæmanlega valleið og rökstyður hana.","Þú velur mælikvarða sem geta sýnt hverjir sitja eftir."],
  "Netbókun getur sparað tíma en krafa um aðstoð ættingja getur skert sjálfstæði og friðhelgi. Ég myndi prófa vefinn með fólki sem á erfitt með hann og halda opnum möguleika á símtali eða endurhringingu. Það kostar vinnu en getur komið í veg fyrir að aðgangur að þjónustu ráðist af tæknifærni. Ég myndi bera saman biðtíma og fjölda misheppnaðra bókana eftir leiðum og leita sérstaklega til fólks sem náði ekki að bóka.");
