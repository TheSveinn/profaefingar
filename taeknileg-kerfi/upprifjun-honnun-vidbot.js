"use strict";

const upprifjunHonnunVidbot = (() => {
  const bank = [];

  function set(level, key, topic, context, rows) {
    for (const [i, row] of rows.entries()) {
      const [question, answer, a, b, c, explanation] = row;
      const correct = (bank.length + level) % 4;
      const options = [a, b, c];
      options.splice(correct, 0, answer);
      bank.push({id: `honnun-vid-${key}-${i + 1}`, level, topic,
        prompt: `${context} ${question}`, options, correct, explanation});
    }
  }

  set(1, "straumnemi", "Mælisvið og viðmiðun", "Þrýstinemi gefur 4 mA við 0 kPa og 20 mA við 100 kPa. Sambandið er línulegt.", [
    ["Hvað sýnir neminn við þrýstingslaust inntak?", "4 mA", "0 mA", "16 mA", "20 mA", "Neðri endi kvörðunarlínunnar er 4 mA. Núll á þrýstikvarðanum hefur því eigið straummerki."],
    ["Hvaða straumur samsvarar hálfu mælisviðinu?", "12 mA", "10 mA", "8 mA", "16 mA", "Miðja mælisviðsins er mitt á milli 4 og 20 mA, eða (4 + 20)/2 = 12 mA."],
    ["Móttakarinn greinir straum undir 3 mA sem bilun. Hvers vegna má greina slitinn leiðara með þessu viðmiði?", "Slit gefur 0 mA en heilbrigður nemi gefur að minnsta kosti 4 mA innan sviðs.", "Slitinn leiðari gefur alltaf 20 mA.", "Mælisviðið byrjar á 3 kPa.", "Við slit hækkar næmni nemans.", "Straumur í opinni rás er núll. Hann liggur neðan við öll gild merki innan kvarðaða sviðsins."],
    ["Við ákveðinn þrýsting hækkar merkið úr 8 mA í 9 mA þegar neminn hitnar. Hvaða stærð á að halda fastri til að mæla þetta hitarek?", "Raunþrýstingnum", "Útstrauminum með handstýringu", "Hitastigi nemans", "Tölu mælipunkta við einn hita", "Þrýstingurinn er mælistærðin. Sé hann fastur má rekja breytingu í merkinu til hitabreytingarinnar við óbreyttar aðrar aðstæður."],
    ["Móttakarinn þolir aðeins 0–10 V. Hvaða íhlutur getur breytt 4–20 mA merkinu í samsvarandi spennufall?", "Viðnám sem straumurinn fer um", "Kjörinn opinn rofi í röð", "Spennufylgir án viðnáms í straumrásinni", "Segull á öxli", "Velja má viðnám og mæla spennufallið U = RI. Hámarksstraumur og leyfileg inngangsspenna ráða stærð viðnámsins."]
  ]);

  set(1, "snuningsmerki", "Hraðamæling", "Púlsnemi gefur nákvæmlega fjóra jafndreifða púlsa í hverjum snúningi og teljarinn telur eingöngu hækkandi flanka.", [
    ["Hve margir púlsar koma fram við þrjá heila snúninga?", "12", "7", "3", "4/3", "Fjöldi púlsa er fjöldi snúninga sinnum fjórir, hér 3 · 4 = 12."],
    ["Hvað gerist við púlstíðnina þegar snúningshraðinn þrefaldast?", "Hún þrefaldast.", "Hún helst föst.", "Hún verður þriðjungur.", "Hún nífaldast.", "Fjöldi púlsa í snúningi breytist ekki, svo þrisvar fleiri snúningar á sekúndu gefa þrisvar fleiri púlsa á sekúndu."],
    ["Hvaða stærð fæst með því að deila fjölda talinna púlsa með fjórum?", "Fjöldi snúninga á talningartímanum", "Vægi í N·m", "Snúningshraði í sn./mín. án tillits til tímans", "Hornhröðun í rad/s²", "Púlsafjöldinn gefur snúninga. Til að finna hraða þarf einnig að mæla tímann sem talningin tók."],
    ["Hvaða viðbót þarf til að greina snúningsstefnu út frá fasaröð púlsa?", "Aðra rás með hliðruðu púlsmerki", "Stærri aflgjafa fyrir teljarann", "Lengri talningartíma á sömu einu rás", "Hærri púlsa á sömu einu rás", "Með tveimur fasahliðruðum rásum ræður snúningsstefnan hvor rásin kemur á undan."],
    ["Stakur aukapúls er ranglega talinn. Hvað gerist við metinn meðalhraða á sama mælitíma?", "Hann verður of hár.", "Hann verður of lágur.", "Hann helst réttur en vægi hækkar.", "Hann fær neikvætt formerki.", "Teljarinn skráir meiri snúning en raunverulega varð. Tíminn í nefnaranum er óbreyttur."]
  ]);

  set(1, "kvaeling", "Formerki afturvirkni", "Vifta kælir heitan kubb. Aukið viftuboð lækkar jafnvægishita hans. Stjórnin getur gefið 0–100% viftuboð.", [
    ["Hitinn fer yfir óskgildi. Hvað þarf stýringin að gera til að vinna gegn hækkuninni?", "Auka viftuboðið", "Minnka viftuboðið", "Lækka hraða viftunnar án þess að breyta öðru", "Slökkva á viftunni þar til hitinn hækkar meira", "Aukin kæling dregur úr hitanum og vinnur gegn frávikinu."],
    ["Hvaða formerki hefur stöðumögnunin frá viftuboði að hita?", "Neikvætt", "Jákvætt", "Alltaf núll", "Óendanlega stórt við öll viftuboð", "Jákvæð breyting á inntaki veldur neikvæðri breytingu á úttaki, svo hlutfall breytinganna er neikvætt."],
    ["Boðið er þegar 100% og hitinn heldur áfram að hækka. Hvað segir það um boðið?", "Það er á efri mettunarmörkum.", "Það hefur enn 100 prósentustiga svigrúm upp á við.", "Það er orðið hitamæling.", "Skekkjan hlýtur að vera horfin.", "100% er stærsta leyfða boðið. Viðbótarkrafa um meiri viftuhraða getur því ekki aukið boðið."],
    ["Hvaða merki er viðeigandi til að sannreyna að vifta hafi í raun farið af stað eftir stýriboð?", "Raunverulegir hraðapúlsar frá viftunni", "Óskhiti kubbsins", "Nafnspenna prentuð á viftuna", "Heiti úttakspinnans", "Hraðapúlsar eru mæling á hreyfingu. Þeir sýna hvort viftan snerist eftir boðið."],
    ["Kubburinn er í jafnvægi við 40% viftuboð. Hvaða tilraun gefur bein gögn um svörun frá viftuboði að hita?", "Breyta boðinu í 50% og skrá hitann yfir tíma með föstu hitaálagi.", "Halda öllu föstu og lesa aðeins óskhitann.", "Auka bæði hitaálag og viftuboð um óþekkt gildi.", "Skrá aðeins boðið og sleppa öllum hitamælingum.", "Ein þekkt inntaksbreyting við fast álag gerir kleift að tengja mælda hitabreytingu við viftuboðið."]
  ]);

  set(1, "hlutfallstimans", "Púlsbreiddarstýring", "Kjörinn rofi tengir fast viðnám til skiptis við 12 V og 0 V. Púlsbreiddarhlutfallið D er sá hluti hverrar lotu sem 12 V liggja yfir viðnáminu.", [
    ["Hvaða gildi hefur D þegar kveikt er allan tímann?", "1", "0", "0,5", "12", "Kveikitími og lotutími eru þá jafnir og hlutfall þeirra er 1 eða 100%."],
    ["Kveikt er í 1 ms og slökkt í 3 ms. Hvert er D?", "25%", "33,3%", "75%", "50%", "Lota tekur 1 + 3 = 4 ms. Kveikihlutfallið er 1/4."],
    ["Hver er meðaltalsspennan yfir heila lotu við D = 50%?", "6 V", "12 V", "0 V", "24 V", "Spennan er 12 V hálfan tímann og 0 V hinn helminginn. Meðaltalið er 6 V."],
    ["Púlsarnir endurtaka sig 1000 sinnum á sekúndu. Hver er lotutíminn?", "1 ms", "1 s", "100 ms", "1000 s", "Lotutími er andhverfa tíðninnar, 1/1000 s eða 1 ms."],
    ["D er aukið úr 25% í 50% við sama lotutíma. Hvað gerist við spennuna meðan kveikt er?", "Hún helst 12 V.", "Hún tvöfaldast í 24 V.", "Hún lækkar í 6 V.", "Hún snýr um formerki.", "Púlsbreiddarstýringin breytir kveikitímanum. Spennugjafinn heldur sömu spennu á kveiktum hluta lotunnar."]
  ]);

  set(1, "orkan", "Orkuflæði í drifi", "Jafnstraumshreyfill knýr vagn áfram. Raforka fer inn í drifið og hreyfillinn skilar vélrænni orku til vagnsins.", [
    ["Hvaða stærð fæst með því að margfalda fast afl með þeim tíma sem það verkar?", "Orka", "Spenna", "Vægi án tillits til hreyfingar", "Nýtni", "Orka er heildi afls yfir tíma. Við fast afl fæst E = P·t."],
    ["Hvaða ítarlegri mæling gerir kleift að reikna beina vélræna vinnu á vagninn við fastan togkraft samsíða færslunni?", "Kraftur og vegalengd", "Hraði og hitastig", "Viðnám og fjöldi snúninga", "Aðeins spenna", "Vinnan á vagninn er krafturinn sinnum færslan í stefnu kraftsins."],
    ["Hvaða fullyrðing lýsir núningsáhrifum í legum við jákvæðan snúningshraða?", "Hluti vélrænnar orku breytist í varma.", "Núningurinn býr alltaf til nýja vélræna orku.", "Núningurinn fjarlægir viðnám vafnings.", "Núningurinn þvingar nýtni upp í 100%.", "Núningstog vinnur gegn hreyfingu og veldur orkutapi úr vélræna hluta kerfisins."],
    ["Straumur fer úr 1 A í 2 A í sama vafningi. Hvað gerist við afltap í viðnámi hans?", "Það fjórfaldast.", "Það tvöfaldast.", "Það helst óbreytt.", "Það helmingast.", "Viðnámstap er I²R. Tvöfaldur straumur gefur fjórfalt tap þegar R er óbreytt."],
    ["Drifið er í jafnvægi með 80 W inn og 60 W út. Hvert fer orkumunurinn í þessu líkani?", "20 J á sekúndu tapast sem varmi.", "20 J safnast í hraðann á hverri sekúndu.", "60 J á sekúndu tapast.", "140 J á sekúndu breytast í varma.", "Í jafnvægi breytist geymd orka ekki. Mismunurinn 80 − 60 = 20 W birtist sem tap."]
  ]);

  set(2, "loftflaedi", "Kvörðun straumlykkju", "Loftflæðinemi gefur 4–20 mA fyrir 0–8 L/s, með línulegri kvörðun. Móttakari mælir spennuna yfir 250 Ω viðnám.", [
    ["Hvert er spennusviðið á móttakaranum?", "1–5 V", "0–5 V", "4–20 V", "0,25–1,25 V", "Spennufallið er RI. Við 4 mA fæst 250 · 0,004 = 1 V og við 20 mA fást 5 V."],
    ["Móttakarinn sýnir 3,5 V. Hvert er loftflæðið?", "5 L/s", "3,5 L/s", "7 L/s", "6 L/s", "3,5 V eru 2,5 V yfir núllflæðismerkinu. Það eru 2,5/4 af spönninni og flæðið er 8 · 2,5/4 = 5 L/s."],
    ["Loftflæðið eykst um 1,5 L/s. Hversu mikið hækkar spennan?", "0,75 V", "1,75 V", "3 V", "0,375 V", "Spennunæmnin er (5 − 1)/8 = 0,5 V á L/s. Breytingin er 1,5 · 0,5 = 0,75 V."],
    ["Inngangur þolir hæst 3,0 V. Hversu stórt viðnám má nota í stað 250 Ω ef allt straumsviðið á að rúmast?", "150 Ω að hámarki", "750 Ω að hámarki", "60 Ω að lágmarki og ekkert efra mark", "600 Ω að hámarki", "Stærsti straumurinn 0,020 A ræður efri mörkunum. R ≤ 3,0/0,020 = 150 Ω."],
    ["Nemi gefur réttan straum en raunviðnám er 200 Ω þótt hugbúnaður geri ráð fyrir 250 Ω. Hvað reiknar hann fyrir raunverulegt hámarksflæði út frá óbreyttri 1–5 V kvörðun?", "6 L/s", "8 L/s", "10 L/s", "4 L/s", "Við 20 mA mælast 4 V yfir 200 Ω. Á gamla kvarðanum samsvarar það 8 · (4 − 1)/(5 − 1) = 6 L/s."]
  ]);

  set(2, "teljari", "Upplausn talningar", "Hraðanemi gefur 20 púlsa í snúningi. Teljari mælir meðalhraða með því að telja púlsa í föstum glugga.", [
    ["Á 0,5 s koma 100 púlsar. Hver er meðalhraðinn?", "600 sn./mín.", "300 sn./mín.", "1200 sn./mín.", "100 sn./mín.", "100/20 = 5 snúningar á hálfri sekúndu eru 10 snúningar á sekúndu eða 600 sn./mín."],
    ["Hversu stórt hraðaskref samsvarar einum púlsi í 0,5 s glugga?", "6 sn./mín.", "3 sn./mín.", "12 sn./mín.", "60 sn./mín.", "Einn púls gefur 1/20 úr snúningi. Talningarskrefið er 60/(20 · 0,5) = 6 sn./mín."],
    ["Hvað gerist við skrefstærð hraðamælingarinnar ef glugginn er lengdur úr 0,5 s í 2 s?", "Hún verður fjórðungur þeirrar fyrri.", "Hún fjórfaldast.", "Hún helst óbreytt.", "Hún verður tvöföld.", "Fjögurfalt lengri gluggi gefur fjórum sinnum minna hraðaskref á hvern talinn púls."],
    ["Hve langan glugga þarf hið minnsta ef einn púls má samsvara hæst 2 sn./mín.?", "1,5 s", "0,15 s", "0,5 s", "3,0 s", "Hraðaskrefið er 60/(20T). Skilyrðið 60/(20T) ≤ 2 gefur T ≥ 1,5 s."],
    ["Stöðugur hraði gefur 0,025 s á milli aðliggjandi púlsa. Hver er hraðinn án þess að telja heilan glugga?", "120 sn./mín.", "40 sn./mín.", "48 sn./mín.", "800 sn./mín.", "Púlstíðnin er 40 Hz. Tuttugu púlsbil samsvara einum snúningi, svo hraðinn er 40/20 · 60 = 120 sn./mín."]
  ]);

  set(2, "snid", "Hreyfill og krafteiningar", "Núningslaus tromla með radíus 0,05 m er tengd beint við jafnstraumshreyfil með vægisstuðul 0,20 N·m/A. Band rennur án skriðs á tromlunni.", [
    ["Hvaða vægi krefst 12 N togkraftur í bandinu á jöfnum hraða?", "0,60 N·m", "2,4 N·m", "240 N·m", "0,12 N·m", "Krafturinn verkar snertils við tromluna. Vægið er M = Fr = 12 · 0,05 = 0,60 N·m."],
    ["Hvaða straum þarf til að halda 8 N bandkrafti á jöfnum hraða?", "2 A", "0,4 A", "8 A", "4 A", "Krafturinn gefur 8 · 0,05 = 0,40 N·m. Straumurinn verður 0,40/0,20 = 2 A."],
    ["Hvaða bandhraða gefa 30 rad/s?", "1,5 m/s", "0,60 m/s", "600 m/s", "3,0 m/s", "Bandhraðinn er jaðarhraðinn rω = 0,05 · 30 = 1,5 m/s."],
    ["Aflið í bandinu er 18 W við 1,5 m/s. Hver er togkrafturinn?", "12 N", "27 N", "9 N", "0,083 N", "Fyrir kraft í hreyfistefnu gildir P = Fv. Deiling gefur F = 18/1,5 = 12 N."],
    ["Skipt er í tromlu með radíus 0,10 m. Hvað gerist við straumþörfina við sama bandkraft og jafnan bandhraða?", "Hún tvöfaldast.", "Hún helmingast.", "Hún helst óbreytt vegna sama bandafls.", "Hún fjórfaldast.", "Tvöfaldur radíus tvöfaldar nauðsynlegt vægi Fr. Straumur er í hlutfalli við vægi þótt hornhraði minnki."]
  ]);

  set(2, "rofhitastyring", "Hönnun rofastýringar", "Hitastillir kveikir á hitara þegar mæling fer niður fyrir 19 °C, slekkur þegar hún fer yfir 21 °C og heldur fyrri stöðu þar á milli.", [
    ["Hve breitt er bilið milli rofmarkanna?", "2 °C", "1 °C", "20 °C", "40 °C", "Breiddin fæst með 21 − 19 = 2 °C."],
    ["Hitarinn er óvirkur við 20,0 °C. Mælingin fellur í 19,4 °C. Í hvaða stöðu er hann eftir breytinguna?", "Óvirkur", "Virkur", "Í 50% afli", "Skiptist stöðugt á án viðbótarupplýsinga", "19,4 °C er enn innan bilsins. Því heldur rofinn fyrri óvirkri stöðu."],
    ["Hitarinn er virkur við 20,5 °C. Mæld gildi koma í röðinni 21,2 °C og 20,2 °C. Hver er lokastaðan?", "Slökkt", "Kveikt", "Nákvæmlega 20,2% boð", "Fyrri boð duga ekki til að ákvarða stöðuna", "Fyrsta mælingin fer yfir 21 °C og slekkur. Seinni mælingin fer ekki niður fyrir 19 °C, svo slökkt helst."],
    ["Hvað fæst með því að víkka rofbilið í 18–22 °C þegar hitinn breytist hægt og mælingin er örlítið suðug?", "Oftast færri skiptingar en meiri leyfileg hitasveifla.", "Fleiri skiptingar og minni hitasveifla í öllum kerfum.", "Fullkomlega stöðugur 20 °C hiti.", "Rofstýringin verður sjálfkrafa PI-stýring.", "Meiri hitabreyting þarf til að ná gagnstæðu rofmarki. Það dregur yfirleitt úr skiptitíðni en leyfir stærra hitabil."],
    ["Hitamælirinn sýnir 0,7 °C of hátt. Við hvaða raunhita er slökkvimarkinu náð á leið upp?", "20,3 °C", "21,7 °C", "19,7 °C", "20,0 °C", "Mældur hiti er raunhiti + 0,7. Þegar mæling nær 21 er raunhitinn 21 − 0,7 = 20,3 °C."]
  ]);

  set(2, "heildisminni", "Heildisliður í tíma", "PI-stýrir hefur u = 2e + z þar sem dz/dt = 0,5e. Notaðar eru samræmdar einingar og útgangurinn mettast ekki.", [
    ["Hversu mikið hækkar z þegar e = 4 í 3 s?", "6", "2", "12", "24", "Halli z er 0,5 · 4 = 2 á sekúndu. Á þremur sekúndum verður aukningin 2 · 3 = 6."],
    ["Hvað gerist samstundis við u þegar e stekkur úr 1 í 3 en z er samfellt?", "Það hækkar um 4.", "Það hækkar um 1.", "Það hækkar um 6.", "Það helst óbreytt þar til z breytist.", "Snögga breytingin kemur frá P-liðnum. Hún er 2 · (3 − 1) = 4."],
    ["Í upphafi er z = 5. Skekkjan verður núll í 10 s. Hvert verður boðið að þeim tíma liðnum?", "5", "0", "10", "2,5", "Þegar e = 0 helst z óbreytt og P-liðurinn er núll. Boðið er því 5."],
    ["Skekkjan er +2 í 3 s og síðan −3 í 2 s. Hver er heildarbreyting z yfir bæði tímabilin?", "0", "6", "−1", "3", "Formerkt flatarmál skekkjunnar er 2 · 3 − 3 · 2 = 0. Heildisliðurinn kemur aftur í upphafsgildi."],
    ["Skekkjuferill er þríhyrningur frá núlli upp í 4 og aftur niður í núll á alls 6 s. Hve mikið vex z?", "6", "12", "24", "3", "Flatarmálið undir e(t) er 6 · 4/2 = 12. Heildisstuðullinn 0,5 gefur breytinguna 6."]
  ]);

  set(3, "tvisvar", "Endurtekningar og hysteresa", "Kraftnemi er kvarðaður með 0,10 V/N. Við sama 10 N kraft fást 1,04 V þegar álag er aukið og 0,98 V þegar það er minnkað. Viðmiðunarlínan er V = 0,10F.", [
    ["Hver er munur á aflestrum í N vegna stefnu álagsbreytingarinnar?", "0,6 N", "0,06 N", "0,3 N", "6 N", "Spennumunurinn er 1,04 − 0,98 = 0,06 V. Með 0,10 V/N jafngildir hann 0,6 N."],
    ["Hvert er frávik meðaltals mælinganna tveggja frá viðmiðunarlínu við 10 N?", "+0,01 V", "+0,06 V", "−0,01 V", "+0,03 V", "Meðaltal stefnugildanna er (1,04 + 0,98)/2 = 1,01 V. Línan gefur 1,00 V og munurinn er +0,01 V."],
    ["Sama fasta leiðrétting er dregin frá báðum spennugildum. Hvernig breytist munurinn milli hækkandi og lækkandi álags?", "Hann helst 0,06 V.", "Hann hverfur óháð leiðréttingunni.", "Hann tvöfaldast.", "Hann verður jafn leiðréttingunni.", "Sami fasti fellur út þegar mismunur mælinganna er reiknaður. Sérstaka leiðréttingu fyrir hvora stefnu þyrfti til að leiðrétta stefnuháð frávik."],
    ["Hvaða mæling skiptir mestu ef kanna á endurtekningarhæfni nemans sérstaklega við vaxandi álag?", "Nálgast 10 N endurtekið neðan frá við sömu aðstæður og skoða dreifingu mælinga.", "Mæla einu sinni frá hvorri átt og hunsa dreifingu.", "Auka kvörðunarspennuna um 10%.", "Margfalda aðeins gildin tvö saman.", "Með sömu nálgunarstefnu er hægt að meta breytileika endurtekinna mælinga án þess að blanda stefnuháða muninum inn í matið."],
    ["Hvert er mesta algilda frávikið frá 10 N meðal mælinganna tveggja miðað við upprunalega línu?", "0,4 N", "0,6 N", "0,3 N", "0,1 N", "Spennurnar jafngilda 10,4 N og 9,8 N. Frávikin frá 10 eru +0,4 og −0,2 N og hærra tölugildið er 0,4 N."]
  ]);

  set(3, "hallalina", "Vægisferill og álag", "Við fasta spennu er mældur vægisferill hreyfils M = 6 − 0,10ω í N·m með ω í rad/s. Viðnámstog viftu er nálgað með Málag = 0,05ω.", [
    ["Hvar skerast vægisferill og álagsferill?", "Við 40 rad/s og 2 N·m", "Við 60 rad/s og 0 N·m", "Við 30 rad/s og 3 N·m", "Við 20 rad/s og 1 N·m", "Í jafnvægi er 6 − 0,10ω = 0,05ω. Það gefur ω = 40 og togið 0,05 · 40 = 2 N·m."],
    ["Hreyfillinn er á 30 rad/s. Hvert er nettóvægið til hröðunar?", "+1,5 N·m", "0 N·m", "+3 N·m", "−1,5 N·m", "Hreyfill gefur 3 N·m en álagið tekur 1,5 N·m. Eftir eru +1,5 N·m til að auka hraðann."],
    ["Hvert er vélræna aflið sem álagið tekur við þegar kerfið er í jafnvægi?", "80 W", "240 W", "40 W", "120 W", "Jafnvægishraðinn fæst úr 6 = 0,15ω og er 40 rad/s. Þá er álagsvægi 2 N·m og aflið 2 · 40 = 80 W."],
    ["Ný vifta hefur Málag = 0,10ω. Hve mikið lækkar jafnvægishraðinn?", "10 rad/s", "20 rad/s", "30 rad/s", "5 rad/s", "Gamla jafnvægið var 6/0,15 = 40 rad/s. Nýja jafnvægið er 6/0,20 = 30 rad/s."],
    ["Hraðinn eykst örlítið frá upphaflega jafnvæginu. Hvað sýna hallatölurnar um tilhneigingu kerfisins?", "Nettóvægi verður neikvætt og dregur hraðann aftur niður.", "Nettóvægi vex með hraða og frávikið magnast.", "Vægi beggja ferla helst fast.", "Nettóvægið er núll á öllum hraða.", "Nettóvægi er 6 − 0,15ω. Jákvætt hraðafrávik frá jafnvægi gefur því neikvætt nettóvægi."]
  ]);

  set(3, "vinnulota", "Orka í vinnulotu", "Lyftubúnaður tekur 120 W rafafl og skilar 90 W vélrænt í 4 s. Hann bíður síðan í 6 s með 10 W rafafli og engu vélrænu afli. Þessi lota endurtekur sig.", [
    ["Hversu mikil raforka fer inn í einni heilli lotu?", "540 J", "480 J", "520 J", "1300 J", "Í hreyfingu fara inn 120 · 4 = 480 J og í bið 10 · 6 = 60 J. Samtals eru það 540 J."],
    ["Hvert er meðalaflið út yfir eina lotu?", "36 W", "90 W", "54 W", "45 W", "Vélræn orka út er 90 · 4 = 360 J. Heildartíminn er 10 s, svo meðalaflið er 36 W."],
    ["Hver er orkunýtni heillar lotu að meðtalinni bið?", "Um 66,7%", "75%", "37,5%", "90%", "Orkunýtnin er 360/(480 + 60) = 2/3. Biðnotkunin telst með í raforku inn."],
    ["Hvert er meðaltapafl yfir lotuna?", "18 W", "30 W", "40 W", "10 W", "Taporkan í hreyfingu er (120 − 90) · 4 = 120 J. Í bið er hún 60 J. Meðaltapaflið er (120 + 60)/10 = 18 W."],
    ["Biðaflið lækkar í 2 W með óbreyttri hreyfingu. Hversu mikil raforka sparast á 100 lotum?", "4,8 kJ", "0,8 kJ", "48 kJ", "6,0 kJ", "Sparnaður í bið á lotu er (10 − 2) · 6 = 48 J. Á hundrað lotum verða það 4800 J."]
  ]);

  set(3, "grunnbod", "Grunnboð og kælistýring", "Líkan af kælingu kubbs umhverfis vinnupunkt er ΔT = −0,20·Δu í jafnvægi, þar sem Δu er í prósentustigum. Upphaflegt boð er 40%. Við fastan óskhita gildir Δu = 3ΔT.", [
    ["Ytri hitatruflun myndi hækka jafnvægishitann um 8 °C við föstu boði. Hvað verður hækkunin í lokaðri lykkju?", "5 °C", "8 °C", "3 °C", "12,8 °C", "Með truflun gildir ΔT = 8 − 0,20 · 3ΔT. Því er 1,6ΔT = 8 og hækkunin er 5 °C."],
    ["Hve stórt verður heildarviftuboðið eftir +8 °C útgangstruflun í jafnvægi?", "55%", "15%", "64%", "45%", "Úr ΔT = 8 − 0,6ΔT fæst ΔT = 5 °C. Þá bætast 3 · 5 = 15 prósentustig við 40% grunnboðið."],
    ["Aðskild truflun lækkar opinn jafnvægishita um 4 °C. Hvernig breytist viftuboðið með stýringunni?", "Það lækkar um 7,5 prósentustig.", "Það hækkar um 7,5 prósentustig.", "Það lækkar um 12 prósentustig.", "Það helst 40%.", "Lokaða hitabreytingin er −4/1,6 = −2,5 °C. Stýringin gefur Δu = 3 · (−2,5) = −7,5 prósentustig."],
    ["Boðið er takmarkað við 0–100%. Hve mikið jákvætt hitafrávik í mælingu þarf frá vinnupunktinum til að stýrilögmálið krefjist fyrst 100%?", "20 °C", "12 °C", "33,3 °C", "60 °C", "Frá 40% til 100% eru 60 prósentustig. Boðið eykst um 3 prósentustig á gráðu, svo hitafrávikið er 60/3 = 20 °C."],
    ["Ef villan er skilgreind e = óskhiti − mældur hiti, hver er P-stuðullinn í Δu = K·Δe við fastan óskhita?", "−3 prósentustig/°C", "+3 prósentustig/°C", "−0,20 °C/prósentustig", "+0,60", "Þegar óskhiti er fastur gildir Δe = −ΔT. Þá er Δu = 3ΔT = −3Δe."]
  ]);

  set(3, "synataka", "Stafræn PI-stýring", "Stafræn stýring uppfærir heildislið með zₙ = zₙ₋₁ + Ki·Ts·eₙ. Boðið er uₙ = Kp·eₙ + zₙ, án mettunar. Kp = 2, Ki = 1 s⁻¹ og sýnatökutími Ts = 0,25 s.", [
    ["z₀ = 0 og e₁ = 4. Hvert er fyrsta boðið samkvæmt gefnu uppfærsluröðinni?", "9", "8", "12", "1", "Fyrst verður z₁ = 1 · 0,25 · 4 = 1. Síðan er u₁ = 2 · 4 + 1 = 9."],
    ["z₀ = 0, e₁ = 4 og e₂ = −2. Hvert verður u₂?", "−3,5", "−4,5", "−3", "0,5", "Fyrsta skref gefur z₁ = 1 og annað gefur z₂ = 1 − 0,50 = 0,50. Boðið er 2 · (−2) + 0,50 = −3,5."],
    ["Sýnatökutíminn helmingast en skekkja er föst í nákvæmlega eina sekúndu. Hvernig breytist samanlögð heildun yfir sekúnduna?", "Hún helst sú sama.", "Hún tvöfaldast.", "Hún helmingast.", "Hún fellur í núll.", "Framlag hvers sýnis helmingast en sýnin verða tvöfalt fleiri. Margfeldið yfir heila sekúndu helst óbreytt."],
    ["Forritari notar óvart zₙ = zₙ₋₁ + Ki·eₙ við Ts = 0,25 s. Hvernig verður heildunin miðað við ætluðu stillinguna?", "Fjórfalt hraðari", "Fjórfalt hægari", "Óbreytt", "Neikvæð í stað jákvæðrar við sömu skekkju", "Hvert skref fær stuðulinn 1 í stað 0,25. Við sömu sýnatöku verður uppsöfnunin því fjórföld."],
    ["Farið er úr handstýringu með boð 30 yfir í PI. Fremst í fyrsta útreikningi er e = 5. Hvaða gildi á z að hafa eftir þá uppfærslu til að fyrsta boðið verði líka 30?", "20", "30", "25", "10", "Stökkslaust umskipti krefjast 30 = 2 · 5 + z. Heildisliðurinn eftir fyrsta uppfærsluskref á því að vera 20."]
  ]);

  set(4, "maelisvida", "Mælisvið og stafræn upplausn", "Hægt er að mæla kraft á sviði A, 0–20 N, eða B, 0–100 N. Hvort svið fyllir 0–4 V inngang sem er skipt í 1000 jafnbreið kvöntunarbil. Við námundun á miðju bils er hámarks kvöntunarskekkja hálf bilbreidd. Línuleikafrávik er mest 0,2% af valinni kraftspönn.", [
    ["Hvaða virkni tapast ef svið A er valið til að greina krafttoppa upp í 23 N?", "Toppar yfir 20 N geta mettast og stærð þeirra verður óþekkt.", "Allar kraftmælingar undir 20 N verða neikvæðar.", "Kvöntunarbilin verða 23 N á breidd.", "Línuleikafrávik fellur í núll.", "A nær ekki yfir toppana. Sama hámarksútmerki getur þá svarað til fleiri en eins kraftgildis."],
    ["Hvert er stærsta frávik á sviði A ef kvöntunarskekkja og línuleikafrávik leggjast saman í sömu átt?", "0,050 N", "0,020 N", "0,060 N", "0,240 N", "Hálft kvöntunarbil er 20/2000 = 0,010 N. Línuleikahlutinn er 0,002 · 20 = 0,040 N og saman fást 0,050 N."],
    ["Nota þarf svið B til að ná 60 N toppum. Hversu mörg jafnbreið bil þarf minnst til að kvöntunarskekkjan ein verði ≤ 0,025 N?", "2000", "1000", "4000", "250", "Hálft bil er 100/(2n). Ójafnan 100/(2n) ≤ 0,025 gefur n ≥ 2000."],
    ["Kraftur er 12–18 N og heildarskekkja má mest vera 0,10 N. Hvaða val stenst miðað við samlagningu verstu frávika?", "A eingöngu", "B eingöngu", "Bæði A og B", "Hvorugt", "A nær yfir kraftinn og skekkjumörkin eru 0,04 + 0,01 = 0,05 N. Á B verða mörkin 0,20 + 0,05 = 0,25 N."],
    ["Á sviði B er krafan ±0,15 N við 60 N. Hvað gerist ef aðeins fjöldi kvöntunarbila er aukinn án takmarka?", "Enn er ekki hægt að tryggja kröfuna vegna 0,20 N línuleikamarka.", "Krafan hlýtur að standast við 2000 bil.", "Línuleikamörk minnka í öfugu hlutfalli við fjölda bila.", "Krafan næst þegar hálft bil er 0,15 N.", "Stafræna skekkjan getur orðið lítil en hámarkslínuleikafrávik er 0,002 · 100 = 0,20 N óháð fjölda bila."]
  ]);

  set(4, "rafall", "Formerki afls og orkuendurheimt", "Jafnstraumsvél er tengd tvíátta 20 V jafnspennubraut sem getur tekið við raforku. U = RI + Kf·ω og M = Kτ·I, með R = 1 Ω og Kτ = Kf = 0,50 í SI-einingum. Jákvæður straumur rennur frá brautinni inn í vélina. Viðnámstap er eina tapið.", [
    ["Ytri búnaður heldur hraðanum í 50 rad/s. Hverjar eru stefna og stærð straums?", "5 A frá vélinni inn á brautina", "5 A inn í vélina", "25 A frá vélinni inn á brautina", "45 A inn í vélina", "Mótspennan er 25 V, svo I = (20 − 25)/1 = −5 A. Mínusmerkið táknar straum inn á brautina."],
    ["Við 50 rad/s, hvert er rafsegulvægið frá vélinni á öxulinn miðað við jákvæða snúningsstefnu?", "−2,5 N·m", "+2,5 N·m", "−10 N·m", "0 N·m", "Straumurinn er (20 − 0,50 · 50)/1 = −5 A. Þá er M = 0,50 · (−5) = −2,5 N·m, sem verkar á móti snúningnum."],
    ["Hve mikið vélrænt afl þarf ytri búnaður að leggja inn á öxulinn við 50 rad/s til að halda jöfnum hraða?", "125 W", "100 W", "25 W", "150 W", "Hemlunarvægið hefur stærð 2,5 N·m. Ytra kerfið þarf 2,5 · 50 = 125 W, þar af fara 100 W á brautina og 25 W í vafningsviðnámið."],
    ["Við hvaða jákvæða hraða eru skil milli þess að brautin knýr vélina og þess að vélin skilar straumi á brautina?", "40 rad/s", "10 rad/s", "20 rad/s", "80 rad/s", "Við skilin er I = 0 og Kf·ω = U. Hraðinn er 20/0,50 = 40 rad/s."],
    ["Við 44 rad/s, hver er nýtni orkuflutningsins frá öxlinum inn á brautina?", "Um 90,9%", "Um 9,1%", "80%", "110%", "I = (20 − 22)/1 = −2 A og hemlunarvægið er 1 N·m að stærð. Inn á öxul fara 44 W, en á brautina berast 20 · 2 = 40 W. Nýtnin er 40/44."]
  ]);

  set(4, "straumvarmi", "Straumferill og varmatap", "Vafningur hefur fast viðnám 2 Ω. Í hverri 10 s lotu rennur 6 A straumur í 2 s og 2 A í 8 s. Varmatap er I²R og meta skal meðalvarmatap yfir heilar lotur.", [
    ["Hver er meðalstraumur yfir eina lotu?", "2,8 A", "4 A", "3,22 A", "8 A", "Tímavegið meðaltal er (2 · 6 + 8 · 2)/10 = 2,8 A."],
    ["Hvert er meðaltapaflið í vafningnum?", "20,8 W", "15,68 W", "40 W", "8 W", "Meðaltal I² er (2 · 36 + 8 · 4)/10 = 10,4 A². Margfaldað með 2 Ω gefur það 20,8 W."],
    ["Hvaða fasti straumur gefur sama meðalvarmatap og lotan?", "Um 3,22 A", "2,8 A", "4,0 A", "Um 10,4 A", "Jafngildur fastur straumur er virkt gildi: √[(2 · 36 + 8 · 4)/10] = √10,4 ≈ 3,22 A."],
    ["Hvaða ályktun fæst um notkun (meðalstraumur)²R til að meta meðalvarmatapið í þessu tilviki?", "Hún vanmetur tapið um 5,12 W.", "Hún ofmetur tapið um 5,12 W.", "Hún gefur nákvæmlega rétt tap.", "Hún gefur sama og versta augnablikstap.", "Úr meðalstraumi fást 2 · 2,8² = 15,68 W, en tímavegið raunverulegt tap er 20,8 W. Munurinn er 5,12 W."],
    ["Hve stórt hlutfall tímans má nota 6 A ef hinn tímann renna 2 A og meðaltap má mest vera 24 W?", "25%", "37,5%", "33,3%", "50%", "Setjum D sem hlutfallið á 6 A. Meðaltapið er 72D + 8(1 − D) = 8 + 64D. Krafan gefur D ≤ 16/64 = 0,25."]
  ]);

  set(4, "sudur", "Mælisuð og stýriboð", "Neikvæð einingafturvirkni hefur P-stýri K = 4 og ferli G(s) = 1/(1 + s). Mælisuð n bætist við raunúttakið y í mælingunni yₘ = y + n. Óskgildið er fast og skoðaðar eru fráviksstærðir.", [
    ["Hvert er yfirfærslufallið frá n að stýriboðinu u?", "−4(s + 1)/(s + 5)", "−4/(s + 5)", "4(s + 1)/(s + 5)", "−1/(s + 1)", "Við fast óskgildi er u = −4(Gu + n). Því fæst U/N = −4/(1 + 4G) = −4(s + 1)/(s + 5)."],
    ["Hver er mögnun frá n að mælda merkinu yₘ við núlltíðni?", "1/5", "−4/5", "1", "4/5", "Frá n að raunúttaki er Y/N = −4G/(1 + 4G). Mælda merkið bætir n aftur við. Því er Yₘ/N = 1/(1 + 4G), sem gefur 1/5 við s = 0."],
    ["Hvaða tölugildi nálgast |U/N| þegar tíðni mælisveiflna verður mjög há?", "4", "0", "0,8", "1/4", "Á mjög hárri tíðni fer |G| að núlli. Þá nálgast U/N = −4/(1 + 4G) gildið −4 og stærðin nálgast 4."],
    ["Af hverju getur hreyfill fengið miklar spennusveiflur vegna hátíðnisuðs þó raunhraðinn sveiflist lítið?", "Ferlið deyfir háa tíðni á leiðinni frá u að y en stýririnn sendir suðið áfram í u.", "Mælisuðið er eingöngu lagt við óskgildið og kemst aldrei til stýris.", "P-stýrir hafnar öllum hátíðnimerkjum fyrirfram.", "Raunúttak og stýriboð hafa alltaf sömu sveifluvídd.", "Stýririnn sér suðið beint í skekkjunni. Lágpassahegðun G dregur úr áhrifum þess á úttakið eftir að stýriboðið hefur þegar sveiflast."],
    ["Föst viðbót +2 kemur annaðhvort ofan á raunúttakið innan lykkjunnar eða aðeins inn í mælinguna. Hvert par gefur lokabreytingu raunúttaksins í sömu röð?", "+0,4 og −1,6", "−1,6 og +0,4", "+1,6 og −0,4", "+0,4 og +0,4", "Úttakstruflun fer um 1/(1 + KG) = 1/5 við núlltíðni. Mæliskekkja fer að raunúttaki um −KG/(1 + KG) = −4/5. Margföldun með 2 gefur niðurstöðurnar."]
  ]);

  set(4, "maeld-skor", "Mat á stillingu með mælingum", "Við prófun á hraðalykkju hækkar óskhraði úr 100 í 120 sn./mín. Stilling A nær mest 126 og sest í 118 sn./mín. Stilling B nær mest 123 og sest í 120 sn./mín. Báðar byrjuðu í jafnvægi við 100 sn./mín.", [
    ["Hver er hlutfallsleg lokaskekkja A miðað við stærð óskgildisbreytingarinnar?", "10%", "1,67%", "90%", "2%", "Vantar 120 − 118 = 2 sn./mín. af 20 sn./mín. breytingu. Hlutfallið er 2/20 = 10%."],
    ["Hversu hátt fer A yfir lokaóskgildið sem hlutfall af óskgildisbreytingunni?", "30%", "44,4%", "5%", "50%", "Hér er miðað við óskgildið 120. Frávikið á toppnum er 126 − 120 = 6 og hlutfallið 6/20 = 30%."],
    ["Hvert er yfirskot A ef það er í staðinn reiknað frá eigin jafnvægisgildi og deilt með mældri breytingu frá upphafsgildi til jafnvægis?", "Um 44,4%", "30%", "Um 6,8%", "40%", "Toppurinn er 126 − 118 = 8 yfir eigin lokagildi. Mæld jafnvægisbreyting er 118 − 100 = 18 og 8/18 ≈ 44,4%."],
    ["Skilgreind eru ±2% mörk um lokaóskgildi miðað við stærð þrepsins. Hvaða bili þarf hraðinn að haldast innan?", "119,6–120,4 sn./mín.", "117,6–122,4 sn./mín.", "118–122 sn./mín.", "99,6–100,4 sn./mín.", "Tvö prósent af 20 sn./mín. þrepi eru 0,4 sn./mín. Mörkin eru lögð um lokaóskgildi 120."],
    ["Getur A haft endanlegan stöðugleikatíma innan 119,6–120,4 sn./mín. ef jafnvægisgildið er áfram 118?", "Nei, lokagildið liggur utan bilsins.", "Já, um leið og hraðinn fer fyrst í 120.", "Já, þar sem hámarkshraðinn er yfir 120.", "Já, jafnt tímanum að fyrsta toppi.", "Skilgreiningin krefst þess að svörunin haldist innan bilsins eftir tiltekinn tíma. Kerfi sem sest í 118 brýtur það skilyrði."]
  ]);

  set(5, "leidarar", "Viðnámsnemi og leiðrétting mæliskekkju", "Viðnámsnemi fylgir Rₙ = 100 + 0,40T í Ω með T í °C. Í tveggja víra mælingu eru tveir 2 Ω leiðarar í röð við nemann. Spennumælir les V = I(Rₙ + 4 Ω) + E þar sem E er óþekkt föst hliðrunarspenna. Hægt er að skipta milli I = +2 mA og −2 mA.", [
    ["Hvernig fæst Rₙ úr aflestrunum V₊ og V₋ þannig að bæði leiðaraviðnám og E séu leiðrétt?", "(V₊ − V₋)/(0,004 A) − 4 Ω", "(V₊ + V₋)/(0,004 A) − 4 Ω", "(V₊ − V₋)/(0,002 A) − 2 Ω", "(V₊ − V₋)/(0,004 A) + 4 Ω", "Frádráttur spennumælinganna eyðir sameiginlegu hliðruninni E. Straummunurinn er 4 mA og viðnámið sem fæst nær yfir báða leiðara."],
    ["Mælt er V₊ = 241 mV og V₋ = −239 mV. Hver er hitinn eftir báðar leiðréttingar?", "40 °C", "50 °C", "39 °C", "41,25 °C", "Spennumunurinn er 480 mV eða 0,480 V. Heildarviðnámið er 120 Ω, Rₙ = 116 Ω og T = (116 − 100)/0,40 = 40 °C."],
    ["Mælt er V₊ = 241 mV og V₋ = −239 mV. Hvaða spenna er í líkaninu óháð straumstefnunni?", "+1 mV", "−1 mV", "+2 mV", "+240 mV", "Við að leggja saman aflestrana fellur viðnámshlutinn út. E = (241 − 239)/2 = +1 mV."],
    ["Viðnámið er reiknað með straumviðsnúningi og 4 Ω dregin frá. Nú hækka raunveruleg leiðaraviðnám um 0,3 Ω hvort. Hver verður hitaskekkjan?", "+1,5 °C", "+0,75 °C", "−1,5 °C", "0 °C", "Viðsnúningur eyðir E en viðnámsaukningin kemur fram í báðum straumstefnum. Umframviðnámið 0,6 Ω jafngildir +0,6/0,40 = +1,5 °C."],
    ["Notuð er kjörin fjögurra víra tenging þar sem spennumælir með óendanlegu inngangsviðnámi tengist beint yfir nemann. E er enn til staðar. Hvaða aðferð leiðréttir hvort tveggja?", "Nota fjögurra víra tenginguna og reikna (V₊ − V₋)/(0,004 A) án frádráttar leiðaraviðnáms.", "Nota aðeins V₊ og draga 4 Ω frá niðurstöðunni án hliðrunarleiðréttingar.", "Leggja V₊ og V₋ saman til að finna Rₙ.", "Snúa straumnum án þess að tengja spennuleiðarana við nemann.", "Fjórir vírar fjarlægja spennufall í straumleiðurum úr spennuaflestrinum. Mismunur aflestra við gagnstæðan straum eyðir síðan E."]
  ]);

  set(5, "tregd", "Hreyfilhönnun með tregðu og álagi", "Vél fylgir U = 2I + 0,20ω og M = 0,20I. Hreyfijafnan er 0,040·dω/dt = M − 0,020ω − Málag í SI-einingum. Span vafnings er hverfandi og spennumörk eru ±24 V.", [
    ["Hvert er yfirfærslufallið frá spennubreytingu til hraðabreytingar við fast Málag?", "2,5/(s + 1)", "5/(s + 0,5)", "2,5/s", "0,20/(s + 1)", "Úr rafjöfnunni fæst M = 0,10U − 0,020ω. Með núningi fæst 0,040·dω/dt + 0,040ω = 0,10U − Málag og því G = 2,5/(s + 1)."],
    ["Spennan er 12 V og fast álagsvægi 0,20 N·m. Frá kyrrstöðu, hvenær nær vélin 20 rad/s?", "Eftir um 1,61 s", "Eftir um 0,80 s", "Eftir um 0,22 s", "Eftir um 4,00 s", "Lokahraðinn er (0,10 · 12 − 0,20)/0,040 = 25 rad/s. Tímastuðullinn er 1 s og 20 = 25(1 − exp(−t)) gefur t = ln 5 ≈ 1,61 s."],
    ["Um vinnupunkt er notuð P-hraðastýring ΔU = K(Δr − Δω). Hvaða K gefur lokaðan tímastuðul 0,20 s fyrir litlar breytingar?", "1,6 V/(rad/s)", "0,4 V/(rad/s)", "2,0 V/(rad/s)", "4,0 V/(rad/s)", "G = 2,5/(s + 1). Lokaði póllinn er −(1 + 2,5K). Setjum 1/(1 + 2,5K) = 0,20 og fáum K = 1,6."],
    ["P-stýringin hefur K = 1,6 V/(rad/s). Álagsvægi hækkar um 0,40 N·m við fast óskgildi og nægt spennusvigrúm. Hvernig breytist lokahraðinn?", "−2 rad/s", "−10 rad/s", "−0,4 rad/s", "+2 rad/s", "Í jafnvægi er (0,040 + 0,10K)Δω = −ΔMálag. Nefnarinn er 0,20 og Δω = −0,40/0,20 = −2 rad/s."],
    ["Fyrir þrep er U = 18 V í jafnvægi. K = 1,6 V/(rad/s) og óskhraði hækkar um 5 rad/s. Hver verður spennubreytingin strax í byrjun þegar mörkin eru tekin með?", "+6 V", "+8 V", "+5 V", "+24 V", "Vegna tregðunnar breytist hraðinn ekki samstundis. Stýringin kallar á +8 V ofan á 18 V, en takmarkast við 24 V. Raunbreyting er 24 − 18 = 6 V."]
  ]);

  set(5, "aflgjafi", "Innra viðnám og val vinnupunkts", "Rafhlaða hefur 24 V spennu í opnum hring og innra viðnám 0,50 Ω. Hreyfill tengist beint við hana með vafningsviðnám 0,50 Ω og Kτ = Kf = 0,40 í SI-einingum. Viðnámstap í rafhlöðu og vafningi er eina orkutapið. Skoðaðir eru stöðugir vinnupunktar í hreyfilham.", [
    ["Hver er hraðinn þegar álagsvægi er 4 N·m?", "35 rad/s", "47,5 rad/s", "60 rad/s", "25 rad/s", "Vægið krefst 10 A. Spennufall yfir samanlagt 1 Ω er 10 V, mótspennan er 14 V og hraðinn er 14/0,40 = 35 rad/s."],
    ["Við I = 10 A, hver er orkunýtnin frá kjörspennulind rafhlöðulíkansins til öxuls?", "Um 58,3%", "Um 73,7%", "Um 79,2%", "Um 41,7%", "Afl frá kjörspennulindinni er 24 · 10 = 240 W. Tvö 0,50 Ω viðnám tapa samtals 100 W. Eftir eru 140 W á öxli, eða 140/240 ≈ 58,3%."],
    ["Hvert er hæsta mögulega vélræna aflið á öxli miðað við bæði viðnám?", "144 W", "288 W", "576 W", "72 W", "Mótspennan er 24 − I og vélræna aflið er P = (24 − I)I. Hámarki er náð við I = 12 A og P = 12 · 12 = 144 W."],
    ["Krafist er 128 W á öxul en álag getur aðlagast tveimur mismunandi hraðapunktum. Hvaða punktur lágmarkar tap?", "8 A og 40 rad/s", "16 A og 20 rad/s", "12 A og 30 rad/s", "4 A og 50 rad/s", "Jafnan (24 − I)I = 128 gefur 8 og 16 A. Minni straumurinn gefur minna I²R-tap. Þá er mótspenna 16 V og hraðinn 40 rad/s."],
    ["Rafhlaðan má tapa mest 18 W í innra viðnámi. Hvert er hæsta vélræna aflið innan þeirra marka?", "108 W", "144 W", "126 W", "72 W", "Skilyrðið 0,50I² ≤ 18 gefur I ≤ 6 A. Aflfallið (24 − I)I er vaxandi upp að 12 A, svo hámarkið innan marka er 18 · 6 = 108 W."]
  ]);

  set(5, "framvirkni", "Mæld truflun og framvirk stýring", "Í frávikslíkani er Y = P·U + D·V þar sem P(s) = 2/(1 + 4s) og D(s) = −1/(1 + 2s). Truflunin v er mæld. Boðið er U = 3(R − Y) + F·V. Allar stærðir eru línulegar, án mettunar.", [
    ["Hvaða F eyðir áhrifum v á y á öllum tíðnum í gefnu líkani?", "(1 + 4s)/[2(1 + 2s)]", "−(1 + 4s)/[2(1 + 2s)]", "2(1 + 2s)/(1 + 4s)", "3/(1 + 4s)", "Truflunarleiðin er (PF + D)/(1 + 3P). Til að núlla teljarann þarf F = −D/P, sem gefur svarið."],
    ["Aðeins má nota fastan stuðul F. Hvaða F eyðir lokabreytingu úttaks eftir þrep í v?", "0,5", "−0,5", "2", "−2", "Við núlltíðni eru P(0) = 2 og D(0) = −1. Þá þarf 2F − 1 = 0, svo F = 0,5."],
    ["Með föstu F = 0,5, hvert verður Y/V þegar R = 0?", "−2s/[(1 + 2s)(7 + 4s)]", "0 á öllum tíðnum", "−1/(7 + 4s)", "2s/[(1 + 2s)(7 + 4s)]", "Teljarinn PF + D er 1/(1 + 4s) − 1/(1 + 2s). Þegar deilt er með 1 + 3P og einfaldað fæst −2s/[(1 + 2s)(7 + 4s)]."],
    ["Truflunin stekkur úr 0 í +2. Með F = 0,5 og fyrirfram kyrru kerfi, hver er upphafshalli y?", "−0,5 einingar/s", "0 einingar/s", "+0,5 einingar/s", "−2 einingar/s", "Strax eftir þrepið er y enn núll og framvirkt boð stekkur í +1. Fyrsti ferill gefur halla 2 · 1/4 = 0,5 en truflunarleiðin gefur −2/2 = −1. Saman fæst −0,5."],
    ["Raunveruleg stöðumögnun D reynist −1,2 en P(0) = 2 er rétt. F(0) er áfram 0,5. Hvaða lokabreyting fæst þegar v hækkar um 7 og r helst fast?", "−0,2 einingar", "−1,4 einingar", "+0,2 einingar", "0 einingar", "Stöðumögnun frá v er (2 · 0,5 − 1,2)/(1 + 3 · 2) = −0,2/7. Fyrir þrep af stærð 7 fæst −0,2."]
  ]);

  set(5, "osksia", "Sía á óskgildi PI-lykkju", "Ferli G(s) = 1/(1 + 2s) er í neikvæðri einingafturvirkni með PI-stýri C(s) = 3 + 2/s. Fyrir samanburðarhnút er óskgildið síað með F(s) = 1/(1 + s), þannig að e = Fr − y. Kerfið er í hvíld fyrir inntaksbreytingu.", [
    ["Hvert er Y/R með síunni fyrir samanburðarhnút?", "(3s + 2)/[2(s + 1)³]", "(3s + 2)/[2(s + 1)²]", "(3s + 2)/(2s² + 4s + 3)", "1/[2(s + 1)³]", "Án síu er CG/(1 + CG) = (3s + 2)/(2s² + 4s + 2). F margfaldar rakningarleiðina og bætir þáttinum (s + 1) við nefnarann."],
    ["Einingarþrep er sett á r. Hver verður tafarlausa breytingin á stýriboðinu u með síu og án síu, í þeirri röð?", "0 og +3", "+3 og 0", "+1 og +3", "0 og 0", "Sían gefur samfellt úttak og y breytist heldur ekki samstundis. Með síu verður ekkert stökk í P-lið. Án síu stekkur e um 1 og P-liðurinn um 3."],
    ["Truflun leggst við u á inntaki G. Hvernig breytist Y/V við fast r ef óskgildissían er fjarlægð?", "Það helst G/(1 + CG).", "Það tvöfaldast á öllum tíðnum.", "Það verður F·G/(1 + CG).", "Það verður G án afturvirkni.", "Sían liggur aðeins á óskgildisleiðinni. Truflunin fer inn innan lykkjunnar og nefnarinn 1 + CG breytist ekki."],
    ["Óskgildi hækkar um eina einingu á sekúndu. Eftir að upphafssvörun deyr út, hve mikið er Fr á eftir r?", "1 einingu", "0,5 einingar", "2 einingar", "0 einingar", "F hefur tímastuðul 1 s og einingarmögnun. Við ramp með halla 1 gildir d(Fr)/dt + Fr = r og afleiðan stefnir á 1, svo r − Fr stefnir á 1."],
    ["Við ramp í óskgildi með halla 1 eining/s, hver verður endanleg rakningarskekkja r − y, þar með talin áhrif síunnar?", "1,5 einingar", "0,5 einingar", "1 eining", "0 einingar", "Sían veldur r − Fr = 1 í lokin. Innri lykkjan fær líka ramp með halla 1 og gefur Fr − y → 1/lim(sCG) = 1/2. Saman gefa frávikin 1,5."]
  ]);

  return bank;
})();
