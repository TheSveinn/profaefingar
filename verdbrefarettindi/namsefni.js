"use strict";

// Frumtextar og ítarefni. Lög og greinar tengjast einnig beint úr spurningum.
const readingLaws = {
  "1936007": "Lög um samningsgerð, umboð og ógilda löggerninga",
  "1991021": "Lög um gjaldþrotaskipti o.fl.",
  "1995002": "Lög um hlutafélög",
  "1997129": "Lög um skyldutryggingu lífeyrisréttinda og starfsemi lífeyrissjóða",
  "1998087": "Lög um opinbert eftirlit með fjármálastarfsemi",
  "1999098": "Lög um innstæðutryggingar og tryggingakerfi fyrir fjárfesta",
  "2000050": "Lög um lausafjárkaup",
  "2002161": "Lög um fjármálafyrirtæki",
  "2003090": "Lög um tekjuskatt",
  "2004014": "Lög um erfðafjárskatt",
  "2007108": "Lög um yfirtökur",
  "2008011": "Lög um sértryggð skuldabréf",
  "2017055": "Lög um skortsölu og skuldatryggingar",
  "2018015": "Lög um afleiðuviðskipti, miðlæga mótaðila og afleiðuviðskiptaskrár",
  "2018140": "Lög um aðgerðir gegn peningaþvætti og fjármögnun hryðjuverka",
  "2020007": "Lög um verðbréfamiðstöðvar, uppgjör og rafræna eignarskráningu fjármálagerninga",
  "2020014": "Lög um lýsingu verðbréfa sem boðin eru í almennu útboði eða tekin til viðskipta á skipulegum markaði",
  "2020040": "Lög um vernd uppljóstrara",
  "2020045": "Lög um rekstraraðila sérhæfðra sjóða",
  "2020070": "Lög um skilameðferð lánastofnana og verðbréfafyrirtækja",
  "2021020": "Lög um upplýsingaskyldu útgefenda verðbréfa og flöggunarskyldu",
  "2021060": "Lög um aðgerðir gegn markaðssvikum",
  "2021115": "Lög um markaði fyrir fjármálagerninga",
  "2021116": "Lög um verðbréfasjóði",
  "2023025": "Lög um upplýsingagjöf um sjálfbærni á sviði fjármálaþjónustu og flokkunarkerfi fyrir sjálfbærar fjárfestingar",
  "2023041": "Lög um fjármögnunarviðskipti með verðbréf"
};

const readingSources = {
  pr: {"name":"Lýsingarreglugerðin (ESB) 2017/1129 · íslenskur texti","url":"https://www.althingi.is/lagasafn/pdf/157b/i32017R1129.pdf","group":"Löggjöf"},
  mar: {"name":"Markaðssvik (MAR) · reglugerð (ESB) nr. 596/2014","url":"https://www.althingi.is/lagasafn/pdf/157b/i32014R0596.pdf","group":"Löggjöf"},
  mi: {"name":"Markaðir fyrir fjármálagerninga (MiFIR) · reglugerð nr. 600/2014","url":"https://www.althingi.is/lagasafn/pdf/156a/i32014R0600.pdf","group":"Löggjöf"},
  ss2: {"name":"Skortsala og skuldatryggingar · reglugerð nr. 236/2012","url":"https://www.althingi.is/lagasafn/pdf/155/i32012R0236.pdf","group":"Löggjöf"},
  emir: {"name":"ESMA · tilkynningar samkvæmt EMIR","url":"https://www.esma.europa.eu/data-reporting/emir-reporting","group":"Ítarefni"},
  market2: {"name":"Nasdaq · reglur First North","url":"https://www.nasdaq.com/market-regulation/nordic/first-north-mtf-rules","group":"Ítarefni"},
  nas: {"name":"Nasdaq Nordic Market Model · útgáfa 2026, á leslista er útgáfan frá 2022","url":"https://www.nasdaq.com/docs/2026/06/17/Nasdaq_Nordic_Market_Model_2026_03_Clean.pdf","group":"Ítarefni"},
  nord: {"name":"Seðlabankinn · aðgerðir gegn markaðssvikum","url":"https://sedlabanki.is/fjarmalaeftirlit/verdbrefamarkadur-og-sjodir/adgerdir-gegn-markadssvikum/","group":"Ítarefni"},
  eth: {"name":"Rannsóknarnefnd Alþingis · 8. bindi, viðauki 1, bls. 9–15, 31–35 og 47–58","url":"https://www.rna.is/eldri-nefndir/addragandi-og-orsakir-falls-islensku-bankanna-2008/skyrsla-nefndarinnar/bindi-8/","group":"Af leslista"},
  rules: {"name":"Reglur nr. 353/2022 um viðskiptahætti og samskipti","url":"https://sedlabanki.is/log-og-tilmaeli/reglur/nr/3970","group":"Löggjöf"},
  sfdr: {"name":"Seðlabankinn · upplýsingar um sjálfbærni og SFDR","url":"https://sedlabanki.is/frettir-og-utgefid-efni/kalkofninn/grein/2024-01-15-Upplysingagjof-um-sjalfbaerni-a-svidi-fjarmalathjonustu-og-flokkunarkerfi-fyrir-sjalfbaerar-fjarfestingar","group":"Ítarefni"},
  pm: {"name":"Seðlabankinn · rekstrarfélög og rekstraraðilar sjóða","url":"https://sedlabanki.is/media/eftirlitsstarfssemi/Starfsheimildir_rekstrarfelog-og-rekstraradilar.pdf","group":"Ítarefni"},
  si: {"name":"Halldór Sveinn Kristinsson · Skuldabréfamarkaður á Íslandi (2002)","url":"https://sedlabanki.is/uploads/files/PM021_5.pdf","group":"Af leslista"},
  lanamal: {"name":"Lánamál ríkisins · óverðtryggð ríkisbréf","url":"https://www.lanamal.is/rikisverdbref/rikisbref/overdtryggd-rikisbref","group":"Af leslista"},
  pen: {"name":"Seðlabankinn · Hvað er gjaldeyrismarkaður?","url":"https://sedlabanki.is/thekkingarbanki/fraedsluefni/grein/hvad-er-gjaldeyrismarkadur","group":"Ítarefni"},
  clearing: {"name":"Seðlabankinn · afhending gegn greiðslu, bls. 20","url":"https://sedlabanki.is/media/frettir/Verdbrefaskraning-Islands-23.11.pdf#page=20","group":"Ítarefni"},
  tax: {"name":"Skatturinn · fjármagnstekjuskattur einstaklinga","url":"https://www.skatturinn.is/einstaklingar/skattar-og-gjold/fjarmagnstekjuskattur/","group":"Ítarefni"},
  gains: {"name":"Skatturinn · söluhagnaður","url":"https://www.skatturinn.is/einstaklingar/fjarmagnstekjur/soluhagnadur/","group":"Ítarefni"},
  lifa: {"name":"Skatturinn · iðgjald í lífeyrissjóði","url":"https://www.skatturinn.is/einstaklingar/tekjur-og-fradraettir/idgjald-i-lifeyrissjodi/","group":"Ítarefni"},
  vlf: {"name":"Hagstofa Íslands · þjóðhagsreikningar","url":"https://www.hagstofa.is/talnaefni/efnahagur/thjodhagsreikningar/","group":"Ítarefni"},
  vnv: {"name":"Hagstofa Íslands · vísitala neysluverðs","url":"https://hagstofa.is/talnaefni/efnahagur/verdlag/visitala-neysluverds/","group":"Ítarefni"},
  market: {"name":"CFA Institute · skipulag markaða","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-organization-structure","group":"Ítarefni"},
  val: {"name":"CFA Institute · virðismat hlutabréfa og kennitölur","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/equity-valuation-concepts-basic-tools","group":"Ítarefni"},
  dcf: {"name":"CFA Institute · virðismat með frjálsu fjárstreymi","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation","group":"Ítarefni"},
  bond: {"name":"CFA Institute · verð og ávöxtun skuldabréfa","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/fixed-income-bond-valuation-prices-and-yields","group":"Ítarefni"},
  dur: {"name":"CFA Institute · meðaltími skuldabréfa","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-based-bond-duration-measures-and-properties","group":"Ítarefni"},
  vextir: {"name":"CFA Institute · vaxtaróf og framvirkir vextir","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/the-term-structure-of-interest-rates-spot-par-and-forward-curves","group":"Ítarefni"},
  swaps: {"name":"CFA Institute · verðlagning framvirkra samninga og skiptasamninga","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/pricing-and-valuation-of-forward-commitments","group":"Ítarefni"},
  opt: {"name":"CFA Institute · aðferðir við notkun valrétta","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/options-strategies","group":"Ítarefni"},
  fx: {"name":"CFA Institute · gengi og vaxtajafnvægi","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/currency-exchange-rates-understanding-equilibrium-value","group":"Ítarefni"},
  risks: {"name":"CFA Institute · áhætta og ávöxtun safns I","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-1","group":"Ítarefni"},
  port: {"name":"CFA Institute · áhætta og ávöxtun safns II","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-2","group":"Ítarefni"},
  eff: {"name":"CFA Institute · skilvirkni markaða","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-efficiency","group":"Ítarefni"},
  bias: {"name":"CFA Institute · algengar skekkjur í ákvarðanatöku","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/the-behavioral-biases-of-individuals","group":"Ítarefni"},
  indices: {"name":"CFA Institute · verðbréfavísitölur","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/security-market-indexes","group":"Ítarefni"},
  avg2: {"name":"CFA Institute · vextir og mæling ávöxtunar","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/rates-and-returns","group":"Ítarefni"},
  short: {"name":"Investor.gov · skortsala","url":"https://www.investor.gov/introduction-investing/investing-basics/glossary/short-sales","group":"Ítarefni"},
  net: {"name":"Investor.gov · eignaskipting og endurstilling","url":"https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset","group":"Ítarefni"},
  order: {"name":"Investor.gov · tegundir tilboða","url":"https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders","group":"Ítarefni"},
  etf: {"name":"Investor.gov · hrein eign og sjóðsgengi","url":"https://www.investor.gov/introduction-investing/investing-basics/glossary/net-asset-value","group":"Ítarefni"},
  etfb: {"name":"Investor.gov · kauphallarsjóðir","url":"https://www.investor.gov/sites/default/files/etfs.pdf","group":"Ítarefni"},
  fund: {"name":"Investor.gov · gjöld við sjóðskaup","url":"https://www.investor.gov/introduction-investing/investing-basics/glossary/front-end-load","group":"Ítarefni"},
  growth: {"name":"Investor.gov · raunávöxtun","url":"https://www.investor.gov/introduction-investing/investing-basics/glossary/real-return","group":"Ítarefni"},
  portF: {"name":"Investor.gov · reglulegur sparnaður","url":"https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging","group":"Ítarefni"},
  annuity: {"name":"OpenStax · jafngreiðslur í töflureikni","url":"https://openstax.org/books/principles-finance/pages/8-5-equal-payments-with-a-financial-calculator-and-excel","group":"Ítarefni"},
  pension: {"name":"Lífeyrismál · viðbótarlífeyrissparnaður","url":"https://www.lifeyrismal.is/is/spurt-og-svarad/vidbotarlifeyrissparnadur","group":"Ítarefni"},
  open: {"name":"OpenStax · arðgreiðslulíkön","url":"https://openstax.org/books/principles-finance-2e/pages/11-2-dividend-discount-models-ddms","group":"Ítarefni"},
  riskfree: {"name":"CFA Institute · jafngildi kaup- og söluréttar","url":"https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/option-replication-using-put-call-parity","group":"Ítarefni"},
  skr: {"name":"Seðlabankinn · viðskipti á mörkuðum","url":"https://sedlabanki.is/page/017158b2-1dae-49a6-b02a-44427ec4b886","group":"Ítarefni"},
  reibo: {"name":"Seðlabankinn · krónumarkaður og REIBOR","url":"https://sedlabanki.is/gagnatorg/kronumarkadur/","group":"Ítarefni"},
  uppg: {"name":"Hallgrímur Ásgeirsson · Uppgjör verðbréfaviðskipta – ný viðmið (2002)","url":"https://rafhladan.is/bitstream/handle/10802/1272/2002-4%20Uppgj%C3%B6r%20ver%C3%B0br%C3%A9favi%C3%B0skipta%20-%20n%C3%BD%20vi%C3%B0mi%C3%B0%20e.%20Hallgr%C3%ADmur%20%C3%81sgeirsson.pdf?sequence=1","group":"Af leslista"},
  bis: {"name":"BIS · gjaldeyrisviðskipti í apríl 2019, þriggja ára könnun","url":"https://www.bis.org/statistics/rpfx19.htm","group":"Af leslista"},
  verd: {"name":"Gunnar Baldvinsson · Verðmætasta eignin, 3. kafli um viðbótarlífeyrissparnað","url":"https://www.islandssjodir.is/library/Files/Baekur/Verdmaetasta-eignin/3.%20kafli_058-081.pdf","group":"Af leslista"},
  pening: {"name":"Stýrihópur um aðgerðir gegn peningaþvætti · áhættumat","url":"https://www.stjornarradid.is/library/?itemid=efc017f3-8d1d-11e9-943f-005056bc530c","group":"Ítarefni"},
  tilkn: {"name":"Stýrihópur · Rannsóknar- og tilkynningarskylda (maí 2019)","url":"https://www.stjornarradid.is/library/?itemid=d4253ae4-7c97-11e9-9440-005056bc4d74","group":"Af leslista"},
  verd6: {"name":"Gunnar Baldvinsson · Verðmætasta eignin, 6. kafli um ávöxtun eftirlaunasparnaðar","url":"https://www.islandssjodir.is/library/Files/Baekur/Verdmaetasta-eignin/6.%20kafli_128-161.pdf","group":"Af leslista"},
  icex: {"name":"Nasdaq · aðferðafræði OMX Iceland 15","url":"https://indexes.nasdaq.com/docs/Methodology_OMXI15.pdf","group":"Ítarefni"},
  midi: {"name":"Seðlabankinn · yfirlýsing 18. mars 2026","url":"https://sedlabanki.is/frettir-og-utgefid-efni/grein/yfirlysing-peningastefnunefndar-18-mars-2026","group":"Ítarefni"},
  hagna: {"name":"Skatturinn · leiðbeiningar með skattframtali 2026","url":"https://www.skatturinn.is/media/baeklingar/rsk_0801_2026.is.pdf#page=25","group":"Ítarefni"}
};

// Efnisliðir og blaðsíður vísa til 29. útgáfu prófsefnislýsingar.
const readingSections = {reg:["I.1",6], eth:["I.2",15], law:["I.3",17], sec:["II.1",20], port:["II.2",29], trade:["II.3",33], econ:["II.4",37]};

// Auðkenni kafla og spurninga eru stöðug. Beinar tilvitnanir eru merktar sérstaklega.
const chapters = [
  {
    "id": "gerningar",
    "g": "reg",
    "title": "Fjármálagerningar og fjárfestingarþjónusta",
    "areas": "1.1–1.2",
    "page": 8,
    "refs": [
      "market"
    ],
    "ids": [
      "reg-1",
      "reg-2",
      "reg-3"
    ],
    "focus": "Hver tekur ákvörðunina um kaupin?",
    "formal": "Hlutabréf veitir hlutdeild í félagi, skuldabréf felur í sér kröfu og virði afleiðu ræðst af undirliggjandi viðmiði. Fjármálagerningur er víðara hugtak en framseljanlegt verðbréf. Við flokkun þjónustu skiptir máli hvort fyrirtækið veitir persónulega ráðleggingu, miðlar fyrirmælum eða tekur ákvarðanir innan fjárfestingarstefnu viðskiptavinar.",
    "simple": "Skoðaðu hver velur bréfin. Ef þú velur og biður miðlara að senda pöntunina áfram miðlar hann fyrirmælum. Ef hann mælir með tilteknu bréfi vegna þinna aðstæðna veitir hann ráðgjöf. Ef hann velur fyrir þig innan samþykktra marka er það eignastýring.",
    "example": "Lilja setur 40% hámark á hlutabréf í safninu sínu. Stýrandinn ákveður sjálfur að kaupa bréf í tveimur félögum. Þótt Lilja hafi ákveðið mörkin er það stýrandinn sem tekur einstakar kaupákvarðanir.",
    "ask": "Er almenn frétt um afkomu félags sjálfkrafa fjárfestingarráðgjöf?",
    "answer": "Nei. Fréttin ein felur ekki í sér persónulega ráðleggingu til viðskiptavinar um tiltekinn gerning.",
    "quote": [
      "2021115:4",
      "Stjórnun eignasafns í samræmi við fjárfestingarstefnu sem er fyrir fram ákveðin af viðskiptavini."
    ]
  },
  {
    "id": "vettvangar",
    "g": "reg",
    "title": "Frummarkaður, eftirmarkaður og viðskiptavettvangar",
    "areas": "2.1–2.4",
    "page": 8,
    "refs": [
      "market2",
      "nas"
    ],
    "ids": [
      "reg-4",
      "reg-5"
    ],
    "focus": "Aðgreindu útgáfu bréfs frá viðskiptum með það.",
    "formal": "Á frummarkaði fær útgefandi fjármagn gegn nýjum bréfum. Á eftirmarkaði eiga fjárfestar viðskipti sín á milli. Skipulegur markaður og markaðstorg fjármálagerninga (MTF) para saman viðskiptaáhuga samkvæmt hlutlægum reglum. Skipulegt markaðstorg (OTF) hefur afmarkaðra gerningasvið, meðal annars skuldabréf og afleiður. Venjuleg hlutabréf falla utan þess.",
    "simple": "Spyrðu fyrst hvert peningarnir fara. Fær félagið fé fyrir ný hlutabréf eða er eldri eigandi að selja sín? Spyrðu síðan hvar viðskiptin fara fram. Sama fyrirtæki getur rekið fleiri en eina tegund markaðar.",
    "example": "Nasdaq Iceland rekur Aðalmarkað sem er skipulegur markaður og First North Iceland sem er MTF. Félag sem er á First North er því ekki sjálfkrafa á skipulegum markaði í lagaskilningi.",
    "ask": "Skilar sala eldri hluthafa á sínum bréfum félaginu nýju hlutafé?",
    "answer": "Nei. Kaupverðið rennur til seljandans. Sérstök útgáfa nýrra hluta gæti farið fram samhliða."
  },
  {
    "id": "lysing",
    "g": "reg",
    "title": "Útboð, lýsingarskylda og undanþágur",
    "areas": "3.1–3.4.3",
    "page": 8,
    "refs": [
      "pr",
      "2020014:3"
    ],
    "ids": [
      "reg-6",
      "reg-7",
      "reg-8"
    ],
    "focus": "Þarf lýsingu vegna útboðs, töku til viðskipta eða hvorutveggja?",
    "formal": "Almennt útboð og taka á skipulegan markað geta hvort fyrir sig stofnað lýsingarskyldu. Athugaðu fyrst gildissvið og undanþágur 1. gr. reglugerðar 2017/1129. Útboð eingöngu til hæfra fjárfesta er dæmi um undanþágu vegna útboðs. Í 3. gr. laga nr. 14/2020 er sérstakt íslenskt viðmið undir 8 milljónum evra fyrir sömu tegund á 12 mánuðum, enda sé útboðið ekki tilkynningarskylt milli ríkja samkvæmt 25. gr. reglugerðarinnar. Tilkynna þarf Fjármálaeftirlitinu um útboð sem falla undir þá undanþágu.",
    "simple": "Hugsaðu um tvær spurningar. Má bjóða bréfin þessum hópi án lýsingar? Má svo taka bréfin á skipulegan markað án lýsingar? Já við fyrri spurningunni leysir þá seinni ekki. Útgefandi getur við tilteknar aðstæður valið að gera lýsingu þótt hann sé undanþeginn.",
    "example": "Tvö útboð sömu tegundar á tólf mánuðum eru 4,5 og 3,8 milljónir evra. Samanlagt eru þau 8,3 milljónir. Því dugar ekki að líta eingöngu á síðara útboðið þegar íslenska fjárhæðarmarkið er kannað.",
    "ask": "Er nákvæmlega 8 milljóna evra útboð undir íslenska fjárhæðarmarkinu?",
    "answer": "Nei. Fjárhæðin þarf að vera lægri. Kanna þarf aðrar undanþágur sérstaklega og hvort tilkynningarskylda samkvæmt 25. gr. útiloki þessa leið.",
    "quote": [
      "2020014:3",
      "Almenn útboð verðbréfa sem undanþegin eru birtingu skv. 1. mgr. ber að tilkynna til Fjármálaeftirlitsins."
    ],
    "more": [
      9
    ]
  },
  {
    "id": "stadfesting",
    "g": "reg",
    "title": "Efni, staðfesting og notkun lýsingar á EES",
    "areas": "3.4.4–3.4.8",
    "page": 9,
    "refs": [
      "pr",
      "2020014:4"
    ],
    "ids": [
      "reg-9",
      "reg-10"
    ],
    "focus": "Hvað staðfestir eftirlitsaðili og hver ber ábyrgð?",
    "formal": "Lýsing veitir fjárfesti upplýsingar sem skipta máli fyrir mat á útgefanda, réttindum og áhættu. Staðfesting tekur til þess hvort upplýsingarnar séu fullnægjandi, skiljanlegar og samkvæmar. Skoðaðu efnisreglur 6.–7. gr., ábyrgð í 11. gr., staðfestingu og birtingu í 20.–21. gr. og viðauka í 23. gr. lýsingarreglugerðarinnar. Staðfest lýsing að eigin ósk leiðir líka til réttinda og skyldna.",
    "simple": "Lýsingin hjálpar þér að skilja hvað þú kaupir. Yfirferð stjórnvalds er engin trygging fyrir endurgreiðslu. Þegar útboðið fer yfir landamæri þarftu að finna hvaða stjórnvald staðfesti lýsinguna og hvert það á að senda staðfestinguna.",
    "example": "Íslenskt félag með Ísland sem heimaríki vill nota gilda lýsingu í Noregi. Að beiðni sendir heimastjórnvald staðfestingarvottorð og rafrænt afrit til stjórnvalds gestaaðildarríkisins samkvæmt 24.–25. gr. Einnig þarf að gæta að tungumáli og birtingu.",
    "ask": "Dugar að setja þýðingu á vef félagsins til að ljúka tilkynningu milli ríkja?",
    "answer": "Nei. Birting og tilkynning milli stjórnvalda eru aðskilin skref."
  },
  {
    "id": "gagnsaei",
    "g": "reg",
    "title": "Gagnsæi, viðskiptavakt og algrím",
    "areas": "4.1–4.2 og 4.5",
    "page": 9,
    "refs": [
      "mi",
      "2021115:25",
      "2021115:26"
    ],
    "ids": [
      "reg-11",
      "reg-12",
      "reg-13"
    ],
    "focus": "Fyrir viðskipti sést viðskiptavilji. Eftir viðskipti sést niðurstaðan.",
    "formal": "Í MiFIR fjalla 3. og 6. gr. um gagnsæi hlutabréfa og svipaðra gerninga en 8. og 10. gr. meðal annars um skuldabréf. Fyrir viðskipti reynir á verðtilboð og dýpt. Eftir viðskipti reynir á verð, magn og tíma. Kanna þarf gerning, viðskiptakerfi, undanþágur og mögulega frestun. Viðskiptavakt með algrími getur kallað á bindandi samning og virk áhættustýringarkerfi.",
    "simple": "„Ég kaupi 100 hluti á 95 kr.“ er tilboð. „100 hlutir seldust á 95 kr. klukkan 11“ lýsir framkvæmdum viðskiptum. Viðskiptavaki leggur fram kaup- og sölutilboð og auðveldar öðrum að eiga viðskipti.",
    "example": "Í skuldabréfaviðskiptum getur heimild til frestunar breytt því hvenær almenningur sér viðskiptin. Það þarf að athuga þá heimild áður en ályktað er að vanbirting feli í sér brot.",
    "ask": "Er tilkynning til eftirlitsaðila það sama og opinber birting?",
    "answer": "Nei. Viðtakandi og tilgangur ráða því hvaða skylda er til skoðunar. Viðskiptatilkynningar til eftirlitsaðila falla meðal annars undir 26. gr. MiFIR."
  },
  {
    "id": "skortsala",
    "g": "reg",
    "title": "Skortsala, afleiður og fjármögnunarviðskipti",
    "areas": "4.3–4.4 og 4.6",
    "page": 9,
    "refs": [
      "ss2",
      "2023041",
      "emir"
    ],
    "ids": [
      "reg-14",
      "reg-15"
    ],
    "focus": "Greindu á milli afhendingar, mótaðilaáhættu og tilkynninga.",
    "formal": "Við skortsölu hlutabréfa sem 12. gr. reglugerðar 236/2012 tekur til þarf að tryggja aðgang að bréfum með heimilli aðferð, til dæmis lántöku. EMIR fjallar meðal annars um miðlæga jöfnun tiltekinna afleiðna og tilkynningar til afleiðuviðskiptaskrár. SFTR nær meðal annars til verðbréfalána og endurhverfra viðskipta. Sama viðskiptasamband getur kallað á athugun fleiri en eins regluverks.",
    "simple": "Skortsali þarf að geta afhent bréfin. Miðlægur mótaðili tekur stöðu milli þeirra sem eiga í viðskiptum. Viðskiptaskrá safnar gögnum um samninga. Þetta eru þrjú ólík hlutverk.",
    "example": "Sjóður fær hlutabréf lánuð og selur þau. Fyrst er kannað hvort skilyrði skortsölunnar standist. Síðan þarf að skoða lánið sjálft og hvort tilkynna þurfi um það samkvæmt SFTR.",
    "ask": "Tekur afleiðuviðskiptaskrá sjálfkrafa yfir greiðsluskyldu gagnaðila?",
    "answer": "Nei. Móttaka samningsupplýsinga flytur ekki sjálfkrafa áhættuna yfir á skrána.",
    "more": [
      10
    ]
  },
  {
    "id": "flokkun",
    "g": "reg",
    "title": "Almennir fjárfestar og fagfjárfestar",
    "areas": "5.2.1",
    "page": 10,
    "refs": [],
    "ids": [
      "reg-16",
      "reg-17"
    ],
    "focus": "Hvaða viðmið gilda um þennan fjárfesti?",
    "formal": "Fyrirtæki sem nær a.m.k. tveimur af þremur stærðarviðmiðum telst fagfjárfestir. Mörkin í milljónum evra eru 20 í heildareignir, 40 í hreina veltu og 2 í eigið fé. Við ósk um breytta flokkun samkvæmt 54. gr. gilda önnur viðmið. Þau eru að meðaltali tíu umtalsverð viðskipti á ársfjórðungi síðustu fjóra ársfjórðunga á viðeigandi markaði, gerningar og innstæður yfir 500.000 evrum og a.m.k. eins árs viðeigandi starfsreynsla í fjármálageiranum.",
    "simple": "Haltu listunum tveimur aðskildum. Þegar einstaklingur óskar eftir að teljast fagfjárfestir þarf hann að uppfylla minnst tvö af þremur skilyrðum seinni listans. Fyrirtækið þarf líka að meta getu hans, fá skriflega beiðni, vara við minni vernd og fá sérstaka skriflega staðfestingu á að hann skilji afleiðingarnar.",
    "example": "Fyrirtæki á eignir fyrir 23 milljónir evra, veltir 41 milljón og á 1 milljón í eigin fé. Eignir og velta nægja saman þótt eigið fé sé undir mörkum.",
    "ask": "Einstaklingur á nákvæmlega 500.000 evrur í innstæðum og bréfum. Uppfyllir hann fjárhæðarskilyrðið?",
    "answer": "Nei. Fjárhæðin þarf að fara yfir mörkin. Hann gæti þó uppfyllt hin tvö skilyrðin."
  },
  {
    "id": "haefi",
    "g": "reg",
    "title": "Hæfi og tilhlýðileiki",
    "areas": "5.2.4",
    "page": 10,
    "refs": [
      "2021115:46"
    ],
    "ids": [
      "reg-18",
      "reg-19",
      "reg-20",
      "reg-21"
    ],
    "focus": "Er verið að veita ráðgjöf, stýra safni eða taka við pöntun?",
    "formal": "Við ráðgjöf og eignastýringu tekur hæfismat til þekkingar, reynslu, fjárhags, getu til að bera tap, markmiða og áhættuþols. Ef nauðsynlegar upplýsingar vantar er ekki unnt að mæla með viðskiptum. Við skipti þarf að greina kostnað og ávinning. Við aðra þjónustu metur fyrirtækið almennt tilhlýðileika út frá þekkingu og reynslu. Undanþága við hreina framkvæmd er háð sérstökum skilyrðum.",
    "simple": "Hæfi snýst um hvort fjárfestingin henti þér. Tilhlýðileiki snýst um hvort þú skiljir áhættuna. Ef fyrirtæki telur flókinn gerning óviðeigandi þarf það að vara þig við. Ef upplýsingar vantar þarf viðvörunin að segja að ekki sé hægt að meta það.",
    "example": "Una þekkir valrétti vel en þarf allt féð í íbúðarkaup í næsta mánuði. Hún skilur að hún getur tapað öllu iðgjaldinu. Það eitt gerir kaup á valrétti fyrir útborgunina ekki að hæfri ráðleggingu.",
    "ask": "Hvað þarf sérstaklega að kanna þegar ráðgjafi leggur til sjóðaskipti?",
    "answer": "Bera þarf væntanlegan ávinning saman við allan kostnað af skiptunum og upplýsa viðskiptavininn um niðurstöðuna."
  },
  {
    "id": "framkvaemd",
    "g": "reg",
    "title": "Frá ráðgjöf til framkvæmdar og vörslu",
    "areas": "5.2–5.4",
    "page": 10,
    "refs": [],
    "ids": [
      "reg-22",
      "reg-23",
      "reg-24",
      "reg-25",
      "reg-26"
    ],
    "focus": "Hvað greiðir viðskiptavinurinn í heild?",
    "formal": "Óháð ráðgjöf krefst mats á nægilega fjölbreyttu úrvali gerninga og útgefenda. Skráningarskylda getur náð til samskipta sem kunna að leiða til fyrirmæla. Sambærileg fyrirmæli eru almennt afgreidd í móttökuröð. Við bestu framkvæmd fyrir almennan fjárfesti skiptir heildargreiðsla að jafnaði mestu, með hliðsjón af verði og framkvæmdarkostnaði. Vernda þarf eignarrétt viðskiptavina og aðgreina eignir þeirra frá eignum fyrirtækisins.",
    "simple": "Fylgdu einni pöntun frá símtali til afhendingar. Spurðu hvaða vörur voru bornar saman, hvað var skráð, hvaða fyrirmæli bárust fyrst og hvað kaupin kostuðu með gjöldum. Eftir afhendingu þarf að vera hægt að rekja hver á bréfin.",
    "example": "Þú kaupir 400 hluti. Á A kostar hluturinn 90 kr. og gjaldið er 900 kr. Samtals 36.900 kr. Á B er verðið 91 kr. og gjaldið 300 kr. Samtals 36.700 kr. B er 200 kr. hagstæðari ef aðrir þættir eru eins.",
    "ask": "Má sleppa skráningu á símtali eingöngu vegna þess að viðskiptavinur hætti við?",
    "answer": "Nei. Tilgangur og efni samskiptanna geta fellt þau undir skráningarskyldu þótt engin kaup verði."
  },
  {
    "id": "floggun",
    "g": "reg",
    "title": "Reikningsskil, flöggun og sjálfbærni",
    "areas": "6.1 og 6.3–6.4",
    "page": 11,
    "refs": [
      "2021020:7",
      "2023025",
      "sfdr"
    ],
    "ids": [
      "reg-27",
      "reg-28",
      "reg-29",
      "reg-30"
    ],
    "focus": "Hver tilkynnir hverjum og hvenær byrjar fresturinn?",
    "formal": "Útgefendur sem falla undir reglurnar skulu birta ársreikning eins fljótt og auðið er, innan fjögurra mánaða frá árslokum, og sex mánaða uppgjör innan þriggja mánaða frá tímabilslokum. Við mat á flöggun eru mörkin 5, 10, 15, 20, 25, 30, 35, 40, 50, 66⅔ og 90% atkvæða. Telja getur þurft með óbein réttindi og fjármálagerninga. SFDR fjallar sérstaklega um upplýsingar um sjálfbærni við fjármálaþjónustu, meðal annars fyrir samningsgerð.",
    "simple": "Reikningar fylgja dagatalinu. Flöggun fylgir breytingu á atkvæðisrétti. Eigandi tilkynnir útgefanda og Fjármálaeftirlitinu án tafar, í síðasta lagi fjórum viðskiptadögum eftir að skylda stofnast. Útgefandi birtir svo eins fljótt og unnt er, innan þriggja viðskiptadaga frá móttöku.",
    "example": "Ásta fer úr 14,8% í 15%. Hún nær mörkum og þarf að flagga. Ef hún fer síðan í 14,9% fer hún niður fyrir sömu mörk og þarf aftur að athuga skylduna.",
    "ask": "Þarf eigandi alltaf að hafa keypt eða selt til að flöggunarskylda stofnist?",
    "answer": "Nei. Ný útgáfa hluta getur þynnt út atkvæðisrétt eigandans svo hann fari niður fyrir mörk.",
    "quote": [
      "2021020:21",
      "án tafar og eigi síðar en fjórum viðskiptadögum eftir að flöggunarskyldan stofnaðist."
    ],
    "more": [
      10
    ]
  },
  {
    "id": "innherjar",
    "g": "reg",
    "title": "Innherjaupplýsingar og birting",
    "areas": "6.2 og 7.1–7.2",
    "page": 11,
    "refs": [
      "mar",
      "nord"
    ],
    "ids": [
      "reg-31",
      "reg-32",
      "reg-33",
      "reg-34"
    ],
    "focus": "Hvað var vitað þegar ákvörðunin var tekin?",
    "formal": "Samkvæmt 7. gr. MAR þarf að greina hvort upplýsingar séu nægilega nákvæmar, óopinberar, tengist útgefanda eða gerningi og séu líklegar til að hafa veruleg verðáhrif. Notkun við kaup, sölu, breytingu eða afturköllun fyrirmæla getur falið í sér innherjasvik. Ólögmæt miðlun er sjálfstætt brot. Við almenna frestun birtingar þarf tafarlaus birting að geta skaðað lögmæta hagsmuni útgefanda, frestun má ekki vera líkleg til að villa um fyrir almenningi og tryggja verður trúnað.",
    "simple": "Teiknaðu tímalínu. Merktu hvenær einhver fékk vitneskju, hvenær hann breytti fyrirmælum og hvenær almenningur fékk fréttina. Spurðu svo hvort skynsamur fjárfestir hefði líklega notað þessar upplýsingar við ákvörðun sína.",
    "example": "Útgefandi frestar birtingu vegna samningaviðræðna. Nákvæm frásögn lekur og sýnir að trúnaður er brostinn. Þá þarf að birta upplýsingarnar opinberlega eins fljótt og auðið er.",
    "ask": "Er næg vörn að vinur sem fékk innherjaupplýsingar hafi aldrei keypt bréf?",
    "answer": "Nei. Meta þarf hvort miðlunin sjálf hafi verið heimil við eðlilega framkvæmd starfs eða skyldna.",
    "more": [
      10,
      12
    ]
  },
  {
    "id": "markadsmisnotkun",
    "g": "reg",
    "title": "Markaðsmisnotkun og villandi merki",
    "areas": "7.3",
    "page": 12,
    "refs": [
      "mar",
      "nord"
    ],
    "ids": [
      "reg-35"
    ],
    "focus": "Hvaða mynd fær markaðurinn af framboði og eftirspurn?",
    "formal": "Í 12. gr. MAR er meðal annars fjallað um viðskipti, fyrirmæli og aðra háttsemi sem gefur eða er líkleg til að gefa röng eða villandi merki um framboð, eftirspurn eða verð. Aðrar leiðir eru að halda verði á óeðlilegu stigi eða dreifa villandi upplýsingum. Greina þarf aðstæður, lögmætar ástæður og viðurkennda markaðsframkvæmd þar sem slíkt á við. Bannið í 15. gr. nær einnig til tilraunar.",
    "simple": "Tilboð í pantanabók getur haft áhrif á ákvarðanir annarra áður en nokkur viðskipti verða. Skoðaðu mynstrið í heild. Afturköllun ein og sér sannar lítið.",
    "example": "Fjárfestir lækkar kauptilboð eftir opinbera afkomuviðvörun. Verðbreytingin á sér eðlilega skýringu. Ef tilboð voru hins vegar sett inn til að sýna eftirspurn sem var aldrei til staðar þarf að meta villandi áhrif þeirra.",
    "ask": "Þarf að sýna að viðkomandi hafi búið yfir trúnaðarupplýsingum?",
    "answer": "Nei. Hér er spurt um merkin sem markaðurinn fær. Innherjasvik lúta öðrum skilyrðum."
  },
  {
    "id": "yfirtaka",
    "g": "reg",
    "title": "Yfirráð, samstarf og tilboðsskylda",
    "areas": "8.1–8.6",
    "page": 12,
    "refs": [
      "2007108:101"
    ],
    "ids": [
      "reg-36",
      "reg-37"
    ],
    "focus": "Hver ræður atkvæðunum þegar allt er talið?",
    "formal": "Þegar 100. gr. á við skal kanna bein og óbein yfirráð ásamt samstarfsaðilum. Yfirráð geta falist í a.m.k. 30% atkvæðisréttar, samningsbundnum réttindum yfir slíkum atkvæðum eða rétti til að skipa eða víkja frá meirihluta stjórnar. Athuga þarf undanþágur. Almenni fresturinn til að gera öðrum hluthöfum tilboð er fjórar vikur frá því að aðili vissi eða mátti vita um skylduna eða niðurstaða lá fyrir.",
    "simple": "Spyrðu hverjir hafa bundist samtökum um stjórn félagsins. Leggðu saman atkvæði þeirra. Athugaðu svo sérstaklega hvort einnig þurfi að tilkynna breytingu á eignarhlut með flöggun.",
    "example": "Tvö félög fara með 17% og 13% atkvæða og semja um sameiginleg yfirráð. Samtalan er nákvæmlega 30%. Ef reglurnar eiga við og engin undanþága gildir dugar það til að mynda tilboðsskyldu.",
    "ask": "Er fjögurra vikna fresturinn sami frestur og við flöggun?",
    "answer": "Nei. Flöggun eiganda miðast við allt að fjóra viðskiptadaga. Tilboð til annarra hluthafa er önnur aðgerð.",
    "quote": [
      "2007108:100",
      "hafi samanlagt eignast a.m.k. 30% atkvæðisréttar í félaginu,"
    ]
  },
  {
    "id": "sjodir",
    "g": "reg",
    "title": "Verðbréfasjóðir og sérhæfðir sjóðir",
    "areas": "9.1–9.2",
    "page": 13,
    "refs": [
      "2020045",
      "pm",
      "2021116:43"
    ],
    "ids": [
      "reg-38"
    ],
    "focus": "Hvað á hlutdeildarskírteinishafinn og hvernig kemst hann út?",
    "formal": "Verðbréfasjóður (UCITS) lýtur samræmdum reglum um meðal annars heimilar fjárfestingar og áhættudreifingu. Rekstrarfélag annast stýringu en vörsluaðili hefur sérstakar vörslu- og eftirlitsskyldur. Fyrir sérhæfðan sjóð (AIF) þarf að lesa fjárfestingarheimildir, fjárfestahóp og innlausnarskilmála sérstaklega. Hlutdeildarskírteini verðbréfasjóðs eru að meginreglu innleyst að kröfu eigenda eftir reglum sjóðsins.",
    "simple": "Þú átt hlut í sjóði sem á margar eignir. Þú getur beðið um að fá hlutinn innleystan eftir skilmálunum. Athugaðu hvenær gengi er reiknað og hvenær greitt er.",
    "example": "Við lokun markaðar er um tíma ógerlegt að verðmeta stóran hluta eigna. Sérstakar ástæður og sameiginlegir hagsmunir eigenda geta réttlætt tímabundna frestun innlausnar. Hún þarf að ná jafnt til allra skírteina og vara eins stutt og nauðsyn krefur.",
    "ask": "Má gera ráð fyrir daglegri innlausn í öllum sérhæfðum sjóðum?",
    "answer": "Nei. Lesa þarf reglur viðkomandi sjóðs, þar á meðal fyrirvara og innlausnardaga.",
    "quote": [
      "2021116:61",
      "Hlutdeildarskírteini skulu innleyst að kröfu eigenda samkvæmt reglum verðbréfasjóðsins."
    ]
  },
  {
    "id": "skraning",
    "g": "reg",
    "title": "Rafræn eignarskráning og réttarvernd",
    "areas": "10.2–10.7",
    "page": 14,
    "refs": [
      "clearing"
    ],
    "ids": [
      "reg-39"
    ],
    "focus": "Hvenær verður rétturinn varinn gagnvart þriðja manni?",
    "formal": "Samningsstofnun, uppgjör og réttaráhrif skráningar eru aðgreinanleg. Við rafræna eignarskráningu fjármálagerninga hefur skráning hjá verðbréfamiðstöð þýðingu fyrir vernd réttinda gegn skuldheimtumönnum og öðrum sem leiða rétt sinn frá sama aðila. Við mat á forgangi þarf að skoða tímasetningu skráningar og skilyrði 8. gr. um grandleysi eftir því sem við á.",
    "simple": "Kvittun sýnir að samið var um kaupin. Til að leysa úr ágreiningi við aðra um rétt til sömu bréfa þarftu líka að sjá hvenær rétturinn var skráður og hvað aðilarnir vissu.",
    "example": "Samningur er undirritaður á mánudegi. Réttur er skráður hjá verðbréfamiðstöð kl. 11 á miðvikudegi. Sé spurt hvenær réttaráhrif skráningarinnar hefjast er það miðvikudagur kl. 11.",
    "ask": "Er viðskiptadagur alltaf sami dagur og uppgjörsdagur?",
    "answer": "Nei. Verð og magn geta verið ákveðin áður en greiðsla og afhending fara fram.",
    "quote": [
      "2020007:8",
      "Réttaráhrif eignarskráningar teljast vera frá þeirri stundu sem skráning hefur átt sér stað hjá verðbréfamiðstöð."
    ]
  },
  {
    "id": "areidanleiki",
    "g": "reg",
    "title": "Áreiðanleikakönnun og peningaþvætti",
    "areas": "11.1–11.7",
    "page": 14,
    "refs": [
      "2018140:21",
      "pening",
      "tilkn"
    ],
    "ids": [
      "reg-40",
      "reg-41"
    ],
    "focus": "Hver stendur að baki félaginu og hvaðan kemur féð?",
    "formal": "Tilkynningarskyldur aðili auðkennir og sannreynir viðskiptamann, kannar heimild fyrirsvarsmanns, raunverulega eigendur, tilgang og eðli sambandsins og viðhefur viðvarandi eftirlit. Rekja þarf eignarhald og yfirráð til einstaklinga. Stjórnmálaleg tengsl kalla meðal annars á samþykki yfirstjórnar, könnun á uppruna auðs og fjármuna og aukið eftirlit.",
    "simple": "Byrjaðu á nafninu á samningnum. Fylgdu síðan eignarhaldi þar til þú sérð fólkið sem í raun á félagið eða ræður því. Spurðu hvernig viðkomandi eignaðist auð sinn og hvaðan peningarnir í þessum tilteknu kaupum komu.",
    "example": "Eignarhaldsfélag á allt hlutafé í kaupanda. Einstaklingur á eignarhaldsfélagið að fullu. Kanna þarf þann einstakling þótt framkvæmdastjóri annars félags skrifi undir fyrir hönd kaupandans.",
    "ask": "Hver er munurinn á uppruna auðs og uppruna fjármuna?",
    "answer": "Auður getur hafa myndast við áratuga rekstur. Féð í nýjustu viðskiptunum getur komið af tilteknum reikningi eftir sölu eignar.",
    "notice": "Á bls. 14 í 29. útgáfu prófsefnislýsingar stendur nr. 21/2018 við kafla 11. Hér er miðað við lög nr. 140/2018 eins og í leslistanum á bls. 6 og í lagasafni Alþingis.",
    "quote": [
      "2018140:17",
      "fá samþykki yfirstjórnar áður en stofnað er til samningssambands eða viðskipta eða þeim er haldið áfram,"
    ]
  },
  {
    "id": "tryggingar",
    "g": "reg",
    "title": "Trygging fjárfesta og markaðsáhætta",
    "areas": "12.1–12.6",
    "page": 14,
    "refs": [
      "1999098:10"
    ],
    "ids": [
      "reg-42"
    ],
    "focus": "Hvað getur vörsluaðilinn ekki afhent?",
    "formal": "Aðgreina þarf innstæðudeild og verðbréfadeild tryggingasjóðsins. Við kröfu vegna verðbréfa þarf meðal annars að kanna aðild fyrirtækis, hver á kröfuna, hvaða eignir voru í vörslu og hvort lagaskilyrði vegna vanefnda við skil séu uppfyllt. Fjárhæðarmörk og undantekningar skipta máli eftir að bótaskylda hefur verið metin.",
    "simple": "Teldu bréfin áður en þú reiknar verðbreytinguna. Ef þú færð öll þín bréf afhent en markaðsverðið féll hefur þú orðið fyrir fjárfestingartapi. Ef bréf vantar þarf að kanna hver varðveitti þau og hvað gerðist.",
    "example": "Þú átt 80 hluti sem voru keyptir á 500 kr. hver. Þú færð alla 80 afhenta á nýjan vörslureikning en markaðsverðið er 350 kr. Lækkunin, 80 × 150 = 12.000 kr., er markaðstap.",
    "ask": "Dugar gjaldþrot útgefanda eitt til að sýna að vörsluaðili hafi vanefnt skil?",
    "answer": "Nei. Aðskildu fjárhag útgefandans og skyldu þess sem geymir bréfin til að skila þeim."
  },
  {
    "id": "trunadur",
    "g": "eth",
    "title": "Þagnarskylda og vernd uppljóstrara",
    "areas": "1.2 og 1.4",
    "page": 15,
    "refs": [
      "2020040:2",
      "2020040:3",
      "eth"
    ],
    "ids": [
      "eth-1",
      "eth-2"
    ],
    "focus": "Hver þarf að vita af málinu og á hvaða lagagrundvelli?",
    "formal": "Þagnarskylda nær til viðskipta- og einkamálefna viðskiptavina sem starfsmaður fær vitneskju um í starfi. Lög geta heimilað eða skyldað hann til upplýsingagjafar. Við uppljóstrun skiptir máli hvort miðlað sé í góðri trú um lögbrot eða aðra ámælisverða háttsemi, til hvaða aðila sé leitað og hvort skilyrði innri eða ytri uppljóstrunar séu uppfyllt. Verndin nær meðal annars til óréttlátrar meðferðar í starfi.",
    "simple": "Það að hætta í banka veitir þér ekki leyfi til að segja frá viðskiptum nágranna. Ef þú verður hins vegar vör við hugsanlegt brot þarftu að kanna rétta boðleið og hvaða gögn þarf að afhenda. Strangari skilyrði gilda almennt um opinbera birtingu.",
    "example": "Starfsmaður tilkynnir rökstuddan grun eftir lögmætri boðleið. Í kjölfarið missir hann vaktir vegna tilkynningarinnar. Meta þarf hvort skerðingin sé óréttmæt meðferð þótt starfið haldist.",
    "ask": "Hvers vegna skiptir viðtakandi upplýsinganna máli?",
    "answer": "Heimild til að láta lögbæru eftirlitsstjórnvaldi í té gögn heimilar ekki sjálfkrafa birtingu sömu gagna á samfélagsmiðlum.",
    "quote": [
      "2002161:58",
      "Þagnarskyldan helst þótt látið sé af starfi."
    ]
  },
  {
    "id": "hagsmunir",
    "g": "eth",
    "title": "Hagsmunaárekstrar og sanngjörn kynning",
    "areas": "1.1",
    "page": 15,
    "refs": [
      "rules",
      "eth"
    ],
    "ids": [
      "eth-3",
      "eth-4",
      "eth-5"
    ],
    "focus": "Hver hagnast á því að þessi vara verði fyrir valinu?",
    "formal": "Fyrirtæki þarf að greina hagsmunaárekstra og koma í veg fyrir eða stýra þeim. Dugi ráðstafanir ekki til að tryggja með nægilegri vissu að hagsmunir viðskiptavina skaðist ekki þarf tímanlega, skýra lýsingu á árekstri og mótvægisaðgerðum. Upplýsingar, þar á meðal markaðsefni, þurfa að vera sanngjarnar, skýrar og óvillandi. Markaðsefni þarf að vera auðþekkjanlegt.",
    "simple": "Spurðu hvort ráðgjafinn fái meiri greiðslu fyrir að velja einn sjóð en annan. Skoðaðu líka hvort kynningin sýni áhættu og kostnað jafn skilmerkilega og góðu árin. Sönn tala getur gefið ranga heildarmynd.",
    "example": "Sjóður lækkar um 20% og hækkar síðan um 20%. Auglýsing sýnir aðeins síðara árið. Upphaflegar 100 kr. urðu fyrst 80 kr. og síðan 96 kr. Sá sem sér bæði árin sér hvers vegna val á tímabili skiptir máli.",
    "ask": "Dugar almenn klausa um að hagsmunir geti rekist á?",
    "answer": "Nei. Fyrst þarf að stýra árekstrinum. Þegar upplýsa þarf um eftirstæða áhættu þarf lýsingin að gera viðskiptavini kleift að taka upplýsta ákvörðun."
  },
  {
    "id": "leyfi",
    "g": "eth",
    "title": "Starfsleyfi, hæfi og virkur eignarhlutur",
    "areas": "2.0–4.0",
    "page": 16,
    "refs": [
      "1998087",
      "2002161"
    ],
    "ids": [
      "eth-6",
      "eth-7",
      "eth-8"
    ],
    "focus": "Er verið að meta fyrirtækið, starfsmanninn eða eigandann?",
    "formal": "Starfsleyfi afmarkar hvaða þjónustu verðbréfafyrirtæki má veita. Sérstakar kröfur gilda um þá sem veita fjárfestingarráðgjöf eða hafa umsjón með daglegri starfsemi á því sviði sem 40. gr. nær til. Fyrirhuguð öflun virks eignarhlutar kallar á skriflega fyrirframtilkynningu til Fjármálaeftirlitsins. Sama á við um aukningu sem nær eða fer yfir 20%, 30% eða 50%, eða gerir fyrirtækið að dótturfélagi.",
    "simple": "Settu þrjá dálka á blað. Í fyrsta fer leyfi fyrirtækisins, í annan réttindi og þekking starfsmannsins og í þriðja hverjir ráða yfir fyrirtækinu. Sama atvik getur þurft skoðun í öllum dálkum.",
    "example": "Fjárfestir á 26% atkvæða og hyggst fara í 30%. Hann nær einu viðmiðanna og þarf að tilkynna áformin fyrir fram. Skoða þarf eign annarra sem eru í samstarfi við hann.",
    "ask": "Getur starfsmaður með verðbréfaréttindi einn útvíkkað starfsleyfi vinnuveitanda síns?",
    "answer": "Nei. Fyrirtækið þarf sjálft leyfi fyrir þjónustunni og starfsfólkið þarf að uppfylla viðeigandi skilyrði."
  },
  {
    "id": "tilkynning",
    "g": "eth",
    "title": "Grunur um brot og tilkynningar",
    "areas": "1.3",
    "page": 15,
    "refs": [
      "2018140:22",
      "mar",
      "nord",
      "tilkn"
    ],
    "ids": [
      "eth-9"
    ],
    "focus": "Hvaða grunur er uppi og hver á að fá tilkynningu?",
    "formal": "Við grun um peningaþvætti eða fjármögnun hryðjuverka ber að rannsaka viðskiptin og tilkynna tímanlega til skrifstofu fjármálagreininga lögreglu samkvæmt lögum nr. 140/2018. Kanna þarf jafnframt skyldu til að forðast viðskipti. Samkvæmt 16. gr. MAR þurfa meðal annars þeir sem annast faglega fyrirgreiðslu eða framkvæmd viðskipta að tilkynna lögbæru eftirlitsstjórnvaldi um rökstuddan grun um markaðssvik, einnig vegna fyrirmæla.",
    "simple": "Rektu hvað vekur gruninn. Óljós uppruni fjármuna og tilboð sem virðast gefa ranga mynd af verði geta kallað á ólíkar tilkynningar. Fylgdu réttri boðleið innan fyrirtækisins strax og skráðu staðreyndir sem liggja fyrir.",
    "example": "Miðlari sér röð óvenjulegra fyrirmæla sem öll eru dregin til baka. Meta þarf grun um markaðssvik þótt engin greiðsla hafi farið fram. Komi einnig fram grunur um peningaþvætti þarf að meta hann sjálfstætt.",
    "ask": "Þarf að bíða eftir sakfellingu áður en tilkynnt er um grun um peningaþvætti?",
    "answer": "Nei. Tilkynning byggist á grun samkvæmt lögunum. Ábyrgðarmaður eða eftir atvikum regluvörður sér um að koma henni rétta leið."
  },
  {
    "id": "hlutafelog",
    "g": "law",
    "title": "Hlutafjárhækkun, stjórn og arður",
    "areas": "1.5–1.10",
    "page": 18,
    "refs": [
      "1995002:99"
    ],
    "ids": [
      "law-1",
      "law-2",
      "law-3"
    ],
    "focus": "Hvaða aðili innan félagsins má ákveða þetta?",
    "formal": "Við hækkun hlutafjár gegn peningagreiðslu eiga hluthafar að meginreglu forgangsrétt í hlutfalli við eign sína. Kanna þarf frávik og réttindi hlutaflokka. Félagsstjórn fer með stjórn félagsins en framkvæmdastjóri annast daglegan rekstur innan marka. Hluthafafundur ákveður arð innan þess sem lög leyfa og stjórn leggur til eða samþykkir.",
    "simple": "Eigandi getur þurft að kaupa fleiri hluti til að halda sömu prósentu. Stjórn getur lagt til arð en hluthafafundurinn ákveður úthlutun. Framkvæmdastjóri þarf almennt að bera óvenjulegar eða stórfelldar ákvarðanir undir stjórn.",
    "example": "Þú átt 120 af 1.000 hlutum. Gefnir eru út 250 hlutir gegn greiðslu með óbreyttum forgangsrétti. Þú getur keypt 12% × 250 = 30 hluti. Nýtir þú réttinn áttu 150 af 1.250 eða áfram 12%.",
    "ask": "Hver verður hlutdeildin ef þú sleppir áskrift og öll hækkunin selst öðrum?",
    "answer": "120 deilt með 1.250 gefur 9,6%. Fjöldi þinna hluta stendur í stað en hlutfallið lækkar.",
    "quote": [
      "1995002:101",
      "Hluthafafundur tekur ákvörðun um úthlutun arðs eftir að félagsstjórn hefur lagt fram tillögur um það efni."
    ],
    "more": [
      17
    ]
  },
  {
    "id": "tilbod",
    "g": "law",
    "title": "Tilboð, samþykki og afturköllun",
    "areas": "2.1",
    "page": 18,
    "refs": [
      "1936007:4"
    ],
    "ids": [
      "law-4",
      "law-5"
    ],
    "focus": "Hvað komst til skila og hvenær vissi viðtakandinn af því?",
    "formal": "Við samningsgerð þarf að greina samþykkisfrest, efni svars og tímamark afturköllunar. Of seint samþykki eða svar með efnisbreytingu er almennt nýtt tilboð. Athuga þarf undantekningar í 4. og 6. gr. ef sendandi taldi svarið tímabært eða samhljóða og viðtakanda mátti vera það ljóst. Þá getur þurft að mótmæla án ástæðulauss dráttar til að afstýra samningsbindingu.",
    "simple": "Skrifaðu niður tvo tíma. Hvenær barst afturköllunin og hvenær sá viðtakandinn upphaflega tilboðið? Afturköllun þarf að komast til hans áður en eða um leið og hann fær vitneskju um tilboðið. Skoðaðu líka hvort svarið breyti verðinu eða öðrum skilmálum.",
    "example": "Tilboð berst kl. 10.00. Afturköllun berst kl. 10.03. Viðtakandi kynnir sér tilboðið fyrst kl. 10.05. Afturköllunin komst til hans áður en hann fékk vitneskju um tilboðið.",
    "ask": "Seljandi býður 100 hluti á 70 kr. Kaupandi svarar að hann taki alla á 68 kr. Hvað gerðist?",
    "answer": "Kaupandi breytti verðinu. Að jafnaði hafnaði hann tilboðinu og gerði nýtt sem seljandi getur samþykkt.",
    "quote": [
      "1936007:4",
      "Komi samþykki of seint fram, skal skoða það sem nýtt tilboð."
    ]
  },
  {
    "id": "umbod",
    "g": "law",
    "title": "Umboð, sanngirni og vanefndir",
    "areas": "2.3–2.5 og 3.0",
    "page": 18,
    "refs": [
      "1936007:10",
      "1936007:18",
      "2000050:22",
      "2000050:30"
    ],
    "ids": [
      "law-6",
      "law-7"
    ],
    "focus": "Var samið með bindandi hætti og hvað fór úrskeiðis?",
    "formal": "Greindu ytri mörk umboðs frá innri fyrirmælum. Fari umboðsmaður gegn fyrirmælum skiptir vitneskja viðsemjanda máli. Byggist umboðið eingöngu á tilkynningu til umboðsmanns skv. 18. gr. er grandleysi þriðja manns ekki næg vörn. Samkvæmt 36. gr. má víkja samningi til hliðar eða breyta honum að hluta eða öllu leyti eftir heildarmat á sanngirni og góðri viðskiptavenju.",
    "simple": "Skoðaðu fyrst hvað eigandinn sýndi hinum aðilanum og síðan hvað hann sagði fulltrúanum í einrúmi. Ef samningur bindur báða en efndir bregðast skaltu greina töf frá galla. Athugaðu hvaða úrræði eiga við. Við bótakröfu þarf meðal annars að skýra ábyrgðargrundvöll, tjón og orsakatengsl.",
    "example": "Skriflegt umboð sem seljandi sér nær til kaupa fyrir eina milljón. Eigandinn sendir fulltrúanum lægra hámark, 800.000 kr. Seljandi fær líka að sjá þau fyrirmæli fyrir kaupin. Við 900.000 kr. kaup getur hann ekki borið fyrir sig að hann hafi ekki vitað um takmörkunina.",
    "ask": "Þarf ósanngjarnt ákvæði að fella allan samninginn úr gildi?",
    "answer": "Nei. Úrræðið getur falist í að breyta einstöku ákvæði. Staða aðila og atvik bæði við samningsgerð og síðar geta skipt máli.",
    "more": [
      19
    ]
  },
  {
    "id": "krofurod",
    "g": "law",
    "title": "Gjaldþrot, kröfuröð og skilameðferð",
    "areas": "4.1–4.2",
    "page": 19,
    "refs": [
      "1991021:112",
      "2020070"
    ],
    "ids": [
      "law-8",
      "law-9"
    ],
    "focus": "Hvað er eftir þegar röðin kemur að þessum kröfum?",
    "formal": "Flokka þarf kröfur og kanna tryggingarréttindi áður en úthlutun er reiknuð. Almennar kröfur skv. 113. gr. fá sama hlutfall innan flokksins. Eftirstæðar kröfur skv. 114. gr. koma á eftir þeim. Sérstök skilameðferð fjármálafyrirtækja getur meðal annars falið í sér yfirfærslu eigna og skulda eða niðurfærslu og umbreytingu krafna að lögbundnum skilyrðum uppfylltum.",
    "simple": "Byrjaðu með afganginn sem er til skiptanna í þínum flokki. Deildu honum með öllum viðurkenndum kröfum í þeim flokki. Hver fær þá sömu prósentu af sinni kröfu, að hámarki alla kröfuna.",
    "example": "Eftir greiðslu framar settra krafna standa 3 milljónir eftir. Almennar kröfur eru 2 og 6 milljónir. Hlutfallið er 3 ÷ 8 = 37,5%. Kröfuhafar fá 750.000 kr. og 2.250.000 kr. Engu verður úthlutað til eftirstæðra krafna.",
    "ask": "Af hverju má ekki deila þremur milljónum til helminga milli kröfuhafanna?",
    "answer": "Kröfurnar eru misstórar. Jafnræðið felst í sama endurheimtuhlutfalli."
  },
  {
    "id": "ardur",
    "g": "sec",
    "title": "Virði hlutabréfa, arður og V/H",
    "areas": "1.3.13 og 1.3.17–1.3.19",
    "page": 22,
    "refs": [
      "open",
      "val",
      "1995002:101"
    ],
    "ids": [
      "sec-1",
      "sec-2"
    ],
    "focus": "Er arðurinn sem þú fékkst gefinn upp eða sá sem þú átt von á?",
    "formal": "Í líkani Gordons er P₀ = D₁ / (k − g). D₁ er væntur arður næsta tímabils, k ávöxtunarkrafa eigin fjár og g varanlegur vaxtarhraði arðs. Líkanið gerir ráð fyrir k > g. Við breytilegan vöxt má núvirða upphafsárin sérstaklega og reikna lokavirði þegar vöxtur verður stöðugur. V/H er verð á hlut deilt með hagnaði á hlut fyrir skilgreint tímabil.",
    "simple": "Hugsaðu um hlutabréfið sem röð framtíðargreiðslna. Hærri væntur arður hækkar virðið að öðru óbreyttu. Hærri krafa um ávöxtun lækkar það sem þú greiðir í dag. V/H segir hve margar krónur verðs samsvara hverri krónu í hagnaði.",
    "example": "Síðasti arður var 4 kr. og á að vaxa um 5% árlega. • Næsti arður er 4 × 1,05 = 4,20 kr. • Krafan er 11%. Deildu 4,20 með (0,11 − 0,05) og fáðu 70 kr. • Sé hagnaður á hlut 7 kr. er V/H við þetta verð 70 ÷ 7 = 10.",
    "ask": "Hvað gerist ef k og g eru bæði 5%?",
    "answer": "Nefnarinn verður núll. Forsendan um að k sé hærra en g brestur og líkanið skilar engu endanlegu virði."
  },
  {
    "id": "rekstur",
    "g": "sec",
    "title": "Rekstrarvirði, fjárstreymi og WACC",
    "areas": "1.3.6 og 1.3.11–1.3.15",
    "page": 22,
    "refs": [
      "dcf",
      "val"
    ],
    "ids": [
      "sec-3",
      "sec-4",
      "sec-5"
    ],
    "focus": "Til hverra rennur fjárstreymið?",
    "formal": "Frjálst fjárstreymi til félags, FCFF, er rekstrarhagnaður eftir reiknaða skatta að viðbættum afskriftum, að frádreginni fjárfestingu og aukningu í hreinu rekstrarveltufé. Núvirtu FCFF með vegnum fjármagnskostnaði, WACC = E/(D+E) × kE + D/(D+E) × kD × (1−t). D og E eru markaðsvirði vaxtaberandi skulda og eigin fjár, k táknar kostnað hvorrar fjármögnunarleiðar og t skatthlutfall. Fjárstreymi til eigenda, FCFE, er núvirt með kE.",
    "simple": "Fyrirtækið þarf fé til að endurnýja tæki og fjármagna birgðir. Það sem eftir stendur af rekstrarfénu getur nýst bæði lánveitendum og eigendum. Til að finna virði eigendanna dregurðu vaxtaberandi skuldir frá rekstrarvirði og bætir við umframfé, ef engar aðrar leiðréttingar þarf.",
    "example": "Allar fjárhæðir eru í milljónum. Eiginfjárvægi er 60% og skuldavægi 40%. Rekstrarhagnaður eftir skatta er 90, afskriftir 12, fjárfesting 20 og aukning rekstrarveltufjár 6. • Kostnaður eigin fjár er 10%, lánsvextir 5% og skattur 20%. WACC = 0,6 × 10% + 0,4 × 5% × 0,8 = 7,6%. • FCFF = 90 + 12 − 20 − 6 = 76. Haldi það sér árlega til eilífðar er rekstrarvirði 76 ÷ 0,076 = 1.000. • Skuldir 400 og ekkert umframfé gefa eigendum 600.",
    "ask": "Hvers vegna bætum við afskriftum aftur við?",
    "answer": "Þær lækkuðu reiknaðan hagnað en voru ekki útgreiðsla tímabilsins. Raunveruleg fjárfesting er síðan dregin frá.",
    "more": [
      21
    ]
  },
  {
    "id": "nuvir",
    "g": "sec",
    "title": "Skuldabréf, núvirði og ávöxtunarkrafa",
    "areas": "2.1–2.2 og 2.7–2.8",
    "page": 25,
    "refs": [
      "bond",
      "si",
      "lanamal",
      "2008011"
    ],
    "ids": [
      "sec-6",
      "sec-7"
    ],
    "focus": "Hvaða greiðslur fær eigandinn og á hvaða dögum?",
    "formal": "Verð skuldabréfs við vaxtagreiðslu er summa núvirtra framtíðargreiðslna, P = Σ CFₜ / (1 + y)ᵗ. CFₜ er greiðslan á tíma t, y er krafa á greiðslutímabili. Við sömu kröfu á öllum tímabilum táknar y innri vexti greiðsluraðarinnar. Á eingreiðslubréfi án millivaxta kemur aðeins lokagreiðsla til núvirðingar. Samræmdu verðtryggðar greiðslur og raunávöxtunarkröfu eða nafnstærðir og nafnkröfu.",
    "simple": "Skrifaðu hverja greiðslu á rétt ár. Því lengur sem þú bíður eftir krónu, því minna greiðirðu fyrir hana í dag þegar krafan er jákvæð. Vextir á bréfinu segja hvað er greitt. Markaðskrafan ræður núvirðinu.",
    "example": "Bréf að nafnvirði 10.000 kr. greiðir 10% ársvexti og höfuðstól í lok annars árs. Krafan er 6%. • Fyrra ár gefur 1.000 ÷ 1,06 = 943,40 kr. í núvirði. • Seinna ár gefur 11.000 ÷ 1,06² = 9.789,96 kr. • Verðið verður um 10.733,36 kr. Það er yfir nafnvirði því vextir bréfsins eru hærri en krafan.",
    "ask": "Hvert er núvirði 12.100 kr. eftir tvö ár við 10% árskröfu og engar milligreiðslur?",
    "answer": "12.100 ÷ 1,10² = 10.000 kr. Ekki bæta við vaxtagreiðslum sem samningurinn kveður ekki á um.",
    "quote": [
      "lanamal",
      "Óverðtryggð ríkisbréf eru með föstum vöxtum og árlegum vaxtagreiðslum en höfuðstóllinn greiðist í einu lagi í lokin."
    ],
    "more": [
      23
    ]
  },
  {
    "id": "greidslur",
    "g": "sec",
    "title": "Hreint verð, áfallnir vextir og jafngreiðslur",
    "areas": "2.2–2.4 og 2.7",
    "page": 24,
    "refs": [
      "annuity",
      "lanamal",
      "si"
    ],
    "ids": [
      "sec-8",
      "sec-9"
    ],
    "focus": "Er verðið gefið upp á hverjar 100 krónur eða fyrir alla eignina?",
    "formal": "Fullt verð er hreint verð að viðbættum áföllnum vöxtum í sömu einingu. Reiknaðu áfallna vexti eftir dagareglu bréfsins. Við jafngreiðslur í lok tímabila er greiðsla A = P × r / [1 − (1 + r)⁻ⁿ], þar sem P er höfuðstóll, r tímabilsvextir og n fjöldi greiðslna. Við jafnar afborganir er höfuðstólsgreiðslan hins vegar P / n.",
    "simple": "Kaupandi fær venjulega alla næstu vaxtagreiðslu og greiðir seljanda þá vexti sem þegar hafa safnast upp. Í jafngreiðsluláni helst heildargreiðslan óbreytt við fasta vexti en vaxtahlutinn lækkar eftir því sem skuldin minnkar.",
    "example": "Hreint verð er 101,20 og áfallnir vextir 0,60 á hundrað. • Leggðu saman og fáðu 101,80. Við 500.000 kr. nafnvirði greiðirðu 500.000 × 1,018 = 509.000 kr. fyrir óverðtryggt bréf án gjalda. • Í öðru dæmi er 100.000 kr. lán greitt á þremur árum með 5% vöxtum. Árleg jafngreiðsla er 36.720,86 kr. Fyrst fara 5.000 í vexti og 31.720,86 í afborgun.",
    "ask": "Hvernig væri fyrsta greiðslan ef afborganir höfuðstóls væru jafnar í lánsdæminu?",
    "answer": "Hún yrði 100.000 ÷ 3 + 5.000 eða um 38.333,33 kr. Vaxtahlutinn myndi svo lækka.",
    "more": [
      25
    ]
  },
  {
    "id": "vaxtarof",
    "g": "sec",
    "title": "Vaxtanæmi og framvirkir vextir",
    "areas": "2.6 og 2.9",
    "page": 25,
    "refs": [
      "dur",
      "vextir",
      "midi"
    ],
    "ids": [
      "sec-10",
      "sec-11"
    ],
    "focus": "Er spurt um verðbreytingu í dag eða vexti milli tveggja framtíðardaga?",
    "formal": "Macaulay-meðaltími vegur greiðslutíma með hlutdeild greiðslna í núvirði. Aðlagaður (leiðréttur) meðaltími D gefur nálgunina ΔP/P ≈ −D × Δy fyrir litla samhliða hliðrun vaxta. Kúpni skiptir meira máli við stærri breytingar. Fyrir árlega vaxtavexti og eins og tveggja ára eingreiðsluvexti gildir (1+s₂)² = (1+s₁)(1+f₁,₂). Framvirku vextirnir f₁,₂ jafna ávöxtun leiðanna tveggja. Hækkun meginvaxta í yfirlýsingu bankans jafngildir 25 grunnpunktum. Krafa einstakra skuldabréfa getur breyst meira eða minna.",
    "simple": "Þegar markaðsvextir hækka lækkar verð eldri skuldabréfa með föstum greiðslum. Framvirkir vextir svara annarri spurningu. Hvaða vexti þyrfti seinna árið til að tvær eins árs fjárfestingar skiluðu sömu niðurstöðu og ein tveggja ára?",
    "example": "Leiðréttur meðaltími er 4 og krafa hækkar um 25 grunnpunkta. • Breyttu 25 grunnpunktum í 0,0025. Verðið breytist um u.þ.b. −4 × 0,0025 = −1%. • Sé eins árs eingreiðslukrafa 4% og tveggja ára krafa 5% eru framvirkir vextir seinna árs 1,05² ÷ 1,04 − 1 = 6,01%.",
    "ask": "Eru 6,01% örugg spá um framtíðarvexti?",
    "answer": "Nei. Þeir eru reiknaðir út frá vaxtarófinu í dag. Raunverulegir vextir að ári geta orðið aðrir.",
    "quote": [
      "midi",
      "Peningastefnunefnd Seðlabanka Íslands hefur ákveðið að hækka vexti bankans um 0,25 prósentur."
    ]
  },
  {
    "id": "framvirkt",
    "g": "sec",
    "title": "Framvirkir samningar og vaxtaskipti",
    "areas": "3.2–3.3",
    "page": 26,
    "refs": [
      "swaps"
    ],
    "ids": [
      "sec-12",
      "sec-13"
    ],
    "focus": "Hvað er ákveðið í dag og hvað greiðist síðar?",
    "formal": "Framvirkt verð eignar án tekna eða geymslukostnaðar er F₀ = S₀ × (1 + r)ᵀ með árlegri vaxtasamsetningu, stundarverði S₀ og fjármögnunarvöxtum r. Upphafsvirði samnings á markaðskjörum er almennt núll. Við lok fær kaupstaða Sₜ − K í hreinu uppgjöri miðað við samningsverðið K. Í einföldum vaxtaskiptum í sömu mynt er vaxtamunur reiknaður af viðmiðunarhöfuðstól og tímabroti.",
    "simple": "Þú getur keypt eign í dag með láni eða samið um kaup eftir ár. Ef hvorug leið á að skila áhættulausum umframhagnaði þarf seinna verðið að endurspegla fjármögnunina. Í vaxtaskiptum skiptast aðilar á föstum og breytilegum vaxtagreiðslum.",
    "example": "Stundarverð er 2.000 kr. og ársvextir 6%. • Framvirkt ársverð er 2.000 × 1,06 = 2.120 kr. Verði eignin 2.180 kr. við lok fær kaupstaðan 60 kr. • Í vaxtaskiptum fær aðili 7% og greiðir 5% af 10 milljónum í hálft ár. Nettó fær hann 10.000.000 × 0,02 × 0,5 = 100.000 kr.",
    "ask": "Er samningsverðið 2.120 kr. upphæð sem kaupandi greiðir almennt strax?",
    "answer": "Nei. Það er umsamið verð við afhendingu. Upphafsvirði og afhendingarverð eru ólíkar stærðir."
  },
  {
    "id": "valrettir",
    "g": "sec",
    "title": "Kaupréttur, söluréttur og jafngildi",
    "areas": "3.4",
    "page": 27,
    "refs": [
      "opt",
      "riskfree"
    ],
    "ids": [
      "sec-14",
      "sec-15",
      "sec-16"
    ],
    "focus": "Hver má velja og hvaða iðgjald greiddi hann?",
    "formal": "Við lok er útborgun keypts kaupréttar max(Sₜ − K, 0) og keypts söluréttar max(K − Sₜ, 0). Til að finna hagnað þarf að taka tillit til iðgjalds og eftir atvikum fjármögnunar. Fyrir evrópska valrétti á sama arðlausa hlut með sama lokadag og nýtingarverð gildir C + PV(K) = P + S₀. C táknar verð kaupréttar og P verð söluréttar.",
    "simple": "Kaupréttur gerir þér kleift að kaupa á föstu verði ef markaðurinn hækkar. Söluréttur leyfir þér að selja á föstu verði ef hann lækkar. Með því að eiga bæði hlut og sölurétt seturðu gólf undir lokavirði fyrir kostnað.",
    "example": "Kaupréttur með nýtingarverð 100 kostar 7. Lokaverðið er 104. • Rétturinn greiðir 104 − 100 = 4 en afkoman er 4 − 7 = −3 án vaxta. • Við lokaverðið 82 gefur söluréttur með sama nýtingarverði 18. Hlutur og söluréttur eru þá saman 82 + 18 = 100 fyrir kostnað.",
    "ask": "C er 8, núvirði K er 95 og hlutur kostar 100. Hvert er verð söluréttar samkvæmt jafngildinu?",
    "answer": "P = 8 + 95 − 100 = 3. Báðar hliðar jöfnunnar skila sömu lokagreiðslu.",
    "more": [
      26
    ]
  },
  {
    "id": "gengi",
    "g": "sec",
    "title": "Gjaldeyrisvörn og ávöxtun í krónum",
    "areas": "4.1–4.10",
    "page": 27,
    "refs": [
      "fx",
      "pen",
      "bis"
    ],
    "ids": [
      "sec-17",
      "sec-18",
      "sec-19"
    ],
    "focus": "Hve margar krónur kostar ein eining erlendu myntarinnar?",
    "formal": "Þegar S er krónur á erlenda einingu er eins árs framvirkt jafnvægisgengi F = S × (1 + krónuvextir) / (1 + erlendir vextir) við tryggt vaxtajafnvægi og án kostnaðar. Óvarin krónuávöxtun er (1 + erlend ávöxtun) × (lokagengi / upphafsgengi) − 1. Ákvarðaðu fyrst hvort verja eigi framtíðarkröfu eða greiðsluskyldu. Í apríl 2019 mældi BIS daglega veltu á gjaldeyrismörkuðum heimsins að meðaltali 6.600 milljarða Bandaríkjadala.",
    "simple": "Ef þú átt að greiða evrur síðar geturðu samið um að kaupa þær framvirkt. Ef þú átt að fá evrur geturðu samið um að selja þær. Þegar evran kostar fleiri krónur verður óvarin evrueign verðmætari í krónum að öðru óbreyttu.",
    "example": "Evra kostar 150 kr. Krónuvextir eru 7% og evruvextir 3%. • Framvirkt ársgengi verður 150 × 1,07 ÷ 1,03 ≈ 155,83 kr. á evru. • Í óvörðu safni hækkar bréf um 8% í evrum og evra lækkar um 5% í krónum. Krónuávöxtun er 1,08 × 0,95 − 1 = 2,6%.",
    "ask": "Af hverju fæst önnur niðurstaða en 8% mínus 5%?",
    "answer": "Gengisbreytingin verkar á alla lokafjárhæðina, líka 8% hækkunina. Þess vegna margföldum við vaxtarstuðlana.",
    "more": [
      28
    ]
  },
  {
    "id": "ahaetta",
    "g": "port",
    "title": "Ávöxtun, fylgni og áhættudreifing",
    "areas": "1.2",
    "page": 29,
    "refs": [
      "risks",
      "net"
    ],
    "ids": [
      "port-1",
      "port-2",
      "port-3",
      "port-4"
    ],
    "focus": "Hvernig hreyfast eignirnar saman?",
    "formal": "Vænt ávöxtun safns er vegið meðaltal væntrar ávöxtunar eigna þess. Fyrir tvær eignir er dreifnin σ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂σ₁σ₂ρ. Hér táknar w vægi, σ staðalfrávik og ρ fylgni. Taktu kvaðratrót til að fá staðalfrávik safnsins. Skilvirkt safn býður hæstu vænta ávöxtun fyrir tiltekna áhættu og lægstu áhættu fyrir þá ávöxtun.",
    "simple": "Tvær eignir sem sveiflast sjaldan í takt geta jafnað hvor aðra út. Fjöldi verðbréfa segir því aðeins hluta sögunnar. Dreifing getur minnkað áhættu sem fylgir einu fyrirtæki en sameiginleg áföll geta náð til alls markaðarins.",
    "example": "Eignir A og B vega hvor um sig 50%. Vænt ávöxtun er 8% og 4%, staðalfrávik 20% og 10% og fylgni núll. • Vænt ávöxtun er 0,5 × 8% + 0,5 × 4% = 6%. • Dreifnin er 0,5² × 0,2² + 0,5² × 0,1² = 0,0125. • Kvaðratrótin gefur 11,18% staðalfrávik.",
    "ask": "Hvert yrði staðalfrávikið með fullkominni jákvæðri fylgni?",
    "answer": "Við fylgni +1 og jákvæð vægi fæst vegið meðaltal staðalfrávikanna, hér 15%. Þá hverfur þessi dreifingarávinningur.",
    "more": [
      31
    ]
  },
  {
    "id": "beta",
    "g": "port",
    "title": "Beta, CAPM og skilvirkni markaða",
    "areas": "1.1–1.2",
    "page": 29,
    "refs": [
      "port",
      "eff"
    ],
    "ids": [
      "port-5",
      "port-6",
      "port-7"
    ],
    "focus": "Hvaða áhættu verðleggur líkanið?",
    "formal": "Beta er samdreifni ávöxtunar eignar og markaðar deilt með dreifni markaðsávöxtunar. Í CAPM er vænt ávöxtun rᶠ + β × [E(rᴍ) − rᶠ]. Beta safns er vegið meðaltal betagilda. Veik skilvirkni lýtur að sögulegum markaðsgögnum, hálfsterk að öllum opinberum upplýsingum og sterk einnig að óopinberum upplýsingum.",
    "simple": "Beta lýsir því hve næm ávöxtunin hefur verið fyrir hreyfingum markaðarins. Hátt beta eitt og sér segir lítið um áhættu af mistökum eins fyrirtækis. Við spurningar um skilvirkni skaltu finna hvaða upplýsingar fjárfestirinn vill nota til að ná forskoti.",
    "example": "Safn er að 75% í eign með beta 1,2 og 25% í áhættulausri eign með beta 0. • Beta safns er 0,75 × 1,2 = 0,9. • Áhættulausir vextir eru 3% og vænt markaðsávöxtun 9%. • CAPM gefur 3% + 0,9 × (9% − 3%) = 8,4%.",
    "ask": "Hvaða form skilvirkni á sérstaklega við þegar unnið er úr nýbirtum ársreikningi?",
    "answer": "Hálfsterka formið. Ársreikningurinn er opinber og markaðurinn ætti samkvæmt tilgátunni að endurspegla upplýsingarnar í verði."
  },
  {
    "id": "stefna",
    "g": "port",
    "title": "Fjárfestingarstefna, tími og endurstilling",
    "areas": "3.3–3.5",
    "page": 32,
    "refs": [
      "net",
      "verd6"
    ],
    "ids": [
      "port-8",
      "port-16"
    ],
    "focus": "Hvenær verður að vera hægt að nota peningana?",
    "formal": "Fjárfestingarstefna tengir ávöxtunarmarkmið og áhættugetu við tímahorn, lausafjárþörf, skatta og aðrar skorður. Við endurstillingu er núvirði eignaflokks borið saman við markvægi margfaldað með virði safns. Taka þarf tillit til heimilla vikmarka, viðskiptakostnaðar og inn- og útgreiðslna.",
    "simple": "Skrifaðu fyrst niður hvaða útgjöld bíða og hvenær þau falla til. Ef greiðsla er á næsta leiti getur verið dýrt að þurfa að selja tregseljanlegar eignir í flýti. Næst skaltu skoða hvort safnið hafi færst frá þeirri skiptingu sem ákveðin var.",
    "example": "Safn er 12 milljónir. Markmiðið er 40% hlutabréf en þau eru nú 5,4 milljónir. • Markvirðið er 12 × 0,40 = 4,8 milljónir. • Munurinn er 600.000 kr. Þegar heildin er föst þarf að færa þá upphæð frá hlutabréfum í aðra flokka til að ná markinu, fyrir kostnað.",
    "ask": "Gæti nýtt innstreymi nægt til að laga vægin án sölu?",
    "answer": "Já. Ef 1,5 milljónum er bætt við aðra flokka verður heildin 13,5 og 5,4 ÷ 13,5 = 40%.",
    "more": [
      31
    ]
  },
  {
    "id": "sjodsgengi",
    "g": "port",
    "title": "Hrein eign, sjóðsgengi og gjöld",
    "areas": "2.1–2.2",
    "page": 30,
    "refs": [
      "etf",
      "fund",
      "2021116",
      "2020045"
    ],
    "ids": [
      "port-9",
      "port-10"
    ],
    "focus": "Hve margar einingar kaupir fjárhæðin eftir gjöld?",
    "formal": "Hrein eign sjóðs er markaðsvirði eigna að frádregnum skuldum. Gengi hverrar einingar fæst með því að deila hreinni eign með útistandandi einingum. Aðgreina þarf kaup- og innlausnargjöld frá viðvarandi umsýslukostnaði sem þegar kann að hafa lækkað hreina eign. Við samanburð á sjóðum þarf sama tímabil og sama meðferð gjalda.",
    "simple": "Reiknaðu fyrst hvað yrði eftir ef sjóðurinn greiddi allar skuldir. Deildu afganginum með fjölda eininga. Reiknaðu síðan hve mikið af innborguninni fer í raun til kaupa þegar búið er að taka gjaldið.",
    "example": "Eignir eru 630 milljónir, skuldir 30 milljónir og einingar 4 milljónir. • Gengi er (630 − 30) ÷ 4 = 150 kr. • Af 60.000 kr. greiðslu fer 1% í gjald eða 600 kr. • Eftir standa 59.400 kr. sem kaupa 396 einingar á 150 kr.",
    "ask": "Á að draga umsýslugjald aftur frá birtu gengi sem þegar tekur mið af því?",
    "answer": "Nei. Þá væri sami kostnaður talinn tvisvar. Skoðaðu sérstaklega gjöld sem fjárfestir greiðir beint.",
    "more": [
      31
    ]
  },
  {
    "id": "arangur",
    "g": "port",
    "title": "Sharpe, Treynor og alfa Jensens",
    "areas": "2.3.2–2.3.5",
    "page": 31,
    "refs": [
      "port",
      "indices",
      "icex"
    ],
    "ids": [
      "port-12",
      "port-13",
      "port-14",
      "port-15"
    ],
    "focus": "Hvaða áhætta er í nefnaranum?",
    "formal": "Sharpe = (rₚ − rᶠ) / σₚ mælir umframávöxtun á einingu heildaráhættu. Treynor = (rₚ − rᶠ) / βₚ notar kerfisbundna áhættu. Alfa Jensens = rₚ − [rᶠ + βₚ(rᴍ − rᶠ)] mælir frávik frá CAPM. rₚ, rᶠ og rᴍ eru ávöxtun safns, áhættulauss kosts og markaðar á sama tímabili. Viðmið þarf að endurspegla stefnu og fjárfestingarkosti safnsins.",
    "simple": "Byrjaðu á að draga áhættulausa vexti frá ávöxtun safnsins. Þegar spurt er um Sharpe deilirðu með sveiflum safnsins. Fyrir Treynor deilirðu með beta. Fyrir alfa finnurðu hvaða ávöxtun líkanið sagði til um og dregur hana frá raunverulegri ávöxtun.",
    "example": "Safn skilar 10%, markaður 8%, áhættulausir vextir eru 4%, staðalfrávik 12% og beta 0,8. • Sharpe = (10 − 4) ÷ 12 = 0,50. • Treynor = (10% − 4%) ÷ 0,8 = 7,5% á betaeiningu. • Alfa = 10% − [4% + 0,8 × (8% − 4%)] = 2,8 prósentustig.",
    "ask": "Tvö söfn hafa sömu jákvæðu umframávöxtun og sama beta. Hvað ef annað sveiflast meira?",
    "answer": "Treynor verður sá sami. Safnið með hærra staðalfrávik fær lægra Sharpe-hlutfall."
  },
  {
    "id": "sparnadur",
    "g": "port",
    "title": "Faldmeðaltal, reglulegur sparnaður og hegðun",
    "areas": "2.3.2 og 3.6–3.9",
    "page": 32,
    "refs": [
      "avg2",
      "portF",
      "bias",
      "pension",
      "verd",
      "1997129",
      "verd6",
      "lifa"
    ],
    "ids": [
      "port-11",
      "port-17",
      "port-18"
    ],
    "focus": "Hver er raunveruleg breyting á eigninni yfir allt tímabilið?",
    "formal": "Faldmeðaltal ávöxtunar yfir n jafnlöng tímabil er n-ta rótin af margfeldi vaxtarstuðlanna að frádregnum einum. Meðalkaupverð við regluleg kaup er heildarkostnaður deilt með heildarfjölda eininga. Tímasetning innborgana getur valdið mun á ávöxtun sjóðs og fjárfestis. Við mat á viðbótarlífeyrissparnaði þarf einnig að aðgreina eigið framlag, mótframlag, ávöxtun og skattlagningu.",
    "simple": "Sama upphæð kaupir fleiri einingar þegar verðið er lágt. Haltu utan um einingarnar í stað þess að reikna einfalt meðaltal verðanna. Gættu líka að staðfestingarhneigð. Skráðu hvaða upplýsingar myndu fá þig til að skipta um skoðun áður en þú byrjar að lesa.",
    "example": "Þú kaupir fyrir 6.000 kr. á genginu 60 og svo fyrir 6.000 á genginu 100. • Fyrst fást 100 einingar og síðan 60. • Meðalkaupverð er 12.000 ÷ 160 = 75 kr. • Í sérstöku dæmi hækkar verð um 10% og lækkar svo um 10%. Stuðullinn verður 1,10 × 0,90 = 0,99 og faldmeðaltal á tímabil um −0,50%.",
    "ask": "Hvers vegna er einfalt meðaltal +10% og −10% villandi um lokavirði?",
    "answer": "Lækkunin er reiknuð af hærri fjárhæð. Upphaflegar 100 kr. verða 110 og enda í 99.",
    "more": [
      31
    ]
  },
  {
    "id": "pantanir",
    "g": "trade",
    "title": "Kauphöll, uppboð og tegundir tilboða",
    "areas": "1.1–1.2",
    "page": 34,
    "refs": [
      "nas",
      "market2",
      "order"
    ],
    "ids": [
      "trade-1",
      "trade-2",
      "trade-3",
      "trade-4",
      "trade-11"
    ],
    "focus": "Hvort ræður meiru, verðmörkin eða hraðinn?",
    "formal": "Aðalmarkaður Nasdaq Iceland er skipulegur markaður en First North er markaðstorg fjármálagerninga (MTF). Í uppboði er leitað verðs sem hámarkar parað magn með tilliti til reglna um jafnstöðu. Í samfelldum viðskiptum mætast samrýmanleg tilboð jafnóðum. Viðskipti sem aðilar semja um utan vettvangs geta verið tilkynningarskyld eftir á.",
    "simple": "Kauptilboð með hámarksverði setur þak á það sem þú greiðir en getur orðið óafgreitt. Markaðstilboð sækir í tiltæk sölutilboð og getur farið yfir mörg verðþrep. Í uppboði takmarkast magnið á hverju verði af þeirri hlið sem býður færri hluti.",
    "example": "Í uppboði vilja kaupendur kaupa 900 hluti á 50 kr. eða hærra og seljendur selja 600 á 50 kr. eða lægra. • Á 50 kr. má para minnstu töluna, 600. • Á 51 kr. eru sambærilegar tölur 750 og 800. Þá má para 750. • Sé þetta allt verðbilið með mögulegri pörun og verðin aðeins tvö vinnur 51 kr.",
    "ask": "Hvað ef hæsta kaupverð er 50 og lægsta söluverð 51 í samfelldum viðskiptum?",
    "answer": "Tilboðin mætast ekki. Það þarf nýtt eða breytt tilboð til að viðskipti verði.",
    "more": [
      33
    ]
  },
  {
    "id": "dypt",
    "g": "trade",
    "title": "Dýpt, verðbil og veltuhraði",
    "areas": "1.2.2.3",
    "page": 34,
    "refs": [
      "market",
      "order"
    ],
    "ids": [
      "trade-5",
      "trade-6",
      "trade-7"
    ],
    "focus": "Hversu mikið er hægt að kaupa á besta verði?",
    "formal": "Verðbil er lægsta söluverð að frádregnu hæsta kaupverði. Hlutfallslegt verðbil fæst hér með því að deila verðbilinu með miðverðinu, meðaltali kaup- og söluverðs. Dýpt lýsir magni á verðþrepum. Veltuhraði fyrir tímabil er viðskiptavirði deilt með meðalmarkaðsvirði þegar unnið er með virðistölur.",
    "simple": "Besta söluverðið er aðeins fyrsta línan í bókinni. Þegar þú kaupir meira en þar stendur þarftu að skoða næstu línu. Veltuhraði segir hve mikil viðskipti hafa orðið miðað við stærð markaðarins.",
    "example": "Besta kaupverð er 99 og söluverð 101. • Miðverð er 100 og hlutfallslegt bil 2 ÷ 100 = 2%. • Fáist 40 hlutir á 101 og 60 á 103 kostar pöntun á 100 hlutum 40 × 101 + 60 × 103 = 10.220. • Meðalverðið er 102,20 fyrir gjöld.",
    "ask": "Velta er 15 milljarðar og meðalmarkaðsvirðið 60 milljarðar. Hver er veltuhraðinn?",
    "answer": "15 ÷ 60 = 25% á tímabilinu. Sama bréf getur hafa skipt oft um hendur."
  },
  {
    "id": "skortstada",
    "g": "trade",
    "title": "Afkoma skortsölu og lokun stöðu",
    "areas": "1.2.2.4",
    "page": 34,
    "refs": [
      "short",
      "ss2"
    ],
    "ids": [
      "trade-8",
      "trade-9"
    ],
    "focus": "Hvað kostar að kaupa aftur og skila bréfunum?",
    "formal": "Við hefðbundna skortsölu fær seljandi bréf að láni, selur og kaupir síðar til að skila. Afkoma fyrir skatta er fjöldi × (söluverð − endurkaupsverð) að frádregnum lántökukostnaði, gjöldum og eftir atvikum arðsjöfnun. Verðhækkun getur valdið veðköllum og þvingaðri lokun staða. Fræðilega er tap af óvarinni skortstöðu án efri marka.",
    "simple": "Þú skuldar ákveðinn fjölda hluta. Þegar þeir hækka verður dýrara að útvega þá aftur. Ef margir þurfa að kaupa á sama tíma getur eftirspurnin ýtt verði enn hærra.",
    "example": "Seldir eru 200 hlutir á 75 kr. og keyptir aftur á 68 kr. • Verðmunur gefur 200 × 7 = 1.400 kr. • Lántaka kostar 250 kr., önnur gjöld 100 kr. og arðsjöfnun 200 kr. • Eftir standa 850 kr.",
    "ask": "Hvað ef endurkaupsverð verður 80 kr. en gjöld og arðsjöfnun óbreytt?",
    "answer": "Verðmunurinn er −1.000 kr. Kostnaðurinn 550 kr. bætist við tapið sem verður 1.550 kr."
  },
  {
    "id": "visitala",
    "g": "trade",
    "title": "Vísitölur, kauphallarsjóðir og fjárfestingarstíll",
    "areas": "1.2.2.5, 1.5 og 2.2",
    "page": 34,
    "refs": [
      "indices",
      "etfb",
      "etf",
      "icex"
    ],
    "ids": [
      "trade-10",
      "trade-14",
      "trade-15"
    ],
    "focus": "Hvernig er vægi reiknað og hvað kostar að kaupa sjóðinn?",
    "formal": "Í markaðsvirðisveginni vísitölu ræðst vægi af markaðsvirði, stundum leiðréttu fyrir floti. Framlag er upphafsvægi sinnum ávöxtun. Heildarávöxtunarvísitala tekur mið af endurfjárfestum greiðslum. Kauphallarsjóður (ETF) er keyptur og seldur á markaðsverði sem getur vikið frá hreinni eign á einingu. Stefna sjóðs getur byggst á vísitölu eða virkri stýringu. Í reglum Nasdaq fyrir OMXI15 er gert ráð fyrir allt að 15 bréfum og meðal annars horft til seljanleika við val þeirra.",
    "simple": "Stærsta félagið getur ráðið miklu um daglega breytingu vísitölunnar. Þegar þú skoðar sjóð skaltu lesa hvernig hann velur fyrirtæki. Sá sem velur nýlega sigurvegara í von um áframhaldandi hækkun fylgir verðleitni. Mótstraumsfjárfestir leitar tækifæra í öfuga átt.",
    "example": "A vegur 60% og hækkar um 5%. B vegur 40% og lækkar um 2%. • Framlag A er 3 prósentustig en B dregur frá 0,8. Vísitalan hækkar um 2,2%. • Sjóður sem kostar 102 þegar hrein eign á einingu er 100 er seldur með 102 ÷ 100 − 1 = 2% álagi.",
    "ask": "Tryggir nafnið kauphallarsjóður að sjóður fylgi vísitölu?",
    "answer": "Nei. Heitið segir hvernig viðskipti með einingar fara fram. Fjárfestingarstefna segir hvernig eignir eru valdar.",
    "more": [
      35,
      36
    ]
  },
  {
    "id": "uppgjor",
    "g": "trade",
    "title": "Jöfnun og afhending gegn greiðslu",
    "areas": "1.3",
    "page": 35,
    "refs": [
      "uppg",
      "clearing",
      "2020007:8"
    ],
    "ids": [
      "trade-12",
      "trade-13"
    ],
    "focus": "Hvenær verða verðbréfin og peningarnir afhent?",
    "formal": "Eftir viðskipti þarf að stemma af skilmála og reikna skuldbindingar. Jöfnun getur falið í sér færslu margra skuldbindinga í nettóstöðu. Við endanlegt uppgjör fara greiðsla og afhending fram. Afhending gegn greiðslu (DvP) tengir lokafærslu verðbréfa og fjármuna og dregur þannig úr höfuðstólsáhættu. Lausafjáráhætta og áhætta af endurnýjun viðskipta geta verið til staðar.",
    "simple": "Að ná saman um verð er fyrsta skrefið. Næst kemur uppgjörskerfið því á hreint hver á að skila hverju. Þegar afhending er háð greiðslu minnka líkur á því að annar afhendi allt og fái ekkert til baka.",
    "example": "A kaupir 100 hluti á 50 og selur 70 hluti á 52 með sama uppgjörsdegi. • Ef heimilt er að jafna báðar hliðar fær A 30 hluti nettó. • A þarf að greiða 5.000 − 3.640 = 1.360 kr. nettó án gjalda.",
    "ask": "Getur kaupandi þurft meira lausafé ef uppgjör tefst þrátt fyrir DvP?",
    "answer": "Já. Seinkun getur haft áhrif á aðrar greiðslur jafnvel þó hvorugur aðilinn missi höfuðstólinn."
  },
  {
    "id": "tilbodsgengi",
    "g": "trade",
    "title": "Kaup- og sölugengi á millibankamarkaði",
    "areas": "4.0 og 5.0",
    "page": 36,
    "refs": [
      "pen",
      "skr",
      "reibo",
      "midi"
    ],
    "ids": [
      "trade-16"
    ],
    "focus": "Frá sjónarhóli hvers er gengið skráð?",
    "formal": "Gengistilboð sýnir kaupverð og söluverð tilboðsgjafa á grunngjaldmiðli í hinni myntinni. Við EUR/ISK er evran grunngjaldmiðill. Við snúning gengis þarf að víxla hliðum og taka margföldunarandhverfu. Á krónumarkaði er hins vegar samið um lán í krónum til mismunandi tíma og vextir eru gefnir upp eftir lánstíma.",
    "simple": "Lestu fyrst hvað bankinn er að gera. Þegar þú kaupir evrur selur bankinn þær og þú notar sölugengið. Þegar þú skilar evrum til bankans kaupir hann þær og þú færð kaupgengið.",
    "example": "Bankinn sýnir 149,20 og 149,80 kr. á evru. • Kaup á 800 evrum kosta 800 × 149,80 = 119.840 kr. • Ef þú selur strax aftur færðu 800 × 149,20 = 119.360 kr. • Munurinn er 480 kr. áður en sérstök gjöld bætast við.",
    "ask": "Hvoru genginu beitir þú þegar íslenskur útflytjandi selur bankanum evrur?",
    "answer": "Kaupgengi bankans, hér 149,20 kr. Bankinn kaupir evrurnar."
  },
  {
    "id": "skattur",
    "g": "econ",
    "title": "Söluhagnaður, vaxtatekjur og skattstofn",
    "areas": "1.1–1.5",
    "page": 37,
    "refs": [
      "tax",
      "gains",
      "lifa",
      "2003090:66",
      "2003090:18",
      "2004014",
      "hagna"
    ],
    "ids": [
      "econ-1",
      "econ-2",
      "econ-3"
    ],
    "focus": "Hvaða tekjur eru skattskyldar og hvaða ár á við?",
    "formal": "Aðgreina þarf söluhagnað, arð, vexti og starfstengdar greiðslur. Við sölu hlutabréfa skiptir skattalegt stofnverð máli. Kanna þarf reglur um meðalverð, tap, frítekjumark, tegund tekna og tekjuár áður en fjárhæð er reiknuð. Skoða þarf starfskjör við kauprétti, frádrátt iðgjalda við lífeyrissparnað og sérstakar reglur um erfðafjárskatt við arf.",
    "simple": "Byrjaðu á því sem þú græddir. Athugaðu hvaða frádráttur er heimill fyrir einmitt þessar tekjur og hve mikið er eftir af honum. Reiknaðu svo skatt af því sem stendur eftir. Tölurnar í dæminu eru tilbúnar til æfinga. Flettu gildandi fjárhæðum upp fyrir rétt ár.",
    "example": "Bréf seljast á 850.000 kr. Stofnverð er 600.000 kr. • Hagnaður er 250.000 kr. Gerum ráð fyrir að 50.000 kr. megi draga frá þessum hagnaði í dæminu. • Stofninn verður 200.000 kr. og gefið skatthlutfall er 20%. Skatturinn verður 40.000 kr. • Hagnaður eftir skatt er 210.000 kr.",
    "ask": "Hver er ávöxtun 5% vaxta eftir 20% skatt ef allir vextirnir eru skattskyldir?",
    "answer": "5% × (1 − 0,20) = 4%. Skatturinn reiknast af vöxtunum. Höfuðstóllinn er ekki vaxtatekjur."
  },
  {
    "id": "framleidsla",
    "g": "econ",
    "title": "Landsframleiðsla, sparnaður og raunvöxtur",
    "areas": "2.1.1–2.1.4 og 2.2",
    "page": 37,
    "refs": [
      "vlf"
    ],
    "ids": [
      "econ-4",
      "econ-5"
    ],
    "focus": "Hvað var framleitt innanlands og hvað skýrist af verðlaginu?",
    "formal": "Með ráðstöfunaruppgjöri er verg landsframleiðsla Y = C + I + G + X − M, þar sem C er einkaneysla, I fjármunamyndun og birgðabreytingar, G samneysla, X útflutningur og M innflutningur. Í einföldu lokuðu hagkerfi er þjóðhagslegur sparnaður Y − C − G jafn fjárfestingu. Til að finna raunvöxt úr nafnvexti framleiðslu þarf viðeigandi verðvísitölu landsframleiðslu.",
    "simple": "Innflutt vara getur þegar verið talin með í neyslu eða fjárfestingu. Þess vegna er innflutningurinn dreginn frá. Þegar framleiðsluverðmæti vex skaltu spyrja hversu mikið magn jókst og hve mikið verð hækkaði.",
    "example": "Neysla er 550, fjárfesting 180, samneysla 220, útflutningur 300 og innflutningur 250 milljarðar. • VLF = 550 + 180 + 220 + 300 − 250 = 1.000 milljarðar. • Næsta ár verður VLF 1.092 á verðlagi þess árs. Verðvísitala VLF hækkar um 4%. • Raunvöxtur er 1,092 ÷ 1,04 − 1 = 5%.",
    "ask": "Hækkar VLF um allt kaupverðið ef heimili kaupir innflutt tæki?",
    "answer": "Nei. Innflutningsverðið dregst frá. Innlend verslunar- og þjónustustarfsemi getur hins vegar skapað virðisauka.",
    "more": [
      38
    ]
  },
  {
    "id": "kaupmattur",
    "g": "econ",
    "title": "Neysluverð, kaupmáttur og raunvextir",
    "areas": "2.1.5–2.1.7",
    "page": 37,
    "refs": [
      "vnv",
      "growth"
    ],
    "ids": [
      "econ-6",
      "econ-7"
    ],
    "focus": "Hvað er hægt að kaupa fyrir lokafjárhæðina?",
    "formal": "Verðbólga tímabils er π = VNV við lok / VNV í upphafi − 1. Til að færa fjárhæð á verðlag annars tíma er margfaldað með hlutfalli vísitölu viðmiðunartíma og vísitölu upprunatíma. Raunávöxtun er (1 + i) / (1 + π) − 1 þar sem i er nafnávöxtun á sama tímabili. Mismunurinn i − π er nálgun.",
    "simple": "Reikningurinn þinn getur sýnt fleiri krónur þótt þú getir keypt minna fyrir þær. Berðu vöxt peninganna saman við hækkun verðlags með því að deila stuðlunum hvorum í annan.",
    "example": "Vísitala fer úr 600 í 630 og 100.000 kr. verða 108.000 kr. • Verðbólga er 630 ÷ 600 − 1 = 5%. • Lokafjárhæð á upphafsverðlagi er 108.000 × 600 ÷ 630 ≈ 102.857 kr. • Kaupmáttur jókst því um 2,86%.",
    "ask": "Hvers vegna er 30 stiga hækkun vísitölunnar ekki 30% verðbólga?",
    "answer": "Deila þarf hækkuninni með upphafsgildinu. Þrjátíu stig af 600 eru 5%."
  }
];
