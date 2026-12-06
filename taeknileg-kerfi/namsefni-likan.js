const namsefniLikan = (() => {
  // Page numbers count from the first page of each PDF, including the book cover.
  const book = (page, section) => ["book", page, "Kafli " + section];
  const quiz = (page, question, topic) => ["likan", page, "Spurning " + question + " · " + topic];
  const spring = book(29, "5.1 · Hreyfing eftir beinni línu");
  const motion = book(30, "5.1 · Hreyfing eftir beinni línu");
  const forceBalance = book(31, "5.1 · Hreyfing eftir beinni línu");
  const fluid = book(48, "7.1 · Vökvar");
  const linearTank = book(26, "4 · Líkön");
  const linkedTanks = book(54, "7.3 · Dæmi");
  const thermometer = book(58, "8 · Varmi");
  const doubleRoot = book(67, "10.1 · Hefðbundin leið");
  const freeMotion = book(68, "10.1 · Hefðbundin leið");
  const transformTable = book(69, "10.2 · Með aðstoð Laplace vörpunar");
  const shift = book(70, "10.2 · Með aðstoð Laplace vörpunar");
  const derivative = book(71, "10.2 · Með aðstoð Laplace vörpunar");
  const fractions = book(72, "10.2 · Með aðstoð Laplace vörpunar");
  const transfer = book(81, "11 · Yfirfærsluföll og blokkrit");
  const blocks = book(84, "11 · Yfirfærsluföll og blokkrit");
  const firstPole = book(89, "12.2 · Kerfi fyrstu gerðar");
  const firstStep = book(90, "12.2 · Kerfi fyrstu gerðar");
  const secondForm = book(91, "12.3 · Kerfi annarrar gerðar");
  const secondPoles = book(92, "12.3 · Kerfi annarrar gerðar");
  const disturbance = book(137, "17.4 · Deyfing truflana");
  const pControl = book(147, "18.1 · P stýring");
  const mechanics = quiz(2, 1, "Kraftar, hreyfijafna og yfirfærslufall");
  const damping = quiz(3, 2, "Náttúruleg tíðni, dempun og jafnvægisgildi");
  const peaks = quiz(4, 2, "Topptími, yfirskot og jafnvægistími");
  const tank = quiz(6, 3, "Massajafnvægi og diffurjafna tanks");
  const draining = quiz(7, 3, "Tímastuðull og tæmingartími");
  const power = quiz(7, 3, "Tiltækt vökvaafl");
  const sensor = quiz(8, 4, "Blokkrit og villumerki");
  const feedback = quiz(9, 4, "Lokað yfirfærslufall og póll");
  const error = quiz(10, 4, "Stöðuskekkja");

  const entries = {};
  function addLevel(level, rows) {
    rows.forEach(([note, ...refs], index) => {
      const number = String(index + 1).padStart(2, "0");
      entries["likan-u" + level + "-" + number] = { note, refs };
    });
  }

  addLevel(1, [
    ["Önnur tímaafleiða færslunnar er hröðunin. Massi getur því verið á hreyfingu þótt nettókrafturinn sé núll, svo lengi sem hraðinn helst fastur.", motion],
    ["Merktu staðsetningu hvors enda á ás. Lengdarmunurinn eftir færsluna fæst með því að draga staðsetningar endanna hvor frá annarri, svo sameiginlega færslan fellur út.", mechanics],
    ["Demparinn tekur orku úr hreyfingunni. Þegar massinn fer til hægri þarf demparakrafturinn því að vísa til vinstri til þess að hægja á honum.", motion, mechanics],
    ["Í lögmáli Hookes lýsir k því hve mörg newton þarf fyrir hvern metra af lengingu. Tvöföld stífni merkir því tvöfaldan kraft fyrir sömu lengingu.", spring],
    ["Veldu hægri sem jákvæða stefnu áður en þú leggur kraftana saman. Formerki summunnar ákvarðar stefnu hröðunarinnar jafnvel þótt upphafshraðinn sé óþekktur.", motion],
    ["Við núllupphafsskilyrði má skrifa Y(s) = G(s)U(s). Sama G(s) lýsir kerfinu hvort sem inntakið er þrep, púls eða annað merki.", transfer],
    ["Þrep lýsir því að kveikt sé á föstu inntaki. Ef slökkva ætti aftur eftir tiltekinn tíma þyrfti að bæta við öðru þrepi með gagnstæðu formerki.", shift],
    ["Þegar fastaliður nefnarans er 1 má bera hann beint saman við τs + 1. Teljarinn ræður stærð lokabreytingarinnar en τ segir hve lengi hún tekur.", firstPole, firstStep],
    ["Í jafnvægi er úttakið hætt að breytast. Settu s = 0 í yfirfærslufall stöðugs kerfis til að finna hlutfallið milli varanlegrar úttaksbreytingar og inntaksbreytingar.", firstStep],
    ["Eftir einn tímastuðul er hlutfallið exp(−1) enn eftir af upphaflega frávikinu frá jafnvægi. Sá hluti breytingarinnar sem þegar er kominn fram er því 1 − exp(−1).", firstStep],
    ["Hæsta veldi s í styttum nefnara segir til um stig kerfisins. Hér er teljarinn fasti, svo hvorug rót nefnarans getur styst út.", secondForm],
    ["Markdempun skilur að svörun með sveiflum og svörun án þeirra. Hlutfallið ζ ber dempun kerfisins saman við þessi mörk og er því óháð vali á einingum.", secondPoles],
    ["Mældu fyrst umframfrávikið frá nýja jafnvæginu. Deildu síðan með allri jafnvægisbreytingunni frá upphafsstöðu til að fá hlutfallslegt yfirskot.", peaks],
    ["Teldu frá augnablikinu þegar inntakið breytist. Í staðlaða undirdeyfða kerfinu birtist fyrsti toppurinn eftir hálfan sveiflutíma deyfðu sveiflunnar.", peaks],
    ["Í frávikinu frá lokagildinu margfaldast sveiflan með fallandi veldisfalli. Hver toppur sömu megin við lokagildið verður því minni en sá á undan.", secondPoles],
    ["Hugsaðu um eina sekúndu í einu. Breytingin á því vatni sem tankurinn geymir er það sem bættist við á sekúndunni að frádregnu því sem rann út.", tank],
    ["Vatnsborðið getur staðið kyrrt á meðan vatn flæðir í gegnum tankinn. Hæðin helst föst þegar ekkert rúmmál safnast upp á hverri sekúndu.", tank],
    ["Í tanki með lóðréttum veggjum myndar hækkunin lag með flatarmálið A og þykktina Δh. Rúmmál þess er viðbótin við það vatn sem fyrir var.", fluid, tank],
    ["Ef hæðin tvöfaldast tvöfaldast stöðuþrýstingurinn við botninn. Fasta línulega viðnámið í dæminu breytir þeirri aukningu í jafn mikla hlutfallslega aukningu rennslis.", fluid, tank],
    ["Rúmmálsrennsli mælir hversu mikið rúmmál fer um þversnið á hverri sekúndu. Massarennsli fengist með því að margfalda rúmmálsrennslið með eðlismassa.", fluid],
    ["Jákvæð skekkja segir að mælimerkið liggi undir óskgildinu. Samanburðarhnúturinn notar mismuninn til að gefa stýringunni bæði stærð og stefnu fráviksins.", sensor],
    ["Hlutfallsstýrir notar skekkjuna á þessu augnabliki. Ef skekkjan tvöfaldast tvöfaldast stýriboðið, að því gefnu að K haldist fast.", pControl],
    ["Rektu örina frá úttakinu í gegnum nemann að mínusmerkinu. Þar fær stýringin upplýsingar um hvernig kerfið svaraði síðasta stýriboði.", sensor],
    ["Með eininganema hafa úttak og endurgjafarmerki sama gildi á hverju augnabliki. Því má setja y beint inn í samanburðinn við óskgildið.", sensor],
    ["Það er mínusmerkið við mæligreinina sem ræður breytingunni. Með föstu óskgildi fæst Δe = −Δy, óháð upphafsgildi skekkjunnar.", sensor],
  ]);

  addLevel(2, [
    ["Notaðu mismun endafærslanna sem lengingu og færðu sentímetra í metra áður en þú margfaldar með stífninni. Jákvætt formerki táknar tog í átt að festipunktinum í þessu dæmi.", mechanics, spring],
    ["Þegar veggurinn er kyrr er demparakrafturinn á massann −cẏ. Við neikvæðan hraða verður krafturinn jákvæður og vinnur þannig gegn ferð massans.", mechanics],
    ["Í kyrrstöðu eru bæði hraði og hröðun núll. Látum því gorminn einan bera ytra álagið og breytum svo niðurstöðunni úr metrum í sentímetra.", forceBalance],
    ["Strax eftir að festipunkturinn færist hefur massinn enn sína upphafsstöðu og upphafshraða. Gormurinn getur samt þegar verið spenntur og valdið hröðun.", mechanics, motion],
    ["Skoðaðu hversu hratt fjarlægðin milli endanna breytist. Fari þeir jafnhratt í sömu átt breytist lengd demparans ekkert, jafnvel þótt hann ferðist allur með þeim.", motion, mechanics],
    ["Almenna reglan gefur sY(s) að frádregnu upphafsgildi y. Upphafsskilyrðið í dæminu er einmitt ástæðan fyrir því að síðari liðurinn fellur brott.", derivative],
    ["Fast inntak frá byrjun tímans jafngildir þreföldu einingarþrepi. Laplace-vörpun er línuleg, svo stærð þrepsins flyst óbreytt út fyrir vörpunina.", shift, transformTable],
    ["Við vörpun fæst sami þátturinn Y(s) í báðum liðunum sem innihalda úttakið. Taktu hann út fyrir sviga til að sjá hvaða margliða endar í nefnaranum.", derivative, transfer],
    ["Póllinn p gefur svipula liðinn exp(pt). Eftir τ = −1/p hefur hann minnkað í exp(−1) af upphafsgildi sínu.", firstPole],
    ["Greindu þrephæðina frá mögnun kerfisins. Stöðumögnunin gefur lokabreytingu fyrir eina inntakseiningu og því þarf að skala hana með raunverulegri þrephæð.", firstStep],
    ["Þegar stuðullinn við s² er einn er fastaliður nefnarans ωₙ². Taktu jákvæðu kvaðratrótina til að fá horntíðnina sjálfa.", secondForm, damping],
    ["Finndu fyrst ωₙ af fastaliðnum. Deildu svo stuðlinum við s með 2ωₙ, því í staðalforminu stendur 2ζωₙ fyrir framan s.", secondForm, damping],
    ["Nefnarinn hefur tvöfaldan neikvæðan raunpól. Hann liggur við mörkin þar sem samoka tvinntölupólar renna saman og frjálsa svörunin hættir að sveiflast.", secondPoles],
    ["Raunhluti pólanna lýsir því hve hratt útslagið deyr út. Stærð þverhlutans stendur við tímann í sínus- og kósínusliðunum og gefur því horntíðnina.", freeMotion, secondPoles],
    ["Þrepsvörun getur farið inn í vikmörkin oftar en einu sinni. Við mælingu jafnvægistíma gildir síðasta innkoman sem heldur út þann tíma sem svörunin er skoðuð.", peaks],
    ["Settu h/R fyrir útstreymið í Aḣ = qinn − qút og margfaldaðu með R. Stuðullinn við ḣ er þá AR og einingin m² · s/m² verður sekúndur.", tank, draining],
    ["Hér er R skilgreint út frá vatnshæð. Deildu hæðinni með rennslinu í m³/s til að fá hve mikla hæð þarf fyrir hverja rennsliseiningu.", draining],
    ["Umbreyttu fyrst nettórennsli úr lítrum í rúmmetra á sekúndu. Dreifðu síðan rúmmálinu yfir þversnið tanksins til að breyta rúmmálshraða í hæðarhraða.", tank],
    ["Við tæmingu er nýja jafnvægishæðin núll. Öfugt við hækkandi þrepssvörun er því exp(−t/τ) beint hlutfall þess vatnsborðs sem enn stendur eftir.", draining],
    ["Á hverri sekúndu fellur massinn ρq um virku fallhæðina. Margfaldaðu massann á sekúndu með stöðuorku hvers kílógramms, gH, til að fá afl í vöttum.", power],
    ["Skrifaðu y = L(r − y) og safnaðu báðum liðunum sem innihalda y sömu megin. Þannig sést hvers vegna neikvæða endurgjöfin gefur plús í nefnaranum.", feedback],
    ["Við jafnvægi má nota fastar magnanir í stað yfirfærslufallanna. Framrásin magnar skekkjuna sem eftir stendur eftir samanburðinn við úttakið.", feedback, error],
    ["Reiknaðu fyrst hvað neminn skilar í samanburðarhnútinn. Það er mismunurinn á óskgildinu og því mælimerki sem P-stýririnn margfaldar með K.", sensor, pControl],
    ["Gefna fallið lýsir allri lokuðu lykkjunni. Finndu því varanlegt úttak beint úr Gcl(0) og berðu það síðan saman við hæð þrepsins.", feedback, error],
    ["Byrjaðu rétt eftir samanburðarhnútinn og fylgdu merkinu eina heila umferð. Á leiðinni margfaldast það í stýringu, ferli og nema.", sensor, feedback],
  ]);

  addLevel(3, [
    ["Aðeins gormurinn tengist hreyfanlega festipunktinum. Þess vegna kemur fastinn k með inntakinu í teljarann, á meðan massinn, demparinn og gormurinn leggja allir sitt af mörkum í nefnaranum.", mechanics],
    ["Hér verka gormur og dempari sitt í hvora áttina. Gormurinn togar massann í átt að núllstöðu en demparinn spornar við neikvæðum hraða hans.", mechanics, motion],
    ["Byrjaðu á yfirfærslufalli frá krafti til færslu. Þegar úttakið verður hraði þarf að diffra færsluna, sem margfaldar teljarann með s við hvíld í upphafi.", forceBalance, derivative],
    ["Deildu hreyfijöfnunni með m og berðu fastalið nefnarans saman við ωₙ². Þyngri massi þarf lengri tíma til að sveiflast með sama gormi.", forceBalance, secondForm],
    ["Í lokastöðunni leggur demparinn ekkert til kraftajafnvægisins. Án annars lárétts álags verður gormurinn því óspenntur og massinn fylgir festipunktinum alla leið.", mechanics],
    ["Deildu allri jöfnunni með stuðlinum við y svo hún taki formið τẏ + y = Ku. K ákvarðar lokagildi einingarþrepsins og τ ræður hversu hratt ferillinn nálgast það.", firstPole, firstStep],
    ["Kljúfðu Y(s) í lið með nefnarann s og annan með nefnarann s + 2. Sá fyrri gefur fast lokagildi og sá síðari veldislið sem lætur svörunina byrja í núlli.", fractions, transformTable],
    ["Mögnunin lýsir sambandi breytinga um fyrri jafnvægispunktinn. Dragðu upphafsúttakið frá lokaúttakinu áður en þú deilir með inntaksþrepinu.", firstStep],
    ["Yfirfærslufallið lýsir kerfinu en þrepið er sérstakt inntak með vörpunina 4/s. Vörpun úttaksins er margfeldi þessara tveggja falla.", transfer, transformTable],
    ["Á fyrsta stigi er allra mest eftir af breytingunni við upphaf þrepsins. Hallinn þar jafngildir upphafsfrávikinu frá lokagildi, með réttu formerki, deildu með tímastuðlinum.", firstStep],
    ["Skrifaðu nefnarann sem (s + 1)² + 3 og finndu pólana. Stærð þverhlutans gefur tíðni sveiflunnar eftir að tekið hefur verið tillit til dempunar.", secondPoles, peaks],
    ["Jákvæði þverhluti pólsins er ωd. Fyrsti toppur þrepssvörunarinnar verður þegar fasinn ωd t nær π, svo hér þarf hálfan sveiflutíma.", peaks],
    ["Fyrir staðlaða kerfið ræðst hlutfallslegt yfirskot eingöngu af ζ. Settu 0,5 inn í veldisvísinn í formúlunni fyrir Mp og breyttu hlutfallinu í prósentur í lokin.", secondPoles, peaks],
    ["Fjögurra tímastuðla nálgunin fylgir falli sveifluhjúpsins. Notaðu stærð neikvæða raunhlutans fyrir σ, þótt þverhlutinn gefi aðra tölu.", peaks],
    ["Finndu lokagildið áður en þú notar yfirskotið. Þar sem upphafsgildið er núll er hæsta gildið lokagildið margfaldað með 1 + Mp.", damping, peaks],
    ["Vatnsjafnvægið gefur AR·Δḣ + Δh = R·Δqinn. Með frávikum frá upphafsjafnvægi má varpa jöfnunni með núllupphafsskilyrðum jafnvel þótt vatn hafi verið í tankinum fyrir þrepið.", tank, draining],
    ["Við helmingun verður veldisstuðullinn exp(−t/τ) jafn 1/2. Náttúrulegi lógaritminn gefur því t = τ ln 2, sem er styttra en einn tímastuðull.", draining],
    ["Þegar nýju jafnvægi er náð hefur útstreymið aukist jafnmikið og innrennslið. Reiknaðu hæðaraukninguna sem R·Δq og leggðu hana við upphafshæðina.", tank],
    ["Formúla könnunarinnar gefur afl vatnsins við virku fallhæðina. Aðeins hlutfallið η af því afli skilar sér frá túrbínunni, svo notaðu 0,75 fyrir 75% nýtni.", power],
    ["Við sama innrennsli krefst útstreymisviðnámið sömu lokahæðar. Breiðari tankur þarf hins vegar að taka við stærra vatnsrúmmáli fyrir hvern metra hækkunar.", tank, draining],
    ["Margfaldaðu fyrst stýrinn og ferlið til að fá framrásina. Eftir að lykkjunni er lokað kemur sama framrás bæði fyrir utan og innan liðarins 1 + KP.", feedback],
    ["Finndu fyrst núllstöð nefnarans fyrir gefið K. Hún gefur pól lokaða kerfisins og andhverfa fjarlægðar hans frá núlli gefur tímastuðulinn.", feedback, firstPole],
    ["Í einingafturvirkni gildir e = r − Le í jafnvægi. Því skiptist þrepbreyting óskgildisins milli úttaks og skekkju þannig að hluti skekkjunnar er 1/(1 + L).", error, feedback],
    ["Raunúttakið fæst með því að fara í gegnum framrásina eina. Neminn er hins vegar á leiðinni til baka, svo mögnun hans kemur inn í lykkjumögnunina í nefnaranum.", sensor, feedback],
    ["Skrifaðu lokaða nefnarann sem s + 2 + K. Póllinn er gildið á s sem gerir nefnarann að núlli og því má velja K með því að setja inn óskastaðsetninguna.", feedback],
  ]);

  addLevel(4, [
    ["Strax eftir kraftþrepið eru hraði og færsla óbreytt frá fyrra jafnvægi, þannig að auki kraftsins fer í hröðun. Í nýju jafnvægi ber gormurinn allan viðbótarkraftinn.", motion, forceBalance],
    ["Finndu lengingu gormsins og breytingarhraða hennar hvort í sínu lagi. Gormurinn togar hér til hægri en demparinn verkar til vinstri því vagninn fer hraðar til hægri en undirstaðan.", mechanics, motion],
    ["Báðir gormar bera kraft í lokastöðunni. Hreyfanlegi gormurinn lengist um u − y en vegggormurinn um y, og í jafnvægi þurfa stærðir kraftanna að vera jafnar.", mechanics, spring],
    ["Myndaðu margliðuna úr samoka pólunum og berðu hana saman við s² + (c/m)s + k/m. Massaþátturinn skiptir máli því pólagreining ein og sér gefur aðeins hlutföllin c/m og k/m.", forceBalance, secondPoles],
    ["Mældu færsluna frá þeirri stöðu þar sem gormurinn bar þegar þyngd lóðsins. Viðbótarlengingin myndar þá nettókraft upp á við og demparakraftur við sleppingu er núll vegna kyrrstöðunnar.", spring, motion],
    ["Reiknaðu bæði gömlu og nýju jafnvægisstöðuna með y′ = 0. Svörunin byrjar í þeirri gömlu og frávikið frá þeirri nýju minnkar með sama tímastuðli og við þrep frá hvíld.", firstStep, derivative],
    ["Hér geymir kerfið upphafsgildi þótt ytra inntakið sé núll. Liðurinn −y(0) í vörpun afleiðunnar flyst yfir jafnaðarmerkið og myndar teljara Y(s).", derivative],
    ["Þegar tímabundna svörunin er dáin út hækka mæling og raunhiti með sama halla. Settu þann halla fyrir y′ í 3y′ + y = u til að finna stöðugan hitamun.", thermometer, firstPole],
    ["Raðtenging margfaldar yfirfærsluföllin og gerir pólinn tvöfaldan. Tvöföld rót gefur því bæði veldislið og lið af gerðinni t sinnum sama veldisfall.", blocks, doubleRoot],
    ["Hlutfall frávikanna losar þig við óþekkta upphafsfrávikið. Notaðu sex sekúndna bilið milli mælinganna, því veldisfallið hefur á því bili minnkað í fjórðung.", firstStep],
    ["Skrifaðu nefnarann sem (s + 1)² + 9. Pólarnir gefa deyfðu tíðnina 3 rad/s og frá þrepinu að fyrsta hámarki líður hálf umferð.", secondPoles, peaks],
    ["Yfirskotsprósentan er hlutfall af breytingunni upp í 8. Sama hlutfall má nota óháð hæð þrepsins til að finna ζ með formúlunni fyrir yfirskot.", peaks],
    ["Hjúpur sveiflunnar fylgir exp(−0,8t). Þverhlutinn 2,4 ræður fjölda sveiflna innan hjúpsins en jafnvægistíminn í þessari nálgun ræðst af hjúpnum sjálfum.", peaks, secondPoles],
    ["Lokagildin gefa b/25 sem hlutfall úttaksbreytingar og inntaksbreytingar. Tíðni sveiflunnar fæst sjálfstætt úr rótum nefnarans með því að rita hann sem (s + 3)² + 16.", secondForm, secondPoles],
    ["Við sama ζ eykst ωd í sama hlutfalli og ωₙ. Tímaásinn þjappast því saman en hlutfall fyrsta yfirskots af lokabreytingunni helst óbreytt.", secondPoles, peaks],
    ["Reiknaðu hæðina fyrir og eftir breytinguna úr h = Rq. Eftir einn tímastuðul er enn exp(−1) af mismun þessara hæða eftir fyrir ofan nýju jafnvægishæðina.", tank, firstStep],
    ["Fast þversnið gerir eftirstandandi rúmmál hlutfallslegt við vatnshæðina. Tæmingin er veldisfall svo hver helmingun tekur jafnlanga stund, einnig þegar lítið er eftir.", draining],
    ["Báðar leiðirnar sjá sömu vatnshæð en rennsli þeirra leggst saman. Settu því h/R₁ + h/R₂ = h/Rj til að finna jafngildisviðnámið áður en þú notar tímastuðul tanksins.", tank, draining],
    ["Virk fallhæð við túrbínuna er það sem eftir er þegar fallhæðartöp í rörinu hafa verið dregin frá. Nýtnin segir svo hvaða hluti af vökvaaflinu við þessa hæð verður að nýtilegu afli.", power],
    ["Jafnvægismælingin ákvarðar viðnámið R = h/q, óháð stærð tanksins. Tímamælingin bætir við upplýsingunum τ = AR og gerir þannig kleift að finna A.", tank, draining],
    ["Settu s = 0 til að fá framrásarmögnunina og lokaðu svo lykkjunni með T(0) = KP(0)/(1 + KP(0)). Margfaldaðu lokaða mögnunina með breytingunni á óskgildinu.", feedback],
    ["Rektu leið truflunarinnar frá samlagningarhnútnum að úttakinu. Hún fer í gegnum ferlið eitt á þeirri leið, en mótverkunin frá allri lykkjunni gefur nefnarann 1 + KP.", disturbance],
    ["Prófaðu mögulegt úttak með því að senda það fyrst í gegnum nemann og síðan skekkjuna í gegnum framrásina. Rétt jafnvægisgildi endurskapar sjálft sig eftir þessa umferð.", sensor, feedback],
    ["Settu K/(5s + 1 + K) á staðalform með því að deila bæði teljara og nefnara með 1 + K. Þá má lesa bæði τ og stöðumögnunina úr sömu jöfnunni.", feedback, firstPole],
    ["Nefnari lokaða kerfisins ákvarðar hve hratt það nálgast jafnvægi. Stöðumögnunin ákvarðar hversu miklu af þrepinu úttakið fylgir og það sem út af stendur er skekkjan.", feedback, error],
  ]);

  addLevel(5, [
    ["Gormur og dempari bregðast við hlutfallslegri færslu og hraða, en lögmál Newtons notar algera hröðun massans. Settu því y″ = z″ + u″ í kraftajafnvægið til að sjá hvernig hröðun undirstöðunnar knýr hlutfallshreyfinguna.", mechanics, motion],
    ["Fasta tilfærslumögnunin er 1/k því aðeins gormurinn ber kyrrstöðuálag. Lestu síðan pólana af veldisfallinu og sínusnum og berðu nefnarann saman við s² + (c/m)s + k/m.", forceBalance, freeMotion],
    ["Massalausi hnúturinn krefst jafnstórs krafts í báðum gormum og lengingar þeirra leggjast saman, svo 1/kj = 1/k₁ + 1/k₂. Notaðu síðan skilyrði tvöfaldrar rótar í ms² + cs + kj til að finna markdeyfinguna.", spring, secondPoles],
    ["Í dæmi könnunarinnar er demparinn festur við vegg en hér hreyfist festipunktur hans með u. Því kemur c·u′ með inntakinu ásamt ku, en gormurinn við fasta vegginn bætir aðeins við stífni úttaksmegin.", mechanics, derivative],
    ["Berðu gefna upphafsstöðu saman við þá stöðu þar sem ky jafngildir nýja ytri kraftinum. Falli stöðurnar saman og sé upphafshraðinn núll er engin sveifla sem þarf að deyfa.", forceBalance],
    ["Reiknaðu úttakið þegar slökkt er á inntakinu. Eftir það verður gildið sem þegar náðist upphafsgildi frjálsrar svörunar sem fellur að núlli með sama tímastuðli.", firstStep, shift],
    ["Á jafnlöngum bilum minnka viðbæturnar í sama hlutfalli og frávikið frá jafnvægi. Hækkun úr 2 í 6 og síðan í 8 sýnir að næstu viðbætur verða 1, ½ og svo framvegis.", firstStep],
    ["Í líkani hitamælisins gildir τy′ = u − y. Ef e er hitamunurinn u − y og raunhitinn hækkar með halla v fæst τe′ + e = τv, þannig að hitamunurinn nálgast τv frá núlli.", thermometer, firstStep],
    ["Töf um T færir allan svörunarferilinn til hægri og gefur þáttinn exp(−Ts). Mældu tímastuðulinn frá því úttakið byrjar að bregðast við og upp að 63,2% markinu.", shift, firstStep],
    ["Hvor pólanna tveggja í kerfinu gefur sitt veldisfall og inntaksþrepið gefur fastaliðinn. Prófaðu stuðlana með því að athuga hvort y(0) sé núll og hvort lokagildið sé jafnt stöðumögnuninni.", transformTable, fractions],
    ["Topptíminn ákvarðar þverhluta pólsins með ωd = π/tp. Þegar Mp er skrifað sem exp(−σtp) fæst líka raunhlutinn −σ, svo nefnarinn er (s + σ)² + ωd².", peaks, secondPoles],
    ["Milli tveggja aðliggjandi toppa sömu megin við jafnvægi líður einn heill sveiflutími T. Notaðu ωd = 2π/T fyrir tíðnina og exp(−σT) fyrir hlutfall toppfrávikanna.", freeMotion, secondPoles],
    ["Prófaðu upphaf og lok sitt í hvoru lagi. Fyrir einingarþrep frá hvíld gefur upphafsgildisreglan y′(0⁺) sem markgildi sG(s) þegar s vex ótakmarkað, en G(0) gefur lokagildið.", derivative, transfer],
    ["Í gefinni nálgun fæst hraði hjúpsins σ af jafnvægistímanum. Settu pólana −σ ± jωd í þættina tvo og margfaldaðu þá saman til að fá nefnara með rauntölustuðlum.", peaks, secondPoles],
    ["Samoka rætur gefa almenna lausn exp(−t)·[A cos(2t) + B sin(2t)]. Notaðu y(0) til að finna A og diffraðu síðan alla margfeldislausnina áður en þú notar y′(0) til að finna B.", freeMotion],
    ["Skráðu sérstakt rúmmálsjafnvægi fyrir hvorn tank. Flæðið milli þeirra kemur með mínusmerki í þeim fyrri og plúsmerki í þeim seinni, svo H₁ má fella út þegar jöfnunum tveimur er varpað.", linkedTanks, tank],
    ["Halli útstreymisferilsins í vinnupunktinum gefur breytingu á rennsli á hvern metra hæðar. Andhverfa hallans er viðnámið fyrir litlar breytingar og margfeldi þess við A gefur staðbundinn tímastuðul.", linearTank],
    ["Fyrir örlitla hæðarbreytingu gildir dV = A(h) dh, jafnvel þótt þversniðið sé breytilegt. Þegar A(h) = ah og qút = h/R fæst sami hæðarþáttur beggja vegna í rúmmálsjafnvæginu, svo lækkunarhraðinn helst fastur.", fluid, tank],
    ["Í aflformúlu könnunarinnar er hér sett H = 6 − 200q. Afl sem fall af q verður þá fleygbogi sem opnast niður og hámarkið er þar sem afleiða q(6 − 200q) verður núll.", power],
    ["Skiptu ferlinu við augnablikið þegar innrennslið minnkar aftur. Eftir það deyr frávikið frá upphaflegu hæðinni út, og upphafsstærð þess fráviks er sú hækkun sem náðist á fyrsta tímabilinu.", tank, firstStep],
    ["Skrifaðu aðskilin skilyrði fyrir 1/(3 + 2K) og fyrir skekkjuhlutfallið 3/(3 + 2K). Þar sem bæði minnka þegar K hækkar velurðu stærri neðri mörkin sem ójöfnurnar gefa.", feedback, error],
    ["Einangraðu fyrst alla framrásina í jöfnunni T = CP/(1 + CP). Þá fæst CP = T/(1 − T) og síðasta skrefið er að deila með þekktri stýringunni.", feedback],
    ["Ferlið 1/s safnar inntakinu, svo úttakið getur aðeins haldist fast ef u + d = 0. Til að P-stýririnn framleiði mótboðið −d þarf varanleg skekkja með gagnstæðu formerki við truflunina.", disturbance, pControl],
    ["Reiknaðu annars vegar hvað ferlið gerir í jafnvægi, y = P(0)Ke, og hins vegar hvað neminn segir stýringunni, e = r − (y + 0,5). Sömu y og e þurfa að uppfylla báðar jöfnur.", sensor, pControl],
    ["Settu hreyfifræði nemans inn í lykkjufallið áður en þú formar lokaða nefnarann (s + 1)(2s + 1) + K. Til að fá markdeyfingu þarf þessi annars stigs margliða að hafa tvöfalda neikvæða rót.", feedback, doubleRoot],
  ]);

  return entries;
})();
