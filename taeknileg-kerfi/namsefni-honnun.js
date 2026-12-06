const namsefniHonnun = (() => {
  const entries = {};
  function set(group, rows) {
    rows.forEach(([note, ...refs], index) => {
      entries[`honnun-${group}-${index + 1}`] = { note, refs };
    });
  }

  const range = ["book", 112, "Kafli 15.2 · Val á nemum"];
  const sensors = ["book", 113, "Kafli 15.2 · Val á nemum"];
  const delay = ["book", 70, "Kafli 10.2 · Með aðstoð Laplace vörpunar"];
  const firstOrder = ["book", 89, "Kafli 12.2 · Kerfi fyrstu gerðar"];
  const stepTime = ["book", 90, "Kafli 12.2 · Kerfi fyrstu gerðar"];
  const secondOrder = ["book", 91, "Kafli 12.3 · Kerfi annarrar gerðar"];
  const poles = ["book", 92, "Kafli 12.3 · Kerfi annarrar gerðar"];
  const motorCircuit = ["book", 119, "Kafli 16.2 · Hefðbundnir jafnstraumshreyflar"];
  const motorTorque = ["book", 120, "Kafli 16.2 · Hefðbundnir jafnstraumshreyflar"];
  const motorPower = ["book", 121, "Kafli 16.2 · Hefðbundnir jafnstraumshreyflar"];
  const gears = ["book", 123, "Kafli 16.2 · Hefðbundnir jafnstraumshreyflar"];
  const feedback = ["book", 130, "Kafli 17 · Sjálfvirk stýrikerfi"];
  const phase = ["book", 132, "Kafli 17.1 · Stöðugleiki"];
  const crossover = ["book", 133, "Kafli 17.1 · Stöðugleiki"];
  const measuredError = ["book", 133, "Kafli 17.2 · Skekkja í jafnvægisstöðu"];
  const finalError = ["book", 134, "Kafli 17.2 · Skekkja í jafnvægisstöðu"];
  const inputStep = ["book", 135, "Kafli 17.2 · Skekkja í jafnvægisstöðu"];
  const speed = ["book", 135, "Kafli 17.3 · Hraði svörunar"];
  const disturbance = ["book", 137, "Kafli 17.4 · Deyfing truflana"];
  const variation = ["book", 138, "Kafli 17.5 · Næmni gagnvart breytileika í einingum"];
  const pControl = ["book", 147, "Kafli 18.1 · P stýring"];
  const piControl = ["book", 148, "Kafli 18.2 · PI stýring"];
  const integral = ["book", 149, "Kafli 18.2 · PI stýring"];
  const calibration = ["honnun", 2, "Spurning 1 (b) · Útspenna nema A"];
  const linearity = ["honnun", 2, "Spurning 1 (c) · Frávik frá línuleika"];
  const chooseSensor = ["honnun", 2, "Spurning 1 (d) · Samanburður nemanna"];
  const stall = ["honnun", 4, "Spurning 2 (a) · Hámarksstraumur, upphafsvægi og lausagangshraði"];
  const peak = ["honnun", 4, "Spurning 2 (b) · Hámarksafl"];
  const efficiency = ["honnun", 5, "Spurning 2 (c) · Straumur, vægi, afl og nýtni við 500 RPM"];
  const load = ["honnun", 5, "Spurning 2 (d) · Áhrif aukins álags"];
  const paths = ["honnun", 7, "Spurning 3 (a) · Yfirfærsluföll og áhrif truflunar"];
  const wear = ["honnun", 8, "Spurning 3 (b) · Áhrif slits í blöndunarloka"];
  const measurement = ["honnun", 8, "Spurning 3 (c) · Áhrif afturvirkni og rangrar mælingar"];
  const compareSpeed = ["honnun", 10, "Spurning 4 (a) · Hraði svörunar"];
  const comparePhase = ["honnun", 10, "Spurning 4 (b) · Fasaöryggi"];
  const compareError = ["honnun", 10, "Spurning 4 (c) · Skekkja í jafnvægi"];

  set("nemi-grunnur", [
    ["Spönnin er lengd hitabilsins sem neminn nær yfir. Sama regla gildir ef neðri mörkin eru undir frostmarki.", range, linearity],
    ["Á beinni kvörðunarlínu gefa jafn stór hitaskref jafn stór spennuskref. Hálf hitaspönn samsvarar því hálfri spennuspönn.", calibration],
    ["Næmnin segir hve mörg volt bætast við fyrir hverja viðbótargráðu. Einingin V/°C segir hvor breytingin fer í teljarann.", sensors, chooseSensor],
    ["Í töflu 12.1 má sjá hversu stór hluti þrepsins kemur fram eftir einn, tvo og þrjá tímastuðla. Styttri tímastuðull gefur sama hlutfall fyrr.", stepTime],
    ["Jákvætt frávik merkir að punkturinn liggur ofan við kvörðunarlínuna. Til að finna mesta línuleikafrávik þyrfti að bera saman stærð frávikanna á öllu sviðinu.", sensors],
  ]);

  set("hreyfill-grunnur", [
    ["Á mynd 16.4 er spanspennan sýnd sem spennulind í akkerisrásinni. Þegar hraðinn eykst verður minni hluti aðveituspennunnar eftir yfir viðnáminu.", motorCircuit, efficiency],
    ["Mótspennan ræðst af hreyfingu snúðsins. Við kyrrstöðu liggur öll aðveituspennan yfir viðnáminu í einfaldaða líkaninu.", stall],
    ["Vægisstuðullinn segir hve mikið vægi fæst fyrir hvert amper. Þegar hann er margfaldaður með straumnum styttast amperin út og einingin N·m stendur eftir.", motorTorque],
    ["Á línuriti af vægi á móti straumi er vægisstuðullinn halli beinnar línu gegnum upphafspunktinn. Sama hlutfallsbreyting kemur því fram á báðum ásum.", motorTorque],
    ["Straumurinn ræðst af spennunni sem er eftir þegar mótspennan hefur verið dregin frá aðveituspennunni. Sú spenna liggur yfir viðnámi vafningsins.", motorCircuit, efficiency],
  ]);

  set("lykkja-grunnur", [
    ["Fylgdu formerkjunum inn í samanburðarpunktinn á mynd 17.1. Jákvæð skekkja í þessu hitakerfi merkir að óskað er eftir meiri hita.", feedback],
    ["Settu óskhitann fastan á blokkritinu og fylgdu áhrifum kalda loftsins til herbergisins. Skekkjan sem þá myndast fær stýrinn til að bregðast við.", disturbance, paths],
    ["Neikvæða afturvirknin ræður formerki hitamælingarinnar og jákvæði P-styrkurinn margfaldar skekkjuna. Þannig vinnur viðbragðið gegn kólnuninni.", feedback, pControl],
    ["Prófaðu að rekja leið frá mælingu herbergishitans að afli hitarans. Ef breyting á mælingunni getur ekki breytt aflinu er lykkjan opin.", feedback],
    ["Á mynd 17.1 kemur y út úr kerfinu og fer síðan inn í nemann. Í herberginu er y raunhitinn en spennan eða talan frá nemanum er mæling á honum.", feedback],
  ]);

  set("styrir-grunnur", [
    ["P-styrkurinn segir hversu mikið boðið breytist fyrir hverja einingu af skekkju. Tvöföldun skekkjunnar við sama styrk tvöfaldar boðið.", pControl],
    ["Í yfirfærslufalli PI-stýris birtist heildunin sem liður með s í nefnara. Í tíma safnar hann saman flatarmálinu undir ferli skekkjunnar.", piControl],
    ["Við fasta jákvæða skekkju bætist sama flatarmál við heildið á hverri sekúndu. Halli heildisboðsins verður því fastur og jákvæður.", piControl],
    ["Þegar skekkjan hverfur hættir heildisboðið að breytast. Það getur þannig haldið uppi því afli sem þarf til að vinna gegn föstu álagi.", integral],
    ["Lestu stöðuskekkjuna sem lóðrétt bil milli óskgildis og mæliferils langt eftir breytinguna, þegar svipula svörunin er gengin yfir.", finalError, compareError],
  ]);

  set("afl-grunnur", [
    ["Finndu aflið rafmagnsmegin á tengjum hreyfilsins með spennu og straumi frá sömu tengjum. Þannig er inntaksaflið reiknað í lausn könnunarinnar.", efficiency],
    ["Vægið segir til um vinnu á hvern radíana og hornhraðinn um radíana á sekúndu. Margfeldið gefur því vinnu á sekúndu.", motorPower, efficiency],
    ["Hugsaðu um hvert 100 J sem koma inn. Ef 80 J skila sér sem vélræn vinna er hlutfallið 0,8 og afgangurinn fer í töp.", efficiency],
    ["Eitt watt samsvarar einu júli sem tapast eða flyst á hverri sekúndu. Við fast tapafl fæst töpuð orka með því að margfalda með tímanum.", ["book", 40, "Kafli 6 · Rafrásir"], efficiency],
    ["Til að skila vinnu á öxli þarf vægið að færa öxulinn um horn. Kyrrstæður öxull skilar því engu vélrænu afli þótt straumur renni um vafninginn.", motorPower, stall],
  ]);

  set("nemi-kvordun", [
    ["Notaðu spennumuninn milli kvörðunarpunktanna og samsvarandi hitamun. Föst hliðrun á allri kvörðunarlínunni fellur út þegar mismunurinn er tekinn.", sensors, calibration],
    ["Byrjaðu á þekktum kvörðunarpunkti og færðu þig þaðan að 0 °C með hallatölu línunnar. Spennan við 0 °C ræðst af staðsetningu línunnar.", calibration, sensors],
    ["Í öfugri kvörðun er fyrst dregin frá spennan sem samsvarar 0 °C. Spennubreytingunni sem eftir stendur er síðan deilt með næmninni í V/°C.", calibration, sensors],
    ["Reiknaðu lengd hitasviðsins áður en þú tekur prósentuna. Í könnuninni er sama aðferð notuð þegar lægsti mælanlegi hitinn er neikvæður.", linearity],
    ["Tafla 12.1 gefur hlutfall af allri lokabreytingunni. Finndu röðina fyrir 95% og margfaldaðu fjölda tímastuðla með 3 s.", stepTime],
  ]);

  set("hreyfill-reikningur", [
    ["Við ræsingu er mótspennan núll. Í stöðulíkani dæmisins fæst því mesti straumurinn með því að beita lögmáli Ohms á allt vafningsviðnámið.", stall],
    ["Í hugsjónalausagangi þarf ekkert álagsvægi, svo straumurinn og spennufallið RI hverfa. Þá verður mótspennan jöfn aðveituspennunni.", stall],
    ["Mótspennustuðullinn gefur volt fyrir hvert rad/s. Margfaldaðu með raunhraðanum í vinnupunktinum til að finna þann hluta spennunnar sem snúningurinn spanar.", motorCircuit, efficiency],
    ["Mældur straumur gefur vægið beint með vægisstuðlinum. Hraðann þyrfti fyrst að þekkja ef straumurinn væri fundinn út frá spennujöfnunni.", motorTorque, efficiency],
    ["Dragðu mælda mótspennu frá aðveituspennunni áður en þú notar viðnámið. Straumurinn lækkar þegar mótspennan nálgast aðveituspennuna.", motorCircuit, efficiency],
  ]);

  set("afturvirkni-einfold", [
    ["Rektu eina ferð um lykkjuna og margfaldaðu stöðumagnanir eininganna á leiðinni. Eininganemi leggur til stuðulinn 1.", feedback, measuredError],
    ["Með einingafturvirkni verður teljarinn L og nefnarinn 1 + L. Talan 1 í nefnaranum kemur frá samanburðinum þar sem mælingin er dregin frá óskgildinu.", speed, paths],
    ["Stöðumögnunin breytir stærð þrepsins í varanlega breytingu á úttaki. Þrep sem er sjö einingar hátt gefur sjöfalda svörun miðað við einingarþrep.", compareError],
    ["Hlutur óskgildisþrepsins sem situr eftir sem skekkja er 1/(1 + L(0)). Með eininganema má einnig draga lokabreytingu úttaks frá hæð þrepsins.", finalError, compareError],
    ["Reiknaðu fyrst nýja opna lykkjumögnun og lokaðu síðan lykkjunni. Stærra jákvætt L lætur lokaða stöðumögnunina nálgast 1.", speed, finalError],
  ]);

  set("styrir-tidni", [
    ["Lestu fasann við tíðnina þar sem mögnun opnu lykkjunnar er 0 dB. Bilið frá þeim fasa niður að −180° er fasaöryggið.", phase, comparePhase],
    ["Á Bode-riti er 0 dB skurðurinn þar sem út- og inntak sveiflast með sömu stærð. Þar á því að lesa fasann þegar fasaöryggi er fundið.", crossover],
    ["Hrein töf breytir fasa en heldur stærð tíðnisvörunarinnar óbreyttri. Við sama skurðpunkt eyðir hver gráða af fasaseinkun einni gráðu af fasaöryggi.", delay, comparePhase],
    ["Merktu −180° á fasakvarðann og farðu 30° í jákvæða átt. Sá punktur er fasinn sem skilur eftir umbeðið fasaöryggi.", phase],
    ["Í þessum samanburði er spurt um viðbótarfasann í gráðum. Til að bera saman leyfilega töf í sekúndum þyrfti einnig skurðtíðni hvorrar stillingar.", comparePhase],
  ]);

  set("drif-orka", [
    ["Notaðu spennu frá aflgjafanum og strauminn sem hann skilar. Rafaflið inn er viðmiðið fyrir nýtni alls drifsins.", efficiency],
    ["Veldu vægi og hraða á sama öxli og reiknaðu margfeldið. Hornhraðinn þarf að vera í rad/s svo niðurstaðan verði í vöttum.", motorPower, efficiency],
    ["Í föstum vinnupunkti safnast engin orka fyrir í drifinu. Mismunurinn á rafafli inn og vélrænu afli út kemur því allur fram sem tapafl.", efficiency],
    ["Vélræn orka yfir tímabil er flatarmálið undir aflferlinum. Þar sem vinnuástandið helst fast verður það rétthyrningur með breiddina 10 s.", ["book", 30, "Kafli 5.1 · Hreyfing eftir beinni línu"], motorPower],
    ["Einn heill snúningur er 2π radíanar. Deildu fyrst með 2π til að fá snúninga á sekúndu og margfaldaðu síðan með 60.", stall],
  ]);

  set("nemaval", [
    ["Skrifaðu bæði frávikin í °C áður en þau eru borin saman. Lægri prósenta getur gefið stærra hitafrávik þegar mælisviðið er víðara.", linearity, chooseSensor],
    ["Berðu lægsta og hæsta hita í geymslunni hvort í sínu lagi saman við mörk hvors nema. Bæði endagildin þurfa að falla innan sama mælisviðs.", range, chooseSensor],
    ["Búðu til tvö próf fyrir hvorn nema. Reiknaðu frávikið í gráðum og 95% svörunartímann sem um þrjá tímastuðla, og veldu nema sem stenst bæði prófin.", chooseSensor, stepTime],
    ["Eftir einn tímastuðul bætast um 63% af hitabreytingunni við upphafsgildið. Hér er hitabreytingin mismunurinn á 20 °C og 10 °C.", stepTime],
    ["Línuleikafrávik gefur efri mörk á einum tilteknum þætti mæliskekkjunnar. Ef frávikið er meira en þau mörk þarf að skoða til dæmis núllpunktsvillu eða skekkju í viðmiðinu.", sensors],
  ]);

  set("vinnutaktur", [
    ["Á vægis- og hraðaritinu er vinnupunkturinn þar sem vægi hreyfils jafnast á við álagsvægið. Lestu hraðann við þann skurðpunkt.", motorPower, load],
    ["Finndu fyrst vægið sem hreyfillinn skilar við uppgefinn hraða. Margfaldaðu svo saman hnitin í þeim vinnupunkti til að fá vélrænt afl.", motorPower, peak],
    ["Í þessu línulega líkani fellur vægið úr kyrrstöðuvægi niður í núll í lausagangi. Margfeldi hraða og vægis nær hámarki í miðjunni, við hálfan lausagangshraða.", motorPower, peak],
    ["Í gefna líkaninu eru vægis- og mótspennustuðullinn tölulega jafnir í SI-einingum. Þá styttist straumurinn út úr hlutfallinu Mω/(UI), og nýtnin verður Kf·ω/U við álag.", efficiency],
    ["Við fasta spennu færir aukið álag vinnupunktinn eftir sömu vægis- og hraðalínu. Halli línunnar segir hversu mikið hraðinn lækkar við breytinguna á væginu.", motorTorque, load],
  ]);

  set("truflunarleid", [
    ["Settu truflunina jafna núlli og rektu leið óskgildisins gegnum stýri og ferli. Báðar einingar koma þá fram í teljara yfirfærslufallsins.", paths],
    ["Settu óskgildisbreytinguna jafna núlli. Truflunin kemur inn á eftir stýrinu og fer því aðeins gegnum ferlið á beinu leiðinni að úttaki.", paths, disturbance],
    ["Fyrir varanlegt truflunarþrep í stöðugu kerfi notarðu stöðumögnunina frá v til y. Finndu hana með s = 0 og margfaldaðu með hæð þrepsins.", paths],
    ["Án afturvirkni er stöðumögnunin frá truflun að úttaki einfaldlega mögnun ferlisins. Berðu hana saman við mögnun sömu leiðar með lokaða lykkju.", paths],
    ["Deildu öllum nefnaranum með fasta liðnum svo hann fái formið 1 + τs. Stuðullinn við s er þá tímastuðullinn í sekúndum.", firstOrder, speed],
  ]);

  set("p-pi-samanburdur", [
    ["P-stýrir þarf skekkju til að halda uppi breyttu stýriboði. Við einingafturvirkni fæst stærð hennar með því að deila óskgildisþrepinu með 1 + L(0).", finalError, compareError],
    ["Lokaðu P-lykkjunni áður en þú lest tímastuðulinn. Fasti liðurinn í nýja nefnaranum breytist og því þarf að færa nefnarann aftur á formið 1 + τs.", firstOrder, speed],
    ["Margfaldaðu Kp inn í svigann í Kp(1 + 1/(Ti·s)). Stuðullinn sem stendur við 1/s er Ki og styttri heildistími gefur stærra Ki við sama Kp.", piControl],
    ["Listaðu þættina í 1 + C(s)G(s) og færðu þá á samnefnara. Heildari stýrisins leggur til s og fyrsta stigs ferlið leggur til línulegan þátt, svo annars stigs nefnari fæst.", piControl, paths],
    ["Föst skekkja af frábrugðnu núlli héldi áfram að breyta heildisboðinu. Stöðug ómettuð PI-lykkja getur því náð jafnvægi við þrep með skekkjuna núll.", integral, compareError],
  ]);

  set("honnunartulk", [
    ["Skoðaðu skurðtíðnina í rad/s. Að öðru áþekku bendir hærri skurðtíðni til þess að lykkjan geti fylgt örari breytingum, eins og í samanburði könnunarinnar.", compareSpeed, speed],
    ["Hugsaðu um fasaöryggið sem bilið frá mælda fasanum að −180° við skurðtíðni. Fasaseinkunin gengur á þetta bil.", comparePhase, phase],
    ["Á Bode-ritinu er fasinn við 0 dB jafnhár og −180° að viðbættu fasaörygginu. Þannig má endurheimta fasann þegar aðeins öryggið er gefið.", phase],
    ["Berðu skurðtíðnina fyrst saman við hraðakröfuna og fasaöryggið síðan við stöðugleikakröfuna. Stilling verður að standast bæði mörkin samtímis.", compareSpeed, comparePhase],
    ["Þrep hefur fast lokagildi. Í jöfnu 17.10 ræðst lokaskekkjan af mögnun lykkjunnar þegar tíðnin stefnir á núll, en skurðtíðnin lýsir öðrum punkti á Bode-ritinu.", finalError],
  ]);

  set("kvordunarvilla", [
    ["Teiknaðu raunlínuna og línuna sem tölvan notar. Sama spennubreyting á hverja gráðu gefur samsíða línur og bilið milli þeirra er núllpunktsvillan.", sensors, calibration],
    ["Deildu fastri spennuhliðrun með næmninni til að fá hitaskekkjuna. Þar sem raunspennan er hærri en tölvan býst við túlkar hún hitann sem of háan.", sensors, calibration],
    ["PI-stýrir ber óskgildið saman við mælinguna sem tölvan skilar. Þegar sú mæling er of há nær hún óskgildinu áður en raunhitinn hefur náð því.", measurement, measuredError],
    ["Reiknaðu tvö hitagildi með leiðréttri kvörðun, eitt fyrir neðri spennumörkin og annað fyrir þau efri. Bil þeirra er óvissubilið í hitastigi.", sensors, calibration],
    ["Breyttu spennuóvissunni fyrst í °C svo bæði frávik séu í sömu einingu. Fyrir mesta mögulega frávik má hugsa sér báðar villurnar í sömu átt.", sensors, linearity],
  ]);

  set("straummork", [
    ["Berðu kyrrstöðustrauminn U/R saman við leyfilega strauminn. Minna gildið ræður straumnum sem má setja í vægisjöfnuna við ræsingu.", stall, motorTorque],
    ["Stýringin þarf að leggja til spennu bæði fyrir mótspennu við gefinn hraða og fyrir spennufallið sem heldur straumnum í 4 A.", motorCircuit, efficiency],
    ["Við skiptipunktinn er mesta aðveituspenna rétt nóg til að viðhalda leyfðum hámarksstraumi. Settu bæði mörkin samtímis inn í U = RI + Kf·ω.", motorTorque],
    ["Reiknaðu fyrst strauminn sem spennan ræður við á þessum hraða. Ef hann er lægri en straummörkin ræður hann mestu mögulegu vægi.", motorTorque, efficiency],
    ["Á straumtakmarkaða hlutanum er tiltækt vægi fast og aflið vex með hraða. Athugaðu hvort toppur aflferilsins við fulla spennu sé á leyfilega sviðinu eða hvort mesta aflið fáist á skiptipunktinum.", motorPower, peak],
  ]);

  set("slit-nemi", [
    ["Reiknaðu stöðumögnunina einu sinni með nýja lokanum og aftur með þeim slitna. Hlutfallsleg lækkun er mismunurinn deilt með upphaflegu lokuðu mögnuninni.", wear, variation],
    ["Settu hvort gildi á a í lokaða nefnarann og færðu hann á formið 1 + τs. Þannig sérðu að slit hefur bæði áhrif á lokagildi og á tímann sem tekur að nálgast það.", speed, wear],
    ["Hér er spurt um raunúttak y en afturvirka merkið er by. Nemamögnunin fer í lykkjunefnarann þegar reiknað er frá óskgildi að raunúttaki.", measuredError, paths],
    ["Truflun á sjálfu úttakinu fer beint inn í y. Því er teljarinn 1 í truflunarleiðinni og lokaða lykkjan deyfir frávikið með stuðlinum 1/(1 + L).", disturbance],
    ["Jákvæð hliðrun í mælingu lætur stýrinn sjá of hátt úttak. Hann lækkar því boðið, svo raunúttakið færist í gagnstæða átt við hliðrunina.", measurement, disturbance],
  ]);

  set("tafarork", [
    ["Samkvæmt hliðrunarreglu 10.30 bætir töfin T við þættinum exp(−sT), sem hefur fasann −ωc·T radíana við skurðtíðnina. Breyttu uppgefnu fasaöryggi í radíana áður en þú deilir því með ωc.", delay, comparePhase],
    ["Deildu fasaörygginu í radíönum með skurðtíðninni fyrir hvora stillingu og berðu niðurstöðurnar saman. Lægri skurðtíðni þýðir að sama töf í sekúndum eyðir færri gráðum.", delay, comparePhase],
    ["Notaðu skurðtíðni P-stillingarinnar til að reikna ωc·0,25. Sú stærð er í radíönum og þarf að færa í gráður áður en hún er dregin frá upphafsgildinu.", phase, comparePhase],
    ["Reiknaðu fasatapið aftur við skurðtíðni PI-stillingarinnar. Sama tímatöf skapar annað fasatap þegar skurðtíðnin breytist.", crossover, comparePhase],
    ["Finndu leyfilegt fasatap hvorrar stillingar með því að draga 30° frá fasaöryggi hennar. Breyttu hvoru tapi í sekúndur og veldu styttri tímann til að uppfylla báðar kröfur.", phase, comparePhase],
  ]);

  set("pi-greining", [
    ["Skrifaðu PI-stýrinn sem eitt brot og margfaldaðu með ferlinu til að fá L. Í L/(1 + L) verður teljari L hluti af nýja nefnaranum þegar brotin eru sameinuð.", piControl, paths],
    ["Pólar eru rætur nefnarans eftir mögulega styttingu við teljarann. Báðar ræturnar hér eru neikvæðar, svo báðir veldisliðir svipulu svörunarinnar deyja út.", poles],
    ["Skoðaðu G/(1 + CG) þegar s nálgast núll. Heildari stýrisins gerir lykkjumögnunina ótakmarkaða þar, svo áhrif fastrar inntakstruflunar hverfa í jafnvægi.", inputStep, disturbance],
    ["Þegar mæld skekkja er núll þarftu enn að finna hvaða inntak ferlið þarf til að halda y við 8. Hluti þess kemur frá trufluninni og stýririnn leggur til afganginn.", inputStep, integral],
    ["Hér vex óskgildið stöðugt og einn heildari skilur eftir fasta skekkju. Jafna 17.13 gefur hana sem halla óskgildisins deilt með Kv, þar sem Kv er markgildi sL(s) í núlli.", finalError],
  ]);

  set("nemi-breytilegur", [
    ["Byrjaðu á fyrsta stigs líkaninu í bókinni og settu inn fastan hitahalla q. Þegar upphafssvörunin er gengin yfir þarf muninn T − z = τq til að halda mæligildinu á hreyfingu með þessum halla.", firstOrder, sensors],
    ["Reiknaðu sérstaklega hversu langt hvor nemi dregst aftur úr hitanum vegna tímastuðulsins. Bættu svo eigin núllpunktsskekkju hvors nema við áður en þú berð aflestrana saman.", firstOrder, sensors],
    ["Þegar aflestrarnir eru jafnir hafa báðir nemar sömu heildarskekkju. Við kólnun sýnir hægari neminn lengur merki um fyrra hitastig og það getur vegið upp muninn á núllpunktunum.", firstOrder, stepTime],
    ["Vigtirnar gilda bæði um núllpunktsskekkjur og um áhrif tímastuðlanna. Hér eyða föstu hliðranirnar hvor annarri en báðir nemarnir dragast aftur úr hækkandi hita.", firstOrder, sensors],
    ["Til að krafan haldi bæði við hækkun og lækkun velurðu þá átt sem lætur töf og núllpunktsskekkju leggjast saman. Tiltækt svigrúm fyrir töf er þá 0,8 °C að frádregnu |b|.", firstOrder, sensors],
  ]);

  set("giradrif", [
    ["Finndu straum og vægi á hreyfilásnum eins og í könnuninni og færðu síðan aflið yfir gírinn. Með P = Mω og gefinni gírnýtni fæst hjólvægið með því að margfalda hreyfilvægið með ηn.", efficiency, gears],
    ["Leggðu saman tapið frá rafinntaki að hreyfilás og tapið frá hreyfilás að hjóli. Sama niðurstaða fæst með því að draga afl á hjóli beint frá rafafli inn.", efficiency],
    ["Rektu aflflæðið aftur á bak frá gefnu hjólvægi til hreyfilássins með gírhlutfallinu og nýtninni. Þá gefur vægið á hreyfilás straumkröfuna og hraðinn mótspennuna.", motorTorque, gears],
    ["Settu straummörkin fyrst inn í vægisjöfnu hreyfilsins og færðu vægið yfir á hjólið með gírhlutfalli og nýtni. Staðfestu líka að spennan nægi til að halda þessum straumi við umbeðinn hraða.", motorTorque, gears],
    ["Stærra gírhlutfall minnkar strauminn sem þarf fyrir gefið hjólvægi en eykur hreyfilhraðann og mótspennuna. Reiknaðu bæði straum og spennu fyrir hvert hlutfall.", motorCircuit, gears],
  ]);

  set("robust-honnun", [
    ["Jafna 17.10 tengir þrepskekkjuna við stöðumögnun lykkjunnar. Þar sem minnsta a gefur minnsta lykkjumögnun ræður það hvaða styrk þarf til að uppfylla skekkjukröfuna á öllu bilinu.", finalError, variation],
    ["Skrifaðu lokaða nefnarann á formið 1 + τs. Veldu það a sem gerir τ stærstan og settu mörkin á svörunartímanum inn fyrir þann vinnupunkt.", speed, firstOrder],
    ["Inntakstruflunin fer í gegnum ferlið svo a kemur fyrir í bæði teljara og nefnara. Ef brotið er skrifað 1/(1/a + K) sést beint að hæsta a gefur mestu lokabreytinguna.", disturbance, paths],
    ["Úttakstruflun leggst beint við y og því kemur a aðeins fyrir í lykkjumögnun nefnarans. Veikasta afturvirknin, við lægsta a, deyfir truflunina minnst.", disturbance],
    ["Skrifaðu jöfnurnar fyrir raunúttak, mæligildi og skekkju sitt í hvoru lagi. Í samanburðarpunktinum dregst 0,9y frá óskgildinu en stærðin sem á að finna er y.", measurement, measuredError],
  ]);

  set("polaval", [
    ["Deildu fyrst lokuðu kennimargliðunni með stuðlinum við s². Þá má bera stuðlana við s og fasta liðinn beint saman við 2ζωₙ og ωₙ² í staðalformi bókarinnar.", secondOrder, piControl],
    ["Í báðum framsetningum PI-stýris á stuðullinn við 1/s að vera sá sami. Stærðin Kp/Ki hefur eininguna sekúndur, eins og heildistíminn.", piControl],
    ["Færðu Kp + Ki/s á samnefnara áður en þú lokar lykkjunni. Þátturinn Kp·s + Ki helst í teljara Y/R og rót hans gefur núllstöðina.", piControl, paths],
    ["Settu nýju ferlismögnunina í 1 + C(s)G(s) og gerðu stuðulinn við s² að einum. Taktu síðan kvaðratrót af fasta liðnum til að finna ódempuðu eigintíðnina.", secondOrder, poles],
    ["Skoðaðu teljara jöfnu 12.12 í bókinni og berðu hann saman við teljara eigin Y/R. Núllstöð breytir hlutfallslegu vægi liðanna í tímasvöruninni þótt pólarnir séu þeir sömu.", secondOrder],
  ]);

  set("hradastyring", [
    ["Finndu fyrst raunhraðann sem neminn þarf til að sýna óskgildið. Reiknaðu síðan strauminn út frá álagsvæginu og spennuna út frá þeim straumi og raunhraðanum.", measuredError, efficiency],
    ["Álagið ákveður strauminn og þar með hversu mörg volt falla yfir vafninginn. Spennan sem eftir er við 24 V ræður mesta raunhraðanum og nemamögnunin breytir honum í hæsta mælanlega óskgildið.", motorTorque, measuredError],
    ["Í jafnvægi þarf spennan sem P-stýrir gefur við mældu skekkjuna að jafngilda spennuþörf hreyfilsins. Settu sömu óþekktu raunstærðina ω í báðar jöfnurnar.", pControl, motorTorque],
    ["Byrjaðu á mesta hraða sem er raunhæfur við 24 V og nýja álagið. Færðu þann hraða yfir í mælt gildi áður en þú dregur hann frá óskgildinu.", motorTorque, measuredError],
    ["Í bókinni má bera saman mörk stýrimerkis og heildun skekkjunnar. Í þessu dæmi er heildun takmörkuð þegar boðið er í mettun og skekkjan knýr það lengra út fyrir spennumörkin.", pControl, piControl],
  ]);

  return entries;
})();
