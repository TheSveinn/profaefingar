"use strict";

const hi = "https://hi.is/haskolinn/fraedasvid-og-deildir/heilbrigdisvisindasvid/laeknadeild/inntokuprof-laeknadeildar-og-tannlaeknadeildar";
const info = hi + "/upplysingar-um-inntokuprofid";
const faq = hi + "/algengar-spurningar-um-inntokuprofid";
const samples = "https://hi.is/sites/default/files/gudrunasta/Inntokuprof/";
const books = "https://openstax.org/books/";
const exam = {
  date: "10.–11. júní 2027", referenceYear: 2026, minutes: 60, minimumEthics: 5,
  sections: [
    {id:"school", title:"Framhaldsskólaefni", weight:70, size:21},
    {id:"alm", title:"Almenn þekking", weight:10, size:5},
    {id:"rok", title:"Rökfærsla og upplýsingalæsi", weight:10, size:3},
    {id:"sid", title:"Siðfræði", weight:10, size:1}
  ]
};

// Kaflar og dæmi eru samin fyrir æfingavefinn. Fjöldi í HÍ-prófi miðar við 2026.
const subjects = {
  nat: {
    name:"Náttúrufræði", icon:"leaf", count:70, source:["OpenStax · Flutningur um frumuhimnur", books+"biology-2e/pages/5-2-passive-transport"],
    intro:"Frumulíffræði, erfðir, líkaminn og vistkerfi",
    parts:[
      ["Fruman og flutningur efna",
       "Frumuhimnan er tvöfalt lag fosfólípíða. Smáar óhlaðnar sameindir eins og súrefni komast greiðlega í gegnum hana. Jónir þurfa flutningsprótein. Flæði niður rafefnastigul getur því farið um göng án þess að fruman eyði ATP. Virkur flutningur getur flutt efni gegn stigli og krefst orku.",
       "Osmósa er flæði vatns um hálfgegndræpa himnu. Við sama þrýsting færist vatn að jafnaði þangað sem styrkur uppleystra efna sem komast ekki yfir himnuna er meiri. Dýrafruma skreppur því saman í nægilega sterkri saltlausn.",
       "Ríbósóm raða amínósýrum í prótein. Prótein á leið út úr frumunni fara oft um hrjúft frymisnet og Golgikerfi. Í hvatberum verður mikið af ATP til við loftháða frumuöndun. Plöntur hafa bæði hvatbera og grænukorn og anda líka í myrkri."],
      ["Frá DNA til eiginleika",
       "Í tvíþátta DNA parast A við T og G við C. Við umritun les ensím af DNA-móti frá 3′ til 5′ og myndar RNA frá 5′ til 3′. Þar kemur U í stað T. Við þýðingu les ríbósóm þrjá basa í senn. Mismunandi basaþrenndir geta táknað sömu amínósýru. Breyting á einum basa getur breytt amínósýru, stöðvað þýðingu fyrr eða skilið amínósýruna óbreytta.",
       "Mítósa skilar yfirleitt tveimur erfðafræðilega eins frumum með sama litningafjölda og móðurfruman. Í meiósu aðskiljast samstæðir litningar fyrst og systurlitningsþræðir síðar. Litningafjöldinn helmingast. Víxlun samstæðra litninga eykur breytileika.",
       "Arfblendnir foreldrar Aa og Aa gefa hvor um sig A eða a með jöfnum líkum. Samsetningarnar AA, Aa, aA og aa eru jafn líklegar. Við algjör yfirráð sést víkjandi svipgerð í einu af fjórum tilvikum að meðaltali."],
      ["Hringrás og jafnvægi",
       "Fylgdu blóðinu frá hægri slegli um lungnaslagæð til lungna, síðan um lungnabláæðar til vinstri gáttar og niður í vinstri slegil. Þaðan fer það um ósæð til líkamans. Slagæð flytur blóð frá hjarta óháð súrefnismagni. Súrefni flæðir úr lungnablöðrum í blóð vegna munar á hlutþrýstingi.",
       "Við neikvæða afturvirkni vinnur svörun gegn upphaflegri breytingu. Þegar blóðsykur hækkar eykst losun insúlíns. Upptaka glúkósa í vöðvum eykst og lifrin geymir meira af honum sem glýkógen. Við vatnsskort eykur ADH endurupptöku vatns í nýrum."],
      ["Orka, efni og jörðin",
       "Gróðurlífverur binda kolefni úr CO₂ í lífræn efni með ljóstillífun. Við frumuöndun losnar CO₂ aftur. Efni fara í hringrás en orka berst gegnum fæðukeðju og hluti dreifist sem varmi á hverju þrepi. Áætla verður flutningshlutfall fyrir hvert dæmi.",
       "Náttúruval breytir tíðni arfgengra eiginleika þegar þeir tengjast mismiklum árangri við æxlun. Á jarðsögulegum tíma breytast líka búsvæði. Við gliðnun fleka rís kvika og myndar nýja úthafsskorpu, en við sniðgengi hliðrast flekar og spenna getur losnað í skjálfta. Árstíðir skýrast af möndulhalla jarðar."] ],
    example:["Af hverju er hlutfall G jafnt hlutfalli C?","Í tvíþátta DNA með 28% A eru líka 28% T. Þá eru 44% eftir fyrir G og C saman. Þar sem hver G tengist einu C eru 22% af hvorum basa."]
  },
  efn: {
    name:"Efnafræði", icon:"flask", count:50, source:["OpenStax · Mólstyrkur og þynning", books+"chemistry-2e/pages/3-3-molarity"],
    intro:"Efnatengi, mól, sýrur og jafnvægi",
    parts:[
      ["Atóm, jónir og tengi",
       "Sætistalan segir til um fjölda róteinda. Massatalan er summan af róteindum og nifteindum. Samsætur hafa sama fjölda róteinda og ólíkan fjölda nifteinda. Hleðsla ræðst af mun á fjölda róteinda og rafeinda.",
       "Í jónaefni þarf heildarhleðslan að vera núll. Tvær Al³⁺ jónir og þrjár O²⁻ jónir mynda þess vegna Al₂O₃. Í samgildum tengjum deila atóm rafeindum. Skautun sameindar ræðst líka af lögun hennar. Í línulegri CO₂-sameind vega skaut tengjanna hvort annað upp.",
       "Alkóhól hafa hýdroxýlhóp (–OH) og karboxýlsýrur karboxýlhóp (–COOH). Vetni tengt O, N eða F getur myndað vetnistengi við stakt rafeindapar annarrar sameindar. Það skýrir meðal annars hátt suðumark vatns miðað við stærð þess."],
      ["Mól, styrkur og hvarfhlutföll",
       "Reiknaðu efnamagn n = m/M með massa í grömmum og mólmassa í g/mól. Eitt mól inniheldur um 6,02 · 10²³ eindir. Deildu efnamagninu með rúmmáli lausnar í lítrum til að fá mólstyrk c = n/V. Við þynningu án efnahvarfs varðveitist efnamagnið og því er c₁V₁ = c₂V₂.",
       "Stilltu efnajöfnuna áður en þú reiknar. Stuðlarnir gefa hlutföll í mólum. Til að finna takmarkandi hvarfefni deilirðu mólafjölda hvers hvarfefnis með stuðli þess. Lægsta niðurstaðan segir hve oft hvarfið getur gengið miðað við jöfnuna."],
      ["Sýrur, basar og rafeindir",
       "Sýra gefur frá sér róteind og basi tekur við henni. Eftir standa samsvarandi basi og sýra. Fyrir þunnar vatnslausnir má nota pH ≈ −log₁₀[H₃O⁺]. Lækkun um tvær pH-einingar merkir að styrkur oxóníumjóna hundraðfaldast. Við 25 °C er pH + pOH ≈ 14.",
       "Oxun er tap rafeinda og oxunartala hækkar. Við afoxun lækkar hún. Summa oxunartalna er jöfn heildarhleðslu eindarinnar. Súrefni hefur oftast oxunartöluna −2 og vetni oftast +1."],
      ["Jafnvægi og varmi",
       "Í kviku jafnvægi eru hraðar framhvarfs og bakhvarfs jafnir. Styrkur hvers efnis helst stöðugur en styrkir ólíkra efna geta verið mismunandi. Sé myndefni fjarlægt færist jafnvægið í átt til myndunar þess. Hækki þrýstingur við þjöppun kjörgasa er hliðin með færri mól af gasi hagstæðari.",
       "Útvermið hvarf losar varma og hefur ΔH < 0. Hækkun hitastigs hliðrar jafnvægi í átt að innverma hvarfinu. Hvati lækkar virkjunarorku í báðar áttir og flýtir fyrir að jafnvægi náist án þess að breyta jafnvægisfastanum."] ],
    example:["Hversu mikið þarf af stofnlausn?","Útbúa á 250 mL af 0,12 M lausn úr 1,5 M stofnlausn. Einangraðu V₁ = c₂V₂/c₁ = 0,12 · 250/1,5 = 20 mL. Lokarúmmálið er 250 mL að þynningu lokinni."]
  },
  sta: {
    name:"Stærðfræði", icon:"math", count:35, source:["OpenStax · Líkur og útkomur", books+"introductory-statistics-2e/pages/3-1-terminology"],
    intro:"Algebra, föll, rúmfræði, líkur og tölfræði",
    parts:[
      ["Jöfnur og hlutföll",
       "Margfaldaðu með 1 + p/100 við hækkun um p% og 1 − p/100 við lækkun. Breytist viðmiðunarstærðin þarftu að margfalda þættina saman. Hækkun um 20% og lækkun um 20% skila 1,2 · 0,8 = 0,96 af upphafi.",
       "Til að leysa annars stigs jöfnu skaltu færa alla liði sömu megin og þátta ef hægt er. Úr x² − 5x + 6 = 0 fæst (x − 2)(x − 3) = 0. Því er x annaðhvort 2 eða 3. Í brotajöfnu útilokarðu fyrst gildi sem gera nefnara að núlli.",
       "Vísar leggjast saman við margföldun velda með sömu grunntölu og dragast frá við deilingu. Logrinn logₐ(x) er sá veldisvísir sem gefur x þegar grunnurinn er a. Talan sem tekinn er logri af þarf að vera jákvæð."],
      ["Föll, halli og flatarmál",
       "Halli línu er breyting í y deilt með breytingu í x. Afleiða er halli snertils í punkti. Fyrir xⁿ er afleiðan n·xⁿ⁻¹. Við samsett föll margfaldarðu líka með afleiðu innra falls. Þegar f′ skiptir um formerki úr mínus í plús er staðbundið lággildi.",
       "Ákveðið heildi gefur nettóflatarmál milli ferils og x-áss. Finndu stofnfall og dragðu gildi þess við neðri mörk frá gildinu við efri mörk. Í rétthyrndum þríhyrningi gildir a² + b² = c² fyrir langhlið c og sin(θ) er mótlæg skammhlið deilt með langhlið."],
      ["Líkur og dreifing",
       "Við skilyrtar líkur þrengirðu viðmiðunarhópinn. P(A | B) = P(A og B)/P(B) ef P(B) > 0. Fyrir óháða atburði gildir P(A og B) = P(A)·P(B). Sé spurt um að minnsta kosti eitt tilvik er oft styst að reikna 1 − P(ekkert).",
       "Raðaðu gögnunum til að finna miðgildið. Við jafnan fjölda tekurðu meðaltal miðjutalnanna tveggja. Meðaltal fæst sem summa deilt með fjölda og er næmara fyrir útgildum. Staðalfrávik mælir dreifingu kringum meðaltal í sömu einingu og gögnin."] ],
    example:["Tvö drög án endurtekningar","Í poka eru þrjár rauðar og tvær bláar kúlur. Líkurnar á tveimur rauðum í röð án skila eru 3/5 · 2/4 = 3/10. Eftir fyrra dráttinn eru tvær rauðar eftir af fjórum kúlum."]
  },
  edl: {
    name:"Eðlisfræði", icon:"wave", count:24, source:["OpenStax · Bylgjur", books+"college-physics-2e/pages/16-9-waves"],
    intro:"Hreyfing, orka, þrýstingur, rafrásir og bylgjur",
    parts:[
      ["Kraftar og hreyfing",
       "Veldu jákvæða stefnu og settu allar stærðir í samræmdar einingar. Til að breyta km/klst. í m/s deilirðu með 3,6. Við jafna hröðun gildir v = v₀ + at og færsla er s = v₀t + at²/2. Halli hraðaferils er hröðun og flatarmál undir honum gefur færslu með formerki.",
       "Leggðu saman krafta með formerki áður en þú notar F = ma. Núll heildarkraftur merkir fastan hraðavigur. Þyngdarkraftur er mg niður. Ef líkami hvílir á láréttu borði og engir aðrir lóðréttir kraftar verka er þverkrafturinn jafn stór upp."],
      ["Orka, afl og þrýstingur",
       "Hreyfiorka er mv²/2 og breyting á stöðuorku nálægt yfirborði jarðar er mgΔh. Án orkutaps má jafna lækkun stöðuorku við aukningu hreyfiorku. Vinna fasts krafts í færslustefnu er kraftur sinnum færsla. Afl er orka á tíma, 1 W = 1 J/s.",
       "Þrýstingur er hornréttur kraftur deilt með flatarmáli, p = F/A. Í kyrrum vökva með eðlismassa ρ eykst þrýstingur um ρgh þegar farið er niður um h. Fyrir heildarþrýsting bætist þrýstingur við yfirborðið við."],
      ["Rafrásir og bylgjur",
       "Lögmál Ohms er U = IR og rafafl P = UI. Í raðtengingu er sami straumur í gegnum öll viðnám og þau leggjast saman. Í hliðtengingu er spennan sú sama yfir hverja grein og 1/R = 1/R₁ + 1/R₂ fyrir tvær greinar.",
       "Bylgjuhraði v er tíðni f sinnum bylgjulengd λ. Sveiflutími T = 1/f. Þegar ljós fer milli efna helst tíðnin óbreytt en hraði og bylgjulengd geta breyst."] ],
    example:["Tvö viðnám í hliðtengingu","Fyrir 6 Ω og 3 Ω fæst 1/R = 1/6 + 1/3 = 1/2, svo R = 2 Ω. Við 12 V spennu er heildarstraumurinn 12/2 = 6 A. Athugaðu að jafngildisviðnámið er minna en hvort viðnámið um sig."]
  },
  isl: {
    name:"Íslenska", icon:"book", count:27, source:["Málið.is · Orðabækur og beygingar","https://www.malid.is/"],
    intro:"Fallstjórn, setningar, bókmenntir og lesskilningur",
    parts:[
      ["Fallstjórn og setningar",
       "Sögn getur stýrt falli frumlags. Við segjum mig langar og mér finnst. Prófaðu að skipta nafni út fyrir fornafnið ég til að greina fall sem sést illa í beygingu nafnsins. Sögnin að sakna tekur andlag í eignarfalli og að hjálpa tekur þágufall.",
       "Finndu fyrst persónubeygðu sögnina. Í „Hún hafði lesið bókina“ er „hafði“ persónubeygða sögnin og stendur í þátíð. „Hún hefði lesið“ hefur viðtengingarhátt. Aukasetning getur meðal annars táknað orsök, skilyrði eða viðurkenningu á því sem virðist mæla gegn aðalsetningunni."],
      ["Lesið milli línanna",
       "Greindu fullyrðingu höfundar frá skoðun sem hann hefur eftir öðrum. Orð eins og þó og samt boða oft stefnubreytingu í texta. Leitaðu að setningu sem styður svar þitt og gættu þess að breyta ekki sumum í alla eða möguleika í vissu.",
       "Í líkingu með samanburðarorði á borð við eins og er um viðlíkingu að ræða. Í myndhverfingu renna fyrirbærin saman, til dæmis „borgin var völundarhús“. Persónugerving ljær hlutum mannlega eiginleika. Við stuðlasetningu ræður upphafshljóð áhersluatkvæða."],
      ["Tímabil og sjónarhorn",
       "Íslendingasögur eru miðaldarit sem fjalla oft um atburði á landnáms- og söguöld. Aðgreindu sögutíma frá ritunartíma. Í rómantík 19. aldar voru náttúra, þjóðerni og tilfinningar áberandi. Raunsæishöfundar beindu sjónum meðal annars að kjörum fólks og samfélagslegu misrétti."] ],
    example:["Hvað má fullyrða?","„Þótt salurinn væri fullur seldust fáar bækur.“ Fyrri liðurinn segir hvað hefði getað gefið tilefni til annarrar væntingar. Ekki kemur fram hvers vegna salan var dræm."]
  },
  ens: {
    name:"Enska", icon:"chat", count:27, source:["British Council · Lesæfingar á B2-stigi","https://learnenglish.britishcouncil.org/free-resources/reading/b2"],
    intro:"Lesskilningur, orð í samhengi og málfræði",
    parts:[
      ["Fylgdu röksemdinni",
       "Lestu spurninguna og finndu svo setningu í textanum sem styður svarið. However, yet og nevertheless gefa til kynna andstæðu. Therefore og consequently boða afleiðingu. Whereas ber tvö atriði saman. Skoðaðu sérstaklega hvaða fullyrðingu höfundur setur fram eftir tengiorðið.",
       "May, might og suggests lýsa fyrirvara. Orðalagið „the evidence suggests“ er varfærnara en „the evidence proves“. Í fræðitexta getur significant vísað til tölfræðilegrar marktækni. Það segir eitt og sér lítið um stærð áhrifa."],
      ["Tilvísanir og orðaval",
       "Settu mögulegt nafnorð í stað it, they eða which og lestu setninguna aftur. Athugaðu bæði tölu og merkingu. Orð sem líta kunnuglega út geta villt um fyrir lesanda. Eventually merkir að lokum, actual merkir raunverulegur og to address a problem merkir að taka á vanda.",
       "Í setningunni The quality of the samples varies stýrir eintöluorðið quality sögninni. Með teljanlegum nafnorðum í fleirtölu fer færri, fewer, en með óteljanlegu magni minna, less. Til að lýsa liðnum möguleika sem rættist ekki er algengt að nota If + had done og would have done."] ],
    example:["Lestraræfing","“Attendance rose after the library extended its hours. However, a new bus route opened that month.” Aðsókn jókst og tvennt breyttist á svipuðum tíma. Gögnin ein og sér sýna ekki hvaða breyting olli aukningunni."]
  },
  fel: {
    name:"Félagsfræði", icon:"users", count:7, source:["OpenStax · Félagsmótun",books+"introduction-sociology-3e/pages/5-2-why-socialization-matters"],
    intro:"Félagsmótun, viðmið, lagskipting og rannsóknir",
    parts:[
      ["Einstaklingur og samfélag",
       "Með félagsmótun lærum við að taka þátt í samfélaginu. Fjölskyldan er oft mikilvæg í frummótun. Skóli, jafningjar og vinnustaður miðla síðar gildum og viðmiðum. Gildi eru hugmyndir um hvað sé æskilegt. Viðmið segja hvaða hegðunar er vænst.",
       "Staða er það sæti sem einstaklingur skipar, svo sem nemandi eða foreldri. Hlutverk felur í sér væntingarnar sem fylgja stöðunni. Ósamrýmanlegar kröfur úr ólíkum hlutverkum geta valdið hlutverkaárekstri. Viðurlög geta verið formleg, eins og sekt, eða óformleg, eins og vanþóknun."],
      ["Lagskipting og gögn",
       "Félagsleg lagskipting lýsir því að aðgangur að gæðum, völdum og virðingu skiptist kerfisbundið. Hreyfanleiki milli kynslóða sést þegar staða barna er borin saman við stöðu foreldra. Jafnrétti til að sækja um nám tryggir ekki eitt og sér jafna aðstöðu til náms.",
       "Þýði er hópurinn sem ályktunin á að ná til. Úrtak er hluti hans. Stórt sjálfvalið úrtak getur verið skekkt ef áhugi á málefninu ræður hverjir svara. Viðtöl geta varpað ljósi á reynslu en til að áætla hlutfall í þýði þarf að huga sérstaklega að úrtaksaðferð."] ],
    example:["Gildi eða viðmið?","Virðing fyrir öðrum er gildi. Sú regla að bíða eftir að viðmælandi ljúki máli er viðmið. Augnaráð sem sá sem grípur fram í fær frá hópnum getur verið óformlegt viðurlag."]
  },
  sag: {
    name:"Saga", icon:"landmark", count:7, source:["Alþingi · Saga þingsins (PDF)","https://www.althingi.is/media/sogulegt/Althingi2010_islenska_feb2024-smal-.pdf"],
    intro:"Sjálfstæði Íslands, heimssaga og heimildarýni",
    parts:[
      ["Frá þjóðveldi til lýðveldis",
       "Alþingi var stofnað á Þingvöllum um 930. Með Gamla sáttmála á 13. öld gengu Íslendingar Noregskonungi á hönd. Alþingi var lagt niður 1800 og kom saman á ný sem ráðgjafarþing í Reykjavík 1845. Stjórnarskráin 1874 veitti þinginu hlutdeild í löggjafarvaldi í sérmálum Íslands.",
       "Heimastjórn 1904 færði ráðherra Íslands til Reykjavíkur. Fullveldi 1918 þýddi að Ísland varð sjálfstætt ríki í konungssambandi við Danmörku. Með stofnun lýðveldis 1944 tók forseti við stöðu þjóðhöfðingja."],
      ["Tengdu atburði við afleiðingar",
       "Iðnbyltingin hófst í Bretlandi á 18. öld. Vélvæðing og verksmiðjur breyttu verkaskiptingu og ýttu undir þéttbýlismyndun. Franska byltingin hófst 1789. Fyrri heimsstyrjöld stóð 1914–1918, kreppan mikla hófst 1929 og síðari heimsstyrjöld stóð í Evrópu 1939–1945.",
       "Sameinuðu þjóðirnar urðu til 1945. Á tímum kalda stríðsins tókust Bandaríkin og Sovétríkin á um áhrif víða um heim. Fall Berlínarmúrsins 1989 var táknræn breyting og Sovétríkin liðu undir lok 1991."],
      ["Hver talar og hvenær?",
       "Frumheimild gefur beina innsýn í það sem verið er að rannsaka. Dagbók frá verkfalli getur sagt mikið um upplifun höfundar en lítið um sjónarmið allra þátttakenda. Spurðu hver samdi heimildina, fyrir hvern og í hvaða tilgangi. Berðu frásögnina saman við óháðar heimildir."] ],
    example:["Tímasetning skiptir máli","Dagblað frá 1919 getur fjallað um Ísland sem fullvalda konungsríki. Lýðveldisstofnunin var þá enn fram undan."]
  },
  sal: {
    name:"Sálfræði", icon:"brain", count:3, source:["OpenStax · Virk skilyrðing",books+"psychology-2e/pages/6-3-operant-conditioning"],
    intro:"Nám, minni, hugsun og rannsóknarsnið",
    parts:[
      ["Tvær gerðir skilyrðingar",
       "Í klassískri skilyrðingu lærast tengsl milli áreita. Hljóð sem fer ítrekað á undan fæðu getur síðar eitt og sér kallað fram munnvatnsrennsli. Í virkri skilyrðingu breytir afleiðing hegðunar líkum á að hún endurtaki sig.",
       "Styrking eykur tíðni hegðunar og refsing dregur úr henni. Jákvætt merkir að áreiti bætist við, neikvætt að áreiti hverfur. Greindu fyrst hvort hegðunin eykst, síðan hvað bætist við eða hverfur."],
      ["Minni og skekkjur",
       "Vinnsluminni heldur takmörkuðum upplýsingum tiltækum meðan unnið er með þær. Langtímaminni geymir meðal annars minningar um eigin upplifun og merkingu hugtaka. Endurheimt úr minni án stuðnings og dreifð upprifjun geta styrkt langtímaminni.",
       "Staðfestingarskekkja felst í að veita gögnum í samræmi við eigin hugmyndir meiri athygli. Í tilraun breytir rannsakandi frumbreytu og mælir fylgibreytu. Slembiskipting í hópa dregur úr kerfisbundnum mun þeirra í upphafi."] ],
    example:["Hvað styrkir hegðunina?","Nemi fer fyrr að vinna til að komast hjá óþægilegum áminningum og gerir það sífellt oftar. Áminningarnar hverfa og hegðunin eykst. Þetta er neikvæð styrking."]
  },
  alm: {
    name:"Almenn þekking", icon:"globe", count:100, source:["HÍ · Sýnishorn B (PDF)",samples+"synishorn_b_2024.pdf"],
    intro:"Landafræði, samfélag, vísindi og menning",
    parts:[
      ["Kort af heiminum",
       "Byggðu upp tengsl í stað þess að muna stakar höfuðborgir. Dóná rennur um Vín, Bratislava, Búdapest og Belgrad á leið til Svartahafs. Níl rennur norður í Miðjarðarhaf. Súesskurður tengir Miðjarðarhaf og Rauðahaf, en Panamaskurður Atlantshaf og Kyrrahaf.",
       "Á Íslandi er Vatnajökull stærsti jökullinn að flatarmáli og þar er Hvannadalshnúkur, hæsti tindur landsins. Þjórsá er lengsta áin og rennur til sjávar á Suðurlandi. Merktu staðina inn á autt kort og athugaðu síðan afstöðuna."],
      ["Stofnanir og listir",
       "Aðsetur Sameinuðu þjóðanna er í New York. Alþjóðaheilbrigðismálastofnunin, WHO, er með höfuðstöðvar í Genf. UNESCO sinnir menntun, vísindum og menningu. Berðu saman skammstöfun, verkefni og aðsetur þegar þú lest fréttir.",
       "Tengdu verk við höfund og listgrein. Halldór Laxness samdi Sjálfstætt fólk og hlaut bókmenntaverðlaun Nóbels 1955. Jón Leifs samdi hljómsveitarverkið Heklu. Edvard Munch málaði Ópið og Pablo Picasso Guernicu."],
      ["Náttúra og fréttalestur",
       "Frá sólu raðast reikistjörnurnar Merkúríus, Venus, jörðin, Mars, Júpíter, Satúrnus, Úranus og Neptúnus. Ljósár er vegalengd. Þurrt loft við yfirborð jarðar er um 78% nitur og 21% súrefni.",
       "Almenn þekking hefur engan afmarkaðan bókalista. Veldu vikulega frétt úr vísindum, menningu og alþjóðamálum. Skráðu í hverju tilviki stað, persónu eða stofnun og hvað gerðist. Reyndu að rifja tengslin upp tveimur dögum síðar."] ],
    example:["Ein frétt, þrjár spurningar","Ef frétt nefnir ráðstefnu WHO í Genf skaltu rifja upp hvað skammstöfunin merkir, í hvaða landi Genf er og hvernig verkefni WHO eru frábrugðin verkefnum UNESCO."]
  },
  rok: {
    name:"Rökfærsla og upplýsingalæsi", icon:"logic", count:20, source:["HÍ · Sýnishorn B (PDF)",samples+"synishorn_b_2024.pdf"],
    intro:"Forsendur, ályktanir og túlkun gagna",
    parts:[
      ["Hvað leiðir af forsendunum?",
       "Settu rök í formið ef A þá B. Sé A satt verður B satt. Sé B ósatt getur A ekki verið satt. Það eitt að B sé satt nægir þó ekki til að sanna A. Sé hver skurðlæknir læknir getur annar læknir vel haft aðra sérgrein.",
       "„Allir A eru B“ lýsir innifali. Setningin „sum B eru C“ segir ekkert öruggt um skörun A og C. Prófaðu að búa til eitt mótdæmi. Ef það samræmist öllum forsendum er niðurstaðan ekki nauðsynleg."],
      ["Berðu saman rétta hópa",
       "Leitaðu að nefnaranum. Breyting úr 4% í 6% er tvö prósentustig. Hlutfallsleg aukning er aftur á móti (6 − 4)/4 = 50%. Þegar hópar eru misstórir skaltu leggja saman fjölda og deila með heildarfjölda í stað þess að taka einfalt meðaltal hlutfalla.",
       "Ef tvær stærðir breytast saman skaltu spyrja hvort þriðja breyta geti skýrt báðar. Skoðaðu líka hverjir vantar í gögnin. Ályktun um alla nemendur út frá þeim sem mæta í aukatíma getur verið skekkt vegna sjálfvals."],
      ["Leggðu mat á heimildir",
       "Leitaðu að upphaflegri rannsókn. Athugaðu dagsetningu, úrtak, samanburðarhóp og hvað var raunverulega mælt. Tvær fréttir sem byggja á sömu könnun eru ein gagnauppspretta. Greindu niðurstöður frá túlkun blaðamanns eða hagsmunaaðila."] ],
    example:["Tvö ólík hlutföll","Í hópi A ná 8 af 10 prófi en í hópi B ná 45 af 90. Samtals ná 53 af 100 eða 53%. Einfalt meðaltal 80% og 50% gæfi litla hópnum allt of mikið vægi."]
  },
  sid: {
    name:"Siðfræði", icon:"scale", count:4, source:["HÍ · Siðfræðidæmi í sýnishorni B (PDF)",samples+"synishorn_b_2024.pdf"],
    intro:"Álitamál, sjónarmið og stutt rökstudd svör",
    parts:[
      ["Orðaðu áreksturinn",
       "Settu þig í spor heilbrigðisstarfsmanns. Útskýrðu fyrst hverjir eiga hlut að máli og hvaða sjónarmið togast á. Sjálfræði snýst um að virða upplýst val fólks. Velferð og skylda til að forðast skaða geta kallað á aðstoð sem einstaklingurinn vill ekki þiggja. Réttlæti snýr meðal annars að sanngjarnri skiptingu takmarkaðra gæða. Aðgangur að þjónustu getur til dæmis ráðist af því hvort fólki standi fleiri en ein bókunarleið til boða.",
       "Skildu staðreyndir frá ályktunum. Ef við vitum aðeins að einstaklingur þegir í viðtali vitum við ekki hvort hann samþykkir tillögu, skilur hana eða óttast að andmæla. Segðu hvaða spurningu þú myndir spyrja og hvernig svarið gæti breytt afstöðu þinni."],
      ["Veldu leið og rökstyddu",
       "Nefndu tvo raunhæfa kosti og helstu afleiðingu hvors fyrir þá sem eiga í hlut. Taktu svo afstöðu og segðu hvað þú myndir gera fyrst. Lýstu því hvernig þú myndir ræða við viðkomandi, gæta trúnaðar og afla aðstoðar ef eigin þekking eða umboð dugar ekki.",
       "Lestu svarið yfir. Kemur fram hvers vegna valin leið er sanngjörn? Fékk sjónarmið þess sem er ósammála þér sanngjarna umfjöllun? Geturðu stytt textann án þess að missa röksemd? Fleiri en ein niðurstaða getur verið vel rökstudd."],
      ["Sjálfsmat á æfingavefnum",
       "Berðu svarið saman við fimm atriði fyrir hvert tilvik. Merktu eingöngu við það sem kemur fram í eigin texta. Hvert atriði gefur tvö æfingastig. Matsatriðin og sýnisvörin eru samin fyrir þennan vef og HÍ notar eigið mat."] ],
    example:["Frá almennu svari að skýru skrefi","„Ég myndi virða sjálfræði hennar“ segir hvaða gildi skiptir máli. Bættu við framkvæmdinni. „Ég myndi bjóða henni einkasamtal, spyrja hvað hún vill að fjölskyldan fái að vita og staðfesta með henni hver eigi að vera viðstaddur.“"]
  }
};

// Íslenskt ítarefni. Númer vísar í undirkafla og tengir efnið við spurningar.
const visindi = (part,title,id) => [part,title,"Vísindavefur HÍ","https://www.visindavefur.is/svar.php?id="+id];
const edbook = (part,title,slug) => [part,title,"Háskóli Íslands","https://edbook.hi.is/"+slug+".html"];
const samfelag = (title,page) => [1,title,"Á ferð um samfélagið","https://vefir.mms.is/flettibaekur/namsefni/a_ferd_um_samfelagid/"+page+"/"];
const icelandic = {
  nat:[
    visindi(1,"Frumulíffæri dýra og plantna",2987),
    visindi(1,"Hlutverk hvatbera",52413),
    visindi(2,"Gen og erfðaupplýsingar",3726),
    visindi(3,"Hjartahringurinn",7025),
    visindi(4,"Hringrás kolefnis",4440),
    visindi(4,"Orsakir jarðskjálfta",47958)
  ],
  efn:[
    edbook(1,"Atóm, sameindir og mól","undirbuningur_efn/kafli02"),
    edbook(1,"Efnatengi og lögun sameinda","undirbuningur_efn/kafli05"),
    edbook(2,"Efnajöfnur og takmarkandi hvarfefni","undirbuningur_efn/kafli03"),
    edbook(3,"Sýrur, basar og sýrustig","undirbuningur_efn/kafli10"),
    edbook(4,"Efnajafnvægi","undirbuningur_efn/kafli09")
  ],
  sta:[
    edbook(1,"Algebra, veldi og rætur","undirbuningur_stae/kafli01"),
    edbook(1,"Jöfnur og ójöfnur","undirbuningur_stae/kafli02"),
    edbook(2,"Föll og gröf þeirra","undirbuningur_stae/kafli05"),
    edbook(2,"Afleiður og keðjureglan","stae104g/kafli03"),
    edbook(3,"Líkur og skilyrtar líkur","tolfraedi_fra_grunni/kafli05")
  ],
  edl:[
    edbook(1,"Hraði og hröðun","undirbuningur_edl/kafli03"),
    edbook(1,"Kraftar og lögmál Newtons","undirbuningur_edl/kafli05"),
    edbook(2,"Vinna og orka","undirbuningur_edl/kafli06"),
    visindi(3,"Munurinn á rafstraumi og spennu",55548)
  ],
  isl:[
    visindi(1,"Fallstjórn sagnarinnar að langa",63921),
    visindi(2,"Orðatiltæki og málshættir",4033),
    visindi(3,"Rómantíska stefnan",17905)
  ],
  ens:[
    [2,"Enskur málvísir með íslenskum skýringum og æfingum","Skólavefurinn","https://skolavefurinn.is/sites/default/files/_vefsidur/enskur-malvisir/ensk-malfraedi.vefur_is/index.html"],
    [1,"Íslensk-ensk orðabók","Árnastofnun","https://enska.arnastofnun.is/"]
  ],
  fel:[
    samfelag("Félagsmótun, viðmið og gildi",21),
    samfelag("Félagsleg staða og hlutverk",41),
    visindi(2,"Þýði og úrtak í rannsóknum",6352)
  ],
  sag:[
    [1,"Saga Alþingis (PDF)","Alþingi",subjects.sag.source[1]],
    visindi(2,"Iðnbyltingin og breyttir atvinnuhættir",5385)
  ],
  sal:[
    [1,"Klassísk og virk skilyrðing (PDF)","Fyrirlestur í sálfræði","https://www.gba.is/salsju/glaerur/atferli2.pdf"],
    visindi(2,"Hvernig heilinn geymir minningar",607)
  ],
  alm:[
    visindi(1,"Þjórsá og vatnasvið hennar",2212),
    visindi(3,"Reikistjörnurnar átta og breytt flokkun Plútós",1280)
  ],
  rok:[
    visindi(1,"Gagnrýnin hugsun og rök",65785),
    visindi(2,"Sýndarfylgni og orsakir",84412),
    [3,"Gagnrýnin hugsun og mat á heimildum","Setberg · HÍ","https://setberg.hi.is/is/gagnrynin-hugsun"]
  ],
  sid:[
    visindi(1,"Siðferði og siðfræði",5247),
    [2,"Siðareglur lækna um ábyrgð, sjálfræði og trúnað (PDF)","Læknafélag Íslands","https://www.lis.is/static/files/Frettir/codex-ethicus-2021-9.-utgafa-1.pdf"]
  ]
};
