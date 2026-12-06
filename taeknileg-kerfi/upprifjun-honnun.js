// Hver lýsing fylgir öllum fimm spurningunum um sama kerfi.
// Í höfundargögnunum er rétta svarið fyrst. Sæti þess dreifist í fullbúna bankanum.
const upprifjunHonnun = (() => {
  const questions = [];

  function addSet(level, key, topic, context, rows) {
    for (const [index, row] of rows.entries()) {
      const [question, answer, wrongA, wrongB, wrongC, explanation] = row;
      const correct = questions.length % 4;
      const options = [wrongA, wrongB, wrongC];
      options.splice(correct, 0, answer);
      questions.push({
        id: `honnun-${key}-${index + 1}`,
        level, topic, prompt: `${context} ${question}`, options, correct, explanation
      });
    }
  }

  addSet(1, "nemi-grunnur", "Eiginleikar nema",
    "Línulegur hitanemi skilar 0 V við 0 °C og 5 V við 50 °C.", [
    ["Hver er hitaspönn nemans?", "50 °C", "5 °C", "10 °C", "55 °C", "Spönnin er efri mörk mínus neðri mörk, 50 − 0 = 50 °C."],
    ["Hvaða spenna fæst við 25 °C?", "2,5 V", "0,5 V", "5 V", "25 V", "25 °C er miðja mælisviðsins og gefur því miðgildi útspennunnar, 2,5 V."],
    ["Hver er næmnin í voltum á gráðu?", "0,10 V/°C", "10 V/°C", "0,20 V/°C", "5 V/°C", "Næmni er breyting úttaks deilt með breytingu inntaks, 5/50 = 0,10 V/°C."],
    ["Hvaða hugtak lýsir því hve hratt fyrsta stigs nemi eltir hitabreytingu?", "Tímastuðull", "Spönn", "Núllpunktur", "Næmni í V/°C", "Tímastuðull mælir viðbragðstíma. Eftir einn tímastuðul hefur neminn náð um 63% af lokabreytingunni."],
    ["Við 20 °C mælist 2,3 V en beina kvörðunarlínan gefur 2,0 V. Hvert er frávikið frá línunni á þessum punkti, mælt gildi mínus línugildi?", "+0,3 V", "−0,3 V", "+2,3 V", "+4,3 V", "Dragðu gildi kvörðunarlínunnar frá mælingunni. 2,3 − 2,0 = +0,3 V."]
  ]);

  addSet(1, "hreyfill-grunnur", "Jafnstraumshreyflar",
    "Einfaldað líkan jafnstraumshreyfils er U = RI + Kf·ω og M = Kτ·I.", [
    ["Hvaða stærð táknar Kf·ω?", "Mótspennu hreyfilsins", "Vélrænt útgangsafl", "Vægi á öxli", "Viðnám vafnings", "Snúningurinn spanar spennu í vafningnum. Liðurinn Kf·ω er sú mótspenna."],
    ["Hver er mótspennan þegar öxlinum er haldið kyrrum?", "0 V", "U/2", "U", "2U", "Við kyrrstöðu er ω = 0 og þar með Kf·ω = 0."],
    ["Vægisstuðullinn er 0,25 N·m/A. Hvert er vægið við 4 A?", "1 N·m", "0,0625 N·m", "4,25 N·m", "16 N·m", "M = Kτ·I = 0,25 · 4 = 1 N·m."],
    ["Ef straumurinn tvöfaldast og Kτ er fast, hvað gerist við vægið?", "Það tvöfaldast.", "Það helst óbreytt.", "Það helmingast.", "Það fjórfaldast.", "Vægið er í réttu hlutfalli við strauminn samkvæmt M = Kτ·I."],
    ["Hvað táknar liðurinn RI?", "Spennufall í vafningnum", "Orku sem geymist í snúðnum", "Vélrænt vægi", "Snúningshraða í lausagangi", "Samkvæmt lögmáli Ohms er spennufallið yfir viðnám vafningsins straumur sinnum viðnám."]
  ]);

  addSet(1, "lykkja-grunnur", "Afturvirkni og truflanir",
    "Herbergishitari notar neikvæða afturvirkni. Stýririnn ber mældan hita saman við óskhita.", [
    ["Óskhitinn er 22 °C og mældur hiti 19 °C. Hver er skekkjan e = r − yₘ?", "+3 °C", "−3 °C", "41 °C", "0 °C", "Skekkjan er óskhiti mínus mældur hiti, 22 − 19 = +3 °C."],
    ["Gluggi er opnaður og kalt loft berst inn. Hvaða hlutverki gegnir loftstreymið í líkaninu?", "Truflun á ferlinu", "Nýtt óskgildi", "Mæligildi frá hitanema", "Styrkur stýrisins", "Loftstreymið breytir hitanum án þess að vera boð frá stýrinum eða nýtt óskgildi."],
    ["Hvað gerir P-stýrir með jákvæðum styrk þegar mældur hiti lækkar og óskhiti helst fastur?", "Eykur hitaboðið", "Minnkar hitaboðið", "Breytir óskhitanum í mældan hita", "Heldur hitaboðinu föstu", "Lægra mæligildi stækkar e = r − yₘ og því eykst stýriboðið K·e."],
    ["Hvaða breyting opnar afturvirknilykkjuna?", "Hitari fær fast afl óháð hitamælingunni.", "Óskhitinn hækkar um eina gráðu.", "Nemanum er skipt út fyrir hraðari nema.", "Styrkur P-stýris er tvöfaldaður.", "Þegar mælingin hefur engin áhrif á boð til hitarans er leiðin frá úttaki aftur að stýringu rofin."],
    ["Hvað samsvarar úttaki ferlisins ef markmiðið er að stýra herbergishitanum?", "Raunhiti herbergisins", "Óskhiti notandans", "Aflið sem hitari fær", "Mismunur óskhita og mælingar", "Úttak ferlisins er stærðin sem á að stýra. Neminn mælir þessa stærð."]
  ]);

  addSet(1, "styrir-grunnur", "P- og PI-stýringar",
    "Hraðastillir notar skekkjuna e = óskhraði − mældur hraði.", [
    ["Hvaða boð gefur hreinn P-stýrir með K = 3 þegar e = 2, í samræmdum einingum?", "6", "1,5", "5", "0,67", "P-liður gefur u = K·e = 3 · 2 = 6."],
    ["Hvaða lið bætir PI-stýrir við P-stýringuna?", "Heildi skekkjunnar yfir tíma", "Afleiðu skekkjunnar", "Fasta tímatöf á skekkju", "Kvaðratrót skekkjunnar", "I stendur fyrir heildun. Heildisliðurinn safnar skekkju yfir tíma."],
    ["Stöðug jákvæð skekkja helst í nokkrar sekúndur. Hvað gerir heildisliður með jákvæðum styrk, án mettunar?", "Hann vex með tímanum.", "Hann helst alltaf núll.", "Hann verður neikvæður.", "Hann hverfur eftir einn tímastuðul.", "Heildi jákvæðs fastagildis vex línulega með tímanum."],
    ["Hvor stýringin getur gefið stýriboð sem er frábrugðið núlli eftir að skekkjan er orðin núll, ef hvorug hefur fast grunnboð?", "Aðeins PI-stýring", "Aðeins hrein P-stýring", "Hvorug stýringin", "Báðar stýringarnar", "Heildisliður PI-stýris getur geymt uppsafnaða skekkju og þannig haldið uppi boði við e = 0."],
    ["Hvað merkir stöðuskekkja eftir þrep í óskhraða?", "Munur óskhraða og mælds hraða eftir að sveiflur hafa dáið út", "Mesta hraðabreyting fyrstu sekúnduna", "Tími fram að fyrsta hámarki", "Hæsti hraði sem hreyfill þolir", "Stöðuskekkja er lokagildi e(t) þegar svörunin nær jafnvægi."]
  ]);

  addSet(1, "afl-grunnur", "Afl og nýtni",
    "Við prófun á drifi eru rafspenna U, straumur I, vægi M og hornhraði ω mæld.", [
    ["Hvaða margfeldi gefur rafafl inn á jafnstraumshreyfil?", "U·I", "U/I", "I·ω", "M/ω", "Rafafl jafnstraumsgjafa er spenna sinnum straumur."],
    ["Hvaða stærðir gefa vélrænt afl á öxli?", "Vægi í N·m og hornhraði í rad/s", "Vægi í N·m og viðnám í Ω", "Spenna í V og hraði í sn./mín.", "Straumur í A og tími í s", "Vélrænt afl fæst með P = M·ω þegar ω er í rad/s."],
    ["Hreyfill tekur inn 100 W og skilar 80 W á öxul. Hver er nýtnin?", "80%", "20%", "125%", "180%", "Nýtni er Pút/Pinn = 80/100 = 0,80."],
    ["Hvaða eining á við orkutap á hverri sekúndu?", "W", "J", "N·m/A", "rad/s", "Orka á tíma er afl. Eitt watt samsvarar einu jouli á sekúndu."],
    ["Öxli er haldið kyrrum þótt hreyfillinn beiti vægi. Hvert er vélræna aflið á öxlinum?", "0 W", "Jafnt rafaflinu inn", "Hámarksafl hreyfilsins", "Helmingur rafaflsins inn", "Pút = M·ω. Við kyrrstöðu er ω = 0 og því verður aflið núll."]
  ]);

  addSet(2, "nemi-kvordun", "Kvörðun og tímastuðull",
    "Hitamælir er línulegur frá −20 °C við 1 V upp í 60 °C við 5 V.", [
    ["Hver er næmnin?", "0,05 V/°C", "0,0625 V/°C", "0,20 V/°C", "20 V/°C", "Spennubilið er 4 V og hitabilið er 80 °C. Deilingin 4/80 gefur 0,05 V/°C."],
    ["Hvaða spennu gefur hann við 0 °C?", "2 V", "0 V", "1 V", "2,5 V", "Farið er 20 °C upp frá neðri mörkum. Spennan er því 1 + 20 · 0,05 = 2 V."],
    ["Hvað þýðir mælingin 4 V í gráðum?", "40 °C", "60 °C", "80 °C", "20 °C", "Frá 1 V hefur spennan hækkað um 3 V eða 3/0,05 = 60 °C. Hitinn er −20 + 60 = 40 °C."],
    ["Línuleikafrávik er mest 1,5% af hitaspönn. Hvert er samsvarandi hámarksfrávik í °C?", "1,2 °C", "0,9 °C", "0,06 °C", "1,5 °C", "Margfaldaðu 80 °C spönnina með 0,015. Niðurstaðan er 1,2 °C."],
    ["Fyrsta stigs neminn hefur tímastuðul 3 s. Um hve langan tíma þarf hann til að ná 95% af þrepbreytingu?", "9 s", "3 s", "6 s", "15 s", "Fyrsta stigs svar nær um 95% eftir þrjá tímastuðla, eða 3 · 3 = 9 s."]
  ]);

  addSet(2, "hreyfill-reikningur", "Straumur, hraði og vægi",
    "Jafnstraumshreyfill hefur U = 24 V, R = 2 Ω og Kf = Kτ = 0,4 í SI-einingum. Viðnámstap er eina tapið.", [
    ["Hver er kyrrstöðustraumurinn við fulla spennu?", "12 A", "6 A", "24 A", "48 A", "Í kyrrstöðu er mótspenna núll. I = U/R = 24/2 = 12 A."],
    ["Hver er lausagangshraðinn í þessu líkani?", "60 rad/s", "30 rad/s", "9,6 rad/s", "120 rad/s", "Í núningslausu lausagangi er straumur núll og U = Kf·ω. Hraðinn verður 24/0,4 = 60 rad/s."],
    ["Hver er mótspennan við 40 rad/s?", "16 V", "8 V", "24 V", "100 V", "E = Kf·ω = 0,4 · 40 = 16 V."],
    ["Hvert er vægið þegar mældur straumur er 5 A?", "2 N·m", "12,5 N·m", "0,08 N·m", "5,4 N·m", "Vægisstuðullinn gefur 0,4 N·m fyrir hvert amper. M = 0,4 · 5 = 2 N·m."],
    ["Hver er straumurinn þegar mótspennan mælist 18 V?", "3 A", "9 A", "12 A", "21 A", "Viðnámið fær 24 − 18 = 6 V. Samkvæmt lögmáli Ohms er I = 6/2 = 3 A."]
  ]);

  addSet(2, "afturvirkni-einfold", "Stöðumögnun lokaðrar lykkju",
    "Stöðugt kerfi hefur neikvæða einingafturvirkni, P-stýri K = 3 og stöðumögnun ferlis G(0) = 2.", [
    ["Hver er stöðumögnun opnu lykkjunnar L(0)?", "6", "7", "1,5", "5", "Lykkjumögnunin er margfeldi stýris, ferlis og eininganema, 3 · 2 · 1 = 6."],
    ["Hver er stöðumögnunin frá óskgildi að úttaki?", "6/7", "1/7", "2/7", "7/6", "Fyrir neikvæða einingafturvirkni fæst Y/R = L/(1 + L) við s = 0, hér 6/7."],
    ["Óskgildið hækkar um 7 einingar. Hversu stór verður varanleg hækkun úttaksins?", "6 einingar", "1 eining", "7 einingar", "42 einingar", "Mögnunin 6/7 sinnum þrepið 7 gefur úttaksbreytingu 6."],
    ["Óskgildið hækkar um 14 einingar. Hver verður skekkjan eftir að jafnvægi næst?", "2 einingar", "12 einingar", "7 einingar", "14 einingar", "Skekkjan er þrepstærð deilt með 1 + L(0), eða 14/(1 + 6) = 2."],
    ["Í stað K = 3 er sett K = 4. Hver verður ný stöðumögnun frá óskgildi að úttaki ef kerfið helst stöðugt?", "8/9", "6/7", "1/9", "4/5", "Ný lykkjumögnun er 4 · 2 = 8. Lokuð stöðumögnun verður 8/(1 + 8)."]
  ]);

  addSet(2, "styrir-tidni", "Skurðtíðni og fasaöryggi",
    "Stöðug hraðalykkja hefur eina mögnunarskurðtíðni. Magn opna lykkjufallsins þar er 1 og fasinn er −130°.", [
    ["Hvert er fasaöryggið?", "50°", "130°", "−50°", "230°", "Við einingarmögnun er fasaöryggið 180° + fasinn, hér 180° − 130° = 50°."],
    ["Hvað jafngildir magninu 1 á dB-kvarða?", "0 dB", "1 dB", "10 dB", "20 dB", "20 log₁₀(1) = 0 dB. Þess vegna má lesa mögnunarskurðtíðni af 0 dB skurði."],
    ["Hrein töf bætir við 15° fasaseinkun við sömu skurðtíðni. Hvert verður fasaöryggið?", "35°", "65°", "15°", "145°", "Hrein töf breytir ekki magni. Fasaöryggið minnkar úr 50° um 15° og verður 35°."],
    ["Hvaða fasagildi við skurðtíðni gæfi nákvæmlega 30° fasaöryggi?", "−150°", "−30°", "−120°", "+150°", "Setjum 30° = 180° + φ. Þá þarf φ = −150°."],
    ["Stilling B hefur 70° fasaöryggi. Hvor stillingin þolir fleiri gráður af viðbótarfasaseinkun við sína skurðtíðni?", "Stilling B", "Upphaflega stillingin", "Þær þola jafnmargar gráður.", "Hvorug þolir neina viðbótarfasaseinkun.", "Fasaöryggin eru 70° og 50°. Stilling B þolir 20° meiri fasaseinkun við skurðtíðni sína."]
  ]);

  addSet(2, "drif-orka", "Afl og einingar",
    "Prófunarbúnaður mælir 20 V og 5 A inn á hreyfil. Út af öxlinum fást 2 N·m við 40 rad/s.", [
    ["Hvert er rafaflið inn?", "100 W", "4 W", "25 W", "80 W", "Pinn = UI = 20 · 5 = 100 W."],
    ["Hvert er vélræna aflið út?", "80 W", "20 W", "40 W", "100 W", "Pút = Mω = 2 · 40 = 80 W."],
    ["Hvert er samanlagt tapafl í þessu vinnuástandi?", "20 W", "80 W", "100 W", "180 W", "Orkujafnvægi gefur Ptap = Pinn − Pút = 100 − 80 = 20 W."],
    ["Hve mikilli vélrænni orku skilar öxullinn á 10 s við óbreytt ástand?", "800 J", "80 J", "1000 J", "200 J", "Þegar aflið er fast er orka afl sinnum tími. Út fara 2 · 40 · 10 = 800 J."],
    ["Hver er hraðinn, umreiknaður í snúninga á mínútu?", "Um 382 sn./mín.", "Um 40 sn./mín.", "Um 2400 sn./mín.", "Um 251 sn./mín.", "Hver snúningur er 2π rad. Hraðinn er 40 · 60/(2π) ≈ 382 sn./mín."]
  ]);

  addSet(3, "nemaval", "Val á nema og kvik svörun",
    "Fyrsta stigs nemi A spannar −10 til 40 °C, hefur τ = 2 s og línuleikafrávik allt að 1% af spönn. Nemi B spannar −40 til 60 °C, með τ = 1 s og frávik allt að 0,8% af spönn.", [
    ["Hvor hefur minna leyft línuleikafrávik í °C?", "A, 0,5 °C á móti 0,8 °C", "B, 0,4 °C á móti 1,0 °C", "B, því 0,8% er minna en 1%", "Frávikið er 0,5 °C hjá báðum.", "Spannirnar eru 50 og 100 °C. Mörkin verða 0,01 · 50 = 0,5 °C hjá A og 0,008 · 100 = 0,8 °C hjá B."],
    ["Geymsla getur kólnað niður í −25 °C. Hver nær yfir allan hitann frá −25 til 20 °C?", "Aðeins B", "Aðeins A", "Báðir nemarnir", "Hvorugur", "Neðri mörk A eru −10 °C. Vinnusviðið liggur hins vegar innan marka B, −40 til 60 °C."],
    ["Krafa fyrir 0–30 °C er línuleikafrávik ≤ 0,6 °C og 95% svörun innan 7 s. Hvor stenst hvort tveggja?", "Aðeins A", "Aðeins B", "Báðir", "Hvorugur", "A nær 95% á um 3τ = 6 s og leyft frávik er 0,5 °C. B er hraðari en 0,8 °C frávik stenst ekki mörkin."],
    ["B er í jafnvægi við 10 °C. Hitinn stekkur í 20 °C. Hvað sýnir hugsjónarlíkan B eftir 1 s?", "Um 16,3 °C", "Um 6,3 °C", "Um 13,7 °C", "Um 19,5 °C", "Eftir einn tímastuðul er komin 1 − e⁻¹ ≈ 0,632 af 10 °C breytingunni. Sýndur hiti er 10 + 0,632 · 10 ≈ 16,3 °C."],
    ["A mælir 20 °C þegar fast viðmið er 20,8 °C. Getur línuleikafrávik eitt skýrt allan 0,8 °C muninn í jafnvægi?", "Nei, hámarksframlag línuleikafráviks A er 0,5 °C.", "Já, 1% merkir alltaf 1 °C.", "Já, því A hefur τ = 2 s.", "Já, því 20,8 °C er á mælisviðinu.", "Línuleikafrávik A er takmarkað við 0,01 · 50 = 0,5 °C. Við stöðugt jafnvægi þarf að kanna aðra skekkjuþætti, svo sem núllpunktskekkju."]
  ]);

  addSet(3, "vinnutaktur", "Vinnupunktur jafnstraumshreyfils",
    "Drif hefur U = 30 V, R = 1,5 Ω og Kτ = Kf = 0,5 í SI-einingum. Viðnámstap er eina tapið.", [
    ["Hvaða hraði fæst í jafnvægi þegar álagsvægið er 3 N·m?", "42 rad/s", "60 rad/s", "18 rad/s", "54 rad/s", "Til að gefa 3 N·m þarf I = 3/0,5 = 6 A. Mótspennan er 30 − 1,5 · 6 = 21 V og ω = 21/0,5 = 42 rad/s."],
    ["Hvert er vélræna aflið við 24 rad/s?", "144 W", "288 W", "96 W", "360 W", "Mótspennan er 12 V og straumurinn (30 − 12)/1,5 = 12 A. Þá eru M = 6 N·m og Pút = 6 · 24 = 144 W."],
    ["Hvert er mesta vélræna afl sem líkanið gefur við þessa spennu?", "150 W", "300 W", "600 W", "75 W", "Við hámarksafl er hraðinn helmingur lausagangshraðans, 30 rad/s. Þá er I = 10 A, M = 5 N·m og Pút = 150 W."],
    ["Við hvaða hornhraða er nýtnin 80%?", "48 rad/s", "24 rad/s", "12 rad/s", "60 rad/s", "Þar sem aðeins viðnámstap er til staðar er η = EI/(UI) = Kf·ω/U. Setjum ω = 0,8 · 30/0,5 = 48 rad/s."],
    ["Álagsvægið eykst úr 2 í 4 N·m við óbreytta spennu. Um hve mikið lækkar jafnvægishraðinn?", "12 rad/s", "6 rad/s", "4 rad/s", "24 rad/s", "Straumaukningin er ΔI = 2/0,5 = 4 A. Spennufallið hækkar um 6 V og mótspennan lækkar jafnmikið. Hraðalækkunin er 6/0,5 = 12 rad/s."]
  ]);

  addSet(3, "truflunarleid", "Óskgildi og truflanir",
    "Ferlisfall er G(s) = 2/(1 + 4s), stýririnn er K = 5 og afturvirkni er neikvæð og einingargild. Truflunin v bætist við stýriboðið á inntaki ferlisins.", [
    ["Hvaða yfirfærslufall tengir óskgildi r við úttak y?", "10/(4s + 11)", "2/(4s + 11)", "10/(4s + 1)", "5/(4s + 6)", "Frá r fer merkið bæði um stýri og ferli. Y/R = KG/(1 + KG) = 10/(4s + 11)."],
    ["Hvaða yfirfærslufall tengir truflunina v við úttakið?", "2/(4s + 11)", "10/(4s + 11)", "1/(4s + 11)", "2/(4s + 1)", "Leið truflunarinnar fer um G. Með lokaðri lykkju verður Y/V = G/(1 + KG) = 2/(4s + 11)."],
    ["Truflunin fær varanlegt þrep +5,5. Hve mikið hækkar y að lokum við óbreytt óskgildi?", "1 einingu", "5 einingar", "5,5 einingar", "11 einingar", "Stöðumögnun truflunarleiðarinnar er 2/11. Hún margfaldast með 5,5 og gefur Δy = 1."],
    ["Um hvaða stuðul eru langtímaáhrif sömu inntakstruflunar minni með afturvirkni en án hennar?", "11", "10", "5", "2", "Í opinni lykkju er mögnun truflunar 2 en í lokaðri 2/11. Hlutfallið er 2/(2/11) = 11."],
    ["Hver er tímastuðull lokaða kerfisins?", "4/11 s", "4 s", "11/4 s", "1/11 s", "Bæði lokuðu föllin hafa nefnarann 4s + 11. Í staðalformi verður hann (4/11)s + 1."]
  ]);

  addSet(3, "p-pi-samanburdur", "Samanburður P og PI",
    "Hraðaferli er G(s) = 1/(1 + 4s) með neikvæðri einingafturvirkni. Prófa má P-stýri C = 3 eða PI-stýri C = 3(1 + 1/(2s)).", [
    ["Hver er lokaskekkjan með P eftir 12 eininga þrep í óskhraða?", "3 einingar", "0 einingar", "4 einingar", "9 einingar", "P gefur L(0) = 3 og lokaskekkju 12/(1 + 3) = 3."],
    ["Hve langur er tímastuðull kerfisins með P?", "1 s", "4 s", "3 s", "0,25 s", "Y/R = 3/(4s + 4) = 0,75/(s + 1). Lokaði tímastuðullinn er því 1 s."],
    ["Hver er heildisstuðullinn Ki þegar PI-stýririnn er skrifaður Kp + Ki/s?", "1,5", "2", "3", "6", "Þegar sviginn er margfaldaður upp fæst C = 3 + 3/(2s). Því er Ki = 3/2."],
    ["Hvaða nefnari fæst í lokaða yfirfærslufallinu með PI áður en stytt er með fasta?", "8s² + 8s + 3", "8s² + 2s + 3", "4s² + 4s + 1", "8s² + 6s + 1", "Opna lykkjan er (6s + 3)/[2s(1 + 4s)]. Nefnari lokaðrar lykkju er 2s(1 + 4s) + 6s + 3 = 8s² + 8s + 3."],
    ["Hver er lokaskekkjan með PI eftir 12 eininga þrep, ef ekkert mettast?", "0 einingar", "1,5 einingar", "3 einingar", "12 einingar", "Nefnarinn 8s² + 8s + 3 hefur báða póla vinstra megin. Heildisliðurinn gefur svo óendanlega lykkjumögnun við núlltíðni og skekkju sem stefnir á núll."]
  ]);

  addSet(3, "honnunartulk", "Túlkun mælinga og krafna",
    "Í tveimur stöðugum stillingum sama hraðakerfis er skurðtíðni P-stillingar 1,2 rad/s og fasaöryggið 65°. Hjá PI-stillingu eru gildin 0,6 rad/s og 45°. Báðar hafa einn mögnunarskurð.", [
    ["Hvor stillingin er líklegri til að bregðast fyrr við óskgildisbreytingu út frá skurðtíðninni einni?", "P-stillingin", "PI-stillingin", "Þær hljóta að hafa sama ristíma.", "Sú sem hefur minni skurðtíðni er alltaf hraðari.", "Hærri skurðtíðni bendir að öðru jöfnu til meiri bandbreiddar og hraðari svörunar. Nákvæman ristíma má fá úr þrepsvörun."],
    ["Hrein töf veldur 20° viðbótarfasaseinkun við skurðtíðni PI-stillingar. Hvað er eftir af fasaöryggi hennar?", "25°", "45°", "65°", "20°", "Fasaöryggið var 45°. Seinkunin notar 20° og eftir eru 25°."],
    ["Hver er fasinn hjá P-stillingunni við skurðtíðni?", "−115°", "−65°", "+65°", "−245°", "φ = fasaöryggi − 180° = 65° − 180° = −115°."],
    ["Krafan er skurðtíðni að minnsta kosti 0,5 rad/s og fasaöryggi að minnsta kosti 50°. Hvor stenst hvort tveggja?", "Aðeins P", "Aðeins PI", "Báðar", "Hvorug", "Báðar standast 0,5 rad/s, en P hefur 65° á móti kröfunni 50°. PI hefur aðeins 45°."],
    ["Hvaða viðbótargagn þarf til að reikna nákvæma stöðuskekkju P-stillingar við einingarþrep og einingafturvirkni?", "Stöðumögnun opnu lykkjunnar L(0)", "Hraða skráningarvélbúnaðar í bæti/s", "Fasaöryggi mælt í radíönum eingöngu", "Tíma þar til fasinn nær −90°", "Stöðuskekkja við einingarþrep er 1/[1 + L(0)]. Gildin við skurðtíðnina lýsa öðrum hluta tíðnisvörunarinnar."]
  ]);

  addSet(4, "kvordunarvilla", "Kvörðunarvilla og óvissa",
    "Við kvörðun línulegs nema mælist 0,80 V við −10 °C og 3,80 V við 50 °C. Stýritölvan hefur hins vegar verið stillt á V = 1,00 + 0,050·T með T í °C.", [
    ["Hvað lýsir muninum á raunverulegri kvörðun og kvörðun tölvunnar?", "Næmnin er sú sama en raunveruleg skurðspenna við 0 °C er 0,30 V hærri.", "Raunveruleg næmni er 30% minni en núllpunkturinn er réttur.", "Raunveruleg næmni er 0,10 V/°C með réttum núllpunkti.", "Bæði raunveruleg næmni og skurðspenna eru minni.", "Næmni er (3,80 − 0,80)/(50 − (−10)) = 0,050 V/°C. Við 0 °C fást 0,80 + 10 · 0,050 = 1,30 V."],
    ["Hvað þarf að draga frá hitanum sem tölvan sýnir svo hann samræmist kvörðuninni?", "6 °C", "0,3 °C", "3 °C", "12 °C", "Spennan er 0,30 V of há miðað við forsendu tölvunnar. Það gefur skekkju +0,30/0,050 = +6 °C."],
    ["Óleiðrétt tölvan notar PI-stýringu og nær mældum hita nákvæmlega í 24 °C. Hver er raunhitinn?", "18 °C", "24 °C", "30 °C", "23,7 °C", "Tölvan ofmetur raunhitann um 6 °C. Þegar hún sýnir 24 °C er raunhitinn 24 − 6 = 18 °C."],
    ["Kvörðun hefur verið leiðrétt. Spennan er nú 2,30 V með óvissu ±0,025 V. Hvaða hitabil samsvarar mælingunni?", "19,5–20,5 °C", "25,5–26,5 °C", "19,975–20,025 °C", "17,5–22,5 °C", "T = (2,30 − 1,30)/0,050 = 20 °C og óvissan er 0,025/0,050 = 0,5 °C."],
    ["Eftir leiðréttingu getur mælirásin skakkað um ±0,025 V og neminn um ±0,40 °C vegna ólínuleika. Hvert er mesta samanlagða frávik þegar formerkin leggjast saman?", "0,90 °C", "0,425 °C", "0,10 °C", "0,64 °C", "Spennuskekkjan getur gefið 0,025/0,050 = 0,50 °C. Í versta falli leggjast mörkin saman í 0,50 + 0,40 = 0,90 °C."]
  ]);

  addSet(4, "straummork", "Straumtakmarkað drif",
    "Drif má leggja allt að 28 V á hreyfil en takmarkar strauminn við 4 A með því að lækka spennuna. R = 2 Ω, Kτ = Kf = 0,50 í SI-einingum og viðnámstap er eina tapið.", [
    ["Hvert er mesta tiltæka vægið við ræsingu?", "2 N·m", "7 N·m", "14 N·m", "4 N·m", "Án takmörkunar gætu runnið 14 A, en stýringin takmarkar strauminn við 4 A. Vægið verður 0,50 · 4 = 2 N·m."],
    ["Hvaða spennu þarf stýringin að leggja á til að halda 4 A við 30 rad/s?", "23 V", "28 V", "15 V", "8 V", "U = RI + Kf·ω = 2 · 4 + 0,50 · 30 = 23 V. Það er innan spennumarkanna."],
    ["Við hvaða hraða verða straum- og spennumörkin virk samtímis?", "40 rad/s", "56 rad/s", "28 rad/s", "16 rad/s", "Með U = 28 V og I = 4 A er mótspennan 28 − 8 = 20 V. Hraðinn er 20/0,50 = 40 rad/s."],
    ["Hvert er mesta tiltæka vægið við 48 rad/s?", "1 N·m", "2 N·m", "0,5 N·m", "4 N·m", "Mótspennan er 24 V. Við hámarksspennu eru aðeins 4 V eftir yfir 2 Ω, svo I = 2 A og M = 1 N·m."],
    ["Hvert er mesta vélræna aflið á öllu leyfilega hraðasviðinu?", "80 W", "98 W", "112 W", "56 W", "Á straummörkum er M = 2 N·m og afl vex upp í 2 · 40 = 80 W. Ofan 40 rad/s gildir spennumarkið. Toppur óskerta aflferilsins væri við 28 rad/s, svo aflið fellur á bilinu ofan 40 rad/s."]
  ]);

  addSet(4, "slit-nemi", "Áhrif slits og skekkju í nema",
    "Blöndunarferli G(s) = a/(1 + 6s), P-stýrir K = 4 og nemamögnun b mynda neikvæða lykkju með e = r − b·y. Grunngildin eru a = b = 1.", [
    ["Slit lækkar a úr 1 í 0,5. Hver verður hlutfallsleg lækkun lokaðrar stöðumögnunar Y/R við b = 1?", "Um 16,7%", "50%", "Um 33,3%", "Um 83,3%", "Fyrir slit er Y/R við s = 0 jafnt 4/5. Eftir slit er það 2/3. Hlutfallsleg lækkun er (0,8 − 2/3)/0,8 ≈ 16,7%."],
    ["Hvernig breytist tímastuðull lokaða kerfisins ef a lækkar úr 1 í 0,5 og b = 1?", "Hann lengist úr 1,2 s í 2 s.", "Hann styttist úr 2 s í 1,2 s.", "Hann helst 6 s.", "Hann tvöfaldast úr 6 s í 12 s.", "Lokaði nefnarinn er 6s + 1 + 4ab. Tímastuðullinn er 6/(1 + 4ab), fyrst 6/5 og síðan 6/3."],
    ["Nemamögnunin lækkar í b = 0,75 meðan a = 1. Hver verður raunbreyting úttaks eftir þrep Δr = 8?", "8 einingar", "6 einingar", "6,4 einingar", "10,67 einingar", "Mögnun að raunúttaki er 4a/(1 + 4ab) = 4/(1 + 3) = 1. Mælda úttakið breytist hins vegar um 0,75 · 8 = 6."],
    ["Við grunngildin bætist föst truflun +3 við sjálft úttak ferlisins, innan afturvirknilykkjunnar. Hver verður lokabreyting y við fast r?", "+0,6 einingar", "+2,4 einingar", "+3 einingar", "−0,6 einingar", "Úttakstruflun hefur stöðumögnun 1/(1 + 4ab) að y. Því gefur +3 breytinguna 3/5 = 0,6."],
    ["Við grunngildin hliðrast mæligildið um +3 frá raunúttaki. Hver verður lokabreyting raunúttaks vegna þessarar skekkju við fast r?", "−2,4 einingar", "+2,4 einingar", "+0,6 einingar", "−0,6 einingar", "Aukinn aflestur kemur inn með mínusmerki í e. Frá mæliskekkju að y er stöðumögnunin −4/(1 + 4), svo Δy = −4 · 3/5 = −2,4."]
  ]);

  addSet(4, "tafarork", "Fasaöryggi og tímatöf",
    "P-stilling hefur ωc = 2 rad/s og fasaöryggi 60°. PI-stilling hefur ωc = 0,8 rad/s og fasaöryggi 40°. Hvor lykkja hefur einn mögnunarskurð. Hrein viðbótartöf T gefur fasaseinkun ωc·T í radíönum.", [
    ["Hve löng töf eyðir öllu fasaöryggi P-stillingarinnar?", "Um 0,524 s", "Um 0,873 s", "30 s", "Um 1,047 s", "60° = π/3 rad. Leyfileg töf að mörkum er (π/3)/2 ≈ 0,524 s."],
    ["Hvor stillingin þolir lengri hreina töf áður en fasaöryggið fer í núll?", "PI, um 0,873 s", "P, um 1,5 s", "Þær þola báðar 0,524 s.", "PI, um 0,349 s", "PI þolir (40π/180)/0,8 ≈ 0,873 s en P (60π/180)/2 ≈ 0,524 s. Skurðtíðni og fasaöryggi hafa bæði áhrif."],
    ["Viðbótartöf er 0,25 s. Hve mikið fasaöryggi á P-stillingin eftir?", "Um 31,4°", "Um 59,5°", "Um 45,7°", "Um 28,6°", "Seinkunin er 2 · 0,25 = 0,50 rad eða 28,65°. Fasaöryggið verður 60° − 28,65° ≈ 31,4°."],
    ["Viðbótartöf er 0,25 s. Hve mikið fasaöryggi á PI-stillingin eftir?", "Um 28,5°", "Um 11,5°", "Um 39,8°", "Um 31,4°", "Við skurðtíðni PI er fasaseinkunin 0,8 · 0,25 = 0,20 rad eða 11,46°. Þá standa eftir 40° − 11,46° ≈ 28,5°."],
    ["Krafist er að minnst 30° fasaöryggi haldist í báðum stillingum. Hversu löng má ein og sama töfin mest vera?", "Um 0,218 s", "Um 0,262 s", "Um 0,524 s", "Um 0,873 s", "P má tapa 30°, sem gefur (30π/180)/2 ≈ 0,262 s. PI má tapa 10°, sem gefur (10π/180)/0,8 ≈ 0,218 s. Lægri mörkin gilda fyrir báðar."]
  ]);

  addSet(4, "pi-greining", "Greining á PI-stýrðri lykkju",
    "PI-stýrir C(s) = 2 + 1/s og ferli G(s) = 2/(1 + 3s) hafa neikvæða einingafturvirkni. Gerðu ráð fyrir línulegri hegðun án mettunar.", [
    ["Hvaða lokaða yfirfærslufall fæst frá óskgildi að úttaki?", "(4s + 2)/(3s² + 5s + 2)", "(4s + 2)/(3s² + s)", "(2s + 1)/(3s² + 5s + 2)", "2/(3s² + 5s + 2)", "CG = (4s + 2)/[s(1 + 3s)]. Við lokun verður nefnarinn s(1 + 3s) + 4s + 2 = 3s² + 5s + 2."],
    ["Hverjir eru pólar lokaða kerfisins?", "−1 og −2/3", "−1 og −3/2", "−2 og −3", "0 og −1/3", "Lokaði nefnarinn þáttast sem 3s² + 5s + 2 = (s + 1)(3s + 2). Báðir pólar hafa neikvæðan raunhluta."],
    ["Hver er stöðumögnun frá fastri inntakstruflun að úttaki í lokuðu lykkjunni?", "0", "1", "2", "1/5", "Y/V = G/(1 + CG) = 2s/(3s² + 5s + 2). Setjum s = 0 og fáum núll. Stöðuga lykkjan jafnar út fasta truflun."],
    ["Óskgildið er 8 og föst truflun +1 bætist við boðið fyrir ferlið. Hvert verður boð stýrisins í jafnvægi?", "3", "4", "5", "7", "Heildisliðurinn heldur y = 8. Þar sem G(0) = 2 þarf samanlagt inntak 8/2 = 4. Stýrir gefur 4 − 1 = 3."],
    ["Óskgildið vex nú línulega um 2 einingar á sekúndu. Hver er varanleg skekkja eftir að upphafssvörun deyr út?", "1 eining", "0 einingar", "2 einingar", "4 einingar", "Fyrir ramp með halla 2 er e∞ = 2/lim(s·CG) þegar s stefnir á 0. Markgildið er Ki·G(0) = 1 · 2 = 2, svo e∞ = 1."]
  ]);

  addSet(5, "nemi-breytilegur", "Kvörðun við breytilegan hita",
    "Í tveimur fyrsta stigs nemum er τ·dz/dt + z = T og aflestur m = z + b. Hjá A er τ = 2 s og b = −0,4 °C. Hjá B er τ = 0,5 s og b = +0,2 °C. Upphafssvörunin er dáin út og hitinn breytist með föstum halla q.", [
    ["Hvaða regla gefur skekkjuna m − T á hitabreytingunni?", "b − τq", "b + τq", "τq − b", "b − q/τ", "Þegar rampurinn hefur staðið lengi fylgir z sama halla og T, svo dz/dt = q. Af jöfnunni fæst z = T − τq og m − T = b − τq."],
    ["Hitinn hækkar um 0,4 °C/s. Hversu mikill er munurinn mB − mA?", "+1,2 °C", "+0,6 °C", "0 °C", "−1,2 °C", "A hefur skekkju −0,4 − 2 · 0,4 = −1,2 °C. Hjá B eyðir seinkunin núllpunktsskekkjunni, 0,2 − 0,5 · 0,4 = 0. Munurinn B mínus A er +1,2 °C."],
    ["Við hvaða hitahalla sýna nemarnir sama gildi?", "−0,4 °C/s", "+0,4 °C/s", "−0,2 °C/s", "+1,2 °C/s", "Setjum −0,4 − 2q = 0,2 − 0,5q. Þá er −1,5q = 0,6 og q = −0,4 °C/s. Báðir sýna þá 0,4 °C of hátt."],
    ["Tölvan birtir (mA + 2mB)/3. Hver verður skekkja þess aflesturs við q = +0,6 °C/s?", "−0,6 °C", "0 °C", "+0,6 °C", "−1,5 °C", "Vegin núllpunktsskekkja er (−0,4 + 2 · 0,2)/3 = 0. Tafaframlagið er −[(2 + 2 · 0,5)/3] · 0,6 = −0,6 °C."],
    ["Krafan er |m − T| ≤ 0,8 °C við jafnt hækkandi eða lækkandi hita. Hvor neminn þolir stærra |q| og hversu stórt?", "B, allt að 1,2 °C/s", "A, allt að 0,6 °C/s", "B, allt að 2,0 °C/s", "A, allt að 0,4 °C/s", "Versta formerkið gefur |b| + τ|q|. Mörkin eru (0,8 − 0,4)/2 = 0,2 °C/s fyrir A og (0,8 − 0,2)/0,5 = 1,2 °C/s fyrir B."]
  ]);

  addSet(5, "giradrif", "Hönnun drifs með gír",
    "Jafnstraumshreyfill hefur R = 1 Ω og Kτ = Kf = 0,20 í SI-einingum. Aðeins er viðnámstap í hreyflinum. Gírinn hefur n = ωhreyfils/ωhjóls = 4 og 80% nýtni. Hægt er að stilla spennuna að hámarki 24 V.", [
    ["Við 24 V og hjólhraða 15 rad/s, hve mikið vægi berst til hjólsins?", "7,68 N·m", "9,60 N·m", "2,40 N·m", "0,48 N·m", "Hreyfilhraðinn er 60 rad/s og mótspennan 12 V. Straumurinn 12 A gefur 2,4 N·m á hreyfilás. Á hjólið fást 0,8 · 4 · 2,4 = 7,68 N·m."],
    ["Hvert er heildartapaflið í hreyfli og gír við 24 V og hjólhraða 15 rad/s?", "172,8 W", "144 W", "28,8 W", "115,2 W", "Straumurinn er (24 − 0,2 · 4 · 15)/1 = 12 A. Rafaflið er 288 W. Hreyfill skilar 0,2 · 12 · 60 = 144 W og eftir gír fást 115,2 W. Mismunurinn er 172,8 W."],
    ["Hvaða spennu þarf til að halda hjólinu á 15 rad/s við 6,4 N·m álagsvægi?", "22 V", "24 V", "18,4 V", "10 V", "Á hreyfilás þarf 6,4/(4 · 0,8) = 2 N·m, eða 10 A. Mótspennan er 0,2 · 4 · 15 = 12 V og vafningurinn þarf 10 V til viðbótar."],
    ["Straumtakmörkun við 10,5 A er virkjuð. Hvaða niðurstaða fæst fyrir kröfuna 7 N·m við 15 rad/s á hjóli?", "Straummörkin takmarka hjólvægi við 6,72 N·m.", "Hjólið skilar 7,68 N·m óháð straummörkunum.", "Spennumörkin takmarka hjólvægi við 4 N·m.", "Hægt er að ná 7 N·m með 8,75 A.", "Úr 10,5 A fást mest 0,2 · 10,5 = 2,1 N·m á hreyfilás, eða 0,8 · 4 · 2,1 = 6,72 N·m á hjóli. Nauðsynleg spenna við þann hraða er 22,5 V."],
    ["Velja má nýtt gírhlutfall n. Hvert af eftirfarandi hlutföllum leyfir 6,4 N·m við 15 rad/s með mest 11 A og 24 V?", "n = 4", "n = 2", "n = 6", "n = 8", "Straumkrafan er I = 6,4/(0,8 · n · 0,2) = 40/n og spennukrafan U = 3n + 40/n. Við n = 4 fást 10 A og 22 V. Við n = 2 þarf 20 A, og við n = 6 eða 8 þarf meira en 24 V."]
  ]);

  addSet(5, "robust-honnun", "Hönnun fyrir breytilega mögnun",
    "P-stýrir K > 0 stjórnar ferli G(s) = a/(1 + 4s) með neikvæðri einingafturvirkni. Óvíst er hvar a liggur á bilinu 0,5 til 1. Kerfið er línulegt án mettunar.", [
    ["Hvert er lægsta K sem tryggir stöðuskekkju ≤ 10% af óskgildisþrepi fyrir öll leyfileg a?", "18", "9", "10", "20", "Hlutfallsleg skekkja er 1/(1 + Ka) og verður mest við a = 0,5. Krafan 1/(1 + 0,5K) ≤ 0,1 gefur K ≥ 18."],
    ["Hvert er lægsta K sem tryggir að tímastuðull lokaða kerfisins sé í mesta lagi 0,5 s fyrir öll leyfileg a?", "14", "7", "8", "16", "Lokaði tímastuðullinn er 4/(1 + Ka). Versta tilvikið er a = 0,5. Þá þarf 1 + 0,5K ≥ 8, sem gefur K ≥ 14."],
    ["K = 18 og þrep +3,8 bætist við stýriboðið á inntaki ferlisins. Hver er mesta mögulega langtímahækkun úttaksins?", "0,20 einingar", "0,38 einingar", "0,19 einingar", "3,8 einingar", "Stöðumögnun inntakstruflunar er a/(1 + 18a). Hún vex með a og er mest 1/19. Því fæst 3,8/19 = 0,20."],
    ["K = 18 og þrep +3,8 bætist í staðinn beint við úttak ferlisins, innan lykkjunnar. Hver er mesta mögulega langtímahækkun úttaksins?", "0,38 einingar", "0,20 einingar", "0,19 einingar", "3,8 einingar", "Mögnun úttakstruflunar er 1/(1 + 18a). Hún verður mest þegar a = 0,5 og þá fæst 3,8/(1 + 9) = 0,38."],
    ["Mælingin er nú of lág um 10%, yₘ = 0,9y. Með K = 18 og a = 1, hver er raunútgangurinn við r = 17,2 í jafnvægi?", "18", "16,2", "17,2", "15,48", "Jafnvægið uppfyllir y = 18(17,2 − 0,9y). Þar af fæst 17,2y = 18 · 17,2 og y = 18. Neminn sýnir 16,2."]
  ]);

  addSet(5, "polaval", "PI-stilling út frá pólum",
    "Ferli G(s) = 1/(1 + 2s) er lokað með einingafturvirkni og C(s) = Kp + Ki/s. Óskað er eftir kennimargliðunni s² + 2ζωₙs + ωₙ² með ζ = 0,70 og ωₙ = 2 rad/s.", [
    ["Hvaða Kp og Ki gefa þessa kennimargliðu?", "Kp = 4,6 og Ki = 8", "Kp = 2,8 og Ki = 4", "Kp = 5,6 og Ki = 8", "Kp = 4,6 og Ki = 4", "Lokaði nefnarinn er 2s² + (1 + Kp)s + Ki. Eftir deilingu með 2 þarf (1 + Kp)/2 = 2,8 og Ki/2 = 4. Því fást Kp = 4,6 og Ki = 8."],
    ["Hvaða heildistími Ti samsvarar stillingunni ef C er skrifað Kp(1 + 1/(Ti·s))?", "0,575 s", "1,739 s", "3,4 s", "0,125 s", "Kp = 4,6 og Ki = 8. Með Ki = Kp/Ti fæst Ti = 4,6/8 = 0,575 s."],
    ["Hvar er núllstöð lokaða yfirfærslufallsins Y/R fyrir þessa stillingu?", "Við s ≈ −1,74", "Við s ≈ −0,575", "Við s = −2", "Við s = 0", "Teljarinn er Kp·s + Ki. Hann verður núll við s = −Ki/Kp = −8/4,6 ≈ −1,74."],
    ["Raunverulegt ferli er 0,5/(1 + 2s). Stýristuðlarnir eru áfram Kp = 4,6 og Ki = 8. Hver verður ódempuð eigintíðni lokaðrar lykkju?", "Um 1,41 rad/s", "2 rad/s", "1 rad/s", "Um 2,83 rad/s", "Nefnarinn verður 2s² + (1 + 0,5 · 4,6)s + 0,5 · 8. Eftir deilingu með 2 er fastinn 2 = ωₙ² og ωₙ = √2 rad/s."],
    ["Hvers vegna nægir ekki að setja ζ = 0,70 í staðalformúlu fyrir yfirskot til að fá nákvæmt yfirskot Y/R?", "Y/R hefur núllstöð sem breytir þrepsvöruninni.", "ζ lýsir aðeins fyrsta stigs kerfum.", "Heildisliður þýðir alltaf að yfirskot sé núll.", "Jákvætt Kp gerir mælda þrepsvörun alltaf óstöðuga.", "Staðalformúlan fyrir yfirskot gerir ráð fyrir föstum teljara í annars stigs kerfi. Hér er teljarinn 4,6s + 8 og því hefur núllstöðin einnig áhrif."]
  ]);

  addSet(5, "hradastyring", "Samspil nema, hreyfils og stýris",
    "Hraðastillir stýrir spennu jafnstraumshreyfils með R = 2 Ω, Kτ = Kf = 0,40 í SI-einingum og 24 V hámarksspennu. Nemi skilar yₘ = 0,8ω í rad/s. Viðnámstap er eina tapið og álagsvægi er 2 N·m nema annað sé tekið fram.", [
    ["Stöðug PI-lykkja hefur óskgildi r = 24 rad/s og nær mældri skekkju í núll. Hvert par lýsir raunhraða og stýrispennu?", "30 rad/s og 22 V", "24 rad/s og 19,6 V", "30 rad/s og 12 V", "19,2 rad/s og 17,68 V", "Núllskekkja merkir yₘ = 24 og því er ω = 24/0,8 = 30. Álagsvægi 2 N·m krefst 5 A. Spennan er 2 · 5 + 0,4 · 30 = 22 V."],
    ["Hvert er stærsta óskgildi í mældum rad/s sem PI-stýringin getur haldið nákvæmlega í jafnvægi við þetta álag?", "28 rad/s", "35 rad/s", "48 rad/s", "60 rad/s", "Við 5 A taka vafningarnir 10 V. Eftir eru 14 V fyrir mótspennu og því er raunhraði mest 14/0,4 = 35 rad/s. Neminn sýnir þá 0,8 · 35 = 28 rad/s."],
    ["Notum í staðinn P-stýri U = 2(24 − yₘ) í voltum. Hver verður raunhraðinn í jafnvægi?", "19 rad/s", "24 rad/s", "30 rad/s", "15,2 rad/s", "Álagsstraumur er 5 A, svo U = 10 + 0,4ω. Setjum það jafnt 2(24 − 0,8ω). Þá gefur 2ω = 38 hraðann 19 rad/s og spennan 17,6 V er innan marka."],
    ["Álagsvægið hækkar í 3 N·m. PI-stýrir reynir að halda r = 24 rad/s. Hver verður minnsta mögulega mælda skekkjan við þetta álag?", "6 rad/s", "0 rad/s", "1,5 rad/s", "9 rad/s", "Vægið krefst 7,5 A eða 15 V spennufalls. Við mest 24 V er ω mest 9/0,4 = 22,5 rad/s og yₘ mest 18. Skekkjan verður minnst 24 − 18 = 6 rad/s."],
    ["Við 3 N·m álag er PI-stýrir lengi í spennumettun vegna of hás óskgildis. Hvaða breyting styttir tímann sem stýringin þarf til að ná sér eftir mettun þegar óskgildið lækkar?", "Takmarka uppsöfnun heildisliðar meðan skekkjan ýtir stýriboðinu lengra inn í mettun.", "Auka Ki svo heildisliðurinn safni skekkjunni hraðar.", "Halda áfram að heilda óskerta skekkju og hunsa mettunina.", "Lækka skráðan hámarkshraða án breytingar á stýringu.", "Við langvarandi mettun getur heildisliðurinn vaxið langt umfram tiltækt stýriboð. Vörn gegn heildisuppsöfnun minnkar þann forða svo stýringin bregðist fyrr við eftir lækkun óskgildis."]
  ]);

  return questions;
})();
