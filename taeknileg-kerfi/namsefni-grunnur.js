const namsefniGrunnur = (() => {
  // Pages are counted from the first page of each PDF, including the cover.
  const book = (page, section) => ["book", page, "Kafli " + section];
  const quiz = (source, page, question, topic) => [source, page, "Spurning " + question + " · " + topic];
  const entry = (note, ...refs) => ({ note, refs });

  const models = book(21, "4 · Líkön");
  const tankBalance = book(25, "4 · Líkön");
  const tankNearEquilibrium = book(27, "4 · Líkön");
  const capacitor = book(40, "6 · Rafrásir");
  const rc = book(44, "6.1 · Dæmi");
  const feedback = book(82, "11 · Yfirfærsluföll og blokkrit");
  const firstOrder = book(90, "12.2 · Kerfi fyrstu gerðar");
  const secondOrder = book(92, "12.3 · Kerfi annarrar gerðar");
  const design = book(103, "14 · Vinnuferli");
  const integration = book(104, "14 · Vinnuferli");
  const signals = book(107, "15 · Mæling");
  const pulses = book(110, "15.1.2 · Ljós");
  const sensorProperties = book(113, "15.2 · Val á nemum");
  const torque = book(120, "16.2 · Hefðbundnir jafnstraumshreyflar");
  const shaftPower = book(121, "16.2 · Hefðbundnir jafnstraumshreyflar");
  const phaseMargin = book(132, "17.1 · Stöðugleiki");
  const delay = book(133, "17.1 · Stöðugleiki");
  const steadyError = book(134, "17.2 · Skekkja í jafnvægisstöðu");
  const rise = book(135, "17.3 · Hraði svörunar");
  const disturbance = book(137, "17.4 · Deyfing truflana");
  const pControl = book(147, "18.1 · P stýring");
  const piControl = book(148, "18.2 · PI stýring");
  const pidControl = book(151, "18.4 · PID stýring");
  const springQuiz = quiz("likan", 2, 1, "Kraftar og hreyfijafna");
  const peaksQuiz = quiz("likan", 4, 2, "Topptími, yfirskot og jafnvægistími");
  const tankQuiz = quiz("likan", 6, 3, "Massajafnvægi og útflæði");
  const tankPowerQuiz = quiz("likan", 7, 3, "Tæming og tiltækt afl");
  const loopQuiz = quiz("likan", 9, 4, "Póll lokaðs kerfis");
  const sensorQuiz = quiz("honnun", 2, 1, "Næmi, línuleiki og viðbragðstími nema");
  const motorStartQuiz = quiz("honnun", 4, 2, "Ræsing, lausagangur og hámarksafl");
  const motorLoadQuiz = quiz("honnun", 5, 2, "Afl og nýtni við álag");
  const disturbanceQuiz = quiz("honnun", 7, 3, "Yfirfærsluföll frá óskgildi og truflun");
  const wearQuiz = quiz("honnun", 8, 3, "Slit í loka og frávik í mælingu");
  const speedQuiz = quiz("honnun", 10, 4, "Skurðtíðni og fasaöryggi");

  return {
    n1: entry("Í spennuskiptinum í kafla 15.1.1 er úttakið spennan yfir hlutanum sem tengist jörð. Þar sem mælirinn tekur hverfandi straum rennur sami straumur um bæði viðnámin. Neðra viðnámið fær því 4,40/6,60 af fæðisspennunni.", book(109, "15.1.1 · Færsla")),
    n2: entry("Næmi er breyting úttaks á hverja einingu inntaks. Endapunktarnir gefa 4,00 V á hver 200 kPa. Fyrstu 0,50 V eru spenna við núllþrýsting og þarf að draga þær frá aflestrinum áður en honum er breytt í þrýsting.", sensorProperties, sensorQuiz),
    n3: entry("Kafli 15 tengir hliðrænt merki við tölvu með A/D-breyti og skilgreinir upplausn sem minnstu greinanlegu breytinguna. Hér er þeirri hugmynd beitt á 12 bita tölugildi. Hvert þeirra stendur fyrir eitt af 4096 jafn breiðum spennubilum.", signals, sensorProperties),
    n4: entry("Teikningin í dæmi 6.1.5 hefur sömu tengingu. Straumurinn um viðnámið hleður þéttinn, svo (u − y)/R = C·dy/dt. Þegar jafnan er skrifuð RC·dy/dt + y = u sést að RC er tímastuðullinn.", rc, capacitor),
    n5: entry("Í ljósnemadæmi bókarinnar breytist rafmerkið þegar ljós fellur á nemann. Prófaðu þinn nema fyrst í þekktu ljósi og myrkri. Ef hann bregst rétt við geturðu síðan mælt hvort lampinn fái spennu. Lítil hitabreyting ein og sér greinir ekki hvar bilunin liggur.", pulses),

    v1: entry("Kafli 15 sýnir hvernig stafrænn nemi getur kóðað mælingu í fjölda púlsa. Hér standa tvær rísandi brúnir fyrir einn snúning. Deildu talningunni með tveimur og mælitímanum og margfaldaðu svo snúninga á sekúndu með 60.", signals),
    v2: entry("Kafli 15 sýnir að lengd púls getur borið upplýsingar. Í þessari PWM-æfingu lýsir vinnulotan þeim hluta hverrar lotu sem merkið er hátt. Finndu fyrst alla lotuna með T = 1/f og taktu síðan 35% af henni.", signals),
    v3: entry("Afljafna hreyfilsins tengir saman vægi og hornhraða, P = Mω. Einn snúningur er 2π radíanar og ein mínúta er 60 sekúndur. Þess vegna verður að breyta 1500 sn./mín. í rad/s áður en margfaldað er með væginu.", shaftPower),
    v4: entry("Í hreyfildæmi hönnunarkönnunarinnar er aflið sem fer út á öxli borið saman við rafaflið sem fer inn. Hér liggja mælipunktarnir sitt hvorum megin við bæði mótor og gír. Hlutfallið 9,0 W/(24 V · 0,50 A) tekur því með tap í báðum.", motorLoadQuiz),
    v5: entry("Spurningin um 95–100% vinnulotu er verkleg útfærsla á sannprófun í kafla 14. Staðfestu hvaða merki berst til viftunnar og mældu stöðugan hraða óháð púlsateljaranum. Þá má greina hvort stökkið kemur frá viftunni eða talningunni.", design, signals),

    t1: entry("Í tankdæmi könnunarinnar jafngildir stöðug hæð því að inn- og útflæði séu jöfn. Hér er viðnámið skilgreint út frá hæðinni, R = h/q. Með q í m³/s gefur sú skilgreining eininguna s/m².", tankBalance, tankQuiz),
    t2: entry("Massajafnvægi bókarinnar er A·dh/dt = qinn − qút. Settu qút = h/R inn og skoðaðu frávik frá jafnvægi. Þá gefur jafnan AR·dΔh/dt + Δh = R·Δqinn bæði tímastuðulinn AR og stöðumögnunina R.", tankBalance, book(81, "11 · Yfirfærsluföll og blokkrit")),
    t3: entry("Tafla 12.1 gefur hlutfall þrepbreytingarinnar sem er komið fram eftir tiltekinn tíma. Eftir einn tímastuðul bætast um 63% af hæðarmuninum 0,12 m við upphafshæðina 0,20 m.", firstOrder),
    t4: entry("Samkvæmt töflu 12.1 er um 63% af breytingunni komið fram við t = τ. Markhæðin er því 10,0 cm + 0,632 · 5,0 cm. Leitaðu að skráða tímanum þegar mælingin er næst þeirri hæð.", firstOrder),
    t5: entry("Í massajafnvæginu ræðst halli vatnsborðsins af nettóflæði deilt með botnflatarmáli. Strax eftir þrepið hefur hæðin ekki náð að breytast, svo útflæðið heldur upphafsgildinu og allt viðbótarinnflæðið fer í að hækka borðið.", tankBalance),

    s1: entry("Kafli 18.1 gefur formið u = u₀ + Kₚe. Við of háan hita er e neikvætt en kælingin þarf að aukast. Margfeldið Kₚe þarf því að vera jákvætt og Kₚ neikvætt.", pControl),
    s2: entry("Í blokkriti bókarinnar myndast nefnarinn 1 + CG þegar mælda úttakið er dregið frá óskgildinu. Hér er CG = 6/(5s + 1), svo lokaða fallið verður 6/(5s + 7). Við stöðugt þrep gefur gildið í s = 0 lokabreytinguna.", feedback, steadyError),
    s3: entry("Heildisliður PI-stýris safnar skekkju yfir tíma. Mörkin á raunverulegu stýrimerki viftunnar breyta ekki sjálfkrafa þeirri summu. Verkleg lausn er að stöðva söfnun meðan hún ýtir reiknuðu boði lengra út fyrir 100% en leyfa henni að leiða boðið aftur inn á sviðið.", piControl, book(139, "17.6 · Stærð og tíðni stýrimerkis")),
    s4: entry("Á/af-stýringin í upphafi kafla 18 skiptir við efri og neðri mörk. Milli 30 og 32 °C ræður fyrri staða. Þannig getur sama hitagildi komið fyrir með viftuna í gangi eða stöðvaða án þess að smásveiflur kalli á ný skipti.", book(145, "18 · Stýringar")),
    s5: entry("Stöðumögnun fyrsta stigs líkans tengir þrep í inntaki við breytingu á úttaki eftir að jafnvægi næst. Hér er inntaksþrepið 15 prósentustig og hitabreytingin −3 °C. Neikvætt formerki segir að aukin kæling lækki hitann á þessu bili.", firstOrder, tankNearEquilibrium),

    p1: entry("Kafli 4 setur tilgang líkans í samhengi við þá spurningu sem það á að svara. Hér notarðu RMSE til að mæla hve nærri spáin er hæðinni. Reiknaðu spáskekkjuna á hverjum tíma, taktu meðaltal ferninganna og síðan kvaðratrótina svo niðurstaðan hafi einingu hæðar.", models),
    p2: entry("Jafnvægistími í kafla 12 miðast við að svörunin haldist innan marka. Hér gilda mörkin 34,5–35,5 °C. Fylgdu öllum seinni sýnum áður en þú telur inngöngu gilda. Taflan leyfir þér að ákvarða fyrsta skráða tímann sem stenst kröfuna.", firstOrder),
    p3: entry("Í kafla 15 kemur fram að púlsafjöldi getur geymt mæligildi. Hér jafngildir einn púls hálfum snúningi í mæliglugganum. Eftir deilingu með 0,50 s og umreikning í mínútur sérðu hversu stórt eitt talningarþrep er í sn./mín.", signals, sensorProperties),
    p4: entry("Í hönnunarkönnuninni eru P og PI bornar saman út frá hraða svörunar og stöðuskekkju. Til að bera hitastýringarnar saman á sama hátt þarftu sama upphafshita, sama þrep og sama álag. Mældu bæði tímann fram að svörun og skekkjuna eftir að jafnvægi næst.", speedQuiz, steadyError),
    p5: entry("Í neikvæðu afturvirkninni fer mælingin beint inn í skekkjureikninginn. Ef bilun verður að gildinu 0 °C getur stýringin túlkað hana sem kulda og dregið úr kælingu. Í forritinu þarf sérmerki fyrir misheppnaðan aflestur svo hægt sé að velja viðbragð við biluninni.", feedback, disturbance),

    "2025-1": entry("Deildu diffurjöfnunni með 5 til að fá formið τy′ + y = Ku. Stuðullinn við y′ er þá tímastuðullinn og K gefur lokasvörun við einingarþrepi. Nefnarinn hefur aðeins einn pól, svo stærðir á borð við topptíma sveiflu eiga hér ekki við.", firstOrder, book(85, "11.1 · Dæmi")),
    "2025-2": entry("Straumjafnan fyrir þéttinn, i = C·du/dt, sýnir hvers vegna spenna hans helst samfelld þegar rofinn opnast og straumurinn er endanlegur. Í nýja jafnvæginu er þéttistraumurinn núll. Þá ráða viðnámin tvö og lindin sem enn er tengd lokaspennunni.", capacitor, book(45, "6.1 · Dæmi")),
    "2025-3": entry("Við ræsingu er mótspenna hreyfilsins núll, svo vægið fæst úr KτU/R. Fyrir nemann eru hraði og línuleiki aðskildar kröfur. Berðu 4τ saman við 100 ms og margfaldaðu hlutfallslegt línuleikafrávik með allri hraðaspönninni.", motorStartQuiz, sensorQuiz),
    "2025-4": entry("Tankurinn hefur heildi í leiðinni frá nettóflæði til hæðar. Í stöðugri lykkju gefur það núllskekkju við þrep í óskhæð. Seinkun í lokanum bætir hins vegar fasatöf við, sem minnkar fasaöryggið og getur gert lykkjuna óstöðuga.", steadyError, delay),
    "2025-5": entry("Kafli 4 tengir líkanið við þá ákvörðun sem þú þarft að taka. Kafli 14 tengir prófun við mælanlega kröfu. Veldu eitt dæmi úr eigin vinnu og sýndu hvað verklega mælingin kenndi þér um líkanið eða hönnunina.", models, design),
    "2025-6": entry("Ristími er lesinn milli tveggja hlutfalla af lokabreytingunni og yfirskot miðast við lokagildið. Berðu báðar mælingar við kröfurnar. Heildun hjálpar við varanlega skekkju og afleiðuliður getur aukið dempun, en niðurstöðuna þarf að staðfesta í lokaðri lykkju.", rise, pidControl),

    "likan-1": entry("Teiknaðu kraftana við massann. Gormurinn nemur færslumuninn u − y en hinn endi demparans er fastur og hraðamunurinn yfir hann er því y′. Við núllupphafsskilyrði má Laplace-varpa hreyfijöfnunni og safna öllum Y-liðum saman.", springQuiz, book(30, "5.1 · Hreyfing eftir beinni línu")),
    "likan-2": entry("Berðu nefnarann saman við s² + 2ζωₙs + ωₙ². Raunhluti pólanna ræður hve hratt sveifluhjúpurinn dvínar og þverhlutinn ræður hvenær fyrsti toppur kemur. Lokagildið fæst sérstaklega úr G(0).", secondOrder, peaksQuiz),
    "likan-3": entry("Þegar innrennslið stöðvast fellur hæðin veldislega og 98% tæming jafngildir því að 2% séu eftir. Fyrir aflið þarf síðan að greina hæðina sem knýr flæðið gegnum lokann frá 2,5 m fallinu sem er enn tiltækt fyrir hverfilinn.", tankQuiz, tankPowerQuiz),
    "likan-4": entry("Í blokkritinu er villumerkið R − NY. Settu það inn í Y = CP(R − NY) og safnaðu Y-liðum. Rót lokaða nefnarans gefur pólinn og gildið við s = 0 sýnir hve stór hluti óskgildisþrepsins skilar sér á úttaki.", feedback, loopQuiz),
    "honnun-1": entry("Berðu saman tímastuðlana til að meta hraðann. Fyrir línulegt merki segir hallinn ΔV/ΔT til um spennubreytinguna. Línuleikafrávik er gefið sem hlutfall af allri hitaspönninni, svo fyrir B er það reiknað af 100 °C þótt notkunin sé við herbergishita.", sensorQuiz, sensorProperties),
    "honnun-2": entry("Við ræsingu er mótspennan núll en í kjörlausagangi nálgast hún fæðisspennuna. Milli endapunktanna gefur spennumunurinn U − Kfω strauminn í gegnum R. Það tengir álagspunktinn við vægið KτI og vélræna aflið Mω.", motorStartQuiz, motorLoadQuiz),
    "honnun-3": entry("Í lausn könnunarinnar fara óskgildi og truflun um ólíkar blokkir á leið að úttaki. Bæði föllin hafa þó sama lokaða nefnara. Reiknaðu stöðumögnunina með hvoru gildi á a og hafðu hugfast að afturvirknin ber óskgildið saman við mældan hita.", disturbanceQuiz, wearQuiz),
    "honnun-4": entry("Skurðtíðnin gefur vísbendingu um hraðann og fasaöryggið um viðbótarfasatöfina sem lykkjan þolir. Athugaðu síðan þrepskekkjuna sérstaklega. PI-stýririnn hefur heildislið og getur því haldið stýriboði þótt skekkjan sé komin í núll.", speedQuiz, steadyError),

    "hermiprof-1": entry("Tölustuðullinn 8 í teljaranum ræður stöðumögnun ásamt fasta liðnum 16 í nefnaranum. Finndu dempunina og eigintíðnina úr nefnaranum einum. Sömu pólarnir lýsa sveiflutímanum og því hve hratt sveiflurnar fjara út.", secondOrder, peaksQuiz),
    "hermiprof-2": entry("Þéttirinn byrjar í 9 V og hleðslan lagast síðan að spennuskiptingu 12 V lindarinnar. Þegar lögð eru saman framlög beggja viðnáma að þéttistraumnum fæst τ = (R₁ ∥ R₂)C. Eftir τ er um 63% af leiðinni frá 9 V að lokaspennunni lokið.", capacitor, firstOrder),
    "hermiprof-3": entry("Reiknaðu ræsingarvægi hvers hreyfils við ω = 0. Fyrir hvorn nema þarftu tvær samanburðarstærðir í einingum kröfunnar, 4τ í millisekúndum og frávik frá línuleika í sn./mín. Stutt viðbragð getur farið saman við of stórt línuleikafrávik.", torque, sensorQuiz),
    "hermiprof-4": entry("Settu annað inntakið í núll á meðan hitt er skoðað. Truflunin fer beint inn í ferlið en óskgildið fer fyrst um stýrinn. Þannig fást tvö ólík teljaraföll. Viðbótartöf breytir svo fasanum á skurðtíðninni og þarf að meta sérstaklega.", disturbance, delay),
    "hermiprof-5": entry("Byrjaðu á mælanlegu kröfunni. Lýstu hvaða mæling ákvarðaði stikann í líkaninu og berðu síðan spá og mæligildi saman við sömu skilyrði. Þannig kemur fram hvaða breyting á hönnun eða líkani er studd af gögnunum.", models, design),
    "hermiprof-6": entry("Reiknaðu yfirskot miðað við lokagildi hvorrar svörunar og stöðuskekkju miðað við óskgildið. Þær tölur geta vísað hvor í sína átt. Ristíminn er lesinn af þrepsvörun en fasaöryggi af tíðnisvörun opnu lykkjunnar.", rise, phaseMargin),

    "2024-1": entry("Eftir Laplace-vörpun fæst sami annars stigs nefnari og í spurningu 2 í líkanagerðarkönnuninni. Berðu saman stuðla til að finna ωₙ og ζ. Reiknaðu lokagildið af stöðumögnuninni áður en yfirskotið er túlkað.", secondOrder, peaksQuiz),
    "2024-2": entry("Við nýtt jafnvægi verður útflæðisbreytingin jöfn innflæðisþrepinu, svo hæðin breytist um R·Δq. Bættu þeirri breytingu við upphaflegu 3 metrana. Margfeldið AR stýrir síðan tímanum sem tekur að nálgast nýju hæðina.", tankBalance, firstOrder),
    "2024-3": entry("Samkvæmt vægis–hraðalínunni fæst hámarksafl við hálfan lausagangshraða. Færðu hraðann í rad/s áður en þú berð aflið við 40 W. Skoðaðu tímakröfuna og leyfilegt línuleikafrávik nemanna sjálfstætt þótt hvorugur hreyfill nái aflkröfunni.", shaftPower, sensorQuiz),
    "2024-4": entry("Mynd 16.6 tengir innspennu við hornhraða og sýnir innri afturvirknina vegna mótspennu. Heildaðu hornhraðann til að fá færslu, en taktu ytri hraðamælinguna á undan því heildi. Þá ræður stöðumögnun hraðalíkansins skekkjunni með P-stýri.", book(122, "16.2 · Hefðbundnir jafnstraumshreyflar"), steadyError),
    "2024-5": entry("Í kafla 14 er vinnunni skipt milli hönnunar heildarkerfis, útfærslu eininga og prófana þegar þær eru tengdar saman. Nefndu eitt raunverulegt viðmót í verkefninu ykkar og skýrðu hvaða áhrif verkaskiptingin hafði þegar þið prófuðuð það.", integration),
    "2024-6": entry("Lestu fasaöryggi þar sem mögnun opnu lykkjunnar er 0 dB. Meiri skurðtíðni getur stytt ristíma en þá getur fasaöryggið líka minnkað. Prófaðu áhrif fasaleiðréttingar og heildunar á báðar kröfur og staðfestu lokaskekkju með þrepi.", phaseMargin, pidControl),
    "2020-1": entry("Á mynd 17.1 ber stýringin óskgildið saman við mælingu. Settu nemann, reiknireglu tölvunnar og hreyfilinn inn í þá lykkju. Þá sést bæði hvernig leiðréttingin verður til í rekstri og hvaða merki má herma eða skrá við prófun.", book(130, "17 · Sjálfvirk stýrikerfi"), models),
    "2020-2": entry("Veldu spurninguna sem líkanið átti að svara, til dæmis hvort hreyfill gæti náð tilteknum hraða. Berðu síðan spána við raunmælingu og skýrðu hvaða ákvörðun hún studdi. Misræmi getur bent á forsendu sem þarfnast sérstakrar prófunar.", models, design),
    "2020-3": entry("Á Bode-riti opnu lykkjunnar meturðu fasaöryggið við 0 dB og hvort skurðtíðnin samræmist ætluðum ristíma. Heildi í stöðugri lykkju með eininganema getur eytt varanlegri þrepskekkju. Prófaðu svo ristíma og lokagildi beint á þrepsvörun lokaða kerfisins.", speedQuiz, steadyError)
  };
})();
