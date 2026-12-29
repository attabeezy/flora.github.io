// Flora plant list. To add a plant, copy a block, change the details, and put its
// pictures in images/<id>/ as cover.webp, 01.webp, 01-thumb.webp, 02.webp, 02-thumb.webp ...
// One line per picture, in order. "id" is the iNaturalist photo number used for the credit link.
const PLANTS = [
  {
    id: "cocoa", name: "Cocoa", latin: "Theobroma cacao", type: "Trees & palms", local: "Kookoo (Twi)",
    about: "Ghana is one of the world’s largest cocoa producers. The pods grow straight from the trunk and branches, ripening from green or red to yellow and orange before harvest.",
    photos: [
      { w: 1125, h: 1500, by: "Catalina Tong", licence: "CC-BY-NC", id: 509050871, place: "Near Akim Oda", year: "2025" },
      { w: 1125, h: 1500, by: "Franz Pühringer", licence: "CC-BY-NC", id: 254550583, place: "Near Ho", year: "2011" },
      { w: 1500, h: 1495, by: "Cyndi", licence: "CC-BY-NC", id: 70192867, place: "Near Elmina", year: "2019" },
      { w: 1126, h: 1500, by: "Paul Gulezian", licence: "CC-BY-NC", id: 212927114, place: "Near Nsawam", year: "2022" },
      { w: 1291, h: 1500, by: "Ben Keen", licence: "CC0", id: 353540402, place: "Near Obuasi", year: "2024" },
      { w: 1500, h: 1125, by: "mwintirew", licence: "CC-BY-NC", id: 256505682, place: "Near Elmina", year: "2021" },
      { w: 1500, h: 1125, by: "Carlo", licence: "CC-BY-NC", id: 181788200, place: "Near Elmina", year: "2022" },
      { w: 1500, h: 1000, by: "Jay Pruett", licence: "CC-BY", id: 180610786, place: "Near Elmina", year: "2019" },
      { w: 1125, h: 1500, by: "Catalina Tong", licence: "CC-BY-NC", id: 509079134, place: "Near Elmina", year: "2025" },
      { w: 1034, h: 1500, by: "Ben Keen", licence: "CC0", id: 353540363, place: "Near Obuasi", year: "2024" },
    ]
  },
  {
    id: "baobab", name: "Baobab", latin: "Adansonia digitata", type: "Trees & palms", local: "Odadeɛ (Twi)",
    about: "A giant of the northern savanna and the coastal plains, bare for much of the dry season. The leaves are cooked in soups and the tart fruit pulp is eaten or made into drinks.",
    photos: [
      { w: 1500, h: 1000, by: "Jay Pruett", licence: "CC-BY", id: 181145594, place: "Near Tamale", year: "2020" },
      { w: 1500, h: 1000, by: "Paul Gulezian", licence: "CC-BY-NC", id: 213261206, place: "Near Akosombo", year: "2022" },
      { w: 1500, h: 1000, by: "Paul Gulezian", licence: "CC-BY-NC", id: 213261335, place: "Near Akosombo", year: "2022" },
      { w: 1500, h: 1125, by: "sverre90", licence: "CC-BY-NC", id: 59198023, place: "Near Bolgatanga", year: "2019" },
      { w: 1200, h: 900, by: "Attila Steiner", licence: "CC-BY-NC", id: 169878340, place: "Near Walewale", year: "2012" },
      { w: 1125, h: 1500, by: "Jean-Paul Boerekamps", licence: "CC0", id: 173485973, place: "Near Ho", year: "2021" },
      { w: 1500, h: 1004, by: "Andreas Schneider", licence: "CC-BY", id: 171758618, place: "Near Ho", year: "2011" },
      { w: 1000, h: 1500, by: "Guenther Eichhorn", licence: "CC-BY-NC", id: 94211138, place: "Near Wa", year: "2012" },
      { w: 1500, h: 1463, by: "Hamidu Rukaya", licence: "CC-BY-NC", id: 232880129, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "shea", name: "Shea", latin: "Vitellaria paradoxa", type: "Trees & palms", local: "Nkuto (Twi)",
    about: "A slow-growing savanna tree left standing on farms across northern Ghana. Its nuts are processed, mostly by women, into shea butter for cooking and skin care.",
    photos: [
      { w: 1500, h: 1125, by: "Sarah Venter", licence: "CC-BY-NC", id: 145402110, place: "Near Navrongo", year: "2021" },
      { w: 1125, h: 1500, by: "Sarah Venter", licence: "CC-BY-NC", id: 145402167, place: "Near Navrongo", year: "2021" },
      { w: 1125, h: 1500, by: "chrysoscelis", licence: "CC-BY-NC", id: 40299035, place: "Near Bolgatanga", year: "2018" },
      { w: 1125, h: 1500, by: "Samuel Büttler", licence: "CC-BY-NC", id: 618800102, place: "Near Larabanga", year: "2026" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360151766, place: "Near Larabanga", year: "2024" },
      { w: 1125, h: 1500, by: "brettaugust", licence: "CC-BY", id: 481844159, place: "Near Wa", year: "2025" },
      { w: 1125, h: 1500, by: "brettaugust", licence: "CC-BY", id: 481843981, place: "Near Wa", year: "2025" },
      { w: 1125, h: 1500, by: "Fuseini Mugisu Suhuyini", licence: "CC-BY-SA", id: 218753720, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "silk-cotton", name: "Silk cotton tree", latin: "Ceiba pentandra", type: "Trees & palms", local: "Onyina (Twi)",
    about: "Among the tallest trees in Ghana’s forests, with broad buttress roots and thorny young trunks. Its pods burst open to release the soft white fibre known as kapok.",
    photos: [
      { w: 1125, h: 1500, by: "nwolfenzon", licence: "CC-BY-NC", id: 406502631, place: "Near Akosombo", year: "2024" },
      { w: 1125, h: 1500, by: "pfaucher", licence: "CC-BY-NC", id: 258992652, place: "Near Elmina", year: "2023" },
      { w: 1500, h: 1000, by: "gjpinat", licence: "CC-BY-NC", id: 544112384, place: "Near Konongo", year: "2025" },
      { w: 810, h: 1440, by: "Michael Oakley", licence: "CC-BY-NC", id: 345895539, place: "Near Aburi", year: "2024" },
      { w: 1125, h: 1500, by: "aniday", licence: "CC-BY-NC", id: 213298067, place: "Near Accra", year: "2022" },
      { w: 1125, h: 1500, by: "Andy Frank", licence: "CC-BY-NC", id: 465519022, place: "Ghana", year: "2025" },
      { w: 1500, h: 952, by: "Philippe Hornus", licence: "CC-BY", id: 666765735, place: "Near Kade", year: "2017" },
      { w: 1500, h: 1125, by: "bhrbabydoc", licence: "CC-BY-NC", id: 464579390, place: "Near Aburi", year: "2025" },
    ]
  },
  {
    id: "neem", name: "Neem", latin: "Azadirachta indica", type: "Trees & palms", local: "",
    about: "Introduced from South Asia and now a familiar shade tree in towns, schools and compounds, especially in the drier north and on the Accra plains.",
    photos: [
      { w: 1125, h: 1500, by: "brown2cu", licence: "CC-BY-NC", id: 475742837, place: "Near Tema", year: "2025" },
      { w: 1129, h: 1500, by: "Zac Peterson", licence: "CC-BY", id: 552044916, place: "Near Aburi", year: "2025" },
      { w: 1125, h: 1500, by: "John P", licence: "CC-BY-NC", id: 256811835, place: "Near Aburi", year: "2023" },
      { w: 1125, h: 1500, by: "Peter Zika", licence: "CC-BY-NC", id: 359487366, place: "Near Aburi", year: "2024" },
      { w: 1125, h: 1500, by: "Nick Moore", licence: "CC-BY-NC", id: 357959402, place: "Near Aburi", year: "2024" },
      { w: 1125, h: 1500, by: "shaniaanelson", licence: "CC-BY-NC", id: 605684464, place: "Near Accra", year: "2026" },
      { w: 844, h: 1500, by: "Benjamin Afful", licence: "CC-BY-NC", id: 509136025, place: "Near Konongo", year: "2025" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 218752807, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "dawadawa", name: "Dawadawa", latin: "Parkia biglobosa", type: "Trees & palms", local: "",
    about: "The African locust bean. Red, ball-shaped flowers hang from the branches and give way to long pods, whose seeds are fermented into the seasoning called dawadawa.",
    photos: [
      { w: 1500, h: 1482, by: "martin ingemansson", licence: "CC-BY", id: 469092466, place: "Near Tamale", year: "2009" },
      { w: 1125, h: 1500, by: "hannahrig", licence: "CC-BY-NC", id: 534839242, place: "Near Larabanga", year: "2025" },
      { w: 844, h: 1500, by: "emskakoon", licence: "CC-BY-NC", id: 351909079, place: "Near Mampong", year: "2024" },
      { w: 1500, h: 1000, by: "Jaro Schacht", licence: "CC-BY-NC", id: 771979975, place: "Near Larabanga", year: "2026" },
      { w: 1085, h: 1500, by: "Zac Peterson", licence: "CC-BY", id: 608080653, place: "Near Larabanga", year: "2025" },
      { w: 1500, h: 1001, by: "Nick Moore", licence: "CC-BY-NC", id: 360121394, place: "Near Larabanga", year: "2024" },
      { w: 1500, h: 1000, by: "Nick Moore", licence: "CC-BY-NC", id: 360121416, place: "Near Larabanga", year: "2024" },
      { w: 1500, h: 1000, by: "Zac Peterson", licence: "CC-BY", id: 608080669, place: "Near Larabanga", year: "2025" },
    ]
  },
  {
    id: "borassus", name: "Fan palm", latin: "Borassus aethiopum", type: "Trees & palms", local: "Maakube (Twi)",
    about: "A tall savanna palm with wide, fan-shaped leaves and large orange fruit. The timber resists termites and the leaves are woven into baskets, mats and fans.",
    photos: [
      { w: 1500, h: 1166, by: "Rosario Douglas", licence: "CC-BY", id: 539811345, place: "Near Half Assini", year: "2008" },
      { w: 1500, h: 1299, by: "Annette", licence: "CC-BY-NC", id: 354974653, place: "Near Bawku", year: "2024" },
      { w: 1500, h: 1125, by: "Katie 巧", licence: "CC-BY-NC", id: 777988798, place: "Ghana", year: "2026" },
      { w: 1500, h: 1000, by: "pygmaeus", licence: "CC-BY-NC", id: 477331709, place: "Near Elmina", year: "2025" },
      { w: 1125, h: 1500, by: "Berno Hellauer", licence: "CC-BY-NC", id: 170547862, place: "Near Ho", year: "2021" },
      { w: 1125, h: 1500, by: "Jean-Paul Boerekamps", licence: "CC0", id: 174382744, place: "Near Akosombo", year: "2021" },
      { w: 1500, h: 1125, by: "Jean-Paul Boerekamps", licence: "CC0", id: 174381992, place: "Near Akosombo", year: "2021" },
      { w: 1129, h: 1500, by: "Zac Peterson", licence: "CC-BY", id: 564847367, place: "Near Kintampo", year: "2025" },
    ]
  },
  {
    id: "oil-palm", name: "Oil palm", latin: "Elaeis guineensis", type: "Trees & palms", local: "Abɛ (Twi)",
    about: "Native to West Africa and central to Ghanaian cooking. The red fruit gives palm oil and the base for palm nut soup, and the sap is tapped for palm wine.",
    photos: [
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360158314, place: "Near Kintampo", year: "2024" },
      { w: 1375, h: 1500, by: "Amaël Borzée", licence: "CC-BY-NC", id: 345865781, place: "Near Akosombo", year: "2024" },
      { w: 1125, h: 1500, by: "Peter Zika", licence: "CC-BY-NC", id: 359952680, place: "Near Kintampo", year: "2024" },
      { w: 1125, h: 1500, by: "Peter Zika", licence: "CC-BY-NC", id: 359952697, place: "Near Kintampo", year: "2024" },
      { w: 1125, h: 1500, by: "Philippe Hornus", licence: "CC-BY", id: 634186525, place: "Near Kade", year: "2010" },
      { w: 1125, h: 1500, by: "B. Phalan", licence: "CC-BY", id: 32063536, place: "Near Cape Coast", year: "2006" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 359952685, place: "Near Kintampo", year: "2024" },
    ]
  },
  {
    id: "coconut", name: "Coconut", latin: "Cocos nucifera", type: "Trees & palms", local: "Kube (Twi)",
    about: "The signature tree of Ghana’s coastline, from Keta to Axim. Fresh coconuts are sold on roadsides across the country.",
    photos: [
      { w: 1125, h: 1500, by: "venomag", licence: "CC-BY-NC", id: 615050686, place: "Near Konongo", year: "2026" },
      { w: 1125, h: 1500, by: "kaylagw", licence: "CC-BY-NC", id: 507846633, place: "Near Sogakope", year: "2025" },
      { w: 904, h: 1500, by: "Jean-Paul Boerekamps", licence: "CC0", id: 110275288, place: "Near Axim", year: "2006" },
      { w: 1125, h: 1500, by: "Berno Hellauer", licence: "CC-BY-NC", id: 326059329, place: "Near Sogakope", year: "2021" },
      { w: 1500, h: 1129, by: "Zac Peterson", licence: "CC-BY", id: 552077166, place: "Near Winneba", year: "2025" },
      { w: 1500, h: 1125, by: "Jean-Paul Boerekamps", licence: "CC0", id: 110275294, place: "Near Axim", year: "2006" },
      { w: 1500, h: 1125, by: "Javier Barón", licence: "CC-BY-NC", id: 696752464, place: "Near Nkawkaw", year: "2024" },
      { w: 1125, h: 1500, by: "yvonne2021", licence: "CC-BY-NC", id: 122149949, place: "Near Nsawam", year: "2021" },
    ]
  },
  {
    id: "flamboyant", name: "Flamboyant", latin: "Delonix regia", type: "Trees & palms", local: "",
    about: "A spreading avenue tree, originally from Madagascar, that turns brilliant red when it flowers. Long, flat, woody pods follow the blooms.",
    photos: [
      { w: 1125, h: 1500, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 76312630, place: "Near Accra", year: "2019" },
      { w: 1125, h: 1500, by: "seasea24", licence: "CC-BY-NC", id: 679508664, place: "Ghana", year: "2026" },
      { w: 1500, h: 1125, by: "Rob C. H. M. Oudejans", licence: "CC-BY-NC", id: 58573997, place: "Near Cape Coast", year: "2017" },
      { w: 1500, h: 1125, by: "Jose Estrada", licence: "CC-BY-NC", id: 581214105, place: "Near Kade", year: "2018" },
      { w: 844, h: 1500, by: "jware42", licence: "CC-BY-NC", id: 542058643, place: "Near Cape Coast", year: "2025" },
      { w: 1500, h: 1125, by: "Joy Crane", licence: "CC-BY-NC", id: 501437014, place: "Near Berekum", year: "2025" },
      { w: 1126, h: 1500, by: "Paul Gulezian", licence: "CC-BY-NC", id: 207487750, place: "Near Accra", year: "2022" },
      { w: 1500, h: 771, by: "Peter Zika", licence: "CC-BY-NC", id: 360172795, place: "Near Techiman", year: "2024" },
    ]
  },
  {
    id: "african-tulip", name: "African tulip tree", latin: "Spathodea campanulata", type: "Trees & palms", local: "",
    about: "A native forest tree now planted around the tropics. Its large, orange-red, cup-shaped flowers stand out above the canopy.",
    photos: [
      { w: 1480, h: 1176, by: "Jean-Paul Boerekamps", licence: "CC0", id: 173376520, place: "Near Ho", year: "2021" },
      { w: 1500, h: 1125, by: "Jakob Fahr", licence: "CC-BY-NC", id: 647254, place: "Near Kade", year: "2011" },
      { w: 1125, h: 1500, by: "Simon Tonge", licence: "CC0", id: 72909780, place: "Near Kade", year: "2010" },
      { w: 1500, h: 1149, by: "Philippe Hornus", licence: "CC-BY", id: 653545737, place: "Near Kade", year: "2013" },
      { w: 1000, h: 1500, by: "Jakob Fahr", licence: "CC-BY-NC", id: 647255, place: "Near Kade", year: "2011" },
      { w: 1500, h: 996, by: "dama-mimoza", licence: "CC-BY-NC", id: 56602214, place: "Near Nsawam", year: "2019" },
      { w: 1500, h: 1000, by: "Emily Hjalmarson", licence: "CC-BY-NC", id: 776999426, place: "Near Assin Fosu", year: "2026" },
    ]
  },
  {
    id: "sausage-tree", name: "Sausage tree", latin: "Kigelia africana", type: "Trees & palms", local: "Nufuten (Twi)",
    about: "Named for the heavy, sausage-shaped fruit that hang on long stalks. The deep red flowers open at night and are pollinated by bats.",
    photos: [
      { w: 844, h: 1500, by: "emskakoon", licence: "CC-BY-NC", id: 349885931, place: "Near Larabanga", year: "2024" },
      { w: 1125, h: 1500, by: "Samuel Büttler", licence: "CC-BY-NC", id: 618749233, place: "Near Larabanga", year: "2026" },
      { w: 1125, h: 1500, by: "John P", licence: "CC-BY-NC", id: 256835506, place: "Near Larabanga", year: "2023" },
      { w: 1500, h: 1000, by: "pygmaeus", licence: "CC-BY-NC", id: 477543903, place: "Near Larabanga", year: "2025" },
      { w: 1125, h: 1500, by: "John P", licence: "CC-BY-NC", id: 256835624, place: "Near Larabanga", year: "2023" },
      { w: 1125, h: 1500, by: "Nick Moore", licence: "CC-BY-NC", id: 360136543, place: "Near Larabanga", year: "2024" },
      { w: 1129, h: 1500, by: "Zac Peterson", licence: "CC-BY", id: 564864241, place: "Near Larabanga", year: "2025" },
      { w: 1125, h: 1500, by: "John P", licence: "CC-BY-NC", id: 256835542, place: "Near Larabanga", year: "2023" },
    ]
  },
  {
    id: "indian-almond", name: "Indian almond", latin: "Terminalia catappa", type: "Trees & palms", local: "Abrofo nkateɛ (Twi)",
    about: "A tiered shade tree common in coastal towns and school compounds. The leaves turn red before falling, and children crack the fruit for the nut inside.",
    photos: [
      { w: 1125, h: 1500, by: "idahd", licence: "CC-BY-NC", id: 250978479, place: "Near Cape Coast", year: "2023" },
      { w: 1500, h: 1125, by: "CMBeale", licence: "CC-BY-NC", id: 455274048, place: "Near Techiman", year: "2018" },
      { w: 1440, h: 1080, by: "Steven Schulting", licence: "CC-BY-NC", id: 53199516, place: "Near Accra", year: "2019" },
      { w: 1500, h: 1125, by: "B. Phalan", licence: "CC-BY", id: 32063568, place: "Near Cape Coast", year: "2006" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 190349189, place: "Near Tamale", year: "2022" },
      { w: 1500, h: 1125, by: "Berno Hellauer", licence: "CC-BY-NC", id: 171312302, place: "Near Accra", year: "2021" },
      { w: 1440, h: 1080, by: "Steven Schulting", licence: "CC-BY-NC", id: 53199440, place: "Near Accra", year: "2019" },
    ]
  },
  {
    id: "moringa", name: "Moringa", latin: "Moringa oleifera", type: "Trees & palms", local: "",
    about: "A fast-growing tree kept in many home gardens. The small leaves are cooked fresh or dried and ground into a powder.",
    photos: [
      { w: 922, h: 1500, by: "emskakoon", licence: "CC-BY-NC", id: 349195133, place: "Near Konongo", year: "2024" },
      { w: 1250, h: 1500, by: "Hamidu Rukaya", licence: "CC-BY-NC", id: 224568886, place: "Near Tamale", year: "2022" },
      { w: 1500, h: 1125, by: "Dan Evans", licence: "CC-BY-NC", id: 500142655, place: "Near Aburi", year: "2025" },
      { w: 1223, h: 1500, by: "Hamidu Rukaya", licence: "CC-BY-NC", id: 224568985, place: "Near Tamale", year: "2022" },
      { w: 1223, h: 1500, by: "Hamidu Rukaya", licence: "CC-BY-NC", id: 224569051, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "mango", name: "Mango", latin: "Mangifera indica", type: "Food crops", local: "",
    about: "A favourite fruit and shade tree in nearly every region. In season, the fruit is piled high at markets and along the roads.",
    photos: [
      { w: 1125, h: 1500, by: "ToNy", licence: "CC-BY-NC", id: 764550602, place: "Near Cape Coast", year: "2026" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360158339, place: "Near Kintampo", year: "2024" },
      { w: 1125, h: 1500, by: "jasia4eva", licence: "CC-BY-NC", id: 671690626, place: "Near Accra", year: "2026" },
      { w: 1125, h: 1500, by: "Emmanuel Baffoe Bonney", licence: "CC-BY-NC", id: 179285215, place: "Near Accra", year: "2022" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360158370, place: "Near Kintampo", year: "2024" },
      { w: 1500, h: 1500, by: "hcserrano", licence: "CC-BY-NC", id: 300578774, place: "Ghana", year: "2023" },
      { w: 1500, h: 1437, by: "hcserrano", licence: "CC-BY-NC", id: 300578854, place: "Ghana", year: "2023" },
    ]
  },
  {
    id: "papaya", name: "Pawpaw", latin: "Carica papaya", type: "Food crops", local: "Brɔferɛ (Twi)",
    about: "A quick-growing backyard fruit tree with a single soft trunk. The fruit cluster under the crown of leaves and turn orange as they ripen.",
    photos: [
      { w: 1125, h: 1500, by: "Alex Kinsella", licence: "CC-BY-NC", id: 548632961, place: "Near Accra", year: "2025" },
      { w: 1125, h: 1500, by: "Jenn Megyesi", licence: "CC-BY-NC", id: 94664055, place: "Near Cape Coast", year: "2018" },
      { w: 1500, h: 1367, by: "pygmaeus", licence: "CC-BY-NC", id: 475496123, place: "Near Elmina", year: "2025" },
      { w: 1126, h: 1500, by: "Paul Gulezian", licence: "CC-BY-NC", id: 210480296, place: "Near Accra", year: "2022" },
      { w: 1500, h: 1000, by: "Susanna Acheampong", licence: "CC-BY-NC", id: 727052366, place: "Near Kumasi", year: "2026" },
      { w: 1500, h: 1000, by: "Jay Pruett", licence: "CC-BY", id: 180613948, place: "Near Elmina", year: "2019" },
      { w: 1125, h: 1500, by: "c_flowers", licence: "CC-BY-NC", id: 401047608, place: "Near Ho", year: "2024" },
      { w: 1203, h: 1500, by: "Hamidu Rukaya", licence: "CC-BY-NC", id: 229111525, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "akee", name: "Ackee", latin: "Blighia sapida", type: "Food crops", local: "Akyeɛ (Twi)",
    about: "Native to West Africa. The red fruit split open when ripe to show shiny black seeds and cream-coloured flesh. The unripe fruit is poisonous.",
    photos: [
      { w: 1125, h: 1500, by: "mvc70", licence: "CC-BY-NC", id: 640182771, place: "Near Aburi", year: "2026" },
      { w: 1500, h: 1000, by: "nikahause", licence: "CC-BY-NC", id: 65725077, place: "Near Accra", year: "2020" },
      { w: 1500, h: 1000, by: "Hannes Öhm", licence: "CC-BY-NC", id: 104701615, place: "Near Hohoe", year: "2019" },
      { w: 1125, h: 1500, by: "John Smagula", licence: "CC-BY-NC", id: 628456056, place: "Near Accra", year: "2026" },
      { w: 1125, h: 1500, by: "medicfire", licence: "CC-BY-NC", id: 598541221, place: "Near Accra", year: "2025" },
      { w: 1125, h: 1500, by: "R. Peterika", licence: "CC-BY", id: 479836355, place: "Near Accra", year: "2025" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 200225388, place: "Near Tamale", year: "2022" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 201811572, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "cashew", name: "Cashew", latin: "Anacardium occidentale", type: "Food crops", local: "Atea (Twi)",
    about: "A major cash crop in the Bono regions. The nut grows in a hard shell beneath the juicy red or yellow cashew apple.",
    photos: [
      { w: 1125, h: 1500, by: "paigedeedman", licence: "CC-BY-NC", id: 607764561, place: "Near Hohoe", year: "2025" },
      { w: 1500, h: 998, by: "Mark Hulme", licence: "CC-BY-NC", id: 59861015, place: "Near Damongo", year: "2010" },
      { w: 1500, h: 1125, by: "Joy Crane", licence: "CC-BY-NC", id: 502755722, place: "Near Berekum", year: "2025" },
      { w: 1024, h: 1500, by: "Joy Crane", licence: "CC-BY-NC", id: 501603616, place: "Near Berekum", year: "2025" },
      { w: 1323, h: 1500, by: "Joy Crane", licence: "CC-BY-NC", id: 502756018, place: "Near Berekum", year: "2025" },
      { w: 1500, h: 1125, by: "Joy Crane", licence: "CC-BY-NC", id: 501603556, place: "Near Berekum", year: "2025" },
      { w: 844, h: 1500, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 203867791, place: "Near Ho", year: "2022" },
      { w: 1125, h: 1500, by: "Joy Crane", licence: "CC-BY-NC", id: 502755812, place: "Near Berekum", year: "2025" },
    ]
  },
  {
    id: "cassava", name: "Cassava", latin: "Manihot esculenta", type: "Food crops", local: "Bankye (Twi)",
    about: "One of Ghana’s most important staples. The starchy roots are pounded into fufu, grated for gari, or added to banku dough.",
    photos: [
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360379923, place: "Near Assin Fosu", year: "2024" },
      { w: 1125, h: 1500, by: "paigedeedman", licence: "CC-BY-NC", id: 464180416, place: "Near Hohoe", year: "2025" },
      { w: 1125, h: 1500, by: "B. Phalan", licence: "CC-BY", id: 32063632, place: "Near Cape Coast", year: "2006" },
      { w: 1125, h: 1500, by: "Fuseini Mugisu Suhuyini", licence: "CC-BY-SA", id: 211927496, place: "Near Tamale", year: "2022" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360541279, place: "Near Koforidua", year: "2024" },
      { w: 1500, h: 1125, by: "César María Aguilar Gómez", licence: "CC-BY-NC", id: 456172995, place: "Near Kumasi", year: "2017" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 359944485, place: "Near Obuasi", year: "2024" },
      { w: 1125, h: 1500, by: "rockwallaby", licence: "CC-BY-NC", id: 687184655, place: "Near Ho", year: "2026" },
    ]
  },
  {
    id: "plantain", name: "Plantain & banana", latin: "Musa × paradisiaca", type: "Food crops", local: "Brɔdeɛ (Twi)",
    about: "Grown on farms and behind homes throughout the forest zone. Plantain is boiled as ampesi, pounded into fufu, or fried as kelewele.",
    photos: [
      { w: 1500, h: 1125, by: "emskakoon", licence: "CC-BY-NC", id: 693035795, place: "Near Kade", year: "2024" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360158385, place: "Near Kintampo", year: "2024" },
      { w: 1125, h: 1500, by: "dakotam1", licence: "CC-BY-NC", id: 610289251, place: "Near Konongo", year: "2023" },
      { w: 1500, h: 1125, by: "Glory Emmanuella Appiah", licence: "CC-BY-NC", id: 697743917, place: "Near Akosombo", year: "2026" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360158401, place: "Near Kintampo", year: "2024" },
      { w: 1125, h: 1500, by: "nfrishberg", licence: "CC-BY-NC", id: 556575820, place: "Near Aburi", year: "2025" },
      { w: 1500, h: 1125, by: "Joy Crane", licence: "CC-BY-NC", id: 501604275, place: "Near Berekum", year: "2025" },
      { w: 1000, h: 1500, by: "Jay Pruett", licence: "CC-BY", id: 180587665, place: "Near Accra", year: "2019" },
    ]
  },
  {
    id: "okra", name: "Okra", latin: "Abelmoschus esculentus", type: "Food crops", local: "Nkruma (Twi)",
    about: "A garden vegetable with pale yellow, dark-centred flowers. The green pods go into okro soup and stew, and are dried to save seed.",
    photos: [
      { w: 844, h: 1500, by: "Asiamah Gideon", licence: "CC-BY-NC", id: 720547752, place: "Near Winneba", year: "2026" },
      { w: 844, h: 1500, by: "seasea24", licence: "CC-BY-NC", id: 689171794, place: "Near Aburi", year: "2026" },
      { w: 1125, h: 1500, by: "Peter Zika", licence: "CC-BY-NC", id: 360151546, place: "Near Larabanga", year: "2024" },
      { w: 1125, h: 1500, by: "Fuseini Mugisu Suhuyini", licence: "CC-BY-SA", id: 211927568, place: "Near Tamale", year: "2022" },
      { w: 1125, h: 1500, by: "Fuseini Mugisu Suhuyini", licence: "CC-BY-SA", id: 204604314, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "turkey-berry", name: "Turkey berry", latin: "Solanum torvum", type: "Food crops", local: "Kwahu nsusua (Twi)",
    about: "A prickly shrub of roadsides and farm edges with white, star-shaped flowers. The small green berries are cooked in soups and stews.",
    photos: [
      { w: 1113, h: 1500, by: "Ben Keen", licence: "CC0", id: 352238383, place: "Near Takoradi", year: "2024" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360545687, place: "Near Koforidua", year: "2024" },
      { w: 1500, h: 1125, by: "Berno Hellauer", licence: "CC-BY-NC", id: 172048946, place: "Near Ho", year: "2021" },
      { w: 1125, h: 1500, by: "Emmanuel Baffoe Bonney", licence: "CC-BY-NC", id: 179290437, place: "Near Accra", year: "2022" },
      { w: 1440, h: 1069, by: "boadu", licence: "CC-BY-NC", id: 106642480, place: "Ghana", year: "2020" },
      { w: 1125, h: 1500, by: "Annette", licence: "CC-BY-NC", id: 352752904, place: "Near Elmina", year: "2024" },
      { w: 1125, h: 1500, by: "Jean-Paul Boerekamps", licence: "CC0", id: 174091792, place: "Near Ho", year: "2021" },
      { w: 1500, h: 1000, by: "Jean-Paul Boerekamps", licence: "CC0", id: 174092225, place: "Near Ho", year: "2021" },
    ]
  },
  {
    id: "pineapple", name: "Pineapple", latin: "Ananas comosus", type: "Food crops", local: "Aborɔbɛ (Twi)",
    about: "Grown in southern Ghana for local markets and for export. The purple flowers open one by one on the young fruit.",
    photos: [
      { w: 1125, h: 1500, by: "Jean-Paul Boerekamps", licence: "CC0", id: 110275637, place: "Near Assin Fosu", year: "2006" },
      { w: 1125, h: 1500, by: "B. Phalan", licence: "CC-BY", id: 32063545, place: "Near Cape Coast", year: "2006" },
      { w: 1125, h: 1500, by: "Fred Berrington", licence: "CC-BY-NC", id: 166565643, place: "Near Nsawam", year: "2021" },
      { w: 1500, h: 1500, by: "hcserrano", licence: "CC-BY-NC", id: 300573187, place: "Near Cape Coast", year: "2023" },
      { w: 844, h: 1500, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 102578266, place: "Near Ho", year: "2020" },
    ]
  },
  {
    id: "pepper", name: "Chilli pepper", latin: "Capsicum", type: "Food crops", local: "Mako (Twi)",
    about: "The heat in shito, stews and fresh ground pepper. Small bird chillies also grow half-wild on farms and forest edges.",
    photos: [
      { w: 1500, h: 1125, by: "Franz Pühringer", licence: "CC-BY-NC", id: 254612750, place: "Near Elmina", year: "2011" },
      { w: 1500, h: 997, by: "Beat Akeret", licence: "CC-BY-NC", id: 109286448, place: "Ghana", year: "2012" },
      { w: 1125, h: 1500, by: "Peter Dunwiddie", licence: "CC-BY-NC", id: 359722504, place: "Near Koforidua", year: "2024" },
      { w: 1500, h: 1129, by: "Zac Peterson", licence: "CC-BY", id: 564429629, place: "Near Obuasi", year: "2025" },
      { w: 1125, h: 1500, by: "Peter Dunwiddie", licence: "CC-BY-NC", id: 359722485, place: "Near Koforidua", year: "2024" },
      { w: 1125, h: 1500, by: "Peter Dunwiddie", licence: "CC-BY-NC", id: 359722549, place: "Near Koforidua", year: "2024" },
      { w: 1500, h: 1125, by: "Franz Pühringer", licence: "CC-BY-NC", id: 254673680, place: "Near Ho", year: "2011" },
    ]
  },
  {
    id: "hibiscus", name: "Hibiscus", latin: "Hibiscus rosa-sinensis", type: "Flowers", local: "",
    about: "A popular hedge and garden shrub that flowers all year. The wide red or pink blooms usually last only a day or so.",
    photos: [
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 357396948, place: "Near Half Assini", year: "2024" },
      { w: 987, h: 1500, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 76312398, place: "Near Tema", year: "2020" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 357396920, place: "Near Half Assini", year: "2024" },
      { w: 844, h: 1500, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 205078033, place: "Near Hohoe", year: "2022" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 304163339, place: "Near Accra", year: "2023" },
      { w: 1500, h: 1125, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 220660960, place: "Near Accra", year: "2022" },
    ]
  },
  {
    id: "bougainvillea", name: "Bougainvillea", latin: "Bougainvillea", type: "Flowers", local: "",
    about: "Spills over compound walls in pink, purple, orange and white. The bright parts are papery bracts; the true flowers are the tiny white ones inside.",
    photos: [
      { w: 1125, h: 1500, by: "B. Phalan", licence: "CC-BY", id: 32063648, place: "Near Cape Coast", year: "2006" },
      { w: 1125, h: 1500, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 76312318, place: "Near Tema", year: "2020" },
      { w: 1125, h: 1500, by: "Berno Hellauer", licence: "CC-BY-NC", id: 171273161, place: "Near Keta", year: "2021" },
      { w: 1500, h: 1125, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 212682542, place: "Near Nakpanduri", year: "2022" },
      { w: 1125, h: 1500, by: "yvonne2021", licence: "CC-BY-NC", id: 122150998, place: "Near Accra", year: "2021" },
      { w: 1125, h: 1500, by: "caija", licence: "CC-BY-NC", id: 720643594, place: "Near Accra", year: "2026" },
      { w: 1500, h: 1125, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 212682512, place: "Near Nakpanduri", year: "2022" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 212682528, place: "Near Nakpanduri", year: "2022" },
    ]
  },
  {
    id: "frangipani", name: "Frangipani", latin: "Plumeria", type: "Flowers", local: "",
    about: "A small ornamental tree planted at homes, hotels and churches. Its waxy flowers are most fragrant in the evening.",
    photos: [
      { w: 1126, h: 1500, by: "Paul Gulezian", licence: "CC-BY-NC", id: 207487403, place: "Near Accra", year: "2022" },
      { w: 1500, h: 1125, by: "silviagu", licence: "CC-BY-NC", id: 333338838, place: "Near Cape Coast", year: "2023" },
      { w: 1500, h: 1348, by: "brian fisher", licence: "CC-BY-NC-SA", id: 623235612, place: "Near Takoradi", year: "2026" },
      { w: 1125, h: 1500, by: "John Smagula", licence: "CC-BY-NC", id: 433827243, place: "Near Accra", year: "2024" },
      { w: 844, h: 1500, by: "sarahschlosser", licence: "CC-BY-NC", id: 690676184, place: "Near Ho", year: "2026" },
      { w: 1125, h: 1500, by: "mujaay", licence: "CC-BY-NC", id: 605569253, place: "Near Accra", year: "2019" },
      { w: 1500, h: 1125, by: "kierstennn_w", licence: "CC-BY-NC", id: 453220025, place: "Near Accra", year: "2024" },
    ]
  },
  {
    id: "ixora", name: "Ixora", latin: "Ixora coccinea", type: "Flowers", local: "",
    about: "A dense evergreen shrub used for hedges and borders, with rounded clusters of small red, orange or yellow flowers.",
    photos: [
      { w: 844, h: 1500, by: "emskakoon", licence: "CC-BY-NC", id: 350311350, place: "Near Konongo", year: "2024" },
      { w: 1500, h: 1125, by: "kierstennn_w", licence: "CC-BY-NC", id: 453217130, place: "Near Accra", year: "2024" },
      { w: 1125, h: 1500, by: "Sally Chingaipe", licence: "CC-BY-NC", id: 575112504, place: "Near Accra", year: "2025" },
      { w: 844, h: 1500, by: "Monika", licence: "CC-BY-NC", id: 348473033, place: "Near Accra", year: "2024" },
      { w: 1125, h: 1500, by: "nfrishberg", licence: "CC-BY-NC", id: 556908782, place: "Near Aburi", year: "2025" },
      { w: 1125, h: 1500, by: "reddscofield25", licence: "CC-BY-NC", id: 763845980, place: "Near Kumasi", year: "2026" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 297761119, place: "Near Kumasi", year: "2023" },
      { w: 844, h: 1500, by: "emskakoon", licence: "CC-BY-NC", id: 349039418, place: "Near Konongo", year: "2024" },
    ]
  },
  {
    id: "lantana", name: "Lantana", latin: "Lantana camara", type: "Flowers", local: "",
    about: "Flower heads change colour as they age, so one cluster can hold several shades. Pretty but invasive, it spreads quickly along roads and on fallow land.",
    photos: [
      { w: 1500, h: 1500, by: "Philippe Hornus", licence: "CC-BY", id: 634650263, place: "Near Kade", year: "2010" },
      { w: 1125, h: 1500, by: "derrick_acquah", licence: "CC-BY-NC", id: 174235931, place: "Near Cape Coast", year: "2021" },
      { w: 1143, h: 1500, by: "Philippe Hornus", licence: "CC-BY", id: 633071947, place: "Near Kade", year: "2011" },
      { w: 1125, h: 1500, by: "John P", licence: "CC-BY-NC", id: 256821773, place: "Near Koforidua", year: "2023" },
      { w: 1125, h: 1500, by: "snoeps", licence: "CC-BY-NC", id: 487520882, place: "Near Elmina", year: "2025" },
      { w: 1125, h: 1500, by: "venomag", licence: "CC-BY-NC", id: 615049464, place: "Near Konongo", year: "2026" },
      { w: 1011, h: 1500, by: "Ben Keen", licence: "CC0", id: 353539162, place: "Near Elmina", year: "2024" },
      { w: 1500, h: 1125, by: "dama-mimoza", licence: "CC-BY-NC", id: 56715946, place: "Near Elmina", year: "2019" },
      { w: 1500, h: 1500, by: "Philippe Hornus", licence: "CC-BY", id: 633070249, place: "Near Kade", year: "2011" },
    ]
  },
  {
    id: "pride-of-barbados", name: "Pride of Barbados", latin: "Caesalpinia pulcherrima", type: "Flowers", local: "",
    about: "A feathery-leaved garden shrub with flame-coloured flowers and long red stamens. Yellow and pink forms are also grown.",
    photos: [
      { w: 1500, h: 1125, by: "Berno Hellauer", licence: "CC-BY-NC", id: 170414705, place: "Near Ho", year: "2021" },
      { w: 1125, h: 1500, by: "bartveldman", licence: "CC-BY-NC", id: 538668639, place: "Near Ho", year: "2025" },
      { w: 1500, h: 1125, by: "srummeny", licence: "CC-BY-NC", id: 50695066, place: "Near Kade", year: "2019" },
      { w: 1500, h: 1125, by: "silviagu", licence: "CC-BY-NC", id: 335568153, place: "Near Hohoe", year: "2023" },
      { w: 1500, h: 1125, by: "Steven Schulting", licence: "CC-BY-NC", id: 54518582, place: "Near Konongo", year: "2019" },
      { w: 1125, h: 1500, by: "Elizabeth", licence: "CC-BY-NC", id: 519786257, place: "Near Winneba", year: "2025" },
      { w: 1125, h: 1500, by: "Emilie Nielsen", licence: "CC-BY-NC", id: 668857078, place: "Near Accra", year: "2026" },
      { w: 1500, h: 1125, by: "emskakoon", licence: "CC-BY-NC", id: 351919265, place: "Near Cape Coast", year: "2024" },
    ]
  },
  {
    id: "allamanda", name: "Golden trumpet", latin: "Allamanda cathartica", type: "Flowers", local: "",
    about: "A vigorous climber with large, clear yellow, trumpet-shaped flowers, often trained over fences and walls. The sap can irritate skin.",
    photos: [
      { w: 1500, h: 1407, by: "Aubrey nkhata", licence: "CC-BY-NC", id: 594965718, place: "Near Accra", year: "2025" },
      { w: 1125, h: 1500, by: "derrick_acquah", licence: "CC-BY-NC", id: 172844985, place: "Near Elmina", year: "2021" },
      { w: 1125, h: 1500, by: "mvdbank", licence: "CC-BY-NC", id: 301443345, place: "Near Accra", year: "2023" },
      { w: 1125, h: 1500, by: "John Smagula", licence: "CC-BY-NC", id: 433317907, place: "Near Accra", year: "2024" },
      { w: 1500, h: 1129, by: "atkinsonjoe", licence: "CC-BY-NC", id: 462784639, place: "Near Accra", year: "2025" },
      { w: 844, h: 1500, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 76312076, place: "Near Tema", year: "2020" },
      { w: 1500, h: 1125, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 209866094, place: "Near Accra", year: "2022" },
      { w: 1500, h: 1125, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 210812593, place: "Near Accra", year: "2022" },
    ]
  },
  {
    id: "periwinkle", name: "Periwinkle", latin: "Catharanthus roseus", type: "Flowers", local: "",
    about: "A hardy flower of gardens, pavements and sandy ground, in pink, purple and white. Compounds from the plant are used in cancer medicines.",
    photos: [
      { w: 1125, h: 1500, by: "judajon", licence: "CC-BY-NC", id: 238534188, place: "Near Aburi", year: "2022" },
      { w: 1125, h: 1500, by: "Sally Chingaipe", licence: "CC-BY-NC", id: 563229002, place: "Near Accra", year: "2025" },
      { w: 1125, h: 1500, by: "John Smagula", licence: "CC-BY-NC", id: 433316616, place: "Near Accra", year: "2024" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 202135485, place: "Near Tamale", year: "2022" },
      { w: 1500, h: 1000, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 76328332, place: "Near Tema", year: "2017" },
      { w: 1125, h: 1500, by: "danusi", licence: "CC-BY-NC", id: 690634810, place: "Near Aburi", year: "2026" },
      { w: 710, h: 1500, by: "Antoine Thivolle", licence: "CC-BY", id: 601061194, place: "Near Elmina", year: "2025" },
      { w: 1125, h: 1500, by: "yvonne2021", licence: "CC-BY-NC", id: 122150412, place: "Near Accra", year: "2021" },
    ]
  },
  {
    id: "blood-lily", name: "Blood lily", latin: "Scadoxus multiflorus", type: "Flowers", local: "",
    about: "A native bulb of woodland and savanna. A single globe of up to 200 red flowers rises from bare ground with the early rains.",
    photos: [
      { w: 1129, h: 1500, by: "Zac Peterson", licence: "CC-BY", id: 568893960, place: "Near Ho", year: "2025" },
      { w: 1500, h: 1395, by: "desertnaturalist", licence: "CC-BY", id: 367254484, place: "Near Larabanga", year: "2024" },
      { w: 1500, h: 998, by: "Mark Hulme", licence: "CC-BY-NC", id: 59862809, place: "Near Mampong", year: "2010" },
      { w: 1129, h: 1500, by: "Zac Peterson", licence: "CC-BY", id: 564431640, place: "Near Obuasi", year: "2025" },
      { w: 1125, h: 1500, by: "Peter Zika", licence: "CC-BY-NC", id: 359943397, place: "Near Obuasi", year: "2024" },
      { w: 1125, h: 1500, by: "Jeffrey H. Skevington", licence: "CC-BY-NC", id: 264782307, place: "Near Elmina", year: "2023" },
      { w: 1129, h: 1500, by: "Zac Peterson", licence: "CC-BY", id: 568893965, place: "Near Ho", year: "2025" },
      { w: 1125, h: 1500, by: "Nick Moore", licence: "CC-BY-NC", id: 358356399, place: "Near Elmina", year: "2024" },
    ]
  },
  {
    id: "water-lily", name: "White water lily", latin: "Nymphaea lotus", type: "Flowers", local: "",
    about: "Found on ponds, lagoons and slow rivers. The white flowers open at night and stay open into the morning above round, toothed leaves.",
    photos: [
      { w: 1500, h: 1125, by: "Jean-Paul Boerekamps", licence: "CC0", id: 110275207, place: "Near Axim", year: "2006" },
      { w: 1500, h: 1125, by: "Jean-Paul Boerekamps", licence: "CC0", id: 110275214, place: "Near Axim", year: "2006" },
      { w: 1140, h: 1500, by: "pfaucher", licence: "CC-BY-NC", id: 258974143, place: "Near Half Assini", year: "2023" },
      { w: 1500, h: 1500, by: "Philippe Hornus", licence: "CC-BY", id: 633111352, place: "Near Kade", year: "2011" },
      { w: 1500, h: 1125, by: "Steven Schulting", licence: "CC-BY-NC", id: 54440600, place: "Near Larabanga", year: "2019" },
      { w: 1500, h: 1000, by: "Nick Moore", licence: "CC-BY-NC", id: 359324589, place: "Near Half Assini", year: "2024" },
      { w: 1500, h: 1125, by: "Steven Schulting", licence: "CC-BY-NC", id: 54440609, place: "Near Larabanga", year: "2019" },
      { w: 1500, h: 1473, by: "medgull", licence: "CC-BY-NC", id: 593716336, place: "Near Keta", year: "2024" },
    ]
  },
  {
    id: "candle-bush", name: "Candle bush", latin: "Senna alata", type: "Flowers", local: "",
    about: "Named for its upright, candle-like yellow flower spikes. It grows in damp open places, and the leaves are widely used to treat skin conditions.",
    photos: [
      { w: 1000, h: 1500, by: "Jay Pruett", licence: "CC-BY", id: 180711399, place: "Near Mampong", year: "2019" },
      { w: 1500, h: 1125, by: "silviagu", licence: "CC-BY-NC", id: 336343194, place: "Near Aburi", year: "2023" },
      { w: 1113, h: 1500, by: "Cyndi", licence: "CC-BY-NC", id: 69993305, place: "Near Konongo", year: "2019" },
      { w: 1125, h: 1500, by: "Fuseini Mugisu Suhuyini", licence: "CC-BY-SA", id: 214160850, place: "Near Tamale", year: "2022" },
      { w: 1125, h: 1500, by: "Philippe Hornus", licence: "CC-BY", id: 635117645, place: "Near Kade", year: "2010" },
      { w: 1125, h: 1500, by: "julietfrimpong", licence: "CC-BY-NC", id: 175360323, place: "Near Nsawam", year: "2022" },
      { w: 1129, h: 1500, by: "Zac Peterson", licence: "CC-BY", id: 564863136, place: "Near Larabanga", year: "2025" },
      { w: 1500, h: 1125, by: "Peter Zika", licence: "CC-BY-NC", id: 360526025, place: "Near Konongo", year: "2024" },
    ]
  },
  {
    id: "calabash", name: "Calabash tree", latin: "Crescentia cujete", type: "Trees & palms", local: "",
    about: "Grows large, round, hard-shelled fruit directly on its branches. The dried shells are made into bowls, ladles and instruments.",
    photos: [
      { w: 1126, h: 1500, by: "Paul Gulezian", licence: "CC-BY-NC", id: 212344988, place: "Near Kumasi", year: "2022" },
      { w: 844, h: 1500, by: "karieschu", licence: "CC-BY-NC", id: 230620064, place: "Near Kumasi", year: "2021" },
      { w: 1125, h: 1500, by: "sverre90", licence: "CC-BY-NC", id: 59198057, place: "Ghana", year: "2019" },
      { w: 1500, h: 1125, by: "William Konlan", licence: "CC-BY-NC", id: 646486517, place: "Near Tarkwa", year: "2026" },
      { w: 1125, h: 1500, by: "John Smagula", licence: "CC-BY-NC", id: 627110223, place: "Near Kumasi", year: "2026" },
      { w: 1080, h: 1025, by: "fiona_srh", licence: "CC-BY-NC", id: 159424939, place: "Near Hohoe", year: "2019" },
      { w: 1500, h: 844, by: "Dylan White", licence: "CC-BY-NC", id: 637634813, place: "Near Kumasi", year: "2026" },
      { w: 1500, h: 1500, by: "hcserrano", licence: "CC-BY-NC", id: 300571586, place: "Near Cape Coast", year: "2023" },
    ]
  },
  {
    id: "apple-of-sodom", name: "Giant milkweed", latin: "Calotropis procera", type: "Foliage & succulents", local: "",
    about: "A tough grey-green shrub of dry, sandy and disturbed ground, with purple-tipped flowers and inflated green fruit. The milky sap is toxic.",
    photos: [
      { w: 1500, h: 1125, by: "Berno Hellauer", licence: "CC-BY-NC", id: 171273218, place: "Near Keta", year: "2021" },
      { w: 1176, h: 1500, by: "Ben Keen", licence: "CC0", id: 353541817, place: "Near Bolgatanga", year: "2024" },
      { w: 1125, h: 1500, by: "Alexander Sena Kodjokuma", licence: "CC-BY-NC", id: 76312195, place: "Near Tema", year: "2020" },
      { w: 1125, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 198579324, place: "Near Tamale", year: "2022" },
      { w: 1125, h: 1500, by: "Asiamah Gideon", licence: "CC-BY-NC", id: 730184927, place: "Near Winneba", year: "2026" },
      { w: 1129, h: 1500, by: "atkinsonjoe", licence: "CC-BY-NC", id: 462527134, place: "Near Accra", year: "2025" },
      { w: 1125, h: 1500, by: "Emmanuel Baffoe Bonney", licence: "CC-BY-NC", id: 115111588, place: "Near Accra", year: "2021" },
      { w: 1500, h: 1125, by: "Michael Gochfeld", licence: "CC-BY-NC", id: 16105258, place: "Near Tema", year: "2018" },
    ]
  },
  {
    id: "caladium", name: "Caladium", latin: "Caladium bicolor", type: "Foliage & succulents", local: "",
    about: "Heart-shaped leaves splashed with white and pink. Grown in pots and gardens, and now also found wild in shady, moist places.",
    photos: [
      { w: 1500, h: 1112, by: "Philippe Hornus", licence: "CC-BY", id: 633686706, place: "Near Kade", year: "2010" },
      { w: 1500, h: 1125, by: "César María Aguilar Gómez", licence: "CC-BY-NC", id: 456180330, place: "Near Konongo", year: "2017" },
      { w: 1125, h: 1500, by: "Cyndi", licence: "CC-BY-NC", id: 70193090, place: "Near Konongo", year: "2019" },
      { w: 1500, h: 1233, by: "Peter Zika", licence: "CC-BY-NC", id: 360526007, place: "Near Konongo", year: "2024" },
      { w: 1125, h: 1500, by: "Steven Schulting", licence: "CC-BY-NC", id: 53265810, place: "Near Accra", year: "2019" },
      { w: 1125, h: 1500, by: "Steven Schulting", licence: "CC-BY-NC", id: 53265820, place: "Near Accra", year: "2019" },
      { w: 1125, h: 1500, by: "Fuseini Mugisu Suhuyini", licence: "CC-BY-SA", id: 222954071, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "aloe", name: "Aloe", latin: "Aloe", type: "Foliage & succulents", local: "",
    about: "A succulent grown in pots and yards for the clear gel in its leaves, used on burns and skin and in home remedies.",
    photos: [
      { w: 1500, h: 844, by: "Glory Emmanuella Appiah", licence: "CC-BY-NC", id: 705926126, place: "Near Accra", year: "2026" },
      { w: 1125, h: 1500, by: "Fuseini Mugisu Suhuyini", licence: "CC-BY-SA", id: 202674327, place: "Near Tamale", year: "2022" },
      { w: 1500, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 218760225, place: "Near Tamale", year: "2022" },
      { w: 1500, h: 1500, by: "Mohammed Kamal-Deen Fuseini", licence: "CC-BY-SA", id: 218760241, place: "Near Tamale", year: "2022" },
      { w: 1125, h: 1500, by: "Bérince", licence: "CC-BY-NC", id: 254175193, place: "Near Accra", year: "2023" },
      { w: 1412, h: 1500, by: "Hamidu Rukaya", licence: "CC-BY-NC", id: 212868345, place: "Near Tamale", year: "2022" },
    ]
  },
  {
    id: "snake-plant", name: "Snake plant", latin: "Dracaena sect. Sansevieria", type: "Foliage & succulents", local: "",
    about: "Stiff, upright, banded leaves that survive heat and neglect. West Africa is home to several species, seen both in pots and growing wild.",
    photos: [
      { w: 1125, h: 1500, by: "Berno Hellauer", licence: "CC-BY-NC", id: 171560781, place: "Near Cape Coast", year: "2021" },
      { w: 1125, h: 1500, by: "Asiamah Gideon", licence: "CC-BY-NC", id: 730199208, place: "Near Winneba", year: "2026" },
      { w: 1125, h: 1500, by: "Mathieu", licence: "CC0", id: 616900893, place: "Near Accra", year: "2026" },
    ]
  },
];
