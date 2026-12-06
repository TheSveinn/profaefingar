"use strict";

// Hvert dæmi hefur stöðugt auðkenni svo hægt sé að halda áfram í vistaðri lotu.
const topics = [
  {id: "nemar", title: "Rafrásir og nemar", description: "Reiknaðu spennu, kvarðaðu nema og mettu upplausn mælingar."},
  {id: "hreyflar", title: "Hreyflar, PWM og snúningshraði", description: "Tengdu stýrimerki við snúningshraða, vægi og afl."},
  {id: "tankur", title: "Vatnstankur og kerfislíkön", description: "Farðu frá efnisjafnvægi í yfirfærslufall og þrepsvörun."},
  {id: "styring", title: "Afturvirkni og hitastýring", description: "Veldu formerki stýringar, reiknaðu svörun og greindu truflanir."},
  {id: "profun", title: "Mæligögn og prófun hönnunar", description: "Berðu saman líkan og mælingar og prófaðu hvort hönnunarkrafa stenst."}
];

const exercises = [
  {
    id: "n1", topic: "nemar", title: "Spenna á mæliinngangi",
    prompt: "Spennugjafi gefur 3,30 V. Frá plúsenda liggur 2,20 kΩ viðnám að mælipunkti og frá mælipunktinum liggur 4,40 kΩ viðnám til jarðar. Mælitækið dregur hverfandi straum. Hver er spenna mælipunktsins miðað við jörð?",
    unit: "V", value: 2.2, tolerance: 0.01,
    steps: ["Sami straumur fer um bæði viðnámin. Hann er 3,30 V / 6,60 kΩ = 0,50 mA.", "Mælipunkturinn er yfir neðra viðnáminu. Spennan er því 0,50 mA · 4,40 kΩ = 2,20 V."]
  },
  {
    id: "n2", topic: "nemar", title: "Kvarðaður þrýstinemi",
    prompt: "Útspenna línulegs þrýstinema er 0,50 V við 0 kPa og 4,50 V við 200 kPa. Hvaða þrýsting gefur mælingin 2,10 V til kynna?",
    unit: "kPa", value: 80, tolerance: 0.1,
    steps: ["Nýtilegt spennubil er 4,00 V. Næmnin er því 4,00 V / 200 kPa = 0,020 V/kPa.", "Dragðu núllspennuna frá mælingunni. Þrýstingur er (2,10 − 0,50) / 0,020 = 80 kPa."]
  },
  {
    id: "n3", topic: "nemar", title: "Eitt þrep í A/D-breyti",
    prompt: "Kjörinn 12 bita A/D-breytir skiptir 0–3,30 V sviði í 4096 jafn breið bil. Hver er breidd eins bils? Gefðu niðurstöðuna í millivoltum.",
    unit: "mV", value: 0.805664, tolerance: 0.005,
    steps: ["Sviðið er 3300 mV og fjöldi bila er 2¹² = 4096.", "Eitt bil er 3300 / 4096 ≈ 0,806 mV. Niðurstaðan lýsir upplausn breytisins."]
  },
  {
    id: "n4", topic: "nemar", title: "Síun mælisignals",
    prompt: "Merki fer um 10 kΩ viðnám að útgangi. Frá útgangi liggur 4,7 µF þéttir til jarðar. Útgangurinn er ólestaður. Hver er tímastuðull þessarar RC-rásar í millisekúndum?",
    unit: "ms", value: 47, tolerance: 0.1,
    steps: ["Tímastuðull rásarinnar er τ = RC.", "10 000 Ω · 4,7 · 10⁻⁶ F = 0,047 s = 47 ms. Eftir einn tímastuðul hefur útspennan farið um 63% leiðarinnar að nýju jafnvægi eftir spennuþrep."]
  },
  {
    id: "n5", topic: "nemar", title: "Hvað staðfestir ljósneminn?",
    prompt: "Forrit sendir kveikiboð á lampa. Ljósneminn skilar gildinu 1 bæði fyrir og eftir boðið. Við kvörðun táknaði 1 dimmt og 0 bjart. Hitinn hækkar um 0,25 °C. Hvaða ályktun leyfa mælingarnar og hvaða prófun gæti greint orsökina?",
    steps: ["Forritið sendi boð en ljósneminn sýndi enga breytingu úr myrkri í birtu. Hitahækkunin ein getur líka átt sér aðrar skýringar.", "Lýstu beint á nemann og skyggðu síðan á hann. Fylgstu með hvort hann skiptir um gildi. Ef hann bregst við má næst athuga stöðu nemans gagnvart lampanum og hvort lampinn lýsist við boðið."]
  },
  {
    id: "v1", topic: "hreyflar", title: "Frá púlsum í snúningshraða",
    prompt: "Hallnemi gefur tvo púlsa á hvern heilan snúning viftu. Teljari skráir 96 rísandi brúnir á 0,80 s. Hver er snúningshraðinn?",
    unit: "sn./mín.", value: 3600, tolerance: 1,
    steps: ["96 púlsar samsvara 96 / 2 = 48 snúningum.", "48 / 0,80 = 60 snúningar á sekúndu. Margfaldaðu með 60 til að fá 3600 sn./mín."]
  },
  {
    id: "v2", topic: "hreyflar", title: "Hátími PWM-merkis",
    prompt: "Vifta fær 25 kHz PWM-merki með 35% vinnulotu. Hversu lengi er merkið hátt í hverri lotu?",
    unit: "µs", value: 14, tolerance: 0.05,
    steps: ["Lotutíminn er 1 / 25 000 s = 40 µs.", "Hátíminn er 0,35 · 40 µs = 14 µs. Lágur hluti lotunnar tekur þá 26 µs."]
  },
  {
    id: "v3", topic: "hreyflar", title: "Afl á öxli",
    prompt: "Mótor skilar væginu 0,080 N·m við 1500 sn./mín. Reiknaðu vélrænt afl á öxlinum. Námundaðu að einum aukastaf.",
    unit: "W", value: 12.57, tolerance: 0.06,
    steps: ["Breyttu hraðanum í hornhraða. ω = 2π · 1500 / 60 ≈ 157,1 rad/s.", "Afl á öxli er P = Mω = 0,080 · 157,1 ≈ 12,6 W."]
  },
  {
    id: "v4", topic: "hreyflar", title: "Nýtni gírmótors",
    prompt: "Mótor og gír taka saman 24 V og 0,50 A við stöðugt álag. Vélrænt afl á útöxli er 9,0 W. Hver er heildarnýtnin?",
    unit: "%", value: 75, tolerance: 0.1,
    steps: ["Innstreymandi rafafl er UI = 24 · 0,50 = 12 W.", "Nýtni er hlutfall gagnlegs útgangsafls og inngangsafls. η = 9,0 / 12 = 0,75 eða 75%."]
  },
  {
    id: "v5", topic: "hreyflar", title: "Stökkið frá 95% í 100%",
    prompt: "Við bæði 12,5 kHz og 25 kHz mælist stökkið í viftuhraða frá 95% í 100% vinnulotu óvenjustórt. Settu fram tvær prófanlegar skýringar og lýstu mælingu sem gæti greint á milli þeirra.",
    steps: ["Ein tilgáta er að stýrir viftunnar bregðist öðruvísi við samfelldu háu merki en púlsalest. Önnur er skekkja vegna talningarglugga eða vegna þess að viftan náði mislangt að jafnvægi.", "Mældu raunverulegt PWM-merki við inngang viftunnar. Prófaðu nokkrar vinnulotur milli 95% og 100% í breytilegri röð, bíddu eftir jafnvægi og sannreyndu Hall-hraðann með sjálfstæðum hraðamæli.", "Stökk sem birtist á báðum hraðamælum við sama inngangsmerki styður skýringuna um viftustýringuna. Frávik sem hverfur við lengri talningu bendir til mæliskekkju."]
  },
  {
    id: "t1", topic: "tankur", title: "Viðnám útstreymisloka",
    prompt: "Í jafnvægi er vatnshæð 0,24 m yfir útfalli og innflæði er 1,2 L/mín. Gerðu ráð fyrir línulegu sambandi qút = h/R. Hvert er R í s/m²?",
    unit: "s/m²", value: 12000, tolerance: 1,
    steps: ["Í jafnvægi er útflæðið jafnt innflæðinu. Breyttu rennslinu í 1,2 · 10⁻³ / 60 = 2,0 · 10⁻⁵ m³/s.", "R = h/qút = 0,24 / (2,0 · 10⁻⁵) = 12 000 s/m²."]
  },
  {
    id: "t2", topic: "tankur", title: "Frá efnisjafnvægi í yfirfærslufall",
    prompt: "Vatnstankur hefur fast botnflatarmál A. Útflæðið fylgir qút = h/R. Leiðdu út yfirfærslufallið frá breytingu á innflæði til breytingar á hæð um jafnvægispunkt. Tilgreindu forsendu um upphafsgildi, stöðumögnun og tímastuðul.",
    steps: ["Rúmmál er Ah. Varðveisla rúmmáls gefur A·d(Δh)/dt = Δqinn − Δh/R fyrir vatn með fastan eðlismassa.", "Með núll upphafsfrávik gefur Laplace-ummyndun (As + 1/R)ΔH(s) = ΔQinn(s).", "G(s) = ΔH(s)/ΔQinn(s) = R/(ARs + 1). Stöðumögnunin er R og tímastuðullinn er AR."]
  },
  {
    id: "t3", topic: "tankur", title: "Hæð eftir einn tímastuðul",
    prompt: "Tankur er í jafnvægi við 0,20 m hæð. Eftir þrep í innflæði stefnir hæðin á 0,32 m. Líkanið er fyrsta stigs með τ = 40 s og enga töf. Hver er hæðin 40 s eftir þrepið?",
    unit: "m", value: 0.27585, tolerance: 0.001,
    steps: ["Heildarbreyting í hæð er 0,32 − 0,20 = 0,12 m.", "Eftir einn tímastuðul er hlutfall breytingarinnar 1 − e⁻¹ ≈ 0,632.", "Bættu breytingunni við upphafshæðina. h(40) = 0,20 + 0,12 · 0,632 ≈ 0,276 m."]
  },
  {
    id: "t4", topic: "tankur", title: "Lestu tímastuðul úr mælingum",
    prompt: "Innflæði er aukið við t = 0. Upphafshæð er 10,0 cm og lokahæð 15,0 cm. Gerðu ráð fyrir fyrsta stigs svörun án tafar. Hvaða skráði tími gefur besta matið á tímastuðlinum?",
    table: [["Tími (s)", "Hæð (cm)"], ["0", "10,0"], ["10", "12,0"], ["20", "13,2"], ["40", "14,3"], ["80", "14,9"]],
    unit: "s", value: 20, tolerance: 0.1,
    steps: ["Eftir einn tímastuðul hefur hæðin farið 63,2% af 5,0 cm breytingunni.", "Markhæðin er 10,0 + 0,632 · 5,0 = 13,16 cm. Næsta mæling er 13,2 cm við 20 s."]
  },
  {
    id: "t5", topic: "tankur", title: "Upphafshalli vatnsborðs",
    prompt: "Tankur með botnflatarmál 0,030 m² er í jafnvægi. Innflæðið eykst skyndilega um 0,60 L/mín. Útflæðið ræðst af vatnshæðinni. Hversu hratt hækkar vatnsborðið strax eftir breytinguna?",
    unit: "mm/s", value: 1/3, tolerance: 0.005,
    steps: ["Hæðin getur ekki stokkið og því er útflæði í fyrstu óbreytt. Nettó innflæðisaukningin er 0,60 · 10⁻³ / 60 = 1,0 · 10⁻⁵ m³/s.", "dh/dt = Δq / A = 1,0 · 10⁻⁵ / 0,030 = 3,33 · 10⁻⁴ m/s ≈ 0,333 mm/s."]
  },
  {
    id: "s1", topic: "styring", title: "Formerki kælistýringar",
    prompt: "Hitastýring notar skekkjuna e = Tósk − Tmælt og lögmálið u = u₀ + Kₚe. Hærra u eykur viftuhraða og kælingu. Hvaða formerki á Kₚ að hafa? Prófaðu niðurstöðuna með dæmi þar sem hitinn er of hár.",
    steps: ["Þegar Tmælt > Tósk er e neikvæð. Þá þarf u að hækka svo viftan kæli meira.", "Til að Kₚe sé jákvætt við neikvæða skekkju þarf Kₚ < 0. Til dæmis gefa e = −2 °C og Kₚ = −5 prósentustig/°C aukningu um 10 prósentustig."]
  },
  {
    id: "s2", topic: "styring", title: "Yfirfærslufall lokaðrar lykkju",
    prompt: "Kerfi hefur G(s) = 2/(5s + 1), hlutfallsstýri C(s) = 3 og neikvæða einingafturvirkni. Leiðdu út Y(s)/R(s) og reiknaðu lokagildi úttaks þegar viðmiðið hækkar um eina einingu úr jafnvægi.",
    steps: ["Með einingafturvirkni er Y = CG(R − Y), svo Y/R = CG/(1 + CG).", "CG = 6/(5s + 1) og því er Y/R = 6/(5s + 7).", "Póllinn er s = −7/5 og kerfið er stöðugt. Lokabreytingin við einingarþrep er stöðumögnunin 6/7 ≈ 0,857. Eftir stendur skekkjan 1/7."]
  },
  {
    id: "s3", topic: "styring", title: "Söfnun í heildislið",
    prompt: "Vifta er komin í 100% vinnulotu. Samt er hitinn yfir viðmiði í tvær mínútur. Þegar hitagjafinn er tekinn úr sambandi heldur viftan lengi áfram á fullum hraða. Hvernig getur PI-stýring valdið þessu og hvernig má draga úr áhrifunum?",
    steps: ["Stýrismerkið nær efri mörkum. Heildisliðurinn getur samt haldið áfram að safna skekkju og reiknað stýriboð langt yfir mörkunum.", "Þegar hitinn fer undir viðmið þarf heildið fyrst að vinda ofan af uppsöfnuðu gildi. Því getur kælingin haldist of mikil.", "Ein lausn er að stöðva heildun meðan útgangur er í mettun og skekkjan myndi ýta honum lengra í sömu átt. Leyfðu heildun sem færir útganginn aftur inn á vinnusviðið."]
  },
  {
    id: "s4", topic: "styring", title: "Tveggja stöðu stýring",
    prompt: "Vifta fer í gang við 32 °C eða hærra og stöðvast við 30 °C eða lægra. Í upphafi er slökkt. Mælingarnar í röð eru 31,0 • 32,1 • 31,4 • 30,0 • 30,8 °C. Hver er staða viftunnar eftir hverja mælingu og til hvers eru tvö hitamörk?",
    steps: ["Stöðurnar eru slökkt, kveikt, kveikt, slökkt, slökkt.", "Innan bilsins 30–32 °C heldur stýringin fyrri stöðu. Aðskilin kveiki- og slökkvimörk draga úr tíðum skiptingum vegna lítilla sveiflna og mælisuðs."]
  },
  {
    id: "s5", topic: "styring", title: "Stöðumögnun úr kælitilraun",
    prompt: "Hitagjafi er óbreyttur. Við að auka vinnulotu viftu úr 40% í 55% lækkar jafnvægishiti úr 36,0 °C í 33,0 °C. Metið stöðumögnunina ΔT/Δu á þessu bili, með vinnulotubreytingu í prósentustigum.",
    unit: "°C/prósentustig", value: -0.2, tolerance: 0.005,
    steps: ["Hitabreytingin er 33,0 − 36,0 = −3,0 °C. Breyting vinnulotu er 55 − 40 = 15 prósentustig.", "K = −3,0 / 15 = −0,20 °C/prósentustig. Formerkið sýnir að aukin vinnulota kælir kerfið við þessar aðstæður."]
  },
  {
    id: "p1", topic: "profun", title: "Berðu saman tvö tanklíkön",
    prompt: "Taflan sýnir mælda vatnshæð og hæð sem tvö líkön spá fyrir um á sömu tímum. Hvort líkanið hefur lægra RMSE og hvert er RMSE þess líkans? Sýndu útreikning fyrir bæði.",
    table: [["Tími (s)", "Mælt (cm)", "Líkan A (cm)", "Líkan B (cm)"], ["0", "10", "10", "10"], ["20", "13", "14", "11"], ["40", "15", "14", "17"]],
    steps: ["Skekkja er hér spágildi mínus mæling. Fyrir A fæst 0, +1, −1 cm og fyrir B fæst 0, −2, +2 cm.", "RMSE(A) = √[(0² + 1² + (−1)²)/3] ≈ 0,82 cm. RMSE(B) = √[(0² + (−2)² + 2²)/3] ≈ 1,63 cm.", "Líkan A fellur betur að þessum þremur mælingum samkvæmt RMSE. Meðalskekkja beggja er núll vegna þess að frávik með gagnstæð formerki vega upp hvort annað."]
  },
  {
    id: "p2", topic: "profun", title: "Hvenær stenst hitastýringin kröfuna?",
    prompt: "Eftir truflun á hiti að komast innan 35,0 ± 0,5 °C á mest 60 s og haldast þar út mælinguna. Taflan sýnir öll skráð sýni. Við hvaða skráða tíma fer hitinn inn fyrir mörkin til frambúðar í þessari sýnaröð?",
    table: [["Tími (s)", "Hiti (°C)"], ["0", "38,0"], ["30", "35,4"], ["45", "35,7"], ["60", "35,3"], ["75", "35,1"], ["90", "35,0"]],
    unit: "s", value: 60, tolerance: 0.1,
    steps: ["Leyfilegt bil er frá 34,5 til 35,5 °C. Sýnið við 30 s er innan marka en sýnið við 45 s fer út fyrir þau aftur.", "Frá 60 s eru öll skráð sýni innan marka. Röðin stenst þannig 60 s viðmiðið á mælitímunum. Þéttari sýnataka gæti greint frávik á milli sýna."]
  },
  {
    id: "p3", topic: "profun", title: "Óvissa vegna talningarglugga",
    prompt: "Teljari les tvo púlsa á hvern snúning. Ef einum púlsi munar á talningu í 0,50 s glugga, hversu mörgum snúningum á mínútu munar á reiknuðum hraða?",
    unit: "sn./mín.", value: 60, tolerance: 0.1,
    steps: ["Einn púls samsvarar hálfum snúningi. Hálfur snúningur á 0,50 s jafngildir einum snúningi á sekúndu.", "Munurinn er 60 sn./mín. Lengri gluggi minnkar þetta hraðaþrep en hægir á viðbrögðum mælingarinnar við breyttum hraða."]
  },
  {
    id: "p4", topic: "profun", title: "Samanburður á tveimur stýringum",
    prompt: "Þú átt að bera saman P- og PI-stýringu á sama hitakerfi með einni viftu. Lýstu endurtekningarhæfri tilraun og veldu tvo mælikvarða sem geta leitt til ólíks mats á stýringunum.",
    steps: ["Byrjaðu við sama jafnvægi, sama umhverfishita og sama viðmið. Stilltu upphafsgildi heildis þannig að upphafsboð passi. Settu á sömu skilgreindu truflun, til dæmis þrep í afli hitagjafans.", "Skráðu tíma, viðmið, mældan hita og vinnulotu með sömu sýnatöku. Endurtaktu tilraunirnar og gefðu kerfinu tíma til að jafna sig á milli.", "Berðu til dæmis saman meðalskekkju síðustu mínútuna og tímann þar til hitinn helst innan gefinna marka. PI getur minnkað varanlega skekkju en stilling þess getur samt gefið lengri aðlögunartíma."]
  },
  {
    id: "p5", topic: "profun", title: "Rangt svar frá hitanema",
    prompt: "Raspberry Pi stýrir kæliviftu út frá DS18B20. Einn aflestur mistekst. Forritari vill skrá 0 °C í stað mælingarinnar og halda áfram. Hvernig getur það breytt stýriboðinu og hvernig myndir þú meðhöndla bilunina í forritinu?",
    steps: ["Ef 0 °C er túlkað sem raunhiti getur stýringin minnkað kælingu þótt kerfið sé heitt. Slíkt gildi skekkir líka úrvinnslu og getur safnast í heildislið.", "Merktu aflesturinn ógildan og skráðu tímann. Slepptu venjulegri uppfærslu út frá þessu sýni og reyndu nýjan aflestur.", "Skilgreindu hve lengi síðasta gilda mæling má gilda. Við lengri bilun þarf fyrirfram ákveðna viðbragðsstöðu sem hentar búnaðinum og skilaboð um bilun."]
  }
];
