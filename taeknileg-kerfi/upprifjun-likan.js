"use strict";

const upprifjunLikan = (() => {
  const bank = [];
  const perLevel = [0, 0, 0, 0, 0, 0];

  function add(level, topic, prompt, answer, alternatives, explanation) {
    const ordinal = ++perLevel[level];
    const correct = (ordinal + 3 * level) % 4;
    const options = [...alternatives];
    options.splice(correct, 0, answer);
    bank.push({id: `likan-u${level}-${String(ordinal).padStart(2, "0")}`, level, topic, prompt, options, correct, explanation});
  }

  // Stig 1. Lesa stærðir, formerki og tengingar úr einföldu líkani.
  add(1, "Kraftajafnvægi", "Massi m verður fyrir nettókraftinum F. Hvaða jafna tengir kraftinn við færsluna y?",
    "F = mÿ", ["F = mẏ", "F = my", "F = ÿ/m"], "Annað lögmál Newtons segir að nettókrafturinn sé massi sinnum hröðun. Hröðun er önnur tímaafleiða færslunnar.");
  add(1, "Kraftajafnvægi", "Gormur tengir massa við hreyfanlegan festipunkt. Báðir endar færast um 3 mm til hægri. Hve mikið breytist lengd gormsins?",
    "0 mm", ["3 mm", "6 mm", "9 mm"], "Lengdarbreytingin er hlutfallsleg færsla endanna. Hún er 3 − 3 = 0 mm.");
  add(1, "Kraftajafnvægi", "Massi færist til hægri. Seigjudempari tengir hann við fastan vegg. Í hvaða átt verkar kraftur demparans á massann?",
    "Til vinstri", ["Til hægri", "Þvert á hreyfinguna", "Krafturinn er núll við allan fastan hraða"], "Krafturinn á massann er −cẏ. Þegar hraðinn ẏ er jákvæður verkar demparinn til vinstri.");
  add(1, "Kraftajafnvægi", "Hvaða einingu hefur stífnistuðull gorms þegar krafturinn er gefinn í newtonum og færslan í metrum?",
    "N/m", ["N·m", "N·s/m", "N/s"], "Úr F = kΔx fæst k = F/Δx. Einingin er því newton á metra.");
  add(1, "Kraftajafnvægi", "Tveir láréttir kraftar verka á 3 kg massa, 8 N til hægri og 2 N til vinstri. Hver er hröðunin?",
    "2 m/s² til hægri", ["2 m/s² til vinstri", "6 m/s² til hægri", "10 m/s² til hægri"], "Nettókrafturinn til hægri er 8 − 2 = 6 N. Hröðunin er 6/3 = 2 m/s².");

  add(1, "Laplace og fyrsta stigs svörun", "Inntak er táknað með u(t) og úttak með y(t). Hvað er yfirfærslufall frá u til y við núllupphafsskilyrði?",
    "Y(s)/U(s)", ["U(s)/Y(s)", "Y(s) + U(s)", "Y(s)U(s)"], "Fyrir línulegt tímóbreytilegt kerfi í hvíld gildir Y(s) = G(s)U(s). Því er G(s) hlutfall úttaks og inntaks í s-sviðinu.");
  add(1, "Laplace og fyrsta stigs svörun", "Einingarþrep er sett á kerfi við t = 0. Hvert er gildi inntaksins við t = 2 s?",
    "1", ["0", "2", "½"], "Einingarþrepið fer úr 0 í 1 við t = 0 og helst 1 eftir það.");
  add(1, "Laplace og fyrsta stigs svörun", "Kerfi hefur G(s) = 4/(3s + 1). Hver er tímastuðull þess?",
    "3 s", ["4 s", "1/3 s", "12 s"], "Staðalformið er K/(τs + 1). Stuðullinn við s er því tímastuðullinn τ = 3 s.");
  add(1, "Laplace og fyrsta stigs svörun", "Stöðugt kerfi hefur G(s) = 5/(2s + 1). Hver er stöðumögnunin?",
    "5", ["2", "2,5", "0,2"], "Stöðumögnunin er gildið við s = 0. Hér er G(0) = 5/(0 + 1) = 5.");
  add(1, "Laplace og fyrsta stigs svörun", "Fyrsta stigs tregðukerfi án tafar eða núllstöðva fer úr 0 í nýtt jafnvægi eftir þrep. Hve stórum hluta lokabreytingarinnar hefur það náð eftir einn tímastuðul?",
    "Um 63%", ["Um 37%", "Um 50%", "Um 98%"], "Hlutfall lokabreytingarinnar er 1 − exp(−t/τ). Við t = τ fæst 1 − exp(−1) ≈ 0,632.");

  add(1, "Annars stigs svörun", "Yfirfærslufallið er G(s) = 3/(s² + 4s + 9). Af hvaða stigi er kerfið?",
    "Öðru stigi", ["Fyrsta stigi", "Þriðja stigi", "Níunda stigi"], "Engin stytting er möguleg hér. Hæsta veldi s í nefnaranum er 2.");
  add(1, "Annars stigs svörun", "Hvaða stærð í staðalformi annars stigs kerfis er víddarlaus og segir til um dempun miðað við markdempun?",
    "Dempunarhlutfallið ζ", ["Ódempaða eigintíðnin ωₙ", "Topptíminn tₚ", "Hjúptímastuðullinn τ"], "Dempunarhlutfallið ζ er hlutfall dempunar og markdempunar. Hlutfall tveggja stærða með sömu einingu er víddarlaust.");
  add(1, "Annars stigs svörun", "Þrepsvörun nálgast 10 en nær fyrst hámarkinu 12. Hvað er hlutfallslegt yfirskot miðað við breytinguna úr 0 í 10?",
    "20%", ["2%", "12%", "120%"], "Umframmagnið er 12 − 10 = 2. Hlutfallslegt yfirskot er 100 · 2/10 = 20%.");
  add(1, "Annars stigs svörun", "Hvað merkir topptími í þrepsvörun undirdeyfs annars stigs kerfis án núllstöðva?",
    "Tíminn frá þrepinu að fyrsta hámarki", ["Tíminn þar til úttakið nær hálfu lokagildinu", "Tíminn milli tveggja samliggjandi hámarka", "Tíminn frá hámarki að jafnvægi"], "Topptími er mældur frá því að þrepið kemur þar til svörunin nær fyrsta toppnum.");
  add(1, "Annars stigs svörun", "Stöðugt kerfi í hvíld bregst við þrepi með deyfðum sveiflum. Hvað sérðu gerast við frávikin frá lokagildinu?",
    "Útslag sveiflnanna minnkar með tímanum", ["Útslagið vex endalaust", "Öll hámörkin hafa sama gildi", "Úttakið helst í núlli"], "Í deyfðri sveiflu minnkar sveifluvíddin. Fyrir tvinntölupóla með neikvæðan raunhluta fellur hún veldislega.");

  add(1, "Vatnstankur", "Vatn rennur inn í tank með 3 L/s og út með 2 L/s. Hvernig breytist rúmmál vatnsins?",
    "Það eykst um 1 L á sekúndu", ["Það minnkar um 1 L á sekúndu", "Það eykst um 5 L á sekúndu", "Það helst fast"], "Rúmmálið breytist með nettóinnrennsli, 3 − 2 = 1 L/s.");
  add(1, "Vatnstankur", "Vatnsborðið í tanki er í jafnvægi við stöðugt innrennsli. Hvert er þá samband inn- og útstreymis?",
    "qinn = qút", ["qinn = 2qút", "qút = 0 óháð innrennsli", "qinn + qút = 0 þegar bæði eru jákvæð"], "Við jafnvægi breytist rúmmálið ekki. Því er nettóinnrennslið qinn − qút = 0.");
  add(1, "Vatnstankur", "Lóðréttur tankur hefur fast þverskurðarflatarmál A og vatnshæð h. Hver er rúmmálsbreytingin þegar h hækkar um Δh?",
    "AΔh", ["Δh/A", "A/Δh", "A(Δh)²"], "Nýja vatnslagið hefur botnflatarmál A og þykkt Δh. Rúmmál þess er margfeldi þeirra.");
  add(1, "Vatnstankur", "Útstreymi úr tanki fylgir qút = h/R. Hvað gerist við útstreymið ef vatnshæðin tvöfaldast og R helst fast?",
    "Það tvöfaldast", ["Það helmingast", "Það fjórfaldast", "Það helst fast"], "Líkanið er línulegt í h. Skiptið h út fyrir 2h og þá fæst 2h/R = 2qút.");
  add(1, "Vatnstankur", "Í hvaða SI-einingu er rúmmálsrennsli yfirleitt gefið þegar lengd er í metrum og tími í sekúndum?",
    "m³/s", ["m/s", "m²/s", "m³·s"], "Rúmmálsrennsli er rúmmál sem fer um tiltekið snið á tímaeiningu.");

  add(1, "Afturvirkni", "Óskgildi er 8 og mælt úttak er 5. Hver er skekkjan e = r − y?",
    "3", ["−3", "13", "1,6"], "Settu gildin í e = r − y. Þá fæst e = 8 − 5 = 3.");
  add(1, "Afturvirkni", "Hvað gerir hlutfallsstýrir með jákvæðri mögnun K við skekkjuna e?",
    "Myndar stýriboð u = Ke", ["Myndar stýriboð u = K/e", "Heildar e yfir tíma", "Tekur tímaafleiðu e"], "K er fastur margföldunarstuðull P-stýris. Heildun og diffrun tilheyra I- og D-liðum.");
  add(1, "Afturvirkni", "Hvaða merki fer til baka að samanburðarhnútnum í venjulegri lokaðri lykkju?",
    "Mæling á úttakinu", ["Aðeins óskgildið", "Ræsitíminn", "Tímastuðull ferlisins"], "Stýringin þarf að geta borið raunverulega hegðun kerfisins saman við óskgildið. Neminn gefur mælinguna.");
  add(1, "Afturvirkni", "Hvað er átt við með einingafturvirkni þegar y er úttak og N er yfirfærslufall nemans?",
    "N(s) = 1 og mælisvarið er y", ["Mælisvarið er alltaf talan 1", "Stýririnn verður að hafa K = 1", "Úttakið þarf að vera einingarþrep"], "Við einingafturvirkni fer úttakið óbreytt til samanburðar. Stýrisstuðull og óskgildi geta haft önnur gildi.");
  add(1, "Afturvirkni", "Í kerfi með e = r − y helst r fast. Hvernig breytist e ef y hækkar um tvær einingar?",
    "e lækkar um tvær einingar", ["e hækkar um tvær einingar", "e tvöfaldast alltaf", "e heldur sama gildi"], "Af Δe = Δr − Δy og Δr = 0 fæst Δe = −2.");

  // Stig 2. Beita einni jöfnu eða einu vörpunarskrefi.
  add(2, "Kraftajafnvægi", "Gormkrafturinn á massa er k(u − y). Hver er krafturinn ef k = 200 N/m, u = 5 cm og y = 2 cm?",
    "+6 N", ["−6 N", "+600 N", "+14 N"], "Hlutfallslega færslan er 0,05 − 0,02 = 0,03 m. Krafturinn er 200 · 0,03 = 6 N.");
  add(2, "Kraftajafnvægi", "Dempari með c = 12 N·s/m tengir massa við kyrran vegg. Massinn hefur hraðann −0,5 m/s. Hver er krafturinn á massann frá demparanum?",
    "+6 N", ["−6 N", "+24 N", "−24 N"], "Demparinn verkar gegn hlutfallshraðanum. F = −cẏ = −12 · (−0,5) = +6 N.");
  add(2, "Kraftajafnvægi", "Í vélrænu líkani mÿ + cẏ + ky = F veldur fastur 12 N kraftur jafnvægisfærslu. Hver er færslan við k = 300 N/m?",
    "4 cm", ["0,4 cm", "25 cm", "36 cm"], "Í jafnvægi er bæði hraði og hröðun núll. Þá fæst y = F/k = 12/300 = 0,04 m = 4 cm.");
  add(2, "Kraftajafnvægi", "Láréttur 2 kg massi er kyrr þegar óspenntur gormur með k = 50 N/m er skyndilega lengdur um 0,08 m með færslu festipunkts. Hver er stærð upphafshröðunar massans?",
    "2 m/s²", ["0 m/s²", "4 m/s²", "8 m/s²"], "Rétt eftir breytinguna er krafturinn 50 · 0,08 = 4 N. Massinn hefur enn núllhraða og a = 4/2 = 2 m/s².");
  add(2, "Kraftajafnvægi", "Dempari tengir tvo hreyfanlega enda A og B. Hvaða stærð segir til um kraft demparans?",
    "Hraðamunurinn vA − vB ásamt c", ["Færslumunurinn yA − yB ásamt c", "Summa hröðunar endanna", "Færsla A ein og sér"], "Seigjudempari bregst við breytingarhraða lengdar sinnar, sem er hlutfallshraði endanna. Kraftstefnan fer eftir því hvor endinn er skoðaður.");

  add(2, "Laplace og fyrsta stigs svörun", "Hver er Laplace-vörpun á ẏ þegar y(0⁻) = 0?",
    "sY(s)", ["Y(s)/s", "s²Y(s)", "Y(s) − 1"], "Almenna afleiðureglan er ℒ{ẏ} = sY(s) − y(0⁻). Upphafsgildið fellur hér út.");
  add(2, "Laplace og fyrsta stigs svörun", "Fyrir t ≥ 0 er inntakið fast, u(t) = 3. Hver er einhliða Laplace-vörpun þess?",
    "3/s", ["3s", "1/(3s)", "1/(s + 3)"], "Laplace-vörpun einingarþreps er 1/s. Þrep með hæð 3 hefur því vörpunina 3/s.");
  add(2, "Laplace og fyrsta stigs svörun", "Kerfi í hvíld fylgir 2ẏ + y = 4u. Hvert er yfirfærslufallið Y/U?",
    "4/(2s + 1)", ["(2s + 1)/4", "4/(s² + 1)", "2/(4s + 1)"], "Afleiðan verður sY. Því fæst (2s + 1)Y = 4U og Y/U = 4/(2s + 1).");
  add(2, "Laplace og fyrsta stigs svörun", "Póll fyrsta stigs kerfis er −0,25 s⁻¹. Hver er tímastuðullinn?",
    "4 s", ["0,25 s", "−4 s", "2 s"], "Fyrir stöðugt fyrsta stigs kerfi er póllinn p = −1/τ. Því er τ = −1/(−0,25) = 4 s.");
  add(2, "Laplace og fyrsta stigs svörun", "Stöðugt kerfi í hvíld hefur G(s) = 3/(4s + 1). Hvert er lokagildið við þrep sem hækkar úr 0 í 2?",
    "6", ["3", "0,75", "8"], "Stöðumögnunin er G(0) = 3. Lokabreyting úttaksins er því 3 · 2 = 6.");

  add(2, "Annars stigs svörun", "Nefnari staðlaðs annars stigs falls er s² + 4s + 25. Hver er ódempaða eigintíðnin ωₙ?",
    "5 rad/s", ["25 rad/s", "4 rad/s", "2 rad/s"], "Fasti stuðullinn er ωₙ² = 25. Jákvæða kvaðratrótin er 5 rad/s.");
  add(2, "Annars stigs svörun", "Nefnarinn er s² + 6s + 36. Hvert er dempunarhlutfallið?",
    "0,5", ["1", "3", "0,083"], "ωₙ = √36 = 6. Þá gefur 2ζωₙ = 6 gildið ζ = 6/(2 · 6) = 0,5.");
  add(2, "Annars stigs svörun", "Hvernig hegðar kerfi með G(s) = 9/(s + 3)² sér við einingarþrep?",
    "Það er markdeyft", ["Það er ódeyft", "Það er undirdeyft", "Það er óstöðugt"], "Nefnarinn hefur tvöfaldan neikvæðan raunpól. Hann er s² + 6s + 9 og gefur ζ = 1.");
  add(2, "Annars stigs svörun", "Stöðugt annars stigs kerfi hefur tvinntölupóla −2 ± j4. Hver er deyfða sveiflutíðnin ωd?",
    "4 rad/s", ["2 rad/s", "√20 rad/s", "8 rad/s"], "Pólarnir eru á forminu −σ ± jωd. Stærð þverhlutans gefur því 4 rad/s.");
  add(2, "Annars stigs svörun", "Sveiflur eru innan ±2% marka frá 8 s og út mælinguna. Fyrir 8 s fara þær endurtekið út fyrir mörkin. Hvaða stærð hefur verið mæld?",
    "2% stöðugleikatími", ["Topptími", "Ristími frá 10% í 90%", "Sveiflutími"], "Stöðugleikatími miðast við það hvenær úttakið er komið inn í leyfilegt bil um lokagildi og helst þar.");

  add(2, "Vatnstankur", "Tankur hefur A = 0,4 m² og R = 500 s/m². Hver er tímastuðull hans ef qút = h/R?",
    "200 s", ["1250 s", "500 s", "0,0008 s"], "Settu útstreymislögmálið í rúmmálsjafnvægið. Þá er AR·ḣ + h = Rqinn og τ = AR = 0,4 · 500 = 200 s.");
  add(2, "Vatnstankur", "Í jafnvægi er h = 0,6 m og útstreymi 0,0003 m³/s. Hvert er R í líkaninu qút = h/R?",
    "2000 s/m²", ["0,0005 s/m²", "500 s/m²", "180 s/m²"], "Leyst fyrir R fæst R = h/qút = 0,6/0,0003 = 2000 s/m².");
  add(2, "Vatnstankur", "Í tank með A = 0,25 m² renna 3 L/s inn og 2 L/s út. Hver er hækkunarhraði yfirborðsins á því augnabliki?",
    "4 mm/s", ["1 mm/s", "0,25 mm/s", "20 mm/s"], "Nettóinnrennslið er 0,001 m³/s. Hraðinn er ḣ = 0,001/0,25 = 0,004 m/s = 4 mm/s.");
  add(2, "Vatnstankur", "Línulegur tankur tæmist samkvæmt h(t) = h₀ exp(−t/τ). Hvaða hlutfall upphafshæðarinnar stendur eftir við t = τ?",
    "Um 37%", ["Um 63%", "Um 98%", "Um 2%"], "Hlutfallið h(τ)/h₀ er exp(−1) ≈ 0,368.");
  add(2, "Vatnstankur", "Rennsli um fullnýtna túrbínu er 0,001 m³/s og virk fallhæð 2 m. Notaðu ρ = 1000 kg/m³ og g = 10 m/s². Hvert er aflið?",
    "20 W", ["2 W", "200 W", "20 kW"], "P = ρgqH = 1000 · 10 · 0,001 · 2 = 20 W.");

  add(2, "Afturvirkni", "Neikvæð einingafturvirkni hefur framrás L(s). Hvaða fall lýsir Y/R?",
    "L/(1 + L)", ["L/(1 − L)", "1/(1 + L)", "1 + L"], "Úr Y = L(R − Y) fæst (1 + L)Y = LR. Fallið 1/(1 + L) lýsir E/R.");
  add(2, "Afturvirkni", "Í neikvæðri einingafturvirkni er framrásarmögnun við jafnvægi 4. Hver er stöðumögnun lokaðs, stöðugs kerfis frá óskgildi?",
    "0,8", ["4", "0,2", "1,25"], "Y/R = L/(1 + L). Við s = 0 fæst 4/(1 + 4) = 0,8.");
  add(2, "Afturvirkni", "Stýrir hefur K = 3 og nemi N = 2. Óskgildi er 10 og raunúttak er 4. Hvert er stýriboðið u = K(r − Ny)?",
    "6", ["18", "24", "54"], "Mælimerkið er Ny = 8. Því verður u = 3 · (10 − 8) = 6.");
  add(2, "Afturvirkni", "Lokað stöðugt kerfi hefur Gcl(s) = 8/(s + 10). Hver er skekkjan r − y í jafnvægi við einingarþrep?",
    "0,2", ["0,8", "1,25", "2"], "Lokagildið er Gcl(0) = 8/10 = 0,8. Skekkjan er 1 − 0,8 = 0,2.");
  add(2, "Afturvirkni", "P-stýrir tengist ferli P í röð og nemi N er í bakrás. Hvað er lykkjufallið þegar hringurinn er rakinn einu sinni og mínusmerki samanburðarins er undanskilið?",
    "KPN", ["KP/N", "K + P + N", "P/(1 + KN)"], "Merkið fer í gegnum stýri, ferli og nema á einum hring. Yfirfærsluföll eininga í röð margfaldast.");

  // Stig 3. Tengja tvö eða fleiri reikniskref og túlka niðurstöðuna.
  add(3, "Kraftajafnvægi", "Gormur milli hreyfanlegs festipunkts u og massa y hefur k = 8 N/m. Dempari c = 3 N·s/m tengir massann m = 2 kg við vegg. Hvert er Y/U við kerfið í hvíld?",
    "8/(2s² + 3s + 8)", ["1/(2s² + 3s + 8)", "3s/(2s² + 3s + 8)", "8/(2s² − 3s + 8)"], "Nettókrafturinn er 8(u − y) − 3ẏ. Með m = 2 fæst (2s² + 3s + 8)Y = 8U.");
  add(3, "Kraftajafnvægi", "2 kg massi tengist kyrrum vegg með dempara c = 4 N·s/m og gormi k = 6 N/m. Á augnabliki er y = 0,5 m, ẏ = −1 m/s og enginn ytri kraftur. Hver er hröðunin?",
    "+0,5 m/s²", ["−3,5 m/s²", "+3,5 m/s²", "−0,5 m/s²"], "Gormurinn togar með −6 · 0,5 = −3 N. Demparinn verkar með −4 · (−1) = +4 N. Þá er hröðunin (−3 + 4)/2 = 0,5 m/s².");
  add(3, "Kraftajafnvægi", "Gormur k og dempari c tengja massa m hvor í sínu lagi við kyrran vegg. Ytri kraftur F verkar beint á massann. Hvert er V(s)/F(s), þar sem V er hraði massans og kerfið er í hvíld?",
    "s/(ms² + cs + k)", ["1/(ms² + cs + k)", "k/(ms² + cs + k)", "s²/(ms² + cs + k)"], "Færslufallið er Y/F = 1/(ms² + cs + k). Þar sem hraði er afleiða færslu fæst V = sY við núllupphafsskilyrði.");
  add(3, "Kraftajafnvægi", "Sama gorm-massakerfi er prófað með tvöfalt þyngri massa. Gormurinn helst óbreyttur. Hvernig breytist ódempaða eigintíðnin?",
    "Hún verður 1/√2 af fyrra gildi", ["Hún helmingast", "Hún tvöfaldast", "Hún verður √2 sinnum fyrra gildið"], "ωₙ = √(k/m). Þegar m verður 2m verður ωₙ ný = √(k/(2m)) = ωₙ gömul/√2.");
  add(3, "Kraftajafnvægi", "Massi á gormi fylgir mÿ + cẏ + ky = ku við fasta tilfærslu u = 4 cm. Hvað verður um gormkraftinn k(u − y) þegar stöðugt kerfið nær nýju jafnvægi án annars álags?",
    "Hann verður núll því y verður 4 cm", ["Hann verður 4k N því y helst núll", "Hann verður jafn dempunarstuðlinum", "Hann vex án takmarka"], "Við jafnvægi eru afleiðurnar núll og ky = ku. Báðir endar gormsins hafa þá færst jafnlangt.");

  add(3, "Laplace og fyrsta stigs svörun", "Fyrsta stigs kerfi fylgir 4ẏ + 2y = 6u. Frá hvíld er u hækkað úr 0 í 1. Hvaða lýsing á svöruninni gefur bæði rétt lokagildi og réttan tímastuðul?",
    "y(t) = 3(1 − exp(−t/2))", ["y(t) = 6(1 − exp(−t/4))", "y(t) = 3 exp(−t/2)", "y(t) = 2(1 − exp(−3t))"], "Deildu með 2. Þá fæst 2ẏ + y = 3u. Lokagildið er 3 og tímastuðullinn 2 s.");
  add(3, "Laplace og fyrsta stigs svörun", "Hvaða fall í tíma svarar til Y(s) = 2/[s(s + 2)] fyrir t ≥ 0?",
    "1 − exp(−2t)", ["2 − exp(−t)", "2 exp(−2t)", "1 + exp(−2t)"], "Þáttun í stofnbrot gefur 2/[s(s + 2)] = 1/s − 1/(s + 2). Andhverf vörpun gefur 1 − exp(−2t).");
  add(3, "Laplace og fyrsta stigs svörun", "Þrep í inntaki er 0,5. Úttak fyrsta stigs kerfis hækkar úr 2 í 5. Hver er stöðumögnun frá breytingu inntaks til breytingar úttaks?",
    "6", ["10", "3", "1,5"], "Úttaksbreytingin er 5 − 2 = 3. Stöðumögnunin er Δy/Δu = 3/0,5 = 6.");
  add(3, "Laplace og fyrsta stigs svörun", "Stöðugt kerfi hefur G(s) = 6/(3s + 2) og fær þrep upp á 4 frá hvíld. Hvert er Y(s) eftir þrepið?",
    "24/[s(3s + 2)]", ["6/[s(3s + 2)]", "24/(3s + 2)", "4(3s + 2)/(6s)"], "Inntakið gefur U(s) = 4/s. Margfaldaðu með G(s) og þá fæst Y(s) = 24/[s(3s + 2)].");
  add(3, "Laplace og fyrsta stigs svörun", "Ferillinn y(t) = 10 − 6 exp(−t/4) er mældur frá t = 0. Hver er upphafshalli ferilsins?",
    "+1,5 einingar/s", ["−1,5 einingar/s", "+2,5 einingar/s", "+6 einingar/s"], "Afleiðan er ẏ(t) = (6/4)exp(−t/4). Við t = 0 gefur hún +1,5 einingar/s.");

  add(3, "Annars stigs svörun", "G(s) = 4/(s² + 2s + 4). Hver er deyfða eigintíðnin?",
    "√3 rad/s", ["2 rad/s", "1 rad/s", "√5 rad/s"], "ωₙ = 2 og 2ζωₙ = 2, svo ζ = 0,5. Þá er ωd = 2√(1 − 0,5²) = √3 rad/s.");
  add(3, "Annars stigs svörun", "Staðlað annars stigs kerfi án núllstöðva hefur póla −1 ± j2. Hvenær kemur fyrsti toppur eftir jákvætt þrep frá hvíld?",
    "Um 1,57 s", ["Um 0,50 s", "Um 3,14 s", "Um 6,28 s"], "Deyfða sveiflutíðnin er ωd = 2 rad/s. Fyrsti toppur er við tₚ = π/ωd = π/2 ≈ 1,57 s.");
  add(3, "Annars stigs svörun", "Hvert er hlutfallslegt yfirskot við þrep í stöðluðu annars stigs kerfi án núllstöðva ef ζ = 0,5?",
    "Um 16,3%", ["Um 5,0%", "Um 50,0%", "Um 60,7%"], "Yfirskotið er 100 exp(−πζ/√(1 − ζ²)). Við ζ = 0,5 fæst 100 exp(−π/√3) ≈ 16,3%.");
  add(3, "Annars stigs svörun", "Sveiflusvörun hefur pólana −0,8 ± j3. Notaðu 2% nálgunina tₛ ≈ 4/σ þar sem pólarnir eru −σ ± jωd. Hvað fæst?",
    "5 s", ["1,33 s", "3,2 s", "0,2 s"], "Raunhluti pólanna gefur σ = 0,8 s⁻¹. Nálgunin gefur því 4/0,8 = 5 s.");
  add(3, "Annars stigs svörun", "Kerfi í hvíld hefur G(s) = 10/(s² + 2s + 5). Við einingarþrep er hlutfallslegt yfirskot um 20,8%. Hvert er hámarkið?",
    "Um 2,42", ["Um 1,21", "Um 2,21", "Um 0,42"], "Lokagildið er G(0) = 10/5 = 2. Hámarkið er 2 · (1 + 0,208) = 2,416 ≈ 2,42.");

  add(3, "Vatnstankur", "Tankur hefur A = 0,2 m², R = 400 s/m² og qút = h/R. Hvert er yfirfærslufallið ΔH/ΔQinn um jafnvægi?",
    "400/(80s + 1)", ["80/(400s + 1)", "1/(80s + 1)", "400/(0,2s + 1)"], "Rúmmálsjafnvægið gefur AR·Δḣ + Δh = RΔqinn. Með AR = 80 s fæst ΔH/ΔQinn = 400/(80s + 1).");
  add(3, "Vatnstankur", "Línulegur tankur tæmist frá 0,8 m án innrennslis og hefur τ = 100 s. Hvenær er vatnshæðin 0,4 m?",
    "Um 69 s", ["Um 50 s", "Um 100 s", "Um 139 s"], "Hæðarhlutfallið er 0,4/0,8 = 0,5 = exp(−t/100). Því er t = 100 ln(2) ≈ 69,3 s.");
  add(3, "Vatnstankur", "Í jafnvægi er vatnshæðin 0,3 m. Innrennsli eykst um 0,0004 m³/s og R = 500 s/m². Hvert er nýja jafnvægisgildið?",
    "0,5 m", ["0,2 m", "0,7 m", "0,1 m"], "Við jafnvægi gefur h = Rqinn breytinguna Δh = 500 · 0,0004 = 0,2 m. Nýja hæðin er 0,3 + 0,2 = 0,5 m.");
  add(3, "Vatnstankur", "Rennsli gegnum túrbínu er 2 L/s, virk fallhæð 3 m og nýtni 75%. Hvert er skilað afl við ρ = 1000 kg/m³ og g = 9,81 m/s²?",
    "Um 44,1 W", ["Um 58,9 W", "Um 78,5 W", "Um 4,41 W"], "Breyttu fyrst 2 L/s í 0,002 m³/s. Skilað afl er 0,75 · 1000 · 9,81 · 0,002 · 3 ≈ 44,1 W.");
  add(3, "Vatnstankur", "Tankur með föstu A og línulega útstreyminu qút = h/R fær aukið A en sama R. Hvaða áhrif hefur það á þrepsvörun frá innrennsli til hæðar?",
    "Sama lokabreyting en lengri tímastuðull", ["Stærri lokabreyting og sami tímastuðull", "Minni lokabreyting og styttri tímastuðull", "Sama lokabreyting og styttri tímastuðull"], "Stöðumögnunin er R og breytist því ekki. Tímastuðullinn er AR og vex með flatarmálinu.");

  add(3, "Afturvirkni", "Neikvæð einingafturvirkni hefur P(s) = 2/(s + 4) og stýri K = 3. Hvert er lokaða fallið Y/R?",
    "6/(s + 10)", ["6/(s + 4)", "3/(s + 6)", "6/(s − 2)"], "Framrásin er 6/(s + 4). Með T = L/(1 + L) fæst 6/(s + 4 + 6) = 6/(s + 10).");
  add(3, "Afturvirkni", "Lokað kerfi fylgir Y/R = 2K/(s + 3 + 2K). Hver er tímastuðull lokaða kerfisins þegar K = 2?",
    "1/7 s", ["7 s", "1/3 s", "4/7 s"], "Nefnarinn verður s + 7 og póllinn −7 s⁻¹. Tímastuðull fyrsta stigs kerfis er andhverfa stærðar pólsins.");
  add(3, "Afturvirkni", "Í stöðugri einingafturvirkni er L(0) = 9. Óskgildi hækkar um 5 einingar. Hve mikil varanleg skekkja verður vegna þrepsins?",
    "0,5 einingar", ["4,5 einingar", "0,1 eining", "5 einingar"], "Hlutfall skekkju af þrepi er 1/(1 + L(0)) = 1/10. Skekkjan er því 5/10 = 0,5.");
  add(3, "Afturvirkni", "Framrás neikvæðrar afturvirkni hefur stöðumögnun 3. Nemi með mögnun N = 2 sendir 2y til baka. Hver er stöðumögnun frá r til raunúttaks y ef kerfið er stöðugt?",
    "3/7", ["6/7", "3/4", "1/7"], "Í lokaðri lykkju er Y/R = F/(1 + FN). Við s = 0 er F = 3 og N = 2, svo hlutfallið er 3/(1 + 6) = 3/7.");
  add(3, "Afturvirkni", "Kerfi með neikvæða einingafturvirkni hefur P(s) = 1/(s + 2) og hlutfallsstýri K. Hvaða K gefur lokaða pólinn −8 s⁻¹?",
    "6", ["4", "8", "10"], "Lokaða fallið er K/(s + 2 + K) og póllinn er −(2 + K). Jafnan 2 + K = 8 gefur K = 6.");

  // Stig 4 og 5. Greina mælingar, bera saman líkön og vinna úr samsettum kröfum.
  add(4, "Kraftajafnvægi", "Vagn með óþekktan massa og gormstuðul er í jafnvægi. Við 12 N aukningu á ytri krafti mælist upphafshröðunin 3 m/s² og ný jafnvægisstaða er 0,06 m frá þeirri fyrri. Hver eru m og k ef einu mótkraftarnir koma frá gormi og seigjudempara?", "m = 4 kg og k = 200 N/m", ["m = 4 kg og k = 0,005 N/m", "m = 36 kg og k = 200 N/m", "m = 0,25 kg og k = 72 N/m"], "Strax eftir þrepið eru færsla og hraði óbreytt, svo m = ΔF/a = 12/3 = 4 kg. Í nýju jafnvægi vegur breyting gormkraftsins upp viðbótarkraftinn og k = ΔF/Δx = 12/0,06 = 200 N/m.");
  add(4, "Kraftajafnvægi", "Gormur og dempari tengja vagn við sömu hreyfanlegu undirstöðu. Við tiltekið augnablik er undirstaðan 0,02 m hægra megin við vagninn miðað við óspenntar stöður. Vagninn fer til hægri á 0,4 m/s en undirstaðan á 0,1 m/s. Hver er nettókrafturinn á vagninn fyrir k = 150 N/m og c = 4 N·s/m?", "1,8 N til hægri", ["4,2 N til hægri", "1,8 N til vinstri", "3,0 N til hægri"], "Gormkrafturinn er 150 · 0,02 = 3 N til hægri. Demparinn vinnur gegn hlutfallshraðanum og gefur 4 · (0,1 − 0,4) = −1,2 N. Samanlagt fást +1,8 N.");
  add(4, "Kraftajafnvægi", "Vagn tengist hreyfanlegri undirstöðu með gormi k₁ = 60 N/m og föstum vegg með gormi k₂ = 40 N/m. Undirstaðan færist varanlega um 5 cm til hægri. Hversu langt færist vagninn þegar sveiflur hafa dáið út?", "3 cm til hægri", ["2 cm til hægri", "5 cm til hægri", "7,5 cm til hægri"], "Í jafnvægi gildir k₁(u − y) − k₂y = 0. Því er y = k₁u/(k₁ + k₂) = 60 · 5/100 = 3 cm.");
  add(4, "Kraftajafnvægi", "Frjáls svörun 3 kg massa með gormi og dempara hefur pólana −2 ± 3j s⁻¹. Hverjir eru stuðlarnir c og k í mx″ + cx′ + kx = 0?", "c = 12 N·s/m og k = 39 N/m", ["c = 6 N·s/m og k = 27 N/m", "c = 12 N·s/m og k = 27 N/m", "c = 4 N·s/m og k = 13 N/m"], "Margliðan fyrir pólana er (s + 2)² + 9 = s² + 4s + 13. Samanburður við s² + (c/m)s + k/m gefur c = 3 · 4 og k = 3 · 13.");
  add(4, "Kraftajafnvægi", "Lóð hangir í gormi og er þegar í jafnvægi í þyngdarsviði. Lóðið er síðan dregið 3 cm niður og því sleppt úr kyrrstöðu. m = 2 kg og k = 80 N/m. Hver er hröðunin strax við sleppingu?", "1,2 m/s² upp", ["1,2 m/s² niður", "8,61 m/s² niður", "2,4 m/s² upp"], "Upphaflega gormteygjan vegur upp þyngdina. Viðbótarteygjan gefur nettókraftinn 80 · 0,03 = 2,4 N upp. Hröðunin upp er því 2,4/2 = 1,2 m/s².");

  add(4, "Laplace og fyrsta stigs svörun", "Kerfið 4y′ + y = 3u er í jafnvægi við u = 2. Inntakið hækkar svo í 4. Hvaða fall lýsir y(t) frá breytingunni?", "y(t) = 12 − 6e^(−t/4)", ["y(t) = 12(1 − e^(−t/4))", "y(t) = 6 + 6e^(−t/4)", "y(t) = 12 − 6e^(−4t)"], "Upphafsgildið er 3 · 2 = 6 og lokagildið 3 · 4 = 12. Með τ = 4 s fæst y(t) = 12 + (6 − 12)e^(−t/4).");
  add(4, "Laplace og fyrsta stigs svörun", "Fyrir t ≥ 0 gildir 2y′ + 3y = 0 og y(0) = 4. Hvert er Y(s) þegar tekið er tillit til upphafsgildisins?", "8/(2s + 3)", ["4/(2s + 3)", "0", "8s/(2s + 3)"], "Laplace-vörpunin gefur 2(sY − 4) + 3Y = 0. Við fáum (2s + 3)Y = 8 þótt inntakið eftir t = 0 sé núll.");
  add(4, "Laplace og fyrsta stigs svörun", "Nemi með G(s) = 1/(3s + 1) fylgir hitastigi sem eykst jafnt um 2 °C á sekúndu. Hversu mikið er mæligildið á eftir raunhitanum eftir langan tíma?", "6 °C", ["2 °C", "3 °C", "0 °C"], "Þegar ferlarnir hafa sama halla er y′ = 2 °C/s. Jafnan 3y′ + y = u gefur þá u − y = 3 · 2 = 6 °C.");
  add(4, "Laplace og fyrsta stigs svörun", "Tvö eins fyrsta stigs kerfi, hvort með G(s) = 1/(2s + 1), eru raðtengd og í hvíld. Hvert er y(t) eftir einingarþrep inn á fyrra kerfið?", "1 − (1 + t/2)e^(−t/2)", ["1 − e^(−t/4)", "1 − (1 + 2t)e^(−2t)", "(1 − e^(−t/2))²"], "Heildarfallið er 1/(2s + 1)² og Y(s) = 1/[s(2s + 1)²]. Tvöfaldi póllinn −1/2 gefur bæði e^(−t/2) og t·e^(−t/2) í svöruninni.");
  add(4, "Laplace og fyrsta stigs svörun", "Línulegt fyrsta stigs kerfi tekur við þrepi við t = 0. Frávik úttaks frá nýju lokagildi er 8 einingar við t = 2 s og 2 einingar við t = 8 s. Hver er tímastuðullinn?", "4,33 s", ["1,50 s", "3,00 s", "8,66 s"], "Frávikshlutfallið yfir 6 s er 2/8 = e^(−6/τ). Því er τ = 6/ln(4) ≈ 4,33 s.");

  add(4, "Annars stigs svörun", "Staðlað annars stigs kerfi án núllstöðva hefur G(s) = 10/(s² + 2s + 10). Hvenær kemur fyrsti toppur í einingarþrepssvörun frá hvíld?", "1,05 s", ["0,99 s", "2,09 s", "3,14 s"], "Nefnarinn er (s + 1)² + 3². Deyfða horntíðnin er því 3 rad/s og topptíminn er π/3 ≈ 1,05 s.");
  add(4, "Annars stigs svörun", "Staðlað annars stigs kerfi fer úr núlli í lokagildið 8 við þrep. Hlutfallslegt yfirskot er 16,3%. Hvaða toppgildi og deyfingarhlutfall fara saman?", "Toppgildi ≈ 9,30 og ζ ≈ 0,50", ["Toppgildi ≈ 8,16 og ζ ≈ 0,50", "Toppgildi ≈ 9,30 og ζ ≈ 0,16", "Toppgildi ≈ 6,70 og ζ ≈ 0,84"], "Toppgildið er 8 · 1,163 ≈ 9,30. Þegar ζ = 0,5 gefur formúlan exp(−πζ/√(1 − ζ²)) ≈ 0,163.");
  add(4, "Annars stigs svörun", "Sveiflukennd svörun hefur pólana −0,8 ± 2,4j s⁻¹. Hverjir eru tímastuðull hjúpsins og áætlaður 2% jafnvægistími samkvæmt fjögurra tímastuðla reglunni?", "1,25 s og 5,0 s", ["0,42 s og 1,67 s", "0,8 s og 3,2 s", "2,4 s og 9,6 s"], "Hjúpurinn inniheldur e^(−0,8t) og τ = 1/0,8 = 1,25 s. Fjögurra tímastuðla nálgunin gefur 4τ = 5 s.");
  add(4, "Annars stigs svörun", "Fyrir kerfi G(s) = b/(s² + 6s + 25) hækkar inntakið úr 0 í 4. Úttakið endar í 2. Finndu b og deyfða horntíðni.", "b = 12,5 og ωd = 4 rad/s", ["b = 50 og ωd = 5 rad/s", "b = 12,5 og ωd = 5 rad/s", "b = 0,5 og ωd = 4 rad/s"], "Lokagildið er 4b/25 = 2, svo b = 12,5. Nefnarinn er (s + 3)² + 16, sem gefur ωd = 4 rad/s.");
  add(4, "Annars stigs svörun", "Tvö stöðug, staðluð annars stigs kerfi án núllstöðva hafa sama deyfingarhlutfall 0,4. Ódeyfð eigintíðni seinna kerfisins er þreföld eigintíðni hins. Hvernig breytast topptími og hlutfallslegt yfirskot frá hvíld?", "Topptími verður þriðjungur og hlutfallslegt yfirskot helst eins.", ["Topptími helst eins og yfirskot þrefaldast.", "Topptími þrefaldast og yfirskot helst eins.", "Bæði topptími og yfirskot verða þriðjungur."], "ωd = ωₙ√(1 − ζ²) þrefaldast, svo tp = π/ωd verður þriðjungur. Hlutfallslegt yfirskot ræðst eingöngu af ζ í þessu staðlaða líkani.");

  add(4, "Vatnstankur", "Tankur hefur A = 0,40 m² og qút = h/R með R = 900 s/m². Í jafnvægi er innrennslið 1 L/s. Það minnkar í 0,5 L/s. Hver er hæðin einum tímastuðli síðar?", "Um 0,616 m", ["Um 0,284 m", "Um 0,735 m", "Um 0,450 m"], "Fyrra jafnvægið er 900 · 0,001 = 0,90 m og hið nýja 0,45 m. Eftir einn tímastuðul er h = 0,45 + (0,90 − 0,45)e⁻¹ ≈ 0,616 m.");
  add(4, "Vatnstankur", "Í tanki með fast þversnið er qút í beinu hlutfalli við h og ekkert innrennsli. Fyrstu 50% vatnsins renna út á 4 mínútum. Hvenær eru aðeins 12,5% upphafsrúmmálsins eftir?", "Eftir 12 mínútur", ["Eftir 7 mínútur", "Eftir 8 mínútur", "Eftir 16 mínútur"], "Þar sem h og rúmmál eru í sama hlutfalli helmingast rúmmálið á 4 mínútna fresti. Hlutfallið 0,125 = (1/2)³ næst eftir þrjár helminganir.");
  add(4, "Vatnstankur", "Tvær útstreymisleiðir úr sama tanki hafa viðnám R₁ = 600 og R₂ = 1200 s/m². Í báðum gildir qi = h/Ri. Hver verður tímastuðull tæmingar ef A = 0,30 m²?", "120 s", ["540 s", "180 s", "360 s"], "Heildarflæðið er h(1/600 + 1/1200) = h/400. Því er jafngildisviðnámið 400 s/m² og τ = AR = 0,30 · 400 = 120 s.");
  add(4, "Vatnstankur", "Vatn rennur um smátúrbínu á 3 L/s. Fallhæð frá yfirborði að útrás er 8 m og töp í rörum samsvara 2 m. Nýtni túrbínunnar er 70%. Hve mikið nýtilegt afl fæst? Notaðu ρ = 1000 kg/m³ og g = 9,81 m/s².", "Um 124 W", ["Um 177 W", "Um 165 W", "Um 12,4 W"], "Nýtileg fallhæð er 8 − 2 = 6 m. Pút = ηρgqH = 0,70 · 1000 · 9,81 · 0,003 · 6 ≈ 124 W.");
  add(4, "Vatnstankur", "Mæling á jafnvægispunkti gefur h = 0,60 m við q = 0,5 L/s. Eftir lítið flæðisþrep mælist tímastuðullinn 300 s. Gert er ráð fyrir línulegu lokaviðnámi og föstu þversniði. Hvert er þversnið tanksins?", "0,25 m²", ["0,40 m²", "2,5 m²", "4,0 m²"], "R = h/q = 0,60/0,0005 = 1200 s/m². Með τ = AR fæst A = 300/1200 = 0,25 m².");

  add(4, "Afturvirkni", "Í neikvæðri einingafturvirkni er P(s) = 3/(2s + 1) og C = 2. Óskgildið hækkar varanlega um 7. Um hve mikið hækkar úttakið í jafnvægi?", "6 einingar", ["7 einingar", "1 einingu", "42 einingar"], "Stöðumögnun framrásar er 2 · 3 = 6. Lokaða mögnunin er 6/(1 + 6) = 6/7, svo lokabreyting úttaks er 7 · 6/7 = 6.");
  add(4, "Afturvirkni", "Ferlismögnun er P(0) = 3 og P-stýrir hefur K = 4 í stöðugri neikvæðri einingafturvirkni. Truflun upp á 2 bætist við stýriboðið rétt á undan ferlinu. Um hve mikið breytist úttakið í jafnvægi við fast óskgildi?", "6/13 einingar", ["2/13 einingar", "24/13 einingar", "6 einingar"], "Fyrir truflun við inntak ferlisins er Δy = P(Δd − KΔy). Því fæst Δy = PΔd/(1 + KP) = 3 · 2/13.");
  add(4, "Afturvirkni", "Stöðug lykkja notar e = r − 2y og hefur framrásarmögnunina y/e = 3 í jafnvægi. Ef r = 7, hver eru raunúttakið y og mælimerkið 2y?", "y = 3 og mælimerkið er 6", ["y = 6 og mælimerkið er 12", "y = 1 og mælimerkið er 2", "y = 3,5 og mælimerkið er 7"], "Setjum y = 3(7 − 2y). Þá er 7y = 21, sem gefur y = 3 og mælimerkið 2y = 6.");
  add(4, "Afturvirkni", "Ferli P(s) = 1/(5s + 1) er í neikvæðri einingafturvirkni með P-stýri K. Hvaða K gefur lokaða tímastuðulinn 0,5 s og hver er þá stöðumögnunin frá óskgildi?", "K = 9 og stöðumögnun 0,90", ["K = 10 og stöðumögnun 1,00", "K = 9 og stöðumögnun 0,10", "K = 4 og stöðumögnun 0,80"], "Lokaða fallið er K/(5s + 1 + K). Úr 5/(1 + K) = 0,5 fæst K = 9. Stöðumögnunin er 9/(1 + 9) = 0,90.");
  add(4, "Afturvirkni", "Fyrir P(s) = 2/(s + 3), K = 3 og neikvæða einingafturvirkni er óskgildinu breytt úr 0 í 6. Hvaða skekkja stendur eftir og hver er lokaði póllinn?", "Skekkja 2 og póll −9 s⁻¹", ["Skekkja 0 og póll −9 s⁻¹", "Skekkja 4 og póll −6 s⁻¹", "Skekkja 2 og póll −3 s⁻¹"], "Lokaða fallið er 6/(s + 9). Lokagildi úttaks er 6 · 6/9 = 4 og skekkja 6 − 4 = 2. Rót nefnarans er −9 s⁻¹.");

  add(5, "Kraftajafnvægi", "Massi m tengist hreyfanlegri undirstöðu bæði með gormi k og dempara c. Algerar færslur eru y fyrir massann og u fyrir undirstöðuna. Ef z = y − u er færslan sem nemi mælir, hvaða jafna gildir fyrir z?", "mz″ + cz′ + kz = −mu″", ["mz″ + cz′ + kz = ku", "mz″ + cz′ + kz = cu′", "mz″ + cz′ + kz = mu″"], "Kraftarnir á massann gefa my″ = −cz′ − kz. Þar sem y″ = z″ + u″ færist liðurinn mu″ yfir á hægri hlið með mínusmerki.");
  add(5, "Kraftajafnvægi", "Massi með gormi og dempara hefur tilfærslumögnun 0,025 m/N gagnvart föstum krafti. Frjálsa svörunin er í hlutfalli við e^(−2t) sin(4t). Hvaða þrennd passar við gögnin?", "m = 2 kg, c = 8 N·s/m, k = 40 N/m", ["m = 2,5 kg, c = 10 N·s/m, k = 40 N/m", "m = 2 kg, c = 4 N·s/m, k = 40 N/m", "m = 1 kg, c = 4 N·s/m, k = 20 N/m"], "Stöðumögnunin er 1/k og gefur k = 40. Pólarnir −2 ± 4j gefa s² + 4s + 20, svo k/m = 20 og c/m = 4. Þá fást m = 2 og c = 8.");
  add(5, "Kraftajafnvægi", "Tveir gormar með stuðlana 100 og 300 N/m eru í röð milli 3 kg massa og veggjar. Sá hnútur sem tengir gormana er massalaus. Dempari tengir massann beint við vegginn. Hvaða demparastuðull gefur markdeyfingu?", "30 N·s/m", ["60 N·s/m", "Um 69,3 N·s/m", "15 N·s/m"], "Í röð er sami kraftur í báðum gormum og teygjurnar leggjast saman. k = 1/(1/100 + 1/300) = 75 N/m. Markdeyfing fæst með c = 2√(mk) = 2√225 = 30.");
  add(5, "Kraftajafnvægi", "Massi tengist hreyfanlegum festipunkti u með gormi k og dempara c í hliðtengingu. Gormur k₀ tengir sama massa við fastan vegg. Hvert er Y/U þegar upphafsskilyrðin eru núll?", "(cs + k)/(ms² + cs + k + k₀)", ["k/(ms² + cs + k + k₀)", "(cs + k + k₀)/(ms² + cs + k)", "(cs + k)/(ms² + cs + k − k₀)"], "Kraftajafnvægið er my″ = k(u − y) + c(u′ − y′) − k₀y. Hópun eftir Y og U skýrir bæði liðinn cs í teljaranum og summuna k + k₀ í nefnaranum.");
  add(5, "Kraftajafnvægi", "Vagn með massa 2 kg, demparastuðul 4 N·s/m og gormstuðul 8 N/m er kyrr 0,05 m hægra megin við óspennta stöðu. Við t = 0 er ytri kraftur stilltur á fast 0,4 N til hægri. Hvaða hreyfing fylgir þegar engir aðrir láréttir kraftar verka?", "Vagninn helst kyrr í 0,05 m.", ["Vagninn sveiflast um 0,05 m með minnkandi útslagi.", "Vagninn fer einhalla að 0,10 m.", "Vagninn fer fyrst til vinstri og endar í 0 m."], "Nýja jafnvægið er F/k = 0,4/8 = 0,05 m. Þar er upphafshraðinn núll og heildarkrafturinn núll. Báðar upphafsstærðir falla því að kyrrri lausn, þótt kerfið geti annars sveiflast.");

  add(5, "Laplace og fyrsta stigs svörun", "Kerfi með G(s) = 2/(3s + 1) er í hvíld. Inntakið er 1 frá t = 0 til t = 3 s og síðan 0. Hvert er y(6 s)?", "Um 0,465", ["Um 1,73", "Um 0,736", "Um 1,26"], "Við 3 s er y = 2(1 − e⁻¹). Næstu 3 s rennur úttakið að núlli yfir einn tímastuðul, svo y(6) = 2(1 − e⁻¹)e⁻¹ ≈ 0,465.");
  add(5, "Laplace og fyrsta stigs svörun", "Á þrepssvörun fyrsta stigs kerfis mælast y(0) = 2, y(3) = 6 og y(6) = 8. Lokagildið er óþekkt. Hvaða lokagildi og tímastuðull samræmast öllum þremur mælingunum?", "Lokagildi 10 og τ ≈ 4,33 s", ["Lokagildi 8 og τ ≈ 3,00 s", "Lokagildi 10 og τ ≈ 2,08 s", "Lokagildi 12 og τ ≈ 4,33 s"], "Yfir tvö jafnlöng bil breytist úttakið fyrst um 4 og síðan um 2. Hlutfallið 1/2 = e^(−3/τ) gefur τ = 3/ln 2. Öll aukningin er rúmfræðilega summan 4 + 2 + 1 + … = 8 og lokagildið 2 + 8 = 10.");
  add(5, "Laplace og fyrsta stigs svörun", "Fyrsta stigs nemi með einingarmögnun og τ = 2 s byrjar við 10 °C í jafnvægi. Hiti umhverfisins byrjar að hækka með föstum halla 0,5 °C/s. Hver verður munurinn umhverfishiti mínus mæligildi eftir 4 s?", "Um 0,865 °C", ["Um 0,135 °C", "Nákvæmlega 1,00 °C", "Um 1,73 °C"], "Fyrir e = u − y fæst τe′ + e = τu′ = 1 °C, með e(0) = 0. Eftir tvo tímastuðla er e = 1 · (1 − e⁻²) ≈ 0,865 °C.");
  add(5, "Laplace og fyrsta stigs svörun", "Mælt er fyrsta stigs kerfi með hreinni töf. Eftir einingarþrep frá hvíld er lokagildið 4. Fyrsta breyting mælist við 2 s og úttakið nær 63,2% af lokabreytingunni við 7 s. Hvaða G(s) passar best?", "4e^(−2s)/(5s + 1)", ["4e^(−2s)/(7s + 1)", "4e^(−5s)/(2s + 1)", "0,25e^(−2s)/(5s + 1)"], "Stöðumögnunin er 4. Fyrstu 2 s eru hrein töf. Eftir að svörunin hefst líða 7 − 2 = 5 s að 63,2% viðmiðinu, svo τ = 5 s.");
  add(5, "Laplace og fyrsta stigs svörun", "Tvö fyrsta stigs kerfi með tímastuðlana 1 s og 3 s eru raðtengd, hvort með einingarmögnun. Þau byrja í hvíld. Hvaða þrepssvörun fæst með stofnbrotaþáttun á Y(s) = 1/[s(s + 1)(3s + 1)]?", "1 + 0,5e^(−t) − 1,5e^(−t/3)", ["1 − 0,5e^(−t) − 0,5e^(−t/3)", "1 − 1,5e^(−t) + 0,5e^(−t/3)", "1 + 0,5e^(−3t) − 1,5e^(−t)"], "Stofnbrotaþáttun gefur 1/s + 0,5/(s + 1) − 1,5/(s + 1/3). Andhverf vörpun gefur réttu veldisliðina. Bæði y(0) og upphafshallinn eru núll eins og raðtengingin krefst.");

  add(5, "Annars stigs svörun", "Fyrsti toppur einingarþrepssvörunar staðlaðs annars stigs kerfis kemur við π/3 s og hlutfallslegt yfirskot er e^(−π/3). Hvaða nefnari, með stuðulinn 1 við s², samræmist hvoru tveggja?", "s² + 2s + 10", ["s² + 6s + 10", "s² + 2s + 9", "s² + 3s + 10"], "Úr tp = π/ωd fæst ωd = 3. Þar sem Mp = exp(−σπ/ωd) fæst σ = 1. Nefnarinn er (s + σ)² + ωd² = s² + 2s + 10.");
  add(5, "Annars stigs svörun", "Tvö jákvæð toppfrávik frá jafnvægi, hvort strax á eftir hinu, eru 4 mm og 1 mm með 2 s millibili. Svörunin er frjáls sveifla í línulegu annars stigs kerfi. Hvaða pólar samræmast mælingunni?", "−0,693 ± 3,142j s⁻¹", ["−1,386 ± 1,571j s⁻¹", "−0,693 ± 1,571j s⁻¹", "−0,250 ± 3,142j s⁻¹"], "Milli tveggja jákvæðra toppa líður heil sveifla. Því er ωd = 2π/2 = π. Hjúpurinn minnkar samkvæmt e^(−2σ) = 1/4, svo σ = ln(4)/2 ≈ 0,693.");
  add(5, "Annars stigs svörun", "G₁(s) = 4/(s² + 2s + 4) og G₂(s) = (4 − s)/(s² + 2s + 4) byrja bæði í hvíld. Hvað má segja um einingarþrepssvörun G₂ miðað við G₁?", "Sama lokagildi, en G₂ byrjar á að fara í neikvæða átt.", ["Sama lokagildi og sami upphafshalli vegna sömu póla.", "G₂ hefur neikvætt lokagildi vegna mínusmerkisins við s.", "G₂ er óstöðugt vegna jákvæðrar núllstöðvar."], "Bæði föll gefa G(0) = 1 og eru stöðug. Upphafshalli þrepssvörunar er lim(s→∞) sG(s), sem gefur −1 fyrir G₂ og 0 fyrir G₁. Núllstöðin við s = 4 veldur öfugri upphafssvörun.");
  add(5, "Annars stigs svörun", "Kerfi í hvíld á að hafa 2% jafnvægistíma nálægt 2 s samkvæmt reglunni ts ≈ 4/(ζωₙ), og deyfðu horntíðnina 4 rad/s. Hvaða nefnari lýsir þessu staðlaða annars stigs kerfi?", "s² + 4s + 20", ["s² + 2s + 16", "s² + 4s + 16", "s² + 8s + 20"], "Reglan gefur ζωₙ = 4/2 = 2. Pólarnir eiga því að vera −2 ± 4j. Margföldun þáttanna gefur (s + 2)² + 16 = s² + 4s + 20.");
  add(5, "Annars stigs svörun", "Kerfi lýtur y″ + 2y′ + 5y = 0 eftir að inntak er tekið af. Við t = 0 gildir y = 1 og y′ = 0. Hvaða fall fullnægir bæði jöfnunni og upphafsskilyrðunum?", "e^(−t)[cos(2t) + 0,5 sin(2t)]", ["e^(−t)cos(2t)", "e^(−t)[cos(2t) − 0,5 sin(2t)]", "e^(−2t)[cos(t) + 2 sin(t)]"], "Pólarnir eru −1 ± 2j. Setjum y = e^(−t)[A cos(2t) + B sin(2t)]. Þá er y(0) = A = 1 og y′(0) = −A + 2B = 0, svo B = 0,5.");

  add(5, "Vatnstankur", "Tveir tankar hafa hvor um sig þversniðið 1 m². Milli þeirra er q₁₂ = (h₁ − h₂)/2 og úr þeim seinni er qút = h₂/2 (SI-einingar). Innrennsli q fer í fyrri tankinn. Hvert er H₂(s)/Q(s) fyrir frávik frá jafnvægi?", "2/(4s² + 6s + 1)", ["2/(4s² + 4s + 1)", "1/(4s² + 6s + 1)", "2/(2s + 1)"], "Rúmmálsjöfnur tankanna gefa (s + 0,5)H₁ − 0,5H₂ = Q og −0,5H₁ + (s + 1)H₂ = 0. Við eyðingu H₁ fæst H₂/Q = 0,5/(s² + 1,5s + 0,25), jafngilt rétta svarinu.");
  add(5, "Vatnstankur", "Úr tanki rennur qút = k√h. Við h₀ = 1 m mælist stöðugt útflæði 2 L/s og þversnið tanksins er 0,50 m². Hvaða tímastuðul gefur línulegt líkan fyrir litlar breytingar um þennan punkt?", "500 s", ["250 s", "125 s", "1000 s"], "Hallinn dqút/dh = q₀/(2h₀) er 0,001 m²/s. Línulegt efnisjafnvægi gefur τ = A/(dqút/dh) = 0,50/0,001 = 500 s.");
  add(5, "Vatnstankur", "Tankur hefur qút = h/R og þversniðið A(h) = a·h. Innrennsli er lokað við hæðina h₀. Hversu langan tíma tekur að lækka hæðina úr h₀ í h₀/2 samkvæmt þessu líkani?", "aRh₀/2", ["aRh₀ ln(2)", "aRh₀²/2", "aR ln(2)"], "Fyrir h > 0 gefur A(h)h′ = −h/R jöfnuna ahh′ = −h/R. Þá er h′ = −1/(aR) og hæðin lækkar línulega. Lækkun um h₀/2 tekur því aRh₀/2.");
  add(5, "Vatnstankur", "Túrbína fær vatn með 6 m heildarfallhæð. Við flæði q tapast fallhæðin 200q í aðrennslisröri (q í m³/s). Nýtni er föst. Hvaða flæði hámarkar afl túrbínunnar og hver er þá nýtileg fallhæð?", "q = 0,015 m³/s og nýtileg fallhæð 3 m", ["q = 0,030 m³/s og nýtileg fallhæð 0 m", "q = 0,010 m³/s og nýtileg fallhæð 4 m", "q = 0,020 m³/s og nýtileg fallhæð 2 m"], "Aflið er í hlutfalli við q(6 − 200q). Afleiðan er 6 − 400q og er núll við q = 0,015. Þar er fallhæðin 6 − 200 · 0,015 = 3 m og önnur afleiða neikvæð.");
  add(5, "Vatnstankur", "Línulegur tankur með τ = 60 s og R = 1000 s/m² er í jafnvægi við 1 L/s innrennsli. Flæðið er aukið í 2 L/s í nákvæmlega 60 s og síðan fært aftur í 1 L/s. Hve löngu eftir lækkun flæðisins er hæðin komin niður í 1,10 m?", "Um 111 s", ["Um 38 s", "Um 60 s", "Um 138 s"], "Hæðin við lækkun flæðisins er 1 + (1 − e⁻¹) ≈ 1,632 m. Frávikið frá 1 m fellur þá samkvæmt 0,632e^(−t/60) = 0,10. Það gefur t = 60 ln(0,632/0,10) ≈ 111 s.");

  add(5, "Afturvirkni", "Neikvæð einingafturvirkni hefur P(s) = 2/(s + 3) og C = K > 0. Krafist er lokaðs tímastuðuls ≤ 0,10 s og varanlegrar skekkju ≤ 20% af óskgildisþrepi. Hvert er minnsta leyfilega K?", "6", ["3,5", "4,5", "7,5"], "Tímakrafan gefur 1/(3 + 2K) ≤ 0,10 og því K ≥ 3,5. Skekkjuhlutfallið er 3/(3 + 2K) ≤ 0,20, svo K ≥ 6. Báðar kröfur gilda samtímis.");
  add(5, "Afturvirkni", "Þú mælir lokað fall T(s) = 6/(s + 8) í neikvæðri einingafturvirkni með C = 3. Hvert er ferlisfallið P(s), að því gefnu að líkanið sé rétt?", "2/(s + 2)", ["2/(s + 8)", "6/(s + 2)", "2/(s + 14)"], "Úr T = CP/(1 + CP) fæst P = T/[C(1 − T)]. Hér er 1 − T = (s + 2)/(s + 8), sem gefur P = 6/[3(s + 2)].");
  add(5, "Afturvirkni", "Kerfi í neikvæðri einingafturvirkni hefur C = 2 og P(s) = 1/s. Inntak ferlisins er u + d þar sem u = 2(r − y). Óskgildi helst 5 en stöðug truflun d = 1 bætist við. Hvaða jafnvægi næst?", "y = 5,5 og u = −1", ["y = 5 og u = 0", "y = 4,5 og u = 1", "y = 6 og u = −2"], "Þar sem y′ = u + d verður u = −1 að gilda í jafnvægi. Úr 2(5 − y) = −1 fæst y = 5,5. Jafnvægið er stöðugt því lokaði póllinn er −2.");
  add(5, "Afturvirkni", "Stöðug afturvirk lykkja hefur P(0) = 2, K = 4 og neminn sýnir y + 0,5. Stýringin sér skekkjuna r − (y + 0,5). Ef r = 5, hvað verða raunúttakið og skekkjan sem stýringin sér í jafnvægi?", "y = 4 og skekkjan sem stýringin sér er 0,5", ["y = 4,5 og skekkjan sem stýringin sér er 0", "y = 4 og skekkjan sem stýringin sér er 1", "y = 40/9 og skekkjan sem stýringin sér er 5/9"], "Í jafnvægi gildir y = 8(5 − y − 0,5), svo 9y = 36. Neminn sýnir þá 4,5 og stýringin sér skekkju 5 − 4,5 = 0,5.");
  add(5, "Afturvirkni", "P-stýrir K, ferli P(s) = 1/(s + 1) og nemi N(s) = 1/(2s + 1) mynda neikvæða lykkju. Hvaða K > 0 gefur nákvæmlega markdeyft lokað kerfi frá óskgildi til úttaks?", "K = 1/8", ["K = 1/4", "K = 1/2", "K = 1"], "Nefnarinn er (s + 1)(2s + 1) + K = 2s² + 3s + 1 + K. Markdeyfing krefst tvöfaldrar raunrótar, svo aðgreinirinn 9 − 8(1 + K) verður núll. Því er K = 1/8.");

  return bank;
})();
