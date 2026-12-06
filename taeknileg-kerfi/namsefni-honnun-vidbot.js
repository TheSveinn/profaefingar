const namsefniHonnunVidbot = (() => {
  const book = (page, section) => ["book", page, "Kafli " + section];
  const quiz = (page, question) => ["honnun", page, "Spurning " + question];
  const range = book(112, "15.2 · Val á nemum");
  const sensor = book(113, "15.2 · Val á nemum");
  const signal = book(107, "15 · Mæling");
  const encoder = book(110, "15.1.2 · Ljós");
  const direction = book(111, "15.1.2 · Ljós");
  const count = book(114, "15.3 · Dæmi 15.3.3 um snúningskóðara");
  const thermometer = book(112, "15.1.4 · Hitastig");
  const calibration = quiz(2, "1(b) · Línuleg kvörðun");
  const accuracy = quiz(2, "1(c–d) · Frávik og val á nema");
  const ohm = book(39, "6 · Rafrásir");
  const loss = book(40, "6 · Rafrásir");
  const series = book(41, "6 · Rafrásir");
  const force = book(30, "5.1 · Hreyfing eftir beinni línu");
  const lever = book(118, "16.2 · Hefðbundnir jafnstraumshreyflar");
  const inertia = book(32, "5.2 · Hringhreyfing");
  const motor = book(119, "16.2 · Hefðbundnir jafnstraumshreyflar");
  const torque = book(120, "16.2 · Hefðbundnir jafnstraumshreyflar");
  const power = book(121, "16.2 · Hefðbundnir jafnstraumshreyflar");
  const motorDynamics = book(122, "16.2 · Hefðbundnir jafnstraumshreyflar");
  const efficiency = quiz(5, "2(c) · Afl og nýtni hreyfils");
  const load = quiz(5, "2(d) · Vægi og álag í jafnvægi");
  const loop = book(130, "17 · Sjálfvirk stýrikerfi");
  const control = book(139, "17.6 · Stærð og tíðni stýrimerkis");
  const onOff = book(145, "18 · Stýringar");
  const pi = onOff;
  const pControl = book(147, "18.1 · P stýring");
  const step = book(89, "12.2 · Kerfi fyrstu gerðar");
  const settling = book(90, "12.2 · Kerfi fyrstu gerðar");
  const peak = book(92, "12.3 · Kerfi annarrar gerðar");
  const disturbance = book(137, "17.4 · Deyfing truflana");
  const disturbanceQuiz = quiz(7, "3(a) · Yfirfærsluföll fyrir óskgildi og truflun");
  const error = book(134, "17.2 · Skekkja í jafnvægisstöðu");
  const block = book(84, "11 · Yfirfærsluföll og blokkrit");
  const refsById = {};

  function group(key, rows) {
    rows.forEach(([note, ...refs], i) => {
      refsById["honnun-vid-" + key + "-" + (i + 1)] = {note, refs};
    });
  }

  group("straumnemi", [
    ["Núllpunktur þrýstikvarðans er neðri endinn á straumkvarðanum. Þess vegna skilar neminn straumi þótt yfirþrýstingurinn sé núll.", calibration],
    ["Finndu miðju straumspannarinnar með því að bæta helmingi af 16 mA við neðri endann, 4 mA. Sama hlutfall af báðum spönnum gildir vegna línulegrar kvörðunar.", calibration],
    ["Berðu strauminn við neðri mörk gildra mælinga. Hjá þessum nema er bil á milli 0 mA við slit og 4 mA við minnsta þrýsting og þar má staðsetja bilunarmörkin.", range, signal],
    ["Hitanæmi segir hér hversu mikið úttakið breytist vegna umhverfishita. Með óbreyttum raunþrýstingi má rekja breytinguna um 1 mA til hitans.", sensor],
    ["Lögmál Ohms gefur spennu í réttu hlutfalli við strauminn. Til dæmis myndi 500 Ω viðnám gefa 2 V við 4 mA og 10 V við 20 mA.", ohm],
  ]);

  group("snuningsmerki", [
    ["Hver rauf eða merking sem fer fram hjá nemanum gefur eitt talningarskref. Þrír hringir færa fjórar merkingar hver fram hjá honum.", count],
    ["Þegar sami fjöldi púlsa tilheyrir hverjum hring fást þrefalt fleiri púlsar á sekúndu við þrefaldan hraða.", encoder],
    ["Deiling með púlsum á hring breytir talningunni í snúninga. Til að fá hraða þarf síðan að deila með lengd talningartímans.", count],
    ["Mynd 15.3 sýnir tvær hliðraðar raðir. Þær gefa merkjapar þar sem önnur rásin leiðir í aðra snúningsstefnuna og hin rásin í hina.", encoder, direction],
    ["Einn rangur aukapúls lítur út eins og fjórðungur úr snúningi. Þar sem glugginn er jafnlangur hækkar áætlaður hraði.", count],
  ]);

  group("kvaeling", [
    ["Lokaða lykkjan á að draga hitann aftur að óskgildi. Til þess þarf að velja þá breytingu á boði sem eykur kælinguna þegar hitinn hækkar.", loop],
    ["Stöðumögnun er hlutfall breytingar á jafnvægisúttaki og breytingar á inntaki. Hærra boð en lægri hiti gefa breytingum með gagnstæð formerki.", step],
    ["Skoðaðu hve mikið svigrúm er eftir í hreyflinum. Við 100% getur stýringin enn mælt skekkju en hefur enga frekari aukningu á viftuboði til ráðstöfunar.", control],
    ["Boðið lýsir því sem beðið er um. Púlsar frá ásnum gefa sjálfstæða mælingu á því hvort hreyfingin fylgdi boðinu.", encoder, loop],
    ["Þrep í boðinu gefur einn skýran upphafstíma. Hitakúrfan eftir þrepið sýnir bæði hversu hratt hitinn breytist og hvert nýja jafnvægisgildið stefnir.", step],
  ]);

  group("hlutfallstimans", [
    ["Í kaflanum um púlsmerki er tímalengd ein þeirra stærða sem getur borið upplýsingar. Í rofanum hér er hlutfallið kveikjutími deilt með lotutíma og þessar stærðir eru jafnar við samfellda tengingu.", signal],
    ["Ein lota inniheldur bæði kveiktan og slökktan hluta. Á línuriti spennunnar væru 12 V því yfir einum af fjórum jafnlöngum millisekúndubútum.", signal],
    ["Reiknaðu spennumeðaltalið sem flatarmál undir spennuferlinum deilt með lotutímanum. Jafnlangir tímar við 0 og 12 V leggja jafnt vægi á hvort spennugildi.", signal],
    ["Tíðni telur heilar endurtekningar á sekúndu. Skiptu einni sekúndu í 1000 slíkar lotur til að lesa tímann milli upphafspunkta tveggja púlsa.", signal],
    ["Hægt er að breyta lengd púlsins án þess að breyta hæð hans. Hér ræður spennugjafinn 12 V gildinu meðan rofinn leiðir en kveikjutíminn ræður meðaltalinu.", signal],
  ]);

  group("orkan", [
    ["Watt er júl á sekúndu. Margföldun með sekúndum gefur samanlagða orku yfir tímabilið.", loss],
    ["Í kaflanum um línulega hreyfingu tengist vélrænt afl krafti og hraða. Við fastan kraft í stefnu færslunnar verður vinnan því kraftur sinnum vegalengdin sem vagninn fer.", force],
    ["Berðu legurnar saman við snúningsdemparann í jöfnu 5.16. Mótstaðan tekur við vélrænu afli meðan ásinn snýst og sú orka fer í varma.", inertia],
    ["Settu spennufallið IR inn í P = UI. Straumurinn kemur þá tvisvar fyrir í afljöfnunni og tvöföldun hans margfaldar tapið með fjórum.", loss],
    ["Gerðu aflreikning um allt drifið eins og í hreyfildæmi könnunarinnar. Í jafnvægi safnast engin orka upp og því þurfa 20 W að fara í tapið sem líkanið gerir ráð fyrir.", efficiency],
  ]);

  group("loftflaedi", [
    ["Notaðu lögmál Ohms við báða enda straumsviðsins. Með 250 Ω samsvarar hvert milliamper 0,25 V spennufalli.", ohm],
    ["Dragðu fyrst 1 V frá mælingunni og berðu afganginn við 4 V spennuspönn. Sama hlutfall af 8 L/s gefur flæðið.", calibration],
    ["Fjögur volt yfir 8 L/s gefa næmið 0,5 V á hvert L/s. Núllpunktsviðbótin fellur út þegar eingöngu er spurt um breytingu.", sensor, calibration],
    ["Stærsta spennufallið verður við 20 mA. Settu leyfilegu 3 V inn í R = U/I við þann straum til að ákvarða viðnámsmörkin.", ohm],
    ["Raunviðnámið gefur 4 V við 20 mA. Hugbúnaðurinn túlkar 4 V sem þrjá fjórðu af kvarðanum frá 1 til 5 V og sýnir því 6 L/s.", ohm, calibration],
  ]);

  group("teljari", [
    ["Deildu 100 púlsum með 20 púlsum á hring. Fimm hringir á hálfri sekúndu jafngilda tíu hringjum á sekúndu eða 600 á mínútu.", count],
    ["Settu einn púls inn í sömu umreikningsreglu og fyrir alla talninguna. Minnsta hraðaskrefið er 60/(20 · 0,5) sn./mín.", count, sensor],
    ["Sami aukapúls samsvarar alltaf einum tuttugasta úr hring. Dreifist hann yfir fjórfalt lengri mælitíma verður breytingin í reiknuðum meðalhraða fjórðungur.", count, sensor],
    ["Einn púls í T sekúndur gefur skrefið 60/(20T) sn./mín. Leystu ójöfnuna 60/(20T) ≤ 2 til að fá stysta leyfilega gluggann.", count, sensor],
    ["Tuttugu jafn löng púlsabil mynda heilan hring. Hringurinn tekur því 20 · 0,025 s og hringafjöldinn á mínútu verður 60/0,5.", encoder, count],
  ]);

  group("snid", [
    ["Bandkrafturinn verkar við jaðar tromlunnar og vogararmurinn er radíusinn. Margfaldaðu 12 N með 0,05 m til að finna mótvægið sem öxullinn þarf að veita.", lever],
    ["Finndu fyrst vægið við tromluna, 8 · 0,05 = 0,40 N·m. Notaðu síðan vægisstuðul hreyfilsins til að breyta því í straum.", lever, torque],
    ["Við einn radíana af snúningi færist bandið um einn radíus. Þetta gefur v = rω þegar bandið rennur án skriðs, líkt og þegar hjól kóðarans í dæmi 15.3.3 fylgir línulegri færslu.", count],
    ["Vélræna aflið má skrifa sem vægi sinnum hornhraða eða sem bandkraft sinnum bandhraða. Deiling aflsins með bandhraðanum gefur því kraftinn.", force, power],
    ["Tvöfaldur vogararmur krefst tvöfalds vægis fyrir sama bandkraft. Þar sem vægisstuðull hreyfilsins breytist ekki þarf tvöfaldan straum.", lever, torque],
  ]);

  group("rofhitastyring", [
    ["Rofmörkin afmarka hitabil þar sem síðasta staða helst. Breidd þess er mismunur efri og neðri markanna.", onOff],
    ["Fylgdu hitanum niður frá 20 °C meðan hitarinn er slökktur. Ferillinn stöðvast áður en hann fer niður fyrir kveikjumarkið 19 °C.", onOff],
    ["Við 21,2 °C fer mælingin yfir slökkvimarkið. Þegar hún fellur aftur inn á bilið heldur stýringin stöðunni sem hún tók við síðustu yfirferð.", onOff],
    ["Þegar bilið breikkar þarf stærri breytingu á hitanum til að fara á milli rofmarka. Þá geta litlar mælisveiflur síður valdið tíðum skiptingum.", onOff],
    ["Hitastillirinn bregst við aflestrinum. Dragðu 0,7 °C hliðrun mæliskalans frá 21 °C til að finna raunhitann sem samsvarar efra markinu.", onOff, sensor],
  ]);

  group("heildisminni", [
    ["Heildisliðurinn safnar skekkju yfir tíma. Hér er halli z jafn 0,5 · 4 = 2 á sekúndu og varir í þrjár sekúndur.", pi],
    ["Flatarmál undir skekkjunni getur ekki breyst endanlega á einu augnabliki við endanlegt þrep. Stökkið í boðinu kemur því allt frá P-liðnum, 2 · (3 − 1).", pi],
    ["Þegar skekkjan er núll er halli z líka núll. Sú uppsöfnun sem var til áður stendur eftir sem fast boð.", pi],
    ["Leggðu saman formerkt flatarmál undir skekkjunni. Jafn stór jákvæð og neikvæð flatarmál vega hvort annað upp áður en margfaldað er með 0,5.", pi],
    ["Flatarmál þríhyrningsins er hálft margfeldi grunnlínu og hæðar, eða 12. Heildisstuðullinn breytir því í 6 eininga hækkun z.", pi],
  ]);

  group("tvisvar", [
    ["Kaflinn nefnir mun eftir aðkomustefnu heldni. Spennubilið 0,06 V verður að kraftbili þegar því er deilt með næminu 0,10 V/N.", sensor],
    ["Viðmiðunarlínan spáir 1,00 V fyrir 10 N. Meðaltalið 1,01 V liggur örlítið yfir línunni jafnvel þótt annar aflesturinn liggi undir henni.", sensor, calibration],
    ["Heldnin mælist með mismun á tveimur aflestrum við sama inntak. Föst núllpunktsleiðrétting fellur út úr þeim frádrætti.", sensor],
    ["Haltu stefnu álagsbreytingarinnar fastri milli tilrauna. Þá mælir dreifing niðurstaðna hversu vel neminn endurtekur aflesturinn við sömu skilyrði.", sensor],
    ["Metið er frávik hvors aflesturs frá þekktum krafti. Deildu stærra spennufrávikinu, 0,04 V, með 0,10 V/N til að fá frávikið í njútonum.", sensor],
  ]);

  group("hallalina", [
    ["Á skurðpunktinum tekur viftan við öllu væginu sem hreyfillinn skilar. Finndu hraðann með því að jafna ferlana og settu hann í aðra hvora jöfnuna til að finna vægið.", power, load],
    ["Líttu á formerki mismunarins milli hreyfilvægis og álagsvægis. Við 30 rad/s eru 3 N·m til ráðstöfunar og álagið tekur 1,5 N·m, svo afgangurinn hraðar ásnum.", inertia, load],
    ["Á skurðpunkti vægisferlanna gefur margfeldi hnita punktsins vélræna aflið. Einingarnar N·m og rad/s gefa vött þegar hornhraðinn er í radíönum á sekúndu.", power, efficiency],
    ["Brattari álagslína sker sama hreyfilferil við lægri hraða. Reiknaðu nýja skurðpunktinn og berðu hann saman við upphaflegu 40 rad/s.", power, load],
    ["Við örlitla hraðaaukningu minnkar vægi hreyfilsins á meðan álagsvægið vex. Mismunurinn veldur þá hornhröðun til baka að jafnvægishraðanum.", inertia, power],
  ]);

  group("vinnulota", [
    ["Leggðu saman orkuna sem fer inn í hvorum hluta lotunnar. Hreyfingin tekur 480 J og í bið bætast 60 J við þótt búnaðurinn skili þá engu vélrænu afli.", loss, efficiency],
    ["Margfaldaðu 90 W með fjórum sekúndum til að fá vinnuna í hverri lotu. Deildu með öllum tíu sekúndunum, því leitað er að meðalafli yfir hreyfingu og bið.", loss, efficiency],
    ["Reiknaðu orku inn og út yfir sama tíu sekúndna tímabilið áður en þú tekur hlutfallið. Orkan sem fer í bið lækkar þannig nýtni lotunnar.", efficiency, loss],
    ["Mismunur inn- og útorku er 180 J á hverri lotu. Til að tjá tapið sem meðalafl þarf að deila með lotutímanum.", efficiency, loss],
    ["Orkusparnaðurinn verður til á sex sekúndna biðtímanum. Á hundrað lotum verkar 8 W aflmismunur í samtals 600 s.", loss],
  ]);

  group("grunnbod", [
    ["Skrifaðu jafnvægishitann sem summu truflunar og kælingar. Þegar Δu = 3ΔT er sett inn fæst ΔT = 8 − 0,60ΔT og lykkjan deyfir truflunina um stuðulinn 1/1,60.", disturbance, disturbanceQuiz],
    ["P-stýringin gefur breytingu frá 40% grunnboði. Við 5 °C hitafrávik þarf að bæta 15 prósentustigum við boðið sem hélt fyrri vinnupunkti.", pControl],
    ["Vegna afturvirkninnar verður hitabreytingin −4/1,6 = −2,5 °C. Stýringin bregst við með minni kælingu og dregur þannig úr kólnuninni.", disturbance],
    ["Efsta boð er 60 prósentustigum ofan við vinnupunktinn. Með næmi 3 prósentustig á gráðu samsvarar það 20 °C mældu fráviki.", control, pControl],
    ["Við fastan óskhita lækkar skekkjan þegar mældur hiti hækkar. Til að sama hækkun hitans auki viftuboðið verður stuðullinn sem margfaldar skekkjuna að vera neikvæður.", loop, pControl],
  ]);

  group("synataka", [
    ["Stafræna reglan nálgar heildið í jöfnu 18.1 með flatarmáli eins rétthyrnings fyrir hvert sýni. Fyrsti rétthyrningurinn bætir 1 við z og P-liðurinn gefur 8.", pi],
    ["Vistaða gildið z fylgir með yfir í næsta skref. Neikvæða skekkjan dregur 0,5 frá uppsöfnuninni en P-liðurinn tekur strax gildið −4.", pi],
    ["Í stafrænu nálguninni eru tvöfalt fleiri rétthyrningar eftir breytinguna og hver þeirra helmingi mjórri. Flatarmál undir fastri skekkju yfir heila sekúndu helst því óbreytt.", pi],
    ["Í samfelldri heildun telur lengd tímabilsins með. Sé Ts sleppt í stafrænu reglunni er hverju 0,25 s sýni gefið vægi heillar sekúndu.", pi],
    ["Reiknaðu heildisliðinn sem þann hluta boðsins sem P-liðurinn gefur ekki. Með P-framlagi 10 verður uppfært z að vera 20 svo samanlagt boð haldist 30 við skiptin.", pi],
  ]);

  group("maelisvida", [
    ["Byrjaðu á að bera stærsta kraftinn við hámark valins mælisviðs. Næm kvörðun innan 0–20 N getur ekki ákvarðað stærð topps sem búnaðurinn klippir við efri mörkin.", range, accuracy],
    ["Á sviði A leggur línuleikafrávikið til 0,040 N og hálft stafrænt bil 0,010 N. Við mat á verstu mögulegu skekkju geta báðir liðirnir haft sama formerki.", sensor, accuracy],
    ["Upplausn mælir minnstu greinanlegu breytingu. Hér er henni lýst með jafnbreiðum stafrænum bilum og hálft bil yfir 100 N spönn má í mesta lagi vera 0,025 N.", sensor, signal],
    ["Þar sem bæði svið ná yfir 12–18 N ræður skekkjan valinu. Hlutfallslegt línuleikafrávik og breidd stafræna bilsins minnka bæði í njútonum þegar valda spönnin minnkar.", range, accuracy],
    ["Fleiri stafræn bil bæta upplausnina. Línuleikafrávikið á 100 N sviðinu getur engu að síður numið 0,20 N, sem eitt og sér er umfram kröfuna.", sensor, accuracy],
  ]);

  group("rafall", [
    ["Berðu spanspennuna Kfω við spennuna á brautinni. Við 50 rad/s verður hún 25 V og spennumunurinn yfir vafningsviðnámið snýr straumnum við miðað við hreyfilham.", motor],
    ["Vægisstuðullinn tengir formerki rafsegulvægisins við formerki straumsins. Þegar vélin skilar straumi út á brautina vinnur rafsegulvægið gegn jákvæðum snúningi.", torque, motor],
    ["Við jafnan hraða þarf ytri búnaður að vega upp hemlunarvægið. Hann skilar 2,5 N·m við 50 rad/s inn á ásinn og hluti þess afls fer í viðnámstap.", power, efficiency],
    ["Þar sem enginn straumur rennur fellur engin spenna yfir viðnámið. Jafnan Kfω = U gefur því hraðann þar sem orkuflæðið getur skipt um stefnu.", motor],
    ["Í rafalham er aflið til brautarinnar nytjaafl en aflið frá ásnum inntaksafl. Við 44 rad/s eru 40 W afhent af þeim 44 W sem koma inn.", efficiency, motor],
  ]);

  group("straumvarmi", [
    ["Tíminn við 6 A er 2/10 úr lotu og tíminn við 2 A er 8/10 úr lotu. Sama heildarhleðsla færi um vafninginn á tíu sekúndum við fastan 2,8 A straum.", ohm],
    ["Reiknaðu fyrst I²R í hvorum hluta lotunnar. Margfaldaðu svo hvora afltölu, 72 W og 8 W, með þeim hluta lotunnar sem hún á við og leggðu niðurstöðurnar saman.", loss],
    ["Leitaðu að föstum straumi sem gefur sama I²R og meðaltapaflið. Kvaðratrót meðaltalsins af I² er hér um 3,22 A.", loss],
    ["Við 2,8 A fastan straum fást 15,68 W í vafningnum. Sveiflur um meðaltalið auka varmatapið því stórir straumar vega hlutfallslega þyngra í I²R.", loss],
    ["Við lægri strauminn fara 8 W í varma og við þann hærri 72 W. Hlutfallstíminn við hærri straum ræðst því af hve stór hluti af 64 W muninum má bætast við 8 W.", loss],
  ]);

  group("sudur", [
    ["Með föstu óskgildi er u = −4(y + n) og y = G·u. Þessar tvær jöfnur gefa U/N = −4/(1 + 4G), sem svarar til leiðarinnar frá mælisuði að boði í jöfnu 17.35.", control],
    ["Mælda merkið er summan y + n. Þess vegna verður mögnun frá suði í mælinguna 1/(1 + 4G), og við núlltíðni er G(0) = 1.", disturbance],
    ["Við mjög háa tíðni stefnir G að núlli og afturvirka leiðin um ferlið leggur lítið til. Suðið kemur þá fram í boðinu með nánast fullri mögnun P-stýrisins.", control],
    ["Fylgdu fyrst leið suðsins í stýriboðið og síðan leið boðsins gegnum ferlið. Há tíðni getur því valdið miklu álagi á hreyfilinn þótt lítil sveifla sjáist í hraðanum.", control, disturbance],
    ["Merktu hvar truflunin bætist inn á blokkritið. Við úttakið fær hún stuðulinn 1/(1 + 4), en mælivilla kemur aftur inn með neikvæðu formerki og stuðlinum −4/(1 + 4).", disturbance, disturbanceQuiz],
  ]);

  group("maeld-skor", [
    ["Reiknaðu óskgildi að frádregnu mældu lokagildi. Til að bera þessa 2 sn./mín. skekkju við þrepið þarf að deila með breytingunni 120 − 100.", error],
    ["Hér tilgreinir spurningin lokaóskgildið sem viðmið fyrir toppinn. Berðu því 6 sn./mín. umframhraða við 20 sn./mín. óskgildisþrepið.", peak],
    ["Í kaflanum er yfirskot miðað við jafnvægisgildi svörunar. Færðu upphafsgildið í núll og berðu þá 8 sn./mín. topp umfram jafnvægi við mældu 18 sn./mín. hækkunina.", peak],
    ["Reiknaðu vikmörkin sem 2% af þrepstærðinni 20 sn./mín. Hér er samkvæmt skilgreiningu dæmisins miðja bilsins óskgildið 120 sn./mín.", settling],
    ["Tíminn telst þegar svörunin hefur komið inn á skilgreinda bilið og helst þar. Ferill sem stefnir á 118 sn./mín. getur ekki uppfyllt það skilyrði fyrir bil um 120 sn./mín.", settling, error],
  ]);

  group("leidarar", [
    ["Lögmál Ohms gildir um nemann og báða raðtengda leiðarana. Í mæliaðferð dæmisins skiptir viðnámsspennan um formerki en hliðrunin helst föst, svo mismunur aflestranna einangrar viðnámshlutann.", ohm, series],
    ["Deildu spennumuninum með straummuninum og dragðu leiðaraviðnámið frá áður en þú notar hitakvarðann. Þá lýsir viðnámið sem sett er í kvarðajöfnuna nemanum einum.", thermometer, ohm],
    ["Leggðu saman jöfnurnar fyrir jákvæðan og neikvæðan straum. Viðnámsspennurnar vega hvor aðra upp og meðaltal aflestranna gefur fasta hliðrunarspennu mælingarinnar.", ohm],
    ["Viðsnúningur straumsins eyðir fastri spennuhliðrun, en aukið raðviðnám reiknast enn með nemanum. Skiptu heildarviðnámsaukningu leiðaranna með næmi nemans 0,40 Ω/°C.", series, thermometer],
    ["Í fjögurra víra líkani dæmisins mælir sérstakt vírapar spennuna beint yfir nemann og ber engan straum. Tekinn er mismunur við báðar straumstefnur til að eyða þeirri hliðrunarspennu sem enn er í mælingunni.", ohm, thermometer],
  ]);

  group("tregd", [
    ["Blokkritið á mynd 16.6 tengir rafjöfnu hreyfilsins við vægi og tregðu. Þegar span vafningsins er hverfandi er tregðan ein eftir sem orkugeymsla og spennuþrep gefur fyrstu gráðu hraðasvörun.", motorDynamics],
    ["Finndu fyrst 25 rad/s lokahraðann úr vægisjafnvægi. Hraðinn 20 rad/s samsvarar 80% af því gildi og því má finna tímann úr þrepsvöruninni 1 − exp(−t/τ).", motorDynamics, step],
    ["Settu K og hreyfilinn G í neikvæða einingafturvirkni og lestu lokaða pólinn úr 1 + KG. Tímastuðull 0,20 s krefst póls í −5 s⁻¹.", motorDynamics, block],
    ["Eftir að hraðinn sest er hornhröðunin núll. P-stýringin getur þá aðeins hækkað boðið varanlega með því að halda eftir hraðaskekkju sem vinnur gegn auknu álagi.", pControl, load],
    ["Tregðan heldur hraðanum samfelldum við þrepið og P-liðurinn biður strax um 8 V aukningu. Raunverulegt spennusvigrúm frá 18 V upp í 24 V er þó aðeins 6 V.", control, motorDynamics],
  ]);

  group("aflgjafi", [
    ["Finndu strauminn úr vægisþörfinni. Spennufall verður bæði í rafhlöðunni og vafningnum og spennan sem eftir stendur ákvarðar hraðann með Kfω.", torque, series],
    ["Miðaðu afl inn við kjörspennulindina 24 V. Þá telst varmi í innra viðnámi rafhlöðunnar til taps á leiðinni að öxlinum, auk varmans í vafningnum.", efficiency, loss],
    ["Skrifaðu aflið á ásnum sem afl frá kjörlindinni að frádregnu I²R-tapi í báðum viðnámum. Ferillinn 24I − I² hefur hæsta punkt mitt milli straumgildanna 0 A og 24 A þar sem aflið er núll.", power, loss],
    ["Af tveimur vinnupunktum með sama útafl tapar sá straumminni minna í viðnámunum. Á móti kemur meiri mótspenna og því meiri snúningshraði.", loss, motor],
    ["Settu hitamörk rafhlöðunnar á innra viðnám hennar eitt til að fá 6 A straummörk. Bæði viðnámin telja hins vegar með þegar aflið sem eftir er á ásnum er reiknað.", loss, power],
  ]);

  group("framvirkni", [
    ["Fylgdu truflun frá tveimur greinum að sama summuhnút eins og við einföldun blokkrita. Framvirka greinin PF þarf að gefa andstæðu D á hverri tíðni til að truflunin hverfi úr úttakinu.", block, disturbance],
    ["Fyrir varanleg áhrif þreps nægir að vega upp stöðumögnun leiðanna tveggja. Með F = 0,5 gefur framvirka leiðin +1 á móti −1 í truflunarleiðinni í jafnvægi.", disturbance, disturbanceQuiz],
    ["Leggðu saman PF og D áður en deilt er með lykkjunefnaranum 1 + 3P. Núll í teljara við s = 0 sýnir að föst framvirkni eyðir lokafráviki þótt skammvinn svörun verði eftir.", block, disturbance],
    ["Úttök beggja fyrstu gráðu leiðanna eru samfelld við þrepið en upphafshallarnir eru ólíkir. Leggðu saman halla frá boðleiðinni (+0,5) og frá beinu truflunarleiðinni (−1).", step, block],
    ["Kvörðun framvirku greinarinnar miðaðist við gamla líkanið. Raunverulegur mismunur leiðanna við núlltíðni er −0,2 og afturvirknin deilir áhrifunum með 1 + 3P(0) = 7.", disturbance, book(138, "17.5 · Næmni gagnvart breytileika í einingum")],
  ]);

  group("osksia", [
    ["Lokaðu fyrst innri lykkjunni með CG/(1 + CG). Sían F liggur í röð við þessa lokuðu lykkju frá sjónarhóli óskgildisins og margfaldar því allt yfirfærslufallið.", block],
    ["Fyrstu gráðu sía hækkar samfellt eftir þrep á inntakinu. Með síu sér P-liðurinn enga samstundis breytingu á skekkju, en án síu fær hann allt einingarþrepið þegar í byrjun.", step, pi],
    ["Settu breytingu óskgildis jafna núlli og fylgdu aðeins trufluninni frá summuhnútnum á inntaki G. Sían er utan þeirrar leiðar og hefur heldur engin áhrif á lykkjumögnunina.", disturbanceQuiz, block],
    ["Fyrstu gráðu sía með einingarmögnun uppfyllir r − Fr = τ · d(Fr)/dt. Eftir upphafssvörun fylgir síaða merkið sama halla og óskgildið og halli 1 með τ = 1 s gefur eins einingar bil.", step, error],
    ["Skiptu frávikinu í r − Fr og Fr − y. Sían leggur til eina einingu og stöðuga rampaskekkja innri lykkjunnar er hálf eining samkvæmt markgildisreikningi kafla 17.2.", error, block],
  ]);

  return refsById;
})();
