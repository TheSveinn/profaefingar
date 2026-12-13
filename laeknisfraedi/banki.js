"use strict";
{
  const references = {
    trans: ["OpenStax · 5.2 Passive Transport","https://openstax.org/books/biology-2e/pages/5-2-passive-transport"],
    frumIs: ["Vísindavefurinn · Hver eru helstu líffæri dýra- og plöntufrumu og hvaða hlutverki gegna þau?","https://www.visindavefur.is/svar.php?id=2987"],
    org2: ["OpenStax · 4.4 The Endomembrane System and Proteins","https://openstax.org/books/biology-2e/pages/4-4-the-endomembrane-system-and-proteins"],
    oxy: ["OpenStax · 7.4 Oxidative Phosphorylation","https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation"],
    photo: ["OpenStax · 8.1 Overview of Photosynthesis","https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis"],
    dna: ["OpenStax · 14.2 DNA Structure and Sequencing","https://openstax.org/books/biology-2e/pages/14-2-dna-structure-and-sequencing"],
    directionIs: ["Vísindavefurinn · Stefna DNA og RNA","https://www.visindavefur.is/svar.php?id=5040"],
    nuc: ["OpenStax · 3.5 Nucleic Acids","https://openstax.org/books/biology-2e/pages/3-5-nucleic-acids"],
    gene: ["OpenStax · 15.3 Eukaryotic Transcription","https://openstax.org/books/biology-2e/pages/15-3-eukaryotic-transcription"],
    mei: ["OpenStax · 11.1 The Process of Meiosis","https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis"],
    trait: ["OpenStax · 12.3 Laws of Inheritance","https://openstax.org/books/biology-2e/pages/12-3-laws-of-inheritance"],
    rna: ["OpenStax · 15.1 The Genetic Code","https://openstax.org/books/biology-2e/pages/15-1-the-genetic-code"],
    mut: ["OpenStax · 14.6 DNA Repair","https://openstax.org/books/biology-2e/pages/14-6-dna-repair"],
    blod2Is: ["Vísindavefurinn · Hvað er hjartahringur?","https://www.visindavefur.is/svar.php?id=7025"],
    heart: ["OpenStax · 40.3 Mammalian Heart and Blood Vessels","https://openstax.org/books/biology-2e/pages/40-3-mammalian-heart-and-blood-vessels"],
    breath: ["OpenStax · 39.2 Gas Exchange across Respiratory Surfaces","https://openstax.org/books/biology-2e/pages/39-2-gas-exchange-across-respiratory-surfaces"],
    hormone: ["OpenStax · 37.3 Regulation of Body Processes","https://openstax.org/books/biology-2e/pages/37-3-regulation-of-body-processes"],
    end: ["OpenStax · 37.5 Endocrine Glands","https://openstax.org/books/biology-2e/pages/37-5-endocrine-glands"],
    adh: ["OpenStax · 41.5 Hormonal Control of Osmoregulatory Functions","https://openstax.org/books/biology-2e/pages/41-5-hormonal-control-of-osmoregulatory-functions"],
    vistIs: ["Vísindavefurinn · Hvað er fæðukeðja og fæðupíramídi?","https://www.visindavefur.is/svar.php?id=71232"],
    eco: ["OpenStax · 46.2 Energy Flow through Ecosystems","https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems"],
    calvin: ["OpenStax · 8.3 Using Light Energy to Make Organic Molecules","https://openstax.org/books/biology-2e/pages/8-3-using-light-energy-to-make-organic-molecules"],
    natural: ["OpenStax · 19.2 Population Genetics","https://openstax.org/books/biology-2e/pages/19-2-population-genetics"],
    island: ["Vísindavefurinn · Eru hraun jarðar í stöðugri hringrás?","https://www.visindavefur.is/svar.php?id=89816"],
    tect2: ["Vísindavefurinn · Hvað veldur jarðskjálftum?","https://www.visindavefur.is/svar.php?id=47958"],
    seasons2: ["NASA · Árstíðir","https://spaceplace.nasa.gov/seasons/en/"],
    cycle: ["OpenStax · 46.3 Biogeochemical Cycles","https://openstax.org/books/biology-2e/pages/46-3-biogeochemical-cycles"],
    efn2: ["HÍ · 2. Frumefni og sameindir","https://edbook.hi.is/undirbuningur_efn/kafli02.html"],
    elect: ["OpenStax · 2.3 Atomic Structure and Symbolism","https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"],
    efn5: ["HÍ · 5. Efnatengi","https://edbook.hi.is/undirbuningur_efn/kafli05.html"],
    ions: ["OpenStax · 2.6 Ionic and Molecular Compounds","https://openstax.org/books/chemistry-2e/pages/2-6-molecular-and-ionic-compounds"],
    polar: ["OpenStax · 7.6 Molecular Structure and Polarity","https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"],
    inter: ["OpenStax · 10.1 Intermolecular Forces","https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"],
    carbox: ["OpenStax · 20.3 Aldehydes, Ketones, Carboxylic Acids, and Esters","https://openstax.org/books/chemistry-2e/pages/20-3-aldehydes-ketones-carboxylic-acids-and-esters"],
    mass: ["OpenStax · 3.1 Formula Mass and the Mole Concept","https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept"],
    mol: ["OpenStax · 3.3 Molarity","https://openstax.org/books/chemistry-2e/pages/3-3-molarity"],
    efn3: ["HÍ · 3. Efnahvörf","https://edbook.hi.is/undirbuningur_efn/kafli03.html"],
    stoich: ["OpenStax · 4.3 Reaction Stoichiometry","https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry"],
    efn10: ["HÍ · 10. Sýrur og basar","https://edbook.hi.is/undirbuningur_efn/kafli10.html"],
    acid: ["OpenStax · 14.2 pH and pOH","https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh"],
    conj: ["OpenStax · 14.1 Brønsted-Lowry Acids and Bases","https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases"],
    redox: ["OpenStax · 4.2 Classifying Chemical Reactions","https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"],
    efn9: ["HÍ · 9. Efnajafnvægi","https://edbook.hi.is/undirbuningur_efn/kafli09.html"],
    lechat: ["OpenStax · 13.3 Shifting Equilibria: Le Châtelier’s Principle","https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle"],
    catalyst: ["OpenStax · 12.7 Catalysis","https://openstax.org/books/chemistry-2e/pages/12-7-catalysis"],
    percent: ["OpenStax · 6.2 Solve General Applications of Percent","https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent"],
    stae2: ["HÍ · 2. Jöfnur og ójöfnur","https://edbook.hi.is/undirbuningur_stae/kafli02.html"],
    stae9: ["HÍ · 9. Meira um föll","https://edbook.hi.is/undirbuningur_stae/kafli09.html"],
    stae104g3: ["HÍ · 3. Afleiður","https://edbook.hi.is/stae104g/kafli03.html"],
    stae104g5: ["HÍ · 5. Könnun falla","https://edbook.hi.is/stae104g/kafli05.html"],
    integral: ["HÍ · 6. Heildun","https://edbook.hi.is/stae104g/kafli06.html"],
    stae3: ["HÍ · 3. Rúmfræði","https://edbook.hi.is/undirbuningur_stae/kafli03.html"],
    stae7: ["HÍ · 7. Hornaföll","https://edbook.hi.is/undirbuningur_stae/kafli07.html"],
    likindi: ["HÍ · Hermann Þórisson, Líkindareikningur, bls. 2–5","https://hermann.hi.is/LoT/uploads/Likindareikningur_2022.pdf#page=5"],
    prob: ["OpenStax · 3.1 Terminology","https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology"],
    grunni4: ["HÍ · 4. Lýsandi tölfræði","https://edbook.hi.is/tolfraedi_fra_grunni/kafli04.html"],
    grunni5: ["HÍ · 5. Líkindafræðileg undirstaða","https://edbook.hi.is/tolfraedi_fra_grunni/kafli05.html"],
    edl3: ["HÍ · 3. Hraði og hröðun","https://edbook.hi.is/undirbuningur_edl/kafli03.html"],
    edl5: ["HÍ · 5. Kraftar","https://edbook.hi.is/undirbuningur_edl/kafli05.html"],
    edl6: ["HÍ · 6. Orka","https://edbook.hi.is/undirbuningur_edl/kafli06.html"],
    work: ["OpenStax · 7.7 Power","https://openstax.org/books/college-physics-2e/pages/7-7-power"],
    press: ["OpenStax · 11.4 Variation of Pressure with Depth in a Fluid","https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid"],
    elec: ["OpenStax · 21.1 Resistors in Series and Parallel","https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel"],
    ohm: ["OpenStax · 20.2 Ohm’s Law: Resistance and Simple Circuits","https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits"],
    waves: ["OpenStax · 16.9 Waves","https://openstax.org/books/college-physics-2e/pages/16-9-waves"],
    course: ["Leskafli á vefnum",null],
    refract: ["OpenStax · 25.3 The Law of Refraction","https://openstax.org/books/college-physics-2e/pages/25-3-the-law-of-refraction"],
    langa: ["Vísindavefurinn · Hvers vegna má mér ekki langa?","https://www.visindavefur.is/svar.php?id=63921"],
    fallord: ["Málvísir · Fallorð, bls. 6–18","https://vefir.mms.is/flettibaekur/namsefni/malvisir-handbok_um_malfraedi/files/assets/common/downloads/publication.pdf#page=8"],
    vid: ["Málvísir · Viðtengingarháttur","https://vefir.mms.is/flettibaekur/namsefni/malvisir-handbok_um_malfraedi/files/assets/common/downloads/publication.pdf#page=58"],
    auka: ["Málvísir · Aðalsetningar og aukasetningar, bls. 36–37","https://vefir.mms.is/flettibaekur/namsefni/malvisir-handbok_um_malfraedi/files/assets/common/downloads/publication.pdf#page=38"],
    hug2: ["Hugfinnur · Myndhverfing og myndmál, bls. 54","https://vefir.mms.is/flettibaekur/namsefni/hugfinnur/56/"],
    hug: ["Hugfinnur · Líking, bls. 46","https://vefir.mms.is/flettibaekur/namsefni/hugfinnur/48/"],
    islsaga: ["Vísindavefurinn · Aldur og uppruni Íslendingasagna","https://www.visindavefur.is/svar.php?id=194"],
    rom: ["Vísindavefurinn · Hvað er rómantík eða rómantíska stefnan?","https://www.visindavefur.is/svar.php?id=17905"],
    connect: ["Purdue OWL · Tengiorð og samhengi","https://owl.purdue.edu/owl/general_writing/mechanics/transitions_and_transitional_devices/transitional_devices.html"],
    address: ["Cambridge · Address","https://dictionary.cambridge.org/dictionary/english/addressing"],
    engverb: ["Cambridge · Samræmi frumlags og sagnar","https://dictionary.cambridge.org/grammar/british-grammar/subject-verb-agreement"],
    cond: ["British Council · Skilyrðissetningar í þátíð","https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed?authuser=0&page=1"],
    few2: ["Cambridge · Less og fewer","https://dictionary.cambridge.org/grammar/british-grammar/less-and-fewer"],
    soc: ["OpenStax · 5.3 Agents of Socialization","https://openstax.org/books/introduction-sociology-3e/pages/5-3-agents-of-socialization"],
    social: ["Á ferð um samfélagið · Staða og hlutverk","https://vefir.mms.is/flettibaekur/namsefni/a_ferd_um_samfelagid/41/"],
    roles: ["OpenStax · 4.3 Social Constructions of Reality","https://openstax.org/books/introduction-sociology-3e/pages/4-3-social-constructions-of-reality"],
    sanction: ["OpenStax · 7.1 Deviance and Control","https://openstax.org/books/introduction-sociology-3e/pages/7-1-deviance-and-control"],
    moving: ["OpenStax · 9.2 Social Stratification and Mobility in the United States","https://openstax.org/books/introduction-sociology-3e/pages/9-2-social-stratification-and-mobility-in-the-united-states"],
    pop: ["Vísindavefurinn · Hvernig má skilgreina hugtakið þýði og hvað greinir það frá úrtaki?","https://www.visindavefur.is/svar.php?id=6352"],
    method: ["OpenStax · 2.2 Research Methods","https://openstax.org/books/introduction-sociology-3e/pages/2-2-research-methods"],
    sag: ["Alþingi · Saga þingsins, bls. 6–10","https://www.althingi.is/media/sogulegt/Althingi2010_islenska_feb2024-smal-.pdf"],
    france2: ["Élysée · 14. júlí 1789","https://www.elysee.fr/french-presidency/bastille-day-14-july"],
    wwi: ["USHMM · Fyrri heimsstyrjöld","https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-its-aftermath-key-dates?series=199"],
    depress: ["Seðlabanki Bandaríkjanna · Kreppan mikla","https://www.federalreservehistory.org/essays/great-depression"],
    un: ["Sameinuðu þjóðirnar · Stofnsáttmáli","https://www.un.org/en/about-us/un-charter"],
    industry: ["Vísindavefurinn · Getið þið sagt mér eitthvað um iðnbyltinguna?","https://www.visindavefur.is/svar.php?id=5385"],
    primary: ["Library of Congress · Frumheimildir","https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/"],
    learn: ["OpenStax · 6.2 Classical Conditioning","https://openstax.org/books/psychology-2e/pages/6-2-classical-conditioning"],
    conditioning: ["Sálfræði · Atferlisfræði (PDF)","https://www.gba.is/salsju/glaerur/atferli2.pdf"],
    oper: ["OpenStax · 6.3 Operant Conditioning","https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning"],
    memory: ["Vísindavefurinn · Hvernig fer heilinn í okkur að því að muna?","https://www.visindavefur.is/svar.php?id=607"],
    mem: ["OpenStax · 8.1 How Memory Functions","https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions"],
    bias: ["OpenStax · 7.3 Problem Solving","https://openstax.org/books/psychology-2e/pages/7-3-problem-solving"],
    dan: ["Danube Region · Dóná, bls. 5","https://waterquality.danube-region.eu/content/uploads/sites/13/2022/01/danube-cards.pdf#page=5"],
    suez: ["Stjórnarráð Íslands · Súesskurður, bls. 21","https://www.stjornarradid.is/media/utanrikisraduneyti-media/media/utgafa/vef_skyrsla.pdf#page=21"],
    thj: ["Vísindavefurinn · Hver er lengsta á á Íslandi og hvað er hún löng?","https://www.visindavefur.is/svar.php/?id=2212"],
    hvan: ["Náttúruminjasafn Íslands · Öræfajökull","https://nmsi.is/molar/eldfjall/oraefajokull/"],
    unesco: ["UNESCO · Hlutverk","https://www.unesco.org/en/brief"],
    who: ["WHO · Höfuðstöðvar","https://www.who.int/about/contact-us"],
    lax: ["Forlagið · Sjálfstætt fólk","https://www.forlagid.is/vara/sjalfstaett-folk"],
    picasso: ["Museo Reina Sofía · Guernica","https://www.museoreinasofia.es/en/collection/artwork/guernica-0"],
    leif: ["Tónlistarmiðstöð Íslands · Hekla, op. 52","https://shop.icelandmusic.is/verk/jon-leifs/hekla-op-52/3624"],
    jupiter: ["NASA · Júpíter","https://science.nasa.gov/jupiter/facts/"],
    light: ["NASA · Ljósár","https://spaceplace.nasa.gov/light-year/en/"],
    atmos: ["NASA · Jörðin","https://science.nasa.gov/earth/facts/"],
    word: ["OpenStax · 2.7 Logical Arguments","https://openstax.org/books/contemporary-mathematics/pages/2-7-logical-arguments"],
    ratio: ["OpenStax · 5.6 Ratios and Rate","https://openstax.org/books/prealgebra-2e/pages/5-6-ratios-and-rate"],
    spurious: ["Vísindavefurinn · Hvað er sýndarfylgni?","https://www.visindavefur.is/svar.php?id=84412"],
    logic: ["Vísindavefurinn · Hvað er gagnrýnin hugsun?","https://www.visindavefur.is/svar.php?id=65785"],
    study: ["OpenStax · 2.3 Analyzing Findings","https://openstax.org/books/psychology-2e/pages/2-3-analyzing-findings"],
    union: ["OpenStax · 3.3 Two Basic Rules of Probability","https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability"],
    ethics: ["Læknafélag Íslands · Siðareglur lækna, I.–III. kafli (PDF)","https://www.lis.is/static/files/Frettir/codex-ethicus-2021-9.-utgafa-1.pdf"],
    sale: ["OpenStax · 6.3 Solve Sales Tax, Commission, and Discount Applications","https://openstax.org/books/prealgebra-2e/pages/6-3-solve-sales-tax-commission-and-discount-applications"],
    stae1: ["HÍ · 1. Algebra","https://edbook.hi.is/undirbuningur_stae/kafli01.html"],
    indep: ["OpenStax · 3.2 Independent and Mutually Exclusive Events","https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events"],
    newton: ["OpenStax · 4.5 Normal, Tension, and Other Examples of Forces","https://openstax.org/books/college-physics-2e/pages/4-5-normal-tension-and-other-examples-of-forces"],
    heat: ["OpenStax · 14.2 Temperature Change and Heat Capacity","https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity"],
    pow: ["OpenStax · 20.4 Electric Power and Energy","https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy"],
    freq: ["OpenStax · 16.2 Period and Frequency in Oscillations","https://openstax.org/books/college-physics-2e/pages/16-2-period-and-frequency-in-oscillations"],
    yield: ["OpenStax · 4.4 Reaction Yields","https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields"],
    titrun: ["OpenStax · 14.7 Acid-Base Titrations","https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations"],
    efn6: ["HÍ · 6. Kjörgaslögmálið","https://edbook.hi.is/undirbuningur_efn/kafli06.html"],
    gas: ["OpenStax · 9.2 Relating Pressure, Volume, Amount, and Temperature: The Ideal Gas Law","https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law"],
    efn7: ["HÍ · 7. Varmaefnafræði","https://edbook.hi.is/undirbuningur_efn/kafli07.html"],
    bond: ["OpenStax · 7.2 Covalent Bonding","https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"],
    eq: ["OpenStax · 13.1 Chemical Equilibria","https://openstax.org/books/chemistry-2e/pages/13-1-chemical-equilibria"],
    cell: ["OpenStax · 4.3 Eukaryotic Cells","https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells"],
    rnaIs: ["Vísindavefurinn · Hvað er DNA og RNA og hvert er hlutverk þeirra?","https://www.visindavefur.is/svar.php?id=175"],
    transl: ["OpenStax · 15.5 Ribosomes and Protein Synthesis","https://openstax.org/books/biology-2e/pages/15-5-ribosomes-and-protein-synthesis"],
    carbs: ["OpenStax · 3.2 Carbohydrates","https://openstax.org/books/biology-2e/pages/3-2-carbohydrates"],
    lipid: ["OpenStax · 3.3 Lipids","https://openstax.org/books/biology-2e/pages/3-3-lipids"],
    macro: ["OpenStax · 3.4 Proteins","https://openstax.org/books/biology-2e/pages/3-4-proteins"],
    met: ["OpenStax · 6.5 Enzymes","https://openstax.org/books/biology-2e/pages/6-5-enzymes"],
    digest: ["OpenStax · 34.3 Digestive System Processes","https://openstax.org/books/biology-2e/pages/34-3-digestive-system-processes"],
    mit: ["OpenStax · 10.2 The Cell Cycle","https://openstax.org/books/biology-2e/pages/10-2-the-cell-cycle"],
    rep: ["OpenStax · 14.3 Basics of DNA Replication","https://openstax.org/books/biology-2e/pages/14-3-basics-of-dna-replication"],
    mend: ["OpenStax · 12.2 Characteristics and Traits","https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits"],
    litn: ["Vísindavefurinn · Hvað getið þið sagt mér um litningavíxl?","https://www.visindavefur.is/svar.php?id=3651"],
    blodIs: ["Vísindavefurinn · Úr hverju er blóð?","https://www.visindavefur.is/svar.php?id=2704"],
    blood: ["OpenStax · 40.2 Components of the Blood","https://openstax.org/books/biology-2e/pages/40-2-components-of-the-blood"],
    org: ["OpenStax · 34.1 Digestive Systems","https://openstax.org/books/biology-2e/pages/34-1-digestive-systems"],
    kid: ["OpenStax · 41.2 The Kidneys and Osmoregulatory Organs","https://openstax.org/books/biology-2e/pages/41-2-the-kidneys-and-osmoregulatory-organs"],
    sym: ["OpenStax · 45.6 Community Ecology","https://openstax.org/books/biology-2e/pages/45-6-community-ecology"],
    gist: ["Kjarnaskógur · Ásætur á trjám","https://www.kjarnaskogur.is/post/epiphyte"],
    food: ["OpenStax · 46.1 Ecology of Ecosystems","https://openstax.org/books/biology-2e/pages/46-1-ecology-of-ecosystems"],
    pronoun: ["British Council · Tilvísunarsetningar","https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/relative-clauses-defining-relative-clauses"],
    few: ["British Council · Magnorð","https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/quantifiers"],
    conds: ["British Council · Skilyrðissetningar","https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second?page=4"],
    present: ["British Council · Núliðin tíð","https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect"],
    past: ["British Council · Þáliðin tíð","https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/past-perfect"],
    passive: ["British Council · Þolmynd","https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/passives"],
    vanta: ["Íslensk nútímamálsorðabók · Vanta","https://islenskordabok.arnastofnun.is/leit/vanta/ofl/v"],
    ordflokkar: ["Málvísir · Orð og orðflokkar, bls. 5–27","https://vefir.mms.is/flettibaekur/namsefni/malvisir-handbok_um_malfraedi/files/assets/common/downloads/publication.pdf#page=7"],
    nema: ["Eiríkur Rögnvaldsson · Nema, bls. 3–4","https://eirikur.hi.is/Nema.pdf"],
    soclearn: ["OpenStax · 5.2 Why Socialization Matters","https://openstax.org/books/introduction-sociology-3e/pages/5-2-why-socialization-matters"],
    norm: ["OpenStax · 3.2 Elements of Culture","https://openstax.org/books/introduction-sociology-3e/pages/3-2-elements-of-culture"],
    mobility: ["OpenStax · 9.1 What Is Social Stratification?","https://openstax.org/books/introduction-sociology-3e/pages/9-1-what-is-social-stratification"],
    wwii: ["USHMM · Síðari heimsstyrjöld í Evrópu","https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-europe"],
    cold: ["Utanríkisráðuneyti Bandaríkjanna · Austur-Evrópa 1989","https://history.state.gov/milestones/1989-1992/fall-of-communism"],
    soviet: ["Utanríkisráðuneyti Bandaríkjanna · Lok Sovétríkjanna","https://history.state.gov/milestones/1989-1992/collapse-soviet-union"],
    euaustria: ["ESB · Austurríki","https://european-union.europa.eu/principles-countries-history/eu-countries/austria_en"],
    euhungary: ["ESB · Ungverjaland","https://european-union.europa.eu/principles-countries-history/eu-countries/hungary_en"],
    euslovakia: ["ESB · Slóvakía","https://european-union.europa.eu/principles-countries-history/eu-countries/slovakia_en"],
    euczechia: ["ESB · Tékkland","https://european-union.europa.eu/principles-countries-history/eu-countries/czechia_en"],
    euestonia: ["ESB · Eistland","https://european-union.europa.eu/principles-countries-history/eu-countries/estonia_en"],
    eulatvia: ["ESB · Lettland","https://european-union.europa.eu/principles-countries-history/eu-countries/latvia_en"],
    eulithuania: ["ESB · Litháen","https://european-union.europa.eu/principles-countries-history/eu-countries/lithuania_en"],
    eupoland: ["ESB · Pólland","https://european-union.europa.eu/principles-countries-history/eu-countries/poland_en"],
    eucroatia: ["ESB · Króatía","https://european-union.europa.eu/principles-countries-history/eu-countries/croatia_en"],
    euslovenia: ["ESB · Slóvenía","https://european-union.europa.eu/principles-countries-history/eu-countries/slovenia_en"],
    eubulgaria: ["ESB · Búlgaría","https://european-union.europa.eu/principles-countries-history/eu-countries/bulgaria_en"],
    euromania: ["ESB · Rúmenía","https://european-union.europa.eu/principles-countries-history/eu-countries/romania_en"],
    eudenmark: ["ESB · Danmörk","https://european-union.europa.eu/principles-countries-history/eu-countries/denmark_en"],
    eufinland: ["ESB · Finnland","https://european-union.europa.eu/principles-countries-history/eu-countries/finland_en"],
    eusweden: ["ESB · Svíþjóð","https://european-union.europa.eu/principles-countries-history/eu-countries/sweden_en"],
    euireland: ["ESB · Írland","https://european-union.europa.eu/principles-countries-history/eu-countries/ireland_en"],
    eumalta: ["ESB · Malta","https://european-union.europa.eu/principles-countries-history/eu-countries/malta_en"],
    eucyprus: ["ESB · Kýpur","https://european-union.europa.eu/principles-countries-history/eu-countries/cyprus_en"],
    eugreece: ["ESB · Grikkland","https://european-union.europa.eu/principles-countries-history/eu-countries/greece_en"],
    euitaly: ["ESB · Ítalía","https://european-union.europa.eu/principles-countries-history/eu-countries/italy_en"],
    euportugal: ["ESB · Portúgal","https://european-union.europa.eu/principles-countries-history/eu-countries/portugal_en"],
    euspain: ["ESB · Spánn","https://european-union.europa.eu/principles-countries-history/eu-countries/spain_en"],
    eunetherlands: ["ESB · Holland","https://european-union.europa.eu/principles-countries-history/eu-countries/netherlands_en"],
    eubelgium: ["ESB · Belgía","https://european-union.europa.eu/principles-countries-history/eu-countries/belgium_en"],
    mercury: ["NASA · Merkúríus","https://science.nasa.gov/mercury/facts/"],
    venus: ["NASA · Venus","https://science.nasa.gov/venus/facts/"],
    mars: ["NASA · Mars","https://science.nasa.gov/mars/facts/"],
    saturn: ["NASA · Satúrnus","https://science.nasa.gov/saturn/facts/"],
    uranus: ["NASA · Úranus","https://science.nasa.gov/uranus/facts/"],
    neptune: ["NASA · Neptúnus","https://science.nasa.gov/neptune/facts/"],
    unicef: ["UNICEF · Starfsemi","https://www.unicef.org/what-we-do"],
    unhcr: ["UNHCR · Hlutverk","https://www.unhcr.org/about-unhcr"],
    unesco2: ["UNESCO · Heimsminjaskrá","https://www.unesco.org/en/world-heritage"],
    redcross: ["ICRC · Hlutverk","https://www.icrc.org/en/who-we-are"],
    imf: ["IMF · Starfsemi","https://www.imf.org/en/About/Factsheets/IMF-at-a-Glance"],
    who2: ["WHO · Hlutverk","https://www.who.int/about/"],
    munch: ["Nasjonalmuseet · Ópið","https://www.nasjonalmuseet.no/en/collection/object/NG.M.00939"],
    vangogh: ["MoMA · Stjörnunótt","https://www.moma.org/collection/works/79802"],
    mona: ["Louvre · Mona Lisa","https://www.louvre.fr/en/explore/the-palace/from-the-mona-lisa-to-the-wedding-feast-at-cana"],
    geo: ["Vísindavefurinn · Hver er röð heimsálfanna, frá þeirri stærstu til þeirrar minnstu?","https://www.visindavefur.is/svar.php?id=1362"],
    nile: ["National Geographic · Níl","https://education.nationalgeographic.org/resource/nile-river/"],
    pana: ["Panamaskurður · Saga og skipastigar","https://pancanal.com/en/history-of-the-panama-canal/"],
    sea: ["Vísindavefurinn · Hvert er stærsta úthafið?","https://www.visindavefur.is/svar.php?id=2330"],
    research: ["OpenStax · 2.2 Approaches to Research","https://openstax.org/books/psychology-2e/pages/2-2-approaches-to-research"],
    rights: ["Alþingi · Lög um réttindi sjúklinga, 11. gr.","https://www.althingi.is/lagas/nuna/1997074.html#G11"],
    helsinki: ["WMA · Helsinki-yfirlýsingin, 25.–27. og 31. gr.","https://www.wma.net/policies-post/wma-declaration-of-helsinki/"]
  };
  function cite(id,ref,family=id){
    const q=questions[id];
    q.family=family;
    q.references=ref.split(" ").map(k=>references[k]);
    if(q.references.some(v=>!v))throw Error("Heimild vantar "+id+" "+ref);
  }
  const fmt=x=>String(+x.toFixed(5)).replace(".",",");
  const top=n=>Array.from(String(n),c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[c]).join("");
  function item(id,part,ref,prompt,answers,why,family){
    const opts=answers.map(String);
    if(new Set(opts).size!==4 || opts.length!==4)throw Error("Svarmöguleikar "+id);
    add(id,part,prompt,opts,why);
    cite(id,ref,family);
  }
  // Föst afbrigði. Röð í hverri töflu ræður auðkennum vistaðra svara.
  function series(key,part,ref,rows,make){
    rows.forEach((row,i)=>{
      const [prompt,value,unit,steps,distractors=[],limits=[]]=make(...row);
      const id=key+"-"+(i+1);
      const suffix=unit?(unit==="%"?"%":" "+unit):"";
      const choices=[value];
      const scale=value===0?1:10**Math.floor(Math.log10(Math.abs(value)));
      for(const x of [...distractors,value+scale,value-scale,value*2,value/2,value+2*scale,value*3,value+3*scale,value/4,value*4,value+4*scale]){
        if(choices.length===4)break;
        if(/^(rok-|nat-|sta-sammengi)/.test(key) && !unit && !Number.isInteger(x))continue;
        if(!Number.isFinite(x)||x<(limits[0]??0)||x>(limits[1]??Infinity))continue;
        if(choices.every(y=>fmt(y)!==fmt(x)))choices.push(x);
      }
      item(id,part,ref,prompt,choices.map(x=>fmt(x)+suffix),steps+" = "+fmt(value)+suffix+".",key);
    });
  }
  // Verkefni í pari prófa annars vegar merkingu og hins vegar beitingu.
  function concepts(key,part,defaultRef,data){
    const rows=data.trim().split("\n").map(line=>line.trim().split("|"));
    rows.forEach(([name,definition,question,reason,ref=defaultRef],i)=>{
      const tag=key+"-"+(i+1);
      const grouped=key==="nat-blod" || key==="nat-vist";
      const other=rows.filter((_,j)=>j!==i && (!grouped || Math.floor(i/4)===Math.floor(j/4)));
      const options=column=>[rows[i],...[0,1,2].map(n=>other[(n+i)%other.length])].map(r=>r[column]);
      item(tag+"a",part,ref,`Hvaða lýsing á best við hugtakið „${name}“?`,options(1),reason,tag);
      item(tag+"b",part,ref,question,options(0),definition+" "+reason,tag);
    });
  }
  function cases(key,part,ref,choices,rows){
    rows.trim().split("\n").forEach((line,i)=>{
      const [answer,question,explanation,extra=ref]=line.trim().split("|");
      const target=choices[+answer];
      item(key+"-"+(i+1),part,extra,question,[target,...choices.filter(x=>x!==target)],explanation,key+"-"+answer);
    });
  }

  // Stærðfræði
  series("sta-verd",1,"sale",[[3200,15],[4800,35],[7500,12],[6400,25],[2500,18]],(p,d)=>[
    `Verð vöru er ${p} kr. fyrir ${d}% afslátt. Hvað greiðir kaupandi?`,p*(1-d/100),"kr",`Eftir standa ${100-d}% af verði. ${p} · ${fmt(1-d/100)}`,[p*d/100,p*(1+d/100),p-d]]);
  series("sta-upphaf",1,"percent stae2",[[400,20],[1200,15],[800,25],[3200,10],[2600,5]],(p,r)=>{
    const b=p+p*r/100;
    return [`Eftir ${r}% hækkun kostar miði ${b} kr. Hvert var upphaflega verðið?`,p,"kr",`Deilum með hækkunarstuðlinum. ${b}/${fmt(1+r/100)}`,[b*(1-r/100),b+r,b-p]]});
  series("sta-jafna",1,"stae2",[[3,5,7],[4,2,5],[7,4,3],[6,3,8],[5,7,6]],(a,b,x)=>[
    `Leystu jöfnuna ${a}(x − ${b}) = ${a*(x-b)}. Hvert er x?`,x,"",`Deilum með ${a} og bætum ${b} við. ${a*(x-b)}/${a} + ${b}`,[x-b,x-2*b,x+b,x*a],[-100]]);
  series("sta-brot",1,"stae2",[[4,6,2],[6,8,2],[8,6,3],[3,8,4],[5,12,6]],(a,b,c)=>[
    `Hvert er x ef (${a}x + ${b})/${c} = ${a+b/c}?`,c,"",`Margföldum með nefnara og einangrum x. (${a*c+b} − ${b})/${a}`,[c+b,c+2*b/a,c*a]]);
  series("sta-null",1,"stae2",[[2,7],[3,8],[4,9],[5,6],[3,11]],(a,b)=>[
    `Hver er stærri rót jöfnunnar x² − ${a+b}x + ${a*b} = 0?`,b,"",`Þáttun gefur (x − ${a})(x − ${b}) = 0. Stærri rótin er x`,[a,a+b,-a,-b],[-100]]);
  series("sta-log",1,"stae9",[[2,5,3],[3,3,2],[5,2,8],[2,6,7],[4,3,5]],(a,n,b)=>[
    `Logri með grunntölu ${a} af (x + ${b}) er ${n}. Hvert er x?`,a**n-b,"",`x + ${b} = ${a}${top(n)}. Því er x = ${a**n} − ${b}`,[a*n-b,a**n,a**n+b]]);
  series("sta-veldi",1,"stae1",[[2,6,3,5],[3,5,2,4],[5,4,3,5],[7,5,1,4],[2,9,2,5]],(a,b,c,d)=>[
    `Einfaldaðu (${a}${top(b)} · ${a}${top(c)}) / ${a}${top(d)}. Hvert er gildið?`,a**(b+c-d),"",`Leggjum saman veldisvísa í teljara og drögum frá vísi nefnara. ${a} í veldinu ${b+c-d}`,[b+c-d,a**(b+c-d-1),a**(b+c-d+1)]]);
  series("sta-hlutfall",1,"ratio stae2",[[2,3,16],[3,5,12],[4,7,8],[1,4,24],[5,2,9]],(a,b,n)=>[
    `Rauðar og bláar perlur eru í hlutfallinu ${a} á móti ${b}. Alls eru þær ${(a+b)*n}. Hve margar eru rauðar?`,n*a,"",`Rauði hlutinn er ${a} af ${a+b} hlutum. ${n*(a+b)} · ${a}/${a+b}`,[n*b,n,(a+b)*n-a]]);
  series("sta-halli",2,"stae3",[[1,4,3,2],[3,1,4,5],[4,2,2,3],[2,5,5,4],[6,3,2,6]],(x,y,h,a)=>[
    `Lína liggur um punktana (${x}, ${y}) og (${x+h}, ${y+h*a}). Hver er hallatalan?`,a,"",`Breyting í y deilt með breytingu í x gefur ${h*a}/${h}`,[h*a,h,a+1]]);
  series("sta-skurdur",2,"stae3",[[2,3,5],[5,2,7],[3,4,8],[4,5,3],[6,1,4]],(a,x,b)=>[
    `Lína með hallatöluna ${a} fer um (${x}, ${x*a+b}). Hvert er skurðgildi hennar á y-ás?`,b,"",`Setjum punktinn í y = ${a}x + b. Þá er b = ${a*x+b} − ${a} · ${x}`,[a*x+b,2*a*x+b,a*x]]);
  series("sta-afl",2,"stae104g3",[[2,3,4],[3,2,1],[4,1,5],[5,2,3],[2,5,7]],(a,x,b)=>[
    `Fyrir f(x) = ${a}x³ − ${b}x + 8, hvert er f′(${x})?`,3*a*x*x-b,"",`f′(x) = ${3*a}x² − ${b}. Við x = ${x} fæst ${3*a} · ${x}² − ${b}`,[3*a*x*x,a*x**3-b*x+8,3*a*x*x+b]]);
  series("sta-kedja",2,"stae104g3",[[2,3,4],[3,1,5],[4,2,3],[5,2,1],[3,4,2]],(a,b,x)=>[
    `Hver er halli snertils við y = (${a}x + ${b})² í x = ${x}?`,2*a*(a*x+b),"",`Keðjureglan gefur 2(${a}x + ${b}) · ${a}. Hallinn er 2 · ${a*x+b} · ${a}`,[2*(a*x+b),(a*x+b)**2,2*a*a*x]]);
  series("sta-heildi",2,"integral",[[2,5,4],[3,2,6],[4,3,5],[6,1,3],[5,4,8]],(a,b,x)=>[
    `Reiknaðu heildi fallsins ${a}x + ${b} frá 0 til ${x}.`,a*x*x/2+b*x,"",`Stofnfall er ${fmt(a/2)}x² + ${b}x. Við neðri mörkin fæst 0. Við efri mörkin fæst ${fmt(a/2)} · ${x}² + ${b} · ${x}`,[a*x+b,a*x*x+b*x,a*x*x/2]]);
  series("sta-min",2,"stae104g5",[[3,5],[4,6],[5,2],[6,7],[8,4]],(x,v)=>[
    `Hvert er minnsta gildi fallsins x² − ${2*x}x + ${x*x+v}?`,v,"",`Fyllum út í ferning og fáum (x − ${x})² + ${v}. Ferningsliðurinn verður minnst 0. Þá er fallgildið 0 + ${v}`,[x,x*x+v,2*x]]);
  series("sta-pyth",2,"stae3",[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]],(a,b,c)=>[
    `Skammhliðar rétthyrnds þríhyrnings eru ${a} cm og ${b} cm. Hve löng er langhliðin?`,c,"cm",`Regla Pýþagórasar gefur √(${a}² + ${b}²) = √${c*c}`,[a+b,b-a,a*b/2]]);
  series("sta-sin",2,"stae7",[[3,5],[7,25],[9,15],[14,50],[16,20]],(a,c)=>[
    `Hvert er gildi sin(θ) fyrir horn θ í rétthyrndum þríhyrningi ef mótlæg skammhlið er ${a} og langhlið ${c}?`,a/c,"",`Sínus er hlutfall mótlægrar skammhliðar og langhliðar. ${a}/${c}`,[Math.sqrt(c*c-a*a)/c,1-a/c,0.5,0.25],[0,1]]);
  series("sta-hringur",2,"stae3",[[6],[10],[14],[18],[24]],d=>[
    `Flatarmál hrings með þvermál ${d} cm er kπ cm². Hvert er k?`,d*d/4,"",`Radíus er ${d/2} cm. Stuðullinn við π er r² = ${d/2}²`,[d*d,d,d/2]]);
  series("sta-foll",2,"stae9",[[2,3,4],[4,1,3],[3,5,2],[5,2,2],[2,6,3]],(a,b,x)=>[
    `Gefin eru f(x) = ${a}x + ${b} og g(x) = x². Hvert er f(g(${x}))?`,a*x*x+b,"",`Reiknum fyrst g(${x}) = ${x*x}. Þá fæst ${a} · ${x*x} + ${b}`,[(a*x+b)**2,a*x+b,x*x+b]]);
series("sta-skilyrt",3,"likindi prob",[[30,9],[40,14],[60,27],[80,48],[50,16]],(n,k)=>[
    `Af 120 nemendum synda ${n} og ${k} þeirra hlaupa líka. Einn sundmaður er valinn af handahófi. Hverjar eru líkurnar í prósentum á að hann hlaupi?`,100*k/n,"%",`Aðeins sundmenn koma til greina. ${k}/${n} · 100%`,[100-100*k/n,k,100*n/120],[0,100]]);
  series("sta-ohad",3,"likindi indep",[[20,40],[30,50],[60,75],[80,45],[90,20]],(a,b)=>[
    `Atburðir A og B eru óháðir. Líkur á A eru ${a}% og á B ${b}%. Hverjar eru líkurnar á að báðir gerist?`,a*b/100,"%",`Margföldum óháðar líkur. ${fmt(a/100)} · ${fmt(b/100)} · 100%`,[a+b,Math.abs(a-b),a+b-a*b/100,a],[0,100]]);
  series("sta-minnst",3,"likindi prob",[[10],[25],[40],[55],[70]],p=>[
    `Í hvorri af tveimur óháðum tilraunum eru ${p}% líkur á árangri. Hverjar eru líkurnar á árangri að minnsta kosti einu sinni?`,100-(100-p)**2/100,"%",`Reiknum líkurnar á að hvorug tilraun takist og drögum þær frá 1. (1 − ${fmt(1-p/100)}²) · 100%`,[p*p/100,(100-p)**2/100,2*p,p],[0,100]]);
  series("sta-dregid",3,"likindi indep",[[3,6],[4,10],[6,10],[5,8],[7,12]],(r,n)=>[
    `Af ${n} kúlum eru ${r} rauðar. Tvær eru dregnar af handahófi án skila. Líkurnar á tveimur rauðum eru k/${n*(n-1)}. Hvert er k?`,r*(r-1),"",`Sé fyrri kúlan rauð eru ${r-1} rauðar eftir. Teljarinn verður ${r} · ${r-1}`,[r*r,2*r,r*(n-r),n]]);
  series("sta-medaltal",3,"grunni4",[[12,13,10],[16,17,20],[7,8,6],[24,25,8],[31,32,15]],(a,b,n)=>[
    `Meðaltal ${n} mælinga er ${a}. Ein mæling bætist við og meðaltalið verður ${b}. Hvert er nýja mæligildið?`,(n+1)*b-n*a,"",`Drögum eldri summuna frá þeirri nýju. ${n+1} · ${b} − ${n} · ${a}`,[a,b,n*b-(n-1)*a]]);
  series("sta-midgildi",3,"grunni4",[[2,5,9,11],[4,9,12,20],[1,2,6,18],[7,12,14,27],[6,8,13,25]],(a,b,c,d)=>[
    `Finndu miðgildi talnanna ${c}, ${a}, ${d}, ${b}, ${a-1} og ${d+5}.`,(b+c)/2,"",`Eftir röðun eru ${b} og ${c} í miðjunni. (${b} + ${c})/2`,[b,c,(2*a+b+c+2*d+4)/6]]);
  series("sta-dreifing",3,"grunni4 grunni5",[[3,2,5],[6,4,9],[8,3,7],[2,5,4],[9,2,1]],(s,a,b)=>[
    `Staðalfrávik X er ${s}. Hvert er staðalfrávik Y = ${a}X − ${b}?`,a*s,"",`Fastur frádráttur breytir ekki fjarlægð frá meðaltali. Kvarðinn margfaldar staðalfrávikið. ${a} · ${s}`,[a*s-b,s,a*a*s]]);
  series("sta-sammengi",3,"likindi union",[[40,35,15],[50,60,25],[25,45,10],[70,30,20],[65,45,35]],(a,b,c)=>[
    `${a}% lesa blað A, ${b}% lesa B og ${c}% lesa bæði. Hve stórt hlutfall les að minnsta kosti annað blaðið?`,a+b-c,"%",`Skörunin er tvítalin í summunni. ${a} + ${b} − ${c}`,[a+b,a+b-2*c,100-a-b+c,c],[0,100]]);

  // Eðlisfræði
  series("edl-eining",1,"edl3",[[54],[90],[108],[126]],v=>[
    `Hraðamælir sýnir ${v} km/klst. Hve marga metra fer farartækið á einni sekúndu á jöfnum hraða?`,v/3.6,"m",`Kílómetri er 1000 m og klukkustund er 3600 s. Vegalengdin á sekúndu er ${v}/3,6`,[v*3.6,v/60,v/10]]);
  series("edl-hrada",1,"edl3",[[7,3,4],[12,2,7],[5,4,6],[9,5,3]],(v,a,t)=>[
    `Vagn fer á ${v} m/s og eykur hraðann með jafnri hröðun ${a} m/s² í ${t} s. Hver er lokahraðinn?`,v+a*t,"m/s",`v = v₀ + at = ${v} + ${a} · ${t}`,[a*t,v*t,v+a]]);
  series("edl-hemlun",1,"edl3",[[20,5],[18,3],[24,6],[30,4]],(v,t)=>[
    `Hjól hægir jafnt á sér úr ${v} m/s í kyrrstöðu á ${t} s. Hve langt fer það við hemlun?`,v*t/2,"m",`Meðalhraðinn er ${v/2} m/s. Færslan er ${v/2} · ${t}`,[v*t,v/t,v/2]]);
  series("edl-fall",1,"edl3",[[2],[3],[4],[5]],t=>[
    `Bolta er sleppt úr kyrrstöðu. Hve langt fellur hann á ${t} s í lofttæmi ef g = 10 m/s²?`,5*t*t,"m",`Fallvegalengdin er gt²/2 = 10 · ${t}²/2`,[10*t,10*t*t,5*t]]);
  series("edl-hring",1,"edl3",[[6,10,2],[4,12,4],[9,16,8],[5,15,5]],(a,b,t)=>[
    `Hlaupari fer ${a} m austur og síðan ${b} m vestur á samtals ${t} s. Hver er meðalhraðavigurinn ef austur er jákvæð stefna?`,(a-b)/t,"m/s",`Færsla með formerki er ${a-b} m. Deilum með tíma. (${a} − ${b})/${t}`,[(a+b)/t,(b-a)/t,a-b],[-100]]);
  series("edl-kraftur",1,"edl5",[[6,3,7],[12,2,8],[8,4,11],[5,6,12]],(m,a,f)=>[
    `Draga á ${m} kg sleða eftir láréttum fleti með ${a} m/s² hröðun. Núningur er ${f} N á móti hreyfingu. Hve stóran láréttan togkraft þarf?`,m*a+f,"N",`F − núningur = ma. F = ${m} · ${a} + ${f}`,[m*a,m*a-f,m+a+f]]);
  series("edl-massi",1,"edl5",[[48,6],[45,5],[60,3],[84,7]],(f,a)=>[
    `Heildarkraftur ${f} N veitir hlut ${a} m/s² hröðun. Hver er massinn?`,f/a,"kg",`m = F/a = ${f}/${a}`,[f*a,f-a,f+a]]);
  series("edl-lyfta",1,"edl5 newton",[[60,2],[50,3],[75,1],[80,4]],(m,a)=>[
    `${m} kg manneskja stendur á vog í lyftu sem hefur hröðun ${a} m/s² upp. Hvaða kraft mælir vogin ef g = 10 m/s²?`,m*(10+a),"N",`Þverkraftur að frádregnum þyngdarkrafti er ma. Vogin mælir ${m} · (10 + ${a})`,[m*10,m*(10-a),m*a]]);
  series("edl-vinna",2,"edl6",[[25,8],[80,5],[35,12],[110,6]],(f,s)=>[
    `Fastur ${f} N kraftur verkar í færslustefnu. Hver er vinna hans yfir ${s} m?`,f*s,"J",`W = Fs = ${f} · ${s}`,[f+s,f*s/2,f-s]]);
  series("edl-orka",2,"edl6",[[4,6],[5,8],[8,3],[10,5]],(m,v)=>[
    `Hlutur með massa ${m} kg fer á ${v} m/s. Hver er hreyfiorka hans?`,m*v*v/2,"J",`E = mv²/2 = ${m} · ${v}²/2`,[m*v,m*v*v,m*v/2]]);
  series("edl-stada",2,"edl6",[[3,18],[8,12],[6,25],[9,14]],(m,h)=>[
    `Hve mikið vex stöðuorka ${m} kg bakpoka þegar hann er borinn upp um ${h} m? Notaðu g = 10 m/s².`,10*m*h,"J",`ΔE = mgΔh = ${m} · 10 · ${h}`,[m*h,m*10,5*m*h]]);
  series("edl-hradi",2,"edl6",[[10],[20],[30],[40]],v=>[
    `Kúla rennur úr kyrrstöðu niður núningslausa braut án þess að snúast. Fallhæðin er ${v*v/20} m og g = 10 m/s². Hver er hraðinn neðst?`,v,"m/s",`mgΔh = mv²/2 gefur v = √(2gΔh) = √${v*v}`,[v*v/20,v*v/10,v/2]]);
  series("edl-afl",2,"edl6 work",[[3000,12],[1800,30],[7200,60],[4800,24]],(e,t)=>[
    `Vél vinnur ${e} J vinnu á ${t} sekúndum. Hvert er meðalaflið?`,e/t,"W",`P = W/t = ${e}/${t}`,[e/t/2,e/t*10,e]]);
  series("edl-thryst",2,"press",[[800,2],[1000,8],[1200,4],[900,5]],(rho,h)=>[
    `Eðlismassi kyrrs vökva er ${rho} kg/m³. Hve mikið eykst þrýstingur þegar farið er ${h} m niður? Notaðu g = 10 m/s².`,rho*h/100,"kPa",`Δp = ρgh í Pa. Í kPa fæst ${rho} · 10 · ${h}/1000`,[rho*h/1000,rho*h/100+100,rho*h/10]]);
  series("edl-varmi",2,"heat",[[2,5,4200],[4,8,900],[3,12,500],[6,4,750]],(m,t,c)=>[
    `Eðlisvarmi efnis er ${c} J/(kg·°C). Hve mikla orku tekur ${m} kg hlutur til sín við ${t} °C hitahækkun án fasabreytingar?`,m*t*c/1000,"kJ",`Q = mcΔT. Breytum J í kJ. ${m} · ${c} · ${t}/1000`,[c*t/1000,m*c/1000,m*t*c]]);
  series("edl-spenna",3,"ohm",[[4,3],[10,2],[12,5],[8,6]],(r,i)=>[
    `${i} A straumur fer um ${r} Ω viðnám. Hver er spennan yfir það?`,r*i,"V",`U = IR = ${i} · ${r}`,[r/i,r+i,r*i*i]]);
  series("edl-rafafl",3,"pow",[[12,6],[24,8],[18,9],[30,5]],(u,r)=>[
    `${u} V spenna er yfir ${r} Ω viðnámi. Hvert er aflið í því?`,u*u/r,"W",`P = UI og I = U/R. Því er P = ${u}²/${r}`,[u/r,r*u,u*u]]);
  series("edl-hlid",3,"elec",[[3,6],[6,12],[4,12],[10,15]],(a,b)=>[
    `Hvert er jafngildisviðnám ${a} Ω og ${b} Ω viðnáma í hliðtengingu?`,a*b/(a+b),"Ω",`Leggjum saman umhverfur og snúum brotinu við. R = ${a} · ${b}/(${a} + ${b})`,[a+b,(a+b)/2,a*b]]);
  series("edl-rad",3,"elec",[[3,5,2],[4,8,3],[5,7,4],[8,10,2]],(a,b,i)=>[
    `${a} Ω og ${b} Ω viðnám eru raðtengd við ${(a+b)*i} V. Hver er straumurinn um fyrra viðnámið?`,i,"A",`Sami straumur fer um bæði. I = ${(a+b)*i}/(${a} + ${b})`,[(a+b)*i/a,(a+b)*i/b,i/2]]);
  series("edl-raforka",3,"pow",[[60,5],[45,4],[90,3],[120,8]],(p,m)=>[
    `Tæki notar ${p} W samfellt í ${m} mínútur. Hve mikla orku notar það?`,p*m*60/1000,"kJ",`Tími er ${60*m} s. E = Pt. Í kJ fæst ${p} · ${m*60}/1000`,[p*m,p*m*60,p*m/1000]]);
  series("edl-bylgja",3,"waves",[[4,3],[20,5],[50,8],[9,6]],(f,l)=>[
    `Tíðni bylgju er ${f} Hz og bylgjulengdin ${l} m. Hver er útbreiðsluhraðinn?`,f*l,"m/s",`v = fλ = ${f} · ${l}`,[f/l,f+l,f*l/2]]);
  series("edl-sveifla",3,"freq",[[25],[40],[80],[125]],f=>[
    `Hve margar millisekúndur tekur ein sveifla við tíðnina ${f} Hz?`,1000/f,"ms",`T = 1/f í sekúndum. Í millisekúndum fæst 1000/${f}`,[1/f,100/f,f]]);
  series("edl-bergmal",3,"waves",[[1.2],[2.5],[0.8],[3.4]],t=>[
    `Bergmál berst til baka eftir ${fmt(t)} s. Hljóðhraði er 340 m/s. Hve langt er að veggnum?`,170*t,"m",`Hljóðið fer báðar leiðir. Fjarlægðin er 340 · ${fmt(t)}/2`,[340*t,340/t,170/t]]);
  series("edl-tidni",3,"freq",[[150,3],[320,8],[180,12],[420,6]],(n,t)=>[
    `Mælir telur ${n} heilar sveiflur á ${t} sekúndum. Hver er tíðnin?`,n/t,"Hz",`Fjöldi sveiflna á sekúndu er ${n}/${t}`,[n*t,t/n,n]]);

  // Efnafræði
  series("efn-nifteind",1,"efn2 elect",[[6,14],[8,18],[17,37],[26,56]],(z,a)=>[
    `Kjarni hefur massatöluna ${a} og sætistöluna ${z}. Hver er fjöldi nifteinda?`,a-z,"",`Frá massatölunni drögum við fjölda róteinda. N = ${a} − ${z}`,[z,a,a+z]]);
  series("efn-rafeind",1,"efn2 elect",[[13,3],[11,1],[8,-2],[17,-1]],(z,c)=>[
    `Jón hefur ${z} róteindir og hleðslutöluna ${c>0?"+":""}${c}. Hve margar rafeindir hefur hún?`,z-c,"",`Hleðslutala er fjöldi róteinda að frádregnum fjölda rafeinda. Rafeindir eru ${z} − (${c})`,[z,z+c,2*z]]);
  series("efn-massi",2,"efn2 mass",[[18,0.75],[44,0.25],[58.5,2],[180,0.15]],(m,n)=>[
    `Mólmassi efnis er ${fmt(m)} g/mól. Hvað vega ${fmt(n)} mól?`,m*n,"g",`Massi er mólmassi sinnum efnamagn. m = ${fmt(m)} · ${fmt(n)}`,[m/n,m+n,m*n*10]]);
  series("efn-mol",2,"efn2 mass",[[40,8],[64,48],[100,35],[32,12]],(m,g)=>[
    `Sýni vegur ${g} g og mólmassi efnisins er ${m} g/mól. Hvert er efnamagnið?`,g/m,"mól",`n = m/M = ${g}/${m}`,[m/g,g/m*10,m*g]]);
  series("efn-styrkur",2,"efn2 mol",[[0.12,300],[0.5,250],[0.15,600],[0.09,450]],(n,v)=>[
    `Í ${v} mL lausnar eru ${fmt(n)} mól uppleyst. Hver er mólstyrkurinn?`,1000*n/v,"M",`Rúmmálið er ${fmt(v/1000)} L. c = ${fmt(n)}/${fmt(v/1000)}`,[n*v/1000,n/v,n]]);
  series("efn-efnamagn",2,"efn2 mol",[[0.25,400],[1.5,150],[0.08,500],[0.2,350]],(c,v)=>[
    `Hve mörg millimól uppleysts efnis eru í ${v} mL af ${fmt(c)} M lausn?`,c*v,"mmól",`Eitt mól á lítra jafngildir einu millimóli á millilítra. n = ${fmt(c)} · ${v}`,[c*v/1000,c*v/10,v/c]]);
  series("efn-thynna",2,"efn2 mol",[[2,0.1,500],[1.2,0.3,200],[0.8,0.2,600],[4,0.5,800]],(c,d,v)=>[
    `Hversu marga mL af ${fmt(c)} M stofnlausn þarf í ${v} mL af ${fmt(d)} M lausn?`,v*d/c,"mL",`Við þynningu varðveitist efnamagnið. V₁ = c₂V₂/c₁ = ${fmt(d)} · ${v}/${fmt(c)}`,[v-v*d/c,v*d/c*2,v]]);
  series("efn-rummal",2,"efn2 mol",[[0.6,30,0.15],[1.5,25,0.25],[2,80,0.4],[1.2,60,0.08]],(c,v,d)=>[
    `${v} mL af ${fmt(c)} M lausn eru þynnt í ${fmt(d)} M. Hvert verður lokarúmmálið?`,v*c/d,"mL",`V₂ = c₁V₁/c₂ = ${fmt(c)} · ${v}/${fmt(d)}`,[v*c/d-v,v*d/c,v*c]]);
  series("efn-heimta",2,"yield",[[40,32],[50,39],[20,17],[80,52]],(a,b)=>[
    `Fræðileg hámarksheimta er ${a} g. Við hvarf fást ${b} g. Hver er prósentuheimtan?`,b/a*100,"%",`Raunheimta deilt með fræðilegri heimtu sinnum hundrað gefur ${b}/${a} · 100%`,[100-b/a*100,a-b,b]]);
  series("efn-skammtur",2,"efn3 stoich",[[2,3,8],[3,2,12],[4,3,16],[5,2,15]],(a,b,n)=>[
    `Í stilltri efnajöfnu er stuðull A jafn ${a} og stuðull B jafn ${b}. Hve mörg mól B myndast þegar ${n} mól A hvarfast að fullu?`,n*b/a,"mól",`Notum hlutfall stuðlanna. n(B) = ${n} · ${b}/${a}`,[n*a/b,n/b,n*a]]);
  series("efn-takm",2,"efn3 yield",[[9,6],[12,4],[18,7],[10,8]],(a,b)=>[
    `Gefið er hvarfið 2 A + B → 3 C. Hve mörg mól af C geta mest myndast úr ${a} mólum A og ${b} mólum B?`,Math.min(a/2,b)*3,"mól",`Berum saman ${a}/2 og ${b}/1. Minna gildið ræður. n(C) = ${fmt(Math.min(a/2,b))} · 3`,[b*3,a+b,a*3,1.5*a]]);
  series("efn-poH",3,"efn10 acid",[[2],[3],[5],[6]],n=>[
    `Í þunnri vatnslausn er [OH⁻] = 10⁻${top(n)} M við 25 °C. Hvert er pH að nálgun?`,14-n,"",`pOH er ${n}. Notum pH + pOH ≈ 14. pH ≈ 14 − ${n}`,[n,n+7,7]]);
  series("efn-ph",3,"efn10 acid",[[5,4],[7,5],[8,4],[9,3]],(a,b)=>[
    `Tvær þunnar lausnir hafa pH ${a} og ${b}. Hve margfalt meiri er styrkur H₃O⁺ í súrari lausninni?`,10**(a-b),"",`Hver lækkun um eina einingu tífaldar styrkinn. Hlutfallið er 10${top(a-b)}`,[a-b,10*(a-b),10**(a-b+1)]]);
  series("efn-hlutleysa",3,"efn10 titrun",[[20,0.3,0.1],[40,0.15,0.2],[50,0.1,0.25],[25,0.4,0.5]],(v,c,d)=>[
    `Eingild sýra og basi hvarfast í hlutfallinu 1 á móti 1. Hversu marga mL af ${fmt(d)} M basa þarf til að hlutleysa ${v} mL af ${fmt(c)} M sýru?`,v*c/d,"mL",`Við jafngildispunkt eru mólafjöldarnir jafnir. V = ${v} · ${fmt(c)}/${fmt(d)}`,[v*d/c,v,v*c]]);
  series("efn-gas",4,"efn6 gas",[[100,3,2],[150,2,6],[240,5,4],[80,12,3]],(p,v,w)=>[
    `Kjörgas í lokuðu íláti er við ${p} kPa í ${v} L. Hver er þrýstingurinn við ${w} L ef hitastig helst fast?`,p*v/w,"kPa",`p₁V₁ = p₂V₂. Þá er p₂ = ${p} · ${v}/${w}`,[p*w/v,p,p*v]]);
  series("efn-kelvin",4,"efn6 gas",[[300,400,6],[250,300,10],[320,240,8],[400,600,4]],(a,b,v)=>[
    `Fast magn kjörgass tekur ${v} L við ${a} K. Hvert verður rúmmálið við ${b} K og sama þrýsting?`,v*b/a,"L",`V/T er fast þegar þrýstingur og efnamagn haldast föst. V₂ = ${v} · ${b}/${a}`,[v*a/b,v,v+2]]);
  series("efn-hvarfvarmi",4,"efn7",[[2,120],[5,350],[4,320],[3,270]],(n,q)=>[
    `Við myndun ${n} móla losna ${q} kJ við fastan þrýsting. Hvert er ΔH á mól myndefnis?`,-q/n,"kJ/mól",`Kerfið losar varma svo formerkið er neikvætt. ΔH á mól er −${q}/${n}`,[q/n,-q*n,q*n],[-10000]]);
  series("efn-jafnvaegi",4,"efn9",[[0.5,0.3],[0.2,0.6],[0.4,0.8],[0.1,0.25]],(a,b)=>[
    `Við jafnvægi A ⇌ B er [A] = ${fmt(a)} M og [B] = ${fmt(b)} M. Hver er jafnvægisfastinn Kc?`,b/a,"",`Bæði efni hafa stuðul 1. Kc = [B]/[A] = ${fmt(b)}/${fmt(a)}`,[a/b,a*b,a+b]]);
const salts=[
    ["Na","Cl",1,1],["K","O",1,2],["Ca","F",2,1],["Mg","O",2,2],
    ["Mg","F",2,1],["Al","O",3,2],["Na","S",1,2],["Li","F",1,1],
    ["Ca","O",2,2],["Mg","Cl",2,1],["K","Br",1,1],["Ca","Br",2,1]
  ];
  const sub=n=>["","","₂","₃","₄","₅","₆"][n];
  salts.forEach(([a,b,p,n],i)=>{
    const g=p===n?p:1;
    const tag="efn-salt-"+(i+1);
    const formula=(x,y)=>a+sub(x)+b+sub(y);
    const answer=formula(n/g,p/g);
    const reason=`${n/g} · (+${p}) + ${p/g} · (−${n}) = 0. Minnsta heiltöluhlutfallið gefur ${answer}.`;
    const opts=[answer,...[[1,1],[2,1],[1,2],[3,1],[2,3]].map(v=>formula(...v)).filter(x=>x!==answer).slice(0,3)];
    item(tag+"a",1,"efn5 ions",`Hvaða formúla samsvarar óhlöðnu salti úr ${a}${p===1?"":top(p)}⁺ og ${b}${n===1?"":top(n)}⁻?`,opts,reason,tag);
    item(tag+"b",2,"efn5 ions stoich",`Hve mörg mól jóna eru samtals í ${i+2} mólum af jónaefninu ${answer}?`,[...new Set([(i+2)*(n+p)/g,i+2,2*(i+2),3*(i+2),4*(i+2)])].slice(0,4).map(x=>x+" mól"),`Hver formúlueining inniheldur ${n/g} + ${p/g} jónir. Heildin er ${i+2} · ${(n+p)/g} = ${(i+2)*(n+p)/g} mól.`,tag);
  });
  concepts("efn-atom",1,"efn2 elect",`
Sætistala|Fjöldi róteinda í kjarna.|Hvaða tala breytist örugglega þegar einni róteind er bætt í kjarna og ein nifteind fjarlægð?|Fjöldi róteinda ákvarðar frumefnið.
Massatala|Samanlagður fjöldi róteinda og nifteinda.|Hvaða stærð hækkar um einn þegar kjarni tekur við nifteind en róteindafjöldi helst fastur?|Hver viðbótarnifteind hækkar massatöluna um einn án þess að breyta sætistölunni.
Samsætur|Atóm sama frumefnis með ólíka massatölu.|Hvaða heiti á við um kolefni-12 og kolefni-14 saman?|Kolefni-12 og kolefni-14 hafa hvort um sig sex róteindir en ýmist sex eða átta nifteindir.
Katjón|Jákvætt hlaðin jón.|Hvernig flokkast eind með 19 róteindir og 18 rafeindir?|Í jón með 19 róteindir og 18 rafeindir er nettóhleðslan +1.
Anjón|Neikvætt hlaðin jón.|Hvað myndast þegar hlutlaust klóratóm tekur við rafeind?|Fleiri rafeindir en róteindir gefa neikvæða heildarhleðslu.
Rafeind|Neikvætt hlaðin öreind utan kjarnans.|Hvaða öreind tapar natríumatóm þegar það verður að Na⁺?|Kjarninn er óbreyttur við venjulega jónamyndun.`);
  concepts("efn-tengi",1,"efn5",`
Jónatengi|Rafkraftar milli jóna með gagnstæðar hleðslur.|Hvað heldur Na⁺ og Cl⁻ saman í kristalgrind salts?|Gagnstæðar rafhleðslur dragast að hvor annarri.|efn5 ions
Óskautað samgilt tengi|Atóm deila rafeindapari jafnt.|Hvers konar tengi er á milli atómanna í H₂?|Bæði atóm draga jafnt að sér bindirafeindirnar.|efn5 bond
Skautað samgilt tengi|Rafeindapari er deilt ójafnt milli atóma.|Hvað lýsir tenginu innan HCl-sameindar best?|Í HCl dregur klór bindirafeindirnar sterkar að sér en vetni.|efn5 bond
Vetnistengi|Aðdráttur að H sem er bundið mjög rafneikvæðu atómi, til dæmis O.|Hvaða kraftur milli vatnssameinda skýrir sérlega hátt suðumark vatns miðað við massa?|Vetni sem er bundið súrefni laðast að óbundnu rafeindapari næsta súrefnis.|inter
Tvítengi|Tvö sameiginleg rafeindapör milli sömu tveggja atóma.|Hvaða heiti vísar til fjölda sameiginlegra rafeindapara milli kolefnisatómanna í H₂C=CH₂?|Tvö strik í byggingarformúlu tákna tvö bindipör.|efn5
Þrítengi|Þrjú sameiginleg rafeindapör milli sömu tveggja atóma.|Hvaða heiti vísar til fjölda bindipara sem ≡ táknar í N≡N?|Þrjú bindipör innihalda alls sex rafeindir.|efn5`);
  concepts("efn-syra",3,"efn10 conj",`
Brønsted-sýra|Eind sem gefur frá sér róteind.|Hvaða hlutverki gegnir NH₄⁺ þegar hún breytist í NH₃ með því að gefa H⁺?|Við gjöf róteindar myndast samsvarandi basi.
Brønsted-basi|Eind sem tekur við róteind.|Hvaða hlutverki gegnir H₂O þegar hún tekur við H⁺ og myndar H₃O⁺?|Vatn er til dæmis basi þegar það tekur við róteind og verður að H₃O⁺.
Samsvarandi sýru- og basapar|Sýra og eindin sem verður eftir þegar hún gefur eina róteind.|Hvaða samband er milli H₂CO₃ og HCO₃⁻?|Eindirnar eru frábrugðnar um eina róteind.
Oxun|Ferli þar sem oxunartala hækkar.|Hvað á sér stað þegar Fe²⁺ breytist í Fe³⁺?|Þegar Fe²⁺ gefur frá sér rafeind hækkar oxunartalan úr +2 í +3.|efn3 redox
Afoxun|Ferli þar sem oxunartala lækkar.|Hvað kallast ferlið þegar Ag⁺ tekur við rafeind og verður að Ag?|Þegar Ag⁺ tekur við rafeind lækkar oxunartala silfurs úr +1 í 0.|efn3 redox
Oxari|Hvarfefni sem tekur við rafeindum af öðru efni.|Hvaða heiti hefur efni sem veldur oxun annars efnis og afoxast sjálft?|Oxarinn tekur við rafeindunum sem hitt efnið gefur frá sér.|efn3 redox`);
  concepts("efn-varmi",4,"efn7",`
Útvermið hvarf|Hvarf sem losar varma til umhverfis.|Hvernig flokkast hvarf með ΔH = −35 kJ við fastan þrýsting?|Neikvætt ΔH merkir að vermi kerfisins lækkar.
Innvermið hvarf|Hvarf sem tekur til sín varma frá umhverfi.|Hvernig flokkast hvarf með jákvæðu ΔH við fastan þrýsting?|Vermi kerfisins eykst þegar það tekur til sín varma við fastan þrýsting.
Kvikt jafnvægi|Ástand þar sem framhvarf og bakhvarf eru jafnhröð.|Bæði framhvarf og bakhvarf eiga sér stað en styrkir haldast stöðugir í lokuðu kerfi. Hvaða ástandi hefur verið náð?|Styrkir þurfa ekki að vera jafnir þótt hraðarnir séu það.|eq
Hvati|Efni sem hraðar hvarfi og endurmyndast í hvarfganginum.|Efni styttir tímann að jafnvægi án þess að breyta lokastyrkjum. Hvað kallast það?|Önnur hvarfleið getur lækkað virkjunarorkuna í báðar áttir.|catalyst
Virkjunarorka|Orkuþröskuldur sem tengist því að koma hvarfi af stað.|Hvaða orkustærð getur lækkað við notkun hvata þó að ΔH haldist óbreytt?|Hvati breytir hvarfleiðinni en upphafs- og lokaástand eru þau sömu.|catalyst
Jafnvægisfasti|Gildi hvarfkvóta þegar kerfið er í jafnvægi.|Hvaða stærð er táknuð með Kc í lýsingu á efnajafnvægi?|Við tiltekið hitastig gefur styrkhlutfallið með viðeigandi veldisvísum þetta gildi við jafnvægi.|efn9`);

  // Náttúrufræði
  concepts("nat-fruma",1,"frumIs cell",`
Frumukjarni|Afmarkað hólf sem geymir meginhluta DNA heilkjörnunga.|Hvaða frumulíffæri hefur tvöfalda hjúphimnu með göngum sem mRNA getur farið um?|Í kjarna er litningaefni og kjarnahjúpur skilur það frá umfrymi.
Kjarnakorn|Svæði í kjarna þar sem myndun undireininga ríbósóma fer fram.|Hvar í kjarnanum tengjast ríbósóma-RNA og prótein við samsetningu undireininga?|Kjarnakorn er þétt svæði án eigin himnu.
Ríbósóm|Samstæða RNA og próteina sem smíðar fjölpeptíð.|Hvar tengjast amínósýrur í keðju eftir upplýsingum í mRNA?|Á ríbósómi parast basaþrenndir mRNA við samsvarandi basaþrenndir tRNA.|rnaIs transl
Hvatberi|Líffæri með fellingum á innri himnu sem tengjast myndun ATP.|Hvaða frumulíffæri er sérstaklega algengt í frumum með mikla þörf fyrir loftháða orkumyndun?|Fellingar innri himnunnar auka flatarmál fyrir öndunarkeðjuna.|cell oxy
Grænukorn|Líffæri ljóstillífunar í grænum plöntufrumum.|Hvar eru himnusekkir með blaðgrænu sem grípa ljósorku?|Ljósahvörf í himnum grænukorna leggja til orku fyrir bindingu kolefnis.|photo
Safabóla plöntufrumu|Stórt vökvafyllt hólf sem viðheldur þrýstingi gegn frumuvegg.|Hvaða hólf minnkar áberandi þegar þroskuð plöntufruma missir mikið vatn?|Vatnsupptaka í safabólu stuðlar að spennu í plöntuvef.|frumIs cell`);
  concepts("nat-innri",1,"frumIs org2",`
Hrjúft frymisnet|Himnukerfi með ríbósómum á yfirborðinu.|Hvar hefst vinnsla margra próteina sem fara út úr frumunni meðan þau eru enn í smíðum?|Próteinin fara inn í frymisnetið og þaðan oft í bólum til Golgikerfis.
Slétt frymisnet|Himnukerfi án áfastra ríbósóma sem tekur þátt í myndun lípíða.|Hvaða hluti frymisnetsins sér meðal annars um geymslu kalsíumjóna í vöðvafrumum?|Slétt frymisnet er sérhæft eftir frumugerð og getur meðal annars myndað lípíð.
Golgikerfi|Staflar himnusekkja sem breyta, flokka og pakka sameindum.|Hvaða kerfi tekur við próteinum úr frymisneti og beinir þeim í réttar flutningsbólur?|Efni berast að móttökuhlið Golgikerfisins og fara frá útflutningshliðinni.
Leysikorn|Súrt hólf með ensímum sem brjóta niður stórar sameindir.|Hvaða hólf dýrafrumu tekur þátt í að melta slitna frumuhluta?|Vatnsrjúfandi ensím leysikorna starfa vel við lágt pH.
Frumuhimna|Fosfólípíðtvílag sem afmarkar frumuna og stýrir efnaflæði.|Hvaða bygging skilur innanverða frumuna frá utanfrumuvökva og hefur valbundið gegndræpi?|Vatnssæknir hausar snúa að vatni en vatnsfælnir halar inn að miðju tvílagsins.|trans cell
Frumuveggur plöntu|Stíft lag úr meðal annars sellulósa utan við frumuhimnu.|Hvað veitir plöntufrumu ytri stuðning þegar vatn berst inn með osmósu?|Veggnum er ætlað að standast þrýsting innan frá og styðja við lögun frumunnar.|cell`);
  concepts("nat-efni",1,"carbs",`
Sterkja|Forðafjölsykra plantna úr glúkósa.|Hvaða kolvetni er mikilvægur orkuforði í kartöfluhnýði?|Plöntur geta geymt glúkósa í sterkju og nýtt síðar.
Glýkógen|Mjög greinótt forðafjölsykra dýra.|Hvaða glúkósaforða ganga vöðvar á við áreynslu?|Glýkógen er meðal annars geymt í lifur og vöðvum.
Sellulósi|Byggingarfjölsykra í plöntuveggjum.|Hvaða fjölsykru úr β-glúkósa geta meltingarensím manna ekki sundrað?|Menn framleiða ekki ensímið sellulasa sem rýfur tengin í sellulósa.
Þríglýseríð|Sameind úr glýseróli og þremur fitusýrum.|Á hvaða formi er fita yfirleitt geymd til langs tíma í fituvef?|Þrjár fitusýrur tengjast glýseróli með estertengjum.|lipid
Fosfólípíð|Sameind með vatnssækinn fosfathaus og vatnsfælinn hluta.|Hvaða flokkur lípíða raðast í tvöfalt lag í vatni vegna ólíkrar vatnssækni enda sinna?|Vatnsfælnu halarnir snúa hver að öðrum í tvílaginu.|lipid
Amínósýra|Byggingareining próteina með amínóhóp og karboxýlhóp.|Hvaða eining tengist vaxandi peptíðkeðju við þýðingu?|Amínósýrur tengjast með peptíðtengjum og hafa ólíka hliðarhópa.|macro
Kirni|Byggingareining kjarnsýru úr sykri, basa og fosfati.|Hvaða heiti á við um eina einingu í DNA-þræði með deoxýríbósa, fosfati og basa?|Basinn getur verið A, T, G eða C í DNA.|nuc
Ensím|Líffræðilegur hvati sem lækkar virkjunarorku.|Hvað er amýlasi sem hraðar sundrun sterkju án þess að eyðast í hvarfinu?|Ensím geta bundið hvarfefni í virku seti og hraðað hvarfi.|met digest`);
  concepts("nat-skipting",2,"mit",`
G₁-fasi|Vöxtur og uppbygging frumunnar fyrir eftirmyndun DNA.|Hvaða vaxtarfasi kemur strax á undan S-fasa í dæmigerðri frumuhringrás?|Á G₁-fasa safnar fruman meðal annars hráefni fyrir eftirmyndun.
S-fasi|Tímabil þegar DNA er tvöfaldað fyrir frumuskiptingu.|Á hvaða fasa millifasa verða til tveir systurlitningsþræðir í hverjum litningi?|DNA-magnið tvöfaldast á S-fasa án þess að fjöldi litninga tvöfaldist.
G₂-fasi|Undirbúningur fyrir mítósu eftir eftirmyndun.|Hvaða tímabil er milli loka S-fasa og upphafs mítósu?|Á G₂-fasa er DNA þegar tvöfaldað en frumukjarninn ósundurskiptur.
Prófasi|Upphaf mítósu þegar litningaefni þéttist og spóla tekur að myndast.|Í hvaða fyrsta fasa mítósu verða einstakir litningar greinilegri og kjarnakorn hverfur?|Þétting litninga auðveldar tilfærslu þeirra síðar í skiptingunni.
Metafasi|Litningar raðast upp á miðfleti mítósuspólunnar.|Í hvaða fasa mítósu liggja litningar í röð mitt á milli skautanna?|Systurlitningsþræðir eru enn saman og tengjast gagnstæðum skautum.
Anafasi|Systurlitningsþræðir færast að gagnstæðum skautum í mítósu.|Smásjá sýnir nýskilda dótturlitninga á leið frá miðfleti mítósuspólunnar. Hvaða fasi er í gangi?|Þegar systurþræðirnir skiljast telst hvor þeirra sjálfstæður litningur.
Telófasi|Kjarnahjúpar myndast aftur kringum tvo litningahópa.|Í hvaða lokafasa mítósu losnar aftur um þéttingu litninga?|Nýir kjarnahjúpar skilja litningasettin frá umfrymi.
Umfrymisskipting|Frymi skiptist milli tveggja dótturfrumna.|Hvað kallast ferlið þegar samdráttarhringur þrengir dýrafrumu í tvennt?|Í dýrafrumu herpist samdráttarhringur saman en í plöntufrumu myndast frumuplata.`);
  concepts("nat-gen",2,"nuc",`
Eftirmyndun|Afritun DNA með DNA sem mót.|Fyrir frumuskiptingu eru myndaðir nýir DNA-þræðir eftir eldri þráðum. Hvaða ferli er þetta?|Hvor ný sameind inniheldur einn eldri þráð og einn nýjan.|rep
Umritun|Myndun RNA eftir DNA-móti.|Í kjarna myndar RNA-pólýmerasi afrit af geni. Hvaða ferli fer fram?|Basar mótþráðar DNA stjórna röð basa í RNA.|gene
Þýðing|Samsetning amínósýrukeðju eftir upplýsingum í mRNA.|Hvað kallast það þegar ríbósóm les basaþrenndir og byggir fjölpeptíð?|Röð basaþrennda í mRNA stýrir röð amínósýra í keðjunni.|rnaIs transl
Flutnings-RNA|RNA sem flytur amínósýru að ríbósómi.|Hvaða sameind ber amínósýru og parast við basaþrennd á mRNA?|Pörun við mRNA tryggir að amínósýran komist á réttan stað í keðjunni.|rnaIs transl
Boðbera-RNA|RNA sem flytur afrit af erfðaupplýsingum til ríbósóms.|Hvaða sameind leggur til röð basaþrennda við smíði próteins?|mRNA er lesið í 5′ til 3′ stefnu við þýðingu.|rnaIs transl
Arfgerð|Samsetning samsæta hjá einstaklingi.|Hvað er skráð þegar vísað er til samsetningarinnar Aa fyrir tiltekið gen?|Arfgerðin lýsir samsætunum sem einstaklingur ber.|mend
Svipgerð|Eiginleikar sem koma fram og má greina eða mæla.|Hvað er skráð þegar blómlitur er flokkaður sem fjólublár eða hvítur?|Svipgerð lýsir birtingu eiginleikans og sama svipgerð getur fylgt fleiri en einni arfgerð.|mend
Litningavíxl|Skipti á samsvarandi bútum milli ósysturþráða samstæðra litninga.|Hvað getur skapað nýjar samsetningar samsæta á sama litningi í prófasa I?|Hlutar samstæðra litninga geta víxlast í fyrstu meiósuskiptingu.|litn mei`);
concepts("nat-blod",3,"blodIs blood",`
Rauð blóðkorn|Blóðfrumur sem innihalda mikið hemóglóbín.|Hvaða frumur missa kjarna við þroska hjá mönnum og flytja mest af súrefni blóðsins?|Hemóglóbín bindur súrefni í lungum og losar það í vefjum.
Blóðflögur|Frumubrot sem stuðla að því að stöðva blæðingu.|Hvaða agnir loða við skaddaðan æðavegg og mynda tímabundinn tappa?|Blóðflögur safnast saman á skaðastað og taka þátt í blóðstöðvun.
Blóðvökvi|Vökvahluti blóðs með vatni, jónum og próteinum.|Hvað er að mestu eftir þegar blóðfrumur og blóðflögur eru skildar frá blóði sem ekki hefur storknað?|Í blóðvökva eru meðal annars uppleyst sölt og storkuprótein.
Hvít blóðkorn|Fjölbreyttur hópur frumna sem sinna vörnum líkamans.|Í hvaða sameiginlega flokk teljast eitilfrumur og daufkyrningar?|Mismunandi gerðir hvítra blóðkorna sinna ólíkum þáttum ónæmissvars.
Hægri gátt|Hólf sem tekur við blóði frá holæðum.|Hvert fer blóð úr efri holæð áður en það fer í hægri slegil?|Blóð úr líkamsrás fer frá hægri gátt um þríblaðaloku.|blod2Is heart
Hægri slegill|Hólf sem dælir blóði í lungnarás.|Hvaða hólf ýtir blóði gegnum lungnaslagæðarloku við samdrátt?|Hægri slegill dælir súrefnissnauðu blóði til lungna.|blod2Is heart
Vinstri gátt|Hólf sem tekur við blóði frá lungnabláæðum.|Hvaða hólf er rétt á undan míturloku í flæðistefnu blóðsins?|Blóðið fer um míturloku frá vinstri gátt í vinstri slegil.|blod2Is heart
Vinstri slegill|Hólf sem knýr blóð um ósæð til líkamans.|Hvaða hjartahólf hefur þykkastan vöðvavegg og þarf að mynda mestan þrýsting í eðlilegu hjarta?|Meiri þrýsting þarf fyrir stóru blóðrásina en lungnarásina.|blod2Is heart`);
  concepts("nat-liff",3,"org",`
Vélinda|Vöðvarör sem flytur fæðu frá koki í maga.|Í hvaða líffæri berast fæðubitar með bylgjuhreyfingum frá koki að magaopinu?|Samdrættir í vegg vélindans færa fæðuna áfram.
Magi|Hólf með súrum meltingarvökva sem blandar fæðu.|Hvar nýtist pepsín í súru umhverfi við niðurbrot próteina?|Saltsýra í maganum skapar lágt sýrustig sem hentar pepsíni.|org digest
Smáþarmar|Hluti meltingarvegar þar sem mest frásog næringarefna fer fram.|Hvar stækka þarmatotur og örtotur yfirborðið fyrir upptöku næringarefna?|Stórt yfirborð eykur möguleika á frásogi.|digest
Lifur|Líffæri sem framleiðir gall.|Hvar er gall myndað áður en það getur safnast í gallblöðru?|Gallsölt auðvelda dreifingu fitu í smáa dropa.|org digest
Bris|Kirtill sem gefur frá sér meltingarensím og myndar meðal annars insúlín.|Hvaða líffæri hefur bæði innkirtlahluta með beta-frumum og útkirtlahluta sem seytir í skeifugörn?|Briseyjar framleiða hormón en útkirtlahlutinn myndar meltingarvökva.|end org
Nýrnahetta|Innkirtill sem situr ofan við nýra.|Úr merg hvaða kirtils berst adrenalín við snögga streitusvörun?|Mergur nýrnahettunnar losar meðal annars adrenalín í blóðið.|end
Skjaldkirtill|Kirtill á hálsi sem framleiðir T₃ og T₄.|Hvaða kirtill notar joð í hormón sem stjórna efnaskiptum?|Skjaldkirtilshormón innihalda joð og hafa áhrif á efnaskiptahraða.|end
Nýra|Líffæri með starfseiningum sem kallast nýrungar.|Í hvaða líffæri fer síun blóðvökva fram í gauklum?|Í nýrungum taka endurupptaka og seyting við af síun í gauklum.|kid`);
  concepts("nat-vist",4,"sym",`
Samkeppni|Lífverur nýta sömu takmörkuðu auðlind og hamla hvor annarri.|Tvær plöntutegundir vaxa verr saman því báðar þurfa sömu takmörkuðu steinefnin. Hvernig eru tengslin?|Hvor tegund minnkar aðgengi hinnar að nauðsynlegri auðlind.
Samhjálp|Báðar tegundir hafa hag af nánum samskiptum.|Sveppur fær sykrur frá plöntu og bætir upptöku hennar á steinefnum. Hvað lýsir tengslunum?|Hér njóta báðir aðilar ávinnings af samstarfinu.|gist sym
Sníkjulífi|Lífvera nýtir hýsil til lengri tíma honum til skaða.|Ormur býr í þörmum dýrs og tekur til sín næringu á kostnað þess. Hvers konar tengsl eru þetta?|Sníkjudýrið nýtur góðs af samskiptunum en hýsillinn verður fyrir skaða.
Gistilífi|Önnur tegund nýtur ávinnings en hin verður hvorki fyrir skaða né fær ávinning.|Planta fær birtu með því að vaxa á tré sem verður ekki fyrir mælanlegum áhrifum. Hvernig eru tengslin?|Þetta nefnist gistilífi. Aðeins annar aðilinn nýtur góðs af tengslunum.|gist sym
Framleiðandi|Lífvera sem myndar lífræn efni úr ólífrænum kolefnisgjafa.|Hvert er hlutverk grænþörungs sem bindur CO₂ með sólarorku í fæðuvef?|Ljóstillífun leggur til lífræn efni sem geta borist upp fæðukeðjuna.|vistIs eco photo
Fyrsta stigs neytandi|Lífvera sem fær orku með því að éta framleiðendur.|Hvar í fæðukeðju er lirfa sem nærist eingöngu á laufum?|Lirfa sem étur lauf er einu fæðuþrepi ofan við plöntuna.|vistIs eco
Annars stigs neytandi|Lífvera sem étur fyrsta stigs neytendur.|Fugl lifir á lirfum sem borða aðeins plöntur. Hvaða stöðu hefur fuglinn í þessari keðju?|Frá plöntu til lirfu og frá lirfu til fugls eru tvö orkuflutningsskref.|vistIs eco
Sundrandi|Lífvera sem brýtur niður dauðar lífrænar leifar og stuðlar að endurvinnslu efna.|Hvaða hlutverki gegnir sveppur sem leysir upp fallin lauf og losar næringarefni í jarðveg?|Niðurbrot skilar efnum til vistkerfisins og við öndun losnar kolefni sem CO₂.|food cycle`);
  series("nat-dna",2,"dna",[[12],[19],[26],[32],[38]],g=>[
    `Í tvíþátta DNA eru ${g}% basanna C. Hve mörg prósent eru T?`,50-g,"%",`G er líka ${g}%. A og T deila afganginum jafnt. (100 − ${2*g})/2`,[g,100-2*g,2*g]]);
  series("nat-par",2,"dna",[[120,40],[240,75],[160,62],[450,125],[500,210]],(n,a)=>[
    `Tvíþátta DNA-bútur er ${n} basapör og inniheldur alls ${a} A-basa. Hve margir G-basar eru í báðum þráðum saman?`,n-a,"",`Hvert A tilheyrir einu A–T pari. Í hverju öðru pari er einn G. Fjöldinn er ${n} − ${a}`,[2*n-a,2*(n-a),a]]);
  series("nat-thyding",2,"rna transl",[[30],[45],[60],[93],[120]],n=>[
    `Lesrammi mRNA er ${n} basar frá og með upphafsþrennd til og með einni lokaþrennd. Hve margar amínósýrur eru í keðjunni strax eftir þýðingu?`,n/3-1,"",`Þrír basar mynda eina þrennd. Lokaþrenndin skráir enga amínósýru. ${n}/3 − 1`,[n/3,n/3-2,n-3]]);
  series("nat-meiosa",2,"mei",[[5],[7],[10],[14],[19]],n=>[
    `Kynfrumur tegundar hafa ${n} litninga. Hve margir eru í tvílitna okfrumu við venjulega frjóvgun?`,n*2,"",`Hvor kynfruma leggur til eitt sett. ${n} + ${n}`,[n,4*n,n+2]]);
  series("nat-mitosa",2,"mit",[[2,4],[3,3],[1,6],[5,4],[7,3]],(n,k)=>[
    `Fjöldi frumna í upphafi er ${n}. Allar frumur skipta sér einu sinni í hverri umferð og engin deyr. Hve margar verða þær eftir ${k} umferðir?`,n*2**k,"",`Tvær dótturfrumur koma í stað hverrar móðurfrumu. ${n} · 2${top(k)}`,[n*2*k,n*2**(k-1),n+k]]);
  series("nat-erfdir",2,"trait grunni5",[[40],[72],[120],[240],[360]],n=>[
    `Við víxlun Aa × Aa ríkir A alveg yfir a. Af ${n} afkvæmum er hve mörgum að meðaltali spáð með ríkjandi svipgerð?`,n*0.75,"",`AA og báðar leiðir að Aa gefa ríkjandi svipgerð. Væntur fjöldi er ${n} · 3/4`,[n/4,n/2,n]]);
  series("nat-orka",4,"vistIs eco",[[9000,20],[6400,25],[50000,12],[30000,15],[25000,8]],(e,p)=>[
    `Framleiðendur binda ${e} kJ. Á hvoru tveggja fæðuþrepa flytjast ${p}% orkunnar áfram. Hve mikið nær til annars stigs neytenda?`,e*(p/100)**2,"kJ",`Flytja þarf orkuna tvisvar. ${e} · ${fmt(p/100)}²`,[e*p/100,e*(1-p/100),e*2*p/100]]);
  ["ACGTTG","GGCATA","TTACTG","CATGGA","AGTTCA"].forEach((template,i)=>{
    const seq=map=>[...template].map(b=>map["ATCG".indexOf(b)]).join("");
    const answer=seq("UAGC");
    item("nat-umritun-"+i,2,"directionIs nuc gene",`DNA-mót er 3′–${template}–5′. Hvaða RNA-þráður verður til við umritun?`,[answer,seq("TAGC"),seq("AUCG"),[...answer].reverse().join("")].map(s=>"5′–"+s+"–3′"),`Mótið er lesið frá 3′ til 5′. A parast við U, T við A og G við C. Nýi þráðurinn er 5′–${answer}–3′.`,"nat-umritun");
  });

  // Málfræði og lesskilningur. Dæmatextarnir eru samdir fyrir vefinn.
  cases("ens-rel",2,"pronoun",["who","whose","which","where"],`
0|The woman ___ designed the study is presenting it today.|Vísað er til konu og tilvísunarfornafnið er frumlag sagnarinnar designed.
1|The author ___ book we reviewed is visiting tomorrow.|Bókin tilheyrir höfundinum. Whose gefur eignartengsl til kynna.
2|The device ___ measures temperature is on the shelf.|Tækið er hlutur og frumlag í tilvísunarsetningunni.
3|The village ___ I grew up has a new school.|Hér þarf staðartengingu sem samsvarar in which.
1|We met a scientist ___ work focuses on sleep.|Work er verk vísindamannsins og því þarf eignarform.
3|This is the room ___ the interviews took place.|Viðtölin fóru fram í herberginu. Where gegnir hlutverki staðaratviksliðar.
0|Anyone ___ needs a quiet desk can use the library.|Anyone vísar hér til fólks og who er frumlag needs.
2|The report ___ arrived yesterday contains new figures.|Which vísar til skýrslunnar og er frumlag sagnarinnar arrived.`);
  cases("ens-agree",2,"engverb",["is","are","were being","have been"],`
0|Choose the simple present. The cost of the repairs ___ higher than expected.|Cost er kjarni frumlagsins í eintölu.
1|Choose the simple present. The results of the survey ___ available online.|Results er fleirtala þótt survey standi nær sögninni.
0|Choose the simple present. Each of the students ___ responsible for one task.|Each tekur sögn í eintölu.
1|Choose the simple present. Both explanations ___ consistent with the evidence.|Both vísar til tveggja skýringa og því er sögnin í fleirtölu.
0|Choose the simple present. One of these answers ___ correct.|One er kjarni frumlags og tekur eintölu.
1|Choose the simple present. The causes of the delay ___ unclear.|Orðið causes ræður tölu sagnarinnar.`);
  cases("ens-count",2,"few2 few",["fewer","less","fewest","least"],`
0|Choose the standard comparative. The new report contains ___ mistakes than the draft.|Mistakes eru taldar stakar villur. Fewer er miðstig með teljanlegri fleirtölu.
1|The new engine uses ___ fuel than the old one.|Fuel er hér óteljanlegt efni. Samanburðurinn krefst less.
0|Choose the formal comparative. The second trial involved ___ participants than the first.|Participants er teljanleg fleirtala. Fewer lýsir minni fjölda.
1|The later group had ___ information than the first.|Information er óteljanlegt í þessari merkingu og því er less notað.
0|Choose the standard comparative. There were ___ chairs than guests.|Chairs eru taldir hlutir í fleirtölu.
1|The new process creates ___ waste than before.|Waste lýsir hér heildarmagni úrgangs.`);
  cases("ens-if",2,"conds",["will leave","would leave","would have left","had left"],`
0|Complete the first conditional. If we finish early tomorrow, we ___ before six.|Raunhæfur möguleiki í framtíð tekur oft will og nafnhátt í aðalsetningu.
1|Complete the second conditional. If I owned a car, I ___ later each morning.|Óraunveruleg forsenda í nútíð tekur would og nafnhátt.
2|We missed the train yesterday. If we had known about the roadworks, we ___ home earlier.|Óraunveruleg afleiðing í fortíð tekur would have og lýsingarhátt þátíðar.|cond
3|If you ___ five minutes earlier yesterday, you would have caught the bus.|Í skilyrðislið um liðinn óraunverulegan möguleika er notuð þáliðin tíð.|cond
1|Complete the second conditional. If the office were closer, we ___ the house at eight.|Were setur fram ímyndaða nútíð og því fer would leave í aðalsetningu.
0|Complete the first conditional. If the wind drops tonight, the boats ___ at dawn.|If með nútíð og will í aðalsetningu lýsir mögulegri framtíð.
3|I would have seen the note yesterday if you ___ it on my desk.|Hér er vísað til fortíðarskilyrðis sem rættist ekki. Sögnin í if-liðnum er had left.|cond
2|If the warning had reached us in time, we ___ the building before the storm hit last night.|Báðir atburðir eru í fortíð. Í afleiðingarlið þarf would have left.|cond`);
  cases("ens-time",2,"present past",["tested","has tested","have tested","had tested"],`
0|The team ___ the new sensor last Tuesday. Use the simple past.|Last Tuesday er afmarkaður liðinn tími. Þátíðin er tested.
1|Use the present perfect. The laboratory ___ three samples so far.|Laboratory er eintala svo hjálparsögnin er has.
2|Use the present perfect. The researchers ___ every model this week.|Researchers er fleirtala. Notum have og lýsingarháttinn tested.
3|Use the past perfect. Before the meeting began, we ___ both designs.|Atburður á undan öðrum liðnum atburði er settur í þáliðna tíð.
0|We ___ the alarm in 2019. Choose the simple past.|Árið 2019 er liðið tímabil og því á einföld þátíð við.
2|Use the present perfect. I ___ this method twice already.|Með I er hjálparsögnin have í núliðinni tíð.`);
  cases("ens-pass",2,"passive",["was collected","were collected","is collected","are collected"],`
0|Use the past simple passive. The information ___ in May.|Information er eintala í málfræðilegu tilliti. Þolmynd í þátíð er was collected.
1|Use the past simple passive. Two samples ___ before noon.|Two samples tekur fleirtölu og þátíðin er were.
2|Use the present simple passive. Waste ___ every Monday.|Waste er óteljanlegt hér. Þolmyndin er is og lýsingarháttur þátíðar.
3|Use the present simple passive. The forms ___ at the door each morning.|Forms er fleirtala og sögnin to be verður are.
1|Use the past simple passive. The results ___ by an independent team.|Results er fleirtala. Gerandinn á eftir by ræður ekki tölu sagnarinnar.
0|Use the past simple passive. One questionnaire ___ yesterday.|One questionnaire er eintala og tíminn er liðinn.`);
  cases("ens-read",1,"course connect",["Contrast","Cause","Result","Addition"],`
0|“The new hall is larger. However, it has fewer windows.” What does “however” signal?|Seinni setningin dregur fram andstæðu við það sem vænta mætti.
1|“The event was moved indoors because the wind grew stronger.” What does the clause starting with “because” express?|Vindurinn skýrir hvers vegna viðburðurinn var fluttur inn.
2|“Both routes were closed. Therefore, the trip was cancelled.” What does “therefore” introduce?|Ferðin var felld niður vegna lokananna. Therefore boðar afleiðingu.
3|“The survey was brief. In addition, it was anonymous.” How does the second sentence relate to the first?|In addition bætir öðrum eiginleika við lýsinguna.
0|“Whereas the first sample was clear, the second was cloudy.” What relationship does “whereas” express?|Sýnin eru borin saman og munurinn dreginn fram.
2|“The power failed. Consequently, the recordings stopped.” What does “consequently” introduce?|Upptökurnar stöðvuðust af völdum rafmagnsleysis.
1|“As the roads were flooded, the driver turned back.” In this explanation, what does the opening clause provide?|As merkir hér vegna þess að. Flóðin gefa ástæðu fyrir viðsnúningnum.
3|“The course covers writing. Furthermore, it includes weekly debates.” What is the function of “furthermore”?|Orðið bætir umræðum við það sem þegar var nefnt.`);
  cases("ens-infer",1,"course word",["Supported only","Contradicted only","Not stated","Both supported and contradicted"],`
0|“Only members voted. Jo voted.” Assess the claim “Jo was a member.”|Ef aðeins félagsmenn greiddu atkvæði og Jo greiddi atkvæði hlýtur Jo að hafa verið félagsmaður.
1|“None of the 40 respondents chose option B.” Assess the claim “At least one respondent chose B.”|None útilokar að nokkur svarenda hafi valið B.
2|“The bus arrived ten minutes late.” Assess the claim “Heavy traffic caused the delay.”|Töfin er tilgreind en orsökin kemur hvergi fram.
0|“All six essays were first submitted before Friday.” Assess the claim “None of those six essays was first submitted on Friday.”|Before Friday útilokar föstudaginn sjálfan fyrir þessi sex skil.
1|“Two of the eight lights were still on.” Assess the claim “All eight lights were off.”|Tvö ljós loguðu og því stenst fullyrðingin ekki.
2|“Most visitors used the west entrance.” Assess the claim “The east entrance was under repair.”|Notkun vesturinngangs segir ekkert um viðgerðir við annan inngang.
0|“The first train departs at 07:00. The next one departs at 08:00.” Assess the claim “The gap is one hour.”|Munurinn milli sjö og átta er ein klukkustund.
3|“Every candidate completed the interview. Two candidates did not complete it.” Assess the claim “All candidates completed it.”|Fyrri setningin styður fullyrðinguna en seinni setningin stangast á við hana.
2|“The study lasted three years.” Assess the claim “The research was funded by a university.”|Lengd rannsóknarinnar kemur fram en ekkert um fjármögnun.
3|“On Monday exactly half of the 60 students walked to school. Only 20 of those 60 walked to school that Monday.” Assess the claim “Thirty of the 60 walked to school on Monday.”|Helmingur af 60 er 30 en seinni setningin segir að aðeins 20 hafi gengið. Fullyrðingarnar stangast á.
1|“The revised paper is shorter than the original.” Assess the claim “The two versions are equally long.”|Shorter than lýsir mun á lengd sem útilokar jafna lengd.
2|“Researchers reported a possible link between reading and sleep.” Assess the claim “The participants were all teenagers.”|Engar upplýsingar eru gefnar um aldur þátttakenda.`);

  // Íslenska
  function language(key,part,ref,choices,prefix,examples){
    cases(key,part,ref,choices,examples.trim().split("\n").map(row=>{
      const [i,s,why]=row.trim().split("|");
      return `${i}|${prefix} „${s}“|${why}`;
    }).join("\n"));
  }
  language("isl-fall",1,"fallord",["Nefnifall","Þolfall","Þágufall","Eignarfall"],"Í hvaða falli er orðið með hástöfum?",`
0|HUNDURINN svaf á mottunni.|Hundurinn er frumlag sagnarinnar svaf. Í stað þess mætti setja hann í nefnifalli.
1|Við sáum HUNDINN við hliðið.|Hundinn er andlag með sjá. Samsvarandi mynd í nefnifalli væri hundurinn.
2|Gestirnir hjálpuðu MANNINUM upp stigann.|Hjálpa tekur með sér þágufall. Prófaðu að setja honum í stað mannsins.
3|Við söknuðum VINANNA eftir ferðina.|Sakna stýrir eignarfalli. Myndin vinanna er eignarfall fleirtölu.
1|MIG vantar nýjan penna.|Vanta tekur samkvæmt hefðbundinni fallstjórn frumlag í þolfalli.
2|MÉR finnst þetta fallegt.|Sögnin finnast í þessari merkingu tekur frumlag í þágufalli.
3|Þau gengu til SKÓLANS.|Forsetningin til stýrir eignarfalli.
0|Á morgun kemur LÆKNIRINN.|Læknirinn er frumlag þótt það komi á eftir sögninni.
2|Þau gengu frá HÚSINU.|Forsetningin frá tekur með sér þágufall.
3|Litur HIMINSINS breyttist.|Himinsins stendur með nafnorðinu litur og er eignarfall eintölu.
0|Hún er VERKFRÆÐINGUR.|Verkfræðingur er sagnfylling með vera og stendur í sama falli og hún.
1|Hún las BÓKINA í gær.|Lesa stýrir þolfalli á beinu andlagi. Í nefnifalli væri myndin bókin.
3|Þetta var upphaf FERÐARINNAR.|Orðið „ferðarinnar“ er eignarfall eintölu af „ferð“ með viðskeyttum greini.
2|Þau buðu HENNI í mat.|Fornafnið henni er þágufallsmynd. Sögnin bjóða tekur hér þágufall á þeim sem boðið er.
1|Þau hittu MIG snemma.|Mig er þolfallsmynd af ég og andlag með hitta.
0|Eftir hádegi svaf BARNIÐ.|Barnið er hér frumlag með sofa. Ef sett væri drengur í stað barns sæist nefnifallið skýrar.`);
  language("isl-flokkur",1,"ordflokkar",["Nafnorð","Lýsingarorð","Sagnorð","Persónufornafn"],"Hvaða orðflokki tilheyrir hástafaða orðið?",`
0|Ný BRÚ var opnuð í dag.|Brú nefnir fyrirbæri og getur tekið greini, brúin.
1|Gönguleiðin var HÁL.|Hál lýsir gönguleiðinni og stendur í kvenkyni eintölu.
2|Fólkið HLÓ hátt.|Hló er þátíð af hlæja.
3|VIÐ lásum sömu bókina.|Við vísar hér til þeirra sem tala og er fyrsta persóna fleirtölu.
1|Hann valdi DÝRARI kostinn.|Dýrari er miðstig lýsingarorðsins dýr.
0|Í herberginu ríkti ÞÖGN.|Þögn er óhlutstætt nafnorð. Það getur tekið greini, þögnin.
3|Bréfið barst ÞEIM í morgun.|Þeim vísar hér til viðtakenda og er þágufallsmynd persónufornafns í fleirtölu.
2|Við MUNUM fara saman.|Munum er persónubeygð hjálparsögn með nafnhættinum fara.
0|GLEÐI fylgdi fréttunum.|Gleði er nafn á tilfinningu og getur tekið greini, gleðin.
2|Ég vildi að hún VÆRI komin.|Væri er viðtengingarháttur þátíðar af vera.
1|Þessi gluggi er BREIÐASTUR.|Breiðastur er efsta stig lýsingarorðsins breiður.
3|Kennarinn kallaði á OKKUR.|Okkur er mynd fyrstu persónu fleirtölu og vísar til þeirra sem tala.`);
  language("isl-tengsl",1,"auka",["Tími","Orsök","Skilyrði","Tilgangur"],"Hvaða merkingu hefur aukasetningin?",`
0|Þegar klukkan sló átta fór ég út.|Þegar staðsetur atburðinn í tíma.
1|Við frestuðum ferðinni af því að vegurinn lokaðist.|Af því að kynnir ástæðu frestunar.
2|Þú kemst inn ef þú sýnir kortið.|Ef markar forsendu fyrir inngöngu.
3|Hún skráði allt til þess að ekkert gleymdist.|Seinni liðurinn lýsir því sem hún vildi ná fram.
1|Þar sem lestin bilaði urðum við sein.|Bilunin er sett fram sem ástæða seinkunar.
0|Hann las meðan hann beið.|Meðan táknar að atburðirnir gerast samtímis.
3|Hann talaði hátt til þess að allir heyrðu.|Markmiðið var að allir gætu heyrt.
2|Við förum nema það rigni.|Nema táknar undantekningu sem setur ferðinni skilyrði.
0|Ég tók til áður en gestirnir komu.|Áður en gefur röð atburða.
2|Ef þú vilt máttu sitja hér.|Val viðmælandans er skilyrði þess að boðið nýtist.
1|Hún var þreytt vegna þess að hún svaf lítið.|Svefnleysið er skýring á þreytunni.
3|Ég keypti kort til þess að við rötuðum heim.|Tilgangur kaupanna var að rata.
2|Kennsla hefst klukkan níu nema annað sé tekið fram.|Sérstök tilkynning gæti breytt reglunni.
3|Þau æfðu sig til þess að framburðurinn batnaði.|Seinni liðurinn greinir frá markmiði æfingarinnar.
0|Um leið og sólin settist kólnaði.|Tímatengingin um leið og tengir kólnunina við sólsetur.
1|Fundurinn féll niður því að enginn mætti.|Því að kynnir orsök þess að fundinum var aflýst.`);
  language("isl-mynd",2,"hug hug2",["Viðlíking","Myndhverfing","Persónugerving","Bókstafleg lýsing"],"Hvað lýsir orðalaginu nákvæmast?",`
0|Þokan lá yfir dalnum eins og sæng.|Þoku og sæng er líkt saman með eins og.
1|Minnið er götóttur vasi.|Minni er nefnt vasi án samanburðarorða.
2|Klukkan skammaði mig fyrir seinaganginn.|Klukkunni er gefin mannleg hæfni til að skamma.
3|Tveir bátar lágu við bryggjuna.|Fjölda báta og staðsetningu er lýst beint.
1|Gatan var silfurborði í tunglsljósinu.|Gatan er kölluð silfurborði án samanburðarorðs.
3|Vatnið í glasinu var kalt.|Hitastigi er lýst án yfirfærðrar merkingar.
0|Skýið sveif líkt og fiður.|Orðin líkt og tengja skýið við fiður.
2|Hafið baðst afsökunar á látunum.|Að biðjast afsökunar er mannleg athöfn sem hafinu er eignuð.
3|Síminn hringdi tvisvar.|Lýst er venjulegri virkni síma.
2|Vorið bankaði kurteislega á dyrnar.|Árstíðinni er gefin kurteisi og mannlegt látbragð.
1|Hugurinn var ólgandi haf.|Tilfinningum er lýst með því að nefna hugann haf.
0|Ljósið titraði eins og logi.|Eins og sýnir beina viðlíkingu.
2|Gamla húsið saknaði barnanna.|Húsinu eru eignaðar mannlegar tilfinningar.
0|Stafirnir voru eins og örsmá spor.|Stöfum er líkt við spor með samanburðarorðum.
3|Lestin fór klukkan sex.|Hér er aðeins sagt hvenær lestin fór.
1|Orð hans voru beittir hnífar.|Orðin eru kölluð hnífar og eiginleikar færðir milli fyrirbæra.`);

  concepts("fel-samskipti",1,"roles",`
Félagsmótun|Ferlið þar sem fólk lærir gildi og hegðun samfélagsins.|Nýliðar læra af eldri liðsmönnum hvernig hópurinn tekur á ágreiningi. Hvaða ferli fer þar fram?|Félagsmótun heldur áfram þegar fólk kemur inn í nýja hópa.|soc soclearn
Gildi|Hugmynd um það sem telst gott og eftirsóknarvert.|Í stefnu skóla er heiðarleiki talinn eftirsóknarverður. Hvað er heiðarleiki í þessu samhengi?|Gildi eru almennar hugsjónir sem geta legið að baki mörgum reglum.|norm
Viðmið|Regla um hvaða hegðunar er vænst við tilteknar aðstæður.|Í lesstofu ætlast allir til að símar séu á hljóðlausri stillingu. Hvað kallast sú óskráða regla?|Viðmið segja til um hegðun og geta verið bæði skráð og óskráð.|norm
Félagsleg staða|Sæti sem einstaklingur skipar innan samfélags eða hóps.|Á skipuriti félags er Elín skráð sem gjaldkeri. Hvað táknar heitið sjálft í félagsfræði?|Gjaldkeri er dæmi um stöðu í félagi. Verkefnin sem henni fylgja tilheyra hlutverkinu.|social roles
Hlutverkaárekstur|Ósamrýmanlegar kröfur úr ólíkum félagslegum stöðum.|Nemandi þarf að vera í prófi og mæta á vakt sem starfsmaður á sama tíma. Hvað lýsir vandanum?|Til dæmis getur nemandi þurft að sinna starfi sínu á sama tíma og hann á að vera í prófi.
Hlutverkaspenna|Erfiðleikar við að uppfylla kröfur innan eins hlutverks.|Kennari þarf að sinna einstaklingsþörfum allra í stórum bekk og fylgja þéttri kennsluáætlun. Hvernig má lýsa álaginu?|Kennari getur til dæmis átt erfitt með að sinna hverjum nemanda vel og komast um leið yfir allt námsefnið.`);
  concepts("fel-gogn",2,"pop",`
Þýði|Allur hópurinn sem rannsóknarspurning nær til.|Velja á 300 manns til að kanna ferðavenjur allra háskólanema á Íslandi. Hvað kallast hópur allra háskólanema á Íslandi?|Þýðið ræðst af því um hverja á að álykta.
Úrtak|Hópur valinn úr stærra þýði til rannsóknar.|Úr skrá yfir alla íbúa eru dregin 600 nöfn. Hvað kallast hópurinn sem var dreginn?|Þeir sem valdir eru mynda úrtak úr þýðinu.
Félagsleg lagskipting|Kerfisbundinn munur á aðgangi hópa að auði, völdum og virðingu.|Í samfélagi skiptast gæði og völd að miklu leyti eftir stétt. Hvað kallast þetta mynstur?|Lagskipting snýr að skipan ójafnaðar í samfélaginu.|mobility
Hreyfanleiki milli kynslóða|Breyting á félagslegri stöðu barna miðað við foreldra.|Rannsakandi kannar hve margir tilheyra annarri þjóðfélagsstétt en foreldrar þeirra. Hvað er mælt?|Hér eru bornar saman tvær kynslóðir innan sömu fjölskyldna.|moving
Hreyfanleiki innan ævinnar|Breyting á stéttarstöðu sama einstaklings á lífsleiðinni.|Kona tilheyrir annarri stétt fertug en hún tilheyrði tvítug. Hvað lýsir breytingunni nákvæmast?|Sama manneskjan er skoðuð á tveimur æviskeiðum.|moving
Þátttökuathugun|Rannsókn þar sem rannsakandi fylgist með hópi með því að taka þátt í starfi hans.|Rannsakandi æfir með kór heilan vetur og skráir samskipti á æfingum. Hvaða aðferð notar hann?|Þátttaka í daglegu starfi hópsins er hluti af gagnasöfnuninni.|method`);
  cases("sal-afleiding",1,"oper conditioning",["Jákvæð styrking","Neikvæð styrking","Jákvæð refsing","Neikvæð refsing"],`
0|Barn fær hrós í hvert sinn sem það gengur frá og gengur síðan oftar frá. Hvernig virkar hrósið?|Hrós bætist við og hegðunin eykst.
1|Skrölt hættir þegar handfangi er ýtt niður. Við það verður algengara að ýta því niður. Hvaða nám á sér stað?|Óþægilegt áreiti hverfur og hegðunin verður tíðari.
2|Leikmaður fær aukaverkefni fyrir að mæta of seint. Eftir það mætir hann sjaldnar of seint. Hvernig virkar aukaverkefnið?|Verkefni bætist við og hegðunin sem því er ætlað að draga úr minnkar.
3|Unglingur missir hluta af skjátíma fyrir að rjúfa samkomulag og gerir það sjaldnar. Hvernig flokkast afleiðingin?|Eitthvað eftirsóknarvert er tekið burt og hegðunin minnkar.
0|Nemendur fá stig fyrir að leggja fram spurningar. Spurningum fjölgar. Hvernig hafa stigin virkað?|Áreiti bætist við eftir hegðun og tíðni hennar eykst.
1|Þegar verkefni er skilað hætta síendurteknar áminningar. Nemi skilar í kjölfarið oftar á réttum tíma. Hvað styrkir hegðunina?|Áminningarnar hverfa í kjölfar skila og skil á réttum tíma verða algengari.
2|Við rangt tak í tölvuleik kemur óþægilegt hljóð. Leikmaður beitir takinu sjaldnar. Hvernig virkar hljóðið?|Hljóð bætist við og tíðni rangra taka lækkar.
3|Við brot á leikreglu tapar lið áunnum stigum. Brotunum fækkar. Hvernig virkar stigatapið?|Áunnin stig hverfa og tíðni brota lækkar.`);
  concepts("sal-minni",2,"mem",`
Vinnsluminni|Tímabundin varðveisla og úrvinnsla upplýsinga.|Þú heldur milliniðurstöðu í huganum á meðan þú reiknar næsta lið. Hvað notarðu helst?|Vinnsluminni gerir okkur kleift að halda upplýsingum tiltækum og vinna úr þeim.|memory mem
Atburðaminni|Minni um eigin upplifun á tilteknum tíma og stað.|Þú rifjar upp hver sat hjá þér þegar þú sást kvikmynd í fyrsta sinn. Hvaða tegund minnis nýtist?|Samhengi persónulegs atburðar er hluti minningarinnar.
Merkingarminni|Minni um staðreyndir og merkingu hugtaka.|Þú manst að natríum hefur efnatáknið Na án þess að muna hvenær þú lærðir það. Hvað nýtist hér?|Þekkingin er óháð minningu um tiltekna námsstund.
Færniminni|Langtímaminni sem birtist í lærðum athöfnum.|Eftir langt hlé geturðu enn hjólað án þess að lýsa hreyfingunum í orðum. Hvað skýrir það best?|Að geta framkvæmt lærða hreyfingu er dæmi um ómeðvitaða færni.`);
  concepts("sal-tilraun",2,"study",`
Frumbreyta í tilraun|Þáttur sem rannsakandi breytir markvisst.|Rannsakandi stillir birtu á þrjú gildi og mælir leshraða. Hvað er birtan í tilrauninni?|Til dæmis er birta frumbreyta ef rannsakandi breytir henni til að kanna áhrif á leshraða.
Fylgibreyta í tilraun|Útkoma sem er mæld til að meta áhrif inngrips.|Hópar fá ólíkan tíma til æfinga og síðan er fjöldi réttra svara talinn. Hvað er fjöldi réttra svara?|Mælda útkomu á að bera saman milli skilyrða.
Slembiskipting|Tilviljun ræður í hvaða tilraunahóp þátttakandi fer.|Öllum sem þegar hafa samþykkt þátttöku er skipt í hópa með hlutkesti. Hvað kallast aðferðin?|Tilviljun við hópaskiptingu dregur úr hættu á kerfisbundnum upphafsmun.
Staðfestingarskekkja|Tilhneiging til að gefa gögnum sem styðja fyrirfram mótaða skoðun meira vægi.|Höfundur hafnar rannsóknum sem ganga gegn tilgátu hans en samþykkir jafn vandaðar rannsóknir sem styðja hana. Hvað sést hér?|Sama gæðakrafa er ekki gerð til gagna sem styðja eigin skoðun og gagna sem mæla gegn henni.|bias`);

  // Íslandssaga og tímaröð
  const events=[
    [930,"Alþingi var stofnað á Þingvöllum","Miðað er við um 930 sem upphaf Alþingis og þjóðveldis."],
    [1262,"Fyrstu Íslendingar gengu Noregskonungi á hönd með Gamla sáttmála","Ferlið hófst 1262 og tók nokkur ár."],
    [1281,"Jónsbók var lögtekin","Jónsbók kom í kjölfar Járnsíðu á 13. öld."],
    [1800,"Alþingi var lagt niður","Þinghald á vegum Alþingis lá niðri þar til þingið kom saman á ný árið 1845."],
    [1845,"Endurreist Alþingi kom fyrst saman í Reykjavík","Þingið kom saman í Lærða skólanum og var konungi til ráðgjafar."],
    [1874,"Ísland fékk sína fyrstu stjórnarskrá","Alþingi fékk hlutdeild í löggjafarvaldi í sérmálum Íslands."],
    [1904,"Heimastjórn komst á","Hannes Hafstein varð fyrsti ráðherrann með aðsetur hér á landi."],
    [1918,"Ísland varð fullvalda ríki í konungssambandi við Danmörku","Sambandslögin tóku gildi 1. desember það ár."],
    [1944,"Lýðveldi var stofnað á Íslandi","Stofnun lýðveldisins á Þingvöllum markaði lok konungssambandsins."]];
  events.forEach(([y,event,why],i)=>{
    const years=[y,...events.filter((_,j)=>i!==j).sort((a,b)=>Math.abs(a[0]-y)-Math.abs(b[0]-y)).slice(0,3).map(r=>r[0])];
    item("sag-ar-"+i,1,"sag",`Hvaða ártal er jafnan tengt þessum atburði? ${event}.`,years,`${event} ${i===0?"um":"árið"} ${y}. ${why}`,"sag-ar-"+i);
  });
  [
    ["Hver átti meðal annars að segja upp lögin á Alþingi fyrir ritun þeirra?","Lögsögumaður","Lögmaður konungs","Biskup","Sýslumaður","Lögsögumaður flutti gildandi lög munnlega og stýrði fundum Lögréttu."],
    ["Hvaða vald hafði Alþingi þegar það kom aftur saman árið 1845?","Það var konungi til ráðgjafar","Það kaus forseta","Það skipaði ráðherra","Það hafði eitt löggjafarvald","Þingið gat borið tillögur undir konung en hafði þá ekki formlegt löggjafarvald."],
    ["Hver varð ráðherra Íslands við upphaf heimastjórnar?","Hannes Hafstein","Jón Sigurðsson","Sveinn Björnsson","Skúli Magnússon","Hannes Hafstein tók við embætti árið 1904 með stuðningi meirihluta þingmanna."],
    ["Í hvaða borg kom endurreist Alþingi fyrst saman?","Reykjavík","Kaupmannahöfn","Akureyri","Bergen","Fyrstu fundirnir voru í Lærða skólanum í Reykjavík."],
    ["Hvaða konungsríki tengdist Íslandi með Gamla sáttmála?","Noregur","England","Svíþjóð","Frakkland","Íslendingar gengu Noregskonungi á hönd á 13. öld."],
    ["Hvert var stjórnarform Íslands árið 1930?","Fullvalda konungsríki","Sjálfstætt lýðveldi","Hluti norska ríkisins","Þjóðveldi án konungs","Fullveldi fékkst 1918 og konungssambandinu lauk 1944."],
    ["Hvar var lýðveldisstofnuninni fagnað á hátíðarfundi Alþingis árið 1944?","Á Þingvöllum","Á Bessastöðum","Á Austurvelli","Við Lærða skólann","Alþingi hélt hátíðarfund á gamla þingstaðnum á Þingvöllum."]
  ].forEach(([prompt,a,b,c,d,reason],i)=>item("sag-thing-"+i,1,"sag",prompt,[a,b,c,d],reason,"sag-ar-"+[0,4,6,4,1,7,8][i]));
  [
    ["Hvaða atburður varð í París 14. júlí 1789?","Bastillan var tekin","Napóleon varð keisari","Versalasamningurinn var undirritaður","Frakkland gekk í Sameinuðu þjóðirnar","Taka Bastillunnar varð tákn frönsku byltingarinnar.","france2"],
    ["Hvaða orkugjafi knúði margar gufuvélar í upphafi iðnbyltingarinnar í Bretlandi?","Kol","Jarðgas","Rafmagn","Bensín","Kol voru brennd til að hita vatn og mynda gufu sem knúði vélarnar.","industry"],
    ["Hvaða ár hófst fyrri heimsstyrjöld?","1914","1917","1918","1939","Stríðið braust út sumarið 1914 og stóð til 1918.","wwi"],
    ["Hvaða ár er miðað við sem upphaf kreppunnar miklu í Bandaríkjunum?","1929","1918","1939","1945","Efnahagssamdrátturinn hófst 1929 og stóð í mörg ár.","depress"],
    ["Innrás Þýskalands í hvaða land markaði upphaf síðari heimsstyrjaldar í Evrópu?","Pólland","Danmörku","Noreg","Frakkland","Þýskaland réðst inn í Pólland í september 1939.","wwii"],
    ["Hvenær tók sáttmáli Sameinuðu þjóðanna gildi?","1945","1919","1939","1949","Stofnsáttmálinn tók gildi 24. október 1945.","un"],
    ["Hvaða atburður varð í Þýskalandi haustið 1989?","Berlínarmúrinn féll","Fyrri heimsstyrjöld lauk","Berlínarmúrinn var reistur","Sovétríkin liðu undir lok","Landamærin í Berlín opnuðust í nóvember 1989.","cold"],
    ["Hvaða ár liðu Sovétríkin undir lok?","1991","1985","1989","1995","Sovétríkin leystust upp í desember 1991.","soviet"]
  ].forEach(([p,a,b,c,d,w,r],i)=>item("sag-heimur-"+i,2,r,p,[a,b,c,d],w));
  cases("sag-heimild",3,"course primary",["Dagbók nemanda frá 1918","Skrá skólans um mætingu 1918","Kennslubók í sögu frá 2010","Skólareglur útgefnar 1918"],`
0|Hvaða frumheimild hentar best til að kanna hvernig nemanda leið persónulega í skólanum 1918?|Persónuleg samtímaskrif geta greint frá tilfinningum höfundar. Þau lýsa ekki endilega öllum bekknum.
1|Hvaða gagn nýtist best til að telja skráðar fjarvistir í bekk árið 1918?|Skráning á mætingu veitir beinar upplýsingar um fjölda skráðra fjarvista.
2|Hvaða rit er líklegast til að vera síðari tíma samantekt á skólagöngu árið 1918?|Kennslubókin er samin löngu síðar og getur byggt á mörgum eldri heimildum.
3|Hvaða frumheimild sýnir best hvaða hegðunar skólinn krafðist formlega árið 1918?|Reglur skrá kröfurnar sem gerðar voru. Skoða þarf önnur gögn til að kanna hvort þeim var fylgt.`);

  const capitals=[
    ["austria","Austurríki","Vín",1995],["hungary","Ungverjaland","Búdapest",2004],["slovakia","Slóvakía","Bratislava",2004],["czechia","Tékkland","Prag",2004],
    ["estonia","Eistland","Tallinn",2004],["latvia","Lettland","Ríga",2004],["lithuania","Litháen","Vilníus",2004],["poland","Pólland","Varsjá",2004],
    ["croatia","Króatía","Zagreb",2013],["slovenia","Slóvenía","Ljubljana",2004],["bulgaria","Búlgaría","Sofía",2007],["romania","Rúmenía","Búkarest",2007],
    ["denmark","Danmörk","Kaupmannahöfn",1973],["finland","Finnland","Helsinki",1995],["sweden","Svíþjóð","Stokkhólmur",1995],["ireland","Írland","Dyflinni",1973],
    ["malta","Malta","Valletta",2004],["cyprus","Kýpur","Nikósía",2004],["greece","Grikkland","Aþena",1981],["italy","Ítalía","Róm",1958],
    ["portugal","Portúgal","Lissabon",1986],["spain","Spánn","Madríd",1986],["netherlands","Holland","Amsterdam",1958],["belgium","Belgía","Brussel",1958]
  ];
  capitals.forEach(([slug,land,city,year],i)=>{
    const r="eu"+slug;
    const choices=capitals.filter((_,j)=>Math.floor(j/4)===Math.floor(i/4)&&i!==j);
    const prompt=i%2?`Höfuðborgin heitir ${city}. Hvaða ríki er þetta?`:`Landið er ${land}. Hvað heitir höfuðborgin?`;
    const col=i%2?1:2;
    item("alm-borg-"+slug,1,r,prompt,[capitals[i][col],...choices.map(x=>x[col])],`${land} og ${city} eru rétt par. ${year===1958?"Landið var eitt stofnríkja Efnahagsbandalags Evrópu.":`Aðild að Evrópusamstarfinu er talin frá ${year}.`}`,"alm-"+slug);
  });
  [0,8,10,12,15,18,20,4].forEach(i=>{
    const [slug,land,city,year]=capitals[i];
    const dates=[1973,1981,1986,1995,2004,2007,2013];
    item("alm-esb-"+slug,2,"eu"+slug,`Landið er ${land}. Við hvaða ár miðar ESB upphaf aðildar landsins þegar aðild að forverum sambandsins er talin með?`,[year,...dates.filter(n=>n!==year).sort((a,b)=>Math.abs(year-a)-Math.abs(year-b)).slice(0,3)],`Í landayfirliti ESB er aðild miðuð við ${year}. Höfuðborgin er ${city}.`,"alm-"+slug);
  });
  const planets=[
    ["Merkúríus","mercury","Hver er minnsta reikistjarna sólkerfisins?","Minnsta reikistjarnan er jafnframt sú sem er næst sólu."],
    ["Venus","venus","Hvaða reikistjarna hefur heitasta yfirborðið?","Þykkur lofthjúpur Venusar veldur gríðarlegum gróðurhúsaáhrifum."],
    ["Jörðin","atmos","Á hvaða reikistjörnu er lofthjúpurinn við yfirborð um 78% nitur og 21% súrefni miðað við þurrt loft?","Þessi hlutföll eiga við jarðloftið. Aðrar lofttegundir eru um 1% þess."],
    ["Mars","mars","Um hvaða reikistjörnu ganga tunglin Fóbos og Deimos?","Mars hefur tvö lítil tungl og Fóbos er stærra þeirra."],
    ["Júpíter","jupiter","Um hvaða reikistjörnu ganga meðal annars tunglin Íó og Evrópa?","Þau eru tvö af fjórum stærstu tunglum Júpíters."],
    ["Satúrnus","saturn","Hvaða reikistjarna er næststærst í sólkerfinu og þekkt fyrir áberandi hringakerfi?","Júpíter er stærstur og þar á eftir kemur Satúrnus."],
    ["Úranus","uranus","Hvaða reikistjarna virðist velta á hliðinni vegna um 98 gráða möndulhalla?","Snúningsás Úranusar liggur nær samsíða brautarplaninu."],
    ["Neptúnus","neptune","Hvaða ísrisi er fjær sólu en Úranus?","Neptúnus er ystur reikistjarnanna átta. Þar blása afar hraðir vindar."]];
  planets.forEach(([name,ref,prompt,why],i)=>{
    const tag="alm-hnottur-"+i;
    const names=[name,...[1,2,3].map(j=>planets[(i+j)%8][0])];
    item(tag+"a",3,ref,prompt,names,why,tag);
    const order=["fyrsta","önnur","þriðja","fjórða","fimmta","sjötta","sjöunda","áttunda"];
    item(tag+"b",3,"course "+ref,`Hvaða reikistjarna er ${order[i]} í röðinni frá sólu?`,names,`Talið er út frá sólu. ${planets.map(p=>p[0]).join(" → ")}.`,tag);
  });
  const institutions=[
    ["UNICEF","Barnahjálp Sameinuðu þjóðanna","unicef","Hvaða stofnun SÞ hefur réttindi og velferð barna að meginverkefni?","Barnahjálpin vinnur meðal annars að menntun og vernd barna."],
    ["UNHCR","Flóttamannastofnun Sameinuðu þjóðanna","unhcr","Hvaða stofnun SÞ hefur sérstaklega það hlutverk að vernda flóttafólk?","Stofnunin vinnur í þágu fólks sem neyðist til að flýja heimili sín."],
    ["UNESCO","Menningarmálastofnun Sameinuðu þjóðanna","unesco unesco2","Hvaða stofnun heldur utan um heimsminjaskrána?","Samstarf um náttúru- og menningararf er hluti af starfi UNESCO."],
    ["ICRC","Alþjóðaráð Rauða krossins","redcross","Hvaða aðili Rauða krossins starfar sérstaklega að vernd fólks í vopnuðum átökum?","Alþjóðaráðið verndar og aðstoðar fólk sem verður fyrir áhrifum átaka."],
    ["IMF","Alþjóðagjaldeyrissjóðurinn","imf","Hvaða sjóður vinnur að stöðugleika í alþjóðlegum peningamálum og lánar aðildarríkjum fé?","Alþjóðagjaldeyrissjóðurinn veitir aðildarríkjum ráðgjöf og fjárhagsaðstoð."],
    ["WHO","Alþjóðaheilbrigðismálastofnunin","who2 who","Hvaða stofnun Sameinuðu þjóðanna fer með alþjóðlegt samstarf um heilbrigðismál?","WHO samhæfir alþjóðlegt heilbrigðisstarf og hefur höfuðstöðvar í Genf."]];
  institutions.forEach(([abbr,name,ref,question,reason],i)=>{
    const tag="alm-stofnun-"+i;
    const rows=[0,1,2,3].map(n=>institutions[(i+n)%institutions.length]);
    item(tag+"a",2,ref,`Hvaða heiti á við um skammstöfunina ${abbr}?`,rows.map(r=>r[1]),reason,tag);
    item(tag+"b",2,ref,question,rows.map(r=>r[0]),name+" ("+abbr+"). "+reason,tag);
  });
  [
    ["munch","Hver málaði Ópið sem er í norska þjóðlistasafninu?","Edvard Munch","Vincent van Gogh","Pablo Picasso","Leonardo da Vinci","Norska safnið skráir verkið Ópið eftir Munch frá 1893."],
    ["munch","Hvaða verk Edvards Munch á norska þjóðlistasafnið í málaðri útgáfu frá 1893?","Ópið","Stjörnunótt","Mona Lisa","Guernica","Norska safnið á málaða útgáfu Ópsins frá árinu 1893."],
    ["vangogh","Hver málaði The Starry Night í Saint-Rémy árið 1889?","Vincent van Gogh","Edvard Munch","Pablo Picasso","Claude Monet","Verkið Stjörnunótt eftir van Gogh er í safneign MoMA."],
    ["vangogh","Á hvaða öld málaði Vincent van Gogh Stjörnunótt?","19. öld","16. öld","18. öld","20. öld","MoMA tímasetur verkið í júní 1889 sem er á 19. öld."],
    ["mona","Hver er höfundur málverksins Monu Lisu?","Leonardo da Vinci","Michelangelo","Rafael","Edvard Munch","Leonardo málaði þessa frægu portrettmynd sem er í Louvre."],
    ["mona","Í hvaða safni er Mona Lisa til sýnis?","Louvre","MoMA","Prado","British Museum","Portrettmyndin er í Salle des États í Louvre."],
    ["picasso","Hvaða verk málaði Picasso í París árið 1937 og er nú í safni Reina Sofía?","Guernica","Ópið","Stjörnunótt","Mona Lisa","Safnið tímasetur vinnu Picassos við Guernicu í maí og júní 1937."],
    ["picasso","Í hvaða borg málaði Picasso Guernicu samkvæmt skráningu Reina Sofía?","París","Madríd","Barcelona","Róm","Safnið skráir París sem staðinn þar sem verkið varð til 1937."],
    ["lax","Hvað heitir skáldsagan um Bjart í Sumarhúsum?","Sjálfstætt fólk","Íslandsklukkan","Atómstöðin","Brekkukotsannáll","Bjartur er einyrkinn sem stendur í miðju sögunnar Sjálfstætt fólk."],
    ["lax","Á hvaða áratug kom Sjálfstætt fólk fyrst út?","1930–1939","1910–1919","1920–1929","1950–1959","Bindi skáldsögunnar komu út 1934 og 1935."],
    ["leif","Hvaða verk Jóns Leifs er ópus 52 og ber nafn eldfjalls?","Hekla","Geysir","Dettifoss","Hafís","Tónlistarmiðstöð Íslands skráir Heklu sem ópus 52."],
    ["leif","Hvaða ár samdi Jón Leifs verkið Heklu samkvæmt verkaskrá Tónlistarmiðstöðvar Íslands?","1961","1921","1931","1941","Verkaskráin tilgreinir 1961 sem samningarár Heklu, op. 52."]
  ].forEach(([ref,p,a,b,c,d,w],i)=>item("alm-list-"+i,2,ref,p,[a,b,c,d],w,"alm-"+ref));
  [
    ["geo","Hvaða heimsálfa er stærst að flatarmáli í sjö heimsálfa skiptingu?","Asía","Afríka","Norður-Ameríka","Suður-Ameríka","Asía er yfir 43 milljónir ferkílómetra og Afríka um 30 milljónir."],
    ["geo","Hvaða heimsálfa er næststærst að flatarmáli ef Ameríku er skipt í tvennt?","Afríka","Evrópa","Asía","Norður-Ameríka","Aðeins Asía er stærri en Afríka í þessari skiptingu."],
    ["geo","Hvaða heimsálfa er minnst að flatarmáli samkvæmt skiptingu í sjö heimsálfur?","Eyjaálfa","Evrópa","Suðurskautslandið","Suður-Ameríka","Eyjaálfa er um 9 milljónir ferkílómetra. Evrópa er næstminnst."],
    ["geo","Hvaða röð er rétt frá stærsta landsvæði til þess minnsta?","Norður-Ameríka, Suður-Ameríka, Evrópa","Evrópa, Suður-Ameríka, Norður-Ameríka","Suður-Ameríka, Evrópa, Norður-Ameríka","Suður-Ameríka, Norður-Ameríka, Evrópa","Flatarmálið í milljónum ferkílómetra er um 25, um 18 og rúmlega 10 í þessari röð."],
    ["nile","Í hvaða haf rennur Níl?","Miðjarðarhaf","Rauðahaf","Svartahaf","Arabíuhaf","Níl rennur norður um Egyptaland til Miðjarðarhafs."],
    ["nile","Hvaða fljót tengir Aswan og Kaíró?","Níl","Dóná","Níger","Kongófljót","Borgirnar liggja báðar við Níl í Egyptalandi."],
    ["pana","Hvaða skurður tengir Atlantshaf og Kyrrahaf í Mið-Ameríku?","Panamaskurður","Súesskurður","Kílarskurður","Korintuskurður","Panamaskurður liggur þvert yfir eiðið sem skilur höfin að."],
    ["pana","Hvernig breytist hæð skipa yfir sjávarmáli þegar þau fara um Panamaskurðinn?","Skipum er lyft og þau lækkuð í skipastigum","Þau eru alltaf við sjávarmál","Þau fara um neðansjávargöng","Þau fylgja sjávarföllum eingöngu","Vatnsborð í lokuðum hólfum er hækkað og lækkað og skipin fylgja því."],
    ["sea","Hvaða úthaf er stærst að flatarmáli?","Kyrrahaf","Atlantshaf","Indlandshaf","Norður-Íshaf","Kyrrahafið er víðáttumest heimshafanna."],
    ["sea","Hvaða tvö úthöf mætast sunnan Afríku við lengdarbauginn um Agulhashöfða?","Atlantshaf og Indlandshaf","Kyrrahaf og Indlandshaf","Atlantshaf og Kyrrahaf","Kyrrahaf og Norður-Íshaf","Hefðbundin mörk Atlantshafs og Indlandshafs liggja þar um 20° austlægrar lengdar."],
    ["thj","Hversu löng er Þjórsá í grófum dráttum?","230 km","80 km","460 km","700 km","Frá upptökum til ósa rennur áin um 230 km."],
    ["hvan","Hvaða eldstöð tilheyrir hæsti tindur Íslands?","Öræfajökli","Eyjafjallajökli","Snæfellsjökli","Kötlu","Hvannadalshnúkur er hæsti tindur Öræfajökuls."]
  ].forEach(([ref,p,a,b,c,d,w],i)=>item("alm-kort-"+i,1,ref,p,[a,b,c,d],w,"alm-"+ref));

  cases("rok-alyktun",1,"course word",["Fullyrðingin hlýtur að vera sönn","Fullyrðingin hlýtur að vera ósönn","Hvort tveggja kemur til greina","Forsendurnar stangast á"],`
0|Allir skráðir gestir hafa miða. Lóa er skráður gestur. Metið fullyrðinguna „Lóa hefur miða“.|Reglan nær til allra skráðra gesta og Lóa tilheyrir hópnum.
1|Allir í kórnum sungu á tónleikunum. Aron söng ekki þar. Metið „Aron er í kórnum“.|Ef Aron væri í kórnum hefði hann sungið samkvæmt forsendunni.
2|Allar umsóknir sem berast á réttum tíma eru lesnar. Umsókn Erlu var lesin. Metið „Hún barst á réttum tíma“.|Ekkert útilokar að síðbúin umsókn sé líka lesin.
3|Öll sýni í kassa eru merkt. Eitt sýni í kassanum er ómerkt. Metið „Kassinn inniheldur þrjú sýni“.|Forsendurnar tvær geta ekki báðar verið sannar, óháð fjöldanum.
0|Enginn í hópi A er í B. Sumir í C eru í A. Metið „Einhver í C er utan B“.|Sá sem er bæði í C og A getur ekki verið í B.
1|Aðeins félagsmenn mega kjósa. Elías er ekki félagsmaður. Metið „Elías má kjósa“.|Félagsaðild er nauðsynlegt skilyrði fyrir kosningarétti samkvæmt reglunni.
2|Sumar bækur eru bundnar í leður. Allar bækur á hillunni eru bláar. Metið „Einhver bók á hillunni er leðurbundin“.|Engin tenging er gefin milli leðurbands og hillunnar.
0|Ef lestin tefst seinkar fundinum. Ef fundinum seinkar fær Eva skilaboð. Lestin tefst. Metið „Eva fær skilaboð“.|Tengja má skilyrðin í keðju frá töf lestar til skilaboða.
1|Við upphaf dráttar var engin rauð kúla í pokanum. Dregin var ein kúla úr pokanum. Metið „Kúlan var rauð við upphaf dráttar“.|Liturinn er útilokaður fyrir allar kúlur í pokanum á þeim tíma.
2|Allir sem gista fá morgunmat. Jón gistir ekki. Metið „Jón fær morgunmat“.|Gisting tryggir morgunmat en aðrir gætu líka fengið hann.
3|Enginn á listanum er yngri en 20 ára. Ein manneskja á sama lista er 19 ára. Metið „Listinn hefur tíu nöfn“.|Aldursforsendurnar eru ósamrýmanlegar.
0|Nákvæmlega einn af þremur hnöppum er virkur. Hvorki sá fyrsti né sá síðasti er virkur. Metið „Miðhnappurinn er virkur“.|Aðeins miðhnappurinn kemur til greina og einn verður að vera virkur.`);
  cases("rok-mat",3,"course research study",["Sjálfval í úrtak","Hugsanleg þriðja breyta","Sama heimild talin oftar en einu sinni","Mæling svarar annarri spurningu"],`
0|Aðeins þeir sem rekast á opna könnun á netinu og vilja svara taka þátt. Hvað ógnar helst alhæfingu um alla bæjarbúa?|Áhugi og aðgangur að könnuninni geta ráðið því hverjir svara.|course pop method
1|Í hverfum með fleiri leikvöllum eru fleiri leikskólabörn. Stærri hverfi hafa hvort tveggja. Hvað veikir einfalda orsakatúlkun?|Fjöldi íbúa getur haft áhrif á báðar talningarnar.|spurious study
2|Fjögur rit birta hver sína frétt um eina könnun. Sá sem tekur fréttirnar saman segist hafa fjórar óháðar kannanir. Hvar liggur vandinn?|Allar tölurnar eru úr sömu gagnasöfnuninni.|course logic
3|Fullyrt er að kennsluaðferð auki skilning. Rannsóknin mældi eingöngu hvort nemendum líkaði kennslan. Hvað er að?|Ánægja og skilningur eru ólíkar breytur.
1|Meiri sala á regnhlífum fylgir meiri notkun strætó. Rigning kann að auka hvort tveggja. Hvers þarf að gæta?|Veður getur skýrt breytingar á bæði sölu og ferðavenjum.|spurious study
0|Gestir eru beðnir að leggja sjálfir umsögn í kassa ef þeir vilja. Niðurstaðan er heimfærð upp á alla gesti. Hvað getur valdið skekkju?|Þeir sem hafa sterkar skoðanir kunna að svara frekar en aðrir.|course pop method
3|Til að meta hvort fólk skilji vef er aðeins talið hve oft það opnar hann. Hver er helsti veikleikinn?|Fjöldi heimsókna er ekki bein mæling á skilningi.
2|Tvær greinargerðir endurbirta sömu töflu úr einni frumskýrslu. Þær eru lagðar saman sem tvær óháðar mælingar. Hvaða villa er gerð?|Mælingin varð ekki sjálfstæð önnur mæling við endurbirtingu.|course logic`);
  series("rok-breyting",2,"course percent",[[8,10],[12,18],[20,23],[40,44]],(a,b)=>[
    `Hlutfall hækkar úr ${a}% í ${b}%. Hve mikil er hlutfallsleg hækkun miðað við upphafið?`,100*(b-a)/a,"%",`Deilt er með upphafsgildinu. (${b} − ${a})/${a} · 100%`,[b-a,b,a],[0,100]]);
  series("rok-stig",2,"course percent",[[15,21],[20,30],[52,65],[40,56]],(a,b)=>[
    `Hve mörgum prósentustigum munar á ${a}% og ${b}% þátttöku?`,b-a,"",`Mismunur í prósentustigum er ${b} − ${a}`,[100*(b-a)/a,a,b]]);
  series("rok-vegid",2,"course ratio",[[12,20,40,80],[18,30,56,70],[8,10,54,90],[15,25,30,75]],(a,n,b,m)=>[
    `Í hópi A ljúka ${a} af ${n} verkefni. Í hópi B ljúka ${b} af ${m} því. Hve hátt hlutfall lýkur verkefninu í hópunum saman?`,100*(a+b)/(n+m),"%",`Leggjum saman bæði fjölda og heildir. (${a} + ${b})/(${n} + ${m}) · 100%`,[50*(a/n+b/m),100*a/n,100*b/m],[0,100]]);
  series("rok-hvorugt",2,"course union",[[80,46,35,19],[100,46,40,11],[140,85,40,23],[60,45,30,20]],(n,a,b,k)=>[
    `Af ${n} nemendum æfa ${a} sund, ${b} hlaup og ${k} hvort tveggja. Hve margir æfa hvorugt?`,n-a-b+k,"",`Tvítekning er dregin frá í sammenginu. ${n} − (${a} + ${b} − ${k})`,[a+b-k,n-a,n-b],[0,n]]);
  series("rok-hver",2,"ratio",[[450,9],[1500,24],[2500,45],[3200,16]],(n,k)=>[
    `Í ${n} ferðum urðu ${k} tafir. Hve margar tafir jafngildir það á hverjar 1.000 ferðir?`,1000*k/n,"",`Fjöldi á hverjar þúsund ferðir er ${k}/${n} · 1.000`,[100*k/n,k,10000*k/n]]);
  series("rok-svor",2,"percent ratio",[[200,60,75],[500,80,30],[250,40,25],[800,25,55]],(n,r,v)=>[
    `Af ${n} boðsgestum svöruðu ${r}% könnun og ${v}% svarenda völdu A. Hve margir völdu A?`,n*r*v/10000,"",`Fyrst finnum við svarendur og síðan hlut A. ${n} · ${fmt(r/100)} · ${fmt(v/100)}`,[n*v/100,n*r/100,n*(100-r)/100]]);
  series("rok-upphaf",2,"percent",[[150,25],[260,35],[180,40],[400,20]],(n,r)=>[
    `Eftir að ${r}% þátttakenda hættu voru ${n} eftir. Hve margir byrjuðu ef enginn bættist við?`,n/(1-r/100),"",`Eftir voru ${100-r}% af hópnum. ${n}/${fmt(1-r/100)}`,[n*(1+r/100),n/(r/100),n+r],[n,Infinity]]);
  series("rok-nytt",2,"course percent",[[120,15,8],[200,18,25],[300,20,30],[400,10,50]],(n,p,k)=>[
    `Af ${n} bókum eru ${p}% á ensku. Ef ${k} enskar bækur bætast við, hve margar bækur eru þá á öðrum tungumálum?`,n*(1-p/100),"",`Viðbótin breytir aðeins fjölda enskra bóka. ${n} · ${fmt(1-p/100)}`,[n+k-n*p/100,(n+k)*(1-p/100),n*p/100+k].filter(Number.isInteger)]);
  series("rok-vantar",2,"course ratio",[[100,65,75],[200,120,140],[500,320,375],[150,88,105]],(n,a,b)=>[
    `Til að tillaga nái fram að ganga þurfa ${b} af ${n} að samþykkja hana. Þegar hafa ${a} samþykkt. Hve mörg samþykki vantar að lágmarki?`,b-a,"",`Frá lágmarksfjöldanum drögum við samþykkin sem komin eru. ${b} − ${a}`,[n-a,n-b,b-a+1]]);
  series("rok-mork",2,"course union",[[90,71,56],[80,62,32],[130,85,75],[120,79,86]],(n,a,b)=>[
    `Í hópi ${n} manna kunna ${a} ensku og ${b} dönsku. Hve margir hljóta að lágmarki að kunna bæði málin?`,a+b-n,"",`Mest geta ${n} verið í sammenginu. Minnsta skörun er ${a} + ${b} − ${n}`,[Math.min(a,b),Math.abs(a-b),0],[0,Math.min(a,b)]]);

  essay("sid-05","Einstaklingur sem getur tekið sjálfstæðar ákvarðanir vill bíða til morguns með að ræða niðurstöðu rannsóknar svo vinur geti verið viðstaddur. Samstarfsfólk vill ljúka samtalinu strax. Hvað þarftu að kanna og hvernig bregstu við?",
    ["Þú greinir ósk einstaklingsins og ástæðu hennar.","Þú kannar hvort frestun hafi afleiðingar fyrir öryggi.","Þú berð saman ósk um að fresta samtalinu og þörf fyrir tímanlegar upplýsingar.","Þú spyrð hvaða upplýsingum megi deila með vininum.","Þú leggur til skýrt framhald eftir því hversu brýnt málið er."],
    "Ég myndi fyrst kanna með ábyrgum lækni hvort einhver ákvörðun þoli ekki bið. Ég myndi útskýra það sem krefst tafarlausrar athygli og hlusta á óskir viðkomandi. Ef óhætt er að bíða myndi ég finna tíma næsta dag og fá staðfest hvað megi ræða í viðurvist vinarins. Hagræði starfsfólks eitt og sér vegur létt á móti ósk um stuðning.");
  essay("sid-06","Þér berast einkaskilaboð á samfélagsmiðli frá gömlum skólafélaga. Hann segir föður sinn hafa komið á deildina og biður um staðfestingu á að allt sé í lagi. Þú þekkir til málsins en veist ekkert um óskir föðurins. Hvernig svararðu?",
    ["Þú sýnir áhyggjum sendandans skilning.","Þú verndar einnig upplýsingar um hvort faðirinn hafi komið á deildina.","Þú greinir vanda við að nota einkareikning í starfi.","Þú bendir á viðeigandi samskiptaleið.","Þú lýsir hvernig kanna megi vilja föðurins án þrýstings."],
    "Ég myndi viðurkenna að óvissa geti verið erfið en útskýra að ég ræði engin einstök mál á einkareikningi. Ég myndi ekki staðfesta komu eða líðan föðurins. Ég gæti vísað á almennt símanúmer þjónustunnar. Ef það á við í starfi mínu myndi ég spyrja föðurinn í einrúmi hver mætti fá upplýsingar og hvaða leið hann kýs.");
  essay("sid-07","Vinur biður þig sem lækni að staðfesta í vottorði að hann hafi verið óvinnufær fyrir mánuði. Þú hittir hann ekki þá og hefur engin gögn frá þeim tíma. Hann óttast að missa tekjur. Hverju svararðu?",
    ["Þú viðurkennir fjárhagslega hagsmuni vinarins.","Þú nefnir hættu á hlutdrægni vegna tengsla ykkar.","Þú greinir frásögn frá staðfestum upplýsingum.","Þú útskýrir hvers vegna þú getur ekki vottað hið umbeðna á þessum grunni.","Þú leggur til sanngjarna leið til að fá málið metið."],
    "Ég skil að tekjumissir skipti hann miklu. Vinátta okkar getur líka haft áhrif á mat mitt. Ég myndi skýra að ég geti ekki staðfest fyrri óvinnufærni út frá því sem ég veit nú. Ég gæti hjálpað honum að kanna hvort samtímagögn séu til og hvernig óháður læknir geti metið hvaða atriði sé hægt að staðfesta.");
  essay("sid-08","Læknanemi óskar eftir að fylgjast með viðtali. Sá sem kemur í viðtalið spyr lágt hvort það hafi áhrif á þjónustuna ef hann segi nei. Hvernig samræmirðu kennslu og sjálfræði?",
    ["Þú útskýrir gildi kennslu og hlutverk nemans.","Þú býður samtal án nemans.","Þú tekur af tvímæli um að synjun eigi ekki að skerða þjónustu.","Þú leitar að skýru og frjálsu samþykki.","Þú lýsir hvernig bregðast skuli við synjun eða breyttum vilja."],
    "Ég myndi biðja nemann að bíða frammi og útskýra tilgang viðverunnar. Þótt kennsla skipti máli á viðkomandi að geta valið í næði og fengið sömu þjónustu hvort sem hann samþykkir eða hafnar. Ég myndi aðeins bjóða nemanum inn með skýru samþykki og minna á að hægt sé að óska eftir að hann fari hvenær sem er.");
  essay("sid-09","Þú kynnir rannsókn fyrir einstaklingi sem fær þjónustu hjá þér. Hann segir að hann vilji helst sleppa þátttöku en skuldi þér greiða. Teymið vantar einn þátttakanda til að ljúka skráningu. Hvernig bregstu við?",
    ["Þú greinir valdamun og mögulega skuldbindingartilfinningu.","Þú greinir ávinning rannsóknarinnar frá hagsmunum einstaklingsins.","Þú tekur fram að þátttaka sé frjáls.","Þú útskýrir að höfnun eigi ekki að breyta þjónustunni.","Þú virðir ósk um að hafna og forðast frekari þrýsting."],
    "Ég myndi þakka fyrir hreinskilnina og segja að hann skuldi mér engan greiða. Góð tengsl við teymið geta gert synjun erfiða. Ég myndi skýra að þjónustan haldist óbreytt ef hann hafnar og virða það sem hann hefur sagt um eigin óskir. Þörf teymisins fyrir fleiri þátttakendur réttlætir ekki að þrýsta á hann.");
  essay("sid-10","Þú ert nýbyrjuð eða nýbyrjaður á deild og ert beðin eða beðinn að útskýra flókna niðurstöðu sem þú kannast lítið við. Sá sem bíður eftir svarinu er áhyggjufullur. Hvað segirðu og hvað gerirðu næst?",
    ["Þú viðurkennir áhyggjur og óvissu.","Þú greinir hvað þú getur útskýrt af öryggi.","Þú forðast að geta þér til um niðurstöðuna.","Þú leitar aðstoðar hjá hæfum samstarfsaðila.","Þú skipuleggur eftirfylgd og tryggir að spurningar komist til skila."],
    "Ég myndi spyrja hvað valdi mestum áhyggjum og segja heiðarlega hvað ég veit og hvað ég þarf að fá skýrt. Órökstudd fullvissa getur valdið skaða. Ég myndi fá ábyrgðaraðila til að fara yfir niðurstöðuna, semja um hvernig og hvenær svar berst og fylgja því eftir að samtalið fari fram.");
  for(let n=5;n<=10;n++){
    const id="sid-"+String(n).padStart(2,"0");
    questions[id].part=2;
    cite(id,n===8?"rights ethics":n===9?"helsinki ethics":"ethics course");
  }

  // Upprunalegu verkefnin halda auðkennum og röð svarmöguleika.
  const earlier={
    nat:["trans","frumIs org2","oxy","trans","photo","dna","directionIs nuc gene","mei","mei","trait","trait","rna mut","blod2Is heart","blod2Is heart","breath","hormone end","adh","vistIs eco","calvin","natural","island","tect2","seasons2","cycle eco"],
    efn:["efn2 elect","efn5 ions","polar","inter","carbox","efn2 mass","efn2 mol","efn2 mol","efn3 stoich","efn2 mass","efn10 acid","efn10 acid","efn10 conj","efn3 redox","efn3 redox","efn9 lechat","catalyst","efn9 lechat"],
    sta:["percent","stae2","stae2","stae9","stae9","stae104g3","stae104g5","integral","stae3 stae7","stae3","likindi prob","likindi prob","grunni4","grunni5"],
    edl:["edl3","edl3","edl5","edl6","edl6 work","press","elec ohm","elec ohm","waves","course waves refract"],
    isl:["langa","fallord","vid","auka","hug2","course","hug","islsaga","rom"],
    ens:["course connect","course","course","course address","engverb","cond","few2","course","course percent"],
    fel:["soc","social roles","sanction","moving","pop method"],
    sal:["learn conditioning","oper conditioning","memory mem","bias"],
    sag:["sag","sag","france2 wwi depress un","industry","course primary"],
    alm:["dan","suez","thj","hvan","unesco","who","lax","picasso","leif","course jupiter","light","atmos"],
    rok:["course word","course word","course word","course percent","course ratio","spurious","course ratio","course logic","course study","course union"],
    sid:["course ethics","course ethics","course ethics","course ethics"]
  };
  for(const [t,entries] of Object.entries(earlier))entries.forEach((key,i)=>cite(t+"-"+String(i+1).padStart(2,"0"),key));
  cite("isl-fall-5","fallord vanta",questions["isl-fall-5"].family);
  cite("isl-tengsl-13","auka nema",questions["isl-tengsl-13"].family);

  // Tengjum eldri dæmi við skyldar spurningar í stuttum lotum.
  const related={
    "alm-03":"alm-thj","alm-04":"alm-hvan","alm-05":"alm-stofnun-2","alm-06":"alm-stofnun-5",
    "alm-07":"alm-lax","alm-08":"alm-picasso","alm-09":"alm-leif","alm-10":"alm-hnottur-4","alm-12":"alm-hnottur-2",
    "nat-07":"nat-umritun","nat-18":"nat-orka","sta-04":"sta-log","sta-08":"sta-heildi","sta-10":"sta-skurdur",
    "efn-06":"efn-mol","efn-08":"efn-thynna","edl-06":"edl-thryst","edl-07":"edl-hlid","edl-08":"edl-rad",
    "rok-04":"rok-breyting","rok-05":"rok-vegid","sal-02":"sal-afleiding-1","sal-04":"sal-tilraun-4"
  };
  for(const [id,group] of Object.entries(related))questions[id].family=group;
}
