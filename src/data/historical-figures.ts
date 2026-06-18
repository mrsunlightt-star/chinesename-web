/**
 * 历史人物数据库 (Historical Figures Database)
 * 包含 100 位著名历史人物，涵盖了 100 个常见姓氏的各自先祖代表，
 * 用于展示姓氏渊源与名字的文化寓意。
 */

export interface HistoricalFigure {
  /** 中文名 */
  name: string;
  /** 拼音 */
  pinyin: string;
  /** 朝代（英文） */
  dynasty: string;
  /** 年代 */
  era: string;
  /** 简介（英文） */
  description: string;
  /** 成就（英文） */
  achievement: string;
  /** 关联的取名用字 */
  relatedChars: string[];
  descriptions?: Record<string, string>;
  achievements?: Record<string, string>;
  dynasties?: Record<string, string>;
}

export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  {
    "name": "王羲之",
    "pinyin": "Wáng Xī Zhī",
    "dynasty": "Eastern Jin Dynasty",
    "era": "303–361 AD",
    "description": "Widely revered as the 'Sage of Calligraphy' (书圣), he is the most influential calligrapher in Chinese history. His art transformed the written Chinese character into a sublime expressive form.",
    "achievement": "Created the masterpiece 'Preface to the Orchid Pavilion' (兰亭集序), celebrated as the greatest work of running script calligraphy.",
    "relatedChars": [
      "书",
      "文",
      "艺",
      "雅",
      "逸"
    ],
    "descriptions": {
      "es": "Ampliamente venerado como el \"Sabio de la caligrafía\" (书圣), es el calígrafo más influyente en la historia de China. Su arte transformó el carácter chino escrito en una forma expresiva sublime.",
      "pt-BR": "Amplamente reverenciado como o 'Sábio da Caligrafia' (书圣), ele é o calígrafo mais influente da história chinesa. A sua arte transformou o carácter chinês escrito numa forma expressiva sublime.",
      "de": "Er wird weithin als „Weiser der Kalligraphie“ (书圣) verehrt und ist der einflussreichste Kalligraph in der chinesischen Geschichte. Seine Kunst verwandelte das geschriebene chinesische Schriftzeichen in eine erhabene Ausdrucksform.",
      "fr": "Largement vénéré comme le « Sage de la calligraphie » (书圣), il est le calligraphe le plus influent de l’histoire chinoise. Son art a transformé le caractère chinois écrit en une forme expressive sublime.",
      "ru": "Широко почитаемый как «Мудрец каллиграфии» (书圣), он является самым влиятельным каллиграфом в истории Китая. Его искусство превратило письменный китайский иероглиф в возвышенную выразительную форму.",
      "ko": "서예의 성자(书圣)로 널리 존경받는 그는 중국 역사상 가장 영향력 있는 서예가입니다. 그의 예술은 한자를 숭고한 표현 형태로 변화시켰습니다.",
      "ja": "「書道の聖人」（书圣）として広く尊敬されている彼は、中国の歴史の中で最も影響力のある書道家です。彼の芸術は、書かれた漢字を崇高な表現形式に変えました。",
      "lo": "ໄດ້ຮັບການເຄົາລົບນັບຖືຢ່າງກວ້າງຂວາງວ່າເປັນ 'Sage of Calligraphy' (书圣), ລາວເປັນນັກຂຽນຕົວອັກສອນທີ່ມີອິດທິພົນທີ່ສຸດໃນປະຫວັດສາດຈີນ. ສິລະປະຂອງລາວໄດ້ຫັນປ່ຽນຕົວອັກສອນຈີນທີ່ຂຽນເປັນຮູບແບບການສະແດງອອກທີ່ສະຫງ່າງາມ.",
      "th": "ได้รับการยกย่องอย่างกว้างขวางว่าเป็น 'ปราชญ์แห่งการประดิษฐ์ตัวอักษร' (书圣) เขาเป็นนักอักษรวิจิตรที่มีอิทธิพลมากที่สุดในประวัติศาสตร์จีน งานศิลปะของเขาเปลี่ยนตัวอักษรจีนที่เขียนให้กลายเป็นรูปแบบการแสดงออกที่ยอดเยี่ยม",
      "ms": "Dihormati secara meluas sebagai 'Sage of Calligraphy' (书圣), beliau adalah ahli kaligrafi paling berpengaruh dalam sejarah China. Seninya mengubah watak Cina bertulis menjadi bentuk ekspresif yang luhur."
    },
    "achievements": {
      "es": "Creó la obra maestra 'Prefacio al Pabellón de las Orquídeas' (兰亭集序), celebrada como la mayor obra de caligrafía escrita.",
      "pt-BR": "Criou a obra-prima 'Prefácio ao Pavilhão das Orquídeas' (兰亭集序), celebrada como a maior obra de caligrafia em execução.",
      "de": "Er schuf das Meisterwerk „Vorwort zum Orchideenpavillon“ (兰亭集序), das als das größte Werk der Laufschriftkalligraphie gefeiert wird.",
      "fr": "Il a créé le chef-d'œuvre « Préface au pavillon des orchidées » (兰亭集序), célébré comme la plus grande œuvre de calligraphie d'écriture courante.",
      "ru": "Создал шедевр «Предисловие к Павильону орхидей» (兰亭集序), признанный величайшим произведением рукописной каллиграфии.",
      "ko": "난정서(兰亭集序)라는 걸작을 창작하여 서예의 최고 걸작으로 평가받고 있다.",
      "ja": "行書書の最高傑作として称賛される傑作「兰亭集序」を創作。",
      "lo": "ໄດ້ສ້າງຜົນງານຕົ້ນສະບັບ 'Preface to the Orchid Pavilion' (兰亭集序), ສະເຫຼີມສະຫຼອງເປັນຜົນງານທີ່ຍິ່ງໃຫຍ່ທີ່ສຸດຂອງການແລ່ນຕົວອັກສອນຕົວຂຽນ.",
      "th": "สร้างผลงานชิ้นเอก 'คำนำสู่ศาลากล้วยไม้' (兰亭集序) ซึ่งได้รับการยกย่องว่าเป็นผลงานการประดิษฐ์ตัวอักษรที่ยิ่งใหญ่ที่สุด",
      "ms": "Mencipta karya agung 'Preface to the Orchid Pavilion' (兰亭集序), diraikan sebagai karya terhebat menjalankan kaligrafi skrip."
    },
    "dynasties": {
      "es": "Dinastía Jin del Este",
      "pt-BR": "Dinastia Jin Oriental",
      "de": "Östliche Jin-Dynastie",
      "fr": "Dynastie Jin de l'Est",
      "ru": "Восточная династия Цзинь",
      "ko": "동진 왕조",
      "ja": "東晋時代",
      "lo": "ລາຊະວົງຈິນຕາເວັນອອກ",
      "th": "ราชวงศ์จินตะวันออก",
      "ms": "Dinasti Jin Timur"
    }
  },
  {
    "name": "李白",
    "pinyin": "Lǐ Bái",
    "dynasty": "Tang Dynasty",
    "era": "701–762 AD",
    "description": "The 'Immortal Poet' (诗仙) of China, widely regarded as the greatest romantic poet in Chinese literature. His poetry is celebrated for its vivid imagination, Daoist freedom, and natural grace.",
    "achievement": "Composed over 1,000 timeless poems capturing nature, friendship, and spiritual freedom, defining the high Tang literary style.",
    "relatedChars": [
      "诗",
      "月",
      "星",
      "逸",
      "豪"
    ],
    "descriptions": {
      "es": "El 'Poeta Inmortal' (诗仙) de China, ampliamente considerado como el mayor poeta romántico de la literatura china. Su poesía es celebrada por su vívida imaginación, libertad taoísta y gracia natural.",
      "pt-BR": "O 'Poeta Imortal' (诗仙) da China, amplamente considerado o maior poeta romântico da literatura chinesa. Sua poesia é celebrada por sua imaginação vívida, liberdade taoísta e graça natural.",
      "de": "Der „Unsterbliche Dichter“ (诗仙) Chinas, der weithin als der größte romantische Dichter der chinesischen Literatur gilt. Seine Poesie wird für ihre lebhafte Fantasie, daoistische Freiheit und natürliche Anmut gefeiert.",
      "fr": "Le « poète immortel » (诗仙) de Chine, largement considéré comme le plus grand poète romantique de la littérature chinoise. Sa poésie est célèbre pour son imagination débordante, sa liberté taoïste et sa grâce naturelle.",
      "ru": "«Бессмертный поэт» (诗仙) Китая, широко известный как величайший поэт-романтик в китайской литературе. Его поэзия славится своим ярким воображением, даосской свободой и естественной грацией.",
      "ko": "중국의 '불멸의 시인'(诗仙)은 중국 문학사상 가장 위대한 낭만주의 시인으로 널리 알려져 있다. 그의 시는 생생한 상상력, 도교적 자유, 자연스러운 우아함으로 유명합니다.",
      "ja": "中国の「不滅の詩人」（诗仙）は、中国文学の中で最も偉大なロマンチックな詩人として広く認められています。彼の詩は、その鮮やかな想像力、道教の自由、そして自然の優雅さで高く評価されています。",
      "lo": "'ນັກກະວີອະມະຕະ' (诗仙) ຂອງ​ຈີນ​ໄດ້​ຮັບ​ຖື​ວ່າ​ເປັນ​ນັກ​ກະວີ​ທີ່​ດີ​ເດັ່ນ​ທີ່​ສຸດ​ໃນ​ວັນນະຄະດີ​ຈີນ. ບົດກະວີຂອງລາວໄດ້ຖືກສະຫຼອງຍ້ອນຈິນຕະນາການທີ່ສົດໃສ, ເສລີພາບຂອງ Daoist, ແລະພຣະຄຸນທໍາມະຊາດ.",
      "th": "'กวีอมตะ' (诗仙) ของจีน ได้รับการยกย่องอย่างกว้างขวางว่าเป็นกวีโรแมนติกที่ยิ่งใหญ่ที่สุดในวรรณคดีจีน บทกวีของเขาได้รับการยกย่องจากจินตนาการที่สดใส เสรีภาพของลัทธิเต๋า และความสง่างามตามธรรมชาติ",
      "ms": "'Penyair Abadi' (诗仙) China, secara meluas dianggap sebagai penyair romantis terhebat dalam kesusasteraan Cina. Puisinya diraikan kerana imaginasi yang jelas, kebebasan Taois, dan rahmat semula jadi."
    },
    "achievements": {
      "es": "Compuso más de 1.000 poemas atemporales que capturan la naturaleza, la amistad y la libertad espiritual, definiendo el estilo literario alto Tang.",
      "pt-BR": "Compôs mais de 1.000 poemas atemporais capturando a natureza, a amizade e a liberdade espiritual, definindo o alto estilo literário Tang.",
      "de": "Verfasste über 1.000 zeitlose Gedichte, die Natur, Freundschaft und spirituelle Freiheit einfangen und den hohen Tang-Literaturstil definieren.",
      "fr": "Il a composé plus de 1 000 poèmes intemporels capturant la nature, l'amitié et la liberté spirituelle, définissant le style littéraire des Hautes Tang.",
      "ru": "Сочинил более 1000 вневременных стихотворений, отражающих природу, дружбу и духовную свободу, определяющих литературный стиль высокого Тан.",
      "ko": "자연, 우정, 정신적 자유를 담은 1,000편 이상의 시대를 초월한 시를 작곡하여 당나라 문학 스타일을 정의합니다.",
      "ja": "自然、友情、精神的自由を捉えた 1,000 を超える時代を超越した詩を作曲し、盛唐の文学スタイルを定義しました。",
      "lo": "ໄດ້​ປະ​ກອບ​ບົດ​ກະ​ວີ​ທີ່​ບໍ່​ມີ​ເວ​ລາ 1.000 ກວ່າ​ເລື່ອງ​ທີ່​ໄດ້​ດຶງ​ດູດ​ທຳ​ມະ​ຊາດ, ມິດ​ຕະ​ພາບ, ແລະ ອິດ​ສະ​ລະ​ພາບ​ທາງ​ວິນ​ຍານ, ນິ​ຍາມ​ບັນ​ດາ​ຮູບ​ແບບ​ວັນ​ນະ​ຄະ​ດີ Tang.",
      "th": "ประพันธ์บทกวีอมตะกว่า 1,000 บทที่รวบรวมธรรมชาติ มิตรภาพ และอิสรภาพทางจิตวิญญาณ ซึ่งกำหนดรูปแบบวรรณกรรมระดับสูงของ Tang",
      "ms": "Mengarang lebih 1,000 puisi abadi yang merakam alam semula jadi, persahabatan dan kebebasan rohani, mentakrifkan gaya sastera Tang yang tinggi."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "张衡",
    "pinyin": "Zhāng Héng",
    "dynasty": "Eastern Han Dynasty",
    "era": "78–139 AD",
    "description": "A legendary polymath, astronomer, mathematician, and inventor. He made groundbreaking contributions to science, literature, and geography during the Han Dynasty.",
    "achievement": "Invented the world's first seismoscope to detect earthquakes and a water-powered armillary sphere. Cataloged over 2,500 stars.",
    "relatedChars": [
      "智",
      "明",
      "博",
      "星",
      "辰"
    ],
    "descriptions": {
      "es": "Un erudito, astrónomo, matemático e inventor legendario. Hizo contribuciones innovadoras a la ciencia, la literatura y la geografía durante la dinastía Han.",
      "pt-BR": "Um lendário polímata, astrônomo, matemático e inventor. Ele fez contribuições inovadoras para a ciência, literatura e geografia durante a Dinastia Han.",
      "de": "Ein legendärer Universalgelehrter, Astronom, Mathematiker und Erfinder. Während der Han-Dynastie leistete er bahnbrechende Beiträge zu Wissenschaft, Literatur und Geographie.",
      "fr": "Un mathématicien légendaire, astronome, mathématicien et inventeur. Il a apporté des contributions révolutionnaires à la science, à la littérature et à la géographie sous la dynastie Han.",
      "ru": "Легендарный эрудит, астроном, математик и изобретатель. Во времена династии Хань он внес новаторский вклад в науку, литературу и географию.",
      "ko": "전설적인 박식가, 천문학자, 수학자, 발명가. 그는 한 왕조 시대에 과학, 문학, 지리학에 획기적인 공헌을 했습니다.",
      "ja": "伝説的な博学者、天文学者、数学者、発明家。彼は漢の時代に科学、文学、地理に画期的な貢献をしました。",
      "lo": "ເປັນ polymath legendary, ນັກດາລາສາດ, ນັກຄະນິດສາດ, ແລະ inventor. ລາວ​ໄດ້​ມີ​ການ​ປະກອບສ່ວນ​ອັນ​ໃຫຍ່​ຫຼວງ​ຕໍ່​ວິທະຍາສາດ, ວັນນະຄະດີ, ພູມ​ສາດ​ໃນ​ສະ​ໄໝ​ລາຊະວົງ​ຮັນ.",
      "th": "พหูสูต นักดาราศาสตร์ นักคณิตศาสตร์ และนักประดิษฐ์ในตำนาน เขาสร้างผลงานที่ก้าวล้ำในด้านวิทยาศาสตร์ วรรณคดี และภูมิศาสตร์ในสมัยราชวงศ์ฮั่น",
      "ms": "Seorang polimat, ahli astronomi, ahli matematik dan pencipta legenda. Beliau membuat sumbangan terobosan kepada sains, kesusasteraan, dan geografi semasa Dinasti Han."
    },
    "achievements": {
      "es": "Inventó el primer sismoscopio del mundo para detectar terremotos y una esfera armilar impulsada por agua. Catalogadas más de 2.500 estrellas.",
      "pt-BR": "Inventou o primeiro sismoscópio do mundo para detectar terremotos e uma esfera armilar movida a água. Catalogado com mais de 2.500 estrelas.",
      "de": "Erfand das weltweit erste Seismoskop zur Erkennung von Erdbeben und eine wasserbetriebene Armillarsphäre. Über 2.500 Sterne katalogisiert.",
      "fr": "Invention du premier sismoscope au monde pour détecter les tremblements de terre et d'une sphère armillaire alimentée par l'eau. Catalogué plus de 2 500 étoiles.",
      "ru": "Изобрел первый в мире сейсмоскоп для обнаружения землетрясений и армиллярную сферу с приводом от воды. В каталоге более 2500 звезд.",
      "ko": "지진과 수력으로 움직이는 혼천의를 탐지하는 세계 최초의 지진계를 발명했습니다. 2,500개 이상의 별이 분류되어 있습니다.",
      "ja": "世界初の地震を検知する地震計と水力天球儀を発明。 2,500 を超える星をカタログ化。",
      "lo": "ໄດ້ປະດິດເຄື່ອງ seismoscope ເຄື່ອງທຳອິດຂອງໂລກເພື່ອກວດຫາແຜ່ນດິນໄຫວ ແລະ ໜ່ວຍປະກອບອາວຸດຍຸດໂທປະກອນທີ່ຂັບເຄື່ອນດ້ວຍນ້ຳ. ຈັດລາຍການຫຼາຍກວ່າ 2,500 ດາວ.",
      "th": "คิดค้นเครื่องตรวจคลื่นไหวสะเทือนเครื่องแรกของโลกเพื่อตรวจจับแผ่นดินไหวและทรงกลมที่ขับเคลื่อนด้วยพลังน้ำ รวบรวมดาวไว้มากกว่า 2,500 ดวง",
      "ms": "Mencipta seismoskop pertama di dunia untuk mengesan gempa bumi dan sfera tentera berkuasa air. Dikatalogkan lebih 2,500 bintang."
    },
    "dynasties": {
      "es": "Dinastía Han del Este",
      "pt-BR": "Dinastia Han Oriental",
      "de": "Östliche Han-Dynastie",
      "fr": "Dynastie des Han de l'Est",
      "ru": "Восточная династия Хань",
      "ko": "동부 한 왕조",
      "ja": "後漢時代",
      "lo": "ລາຊະວົງ Han ຕາເວັນອອກ",
      "th": "ราชวงศ์ฮั่นตะวันออก",
      "ms": "Dinasti Han Timur"
    }
  },
  {
    "name": "刘邦",
    "pinyin": "Liú Bāng",
    "dynasty": "Han Dynasty",
    "era": "256–195 BC",
    "description": "The founding Emperor of the Han Dynasty (Emperor Gaozu). Born a peasant, he united China through military strategy and diplomatic wisdom, establishing one of China's greatest golden ages.",
    "achievement": "Established the Han Dynasty, which formed the foundational cultural, legal, and ethnic identity of the Chinese people (Han ethnicity).",
    "relatedChars": [
      "强",
      "威",
      "德",
      "安",
      "邦"
    ],
    "descriptions": {
      "es": "El emperador fundador de la dinastía Han (Emperador Gaozu). Nacido como campesino, unió a China a través de la estrategia militar y la sabiduría diplomática, estableciendo una de las mayores épocas doradas de China.",
      "pt-BR": "O Imperador fundador da Dinastia Han (Imperador Gaozu). Nascido camponês, uniu a China através da estratégia militar e da sabedoria diplomática, estabelecendo uma das maiores idades de ouro da China.",
      "de": "Der Gründungskaiser der Han-Dynastie (Kaiser Gaozu). Als Bauer geboren, vereinte er China durch militärische Strategie und diplomatische Weisheit und begründete damit eines der größten goldenen Zeitalter Chinas.",
      "fr": "L'empereur fondateur de la dynastie Han (empereur Gaozu). Né paysan, il a uni la Chine grâce à la stratégie militaire et à la sagesse diplomatique, établissant ainsi l'un des plus grands âges d'or de la Chine.",
      "ru": "Император-основатель династии Хань (император Гаозу). Рожденный крестьянином, он объединил Китай посредством военной стратегии и дипломатической мудрости, положив начало одному из величайших золотых веков Китая.",
      "ko": "한나라의 시조 황제(고주황제). 농민으로 태어난 그는 군사전략과 외교적 지혜로 중국을 통일하여 중국 최고의 황금시대를 열었습니다.",
      "ja": "漢王朝の始祖皇帝（高祖皇帝）。彼は農民として生まれ、軍事戦略と外交的知恵によって中国を統一し、中国の偉大な黄金時代の一つを築きました。",
      "lo": "​ເຈົ້າ​ຈັກ​ກະ​ພັດ​ຜູ້​ກໍ່​ຕັ້ງ​ຂອງ​ລາ​ຊະ​ວົງ Han (Emperor Gaozu​)​. ເກີດ​ມາ​ເປັນ​ຊາວ​ກະ​ສິ​ກອນ​, ທ່ານ​ສາ​ມັກ​ຄີ​ຈີນ​ໂດຍ​ຜ່ານ​ຍຸດ​ທະ​ສາດ​ການ​ທະ​ຫານ​ແລະ​ປັນ​ຍາ​ທາງ​ການ​ທູດ​, ການ​ສ້າງ​ຕັ້ງ​ຫນຶ່ງ​ໃນ​ຍຸກ​ທອງ​ທີ່​ຍິ່ງ​ໃຫຍ່​ຂອງ​ຈີນ​.",
      "th": "จักรพรรดิผู้สถาปนาราชวงศ์ฮั่น (จักรพรรดิเกาซู) เขาเกิดเป็นชาวนา เขารวมจีนเป็นหนึ่งเดียวด้วยยุทธศาสตร์ทางการทหารและภูมิปัญญาทางการทูต ถือเป็นการสถาปนาหนึ่งในยุคทองที่ยิ่งใหญ่ที่สุดของจีน",
      "ms": "Maharaja pengasas Dinasti Han (Maharaja Gaozu). Dilahirkan sebagai petani, beliau menyatukan China melalui strategi ketenteraan dan kebijaksanaan diplomatik, mewujudkan salah satu zaman keemasan terbesar China."
    },
    "achievements": {
      "es": "Estableció la dinastía Han, que formó la identidad cultural, jurídica y étnica fundamental del pueblo chino (etnia Han).",
      "pt-BR": "Estabeleceu a Dinastia Han, que formou a identidade cultural, jurídica e étnica fundamental do povo chinês (etnia Han).",
      "de": "Gründung der Han-Dynastie, die die grundlegende kulturelle, rechtliche und ethnische Identität des chinesischen Volkes (Han-Ethnie) bildete.",
      "fr": "Création de la dynastie Han, qui a formé l’identité culturelle, juridique et ethnique fondamentale du peuple chinois (ethnie Han).",
      "ru": "Основана династия Хань, которая сформировала основополагающую культурную, правовую и этническую идентичность китайского народа (ханьская национальность).",
      "ko": "한족(한족)의 근본적인 문화적, 법적, 민족적 정체성을 형성한 한 왕조를 세웠습니다.",
      "ja": "漢王朝を樹立し、中国人（漢民族）の文化的、法的、民族的アイデンティティの基礎を形成しました。",
      "lo": "​ໄດ້​ສ້າງ​ຕັ້ງ​ລາຊະວົງ​ຮັນ, ​ໄດ້​ສ້າງ​ພື້ນຖານ​ວັດທະນະທຳ, ກົດໝາຍ, ​ເອກະລັກ​ຊົນ​ເຜົ່າ​ຂອງ​ຊາວ​ຈີນ (ຊົນ​ເຜົ່າ​ຮັນ).",
      "th": "ก่อตั้งราชวงศ์ฮั่น ซึ่งก่อให้เกิดรากฐานทางวัฒนธรรม กฎหมาย และอัตลักษณ์ทางชาติพันธุ์ของชาวจีน (ชาติพันธุ์ฮั่น)",
      "ms": "Menubuhkan Dinasti Han, yang membentuk identiti asas budaya, undang-undang, dan etnik orang Cina (etnik Han)."
    },
    "dynasties": {
      "es": "Dinastía Han",
      "pt-BR": "Dinastia Han",
      "de": "Han-Dynastie",
      "fr": "Dynastie Han",
      "ru": "Династия Хань",
      "ko": "한나라",
      "ja": "漢の時代",
      "lo": "ລາຊະວົງ Han",
      "th": "ราชวงศ์ฮั่น",
      "ms": "Dinasti Han"
    }
  },
  {
    "name": "陈寿",
    "pinyin": "Chén Shòu",
    "dynasty": "Western Jin Dynasty",
    "era": "233–297 AD",
    "description": "A distinguished historian who wrote the monumental historical record of the Three Kingdoms period, celebrated for his objective and vivid biographical storytelling.",
    "achievement": "Authored the 'Records of the Three Kingdoms' (三国志), the primary historical text defining the heroes, strategists, and events of the era.",
    "relatedChars": [
      "文",
      "志",
      "实",
      "博",
      "信"
    ],
    "descriptions": {
      "es": "Un distinguido historiador que escribió el monumental registro histórico del período de los Tres Reinos, célebre por su narración biográfica objetiva y vívida.",
      "pt-BR": "Um ilustre historiador que escreveu o registro histórico monumental do período dos Três Reinos, celebrado por sua narrativa biográfica objetiva e vívida.",
      "de": "Ein angesehener Historiker, der die monumentale historische Aufzeichnung der Zeit der Drei Königreiche verfasst hat und für seine objektive und lebendige biografische Erzählung gefeiert wird.",
      "fr": "Un éminent historien qui a écrit le récit historique monumental de la période des Trois Royaumes, célèbre pour sa narration biographique objective et vivante.",
      "ru": "Выдающийся историк, написавший монументальный исторический отчет периода Троецарствия, известный своим объективным и ярким биографическим повествованием.",
      "ko": "객관적이고 생생한 전기적 이야기로 평가받는 삼국시대의 기념비적인 역사서를 쓴 저명한 역사가.",
      "ja": "三国時代の記念碑的な歴史記録を著した著名な歴史家であり、その客観的で鮮やかな伝記物語で知られています。",
      "lo": "ນັກປະຫວັດສາດທີ່ມີຊື່ສຽງທີ່ຂຽນບັນທຶກປະຫວັດສາດອັນໃຫຍ່ຫຼວງຂອງຍຸກສາມອານາຈັກ, ໄດ້ສະຫລອງສໍາລັບຈຸດປະສົງແລະການເລົ່າເລື່ອງຊີວະປະວັດທີ່ມີຊີວິດຊີວາຂອງລາວ.",
      "th": "นักประวัติศาสตร์ผู้มีชื่อเสียงผู้เขียนบันทึกประวัติศาสตร์อันยิ่งใหญ่ของยุคสามก๊ก ได้รับการยกย่องจากวัตถุประสงค์และการเล่าเรื่องชีวประวัติที่มีชีวิตชีวา",
      "ms": "Seorang ahli sejarah terkenal yang menulis rekod sejarah monumental zaman Tiga Kerajaan, diraikan kerana penceritaan biografinya yang objektif dan jelas."
    },
    "achievements": {
      "es": "Fue autor de los 'Registros de los Tres Reinos' (三国志), el principal texto histórico que define a los héroes, estrategas y acontecimientos de la época.",
      "pt-BR": "Foi o autor dos 'Registros dos Três Reinos' (三国志), o principal texto histórico que define os heróis, estrategistas e eventos da época.",
      "de": "Verfasste die „Aufzeichnungen der drei Königreiche“ (三国志), den wichtigsten historischen Text, der die Helden, Strategen und Ereignisse dieser Ära definiert.",
      "fr": "Il est l'auteur des « Archives des Trois Royaumes » (三国志), le principal texte historique définissant les héros, les stratèges et les événements de l'époque.",
      "ru": "Автор «Записей трех королевств» (三国志), основного исторического текста, определяющего героев, стратегов и события той эпохи.",
      "ko": "삼국지(三國志)는 당대의 영웅, 전략가, 사건을 정의하는 주요 역사서입니다.",
      "ja": "当時の英雄、戦略家、出来事を定義する主要な歴史書である「三国志」を執筆。",
      "lo": "ຂຽນ 'ບັນທຶກຂອງສາມອານາຈັກ' (三国志), ຂໍ້ຄວາມປະຫວັດສາດຕົ້ນຕໍທີ່ກໍານົດວິລະຊົນ, ນັກຍຸດທະສາດ, ແລະເຫດການຂອງຍຸກ.",
      "th": "ประพันธ์ 'บันทึกของสามก๊ก' (三志) ซึ่งเป็นข้อความทางประวัติศาสตร์เบื้องต้นที่นิยามวีรบุรุษ นักยุทธศาสตร์ และเหตุการณ์ต่างๆ ในยุคนั้น",
      "ms": "Mengarang 'Rekod Tiga Kerajaan' (三国志), teks sejarah utama yang mentakrifkan wira, ahli strategi dan peristiwa pada era itu."
    },
    "dynasties": {
      "es": "Dinastía Jin Occidental",
      "pt-BR": "Dinastia Jin Ocidental",
      "de": "Westliche Jin-Dynastie",
      "fr": "Dynastie Jin occidentale",
      "ru": "Западная династия Цзинь",
      "ko": "서진 왕조",
      "ja": "西晋時代",
      "lo": "ລາຊະວົງ Jin ຕາ​ເວັນ​ຕົກ​",
      "th": "ราชวงศ์จินตะวันตก",
      "ms": "Dinasti Jin Barat"
    }
  },
  {
    "name": "杨万里",
    "pinyin": "Yáng Wàn Lǐ",
    "dynasty": "Song Dynasty",
    "era": "1127–1206 AD",
    "description": "One of the 'Four Masters of Southern Song Poetry,' renowned for his fresh, natural, and highly observant poetry describing nature, ponds, and summer flowers.",
    "achievement": "Created the 'Chengzhai Style' of poetry, writing over 4,000 poems celebrating landscapes, lotuses, and rustic rural life.",
    "relatedChars": [
      "诗",
      "清",
      "和",
      "林",
      "荷"
    ],
    "descriptions": {
      "es": "Uno de los 'Cuatro Maestros de la Poesía de la Canción del Sur', conocido por su poesía fresca, natural y muy observadora que describe la naturaleza, los estanques y las flores de verano.",
      "pt-BR": "Um dos 'Quatro Mestres da Poesia Cantante do Sul', conhecido por sua poesia fresca, natural e altamente observadora que descreve a natureza, lagos e flores do verão.",
      "de": "Einer der „Vier Meister der südlichen Liedpoesie“, bekannt für seine frischen, natürlichen und äußerst aufmerksamen Gedichte, in denen er Natur, Teiche und Sommerblumen beschreibt.",
      "fr": "L'un des « quatre maîtres de la poésie des chansons du Sud », réputé pour sa poésie fraîche, naturelle et très observatrice décrivant la nature, les étangs et les fleurs d'été.",
      "ru": "Один из «четырех мастеров поэзии южной песни», известный своими свежими, естественными и очень наблюдательными стихами, описывающими природу, пруды и летние цветы.",
      "ko": "자연과 연못, 여름꽃을 묘사한 신선하고 자연스러우며 관찰력이 뛰어난 시로 유명한 '남송사시가' 중 한 명입니다.",
      "ja": "自然、池、夏の花を詠んだ清新で自然で観察力の高い詩で知られる「南宋四大巨匠」の一人。",
      "lo": "ຫນຶ່ງໃນ 'ສີ່ເຈົ້າຂອງບົດກະວີເພງພາກໃຕ້', ມີຊື່ສຽງສໍາລັບບົດກະວີສົດ, ທໍາມະຊາດ, ແລະສັງເກດການຂອງລາວທີ່ພັນລະນາເຖິງທໍາມະຊາດ, ຫນອງ, ແລະດອກໄມ້ໃນລະດູຮ້ອນ.",
      "th": "หนึ่งใน 'สี่ปรมาจารย์แห่งบทกวีเพลงภาคใต้' มีชื่อเสียงจากบทกวีที่สดใหม่ เป็นธรรมชาติ และช่างสังเกตอย่างมาก โดยบรรยายถึงธรรมชาติ สระน้ำ และดอกไม้ในฤดูร้อน",
      "ms": "Salah satu daripada 'Empat Sarjana Puisi Lagu Selatan,' yang terkenal dengan puisinya yang segar, semula jadi dan sangat memerhati yang menggambarkan alam semula jadi, kolam dan bunga musim panas."
    },
    "achievements": {
      "es": "Creó el \"estilo Chengzhai\" de poesía y escribió más de 4.000 poemas que celebran los paisajes, los lotos y la vida rural rústica.",
      "pt-BR": "Criou o 'Estilo Chengzhai' de poesia, escrevendo mais de 4.000 poemas celebrando paisagens, lótus e a vida rural rústica.",
      "de": "Er schuf den „Chengzhai-Stil“ der Poesie und schrieb über 4.000 Gedichte, in denen er Landschaften, Lotusblumen und das rustikale Landleben feierte.",
      "fr": "Il a créé le « style Chengzhai » de poésie, en écrivant plus de 4 000 poèmes célébrant les paysages, les lotus et la vie rurale rustique.",
      "ru": "Создал «стиль Чэнчжай» в поэзии, написав более 4000 стихотворений, воспевающих пейзажи, лотосы и деревенскую сельскую жизнь.",
      "ko": "풍경, 연꽃, 소박한 농촌 생활을 찬양하는 4,000편 이상의 시를 써서 'Chengzhai 스타일' 시를 창안했습니다.",
      "ja": "「城寨スタイル」の詩を創作し、風景、蓮、素朴な田舎の生活を称賛する詩を 4,000 篇以上書きました。",
      "lo": "​ໄດ້​ສ້າງ​ບົດ​ກະວີ 'ແບບ​ເສິງ​ໄຊ', ຂຽນ​ບົດ​ກະວີ​ກວ່າ 4.000 ບົດ​ທີ່​ສະ​ເຫຼີ​ມສະຫຼອງ​ພູມ​ສັນຖານ, ດອກ​ໄມ້, ​ແລະ​ຊີວິດ​ຊົນນະບົດ​ທີ່​ເປັນ​ລະບຽບ​ຮຽບຮ້ອຍ.",
      "th": "สร้างบทกวี 'Chengzhai Style' โดยเขียนบทกวีมากกว่า 4,000 บทเพื่อเฉลิมฉลองทิวทัศน์ ดอกบัว และชีวิตชนบทในชนบท",
      "ms": "Mencipta puisi 'Gaya Chengzhai', menulis lebih 4,000 puisi meraikan landskap, teratai dan kehidupan luar bandar."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "赵匡胤",
    "pinyin": "Zhào Kuāng Yìn",
    "dynasty": "Song Dynasty",
    "era": "927–976 AD",
    "description": "The founding Emperor of the Song Dynasty (Emperor Taizu), who ended the chaos of the Five Dynasties and initiated a grand era of culture, education, and civilian governance.",
    "achievement": "Reunified China, centralized military command peacefully over wine, and established policies prioritizing scholars and civil examinations.",
    "relatedChars": [
      "武",
      "盛",
      "文",
      "和",
      "昌"
    ],
    "descriptions": {
      "es": "El emperador fundador de la dinastía Song (Emperador Taizu), que puso fin al caos de las Cinco Dinastías e inició una gran era de cultura, educación y gobierno civil.",
      "pt-BR": "O Imperador fundador da Dinastia Song (Imperador Taizu), que pôs fim ao caos das Cinco Dinastias e iniciou uma grande era de cultura, educação e governança civil.",
      "de": "Der Gründungskaiser der Song-Dynastie (Kaiser Taizu), der das Chaos der fünf Dynastien beendete und eine große Ära der Kultur, Bildung und zivilen Regierungsführung einleitete.",
      "fr": "L'empereur fondateur de la dynastie Song (empereur Taizu), qui a mis fin au chaos des Cinq Dynasties et a lancé une grande ère de culture, d'éducation et de gouvernance civile.",
      "ru": "Император-основатель династии Сун (император Тайцзу), положивший конец хаосу Пяти династий и положивший начало великой эпохе культуры, образования и гражданского управления.",
      "ko": "오대(五代)의 혼란을 종식시키고 문화, 교육, 문민 통치의 대시대를 연 송나라의 시조 황제(다이즈 황제).",
      "ja": "五王朝の混乱を終わらせ、文化、教育、民政の壮大な時代を切り開いた宋の建国の皇帝（太祖）。",
      "lo": "ຈັກກະພັດຜູ້ກໍ່ຕັ້ງຂອງລາຊະວົງ Song (Emperor Taizu), ຜູ້ທີ່ສິ້ນສຸດຄວາມວຸ່ນວາຍຂອງຫ້າລາຊະວົງ ແລະໄດ້ລິເລີ່ມຍຸກວັດທະນະທໍາ, ການສຶກສາ, ແລະການປົກຄອງຂອງພົນລະເຮືອນ.",
      "th": "จักรพรรดิผู้สถาปนาแห่งราชวงศ์ซ่ง (จักรพรรดิไทซู) ผู้ทรงยุติความสับสนวุ่นวายของห้าราชวงศ์ และทรงริเริ่มยุคอันยิ่งใหญ่แห่งวัฒนธรรม การศึกษา และการปกครองของพลเรือน",
      "ms": "Maharaja pengasas Dinasti Song (Maharaja Taizu), yang menamatkan kekacauan Lima Dinasti dan memulakan era besar budaya, pendidikan, dan tadbir urus awam."
    },
    "achievements": {
      "es": "China reunificada, mando militar centralizado pacíficamente sobre el vino y políticas establecidas que priorizan los exámenes académicos y civiles.",
      "pt-BR": "China reunificada, comando militar centralizado pacificamente sobre o vinho e políticas estabelecidas que priorizam acadêmicos e exames civis.",
      "de": "Das wiedervereinigte China, die friedliche Zentralisierung des Militärkommandos über den Wein und die Festlegung von Richtlinien, die Gelehrten und zivilen Prüfungen Vorrang einräumen.",
      "fr": "La Chine réunifiée, a centralisé le commandement militaire pacifiquement sur le vin et a établi des politiques donnant la priorité aux universitaires et aux examens civils.",
      "ru": "Воссоединенный Китай, мирное централизованное военное командование над вином и установление политики, отдающей приоритет ученым и гражданским экзаменам.",
      "ko": "중국을 통일하고, 와인에 대한 군사 지휘권을 평화적으로 중앙 집중화했으며, 학자와 공무원 시험을 우선시하는 정책을 수립했습니다.",
      "ja": "中国を統一し、軍事指揮を平和的にワインに集中させ、学者と科挙を優先する政策を確立した。",
      "lo": "ຈີນ​ໄດ້​ເຕົ້າ​ໂຮມ​ກັນ​ຄືນ​ໃໝ່, ຄວບ​ຄຸມ​ການ​ບັນຊາ​ການ​ທາງ​ການ​ທະຫານ​ໂດຍ​ສັນຕິ​ກ່ຽວ​ກັບ​ເຫຼົ້າ​ແວງ, ​ແລະ​ສ້າງ​ນະ​ໂຍບາຍ​ໃຫ້​ບຸລິມະສິດ​ແກ່​ນັກ​ວິຊາ​ການ​ແລະ​ການ​ກວດກາ​ພົນລະ​ເຮືອນ.",
      "th": "รวมจีนเข้าด้วยกัน รวมศูนย์บัญชาการทหารอย่างสันติเหนือไวน์ และกำหนดนโยบายที่ให้ความสำคัญกับนักวิชาการและการสอบราชการ",
      "ms": "Menyatukan semula China, memusatkan perintah tentera secara aman ke atas wain, dan menetapkan dasar yang mengutamakan sarjana dan peperiksaan awam."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "黄庭坚",
    "pinyin": "Huáng Tíng Jiān",
    "dynasty": "Song Dynasty",
    "era": "1045–1105 AD",
    "description": "A celebrated Song Dynasty poet, calligrapher, and writer. One of the 'Four Masters of the Song Dynasty' in calligraphy, famous for his wild and rhythmic brushstrokes.",
    "achievement": "Founded the Jiangxi School of Poetry and created monumental calligraphy works praised for their structure, strength, and poetic flow.",
    "relatedChars": [
      "书",
      "雅",
      "琴",
      "逸",
      "韵"
    ],
    "descriptions": {
      "es": "Célebre poeta, calígrafo y escritor de la dinastía Song. Uno de los 'Cuatro Maestros de la Dinastía Song' en caligrafía, famoso por sus pinceladas salvajes y rítmicas.",
      "pt-BR": "Um célebre poeta, calígrafo e escritor da Dinastia Song. Um dos 'Quatro Mestres da Dinastia Song' na caligrafia, famoso pelas suas pinceladas selvagens e rítmicas.",
      "de": "Ein gefeierter Dichter, Kalligraph und Schriftsteller der Song-Dynastie. Einer der „Vier Meister der Song-Dynastie“ der Kalligraphie, berühmt für seine wilden und rhythmischen Pinselstriche.",
      "fr": "Célèbre poète, calligraphe et écrivain de la dynastie Song. L'un des « Quatre maîtres de la dynastie Song » en calligraphie, célèbre pour ses coups de pinceau sauvages et rythmés.",
      "ru": "Знаменитый поэт, каллиграф и писатель династии Сун. Один из «четырех мастеров каллиграфии династии Сун», известный своими дикими и ритмичными мазками.",
      "ko": "송나라의 유명한 시인, 서예가, 작가. 거칠고 리드미컬한 붓놀림으로 유명한 '송나라 서예사사' 중 한 명.",
      "ja": "宋代の著名な詩人、書家、作家。書道の「宋四大家」の一人で、奔放でリズミカルな筆致で有名。",
      "lo": "ນັກກະວີ, ນັກຂຽນອັກສອນ, ແລະນັກຂຽນທີ່ມີຊື່ສຽງຂອງລາຊະວົງ Song. ຫນຶ່ງໃນ 'ສີ່ແມ່ບົດຂອງລາຊະວົງ Song' ໃນການພິມຕົວຂຽນ, ມີຊື່ສຽງສໍາລັບການ brushstrokes ທໍາມະຊາດແລະຈັງຫວະຂອງລາວ.",
      "th": "กวี นักอักษรวิจิตร และนักเขียนชื่อดังแห่งราชวงศ์ซ่ง หนึ่งใน 'สี่ปรมาจารย์แห่งราชวงศ์ซ่ง' ในด้านการเขียนพู่กัน ซึ่งมีชื่อเสียงจากฝีแปรงที่ดุร้ายและเป็นจังหวะ",
      "ms": "Seorang penyair, ahli kaligrafi dan penulis Dinasti Song yang terkenal. Salah seorang daripada 'Empat Sarjana Dinasti Song' dalam seni khat, terkenal dengan sapuan berusnya yang liar dan berirama."
    },
    "achievements": {
      "es": "Fundó la Escuela de Poesía de Jiangxi y creó obras de caligrafía monumentales elogiadas por su estructura, fuerza y ​​flujo poético.",
      "pt-BR": "Fundou a Escola de Poesia de Jiangxi e criou obras monumentais de caligrafia elogiadas pela sua estrutura, força e fluxo poético.",
      "de": "Er gründete die Jiangxi School of Poetry und schuf monumentale Kalligraphiewerke, die für ihre Struktur, Stärke und ihren poetischen Fluss gelobt wurden.",
      "fr": "Fonde l'école de poésie du Jiangxi et crée des œuvres calligraphiques monumentales louées pour leur structure, leur force et leur flux poétique.",
      "ru": "Основал Школу поэзии Цзянси и создал монументальные каллиграфические произведения, получившие высокую оценку за структуру, силу и поэтический поток.",
      "ko": "장시 시 학교(Jiangxi School of Poetry)를 설립하고 구조, 힘, 시적 흐름으로 칭찬받는 기념비적인 서예 작품을 만들었습니다.",
      "ja": "江西詩学校を創設し、その構造、力強さ、詩の流れが称賛される記念碑的な書道作品を創作しました。",
      "lo": "ໄດ້​ສ້າງ​ຕັ້ງ​ໂຮງ​ຮຽນ​ບົດ​ກະ​ວີ Jiangxi ແລະ​ສ້າງ​ການ​ຂຽນ​ຕົວ​ຫນັງ​ສື​ທີ່​ສູງ​ສົ່ງ​ທີ່​ຍົກ​ຍ້ອງ​ສໍາ​ລັບ​ໂຄງ​ປະ​ກອບ​ການ​, ຄວາມ​ເຂັ້ມ​ແຂງ​, ແລະ​ການ​ໄຫຼ​ຂອງ poetic ຂອງ​ເຂົາ​ເຈົ້າ​.",
      "th": "ก่อตั้งโรงเรียนกวีนิพนธ์ Jiangxi และสร้างผลงานอักษรวิจิตรที่ยิ่งใหญ่ซึ่งได้รับการยกย่องจากโครงสร้าง ความแข็งแกร่ง และความลื่นไหลของบทกวี",
      "ms": "Mengasaskan Sekolah Puisi Jiangxi dan mencipta karya kaligrafi monumental yang dipuji kerana struktur, kekuatan dan aliran puitisnya."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "周敦颐",
    "pinyin": "Zhōu Dūn Yí",
    "dynasty": "Song Dynasty",
    "era": "1017–1073 AD",
    "description": "A pioneering Neo-Confucian philosopher and cosmologist. He integrated Daoist concepts with Confucian ethics, famously praising the lotus flower as a symbol of gentlemanly integrity.",
    "achievement": "Authored the 'Taiji Tushuo' (Explanation of the Taiji Diagram) and the beloved literary essay 'On Love for the Lotus' (爱莲说).",
    "relatedChars": [
      "理",
      "洁",
      "和",
      "德",
      "莲"
    ],
    "descriptions": {
      "es": "Un filósofo y cosmólogo neoconfuciano pionero. Integró conceptos taoístas con la ética confuciana, alabando la flor de loto como símbolo de integridad caballerosa.",
      "pt-BR": "Um filósofo e cosmólogo neoconfucionista pioneiro. Ele integrou conceitos taoístas com a ética confucionista, elogiando a flor de lótus como um símbolo de integridade cavalheiresca.",
      "de": "Ein wegweisender neokonfuzianischer Philosoph und Kosmologe. Er verband daoistische Konzepte mit der konfuzianischen Ethik und lobte die Lotusblume als Symbol für die Integrität eines Gentlemans.",
      "fr": "Philosophe et cosmologue néo-confucéen pionnier. Il a intégré les concepts taoïstes à l'éthique confucéenne, faisant l'éloge de la fleur de lotus comme symbole d'intégrité gentleman.",
      "ru": "Выдающийся неоконфуцианский философ и космолог. Он объединил даосские концепции с конфуцианской этикой, восхваляя цветок лотоса как символ джентльменской честности.",
      "ko": "선구적인 성리학 철학자이자 우주론자. 그는 도교 개념을 유교 윤리와 통합했으며, 연꽃을 신사적 성실의 상징으로 찬양한 것으로 유명합니다.",
      "ja": "先駆的な朱子学哲学者であり宇宙学者。彼は道教の概念と儒教の倫理を統合し、紳士的な誠実さの象徴として蓮の花を賞賛したのは有名です。",
      "lo": "ເປັນນັກປັດຊະຍາ Neo-Confucian ຜູ້ບຸກເບີກ ແລະນັກວິທະຍາສາດໂລກ. ລາວໄດ້ລວມເອົາແນວຄວາມຄິດຂອງ Daoist ກັບຈັນຍາບັນຂອງຂົງຈື້, ຊົມເຊີຍດອກກຸຫຼາບທີ່ມີຊື່ສຽງວ່າເປັນສັນຍາລັກຂອງຄວາມສັດຊື່ຂອງຜູ້ຊາຍ.",
      "th": "นักปรัชญาและนักจักรวาลวิทยายุคนีโอ-ขงจื๊อผู้บุกเบิก เขาผสมผสานแนวคิด Daoist เข้ากับจริยธรรมของลัทธิขงจื้อ โดยยกย่องดอกบัวว่าเป็นสัญลักษณ์ของความซื่อสัตย์สุจริตของสุภาพบุรุษ",
      "ms": "Seorang ahli falsafah dan kosmologi Neo-Confucian perintis. Dia menyepadukan konsep Taois dengan etika Confucian, yang terkenal memuji bunga teratai sebagai simbol integriti budiman."
    },
    "achievements": {
      "es": "Fue autor del 'Taiji Tushuo' (Explicación del diagrama de Taiji) y del querido ensayo literario 'Sobre el amor por el loto' (爱莲说).",
      "pt-BR": "É autor de 'Taiji Tushuo' (Explicação do Diagrama de Taiji) e do adorado ensaio literário 'Sobre o Amor pelo Lótus' (爱莲说).",
      "de": "Autor des „Taiji Tushuo“ (Erklärung des Taiji-Diagramms) und des beliebten literarischen Essays „Über die Liebe zum Lotus“ (爱莲说).",
      "fr": "Il est l'auteur du « Taiji Tushuo » (Explication du diagramme du Taiji) et de l'essai littéraire bien-aimé « Sur l'amour du lotus » (爱莲说).",
      "ru": "Автор «Тайцзи Тушуо» (Объяснение диаграммы Тайцзи) и всеми любимого литературного эссе «О любви к лотосу» (爱莲说).",
      "ko": "'태극도의 설명'과 사랑받는 문학 에세이 '연꽃에 대한 사랑'(爱莲说)을 저술했습니다.",
      "ja": "「Taiji Tushuo」（太極図の説明）と人気の文学エッセイ「On Love for the Lotus」（愛し莲说）の著者。",
      "lo": "ຜູ້ຂຽນ 'Taiji Tushuo' (ຄໍາອະທິບາຍຂອງ Taiji Diagram) ແລະ essay ວັນນະຄະດີທີ່ຮັກແພງ 'On Love for the Lotus' (爱莲说).",
      "th": "ประพันธ์ 'Taiji Tushuo' (คำอธิบายของ Taiji Diagram) และวรรณกรรมยอดนิยม 'On Love for the Lotus' (爱莲说)",
      "ms": "Mengarang 'Taiji Tushuo' (Penjelasan Rajah Taiji) dan esei sastera yang digemari 'Tentang Cinta Teratai' (爱莲说)."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "吴承恩",
    "pinyin": "Wú Chéng Ēn",
    "dynasty": "Ming Dynasty",
    "era": "1501–1582 AD",
    "description": "A legendary Ming Dynasty novelist and poet, widely recognized as the author of 'Journey to the West,' one of the Four Great Classical Novels of Chinese literature.",
    "achievement": "Wrote 'Journey to the West' (西游记), creating the iconic, rebellious, and powerful figure of Sun Wukong (The Monkey King).",
    "relatedChars": [
      "文",
      "奇",
      "梦",
      "思",
      "悟"
    ],
    "descriptions": {
      "es": "Novelista y poeta legendario de la dinastía Ming, ampliamente reconocido como autor de 'Viaje al Oeste', una de las cuatro grandes novelas clásicas de la literatura china.",
      "pt-BR": "Lendário romancista e poeta da Dinastia Ming, amplamente reconhecido como o autor de 'Jornada ao Ocidente', um dos Quatro Grandes Romances Clássicos da literatura chinesa.",
      "de": "Ein legendärer Romanautor und Dichter aus der Ming-Dynastie, weithin bekannt als Autor von „Reise in den Westen“, einem der vier großen klassischen Romane der chinesischen Literatur.",
      "fr": "Romancier et poète légendaire de la dynastie Ming, largement reconnu comme l'auteur de « Voyage vers l'Ouest », l'un des quatre grands romans classiques de la littérature chinoise.",
      "ru": "Легендарный писатель и поэт времен династии Мин, широко известный как автор «Путешествия на Запад», одного из четырех великих классических романов китайской литературы.",
      "ko": "중국 4대 고전소설 중 하나인 '서유기'의 작가로 널리 알려진 명나라의 전설적인 소설가이자 시인.",
      "ja": "明代の伝説的な小説家、詩人であり、中国文学の四大古典小説の一つである「西遊記」の作者として広く知られています。",
      "lo": "ນັກປະພັນແລະນັກກະວີທີ່ມີຊື່ສຽງຂອງລາຊະວົງມິງ, ໄດ້ຮັບການຍອມຮັບຢ່າງກວ້າງຂວາງວ່າເປັນຜູ້ຂຽນຂອງ 'ການເດີນທາງກັບຕາເວັນຕົກ', ຫນຶ່ງໃນສີ່ນະວະນິຍາຍຄລາສສິກທີ່ຍິ່ງໃຫຍ່ຂອງວັນນະຄະດີຈີນ.",
      "th": "นักประพันธ์และกวีในตำนานของราชวงศ์หมิง ได้รับการยอมรับอย่างกว้างขวางว่าเป็นผู้แต่ง 'Journey to the West' ซึ่งเป็นหนึ่งในสี่นวนิยายคลาสสิกที่ยิ่งใหญ่ของวรรณคดีจีน",
      "ms": "Seorang novelis dan penyair legenda Dinasti Ming, diiktiraf secara meluas sebagai pengarang 'Journey to the West,' salah satu daripada Empat Novel Klasik Besar kesusasteraan Cina."
    },
    "achievements": {
      "es": "Escribió 'Viaje al Oeste' (西游记), creando la figura icónica, rebelde y poderosa de Sun Wukong (El Rey Mono).",
      "pt-BR": "Escreveu 'Journey to the West' (西游记), criando a figura icônica, rebelde e poderosa de Sun Wukong (O Rei Macaco).",
      "de": "Schrieb „Reise in den Westen“ (西游记) und schuf die ikonische, rebellische und mächtige Figur von Sun Wukong (Der Affenkönig).",
      "fr": "A écrit « Voyage vers l'Ouest » (西游记), créant ainsi la figure emblématique, rebelle et puissante de Sun Wukong (Le Roi Singe).",
      "ru": "Написал «Путешествие на Запад» (西游记), создав культовую, мятежную и могущественную фигуру Сунь Укуна (Короля обезьян).",
      "ko": "'서유기(西游记)'를 집필하여 손오공(손오공)의 상징적이고 반항적이며 강력한 인물을 창조했습니다.",
      "ja": "「西遊記」（西游记）を執筆し、孫悟空（孫悟空）の象徴的で反抗的で強力な人物を生み出しました。",
      "lo": "ຂຽນ 'Journey to the West' (西游记), ສ້າງຮູບສັນຍາລັກ, ກະບົດ, ແລະມີອໍານາດຂອງ Sun Wukong (ກະສັດລີງ).",
      "th": "เขียนบท 'Journey to the West' (西游记) เพื่อสร้างร่างที่มีเอกลักษณ์ กบฏ และทรงพลังของซุนหงอคง (ราชาวานร)",
      "ms": "Menulis 'Journey to the West' (西游记), mencipta tokoh ikonik, memberontak dan berkuasa Sun Wukong (Raja Monyet)."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "徐霞客",
    "pinyin": "Xú Xiá Kè",
    "dynasty": "Ming Dynasty",
    "era": "1587–1641 AD",
    "description": "A pioneering geographer, travel writer, and explorer who spent 30 years traveling across China on foot, documenting caves, rivers, and mountains.",
    "achievement": "Authored 'The Travel Diaries of Xu Xiake' (徐霞客游记), containing the world's earliest scientific observations on karst landforms.",
    "relatedChars": [
      "远",
      "山",
      "川",
      "博",
      "毅"
    ],
    "descriptions": {
      "es": "Geógrafo, escritor de viajes y explorador pionero que pasó 30 años viajando a pie por China, documentando cuevas, ríos y montañas.",
      "pt-BR": "Geógrafo pioneiro, escritor de viagens e explorador que passou 30 anos viajando pela China a pé, documentando cavernas, rios e montanhas.",
      "de": "Ein wegweisender Geograph, Reiseschriftsteller und Entdecker, der 30 Jahre lang zu Fuß durch China reiste und Höhlen, Flüsse und Berge dokumentierte.",
      "fr": "Géographe, écrivain voyageur et explorateur pionnier qui a passé 30 ans à parcourir la Chine à pied, documentant les grottes, les rivières et les montagnes.",
      "ru": "Географ-новатор, писатель-путешественник и исследователь, который провел 30 лет, путешествуя пешком по Китаю, документируя пещеры, реки и горы.",
      "ko": "30년 동안 도보로 중국 전역을 여행하며 동굴, 강, 산을 기록한 선구적인 지리학자, 여행 작가, 탐험가입니다.",
      "ja": "30 年間にわたり中国全土を徒歩で旅し、洞窟、川、山々を記録した先駆的な地理学者、旅行作家、探検家。",
      "lo": "ນັກພູມສາດຜູ້ບຸກເບີກ, ນັກຂຽນການເດີນທາງ, ແລະນັກສໍາຫຼວດຜູ້ທີ່ໃຊ້ເວລາ 30 ປີໃນການເດີນທາງຂ້າມປະເທດຈີນດ້ວຍຕີນ, ບັນທຶກຖ້ໍາ, ແມ່ນ້ໍາ, ແລະພູເຂົາ.",
      "th": "นักภูมิศาสตร์รุ่นบุกเบิก นักเขียนการเดินทาง และนักสำรวจที่ใช้เวลา 30 ปีเดินทางทั่วประเทศจีนด้วยการเดินเท้า บันทึกถ้ำ แม่น้ำ และภูเขา",
      "ms": "Seorang ahli geografi perintis, penulis pengembaraan dan penjelajah yang menghabiskan 30 tahun mengembara merentasi China dengan berjalan kaki, mendokumentasikan gua, sungai dan gunung."
    },
    "achievements": {
      "es": "Es autor de 'Los diarios de viaje de Xu Xiake' (徐霞客游记), que contiene las primeras observaciones científicas del mundo sobre accidentes geográficos kársticos.",
      "pt-BR": "Autor de 'Os Diários de Viagem de Xu Xiake' (徐霞客游记), contendo as primeiras observações científicas do mundo sobre formas de relevo cársticas.",
      "de": "Verfasser von „Die Reisetagebücher von",
      "fr": "Il est l'auteur des « Carnets de voyage de Xu Xiake » (徐霞客游记), contenant les premières observations scientifiques au monde sur les reliefs karstiques.",
      "ru": "Автор «Дневников путешествия Сюй Сяке» (徐霞客游记), содержащих самые ранние в мире научные наблюдения за карстовыми формами рельефа.",
      "ko": "카르스트 지형에 대한 세계 최초의 과학적 관찰을 담은 '서하과의 여행일기'(徐霞客游记)를 저술했습니다.",
      "ja": "カルスト地形に関する世界最古の科学的観察を含む「徐霞客游记」を著す。",
      "lo": "ຜູ້ຂຽນ 'The Travel Diaries of Xu Xiake' (徐霞客游记), ປະກອບດ້ວຍການສັງເກດທາງວິທະຍາສາດທີ່ໄວທີ່ສຸດໃນໂລກກ່ຽວກັບຮູບແບບທີ່ດິນ karst.",
      "th": "ประพันธ์ 'บันทึกการเดินทางของ Xu Xiake' (徐霞客游记) ซึ่งมีข้อสังเกตทางวิทยาศาสตร์ที่เก่าแก่ที่สุดในโลกเกี่ยวกับธรณีสัณฐานคาร์สต์",
      "ms": "Mengarang 'The Travel Diaries of Xu Xiake' (徐霞客游记), mengandungi pemerhatian saintifik terawal di dunia tentang bentuk muka bumi karst."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "孙武",
    "pinyin": "Sūn Wǔ",
    "dynasty": "Spring and Autumn Period",
    "era": "544–496 BC",
    "description": "Known globally as Sun Tzu, he was a legendary military general, strategist, and philosopher whose teachings on strategy remain highly influential worldwide.",
    "achievement": "Wrote 'The Art of War' (孙子兵法), the most influential military treatise in history, studied in academies, businesses, and strategy courses.",
    "relatedChars": [
      "智",
      "勇",
      "志",
      "谋",
      "武"
    ],
    "descriptions": {
      "es": "Conocido mundialmente como Sun Tzu, fue un legendario general militar, estratega y filósofo cuyas enseñanzas sobre estrategia siguen siendo muy influyentes en todo el mundo.",
      "pt-BR": "Conhecido mundialmente como Sun Tzu, ele foi um lendário general militar, estrategista e filósofo cujos ensinamentos sobre estratégia permanecem altamente influentes em todo o mundo.",
      "de": "Weltweit bekannt als Sun Tzu, war er ein legendärer Militärgeneral, Stratege und Philosoph, dessen Lehren zur Strategie bis heute weltweit großen Einfluss haben.",
      "fr": "Connu mondialement sous le nom de Sun Tzu, il était un général militaire légendaire, un stratège et un philosophe dont les enseignements sur la stratégie restent très influents dans le monde entier.",
      "ru": "Известный во всем мире как Сунь Цзы, он был легендарным военным генералом, стратегом и философом, чьи учения о стратегии остаются очень влиятельными во всем мире.",
      "ko": "전 세계적으로 손자(Sun Tzu)로 알려진 그는 전설적인 군사 장군이자 전략가이자 철학자였으며 전략에 대한 가르침은 전 세계적으로 여전히 큰 영향력을 발휘하고 있습니다.",
      "ja": "孫子として世界的に知られる彼は、伝説的な将軍、戦略家、哲学者であり、その戦略に関する教えは今でも世界中で大きな影響力を持っています。",
      "lo": "ເປັນທີ່ຮູ້ຈັກໃນທົ່ວໂລກໃນນາມ Sun Tzu, ລາວເປັນນາຍພົນທະຫານທີ່ມີຊື່ສຽງ, ນັກຍຸດທະສາດ, ແລະນັກປັດຊະຍາທີ່ຄໍາສອນກ່ຽວກັບຍຸດທະສາດຍັງຄົງມີອິດທິພົນສູງໃນທົ່ວໂລກ.",
      "th": "เป็นที่รู้จักทั่วโลกในชื่อซุนวู เขาเป็นนายพล นักยุทธศาสตร์ และนักปรัชญาในตำนาน ซึ่งคำสอนเกี่ยวกับกลยุทธ์ยังคงมีอิทธิพลอย่างสูงทั่วโลก",
      "ms": "Dikenali secara global sebagai Sun Tzu, beliau adalah seorang jeneral, ahli strategi dan ahli falsafah tentera yang legenda yang ajaran tentang strategi kekal sangat berpengaruh di seluruh dunia."
    },
    "achievements": {
      "es": "Escribió 'El arte de la guerra' (孙子兵法), el tratado militar más influyente de la historia, estudió en academias, empresas y cursos de estrategia.",
      "pt-BR": "Escreveu 'A Arte da Guerra' (孙子兵法), o tratado militar mais influente da história, estudado em academias, empresas e cursos de estratégia.",
      "de": "Er schrieb „Die Kunst des Krieges“ (孙子兵法), die einflussreichste militärische Abhandlung der Geschichte, und studierte an Akademien, in Unternehmen und in Strategiekursen.",
      "fr": "A écrit « L'Art de la guerre » (孙子兵法), le traité militaire le plus influent de l'histoire, étudié dans les académies, les entreprises et les cours de stratégie.",
      "ru": "Написал «Искусство войны» (孙子兵法), самый влиятельный военный трактат в истории, изучался в академиях, на курсах бизнеса и стратегии.",
      "ko": "역사상 가장 영향력 있는 군사논문인 '손자병법(孙子兵法)'을 집필했으며, 학원, 기업, 전략 과정을 공부했습니다.",
      "ja": "歴史上最も影響力のある軍事論文「The Art of War」（孙子兵法）を執筆し、アカデミー、ビジネス、戦略コースで学んだ。",
      "lo": "ຂຽນ 'ສິລະປະຂອງສົງຄາມ' (孙子兵法), ສົນທິສັນຍາທາງທະຫານທີ່ມີອິດທິພົນທີ່ສຸດໃນປະຫວັດສາດ, ໄດ້ສຶກສາຢູ່ໃນສະຖາບັນ, ທຸລະກິດ, ແລະຫຼັກສູດຍຸດທະສາດ.",
      "th": "เขียน 'ศิลปะแห่งสงคราม' (孙子兵法) ซึ่งเป็นบทความทางทหารที่มีอิทธิพลมากที่สุดในประวัติศาสตร์ มีการศึกษาในสถาบันการศึกษา ธุรกิจ และหลักสูตรยุทธศาสตร์",
      "ms": "Menulis 'The Art of War' (孙子兵法), risalah ketenteraan paling berpengaruh dalam sejarah, dipelajari di akademi, perniagaan, dan kursus strategi."
    },
    "dynasties": {
      "es": "Período de primavera y otoño",
      "pt-BR": "Período de primavera e outono",
      "de": "Frühlings- und Herbstperiode",
      "fr": "Période Printemps et Automne",
      "ru": "Весенний и осенний период",
      "ko": "봄과 가을 기간",
      "ja": "春秋時代",
      "lo": "ລະດູໃບໄມ້ປົ່ງ ແລະລະດູໃບໄມ້ປົ່ງ",
      "th": "ช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง",
      "ms": "Tempoh Musim Bunga dan Musim Luruh"
    }
  },
  {
    "name": "胡适",
    "pinyin": "Hú Shì",
    "dynasty": "Republic of China",
    "era": "1891–1962 AD",
    "description": "A major philosopher, essayist, diplomat, and educator. He was a leader of the New Culture Movement and advocated for the use of written vernacular Chinese.",
    "achievement": "Championed the Vernacular Literature Movement, transforming modern Chinese education, literature, and intellectual discourse.",
    "relatedChars": [
      "学",
      "文",
      "智",
      "新",
      "适"
    ],
    "descriptions": {
      "es": "Un importante filósofo, ensayista, diplomático y educador. Fue líder del Movimiento Nueva Cultura y abogó por el uso del chino vernáculo escrito.",
      "pt-BR": "Um grande filósofo, ensaísta, diplomata e educador. Ele foi um líder do Movimento da Nova Cultura e defendeu o uso do chinês vernáculo escrito.",
      "de": "Ein bedeutender Philosoph, Essayist, Diplomat und Pädagoge. Er war ein Anführer der New Culture Movement und setzte sich für die Verwendung der chinesischen Schriftsprache ein.",
      "fr": "Un philosophe, essayiste, diplomate et éducateur majeur. Il était l'un des leaders du mouvement de la nouvelle culture et plaidait en faveur de l'utilisation du chinois vernaculaire écrit.",
      "ru": "Крупнейший философ, эссеист, дипломат и педагог. Он был лидером Движения за новую культуру и выступал за использование письменного китайского языка.",
      "ko": "주요 철학자, 수필가, 외교관, 교육자. 그는 신문화 운동의 지도자였으며 중국어 표기 사용을 옹호했습니다.",
      "ja": "著名な哲学者、エッセイスト、外交官、教育者。彼は新文化運動のリーダーであり、現地語の中国語を書き言葉で使用することを提唱しました。",
      "lo": "ເປັນນັກປັດຊະຍາ, ນັກຂຽນບົດ, ນັກການທູດ, ແລະນັກການສຶກສາໃຫຍ່. ລາວ​ເປັນ​ຜູ້​ນໍາ​ຂອງ​ຂະ​ບວນ​ການ​ວັດ​ທະ​ນະ​ທໍາ​ໃຫມ່​ແລະ​ສະ​ຫນັບ​ສະ​ຫນູນ​ສໍາ​ລັບ​ການ​ນໍາ​ໃຊ້​ພາ​ສາ​ຈີນ​ຂຽນ​.",
      "th": "นักปรัชญา นักเขียนเรียงความ นักการทูต และนักการศึกษาคนสำคัญ เขาเป็นผู้นำของขบวนการวัฒนธรรมใหม่และสนับสนุนการใช้ภาษาจีนพื้นถิ่นที่เป็นลายลักษณ์อักษร",
      "ms": "Seorang ahli falsafah utama, penulis esei, diplomat, dan pendidik. Beliau adalah seorang pemimpin Pergerakan Budaya Baru dan menyokong penggunaan bahasa Cina vernakular bertulis."
    },
    "achievements": {
      "es": "Defendió el movimiento de literatura vernácula, transformando la educación, la literatura y el discurso intelectual chinos modernos.",
      "pt-BR": "Defendeu o Movimento da Literatura Vernacular, transformando a educação, a literatura e o discurso intelectual chineses modernos.",
      "de": "Verfechter der Vernacular Literature Movement, die die moderne chinesische Bildung, Literatur und den intellektuellen Diskurs veränderte.",
      "fr": "A défendu le mouvement de littérature vernaculaire, transformant l'éducation, la littérature et le discours intellectuel chinois modernes.",
      "ru": "Выступал за движение народной литературы, преобразующее современное китайское образование, литературу и интеллектуальный дискурс.",
      "ko": "모국어 문학 운동을 옹호하여 현대 중국 교육, 문학, 지적 담론을 변화시켰습니다.",
      "ja": "郷土文学運動を擁護し、現代中国の教育、文学、知的言説を変革しました。",
      "lo": "​ໄດ້​ຊະນະ​ການ​ເຄື່ອນ​ໄຫວ​ວັນ​ນະ​ຄະ​ດີ​ພາສາ​ພື້ນ​ເມືອງ, ຫັນ​ການ​ສຶກສາ, ວັນ​ນະ​ຄະດີ, ປັນຍາ​ຊົນ​ຂອງ​ຈີນ​ໃຫ້​ທັນ​ສະ​ໄໝ.",
      "th": "เป็นผู้สนับสนุนขบวนการวรรณกรรมพื้นถิ่น โดยเปลี่ยนแปลงการศึกษา วรรณกรรม และวาทกรรมทางปัญญาของจีนสมัยใหม่",
      "ms": "Menjuarai Gerakan Kesusasteraan Vernakular, mengubah pendidikan Cina moden, kesusasteraan, dan wacana intelektual."
    },
    "dynasties": {
      "es": "República de China",
      "pt-BR": "República da China",
      "de": "Republik China",
      "fr": "République de Chine",
      "ru": "Китайская Республика",
      "ko": "중화민국",
      "ja": "中華民国",
      "lo": "ສາທາລະນະລັດຈີນ",
      "th": "สาธารณรัฐจีน",
      "ms": "Republik China"
    }
  },
  {
    "name": "朱熹",
    "pinyin": "Zhū Xī",
    "dynasty": "Song Dynasty",
    "era": "1130–1200 AD",
    "description": "A monumental Neo-Confucian philosopher whose synthesis of Confucian thought became the orthodox state philosophy of China for over 600 years.",
    "achievement": "Systematized Neo-Confucianism and edited the 'Four Books,' which served as the official syllabus for imperial civil service examinations.",
    "relatedChars": [
      "学",
      "德",
      "理",
      "智",
      "文"
    ],
    "descriptions": {
      "es": "Un monumental filósofo neoconfuciano cuya síntesis del pensamiento confuciano se convirtió en la filosofía estatal ortodoxa de China durante más de 600 años.",
      "pt-BR": "Um monumental filósofo neoconfucionista cuja síntese do pensamento confucionista se tornou a filosofia estatal ortodoxa da China por mais de 600 anos.",
      "de": "Ein monumentaler neokonfuzianischer Philosoph, dessen Synthese des konfuzianischen Denkens über 600 Jahre lang zur orthodoxen Staatsphilosophie Chinas wurde.",
      "fr": "Philosophe néo-confucéen monumental dont la synthèse de la pensée confucéenne est devenue la philosophie d'État orthodoxe de la Chine pendant plus de 600 ans.",
      "ru": "Монументальный неоконфуцианский философ, чей синтез конфуцианской мысли стал ортодоксальной государственной философией Китая на протяжении более 600 лет.",
      "ko": "유교 사상을 종합하여 600년 넘게 중국의 정통 국가 철학이 된 기념비적인 성리학 철학자.",
      "ja": "儒教思想の総合が 600 年以上にわたって中国の正統な国家哲学となった記念碑的な朱子学哲学者。",
      "lo": "ນັກປັດຊະຍາ Neo-Confucian ທີ່ຍິ່ງໃຫຍ່ທີ່ສັງເຄາະຄວາມຄິດຂອງຂົງຈື້ໄດ້ກາຍເປັນປັດຊະຍາຂອງລັດແບບດັ້ງເດີມຂອງຈີນເປັນເວລາຫຼາຍກວ່າ 600 ປີ.",
      "th": "นักปรัชญาขงจื้อใหม่ผู้ยิ่งใหญ่ผู้สังเคราะห์แนวคิดขงจื๊อกลายเป็นปรัชญารัฐออร์โธดอกซ์ของจีนมานานกว่า 600 ปี",
      "ms": "Seorang ahli falsafah Neo-Confucian yang monumental yang sintesis pemikiran Confucian menjadi falsafah negara ortodoks China selama lebih 600 tahun."
    },
    "achievements": {
      "es": "Sistematizó el neoconfucianismo y editó los 'Cuatro Libros', que sirvieron como programa oficial para los exámenes de la función pública imperial.",
      "pt-BR": "Sistematizou o neoconfucionismo e editou os 'Quatro Livros', que serviram como programa oficial para os exames do serviço público imperial.",
      "de": "Systematisierte den Neokonfuzianismus und gab die „Vier Bücher“ heraus, die als offizieller Lehrplan für kaiserliche Beamtenprüfungen dienten.",
      "fr": "Il systématise le néoconfucianisme et édite les « Quatre Livres », qui servent de programme officiel pour les examens de la fonction publique impériale.",
      "ru": "Систематизировал неоконфуцианство и отредактировал «Четыре книги», которые служили официальной программой экзаменов на имперскую государственную службу.",
      "ko": "성리학을 체계화하고, 과거 과거의 교과서인 '사서'를 편찬하였다.",
      "ja": "朱子学を体系化し、科挙試験の要項となる「四書」を編纂した。",
      "lo": "ເປັນລະບົບ Neo-Confucianism ແລະດັດແກ້ 'ປຶ້ມສີ່ຫົວ', ເຊິ່ງເຮັດຫນ້າທີ່ເປັນຫຼັກສູດທາງການສໍາລັບການສອບເສັງລັດຖະກອນຂອງຈັກກະພັດ.",
      "th": "จัดระบบลัทธิขงจื้อใหม่และแก้ไข 'หนังสือสี่เล่ม' ซึ่งใช้เป็นหลักสูตรอย่างเป็นทางการสำหรับการสอบราชการของจักรวรรดิ",
      "ms": "Sistematisasi Neo-Konfusianisme dan menyunting 'Empat Buku,' yang berfungsi sebagai sukatan pelajaran rasmi untuk peperiksaan perkhidmatan awam empayar."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "高适",
    "pinyin": "Gāo Shì",
    "dynasty": "Tang Dynasty",
    "era": "704–765 AD",
    "description": "A prominent Tang Dynasty poet and military governor, celebrated for his powerful frontier poetry depicting desert sands, soldiers, and patriotism.",
    "achievement": "One of the masters of Tang Frontier Poetry (边塞诗), writing verses filled with martial energy, courage, and landscape descriptions.",
    "relatedChars": [
      "诗",
      "勇",
      "刚",
      "威",
      "志"
    ],
    "descriptions": {
      "es": "Destacado poeta y gobernador militar de la dinastía Tang, célebre por su poderosa poesía fronteriza que representa las arenas del desierto, los soldados y el patriotismo.",
      "pt-BR": "Um proeminente poeta e governador militar da Dinastia Tang, célebre por sua poderosa poesia de fronteira que retrata as areias do deserto, os soldados e o patriotismo.",
      "de": "Ein prominenter Dichter und Militärgouverneur der Tang-Dynastie, der für seine kraftvolle Grenzpoesie gefeiert wird, in der er Wüstensand, Soldaten und Patriotismus schildert.",
      "fr": "Un éminent poète et gouverneur militaire de la dynastie Tang, célèbre pour sa puissante poésie frontalière décrivant les sables du désert, les soldats et le patriotisme.",
      "ru": "Выдающийся поэт и военный губернатор династии Тан, прославившийся своей мощной пограничной поэзией, изображающей пески пустыни, солдат и патриотизм.",
      "ko": "저명한 당나라 시인이자 군관으로, 사막의 모래와 군인, 애국심을 묘사한 강력한 개척 시로 유명합니다.",
      "ja": "唐代の著名な詩人であり軍事総督であり、砂漠の砂、兵士、愛国心を描いた力強い辺境の詩で知られています。",
      "lo": "ນັກ​ກະວີ​ທີ່​ມີ​ຊື່​ສຽງ​ໃນ​ລາຊະວົງ​ຖາງ​ແລະ​ເຈົ້າ​ເມືອງ​ທະຫານ, ​ໄດ້​ສະ​ເຫຼີ​ມສະຫຼອງ​ບົດ​ກະວີ​ເຂດ​ແດນ​ທີ່​ມີ​ພະລັງ​ຂອງ​ລາວ​ທີ່​ພັນລະນາ​ເຖິງ​ຊາຍ​ແດນ​ທະ​ເລ​ຊາຍ, ທະຫານ, ​ແລະ​ຮັກ​ຊາດ.",
      "th": "กวีผู้โด่งดังแห่งราชวงศ์ถังและผู้ว่าราชการทหาร เฉลิมฉลองให้กับบทกวีชายแดนอันทรงพลังที่บรรยายถึงผืนทราย ทหาร และความรักชาติ",
      "ms": "Seorang penyair dan gabenor tentera Dinasti Tang yang terkenal, diraikan kerana puisi sempadannya yang kuat yang menggambarkan pasir padang pasir, askar dan patriotisme."
    },
    "achievements": {
      "es": "Uno de los maestros de la poesía de la frontera Tang (边塞诗), que escribe versos llenos de energía marcial, coraje y descripciones de paisajes.",
      "pt-BR": "Um dos mestres da Poesia da Fronteira Tang (边塞诗), escrevendo versos cheios de energia marcial, coragem e descrições de paisagens.",
      "de": "Einer der Meister der Tang-Grenzpoesie (边塞诗), der Verse voller kriegerischer Energie, Mut und Landschaftsbeschreibungen schreibt.",
      "fr": "L'un des maîtres de la poésie de la frontière Tang (边塞诗), écrivant des vers remplis d'énergie martiale, de courage et de descriptions de paysages.",
      "ru": "Один из мастеров поэзии Танского фронта (边塞诗), пишущий стихи, наполненные боевой энергией, храбростью и описаниями пейзажей.",
      "ko": "당변시(边塞诗)의 대가 중 한 사람으로, 무예와 용기, 산수 묘사가 가득한 시를 짓습니다.",
      "ja": "唐辺詩（边塞诗）の巨匠の一人で、武のエネルギー、勇気、風景の描写に満ちた詩を書きます。",
      "lo": "ຫນຶ່ງ​ໃນ​ແມ່​ບົດ​ຂອງ Tang Frontier Poetry (边塞诗​)​, ການ​ຂຽນ​ຂໍ້​ທີ່​ເຕັມ​ໄປ​ດ້ວຍ​ພະ​ລັງ​ງານ martial​, ຄວາມ​ກ້າ​ຫານ​, ແລະ​ການ​ອະ​ທິ​ບາຍ​ພູມ​ສັນ​ຖານ​.",
      "th": "หนึ่งในปรมาจารย์แห่งบทกวี Tang Frontier (边塞诗) เขียนบทกลอนที่เต็มไปด้วยพลังการต่อสู้ ความกล้าหาญ และคำอธิบายภูมิทัศน์",
      "ms": "Salah seorang ahli Puisi Tang Frontier (边塞诗), menulis ayat-ayat yang penuh dengan tenaga mempertahankan diri, keberanian, dan penerangan landskap."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "林则徐",
    "pinyin": "Lín Zé Xú",
    "dynasty": "Qing Dynasty",
    "era": "1785–1850 AD",
    "description": "A revered Qing Dynasty scholar and statesman, celebrated for his uncompromising stance against foreign drug trafficking and his deep patriotism.",
    "achievement": "Led the destruction of opium at Humen, becoming a national hero representing integrity, courage, and resistance to foreign exploitation.",
    "relatedChars": [
      "忠",
      "德",
      "正",
      "义",
      "廉"
    ],
    "descriptions": {
      "es": "Un venerado erudito y estadista de la dinastía Qing, célebre por su postura intransigente contra el tráfico de drogas extranjero y su profundo patriotismo.",
      "pt-BR": "Um venerado académico e estadista da Dinastia Qing, célebre pela sua posição intransigente contra o tráfico de drogas estrangeiro e pelo seu profundo patriotismo.",
      "de": "Ein verehrter Gelehrter und Staatsmann aus der Qing-Dynastie, der für seine kompromisslose Haltung gegen den ausländischen Drogenhandel und seinen tiefen Patriotismus gefeiert wird.",
      "fr": "Érudit et homme d'État vénéré de la dynastie Qing, célèbre pour sa position intransigeante contre le trafic de drogue étranger et son profond patriotisme.",
      "ru": "Почитаемый учёный и государственный деятель династии Цин, прославившийся своей бескомпромиссной позицией в отношении иностранного оборота наркотиков и глубоким патриотизмом.",
      "ko": "존경받는 청나라 학자이자 정치가로, 외국 마약 밀매에 대한 단호한 입장과 깊은 애국심으로 유명합니다.",
      "ja": "尊敬される清朝の学者および政治家であり、外国の麻薬密売に対する妥協のない姿勢と深い愛国心で知られています。",
      "lo": "ນັກ​ວິ​ຊາ​ການ​ແລະ​ລັດ​ຖະ​ບານ​ຂອງ​ສະ​ໄໝ​ລາຊະວົງ​ຊິງ​ທີ່​ເຄົາ​ລົບ, ໄດ້​ສະ​ເຫຼີມ​ສະ​ຫຼອງ​ຕໍ່​ຫຼັກ​ໝັ້ນ​ທີ່​ບໍ່​ລົງ​ລອຍ​ກັນ​ຕໍ່​ຕ້ານ​ການ​ຄ້າ​ຢາ​ເສບ​ຕິດ​ຈາກ​ຕ່າງ​ປະ​ເທດ ແລະ​ຮັກ​ຊາດ​ຢ່າງ​ເລິກ​ເຊິ່ງ.",
      "th": "นักวิชาการและรัฐบุรุษแห่งราชวงศ์ชิงผู้เป็นที่นับถือ เฉลิมฉลองให้กับจุดยืนที่แน่วแน่ในการต่อต้านการค้ายาเสพติดจากต่างประเทศและความรักชาติอันลึกซึ้งของเขา",
      "ms": "Seorang ulama dan negarawan Dinasti Qing yang dihormati, diraikan kerana pendiriannya yang tidak berkompromi terhadap pengedaran dadah asing dan patriotismenya yang mendalam."
    },
    "achievements": {
      "es": "Lideró la destrucción del opio en Humen, convirtiéndose en un héroe nacional que representa integridad, coraje y resistencia a la explotación extranjera.",
      "pt-BR": "Liderou a destruição do ópio em Humen, tornando-se um herói nacional que representa integridade, coragem e resistência à exploração estrangeira.",
      "de": "Führte die Vernichtung des Opiums in Humen an und wurde zum Nationalhelden, der für Integrität, Mut und Widerstand gegen ausländische Ausbeutung steht.",
      "fr": "A dirigé la destruction de l'opium à Humen, devenant un héros national représentant l'intégrité, le courage et la résistance à l'exploitation étrangère.",
      "ru": "Возглавил уничтожение опиума в Хумене, став национальным героем, олицетворяющим честность, мужество и сопротивление иностранной эксплуатации.",
      "ko": "후멘(Humen)에서 아편 파괴를 주도하여 성실, 용기, 외세 착취에 대한 저항을 대표하는 국민적 영웅이 되었습니다.",
      "ja": "虎門でのアヘン破壊を指揮し、誠実さ、勇気、外国搾取に対する抵抗を象徴する国民的英雄となった。",
      "lo": "ນຳພາການທຳລາຍຝິ່ນຢູ່ ຮິວແມນ, ກາຍເປັນວິລະຊົນແຫ່ງຊາດ ທີ່ສະແດງເຖິງຄວາມສັດຊື່, ຄວາມກ້າຫານ, ແລະການຕໍ່ຕ້ານການຂູດຮີດຕ່າງປະເທດ.",
      "th": "เป็นผู้นำการทำลายฝิ่นที่หูเหมิน กลายเป็นวีรบุรุษของชาติที่แสดงถึงความซื่อสัตย์ ความกล้าหาญ และการต่อต้านการแสวงหาผลประโยชน์จากต่างประเทศ",
      "ms": "Mengetuai pemusnahan candu di Humen, menjadi wira negara yang mewakili integriti, keberanian, dan penentangan terhadap eksploitasi asing."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "何占豪",
    "pinyin": "Hé Zhàn Háo",
    "dynasty": "People's Republic of China",
    "era": "1933–present",
    "description": "A famous contemporary composer and music professor, renowned for blending traditional Chinese melodies with Western classical orchestrations.",
    "achievement": "Co-composed the legendary violin concerto 'The Butterfly Lovers' (梁祝), one of the most famous works of modern Chinese classical music.",
    "relatedChars": [
      "琴",
      "艺",
      "雅",
      "和",
      "美"
    ],
    "descriptions": {
      "es": "Famoso compositor y profesor de música contemporáneo, conocido por combinar melodías tradicionales chinas con orquestaciones clásicas occidentales.",
      "pt-BR": "Famoso compositor contemporâneo e professor de música, conhecido por combinar melodias tradicionais chinesas com orquestrações clássicas ocidentais.",
      "de": "Ein berühmter zeitgenössischer Komponist und Musikprofessor, der dafür bekannt ist, traditionelle chinesische Melodien mit westlichen klassischen Orchestrierungen zu verbinden.",
      "fr": "Célèbre compositeur contemporain et professeur de musique, réputé pour mélanger des mélodies traditionnelles chinoises avec des orchestrations classiques occidentales.",
      "ru": "Известный современный композитор и профессор музыки, известный своим сочетанием традиционных китайских мелодий с западными классическими оркестровками.",
      "ko": "유명한 현대 작곡가이자 음악 교수로, 중국 전통 선율과 서양 고전 관현악을 혼합한 것으로 유명합니다.",
      "ja": "有名な現代作曲家であり音楽教授であり、中国の伝統的な旋律と西洋の古典的なオーケストレーションを融合させることで有名です。",
      "lo": "ນັກປະພັນເພງສະໄໝກ່ອນທີ່ມີຊື່ສຽງໂດ່ງດັງ, ມີຊື່ສຽງໂດ່ງດັງໃນການຜະສົມບົດເພງພື້ນເມືອງຂອງຈີນກັບວົງດົນຕີຄລາສສິກຕາເວັນຕົກ.",
      "th": "นักแต่งเพลงร่วมสมัยและศาสตราจารย์ด้านดนตรีที่มีชื่อเสียง มีชื่อเสียงในด้านการผสมผสานท่วงทำนองจีนดั้งเดิมเข้ากับดนตรีคลาสสิกตะวันตก",
      "ms": "Seorang komposer kontemporari dan profesor muzik terkenal, terkenal kerana menggabungkan melodi tradisional Cina dengan orkestrasi klasik Barat."
    },
    "achievements": {
      "es": "Co-compuso el legendario concierto para violín 'The Butterfly Lovers' (梁祝), una de las obras más famosas de la música clásica china moderna.",
      "pt-BR": "Co-compôs o lendário concerto para violino 'The Butterfly Lovers' (梁祝), uma das obras mais famosas da música clássica chinesa moderna.",
      "de": "Co-Komponist des legendären Violinkonzerts „The Butterfly Lovers“ (梁祝), eines der berühmtesten Werke der modernen chinesischen klassischen Musik.",
      "fr": "Co-composé du légendaire concerto pour violon « The Butterfly Lovers » (梁祝), l'une des œuvres les plus célèbres de la musique classique chinoise moderne.",
      "ru": "Соавтор легендарного скрипичного концерта «Любители бабочек» (梁祝), одного из самых известных произведений современной китайской классической музыки.",
      "ko": "현대 중국 고전음악의 가장 유명한 작품 중 하나인 전설적인 바이올린 협주곡 '나비연인'(梁祝)을 공동 작곡했습니다.",
      "ja": "現代中国古典音楽の最も有名な作品の一つである伝説のヴァイオリン協奏曲「梁㊗」を共同作曲。",
      "lo": "ການ​ຮ່ວມ​ມື​ປະ​ກອບ​ດົນ​ຕີ​ດົນ​ຕີ​ຄລາ​ສ​ສິກ​ທີ່​ທັນ​ສະ​ໄຫມ​ຂອງ​ຈີນ​ທີ່​ມີ​ຊື່​ສຽງ​ໄດ້​ຮ່ວມ​ກັນ 'The Butterfly Lovers​' (梁祝​)​.",
      "th": "ร่วมประพันธ์ไวโอลินคอนแชร์โต้ในตำนาน 'The Butterfly Lovers' (梁祝) หนึ่งในผลงานดนตรีคลาสสิกจีนสมัยใหม่ที่มีชื่อเสียงที่สุด",
      "ms": "Menggubah bersama konsert biola legenda 'The Butterfly Lovers' (梁祝), salah satu karya muzik klasik Cina moden yang paling terkenal."
    },
    "dynasties": {
      "es": "República Popular China",
      "pt-BR": "República Popular da China",
      "de": "Volksrepublik China",
      "fr": "La république populaire de chine",
      "ru": "Китайская Народная Республика",
      "ko": "중화인민공화국",
      "ja": "中華人民共和国",
      "lo": "ສາທາລະນະລັດປະຊາຊົນຈີນ",
      "th": "สาธารณรัฐประชาชนจีน",
      "ms": "Republik Rakyat China"
    }
  },
  {
    "name": "郭守敬",
    "pinyin": "Guō Shǒu Jìng",
    "dynasty": "Yuan Dynasty",
    "era": "1231–1316 AD",
    "description": "A legendary astronomer, hydrologist, and mathematician who designed advanced astronomical instruments and calculated the length of the year with extreme precision.",
    "achievement": "Created the Shoushi Calendar (calculated the year to 365.2425 days, matching the Gregorian calendar) and engineered the Grand Canal's Beijing section.",
    "relatedChars": [
      "智",
      "博",
      "精",
      "创",
      "行"
    ],
    "descriptions": {
      "es": "Un astrónomo, hidrólogo y matemático legendario que diseñó instrumentos astronómicos avanzados y calculó la duración del año con extrema precisión.",
      "pt-BR": "Um lendário astrônomo, hidrólogo e matemático que projetou instrumentos astronômicos avançados e calculou a duração do ano com extrema precisão.",
      "de": "Ein legendärer Astronom, Hydrologe und Mathematiker, der fortschrittliche astronomische Instrumente entwarf und die Länge des Jahres mit äußerster Präzision berechnete.",
      "fr": "Un astronome, hydrologue et mathématicien légendaire qui a conçu des instruments astronomiques avancés et calculé la durée de l'année avec une extrême précision.",
      "ru": "Легендарный астроном, гидролог и математик, который разработал современные астрономические инструменты и с чрезвычайной точностью рассчитал продолжительность года.",
      "ko": "첨단 천문 장비를 설계하고 극도의 정확성으로 일 년의 길이를 계산한 전설적인 천문학자, 수문학자, 수학자입니다.",
      "ja": "伝説的な天文学者、水文学者、数学者で、高度な天文機器を設計し、非常に正確に一年の長さを計算しました。",
      "lo": "ນັກດາລາສາດທີ່ມີຊື່ສຽງ, ອຸທົກກະສາດ, ແລະນັກຄະນິດສາດທີ່ອອກແບບເຄື່ອງມືດາລາສາດຂັ້ນສູງແລະຄິດໄລ່ຄວາມຍາວຂອງປີດ້ວຍຄວາມແມ່ນຍໍາທີ່ສຸດ.",
      "th": "นักดาราศาสตร์ นักอุทกวิทยา และนักคณิตศาสตร์ในตำนาน ผู้ออกแบบเครื่องมือทางดาราศาสตร์ขั้นสูงและคำนวณความยาวของปีด้วยความแม่นยำสูงสุด",
      "ms": "Ahli astronomi legenda, ahli hidrologi dan ahli matematik yang mereka bentuk instrumen astronomi termaju dan mengira tempoh tahun dengan ketepatan yang melampau."
    },
    "achievements": {
      "es": "Creó el Calendario Shoushi (calculó el año en 365,2425 días, coincidiendo con el calendario gregoriano) y diseñó la sección de Beijing del Gran Canal.",
      "pt-BR": "Criou o Calendário Shoushi (calculou o ano em 365,2425 dias, correspondendo ao calendário gregoriano) e projetou a seção de Pequim do Grande Canal.",
      "de": "Erstellte den Shoushi-Kalender (berechnete das Jahr entsprechend dem Gregorianischen Kalender auf 365,2425 Tage) und plante den Abschnitt des Canal Grande in Peking.",
      "fr": "Création du calendrier Shoushi (calculant l'année sur 365,2425 jours, correspondant au calendrier grégorien) et conception de la section de Pékin du Grand Canal.",
      "ru": "Создал Шушинский календарь (год рассчитан на 365,2425 дней, что соответствует григорианскому календарю) и спроектировал пекинский участок Большого канала.",
      "ko": "Shoushi 달력(연도를 365.2425일로 계산하여 그레고리력과 일치)을 만들고 대운하의 베이징 구간을 설계했습니다.",
      "ja": "尚史暦 (グレゴリオ暦に合わせて 1 年を 365.2425 日として計算) を作成し、大運河の北京区間を設計しました。",
      "lo": "ສ້າງປະຕິທິນ Shoushi (ຄິດໄລ່ປີເປັນ 365.2425 ວັນ, ກົງກັບປະຕິທິນ Gregorian) ແລະອອກແບບ Grand Canal ຂອງປັກກິ່ງ.",
      "th": "สร้างปฏิทิน Shoushi (คำนวณปีเป็น 365.2425 วัน ตรงกับปฏิทินเกรกอเรียน) และสร้างส่วนปักกิ่งของแกรนด์คาแนล",
      "ms": "Mencipta Kalendar Shoushi (mengira tahun kepada 365.2425 hari, sepadan dengan kalendar Gregorian) dan merekayasa bahagian Beijing Grand Canal."
    },
    "dynasties": {
      "es": "Dinastía Yuan",
      "pt-BR": "Dinastia Yuan",
      "de": "Yuan-Dynastie",
      "fr": "Dynastie Yuan",
      "ru": "Династия Юань",
      "ko": "원나라",
      "ja": "元朝",
      "lo": "ລາຊະວົງຢວນ",
      "th": "ราชวงศ์หยวน",
      "ms": "Dinasti Yuan"
    }
  },
  {
    "name": "马致远",
    "pinyin": "Mǎ Zhì Yuǎn",
    "dynasty": "Yuan Dynasty",
    "era": "1250–1321 AD",
    "description": "One of the 'Four Great Playwrights of Yuan Zaju Drama,' celebrated for his lyrical poetry capturing autumn landscapes, horses, and philosophical detachment.",
    "achievement": "Wrote the poetic masterpiece 'Autumn Thoughts' (天净沙·秋思), which remains the most famous autumn lyric poem in Chinese history.",
    "relatedChars": [
      "诗",
      "艺",
      "逸",
      "静",
      "秋"
    ],
    "descriptions": {
      "es": "Uno de los 'Cuatro grandes dramaturgos del drama Yuan Zaju', célebre por su poesía lírica que captura paisajes otoñales, caballos y desapego filosófico.",
      "pt-BR": "Um dos 'Quatro Grandes Dramaturgos do Drama Yuan Zaju', celebrado por sua poesia lírica que captura paisagens de outono, cavalos e distanciamento filosófico.",
      "de": "Einer der „Vier großen Dramatiker des Yuan-Zaju-Dramas“, gefeiert für seine Lyrik, in der er Herbstlandschaften, Pferde und philosophische Distanz einfängt.",
      "fr": "L'un des « quatre grands dramaturges du drame Yuan Zaju », célèbre pour sa poésie lyrique capturant les paysages d'automne, les chevaux et son détachement philosophique.",
      "ru": "Один из «четырех великих драматургов драмы Юань Цзацзюй», прославившийся своей лирической поэзией, запечатлевшей осенние пейзажи, лошадей и философской отстраненностью.",
      "ko": "가을 풍경과 말, 철학적 초연함을 서정적인 시로 담아낸 '원자극 4대 극작가' 중 한 명.",
      "ja": "秋の風景、馬、哲学的な無執着を捉えた抒情的な詩で知られる「袁済州劇の四大劇作家」の一人。",
      "lo": "ຫນຶ່ງໃນ 'ນັກຂຽນບົດລະຄອນໃຫຍ່ສີ່ຄົນຂອງລະຄອນ Yuan Zaju,' ໄດ້ສະຫຼອງສໍາລັບບົດກະວີບົດເພງຂອງລາວທີ່ບັນທຶກພູມສັນຖານດູໃບໄມ້ລົ່ນ, ມ້າ, ແລະປັດຊະຍາ detachment.",
      "th": "หนึ่งใน 'นักเขียนบทละครผู้ยิ่งใหญ่ทั้งสี่แห่งละคร Yuan Zaju' ได้รับการยกย่องจากบทกวีโคลงสั้น ๆ ของเขาที่รวบรวมทิวทัศน์ในฤดูใบไม้ร่วง ม้า และการปลดประจำการทางปรัชญา",
      "ms": "Salah seorang daripada 'Empat Pengarang Drama Yuan Zaju Drama,' yang diraikan kerana puisi liriknya yang menangkap landskap musim luruh, kuda dan detasmen falsafah."
    },
    "achievements": {
      "es": "Escribió la obra maestra poética 'Pensamientos de otoño' (天净沙·秋思), que sigue siendo el poema lírico otoñal más famoso de la historia de China.",
      "pt-BR": "Escreveu a obra-prima poética 'Pensamentos de Outono' (天净沙·秋思), que continua sendo o poema lírico de outono mais famoso da história chinesa.",
      "de": "Schrieb das poetische Meisterwerk „Herbstgedanken“ (天净沙·秋思), das nach wie vor das berühmteste Herbstlyrikgedicht in der chinesischen Geschichte ist.",
      "fr": "A écrit le chef-d'œuvre poétique « Pensées d'automne » (天净沙·秋思), qui reste le poème lyrique d'automne le plus célèbre de l'histoire chinoise.",
      "ru": "Написал поэтический шедевр «Осенние мысли» (天净沙·秋思), который остается самым известным осенним лирическим стихотворением в истории Китая.",
      "ko": "중국 역사상 가장 유명한 가을 서정시로 남아 있는 시적 걸작 '가을사상'(天净沙·秋思)을 썼습니다.",
      "ja": "中国の歴史の中で最も有名な秋の抒情詩として残っている傑作詩「天净沙・秋思」を書きました。",
      "lo": "​ໄດ້​ຂຽນ​ບົດ​ກະວີ​ທີ່​ມີ​ຊື່​ສຽງ​ໃນ​ບົດ​ກະວີ​ລະດູ​ໃບ​ໄມ້​ປົ່ງ​ໃນ​ປະຫວັດສາດ​ຈີນ.",
      "th": "เขียนผลงานบทกวีชิ้นเอก 'Autumn Thoughts' (天净沙·秋思) ซึ่งยังคงเป็นบทกวีบทกวีฤดูใบไม้ร่วงที่มีชื่อเสียงที่สุดในประวัติศาสตร์จีน",
      "ms": "Menulis karya puitis 'Autumn Thoughts' (天净沙·秋思), yang kekal sebagai puisi lirik musim luruh yang paling terkenal dalam sejarah China."
    },
    "dynasties": {
      "es": "Dinastía Yuan",
      "pt-BR": "Dinastia Yuan",
      "de": "Yuan-Dynastie",
      "fr": "Dynastie Yuan",
      "ru": "Династия Юань",
      "ko": "원나라",
      "ja": "元朝",
      "lo": "ລາຊະວົງຢວນ",
      "th": "ราชวงศ์หยวน",
      "ms": "Dinasti Yuan"
    }
  },
  {
    "name": "罗贯中",
    "pinyin": "Luó Guàn Zhōng",
    "dynasty": "Ming Dynasty",
    "era": "1330–1400 AD",
    "description": "A master novelist and playwright who compiled and wrote the epic 'Romance of the Three Kingdoms,' shaping the cultural memory of Chinese heroism and strategy.",
    "achievement": "Authored 'Romance of the Three Kingdoms' (三国演义), creating immortal figures like Zhuge Liang, Cao Cao, and Guan Yu.",
    "relatedChars": [
      "文",
      "谋",
      "豪",
      "智",
      "忠"
    ],
    "descriptions": {
      "es": "Un maestro novelista y dramaturgo que compiló y escribió la épica \"Romance de los Tres Reinos\", dando forma a la memoria cultural del heroísmo y la estrategia chinos.",
      "pt-BR": "Um mestre romancista e dramaturgo que compilou e escreveu o épico “Romance dos Três Reinos”, moldando a memória cultural do heroísmo e da estratégia chineses.",
      "de": "Ein Meisterromanautor und Dramatiker, der das Epos „Romanze der drei Königreiche“ zusammengestellt und geschrieben hat und so das kulturelle Gedächtnis des chinesischen Heldentums und der chinesischen Strategie geprägt hat.",
      "fr": "Un maître romancier et dramaturge qui a compilé et écrit l'épopée « Romance des Trois Royaumes », façonnant la mémoire culturelle de l'héroïsme et de la stratégie chinois.",
      "ru": "Мастер-романист и драматург, составивший и написавший эпос «Роман о трёх королевствах», сформировавший культурную память о китайском героизме и стратегии.",
      "ko": "중국의 영웅주의와 전략에 대한 문화적 기억을 형성한 서사시 '삼국지연의'를 편찬하고 집필한 소설가이자 극작가입니다.",
      "ja": "偉大な小説家であり劇作家であり、中国の英雄主義と戦略の文化的記憶を形成した壮大な「三國志」を編纂、執筆した人物。",
      "lo": "ນັກປະພັນປະວັດສາດ ແລະນັກຂຽນບົດລະຄອນຜູ້ໜຶ່ງທີ່ໄດ້ລວບລວມ ແລະຂຽນບົດລະຄອນເລື່ອງ 'ໂຣແມນຕິກຂອງສາມອານາຈັກ', ເປັນການສ້າງຄວາມຊົງຈໍາທາງດ້ານວັດທະນະທໍາຂອງວິລະຊົນ ແລະຍຸດທະສາດຂອງຈີນ.",
      "th": "นักเขียนนวนิยายและนักเขียนบทละครระดับปรมาจารย์ผู้รวบรวมและเขียนมหากาพย์เรื่อง 'Romance of the Three Kingdoms' ซึ่งกำหนดความทรงจำทางวัฒนธรรมเกี่ยวกับวีรกรรมและยุทธศาสตร์ของจีน",
      "ms": "Seorang penulis novel dan penulis drama yang menyusun dan menulis epik 'Romance of the Three Kingdoms,' membentuk memori budaya kepahlawanan dan strategi Cina."
    },
    "achievements": {
      "es": "Fue autor de 'Romance de los Tres Reinos' (三国演义), creando figuras inmortales como Zhuge Liang, Cao Cao y Guan Yu.",
      "pt-BR": "Autor de 'Romance dos Três Reinos' (三国演义), criando figuras imortais como Zhuge Liang, Cao Cao e Guan Yu.",
      "de": "Autor von „Romance of the Three Kingdoms“ (三国演义) und Erschaffung unsterblicher Figuren wie Zhuge Liang, Cao Cao und Guan Yu.",
      "fr": "Il est l'auteur de « Romance des Trois Royaumes » (三国演义), créant des personnages immortels comme Zhuge Liang, Cao Cao et Guan Yu.",
      "ru": "Автор «Романа о трех королевствах» (三国演义), в котором созданы бессмертные личности, такие как Чжугэ Лян, Цао Цао и Гуань Юй.",
      "ko": "'삼국지연의(三國演义)'를 집필하여 제갈량, 조조, 관우 등 불멸의 인물을 탄생시켰습니다.",
      "ja": "『三国演义』を執筆し、諸葛孔明、曹操、関羽など不滅の人物を生み出した。",
      "lo": "ຂຽນ 'ໂຣແມນຕິກຂອງສາມອານາຈັກ' (三国演义), ສ້າງຮູບອະມະຕະເຊັ່ນ Zhuge Liang, Cao Cao, ແລະ Guan Yu.",
      "th": "ประพันธ์ 'Romance of the Three Kingdoms' (三協义) ซึ่งสร้างบุคคลอมตะเช่น Zhuge Liang, Cao Cao และ Guan Yu",
      "ms": "Mengarang 'Romance of the Three Kingdoms' (三国演义), mencipta tokoh abadi seperti Zhuge Liang, Cao Cao, dan Guan Yu."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "梁启超",
    "pinyin": "Liáng Qǐ Chāo",
    "dynasty": "Late Qing / Republic of China",
    "era": "1873–1929 AD",
    "description": "A prominent philosopher, reformist leader, journalist, and educator who pioneered modern Chinese intellectual enlightenment and youth education.",
    "achievement": "Led the Wuxu Reform movement and authored the influential essay 'Ode to Young China' (少年中国说), inspiring generations of modern youths.",
    "relatedChars": [
      "文",
      "学",
      "启",
      "新",
      "志"
    ],
    "descriptions": {
      "es": "Un destacado filósofo, líder reformista, periodista y educador que fue pionero en la ilustración intelectual y la educación de la juventud china moderna.",
      "pt-BR": "Um proeminente filósofo, líder reformista, jornalista e educador que foi pioneiro no moderno esclarecimento intelectual chinês e na educação dos jovens.",
      "de": "Ein prominenter Philosoph, Reformführer, Journalist und Pädagoge, der Pionier der modernen intellektuellen Aufklärung und Jugendbildung Chinas war.",
      "fr": "Un éminent philosophe, leader réformiste, journaliste et éducateur qui a été le pionnier de l'éducation intellectuelle et de l'éducation des jeunes de la Chine moderne.",
      "ru": "Выдающийся философ, реформистский лидер, журналист и педагог, пионер современного китайского интеллектуального просвещения и образования молодежи.",
      "ko": "현대 중국의 지적 계몽과 청소년 교육을 개척한 저명한 철학자, 개혁주의 지도자, 언론인, 교육자.",
      "ja": "著名な哲学者、改革派指導者、ジャーナリスト、教育者であり、現代中国の知的啓蒙と青少年教育の先駆者です。",
      "lo": "​ເປັນ​ນັກ​ປັດຊະຍາ​ທີ່​ມີ​ຊື່​ສຽງ, ຜູ້ນຳ​ການ​ປະຕິ​ຮູບ, ນັກ​ຂ່າວ, ​ແລະ​ນັກ​ສຶກສາ​ທີ່​ບຸກ​ເບີກ​ປັນຍາ​ຊົນ​ຈີນ​ທີ່​ທັນ​ສະ​ໄໝ​ແລະ​ການ​ສຶກສາ​ຊາວ​ໜຸ່ມ.",
      "th": "นักปรัชญาผู้มีชื่อเสียง ผู้นำนักปฏิรูป นักข่าว และนักการศึกษา ผู้บุกเบิกการตรัสรู้ทางปัญญาและการศึกษาเยาวชนของจีนสมัยใหม่",
      "ms": "Seorang ahli falsafah terkemuka, pemimpin reformis, wartawan, dan pendidik yang mempelopori pencerahan intelektual Cina moden dan pendidikan belia."
    },
    "achievements": {
      "es": "Lideró el movimiento de reforma de Wuxu y fue autor del influyente ensayo 'Oda a la China joven' (少年中国说), que inspiró a generaciones de jóvenes modernos.",
      "pt-BR": "Liderou o movimento de Reforma Wuxu e foi o autor do influente ensaio 'Ode à Jovem China' (少年中国说), inspirando gerações de jovens modernos.",
      "de": "Leitete die Wuxu-Reformbewegung und verfasste den einflussreichen Aufsatz „Ode an das junge China“ (少年中国说), der Generationen moderner Jugendlicher inspirierte.",
      "fr": "A dirigé le mouvement de réforme Wuxu et est l'auteur de l'essai influent « Ode à la jeune Chine » (少年中国说), inspirant des générations de jeunes modernes.",
      "ru": "Возглавил движение за реформы Усюй и написал влиятельное эссе «Ода молодому Китаю» (少年中国说), вдохновляющее поколения современной молодежи.",
      "ko": "우쉬(Wuxu) 개혁 운동을 주도하고 영향력 있는 에세이 '중국청년송(少年中國说)'을 집필하여 현대 젊은이들에게 영감을 주었습니다.",
      "ja": "無錫改革運動を主導し、影響力のあるエッセイ「少年中国说」を執筆し、何世代もの現代の若者にインスピレーションを与えた。",
      "lo": "ໄດ້​ນຳພາ​ການ​ເຄື່ອນ​ໄຫວ​ປະຕິ​ຮູບ​ເມືອງ​ອູ​ຊູ້​ແລະ​ໄດ້​ຂຽນ​ບົດ​ຂຽນ​ທີ່​ມີ​ອິດ​ທິພົນ​ຊື່​ສຽງ 'ໂອ​ດີ​ເຖິງ​ໜຸ່ມ​ຈີນ' (少年中国说), ສ້າງ​ແຮງ​ບັນດານ​ໃຈ​ໃຫ້​ຊາວ​ໜຸ່ມ​ຍຸກ​ສະ​ໄໝ​ໃໝ່.",
      "th": "เป็นผู้นำขบวนการปฏิรูป Wuxu และเขียนเรียงความที่มีอิทธิพล 'Ode to Young China' (少年中国说) ซึ่งสร้างแรงบันดาลใจให้กับเยาวชนยุคใหม่",
      "ms": "Memimpin gerakan Pembaharuan Wuxu dan mengarang esei berpengaruh 'Ode to Young China' (少年中国说), memberi inspirasi kepada generasi belia moden."
    },
    "dynasties": {
      "es": "Qing tardío / República de China",
      "pt-BR": "Final de Qing/República da China",
      "de": "Spätes Qing / Republik China",
      "fr": "Fin des Qing / République de Chine",
      "ru": "Поздний Цин / Китайская Республика",
      "ko": "청말 / 중화민국",
      "ja": "清末 / 中華民国",
      "lo": "ທ້າຍ Qing / ສາທາລະນະລັດຈີນ",
      "th": "ปลายชิง / สาธารณรัฐจีน",
      "ms": "Qing lewat / Republik China"
    }
  },
  {
    "name": "宋慈",
    "pinyin": "Sòng Cí",
    "dynasty": "Song Dynasty",
    "era": "1186–1249 AD",
    "description": "A brilliant judge and forensic scientist, widely regarded as the 'Father of Forensic Medicine' globally, developing systematic methods to examine crime scenes.",
    "achievement": "Wrote 'Collected Cases of Cleansing Rituals' (洗冤集录), the world's earliest systematic treatise on forensic medicine and autopsies.",
    "relatedChars": [
      "智",
      "明",
      "正",
      "信",
      "廉"
    ],
    "descriptions": {
      "es": "Un brillante juez y científico forense, ampliamente considerado como el \"padre de la medicina forense\" a nivel mundial, que desarrolló métodos sistemáticos para examinar las escenas del crimen.",
      "pt-BR": "Um brilhante juiz e cientista forense, amplamente considerado o “Pai da Medicina Forense” em todo o mundo, desenvolvendo métodos sistemáticos para examinar cenas de crimes.",
      "de": "Ein brillanter Richter und forensischer Wissenschaftler, der weltweit als „Vater der forensischen Medizin“ gilt und systematische Methoden zur Untersuchung von Tatorten entwickelt.",
      "fr": "Un brillant juge et médecin légiste, largement considéré comme le « père de la médecine légale » à l'échelle mondiale, développant des méthodes systématiques pour examiner les scènes de crime.",
      "ru": "Блестящий судья и судебно-медицинский эксперт, широко известный во всем мире как «отец судебной медицины», разрабатывающий систематические методы исследования мест преступлений.",
      "ko": "범죄 현장을 수사하는 체계적인 방법을 개발하는 뛰어난 판사이자 법의학자로, 전 세계적으로 '법의학의 아버지'로 널리 알려져 있습니다.",
      "ja": "優秀な裁判官であり法医学者であり、世界的に「法医学の父」として広く知られており、犯罪現場を調査するための体系的な手法を開発しています。",
      "lo": "ຜູ້ພິພາກສາທີ່ເກັ່ງກ້າ ແລະນັກວິທະຍາສາດດ້ານນິຕິສາດ, ຖືວ່າເປັນ 'ພໍ່ຂອງແພດສາດດ້ານນິຕິສາດ' ທົ່ວໂລກ, ພັດທະນາວິທີການທີ່ເປັນລະບົບເພື່ອກວດກາເບິ່ງເຫດການອາດຊະຍາກຳ.",
      "th": "ผู้พิพากษาและนักนิติวิทยาศาสตร์ที่เก่งกาจ ซึ่งได้รับการยกย่องอย่างกว้างขวางว่าเป็น \"บิดาแห่งนิติเวชศาสตร์\" ทั่วโลก เขาได้พัฒนาวิธีการตรวจสอบสถานที่เกิดเหตุอย่างเป็นระบบ",
      "ms": "Seorang hakim dan saintis forensik yang cemerlang, dianggap secara meluas sebagai 'Bapa Perubatan Forensik' di seluruh dunia, membangunkan kaedah sistematik untuk memeriksa tempat kejadian jenayah."
    },
    "achievements": {
      "es": "Escribió 'Casos recopilados de rituales de limpieza' (洗冤集录), el tratado sistemático más antiguo del mundo sobre medicina forense y autopsias.",
      "pt-BR": "Escreveu 'Casos coletados de rituais de limpeza' (洗冤集录), o primeiro tratado sistemático do mundo sobre medicina forense e autópsias.",
      "de": "Verfasste „Gesammelte Fälle von Reinigungsritualen“ (洗冤集录), die weltweit erste systematische Abhandlung über forensische Medizin und Autopsien.",
      "fr": "A écrit « Cas collectés de rituels de purification » (洗冤集录), le premier traité systématique au monde sur la médecine légale et les autopsies.",
      "ru": "Написал «Сборник случаев очищающих ритуалов» (洗冤集录), самый ранний в мире систематический трактат по судебной медицине и вскрытиям.",
      "ko": "법의학 및 부검에 관한 세계 최초의 체계적 논문인 '정의례집'(洗冤集录)을 집필했습니다.",
      "ja": "法医学と解剖に関する世界最古の体系的な論文「洗浄儀式集录」を執筆。",
      "lo": "ຂຽນ 'ການລວບລວມກໍລະນີຂອງການຊໍາລະລ້າງພິທີກໍາ' (洗冤集录), ການປິ່ນປົວທີ່ເປັນລະບົບທໍາອິດທີ່ສຸດໃນໂລກກ່ຽວກັບການປິ່ນປົວທາງດ້ານການແພດແລະການກວດສົບ.",
      "th": "เขียน 'Collected Cases of Cleaning Rituals' (洗冤集录) ซึ่งเป็นบทความเชิงระบบที่เก่าแก่ที่สุดในโลกเกี่ยวกับการแพทย์ทางนิติวิทยาศาสตร์และการชันสูตรพลิกศพ",
      "ms": "Menulis 'Kes Terkumpul Ritual Pembersihan' (洗冤集录), risalah sistematik terawal di dunia mengenai perubatan forensik dan bedah siasat."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "唐寅",
    "pinyin": "Táng Yín",
    "dynasty": "Ming Dynasty",
    "era": "1470–1524 AD",
    "description": "Famous by his courtesy name Tang Bohu, he was one of the 'Four Masters of the Ming Dynasty' in painting, renowned for his romantic poetry, calligraphy, and ink paintings.",
    "achievement": "Created master ink-wash paintings and poems celebrating life, mountains, and flowers, becoming a cultural icon of romantic freedom.",
    "relatedChars": [
      "画",
      "艺",
      "才",
      "逸",
      "雅"
    ],
    "descriptions": {
      "es": "Famoso por su nombre de cortesía Tang Bohu, fue uno de los \"Cuatro Maestros de la Dinastía Ming\" en pintura, famoso por su poesía romántica, caligrafía y pinturas en tinta.",
      "pt-BR": "Famoso pelo seu nome de cortesia Tang Bohu, foi um dos “Quatro Mestres da Dinastia Ming” na pintura, conhecido pela sua poesia romântica, caligrafia e pinturas a tinta.",
      "de": "Berühmt unter seinem Höflichkeitsnamen Tang Bohu, war er einer der „Vier Meister der Ming-Dynastie“ in der Malerei, bekannt für seine romantischen Gedichte, Kalligraphien und Tuschemalereien.",
      "fr": "Célèbre sous son nom de courtoisie Tang Bohu, il était l'un des « quatre maîtres de la dynastie Ming » en peinture, réputé pour sa poésie romantique, sa calligraphie et ses peintures à l'encre.",
      "ru": "Известный под своим любезным именем Тан Боху, он был одним из «четырех мастеров династии Мин» в живописи, известный своей романтической поэзией, каллиграфией и рисунками тушью.",
      "ko": "예명 Tang Bohu로 유명한 그는 회화 분야의 '명나라 사대' 중 한 명이며 낭만적인 시, 서예, 수묵화로 유명합니다.",
      "ja": "唐伯湖という礼名で有名な彼は、ロマンチックな詩、書道、水墨画で有名な絵画の「明代四大巨匠」の一人です。",
      "lo": "ມີຊື່ສຽງໂດ່ງດັງດ້ວຍນາມມະຍົດຂອງລາວ Tang Bohu, ລາວແມ່ນໜຶ່ງໃນ 'ເຈົ້ານາຍ 4 ຄົນຂອງລາຊະວົງມິງ' ທາງດ້ານສີລະປະ, ມີຊື່ສຽງໂດ່ງດັງຈາກບົດກະວີທີ່ໂລແມນຕິກ, ການພິມຂຽນ, ແລະສີມຶກ.",
      "th": "มีชื่อเสียงจากชื่อรองของเขา Tang Bohu เขาเป็นหนึ่งใน 'สี่ปรมาจารย์แห่งราชวงศ์หมิง' ในการวาดภาพ ซึ่งมีชื่อเสียงจากบทกวีโรแมนติก การประดิษฐ์ตัวอักษร และภาพวาดหมึก",
      "ms": "Terkenal dengan nama ihsannya Tang Bohu, beliau adalah salah seorang daripada 'Empat Sarjana Dinasti Ming' dalam lukisan, terkenal dengan puisi romantik, kaligrafi dan lukisan dakwat."
    },
    "achievements": {
      "es": "Creó pinturas maestras con tinta y poemas que celebran la vida, las montañas y las flores, convirtiéndose en un ícono cultural de la libertad romántica.",
      "pt-BR": "Criou pinturas e poemas magistrais celebrando a vida, as montanhas e as flores, tornando-se um ícone cultural de liberdade romântica.",
      "de": "Er schuf meisterhafte Tuschemalereien und Gedichte, in denen er das Leben, die Berge und die Blumen feierte, und wurde zu einer kulturellen Ikone der romantischen Freiheit.",
      "fr": "Il a créé des peintures et des poèmes à l'encre de maître célébrant la vie, les montagnes et les fleurs, devenant ainsi une icône culturelle de la liberté romantique.",
      "ru": "Создал мастерские картины и стихи, прославляющие жизнь, горы и цветы, став культурным символом романтической свободы.",
      "ko": "생명, 산, 꽃을 찬양하는 수묵화와 시를 창작하여 낭만적인 자유를 상징하는 문화적 아이콘이 되었습니다.",
      "ja": "生命、山、花を讃える傑作水墨画や詩を創作し、ロマンチックな自由の文化的象徴となりました。",
      "lo": "ໄດ້ສ້າງຮູບແຕ້ມ ແລະບົດກະວີເພື່ອສະເຫຼີມສະຫຼອງຊີວິດ, ພູເຂົາ, ແລະດອກໄມ້, ກາຍເປັນສັນຍາລັກທາງວັດທະນະທຳແຫ່ງອິດສະລະພາບໂລແມນຕິກ.",
      "th": "สร้างภาพวาดและบทกวีหมึกล้างระดับปรมาจารย์ที่เฉลิมฉลองชีวิต ภูเขา และดอกไม้ กลายเป็นสัญลักษณ์ทางวัฒนธรรมของอิสรภาพที่โรแมนติก",
      "ms": "Mencipta lukisan dan puisi pencuci dakwat induk yang meraikan kehidupan, gunung dan bunga, menjadi ikon budaya kebebasan romantis."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "许慎",
    "pinyin": "Xǔ Shèn",
    "dynasty": "Han Dynasty",
    "era": "58–147 AD",
    "description": "A prominent philologist, linguist, and scholar who created the world's first etymological dictionary, explaining the origins and composition of Chinese characters.",
    "achievement": "Authored 'Shuowen Jiezi' (说文解字), standardizing character analysis and creating the radical system still used to organize Chinese dictionaries.",
    "relatedChars": [
      "文",
      "学",
      "博",
      "正",
      "理"
    ],
    "descriptions": {
      "es": "Destacado filólogo, lingüista y erudito que creó el primer diccionario etimológico del mundo, que explica los orígenes y la composición de los caracteres chinos.",
      "pt-BR": "Um proeminente filólogo, linguista e estudioso que criou o primeiro dicionário etimológico do mundo, explicando as origens e a composição dos caracteres chineses.",
      "de": "Ein bekannter Philologe, Linguist und Gelehrter, der das weltweit erste etymologische Wörterbuch erstellte und den Ursprung und die Zusammensetzung chinesischer Schriftzeichen erklärte.",
      "fr": "Un éminent philologue, linguiste et érudit qui a créé le premier dictionnaire étymologique au monde, expliquant les origines et la composition des caractères chinois.",
      "ru": "Выдающийся филолог, лингвист и учёный, создавший первый в мире этимологический словарь, объясняющий происхождение и состав китайских иероглифов.",
      "ko": "한자의 어원과 구성을 설명하는 세계 최초의 어원사전을 만든 저명한 문헌학자, 언어학자, 학자.",
      "ja": "著名な文献学者、言語学者、学者であり、漢字の起源と構成を説明する世界初の語源辞典を作成しました。",
      "lo": "ນັກປັດຊະຍາ, ນັກພາສາສາດ, ແລະນັກວິຊາການທີ່ມີຊື່ສຽງ, ຜູ້ທີ່ສ້າງວັດຈະນານຸກົມ etymological ທໍາອິດຂອງໂລກ, ອະທິບາຍຕົ້ນກໍາເນີດແລະອົງປະກອບຂອງຕົວອັກສອນຈີນ.",
      "th": "นักปรัชญา นักภาษาศาสตร์ และนักวิชาการที่มีชื่อเสียง ผู้สร้างพจนานุกรมนิรุกติศาสตร์แห่งแรกของโลก โดยอธิบายต้นกำเนิดและองค์ประกอบของตัวอักษรจีน",
      "ms": "Seorang ahli filologi, ahli bahasa dan sarjana terkemuka yang mencipta kamus etimologi pertama di dunia, menerangkan asal usul dan komposisi aksara Cina."
    },
    "achievements": {
      "es": "Fue autor de 'Shuowen Jiezi' (说文解字), estandarizando el análisis de caracteres y creando el sistema radical que todavía se utiliza para organizar los diccionarios chinos.",
      "pt-BR": "Foi o autor de 'Shuowen Jiezi' (说文解字), padronizando a análise de caracteres e criando o sistema radical ainda usado para organizar dicionários chineses.",
      "de": "Autor von „Shuowen Jiezi“ (说文解字), der die Zeichenanalyse standardisierte und das radikale System schuf, das noch immer zur Organisation chinesischer Wörterbücher verwendet wird.",
      "fr": "Auteur de « Shuowen Jiezi » (说文解字), normalisant l'analyse des caractères et créant le système radical encore utilisé pour organiser les dictionnaires chinois.",
      "ru": "Автор «Шуовэнь Цзецзы» (说文解字), стандартизирующего анализ символов и создающего радикальную систему, до сих пор используемую для организации китайских словарей.",
      "ko": "문자 분석을 표준화하고 여전히 중국어 사전을 구성하는 데 사용되는 급진적인 시스템을 창안한 'Shuowen Jiezi'(说文解字)를 저술했습니다.",
      "ja": "「说文解字」を著し、文字分析を標準化し、現在でも中国語の辞書を編成するために使用されている急進的なシステムを作成しました。",
      "lo": "ຜູ້ຂຽນ 'Shuowen Jiezi' (说文解字), ມາດຕະຖານການວິເຄາະລັກສະນະແລະການສ້າງລະບົບຮາກທີ່ຍັງໃຊ້ໃນການຈັດຕັ້ງວັດຈະນານຸກົມຈີນ.",
      "th": "ประพันธ์ 'Shuowen Jiezi' (说文解字) ซึ่งสร้างมาตรฐานการวิเคราะห์ตัวอักษรและการสร้างระบบที่รุนแรงที่ยังคงใช้ในการจัดระเบียบพจนานุกรมภาษาจีน",
      "ms": "Mengarang 'Shuowen Jiezi' (说文解字), menyeragamkan analisis aksara dan mencipta sistem radikal yang masih digunakan untuk menyusun kamus Cina."
    },
    "dynasties": {
      "es": "Dinastía Han",
      "pt-BR": "Dinastia Han",
      "de": "Han-Dynastie",
      "fr": "Dynastie Han",
      "ru": "Династия Хань",
      "ko": "한나라",
      "ja": "漢の時代",
      "lo": "ລາຊະວົງ Han",
      "th": "ราชวงศ์ฮั่น",
      "ms": "Dinasti Han"
    }
  },
  {
    "name": "韩非",
    "pinyin": "Hán Fēi",
    "dynasty": "Warring States Period",
    "era": "280–233 BC",
    "description": "A brilliant philosopher and prince of the State of Han, who synthesized Legalist philosophy (Fa, Shu, Shi) emphasizing the rule of law and state power.",
    "achievement": "Authored the 'Han Feizi' (韩非子), which served as the primary administrative guide for Emperor Qin Shi Huang to unify and govern China.",
    "relatedChars": [
      "智",
      "理",
      "法",
      "强",
      "正"
    ],
    "descriptions": {
      "es": "Un brillante filósofo y príncipe del Estado Han, que sintetizó la filosofía legalista (Fa, Shu, Shi) enfatizando el estado de derecho y el poder estatal.",
      "pt-BR": "Um brilhante filósofo e príncipe do Estado de Han, que sintetizou a filosofia legalista (Fa, Shu, Shi) enfatizando o estado de direito e o poder do Estado.",
      "de": "Ein brillanter Philosoph und Prinz des Staates Han, der die legalistische Philosophie (Fa, Shu, Shi) zusammenfasste und dabei Rechtsstaatlichkeit und Staatsmacht betonte.",
      "fr": "Brillant philosophe et prince de l'État de Han, qui a synthétisé la philosophie légaliste (Fa, Shu, Shi) mettant l'accent sur l'État de droit et le pouvoir de l'État.",
      "ru": "Блестящий философ и правитель государства Хань, синтезировавший легистскую философию (Фа, Шу, Ши), подчеркивающую верховенство закона и государственную власть.",
      "ko": "법치와 국가권력을 강조하는 법가철학(법수사)을 종합한 뛰어난 철학자이자 한나라의 왕자.",
      "ja": "法の支配と国家権力を強調する法主義哲学（法・書・師）を総合した漢国の天才哲学者であり王子。",
      "lo": "ເປັນ​ນັກ​ປັດ​ຊະ​ຍາ​ຜູ້​ສະ​ອາດ​ແລະ​ເຈົ້າ​ຊາຍ​ແຫ່ງ​ລັດ Han, ຜູ້​ທີ່​ສັງ​ເຄາະ​ປັດ​ຊະ​ຍາ​ກົດ​ຫມາຍ (Fa, Shu, Shi) ເນັ້ນ​ຫນັກ​ໃສ່​ລະ​ບຽບ​ກົດ​ຫມາຍ​ແລະ​ອໍາ​ນາດ​ຂອງ​ລັດ​.",
      "th": "นักปรัชญาผู้ชาญฉลาดและเจ้าชายแห่งรัฐฮั่น ผู้ซึ่งสังเคราะห์ปรัชญานักกฎหมาย (Fa, Shu, Shi) โดยเน้นหลักนิติธรรมและอำนาจรัฐ",
      "ms": "Seorang ahli falsafah yang cemerlang dan putera Negara Han, yang mensintesis falsafah Legalist (Fa, Shu, Shi) yang menekankan kedaulatan undang-undang dan kuasa negara."
    },
    "achievements": {
      "es": "Fue autor del 'Han Feizi' (韩非子), que sirvió como guía administrativa principal para que el emperador Qin Shi Huang unificara y gobernara China.",
      "pt-BR": "Foi o autor de 'Han Feizi' (韩非子), que serviu como principal guia administrativo para o imperador Qin Shi Huang unificar e governar a China.",
      "de": "Verfasser des „Han Feizi“ (韩非子), das Kaiser Qin Shi Huang als wichtigster Verwaltungsleitfaden für die Vereinigung und Regierung Chinas diente.",
      "fr": "Il est l'auteur du « Han Feizi » (韩非子), qui a servi de principal guide administratif à l'empereur Qin Shi Huang pour unifier et gouverner la Chine.",
      "ru": "Автор «Хань Фэйцзы» (韩非子), который служил основным административным руководством для императора Цинь Шихуана по объединению Китая и управлению им.",
      "ko": "진시황이 중국을 통일하고 통치하는 주요 행정 지침이 된 『한비자(韩不子)』를 저술했다.",
      "ja": "秦の始皇帝が中国を統一し統治するための主要な行政ガイドとして機能した「漢非子」を著しました。",
      "lo": "ຂຽນ 'Han Feizi​' (韩非子​)​, ເຊິ່ງ​ເປັນ​ຄູ່​ມື​ການ​ບໍ​ລິ​ຫານ​ຕົ້ນ​ຕໍ​ຂອງ​ຈັກ​ກະ​ພັດ Qin Shi Huang ເພື່ອ​ເປັນ​ເອ​ກະ​ພາບ​ແລະ​ການ​ປົກ​ຄອງ​ປະ​ເທດ​ຈີນ​.",
      "th": "ประพันธ์ 'Han Feizi' (韩非子) ซึ่งทำหน้าที่เป็นแนวทางการบริหารเบื้องต้นสำหรับจักรพรรดิ Qin Shi Huang เพื่อรวบรวมและปกครองประเทศจีน",
      "ms": "Mengarang 'Han Feizi' (韩非子), yang berfungsi sebagai panduan pentadbiran utama bagi Maharaja Qin Shi Huang untuk menyatukan dan mentadbir China."
    },
    "dynasties": {
      "es": "Período de los Estados Combatientes",
      "pt-BR": "Período dos Reinos Combatentes",
      "de": "Zeit der Streitenden Reiche",
      "fr": "Période des Royaumes combattants",
      "ru": "Период Воюющих царств",
      "ko": "전국시대",
      "ja": "戦国時代",
      "lo": "ໄລຍະລັດສົງຄາມ",
      "th": "ยุคแห่งการสู้รบระหว่างรัฐ",
      "ms": "Zaman Negara Berperang"
    }
  },
  {
    "name": "冯梦龙",
    "pinyin": "Féng Mèng Lóng",
    "dynasty": "Ming Dynasty",
    "era": "1574–1646 AD",
    "description": "A celebrated writer and poet who compiled and edited vernacular short stories, preserving the daily life, folk wisdom, and romances of late Ming society.",
    "achievement": "Compiled the 'Sanyan' (三言) collection of short stories, representing the peak of ancient Chinese vernacular short-story fiction.",
    "relatedChars": [
      "文",
      "梦",
      "诗",
      "智",
      "和"
    ],
    "descriptions": {
      "es": "Célebre escritor y poeta que compiló y editó cuentos vernáculos, preservando la vida cotidiana, la sabiduría popular y los romances de la sociedad Ming tardía.",
      "pt-BR": "Um célebre escritor e poeta que compilou e editou contos vernáculos, preservando a vida cotidiana, a sabedoria popular e os romances da sociedade Ming tardia.",
      "de": "Ein gefeierter Schriftsteller und Dichter, der volkssprachliche Kurzgeschichten zusammenstellte und herausgab und so das tägliche Leben, die Volksweisheiten und Liebesromane der späten Ming-Gesellschaft bewahrte.",
      "fr": "Écrivain et poète célèbre qui a compilé et édité des nouvelles vernaculaires, préservant la vie quotidienne, la sagesse populaire et les romans de la fin de la société Ming.",
      "ru": "Знаменитый писатель и поэт, который собирал и редактировал народные рассказы, сохраняя повседневную жизнь, народную мудрость и романтику общества позднего Мин.",
      "ko": "명나라 말기 사회의 일상생활과 민중의 지혜, 로망스를 보존하면서 토속 단편소설을 편찬하고 편집한 저명한 작가이자 시인.",
      "ja": "明後期の社会の日常生活、民間の知恵、ロマンスを保存しながら、現地の短編小説を編纂、編集した著名な作家兼詩人。",
      "lo": "ນັກ​ປະ​ພັນ​ນັກ​ກະ​ວີ​ຜູ້​ສະ​ເຫຼີມ​ສະ​ຫຼອງ​ທີ່​ໄດ້​ປະ​ກອບ​ແລະ​ແກ້​ໄຂ​ເລື່ອງ​ສັ້ນ​ພື້ນ​ເມືອງ​, ການ​ປົກ​ປັກ​ຮັກ​ສາ​ຊີ​ວິດ​ປະ​ຈໍາ​ວັນ​, ພູມ​ປັນ​ຍາ​ພື້ນ​ເມືອງ​, ແລະ​ຄວາມ​ຮັກ​ຂອງ​ສັງ​ຄົມ​ໃນ​ຕອນ​ທ້າຍ​ຂອງ Ming​.",
      "th": "นักเขียนและกวีชื่อดังผู้รวบรวมและเรียบเรียงเรื่องสั้นภาษาถิ่น โดยอนุรักษ์ชีวิตประจำวัน ภูมิปัญญาพื้นบ้าน และความโรแมนติกของสังคมราชวงศ์หมิงตอนปลาย",
      "ms": "Seorang penulis dan penyair terkenal yang menyusun dan menyunting cerpen vernakular, memelihara kehidupan seharian, kebijaksanaan rakyat, dan percintaan masyarakat Ming lewat."
    },
    "achievements": {
      "es": "Compiló la colección de cuentos 'Sanyan' (三言), que representa la cima de la ficción de cuentos vernáculos chinos antiguos.",
      "pt-BR": "Compilou a coleção de contos 'Sanyan' (三言), representando o auge da antiga ficção vernácula chinesa.",
      "de": "Zusammenstellung der Kurzgeschichtensammlung „Sanyan“ (三言), die den Höhepunkt der altchinesischen volkssprachlichen Kurzgeschichtenliteratur darstellt.",
      "fr": "Compilation du recueil de nouvelles « Sanyan » (三言), représentant l'apogée de la fiction de nouvelles vernaculaires chinoises anciennes.",
      "ru": "Составил сборник рассказов «Саньян» (三言), представляющий собой вершину древнекитайской народной художественной литературы.",
      "ko": "중국 고대 단편소설의 정점을 대표하는 단편소설집 '삼옌(三言)'을 편찬했다.",
      "ja": "古代中国の俗語短編小説の頂点を代表する短編小説集『三言』を編纂。",
      "lo": "​ໄດ້​ຮວບ​ຮວມ​ປຶ້ມ​ເລື່ອງ​ສັ້ນ​ຊັນ​ນານ (三言) ທີ່​ເປັນ​ຕົວ​ແທນ​ຂອງ​ນິທານ​ເລື່ອງ​ສັ້ນ​ພື້ນ​ເມືອງ​ຂອງ​ຈີນ​ບູຮານ.",
      "th": "รวบรวมเรื่องสั้น 'ซันหยาน' (三言) ซึ่งเป็นตัวแทนของนวนิยายเรื่องสั้นพื้นถิ่นจีนโบราณ",
      "ms": "Menyusun koleksi cerpen 'Sanyan' (三言), mewakili kemuncak fiksyen cerpen vernakular Cina purba."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "邓稼先",
    "pinyin": "Dèng Jià Xiān",
    "dynasty": "PRC",
    "era": "1924–1986 AD",
    "description": "A legendary nuclear physicist and academician, revered as the 'Father of China's Nuclear Program' for leading the development of China's atomic and hydrogen bombs.",
    "achievement": "Directed the design and successful testing of China's atomic bomb (1964) and hydrogen bomb (1967), securing national defense.",
    "relatedChars": [
      "学",
      "志",
      "勇",
      "坚",
      "强"
    ],
    "descriptions": {
      "es": "Un legendario físico y académico nuclear, venerado como el \"padre del programa nuclear de China\" por liderar el desarrollo de las bombas atómicas y de hidrógeno de China.",
      "pt-BR": "Um lendário físico nuclear e académico, reverenciado como o “Pai do Programa Nuclear da China” por liderar o desenvolvimento das bombas atómicas e de hidrogénio da China.",
      "de": "Ein legendärer Kernphysiker und Akademiker, der als „Vater des chinesischen Nuklearprogramms“ verehrt wird, da er die Entwicklung der Atom- und Wasserstoffbomben Chinas leitete.",
      "fr": "Physicien nucléaire et académicien légendaire, vénéré comme le « père du programme nucléaire chinois » pour avoir dirigé le développement des bombes atomiques et à hydrogène de la Chine.",
      "ru": "Легендарный физик-ядерщик и академик, почитаемый как «отец ядерной программы Китая» за руководство разработкой китайской атомной и водородной бомбы.",
      "ko": "전설적인 핵물리학자이자 학자로, 중국의 원자폭탄과 수소폭탄 개발을 주도하여 '중국 핵 프로그램의 아버지'로 추앙받습니다.",
      "ja": "伝説的な核物理学者であり学者であり、中国の原水爆開発を主導したことで「中国核計画の父」として崇められている。",
      "lo": "ນັກຟິສິກ ແລະ ນັກວິຊາການດ້ານນິວເຄລຍທີ່ມີຊື່ສຽງໂດ່ງດັງ, ໄດ້ຮັບການເຄົາລົບນັບຖືເປັນ 'ພໍ່ຂອງໂຄງການນິວເຄລຍຂອງຈີນ' ໃນການນໍາພາການພັດທະນາລະເບີດປະລໍາມະນູ ແລະ hydrogen ຂອງຈີນ.",
      "th": "นักฟิสิกส์นิวเคลียร์และนักวิชาการระดับตำนาน ได้รับการยกย่องว่าเป็น \"บิดาแห่งโครงการนิวเคลียร์ของจีน\" สำหรับการเป็นผู้นำการพัฒนาระเบิดปรมาณูและไฮโดรเจนของจีน",
      "ms": "Seorang ahli fizik dan ahli akademik nuklear legenda, dihormati sebagai 'Bapa Program Nuklear China' kerana mengetuai pembangunan bom atom dan hidrogen China."
    },
    "achievements": {
      "es": "Dirigió el diseño y las pruebas exitosas de la bomba atómica (1964) y la bomba de hidrógeno (1967) de China, asegurando la defensa nacional.",
      "pt-BR": "Dirigiu o projeto e os testes bem-sucedidos da bomba atômica (1964) e da bomba de hidrogênio (1967) da China, garantindo a defesa nacional.",
      "de": "Leitete den Entwurf und die erfolgreichen Tests der chinesischen Atombombe (1964) und der Wasserstoffbombe (1967) und sicherte so die Landesverteidigung.",
      "fr": "Dirigé la conception et les tests réussis de la bombe atomique chinoise (1964) et de la bombe à hydrogène (1967), assurant ainsi la défense nationale.",
      "ru": "Руководил разработкой и успешными испытаниями китайской атомной бомбы (1964 г.) и водородной бомбы (1967 г.), обеспечивая национальную оборону.",
      "ko": "중국의 원자폭탄(1964년)과 수소폭탄(1967년)의 설계와 성공적인 시험을 지휘하여 국방력을 확보했다.",
      "ja": "中国の原爆（1964年）と水爆（1967年）の設計と実験の成功を指揮し、国防を確保した。",
      "lo": "ຊີ້​ນໍາ​ການ​ອອກ​ແບບ​ແລະ​ການ​ທົດ​ສອບ​ຜົນ​ສໍາ​ເລັດ​ຂອງ​ລູກ​ລະ​ເບີດ​ປະ​ລໍາ​ມະ​ນູ​ຂອງ​ຈີນ (1964​) ແລະ​ລະ​ເບີດ​ໄຮ​ໂດ​ຣ​ເຈນ (1967​)​, ຮັບປະກັນ​ການ​ປ້ອງ​ກັນ​ປະ​ເທດ​ຊາດ​.",
      "th": "กำกับการออกแบบและการทดสอบระเบิดปรมาณูของจีน (พ.ศ. 2507) และระเบิดไฮโดรเจน (พ.ศ. 2510) ที่ประสบความสำเร็จ เพื่อป้องกันประเทศ",
      "ms": "Mengarahkan reka bentuk dan ujian yang berjaya bagi bom atom China (1964) dan bom hidrogen (1967), memastikan pertahanan negara."
    },
    "dynasties": {
      "es": "República Popular China",
      "pt-BR": "RPC",
      "de": "VR China",
      "fr": "RPC",
      "ru": "КНР",
      "ko": "중국",
      "ja": "中国",
      "lo": "PRC",
      "th": "ประเทศสาธารณรัฐประชาชนจีน",
      "ms": "PRC"
    }
  },
  {
    "name": "曹操",
    "pinyin": "Cáo Cāo",
    "dynasty": "Three Kingdoms",
    "era": "155–220 AD",
    "description": "A legendary warlord, political strategist, and poet who laid the foundation for the state of Cao Wei. He is one of the most capable and complex leaders in Chinese history.",
    "achievement": "Unified northern China, established state farming reforms, and composed martial and nature poetry that defined the Jian'an literary style.",
    "relatedChars": [
      "雄",
      "志",
      "文",
      "豪",
      "威"
    ],
    "descriptions": {
      "es": "Un legendario señor de la guerra, estratega político y poeta que sentó las bases del estado de Cao Wei. Es uno de los líderes más capaces y complejos de la historia de China.",
      "pt-BR": "Um lendário senhor da guerra, estrategista político e poeta que lançou as bases para o estado de Cao Wei. Ele é um dos líderes mais capazes e complexos da história chinesa.",
      "de": "Ein legendärer Kriegsherr, politischer Stratege und Dichter, der den Grundstein für den Staat Cao Wei legte. Er ist einer der fähigsten und komplexesten Führer in der chinesischen Geschichte.",
      "fr": "Un chef de guerre légendaire, un stratège politique et un poète qui a jeté les bases de l'État de Cao Wei. Il est l’un des dirigeants les plus compétents et les plus complexes de l’histoire chinoise.",
      "ru": "Легендарный военачальник, политический стратег и поэт, заложивший основу государства Цао Вэй. Он один из самых способных и сложных лидеров в истории Китая.",
      "ko": "조위(曹魏) 국가의 기초를 다진 전설적인 군벌, 정치 전략가, 시인. 그는 중국 역사상 가장 유능하고 복잡한 지도자 중 한 명이다.",
      "ja": "曹魏の国の基礎を築いた伝説の武将、政治戦略家、詩人。彼は中国史上最も有能で複雑な指導者の一人です。",
      "lo": "​ແມ່ນ​ນັກຮົບ​ທີ່​ມີ​ຊື່​ສຽງ, ນັກ​ຍຸດ​ທະ​ສາດ​ການ​ເມືອງ, ນັກ​ກະວີ​ທີ່​ໄດ້​ວາງ​ຮາກ​ຖານ​ໃຫ້​ລັດ​ກາວ​ເວີຍ. ລາວ​ເປັນ​ຜູ້​ນໍາ​ທີ່​ມີ​ຄວາມ​ສາມາດ​ແລະ​ສັບສົນ​ທີ່​ສຸດ​ໃນ​ປະຫວັດສາດ​ຂອງ​ຈີນ.",
      "th": "ขุนศึกในตำนาน นักยุทธศาสตร์ทางการเมือง และกวีผู้วางรากฐานให้กับรัฐ Cao Wei เขาเป็นหนึ่งในผู้นำที่มีความสามารถและซับซ้อนที่สุดในประวัติศาสตร์จีน",
      "ms": "Seorang panglima perang legenda, ahli strategi politik dan penyair yang meletakkan asas bagi negeri Cao Wei. Beliau adalah salah seorang pemimpin yang paling berkebolehan dan kompleks dalam sejarah China."
    },
    "achievements": {
      "es": "Unificó el norte de China, estableció reformas agrícolas estatales y compuso poesía marcial y sobre la naturaleza que definió el estilo literario de Jian'an.",
      "pt-BR": "Unificou o norte da China, estabeleceu reformas agrícolas estatais e compôs poesia marcial e natural que definiu o estilo literário Jian'an.",
      "de": "Vereinigte Nordchina, führte staatliche Agrarreformen ein und verfasste Kriegs- und Naturgedichte, die den Jian'an-Literaturstil definierten.",
      "fr": "Unification du nord de la Chine, mise en place de réformes agricoles d'État et composition de poésie martiale et naturelle qui définissent le style littéraire Jian'an.",
      "ru": "Объединил Северный Китай, провел реформы в государственном сельском хозяйстве и сочинил поэзию боевых искусств и природы, определившую литературный стиль Цзяньань.",
      "ko": "중국 북부를 통일하고, 국가 농업 개혁을 확립했으며, 건안 문학 스타일을 정의하는 무술시와 자연시를 작곡했습니다.",
      "ja": "中国北部を統一し、国営農業改革を確立し、建安の文学スタイルを定義する武侠詩と自然詩を作曲しました。",
      "lo": "ພາກ​ເຫນືອ​ຂອງ​ຈີນ​ເປັນ​ເອ​ກະ​ພາບ​, ສ້າງ​ຕັ້ງ​ການ​ປະ​ຕິ​ຮູບ​ການ​ກະ​ສິ​ກໍາ​ຂອງ​ລັດ​, ແລະ​ປະ​ກອບ​ບົດ​ກະ​ວີ martial ແລະ​ທໍາ​ມະ​ຊາດ​ທີ່​ກໍາ​ນົດ​ຮູບ​ແບບ​ວັນ​ນະ​ຄະ​ດີ Jian'an​.",
      "th": "จีนตอนเหนือที่รวมเป็นหนึ่งเดียว ก่อตั้งการปฏิรูปการเกษตรของรัฐ และแต่งบทกวีเกี่ยวกับการต่อสู้และธรรมชาติที่กำหนดรูปแบบวรรณกรรมของ Jian'an",
      "ms": "China utara bersatu, mewujudkan pembaharuan pertanian negeri, dan mengarang puisi mempertahankan diri dan alam semula jadi yang mentakrifkan gaya sastera Jian'an."
    },
    "dynasties": {
      "es": "Tres Reinos",
      "pt-BR": "Três Reinos",
      "de": "Drei Königreiche",
      "fr": "Trois Royaumes",
      "ru": "Троецарствие",
      "ko": "삼국지",
      "ja": "三国志",
      "lo": "ສາມອານາຈັກ",
      "th": "สามก๊ก",
      "ms": "Tiga Kerajaan"
    }
  },
  {
    "name": "彭祖",
    "pinyin": "Péng Zǔ",
    "dynasty": "Shang Dynasty",
    "era": "Legendary",
    "description": "A mythological figure and ancestor granted the State of Peng. In Chinese folklore, he is the ultimate symbol of longevity, health, and Qigong cultivation.",
    "achievement": "In folklore, lived for over 800 years, establishing early principles of dietary therapy, Daoist breathing, and physical health cultivation.",
    "relatedChars": [
      "寿",
      "康",
      "安",
      "清",
      "德"
    ],
    "descriptions": {
      "es": "Una figura mitológica y un antepasado concedido el Estado de Peng. En el folclore chino, es el máximo símbolo de longevidad, salud y cultivo de Qigong.",
      "pt-BR": "Uma figura mitológica e ancestral concedido ao Estado de Peng. No folclore chinês, ele é o símbolo máximo de longevidade, saúde e cultivo de Qigong.",
      "de": "Eine mythologische Figur und ein Vorfahre, die dem Staat Peng verliehen wurden. In der chinesischen Folklore ist er das ultimative Symbol für Langlebigkeit, Gesundheit und Qigong-Kultivierung.",
      "fr": "Figure mythologique et ancêtre qui a accordé l'État de Peng. Dans le folklore chinois, il est le symbole ultime de la longévité, de la santé et de la culture du Qigong.",
      "ru": "Мифологический персонаж и предок, даровавший государство Пэн. В китайском фольклоре он является высшим символом долголетия, здоровья и совершенствования цигун.",
      "ko": "펑나라에 하사된 신화 속의 인물이자 조상. 중국 민속에서 그는 장수, 건강, 기공 수련의 궁극적인 상징입니다.",
      "ja": "神話上の人物であり、彭国を与えられた祖先。中国の民間伝承では、彼は長寿、健康、気功の育成の究極の象徴です。",
      "lo": "A mythological ຕົວ​ເລກ​ແລະ​ບັນ​ພະ​ບຸ​ລຸດ​ອະ​ນຸ​ຍາດ​ໃຫ້​ລັດ​ຂອງ Peng​. ໃນນິທານພື້ນເມືອງຂອງຈີນ, ລາວເປັນສັນຍາລັກສູງສຸດຂອງອາຍຸຍືນ, ສຸຂະພາບ, ແລະການປູກຝັງ Qigong.",
      "th": "บุคคลในตำนานและบรรพบุรุษได้รับพระราชทานสถานะเผิง ในนิทานพื้นบ้านจีน เขาเป็นสัญลักษณ์สูงสุดของการมีอายุยืนยาว สุขภาพ และการฝึกชี่กง",
      "ms": "Seorang tokoh mitologi dan moyang menganugerahkan Negeri Peng. Dalam cerita rakyat Cina, dia adalah simbol utama umur panjang, kesihatan, dan penanaman Qigong."
    },
    "achievements": {
      "es": "En el folclore, vivió durante más de 800 años y estableció los primeros principios de la terapia dietética, la respiración taoísta y el cultivo de la salud física.",
      "pt-BR": "No folclore, viveu por mais de 800 anos, estabelecendo os primeiros princípios da terapia dietética, da respiração taoísta e do cultivo da saúde física.",
      "de": "In der Folklore wird es seit über 800 Jahren gelebt und etabliert frühe Prinzipien der Ernährungstherapie, der daoistischen Atmung und der Kultivierung der körperlichen Gesundheit.",
      "fr": "Dans le folklore, a vécu pendant plus de 800 ans, établissant les premiers principes de la thérapie diététique, de la respiration taoïste et de la culture de la santé physique.",
      "ru": "В фольклоре прожил более 800 лет, установив ранние принципы диетической терапии, даосского дыхания и совершенствования физического здоровья.",
      "ko": "민간전승에서는 800년 넘게 살면서 식이요법, 도교 호흡, 신체 건강 수양의 초기 원리를 확립했습니다.",
      "ja": "民間伝承では、800 年以上生き、食事療法、道教の呼吸法、身体的健康の育成の初期の原則を確立しました。",
      "lo": "​ໃນ​ນິທານ​ພື້ນ​ເມືອງ, ມີ​ຊີວິດ​ຢູ່​ເປັນ​ເວລາ 800 ກວ່າ​ປີ, ​ໄດ້​ສ້າງ​ຫຼັກການ​ຕົ້ນ​ຂອງ​ການ​ປິ່ນປົວ​ດ້ວຍ​ອາຫານ, ການ​ຫາຍ​ໃຈ Daoist, ​ແລະ​ການ​ປູກຝັງ​ສຸຂະພາບ​ຮ່າງກາຍ.",
      "th": "ในนิทานพื้นบ้าน มีอายุมากกว่า 800 ปี ก่อตั้งหลักการเบื้องต้นของการบำบัดด้วยอาหาร การหายใจของลัทธิเต๋า และการปลูกฝังสุขภาพกาย",
      "ms": "Dalam cerita rakyat, hidup selama lebih 800 tahun, mewujudkan prinsip awal terapi diet, pernafasan Taois, dan penanaman kesihatan fizikal."
    },
    "dynasties": {
      "es": "Dinastía Shang",
      "pt-BR": "Dinastia Shang",
      "de": "Shang-Dynastie",
      "fr": "Dynastie Shang",
      "ru": "Династия Шан",
      "ko": "상나라",
      "ja": "殷の時代",
      "lo": "ລາຊະວົງຊາງ",
      "th": "ราชวงศ์ซาง",
      "ms": "Dinasti Shang"
    }
  },
  {
    "name": "曾国藩",
    "pinyin": "Zēng Guó Fān",
    "dynasty": "Qing Dynasty",
    "era": "1811–1872 AD",
    "description": "A monumental Confucian statesman, general, and writer. He reformed the imperial army and was celebrated for his strict self-discipline and educational family letters.",
    "achievement": "Defended the Qing Dynasty, launched the Self-Strengthening Movement (early industrialization), and left behind 'Zeng Guofan's Family Letters' (曾国藩家书).",
    "relatedChars": [
      "德",
      "学",
      "修",
      "忠",
      "信"
    ],
    "descriptions": {
      "es": "Un monumental estadista, general y escritor confuciano. Reformó el ejército imperial y fue célebre por su estricta autodisciplina y sus cartas educativas a la familia.",
      "pt-BR": "Um monumental estadista, general e escritor confucionista. Ele reformou o exército imperial e foi celebrado por sua estrita autodisciplina e cartas familiares educativas.",
      "de": "Ein monumentaler konfuzianistischer Staatsmann, General und Schriftsteller. Er reformierte die kaiserliche Armee und wurde für seine strenge Selbstdisziplin und seine erzieherischen Familienbriefe gefeiert.",
      "fr": "Un homme d'État, général et écrivain confucianiste monumental. Il réforma l'armée impériale et fut célèbre pour sa stricte autodiscipline et ses lettres familiales éducatives.",
      "ru": "Выдающийся конфуцианский государственный деятель, полководец и писатель. Он реформировал имперскую армию и прославился своей строгой самодисциплиной и образовательными семейными письмами.",
      "ko": "기념비적인 유교 정치가, 장군, 작가. 그는 제국군을 개혁했으며 엄격한 자기 훈련과 교육적인 가족 편지로 유명했습니다.",
      "ja": "記念碑的な儒教の政治家、将軍、作家。彼は帝国軍を改革し、厳格な自己規律と教育的な家族への手紙で知られていました。",
      "lo": "ລັດ​ຖະ​ມົນ​ຕີ​ຂົງ​ຈື້​ທີ່​ຍິ່ງ​ໃຫຍ່, ສາ​ມັນ, ແລະ​ນັກ​ຂຽນ. ພຣະອົງໄດ້ປະຕິຮູບກອງທັບຈັກກະພັດແລະໄດ້ຮັບການສະຫລອງສໍາລັບການມີລະບຽບວິໄນທີ່ເຄັ່ງຄັດຂອງລາວແລະຈົດຫມາຍຄອບຄົວດ້ານການສຶກສາ.",
      "th": "รัฐบุรุษ นายพล และนักเขียนของลัทธิขงจื๊อผู้ยิ่งใหญ่ พระองค์ทรงปฏิรูปกองทัพจักรวรรดิและได้รับการยกย่องในเรื่องความมีวินัยในตนเองที่เข้มงวดและจดหมายเกี่ยวกับครอบครัวที่ให้ความรู้",
      "ms": "Seorang negarawan, jeneral, dan penulis Confucian yang monumental. Dia memperbaharui tentera empayar dan diraikan kerana disiplin diri yang ketat dan surat keluarga pendidikannya."
    },
    "achievements": {
      "es": "Defendió la dinastía Qing, lanzó el Movimiento de Autofortalecimiento (industrialización temprana) y dejó atrás las 'Cartas familiares de Zeng Guofan' (曾国藩家书).",
      "pt-BR": "Defendeu a Dinastia Qing, lançou o Movimento de Autofortalecimento (início da industrialização) e deixou para trás as 'Cartas da Família de Zeng Guofan' (曾国藩家书).",
      "de": "Verteidigte die Qing-Dynastie, startete die Selbststärkungsbewegung (frühe Industrialisierung) und hinterließ „Zeng Guofans Familienbriefe“ (曾国藩家书).",
      "fr": "A défendu la dynastie Qing, a lancé le mouvement d'auto-renforcement (début de l'industrialisation) et a laissé derrière lui les « Lettres de famille de Zeng Guofan » (曾国藩家书).",
      "ru": "Защищал династию Цин, запустил Движение самоусиления (ранняя индустриализация) и оставил после себя «Семейные письма Цзэн Гофаня» (曾国藩家书).",
      "ko": "청나라를 방어하고 자강운동(초기 산업화)을 펼치며 '증국범가서(曾國藩家书)'를 남겼다.",
      "ja": "清朝を擁護し、自強運動（初期工業化）を開始し、「曾国藩家书」を残した。",
      "lo": "ໄດ້​ປົກ​ປັກ​ຮັກ​ສາ​ລາ​ຊະ​ວົງ Qing​, ໄດ້​ເປີດ​ການ​ເຄື່ອນ​ໄຫວ​ສ້າງ​ຄວາມ​ເຂັ້ມ​ແຂງ​ຕົນ​ເອງ (ການ​ອຸດ​ສາ​ຫະ​ກໍາ​ໃນ​ຕອນ​ຕົ້ນ​)​, ແລະ​ປະ​ໄວ້​ທາງ​ຫລັງ​ຂອງ Zeng Guofan ຂອງ​ຈົດ​ຫມາຍ​ສະ​ບັບ (曾国藩家书​)​.",
      "th": "ปกป้องราชวงศ์ชิง เปิดตัวขบวนการเสริมสร้างความเข้มแข็งของตนเอง (ยุคอุตสาหกรรมยุคแรก) และทิ้ง 'จดหมายครอบครัวของ Zeng Guofan' (曾国藩家书) ไว้เบื้องหลัง",
      "ms": "Mempertahankan Dinasti Qing, melancarkan Gerakan Pengukuhan Diri (perindustrian awal), dan meninggalkan 'Surat Keluarga Zeng Guofan' (曾国藩家书)."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "谢安",
    "pinyin": "Xiè Ān",
    "dynasty": "Eastern Jin Dynasty",
    "era": "320–385 AD",
    "description": "An elegant statesman and general who famously defeated a massive invading army at the Battle of Fei River while calmly playing Go, representing absolute composure.",
    "achievement": "Successfully defended Southern China at the Battle of Fei River (淝水之战), preserving southern cultural heritage.",
    "relatedChars": [
      "雅",
      "智",
      "安",
      "逸",
      "静"
    ],
    "descriptions": {
      "es": "Un elegante estadista y general que derrotó a un enorme ejército invasor en la batalla del río Fei mientras jugaba tranquilamente al Go, lo que representa una compostura absoluta.",
      "pt-BR": "Um elegante estadista e general que derrotou um enorme exército invasor na Batalha do Rio Fei enquanto jogava Go com calma, representando compostura absoluta.",
      "de": "Ein eleganter Staatsmann und General, der bekanntermaßen eine riesige Invasionsarmee in der Schlacht am Fei-Fluss besiegte, während er ruhig Go spielte, was für absolute Gelassenheit steht.",
      "fr": "Un homme d'État et général élégant qui a vaincu une armée d'invasion massive lors de la bataille de la rivière Fei tout en jouant calmement au Go, représentant un sang-froid absolu.",
      "ru": "Элегантный государственный деятель и генерал, который разгромил огромную армию вторжения в битве на реке Фей, спокойно играя в Го, демонстрируя абсолютное хладнокровие.",
      "ko": "절대적인 평정을 상징하는 바둑을 침착하게 치면서 비강 전투에서 대규모 침략군을 물리친 것으로 유명한 우아한 정치가이자 장군입니다.",
      "ja": "優雅な政治家であり将軍であり、飛河の戦いで大規模な侵攻軍を打ち破ったことで有名ですが、冷静に囲碁を指し、絶対的な落ち着きを表しています。",
      "lo": "ລັດ​ສະ​ໝີ​ພາບ​ທີ່​ສະຫງ່າ​ງາມ​ແລະ​ນາຍ​ພົນ​ຜູ້​ທີ່​ມີ​ຊື່​ສຽງ​ໄດ້​ເອົາ​ຊະ​ນະ​ກອງ​ທັບ​ທີ່​ຮຸກ​ຮານ​ອັນ​ໃຫຍ່​ຫຼວງ​ຢູ່​ທີ່​ກອງ​ທັບ​ແມ່​ນ້ຳ​ເຟຍ​ໃນ​ຂະ​ນະ​ທີ່​ຫຼິ້ນ​ໄປ​ຢ່າງ​ສະ​ຫງົບ, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ສະ​ຫງົບ​ຢ່າງ​ແທ້​ຈິງ.",
      "th": "รัฐบุรุษและนายพลผู้สง่างามผู้มีชื่อเสียงในการเอาชนะกองทัพรุกรานขนาดใหญ่ที่ Battle of Fei River ขณะเล่น Go อย่างสงบ ซึ่งแสดงถึงความสงบอย่างแท้จริง",
      "ms": "Seorang negarawan dan jeneral yang elegan yang terkenal mengalahkan tentera penceroboh besar-besaran di Pertempuran Sungai Fei sambil bermain dengan tenang Go, mewakili ketenangan mutlak."
    },
    "achievements": {
      "es": "Defendió con éxito el sur de China en la batalla del río Fei (淝水之战), preservando el patrimonio cultural del sur.",
      "pt-BR": "Defendeu com sucesso o sul da China na Batalha do Rio Fei (淝水之战), preservando a herança cultural do sul.",
      "de": "Erfolgreiche Verteidigung Südchinas in der Schlacht am Fei-Fluss (淝水之战) unter Bewahrung des südlichen Kulturerbes.",
      "fr": "A défendu avec succès le sud de la Chine lors de la bataille de la rivière Fei (淝水之战), préservant ainsi le patrimoine culturel du sud.",
      "ru": "Успешно защитил Южный Китай в битве на реке Фэй (淝水之战), сохранив южное культурное наследие.",
      "ko": "비수지전(淝水之战)에서 중국 남부를 성공적으로 방어하여 남부 문화유산을 보존했습니다.",
      "ja": "飛江の戦い (淝水之战) で中国南部の防衛に成功し、南部の文化遺産を保護しました。",
      "lo": "​ໄດ້​ຮັບ​ການ​ປ້ອງ​ກັນ​ປະ​ເທດ​ຈີນ​ພາກ​ໃຕ້​ຢ່າງ​ສຳ​ເລັດ​ຜົນ​ຢູ່​ບັ້ນ​ຮົບ​ແມ່​ນ້ຳ Fei (淝水之战), ຮັກສາ​ມໍລະດົກ​ວັດທະນະທຳ​ພາກ​ໃຕ້.",
      "th": "ปกป้องจีนตอนใต้ได้สำเร็จในสมรภูมิแม่น้ำเฟย (淝水之战) โดยอนุรักษ์มรดกทางวัฒนธรรมทางตอนใต้",
      "ms": "Berjaya mempertahankan China Selatan di Pertempuran Sungai Fei (淝水之战), memelihara warisan budaya selatan."
    },
    "dynasties": {
      "es": "Dinastía Jin del Este",
      "pt-BR": "Dinastia Jin Oriental",
      "de": "Östliche Jin-Dynastie",
      "fr": "Dynastie Jin de l'Est",
      "ru": "Восточная династия Цзинь",
      "ko": "동진 왕조",
      "ja": "東晋時代",
      "lo": "ລາຊະວົງຈິນຕາເວັນອອກ",
      "th": "ราชวงศ์จินตะวันออก",
      "ms": "Dinasti Jin Timur"
    }
  },
  {
    "name": "萧统",
    "pinyin": "Xiāo Tǒng",
    "dynasty": "Liang Dynasty",
    "era": "501–531 AD",
    "description": "A crown prince, scholar, and literary patron celebrated for compiling the first surviving anthology of classical Chinese literature, defining literary criteria for centuries.",
    "achievement": "Compiled the 'Wen Xuan' (文选 - Selections of Refined Literature), preserving early Chinese poetry, rhapsodies, and classical prose.",
    "relatedChars": [
      "文",
      "学",
      "雅",
      "艺",
      "德"
    ],
    "descriptions": {
      "es": "Príncipe heredero, erudito y mecenas literario célebre por compilar la primera antología sobreviviente de literatura clásica china, que definió criterios literarios durante siglos.",
      "pt-BR": "Príncipe herdeiro, estudioso e patrono literário celebrado por compilar a primeira antologia sobrevivente da literatura clássica chinesa, definindo critérios literários durante séculos.",
      "de": "Ein Kronprinz, Gelehrter und Literaturmäzen, der für die Zusammenstellung der ersten erhaltenen Anthologie der klassischen chinesischen Literatur gefeiert wurde und damit jahrhundertelang literarische Kriterien definierte.",
      "fr": "Prince héritier, érudit et mécène littéraire célèbre pour avoir compilé la première anthologie survivante de la littérature chinoise classique, définissant les critères littéraires pendant des siècles.",
      "ru": "Наследный принц, ученый и покровитель литературы, прославившийся составлением первой сохранившейся антологии классической китайской литературы, определяющей литературные критерии на протяжении веков.",
      "ko": "왕세자, 학자, 문학 후원자는 현존하는 최초의 중국 고전 문학 선집을 편찬하여 수세기 동안 문학적 기준을 정의한 것으로 유명합니다.",
      "ja": "皇太子、学者、文学後援者が、何世紀にもわたって文学の基準を定義した、現存する初の中国古典文学のアンソロジーを編纂したことを祝いました。",
      "lo": "ເຈົ້າຊາຍມົງກຸດ, ນັກສືກສາ, ແລະຜູ້ອຸປະຖໍາວັນນະຄະດີໄດ້ສະເຫລີມສະຫລອງສໍາລັບການລວບລວມບົດນິລະຍາຍທີ່ມີຊີວິດຢູ່ລອດຂອງວັນນະຄະດີຄລາສສິກຈີນ, ກໍານົດເງື່ອນໄຂທາງວັນນະຄະດີເປັນເວລາຫຼາຍສັດຕະວັດ.",
      "th": "มกุฎราชกุมาร นักวิชาการ และผู้อุปถัมภ์วรรณกรรมเฉลิมฉลองในการรวบรวมกวีนิพนธ์วรรณกรรมจีนคลาสสิกชุดแรกที่ยังมีชีวิตอยู่ ซึ่งกำหนดเกณฑ์วรรณกรรมมานานหลายศตวรรษ",
      "ms": "Seorang putera mahkota, cendekiawan dan penaung sastera diraikan kerana menyusun antologi kesusasteraan Cina klasik yang pertama yang masih hidup, mentakrifkan kriteria sastera selama berabad-abad."
    },
    "achievements": {
      "es": "Compiló el 'Wen Xuan' (文选 - Selecciones de literatura refinada), conservando la poesía, las rapsodias y la prosa clásica china temprana.",
      "pt-BR": "Compilou o 'Wen Xuan' (文选 - Seleções de Literatura Refinada), preservando a poesia, rapsódias e prosa clássica chinesas antigas.",
      "de": "Zusammenstellung der „Wen Xuan“ (文选 – Auswahl raffinierter Literatur) unter Bewahrung früher chinesischer Poesie, Rhapsodien und klassischer Prosa.",
      "fr": "Compilation du « Wen Xuan » (文选 - Sélections de littérature raffinée), préservant les premières poésies chinoises, les rhapsodies et la prose classique.",
      "ru": "Составил «Вэнь Сюань» (文选 — Избранное изысканной литературы), сохранив раннюю китайскую поэзию, рапсодии и классическую прозу.",
      "ko": "초기 중국 시, 랩소디, 고전 산문을 보존하면서 '문법(文选) - 세련된 문학 선집'을 편찬했습니다.",
      "ja": "初期の中国の詩、狂詩曲、古典散文を保存する「文选 - 洗練された文学のセレクション」を編纂しました。",
      "lo": "​ໄດ້​ຮວບ​ຮວມ​ບົດ​ຂຽນ 'Wen Xuan' (文选 - ການ​ຄັດ​ເລືອກ​ວັນນະ​ຄະ​ດີ), ຮັກສາ​ບົດ​ກະວີ, rhapsodies, ​ແລະ​ທຳ​ມະ​ຊາດ​ຂອງ​ຈີນ.",
      "th": "รวบรวม 'เหวินซวน' (文选 - วรรณกรรมคัดสรรที่ได้รับการขัดเกลา) โดยอนุรักษ์บทกวีจีนยุคแรก แรปโซดี และร้อยแก้วคลาสสิก",
      "ms": "Menyusun 'Wen Xuan' (文选 - Selections of Refined Literature), memelihara puisi Cina awal, rhapsodi, dan prosa klasik."
    },
    "dynasties": {
      "es": "Dinastía Liang",
      "pt-BR": "Dinastia Liang",
      "de": "Liang-Dynastie",
      "fr": "Dynastie Liang",
      "ru": "Династия Лян",
      "ko": "양나라",
      "ja": "梁朝",
      "lo": "ລາຊະວົງ Liang",
      "th": "ราชวงศ์เหลียง",
      "ms": "Dinasti Liang"
    }
  },
  {
    "name": "田单",
    "pinyin": "Tián Dān",
    "dynasty": "Warring States Period",
    "era": "3rd century BC",
    "description": "A legendary general of the State of Qi, who saved his country from total conquest using creative military tactics and psychological warfare.",
    "achievement": "Defeated the Yan army using the famous 'Fire Ox Cavalry' (火牛阵) tactic, recovering over 70 lost cities for the State of Qi.",
    "relatedChars": [
      "智",
      "勇",
      "武",
      "奇",
      "坚"
    ],
    "descriptions": {
      "es": "Un general legendario del Estado de Qi, que salvó a su país de la conquista total utilizando tácticas militares creativas y guerra psicológica.",
      "pt-BR": "Um lendário general do Estado de Qi, que salvou seu país da conquista total usando táticas militares criativas e guerra psicológica.",
      "de": "Ein legendärer General des Staates Qi, der sein Land mit kreativen Militärtaktiken und psychologischer Kriegsführung vor der totalen Eroberung rettete.",
      "fr": "Un général légendaire de l'État de Qi, qui a sauvé son pays d'une conquête totale en utilisant des tactiques militaires créatives et une guerre psychologique.",
      "ru": "Легендарный генерал государства Ци, который спас свою страну от тотального завоевания, используя творческую военную тактику и психологическую войну.",
      "ko": "창의적인 군사 전술과 심리전을 통해 조국을 전면 정복으로부터 구한 제나라의 전설적인 장군.",
      "ja": "創造的な軍事戦術と心理戦を駆使して祖国を完全征服から救った斉国の伝説的な将軍。",
      "lo": "ນາຍ​ພົນ​ເອກ​ຂອງ​ລັດ Qi, ຜູ້​ທີ່​ໄດ້​ຊ່ວຍ​ປະ​ຢັດ​ປະ​ເທດ​ຂອງ​ຕົນ​ຈາກ​ການ​ເອົາ​ຊະ​ນະ​ທັງ​ໝົດ​ໂດຍ​ໃຊ້​ຍຸດ​ທະ​ສາດ​ທາງ​ການ​ທະ​ຫານ​ທີ່​ມີ​ສັນ​ຍາ​ລັກ ແລະ​ສົງ​ຄາມ​ຈິດ​ໃຈ.",
      "th": "นายพลในตำนานแห่งรัฐ Qi ผู้ช่วยประเทศของเขาจากการพิชิตทั้งหมดโดยใช้ยุทธวิธีทางการทหารที่สร้างสรรค์และสงครามจิตวิทยา",
      "ms": "Seorang jeneral legenda Negara Qi, yang menyelamatkan negaranya daripada penaklukan total menggunakan taktik ketenteraan kreatif dan peperangan psikologi."
    },
    "achievements": {
      "es": "Derrotó al ejército de Yan utilizando la famosa táctica de 'Caballería de Buey de Fuego' (火牛阵), recuperando más de 70 ciudades perdidas para el estado de Qi.",
      "pt-BR": "Derrotou o exército Yan usando a famosa tática de 'Cavalaria do Boi de Fogo' (火牛阵), recuperando mais de 70 cidades perdidas para o Estado de Qi.",
      "de": "Besiegte die Yan-Armee mit der berühmten Taktik der „Feuerochsenkavallerie“ (火牛阵) und eroberte über 70 verlorene Städte für den Staat Qi zurück.",
      "fr": "Vous avez vaincu l'armée Yan en utilisant la célèbre tactique de la « Cavalerie du bœuf de feu » (火牛阵), récupérant plus de 70 villes perdues pour l'État de Qi.",
      "ru": "Победил армию Янь, используя знаменитую тактику «Кавалерия Огненного Быка» (火牛阵), вернув более 70 потерянных городов для Государства Ци.",
      "ko": "유명한 '화牛阵' 전술을 사용하여 연군을 무찌르고 제나라의 잃어버린 도시 70여 개를 회복했습니다.",
      "ja": "有名な「火牛阵」戦術を使って燕軍を破り、斉国の失われた70以上の都市を取り戻した。",
      "lo": "ເອົາ​ຊະ​ນະ​ກອງ​ທັບ Yan ໂດຍ​ໃຊ້​ຍຸດ​ທະ​ສາດ 'Fire Ox Cavalry​' (火牛阵​) ທີ່​ມີ​ຊື່​ສຽງ​, ຟື້ນ​ຟູ 70 ຕົວ​ເມືອງ​ສູນ​ເສຍ​ຂອງ​ລັດ Qi​.",
      "th": "เอาชนะกองทัพ Yan โดยใช้ยุทธวิธี 'Fire Ox Cavalry' (火牛阵) อันโด่งดัง และกู้เมืองที่สูญหายไปมากกว่า 70 เมืองให้กับรัฐ Qi",
      "ms": "Mengalahkan tentera Yan menggunakan taktik 'Fire Ox Cavalry' (火牛阵) yang terkenal, memulihkan lebih 70 bandar yang hilang untuk Negeri Qi."
    },
    "dynasties": {
      "es": "Período de los Estados Combatientes",
      "pt-BR": "Período dos Reinos Combatentes",
      "de": "Zeit der Streitenden Reiche",
      "fr": "Période des Royaumes combattants",
      "ru": "Период Воюющих царств",
      "ko": "전국시대",
      "ja": "戦国時代",
      "lo": "ໄລຍະລັດສົງຄາມ",
      "th": "ยุคแห่งการสู้รบระหว่างรัฐ",
      "ms": "Zaman Negara Berperang"
    }
  },
  {
    "name": "董仲舒",
    "pinyin": "Dǒng Zhòng Shū",
    "dynasty": "Western Han Dynasty",
    "era": "179–104 BC",
    "description": "A prominent philosopher and advisor who integrated Confucian ethics with Yin-Yang and cosmology, making Confucianism the official state ideology of China.",
    "achievement": "Proposed making Confucianism the sole state philosophy under Emperor Wu of Han, establishing the national university and civil syllabus.",
    "relatedChars": [
      "理",
      "德",
      "学",
      "天",
      "和"
    ],
    "descriptions": {
      "es": "Un destacado filósofo y asesor que integró la ética confuciana con el Yin-Yang y la cosmología, haciendo del confucianismo la ideología estatal oficial de China.",
      "pt-BR": "Um proeminente filósofo e conselheiro que integrou a ética confucionista com o Yin-Yang e a cosmologia, tornando o confucionismo a ideologia oficial do Estado da China.",
      "de": "Ein prominenter Philosoph und Berater, der die konfuzianische Ethik mit Yin-Yang und der Kosmologie verband und den Konfuzianismus zur offiziellen Staatsideologie Chinas machte.",
      "fr": "Un éminent philosophe et conseiller qui a intégré l'éthique confucéenne au Yin-Yang et à la cosmologie, faisant du confucianisme l'idéologie officielle de l'État chinois.",
      "ru": "Выдающийся философ и советник, который объединил конфуцианскую этику с Инь-Ян и космологией, сделав конфуцианство официальной государственной идеологией Китая.",
      "ko": "유교윤리를 음양, 우주론과 통합하여 유교를 중국의 공식적인 국가 이념으로 삼은 저명한 철학자이자 조언자.",
      "ja": "儒教の倫理と陰陽論および宇宙論を統合し、儒教を中国の公式国家イデオロギーにした著名な哲学者および顧問。",
      "lo": "ເປັນນັກປັດຊະຍາທີ່ໂດດເດັ່ນ ແລະທີ່ປຶກສາທີ່ປະສົມປະສານຈັນຍາບັນຂອງຂົງຈື້ກັບ Yin-Yang ແລະ cosmology, ເຮັດໃຫ້ລັດທິຂົງຈື້ກາຍເປັນອຸດົມການຂອງລັດຢ່າງເປັນທາງການຂອງຈີນ.",
      "th": "นักปรัชญาและที่ปรึกษาที่มีชื่อเสียงซึ่งผสมผสานจริยธรรมของขงจื๊อเข้ากับหยินหยางและจักรวาลวิทยา ทำให้ลัทธิขงจื๊อเป็นอุดมการณ์ของรัฐอย่างเป็นทางการของจีน",
      "ms": "Seorang ahli falsafah dan penasihat terkemuka yang mengintegrasikan etika Confucian dengan Yin-Yang dan kosmologi, menjadikan Confucianisme sebagai ideologi negara rasmi China."
    },
    "achievements": {
      "es": "Propuso hacer del confucianismo la única filosofía estatal bajo el emperador Wu de Han, estableciendo la universidad nacional y el programa de estudios civil.",
      "pt-BR": "Propôs tornar o confucionismo a única filosofia estatal sob o imperador Wu de Han, estabelecendo a universidade nacional e o programa civil.",
      "de": "Unter Kaiser Wu von Han wurde vorgeschlagen, den Konfuzianismus zur einzigen Staatsphilosophie zu machen und eine nationale Universität und einen zivilen Lehrplan einzuführen.",
      "fr": "Proposition de faire du confucianisme la seule philosophie d'État sous l'empereur Wu de Han, en établissant l'université nationale et le programme civil.",
      "ru": "Предложил сделать конфуцианство единственной государственной философией при императоре У Хань, учредив национальный университет и гражданскую программу.",
      "ko": "유교를 한무제 치하의 유일한 국가 철학으로 삼고 국립대학과 시민 강의 계획서를 설립할 것을 제안했습니다.",
      "ja": "漢の武帝時代に儒教を唯一の国家哲学とすることを提案し、国立大学と民事課程を設立した。",
      "lo": "ສະ​ເໜີ​ໃຫ້​ລັດ​ທິ​ຂົງ​ຈື້​ເປັນ​ປັດ​ຊະ​ຍາ​ແຫ່ງ​ລັດ​ພຽງ​ແຕ່​ພາຍ​ໃຕ້​ການ​ເປັນ​ເຈົ້າ​ຈັກ​ກະ​ພັດ Wu ຂອງ Han, ສ້າງ​ຕັ້ງ​ມະ​ຫາ​ວິ​ທະ​ຍາ​ໄລ​ແຫ່ງ​ຊາດ​ແລະ​ຫຼັກ​ສູດ​ພົນ​ລະ​ເຮືອນ.",
      "th": "เสนอให้ลัทธิขงจื้อเป็นปรัชญาของรัฐแต่เพียงผู้เดียวภายใต้จักรพรรดิฮั่นหวู่แห่งราชวงศ์ฮั่น โดยก่อตั้งมหาวิทยาลัยแห่งชาติและหลักสูตรพลเรือน",
      "ms": "Mencadangkan menjadikan Konfusianisme sebagai falsafah negara tunggal di bawah Maharaja Wu dari Han, menubuhkan universiti kebangsaan dan silibus sivil."
    },
    "dynasties": {
      "es": "Dinastía Han Occidental",
      "pt-BR": "Dinastia Han Ocidental",
      "de": "Westliche Han-Dynastie",
      "fr": "Dynastie des Han occidentaux",
      "ru": "Западная династия Хань",
      "ko": "서한 왕조",
      "ja": "西漢時代",
      "lo": "ລາຊະວົງ Han ຕາເວັນຕົກ",
      "th": "ราชวงศ์ฮั่นตะวันตก",
      "ms": "Dinasti Han Barat"
    }
  },
  {
    "name": "袁枚",
    "pinyin": "Yuán Méi",
    "dynasty": "Qing Dynasty",
    "era": "1716–1797 AD",
    "description": "A famous poet, literary critic, and gastronomer. He advocated for emotional freedom in poetry and wrote a celebrated guide to Chinese cooking and recipes.",
    "achievement": "Authored the poetry theory 'Suiyuan Shidian' and the culinary bible 'Suiyuan Shidan' (随园食单), documenting Qing dynasty gastronomy.",
    "relatedChars": [
      "诗",
      "才",
      "雅",
      "逸",
      "美"
    ],
    "descriptions": {
      "es": "Famoso poeta, crítico literario y gastrónomo. Abogó por la libertad emocional en la poesía y escribió una célebre guía de cocina y recetas chinas.",
      "pt-BR": "Um famoso poeta, crítico literário e gastrônomo. Ele defendeu a liberdade emocional na poesia e escreveu um célebre guia de culinária e receitas chinesas.",
      "de": "Ein berühmter Dichter, Literaturkritiker und Gastronom. Er setzte sich für emotionale Freiheit in der Poesie ein und schrieb einen berühmten Leitfaden für chinesische Küche und Rezepte.",
      "fr": "Célèbre poète, critique littéraire et gastronome. Il a plaidé pour la liberté émotionnelle dans la poésie et a écrit un célèbre guide de la cuisine et des recettes chinoises.",
      "ru": "Известный поэт, литературный критик и гастроном. Он выступал за эмоциональную свободу в поэзии и написал знаменитое руководство по китайской кухне и рецептам.",
      "ko": "유명한 시인, 문학평론가, 미식가. 그는 시를 통해 정서적 자유를 옹호했으며 중국 요리와 요리법에 대한 유명한 안내서를 썼습니다.",
      "ja": "有名な詩人、文芸評論家、美食家。彼は詩における感情の自由を主張し、中華料理とレシピに関する著名なガイドを執筆しました。",
      "lo": "ນັກກະວີທີ່ມີຊື່ສຽງ, ນັກວິຈານວັນນະຄະດີ, ແລະນັກກະວີ. ລາວ​ໄດ້​ສະ​ໜັບ​ສະ​ໜູນ​ອິດ​ສະ​ລະ​ພາບ​ທາງ​ຈິດ​ໃຈ​ໃນ​ບົດ​ກະ​ວີ ແລະ​ໄດ້​ຂຽນ​ບົດ​ແນະ​ນຳ​ທີ່​ສະ​ເຫຼີມ​ສະ​ຫຼອງ​ການ​ປຸງ​ແຕ່ງ​ອາ​ຫານ​ແລະ​ສູດ​ຂອງ​ຈີນ.",
      "th": "กวี นักวิจารณ์วรรณกรรม และนักชิมอาหารที่มีชื่อเสียง เขาสนับสนุนเสรีภาพทางอารมณ์ในบทกวีและเขียนคู่มือการทำอาหารและสูตรอาหารจีนอันโด่งดัง",
      "ms": "Seorang penyair terkenal, pengkritik sastera dan ahli kuliner. Dia menyokong kebebasan emosi dalam puisi dan menulis panduan terkenal untuk masakan dan resipi Cina."
    },
    "achievements": {
      "es": "Fue autor de la teoría de la poesía 'Suiyuan Shidian' y de la biblia culinaria 'Suiyuan Shidan' (随园食单), que documentan la gastronomía de la dinastía Qing.",
      "pt-BR": "É autor da teoria da poesia 'Suiyuan Shidian' e da bíblia culinária 'Suiyuan Shidan' (随园食单), documentando a gastronomia da dinastia Qing.",
      "de": "Verfasser der Poesietheorie „Suiyuan Shidian“ und der kulinarischen Bibel „Suiyuan Shidan“ (随园食单) zur Dokumentation der Gastronomie der Qing-Dynastie.",
      "fr": "Auteur de la théorie poétique « Suiyuan Shidian » et de la bible culinaire « Suiyuan Shidan » (随园食单), documentant la gastronomie de la dynastie Qing.",
      "ru": "Автор теории поэзии «Суйюань Шидянь» и кулинарной библии «Суйюань Шидан» (随园食单), документирующей гастрономию династии Цин.",
      "ko": "시론 '수원사전'과 요리 성서 '수원사단'(随园식单)을 집필하여 청나라 요리법을 기록했습니다.",
      "ja": "詩論『隋源詩談』と清朝の美食を記録した料理バイブル『随园食单』を著した。",
      "lo": "ຜູ້ຂຽນທິດສະດີບົດກະວີ 'Suiyuan Shidian' ແລະພະຄໍາພີ culinary 'Suiyuan Shidan' (随园食单), ເອກະສານກ່ຽວກັບ gastronomy ລາຊະວົງ Qing.",
      "th": "ประพันธ์ทฤษฎีบทกวี 'Suiyuan Shidian' และคัมภีร์การทำอาหาร 'Suiyuan Shidan' (随园รับประทานอาหาร单) ซึ่งบันทึกเกี่ยวกับศาสตร์การทำอาหารของราชวงศ์ชิง",
      "ms": "Mengarang teori puisi 'Suiyuan Shidian' dan bible kuliner 'Suiyuan Shidan' (随园食单), mendokumentasikan gastronomi dinasti Qing."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "潘安",
    "pinyin": "Pān Ān",
    "dynasty": "Western Jin Dynasty",
    "era": "247–300 AD",
    "description": "A writer and poet historically celebrated as the archetype of male physical beauty and literary elegance in Chinese culture and folklore.",
    "achievement": "Wrote beautiful elegies and nature poetry; his name 'Pan An' became the Chinese language's common metaphor for an extremely handsome gentleman.",
    "relatedChars": [
      "美",
      "才",
      "雅",
      "文",
      "秀"
    ],
    "descriptions": {
      "es": "Escritor y poeta históricamente celebrado como el arquetipo de la belleza física masculina y la elegancia literaria en la cultura y el folclore chinos.",
      "pt-BR": "Um escritor e poeta historicamente celebrado como o arquétipo da beleza física masculina e da elegância literária na cultura e no folclore chineses.",
      "de": "Ein Schriftsteller und Dichter, der in der chinesischen Kultur und Folklore historisch als Archetyp männlicher körperlicher Schönheit und literarischer Eleganz gefeiert wurde.",
      "fr": "Écrivain et poète historiquement célébré comme l'archétype de la beauté physique masculine et de l'élégance littéraire dans la culture et le folklore chinois.",
      "ru": "Писатель и поэт, исторически прославившийся как архетип мужской физической красоты и литературной элегантности в китайской культуре и фольклоре.",
      "ko": "역사적으로 중국 문화와 민속에서 남성의 육체적 아름다움과 문학적 우아함의 원형으로 찬사를 받아온 작가이자 시인입니다.",
      "ja": "中国の文化と民間伝承における男性の肉体美と文学的優雅さの原型として歴史的に高く評価されている作家兼詩人。",
      "lo": "ນັກປະພັນ ແລະນັກກະວີຜູ້ໜຶ່ງໃນປະຫວັດສາດໄດ້ສະເຫຼີມສະຫຼອງເປັນຕົວແບບຂອງຄວາມງາມທາງຮ່າງກາຍຂອງຜູ້ຊາຍແລະຄວາມສະຫງ່າງາມທາງດ້ານວັນນະຄະດີໃນວັດທະນະທໍາແລະນິທານພື້ນເມືອງຂອງຈີນ.",
      "th": "นักเขียนและกวีผู้ได้รับการยกย่องในอดีตว่าเป็นต้นแบบของความงามทางกายภาพของผู้ชายและความสง่างามทางวรรณกรรมในวัฒนธรรมและนิทานพื้นบ้านของจีน",
      "ms": "Seorang penulis dan penyair secara sejarah diraikan sebagai arketaip kecantikan fizikal lelaki dan keanggunan sastera dalam budaya dan cerita rakyat Cina."
    },
    "achievements": {
      "es": "Escribió hermosas elegías y poesías sobre la naturaleza; su nombre 'Pan An' se convirtió en la metáfora común del idioma chino para un caballero extremadamente guapo.",
      "pt-BR": "Escreveu belas elegias e poesias sobre a natureza; seu nome 'Pan An' tornou-se a metáfora comum na língua chinesa para um cavalheiro extremamente bonito.",
      "de": "Schrieb wunderschöne Elegien und Naturgedichte; Sein Name „Pan An“ wurde in der chinesischen Sprache zur gebräuchlichen Metapher für einen äußerst gutaussehenden Herrn.",
      "fr": "A écrit de belles élégies et de la poésie sur la nature ; son nom « Pan An » est devenu la métaphore courante de la langue chinoise pour désigner un gentleman extrêmement beau.",
      "ru": "Писал прекрасные элегии и стихи о природе; его имя «Пан Ан» стало распространенной метафорой в китайском языке, обозначающей чрезвычайно красивого джентльмена.",
      "ko": "아름다운 비가와 자연시를 썼습니다. 그의 이름 '판안(Pan An)'은 매우 잘생긴 신사를 가리키는 중국어의 일반적인 은유가 되었습니다.",
      "ja": "美しいエレジーや自然の詩を書きました。彼の名前「パン・アン」は、非常にハンサムな紳士を表す中国語の一般的な比喩になりました。",
      "lo": "ໄດ້​ຂຽນ​ບົດ​ກະວີ​ທີ່​ສວຍ​ງາມ​ແລະ​ທຳ​ມະ​ຊາດ; ຊື່ຂອງລາວ 'Pan An' ໄດ້ກາຍເປັນຄໍາປຽບທຽບທົ່ວໄປຂອງພາສາຈີນສໍາລັບຜູ້ຊາຍທີ່ງາມທີ່ສຸດ.",
      "th": "เขียนบทกวีที่สวยงามและเป็นธรรมชาติ ชื่อของเขา 'ปันอัน' กลายเป็นคำอุปมาทั่วไปของภาษาจีนสำหรับสุภาพบุรุษสุดหล่อ",
      "ms": "Menulis elegi yang indah dan puisi alam semula jadi; namanya 'Pan An' menjadi metafora biasa bahasa Cina untuk seorang lelaki yang sangat kacak."
    },
    "dynasties": {
      "es": "Dinastía Jin Occidental",
      "pt-BR": "Dinastia Jin Ocidental",
      "de": "Westliche Jin-Dynastie",
      "fr": "Dynastie Jin occidentale",
      "ru": "Западная династия Цзинь",
      "ko": "서진 왕조",
      "ja": "西晋時代",
      "lo": "ລາຊະວົງ Jin ຕາ​ເວັນ​ຕົກ​",
      "th": "ราชวงศ์จินตะวันตก",
      "ms": "Dinasti Jin Barat"
    }
  },
  {
    "name": "于谦",
    "pinyin": "Yú Qiān",
    "dynasty": "Ming Dynasty",
    "era": "1398–1457 AD",
    "description": "A highly respected defense minister and poet, celebrated for defending Beijing against invasion and writing poetry expressing his rock-solid moral integrity.",
    "achievement": "Defended Beijing during the Tumu Crisis, preserving the Ming Dynasty. Authored the famous poem 'Ode to Lime' (石灰吟) expressing incorruptibility.",
    "relatedChars": [
      "忠",
      "烈",
      "坚",
      "正",
      "廉"
    ],
    "descriptions": {
      "es": "Un ministro de defensa y poeta muy respetado, célebre por defender a Beijing contra la invasión y escribir poesía que expresa su sólida integridad moral.",
      "pt-BR": "Um ministro da defesa e poeta altamente respeitado, célebre por defender Pequim contra invasões e escrever poesia expressando a sua sólida integridade moral.",
      "de": "Ein hochgeschätzter Verteidigungsminister und Dichter, der dafür gefeiert wird, Peking gegen die Invasion zu verteidigen und Gedichte zu schreiben, die seine unerschütterliche moralische Integrität zum Ausdruck bringen.",
      "fr": "Ministre de la Défense et poète très respecté, célèbre pour avoir défendu Pékin contre l'invasion et écrit de la poésie exprimant son intégrité morale à toute épreuve.",
      "ru": "Очень уважаемый министр обороны и поэт, прославившийся защитой Пекина от вторжения и написанием стихов, выражающих его непоколебимую моральную целостность.",
      "ko": "매우 존경받는 국방부 장관이자 시인으로, 침략으로부터 베이징을 방어하고 그의 확고한 도덕적 고결함을 표현하는 시를 쓴 것으로 유명합니다.",
      "ja": "非常に尊敬されている国防大臣であり詩人であり、北京を侵略から守り、その揺るぎない道徳的誠実さを表現する詩を書いたことで知られています。",
      "lo": "ລັດຖະມົນຕີ​ປ້ອງ​ກັນ​ປະ​ເທດ ​ແລະ ນັກ​ກະວີ​ທີ່​ເຄົາລົບ​ນັບຖື​ຢ່າງ​ສູງ, ​ໄດ້​ສະ​ເຫຼີ​ມສະຫຼອງ​ເພື່ອ​ປ້ອງ​ກັນ​ປັກ​ກິ່ງ​ຕ້ານ​ການ​ຮຸກ​ຮານ ​ແລະ​ຂຽນ​ບົດ​ກະວີ​ທີ່​ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ຄວາມ​ສັດ​ຊື່​ດ້ານ​ສິນ​ທຳ.",
      "th": "รัฐมนตรีกระทรวงกลาโหมและกวีที่ได้รับความเคารพนับถืออย่างสูง ได้รับการยกย่องจากการปกป้องปักกิ่งจากการรุกราน และการเขียนบทกวีที่แสดงถึงความซื่อสัตย์ทางศีลธรรมที่แข็งแกร่งของเขา",
      "ms": "Seorang menteri pertahanan dan penyair yang sangat dihormati, diraikan kerana mempertahankan Beijing daripada pencerobohan dan menulis puisi yang menyatakan integriti moralnya yang teguh."
    },
    "achievements": {
      "es": "Defendió Beijing durante la crisis de Tumu, preservando la dinastía Ming. Fue autor del famoso poema 'Oda a la lima' (石灰吟) que expresa la incorruptibilidad.",
      "pt-BR": "Defendeu Pequim durante a Crise de Tumu, preservando a Dinastia Ming. É autor do famoso poema 'Ode to Lime' (石灰吟) expressando incorruptibilidade.",
      "de": "Verteidigte Peking während der Tumu-Krise und bewahrte die Ming-Dynastie. Autor des berühmten Gedichts „Ode an Lime“ (石灰吟), in dem er Unbestechlichkeit zum Ausdruck bringt.",
      "fr": "A défendu Pékin pendant la crise de Tumu, préservant la dynastie Ming. Il est l'auteur du célèbre poème « Ode à la chaux » (石灰吟) exprimant l'incorruptibilité.",
      "ru": "Защищал Пекин во время кризиса Туму, сохраняя династию Мин. Автор знаменитого стихотворения «Ода известке» (石灰吟), выражающего нетленность.",
      "ko": "투무 위기 동안 베이징을 방어하여 명나라를 보존했습니다. 불부패함을 표현한 유명한 시 '석회송(석회송)'을 지었습니다.",
      "ja": "トゥム危機の際に北京を守り、明王朝を維持した。不朽の精神を表現した有名な詩「石灰吟」を著した。",
      "lo": "ປ້ອງ​ກັນ​ປັກ​ກິ່ງ​ໃນ​ໄລ​ຍະ​ວິ​ກິດ​ການ Tumu, ປົກ​ປັກ​ຮັກ​ສາ​ລາ​ຊະ​ວົງ​ມິງ. ຜູ້ຂຽນບົດກະວີທີ່ມີຊື່ສຽງ 'Ode to Lime' (石灰吟) ສະແດງເຖິງຄວາມບໍ່ເສື່ອມເສຍ.",
      "th": "ปกป้องปักกิ่งในช่วงวิกฤต Tumu เพื่อรักษาราชวงศ์หมิง ประพันธ์บทกวีอันโด่งดัง 'Ode to Lime' (石灰吟) ที่แสดงถึงความไม่เน่าเปื่อย",
      "ms": "Mempertahankan Beijing semasa Krisis Tumu, memelihara Dinasti Ming. Mengarang puisi terkenal 'Ode to Lime' (石灰吟) yang menyatakan ketidakhadiran."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "蒋捷",
    "pinyin": "Jiǎng Jié",
    "dynasty": "Song Dynasty",
    "era": "1245–1301 AD",
    "description": "A celebrated lyric poet known as the 'Cherry-Artemisia Scholar' for his beautiful and melancholic verses capturing changing seasons, time, and landscape details.",
    "achievement": "Created outstanding Song ci poetry capturing the transition of dynasties with deep emotional and poetic resonance.",
    "relatedChars": [
      "诗",
      "才",
      "雅",
      "清",
      "韶"
    ],
    "descriptions": {
      "es": "Un célebre poeta lírico conocido como el 'Erudito de Cherry-Artemisia' por sus hermosos y melancólicos versos que capturan los cambios de estaciones, tiempos y detalles del paisaje.",
      "pt-BR": "Um célebre poeta lírico conhecido como 'Cherry-Artemisia Scholar' por seus belos e melancólicos versos que capturam a mudança das estações, do tempo e dos detalhes da paisagem.",
      "de": "Ein gefeierter Lyriker, der wegen seiner wunderschönen und melancholischen Verse, in denen er wechselnde Jahreszeiten, Zeiten und Landschaftsdetails einfängt, als „Cherry-Artemisia-Gelehrter“ bekannt ist.",
      "fr": "Célèbre poète lyrique connu sous le nom de « Cherry-Artemisia Scholar » pour ses vers magnifiques et mélancoliques capturant les changements de saisons, de temps et de détails du paysage.",
      "ru": "Знаменитый лирический поэт, известный как «Ученый вишни-полыни» за свои красивые и меланхоличные стихи, запечатлевшие смену времен года, времени и деталей пейзажа.",
      "ko": "변화하는 계절, 시간, 풍경의 세세한 부분을 포착하는 아름답고 우울한 시로 '벚꽃 학자'로 알려진 유명한 서정시인입니다.",
      "ja": "変化する季節、時間、風景の詳細を捉えた美しくメランコリックな詩で「チェリーヨモギ学者」として知られる著名な抒情詩人。",
      "lo": "ນັກກະວີບົດເພງທີ່ມີຊື່ສຽງທີ່ຮູ້ຈັກກັນໃນນາມ 'Cherry-Artemisia Scholar' ສໍາລັບບົດເພງທີ່ສວຍງາມ ແລະມີຄວາມຫຼົງໄຫຼຂອງລາວທີ່ບັນທຶກລະດູການ, ເວລາ ແລະລາຍລະອຽດພູມສັນຖານທີ່ມີການປ່ຽນແປງ.",
      "th": "กวีบทกวีชื่อดังที่รู้จักกันในชื่อ 'Cherry-Artemisia Scholar' จากบทกวีที่สวยงามและเศร้าโศกซึ่งบันทึกรายละเอียดของฤดูกาล เวลา และภูมิทัศน์ที่เปลี่ยนแปลงไป",
      "ms": "Penyair lirik terkenal yang dikenali sebagai 'Ulama Cherry-Artemisia' kerana ayat-ayatnya yang indah dan melankolik yang merakam perubahan musim, masa dan butiran landskap."
    },
    "achievements": {
      "es": "Creó una destacada poesía Song ci que captura la transición de dinastías con profunda resonancia emocional y poética.",
      "pt-BR": "Criou poesia Song ci excepcional, capturando a transição de dinastias com profunda ressonância emocional e poética.",
      "de": "Er schuf herausragende Song-Ci-Poesie, die den Übergang von Dynastien mit tiefer emotionaler und poetischer Resonanz einfängt.",
      "fr": "Création d'une poésie Song ci exceptionnelle capturant la transition des dynasties avec une profonde résonance émotionnelle et poétique.",
      "ru": "Создал выдающуюся поэзию Сун чи, запечатлевшую смену династий с глубоким эмоциональным и поэтическим резонансом.",
      "ko": "깊은 감성과 시적 울림으로 왕조의 변천을 포착한 뛰어난 송자 시를 창작했습니다.",
      "ja": "王朝の変遷を深い感情的かつ詩的な共鳴をもってとらえた優れた宋代の詩を創作した。",
      "lo": "ສ້າງບົດກະວີບົດເພງທີ່ໂດດເດັ່ນ ຈັບເອົາການຫັນປ່ຽນຂອງລາຊະວົງ ດ້ວຍອາລົມຈິດອັນເລິກເຊິ່ງ ແລະ ສຽງກະວີ.",
      "th": "สร้างสรรค์บทกวีซ่งซีที่โดดเด่นโดยรวบรวมการเปลี่ยนแปลงของราชวงศ์ด้วยเสียงสะท้อนทางอารมณ์และบทกวีที่ลึกซึ้ง",
      "ms": "Mencipta puisi Song ci yang merakam peralihan dinasti dengan resonans emosi dan puitis yang mendalam."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "蔡伦",
    "pinyin": "Cài Lún",
    "dynasty": "Han Dynasty",
    "era": "50–121 AD",
    "description": "A court official universally recognized as the inventor of modern paper-making, formulating the process of boiling bark, hemp, and nets to create paper sheets.",
    "achievement": "Standardized the paper-making process (蔡侯纸), revolutionizing global education, science, literature, and record-keeping.",
    "relatedChars": [
      "创",
      "智",
      "博",
      "文",
      "新"
    ],
    "descriptions": {
      "es": "Un funcionario de la corte universalmente reconocido como el inventor de la fabricación moderna de papel, que formuló el proceso de hervir corteza, cáñamo y redes para crear hojas de papel.",
      "pt-BR": "Um oficial da corte universalmente reconhecido como o inventor da moderna fabricação de papel, formulando o processo de fervura de cascas, cânhamo e redes para criar folhas de papel.",
      "de": "Ein Gerichtsbeamter, der allgemein als Erfinder der modernen Papierherstellung gilt und den Prozess des Kochens von Rinde, Hanf und Netzen zur Herstellung von Papierbögen entwickelte.",
      "fr": "Un fonctionnaire de justice universellement reconnu comme l'inventeur de la fabrication moderne du papier, qui a mis au point le processus d'ébullition de l'écorce, du chanvre et des filets pour créer des feuilles de papier.",
      "ru": "Придворный чиновник, общепризнанный изобретатель современного способа изготовления бумаги, сформулировавший процесс варки коры, конопли и сетей для создания листов бумаги.",
      "ko": "나무껍질, 대마, 그물을 끓여서 종이를 만드는 과정을 고안한 현대 제지의 창시자로 널리 알려진 법원 관리.",
      "ja": "裁判所職員は、樹皮、麻、網を煮て紙シートを作るプロセスを考案した、現代の製紙の発明者として広く知られています。",
      "lo": "ເຈົ້າ​ໜ້າ​ທີ່​ສານ​ໄດ້​ຮັບ​ການ​ຮັບ​ຮູ້​ຈາກ​ທົ່ວ​ໂລກ​ວ່າ​ເປັນ​ຜູ້​ປະ​ດິດ​ສ້າງ​ກະ​ດາດ​ທີ່​ທັນ​ສະ​ໄໝ, ສ້າງ​ຂະ​ບວນ​ການ​ຕົ້ມ​ເປືອກ, ຂີ້​ໝ້ຽງ ແລະ​ຕາກ​ເພື່ອ​ສ້າງ​ແຜ່ນ​ເຈ້ຍ.",
      "th": "เจ้าหน้าที่ศาลที่ได้รับการยอมรับทั่วโลกว่าเป็นผู้ประดิษฐ์การทำกระดาษสมัยใหม่ โดยกำหนดขั้นตอนการต้มเปลือกไม้ ป่าน และอวนเพื่อสร้างแผ่นกระดาษ",
      "ms": "Seorang pegawai mahkamah yang diiktiraf secara universal sebagai pencipta pembuatan kertas moden, merumuskan proses merebus kulit kayu, rami dan jala untuk membuat helaian kertas."
    },
    "achievements": {
      "es": "Estandarizó el proceso de fabricación de papel (蔡侯纸), revolucionando la educación, la ciencia, la literatura y el mantenimiento de registros a nivel mundial.",
      "pt-BR": "Padronizou o processo de fabricação de papel (蔡侯纸), revolucionando a educação global, a ciência, a literatura e a manutenção de registros.",
      "de": "Standardisierte den Papierherstellungsprozess (蔡侯纸) und revolutionierte damit weltweit Bildung, Wissenschaft, Literatur und Aufzeichnungen.",
      "fr": "Standardisé le processus de fabrication du papier (蔡侯纸), révolutionnant l'éducation mondiale, la science, la littérature et la tenue des registres.",
      "ru": "Стандартизировал процесс изготовления бумаги (蔡侯纸), что произвело революцию в глобальном образовании, науке, литературе и ведении учета.",
      "ko": "제지 공정(蔡侯纸)을 표준화하여 글로벌 교육, 과학, 문학 및 기록 관리에 혁명을 일으켰습니다.",
      "ja": "製紙プロセス (蔡侯纸) を標準化し、世界の教育、科学、文学、記録管理に革命をもたらしました。",
      "lo": "ມາດຕະຖານຂະບວນການຜະລິດເຈ້ຍ (蔡侯纸), ປະຕິວັດການສຶກສາທົ່ວໂລກ, ວິທະຍາສາດ, ວັນນະຄະດີ, ແລະການບັນທຶກ.",
      "th": "สร้างมาตรฐานกระบวนการผลิตกระดาษ (蔡侯纸) ปฏิวัติการศึกษา วิทยาศาสตร์ วรรณกรรม และการเก็บบันทึกระดับโลก",
      "ms": "Menyeragamkan proses pembuatan kertas (蔡侯纸), merevolusikan pendidikan global, sains, kesusasteraan dan penyimpanan rekod."
    },
    "dynasties": {
      "es": "Dinastía Han",
      "pt-BR": "Dinastia Han",
      "de": "Han-Dynastie",
      "fr": "Dynastie Han",
      "ru": "Династия Хань",
      "ko": "한나라",
      "ja": "漢の時代",
      "lo": "ລາຊະວົງ Han",
      "th": "ราชวงศ์ฮั่น",
      "ms": "Dinasti Han"
    }
  },
  {
    "name": "余靖",
    "pinyin": "Yú Jìng",
    "dynasty": "Song Dynasty",
    "era": "1000–1064 AD",
    "description": "A prominent diplomat, scholar, and statesman celebrated for his successful negotiations with northern empires and defending southern borders with high intelligence.",
    "achievement": "Served as a key ambassador to the Liao Dynasty, co-drafting treaties, and wrote important historical and diplomatic records.",
    "relatedChars": [
      "贤",
      "智",
      "信",
      "和",
      "达"
    ],
    "descriptions": {
      "es": "Un destacado diplomático, erudito y estadista celebrado por sus exitosas negociaciones con los imperios del norte y por defender las fronteras del sur con gran inteligencia.",
      "pt-BR": "Um proeminente diplomata, estudioso e estadista celebrado por suas negociações bem-sucedidas com os impérios do norte e pela defesa das fronteiras do sul com alta inteligência.",
      "de": "Ein prominenter Diplomat, Gelehrter und Staatsmann, der für seine erfolgreichen Verhandlungen mit nördlichen Reichen und die Verteidigung der südlichen Grenzen mit hoher Intelligenz gefeiert wurde.",
      "fr": "Un éminent diplomate, érudit et homme d'État célèbre pour ses négociations réussies avec les empires du Nord et pour la défense des frontières du Sud avec une grande intelligence.",
      "ru": "Выдающийся дипломат, ученый и государственный деятель, прославившийся своими успешными переговорами с северными империями и защитой южных границ с помощью высокого интеллекта.",
      "ko": "저명한 외교관, 학자, 정치가가 북부 제국과의 성공적인 협상과 높은 지능으로 남부 국경을 방어한 것을 축하했습니다.",
      "ja": "著名な外交官、学者、政治家は、北方帝国との交渉を成功させ、高度な情報力で南方国境を防衛したことを称賛した。",
      "lo": "ນັກ​ການ​ທູດ​ທີ່​ມີ​ຊື່​ສຽງ, ນັກ​ວິ​ຊາ​ການ, ແລະ ລັດ​ຖະ​ມົນ​ຕີ​ໄດ້​ສະ​ເຫຼີມ​ສະ​ຫຼອງ​ການ​ເຈ​ລະ​ຈາ​ສົບ​ຜົນ​ສໍາ​ເລັດ​ຂອງ​ຕົນ​ກັບ​ຈັກ​ປະ​ເທດ​ພາກ​ເຫນືອ​ແລະ​ການ​ປົກ​ປັກ​ຮັກ​ສາ​ຊາຍ​ແດນ​ພາກ​ໃຕ້​ທີ່​ມີ​ຄວາມ​ສະ​ຫຼາດ​ສູງ.",
      "th": "นักการทูต นักวิชาการ และรัฐบุรุษคนสำคัญเฉลิมฉลองความสำเร็จในการเจรจากับจักรวรรดิทางตอนเหนือและปกป้องชายแดนทางใต้ด้วยสติปัญญาระดับสูง",
      "ms": "Seorang diplomat, ulama, dan negarawan terkemuka meraikan kejayaannya dalam rundingan dengan empayar utara dan mempertahankan sempadan selatan dengan kecerdasan tinggi."
    },
    "achievements": {
      "es": "Se desempeñó como embajador clave ante la dinastía Liao, co-redactó tratados y escribió importantes registros históricos y diplomáticos.",
      "pt-BR": "Serviu como embaixador-chave da Dinastia Liao, co-elaborou tratados e escreveu importantes registros históricos e diplomáticos.",
      "de": "Diente als wichtiger Botschafter der Liao-Dynastie, war an der Ausarbeitung von Verträgen beteiligt und verfasste wichtige historische und diplomatische Aufzeichnungen.",
      "fr": "A été un ambassadeur clé auprès de la dynastie Liao, a co-rédigé des traités et a rédigé d'importants documents historiques et diplomatiques.",
      "ru": "Служил ключевым послом династии Ляо, участвовал в разработке договоров и написал важные исторические и дипломатические записи.",
      "ko": "요나라의 핵심대사로 활동하고 조약을 공동으로 작성했으며 중요한 역사 및 외교 기록을 저술했습니다.",
      "ja": "遼王朝の重要な大使を務め、条約を共同起草し、重要な歴史的および外交的記録を執筆した。",
      "lo": "​ໄດ້​ດຳລົງ​ຕຳ​ແໜ່​ງ​ເປັນ​ເອກ​ອັກຄະ​ລັດຖະທູດ​ສຳຄັນ​ຂອງ​ລາຊະວົງ Liao, ​ໄດ້​ຮ່ວມ​ກັນ​ຮ່າງ​ສົນທິສັນຍາ, ​ແລະ​ໄດ້​ຂຽນ​ບັນທຶກ​ປະຫວັດສາດ​ແລະ​ການ​ທູດ​ທີ່​ສຳຄັນ.",
      "th": "ทำหน้าที่เป็นทูตคนสำคัญของราชวงศ์เหลียว ร่วมร่างสนธิสัญญา และเขียนบันทึกทางประวัติศาสตร์และการทูตที่สำคัญ",
      "ms": "Berkhidmat sebagai duta utama kepada Dinasti Liao, merangka perjanjian bersama, dan menulis rekod sejarah dan diplomatik yang penting."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "杜甫",
    "pinyin": "Dù Fǔ",
    "dynasty": "Tang Dynasty",
    "era": "712–770 AD",
    "description": "The 'Poet Sage' (诗圣) of China, whose realist poetry captured the social tragedies and human suffering during the decline of the Tang Dynasty.",
    "achievement": "Left behind approximately 1,500 poems serving as a poetic history of the Tang empire, perfecting the structured regulated verse (Lushi).",
    "relatedChars": [
      "诗",
      "仁",
      "忠",
      "文",
      "思"
    ],
    "descriptions": {
      "es": "El 'poeta sabio' (诗圣) de China, cuya poesía realista capturó las tragedias sociales y el sufrimiento humano durante el declive de la dinastía Tang.",
      "pt-BR": "O 'Poeta Sábio' (诗圣) da China, cuja poesia realista capturou as tragédias sociais e o sofrimento humano durante o declínio da Dinastia Tang.",
      "de": "Der „weise Dichter“ (诗圣) Chinas, dessen realistische Poesie die sozialen Tragödien und das menschliche Leid während des Niedergangs der Tang-Dynastie einfing.",
      "fr": "Le « poète sage » (诗圣) de Chine, dont la poésie réaliste a capturé les tragédies sociales et la souffrance humaine pendant le déclin de la dynastie Tang.",
      "ru": "«Поэт-мудрец» (诗圣) Китая, чья реалистическая поэзия запечатлела социальные трагедии и человеческие страдания во время упадка династии Тан.",
      "ko": "중국의 '현인(诗圣)'은 당나라 쇠퇴기의 사회적 비극과 인간의 고통을 사실주의 시로 담아냈다.",
      "ja": "中国の「詩人仙人」（诗圣）。唐王朝衰退期の社会悲劇と人間の苦しみを写実的な詩で捉えた。",
      "lo": "'ນັກ​ກະ​ວີ' (诗圣​) ຂອງ​ຈີນ​, ທີ່​ມີ​ບົດ​ກະ​ວີ​ທີ່​ແທ້​ຈິງ​ໄດ້​ບັນ​ທຶກ​ຄວາມ​ໂສກ​ເສົ້າ​ໃນ​ສັງ​ຄົມ​ແລະ​ຄວາມ​ທຸກ​ທໍ​ລະ​ມານ​ຂອງ​ມະ​ນຸດ​ໃນ​ລະ​ຫວ່າງ​ການ​ຫຼຸດ​ລົງ​ຂອງ​ລາ​ຊະ​ວົງ​ຖາງ​ໄດ້​.",
      "th": "'กวีปราชญ์' (诗圣) ของจีน ผู้ซึ่งบทกวีสัจนิยมจับโศกนาฏกรรมทางสังคมและความทุกข์ทรมานของมนุษย์ในช่วงการเสื่อมถอยของราชวงศ์ถัง",
      "ms": "'Penyair Bijak' (诗圣) China, yang puisi realisnya menangkap tragedi sosial dan penderitaan manusia semasa kemerosotan Dinasti Tang."
    },
    "achievements": {
      "es": "Dejó aproximadamente 1.500 poemas que sirven como historia poética del imperio Tang, perfeccionando el verso estructurado y regulado (Lushi).",
      "pt-BR": "Deixou para trás aproximadamente 1.500 poemas servindo como uma história poética do império Tang, aperfeiçoando o verso regulado estruturado (Lushi).",
      "de": "Hinterließ etwa 1.500 Gedichte, die als poetische Geschichte des Tang-Reiches dienten und den strukturierten, regulierten Vers (Lushi) perfektionierten.",
      "fr": "Laissé derrière lui environ 1 500 poèmes servant d’histoire poétique de l’empire Tang, perfectionnant le vers structuré et réglementé (Lushi).",
      "ru": "Оставил после себя около 1500 стихотворений, служащих поэтической историей империи Тан, доведя до совершенства структурированный регламентированный стих (Люши).",
      "ko": "구조화된 규정시(Lushi)를 완성하여 당나라의 시사 역할을 하는 약 1,500수의 시를 남겼습니다.",
      "ja": "唐帝国の詩史として約1,500篇の詩を残し、体系化された律詩（路詩）を完成させた。",
      "lo": "ປະ​ໄວ້​ປະ​ມານ 1,500 ບົດ​ກະ​ວີ​ເປັນ​ປະ​ຫວັດ​ສາດ poetic ຂອງ​ຈັກ​ກະ​ວານ Tang​, ເຮັດ​ໃຫ້​ສົມ​ບູນ​ແບບ​ຂໍ້​ກໍາ​ນົດ​ລະ​ບຽບ (Lushi​)​.",
      "th": "ทิ้งบทกวีไว้ประมาณ 1,500 บทที่ทำหน้าที่เป็นประวัติศาสตร์บทกวีของอาณาจักร Tang และทำให้กลอนที่มีโครงสร้าง (Lushi) สมบูรณ์แบบ",
      "ms": "Meninggalkan kira-kira 1,500 puisi yang berfungsi sebagai sejarah puitis empayar Tang, menyempurnakan ayat terkawal berstruktur (Lushi)."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "叶圣陶",
    "pinyin": "Yè Shèng Táo",
    "dynasty": "Modern PRC",
    "era": "1894–1988 AD",
    "description": "A distinguished modern educator, novelist, and publisher who pioneered modern primary school textbooks, writing children's fairy tales and advocating for language education.",
    "achievement": "Wrote China's first modern collection of fairy tales ('The Scarecrow') and edited standard national curriculum textbooks.",
    "relatedChars": [
      "学",
      "文",
      "德",
      "教",
      "善"
    ],
    "descriptions": {
      "es": "Un distinguido educador, novelista y editor moderno que fue pionero en los libros de texto modernos para la escuela primaria, escribió cuentos de hadas para niños y defendió la educación de idiomas.",
      "pt-BR": "Um ilustre educador, romancista e editor moderno que foi pioneiro em livros didáticos modernos para escolas primárias, escrevendo contos de fadas infantis e defendendo o ensino de idiomas.",
      "de": "Ein angesehener moderner Pädagoge, Romanautor und Verleger, der Pionierarbeit bei modernen Grundschullehrbüchern leistete, Kindermärchen schrieb und sich für die Spracherziehung einsetzte.",
      "fr": "Un éminent éducateur, romancier et éditeur moderne qui a été le pionnier des manuels scolaires modernes, en écrivant des contes de fées pour enfants et en plaidant pour l'enseignement des langues.",
      "ru": "Выдающийся современный педагог, писатель и издатель, который разработал современные учебники для начальной школы, писал детские сказки и выступал за языковое образование.",
      "ko": "현대 초등학교 교과서를 개척하고 어린이 동화를 집필하며 언어 교육을 옹호한 저명한 현대 교육자, 소설가, 출판인입니다.",
      "ja": "現代の著名な教育者、小説家、出版社であり、現代の小学校教科書の先駆者であり、子供向けのおとぎ話を執筆し、言語教育を提唱しました。",
      "lo": "ເປັນນັກການສຶກສາ, ນັກຂຽນນະວະນິຍາຍ, ແລະນັກພິມສະໄໝໃໝ່ທີ່ໂດດເດັ່ນ ຜູ້ທີ່ບຸກເບີກປຶ້ມແບບຮຽນຊັ້ນປະຖົມທີ່ທັນສະໄໝ, ຂຽນນິທານນິທານຂອງເດັກນ້ອຍ ແລະສົ່ງເສີມການສຶກສາພາສາ.",
      "th": "นักการศึกษา นักประพันธ์ และผู้จัดพิมพ์สมัยใหม่ที่มีชื่อเสียง ผู้บุกเบิกหนังสือเรียนของโรงเรียนประถมศึกษาสมัยใหม่ การเขียนนิทานสำหรับเด็ก และสนับสนุนการศึกษาด้านภาษา",
      "ms": "Seorang pendidik moden, novelis dan penerbit terkenal yang mempelopori buku teks sekolah rendah moden, menulis cerita dongeng kanak-kanak dan memperjuangkan pendidikan bahasa."
    },
    "achievements": {
      "es": "Escribió la primera colección moderna de cuentos de hadas de China ('El Espantapájaros') y editó libros de texto curriculares nacionales estándar.",
      "pt-BR": "Escreveu a primeira coleção moderna de contos de fadas da China (“O Espantalho”) e editou livros didáticos do currículo nacional padrão.",
      "de": "Verfasser der ersten modernen Märchensammlung Chinas („Die Vogelscheuche“) und Herausgeber nationaler Standardlehrbücher.",
      "fr": "A écrit le premier recueil moderne de contes de fées de Chine (« L'Épouvantail ») et édité des manuels scolaires standards nationaux.",
      "ru": "Написал первый в Китае современный сборник сказок («Пугало») и редактировал стандартные национальные учебники.",
      "ko": "중국 최초의 현대 동화집('허수아비')을 집필하고 표준 국가 교과 과정 교과서를 편집했습니다.",
      "ja": "中国初の現代童話集（「かかし」）を執筆し、標準的な国家カリキュラム教科書を編集した。",
      "lo": "ຂຽນ​ບົດ​ນິທານ​ທີ່​ທັນ​ສະ​ໄໝ​ຄັ້ງ​ທຳ​ອິດ​ຂອງ​ຈີນ ('The Scarecrow') ແລະ​ດັດ​ແກ້​ປຶ້ມ​ແບບ​ຮຽນ​ມາດຕະຖານ​ແຫ່ງ​ຊາດ.",
      "th": "เขียนคอลเลกชันนิทานสมัยใหม่ชุดแรกของจีน ('หุ่นไล่กา') และแก้ไขหนังสือเรียนหลักสูตรมาตรฐานแห่งชาติ",
      "ms": "Menulis koleksi dongeng moden pertama China ('The Scarecrow') dan menyunting buku teks kurikulum kebangsaan standard."
    },
    "dynasties": {
      "es": "República Popular China moderna",
      "pt-BR": "RPC moderna",
      "de": "Moderne VR China",
      "fr": "RPC moderne",
      "ru": "Современный КНР",
      "ko": "현대 중국",
      "ja": "現代の中華人民共和国",
      "lo": "PRC ທີ່ທັນສະໄຫມ",
      "th": "สาธารณรัฐประชาชนจีนสมัยใหม่",
      "ms": "PRC moden"
    }
  },
  {
    "name": "陆羽",
    "pinyin": "Lù Yǔ",
    "dynasty": "Tang Dynasty",
    "era": "733–804 AD",
    "description": "Revered as the 'Sage of Tea' (茶圣) for writing the world's first book on tea cultivation, brewing methods, and tea appreciation philosophy.",
    "achievement": "Authored 'The Classic of Tea' (茶经), establishing the cultural, spiritual, and aesthetic traditions of Chinese tea ceremony.",
    "relatedChars": [
      "雅",
      "闲",
      "清",
      "和",
      "静"
    ],
    "descriptions": {
      "es": "Venerado como el 'Sabio del Té' (茶圣) por escribir el primer libro del mundo sobre el cultivo del té, los métodos de elaboración y la filosofía de apreciación del té.",
      "pt-BR": "Reverenciado como o 'Sábio do Chá' (茶圣) por escrever o primeiro livro do mundo sobre cultivo de chá, métodos de preparo e filosofia de apreciação do chá.",
      "de": "Wird als „Weiser des Tees“ (茶圣) verehrt, weil er das weltweit erste Buch über den Teeanbau, die Zubereitungsmethoden und die Philosophie der Wertschätzung von Tee geschrieben hat.",
      "fr": "Vénéré comme le « Sage du thé » (茶圣) pour avoir écrit le premier livre au monde sur la culture du thé, les méthodes de brassage et la philosophie de l'appréciation du thé.",
      "ru": "Почитается как «Мудрец чая» (茶圣) за написание первой в мире книги о выращивании чая, методах заваривания и философии чая.",
      "ko": "차 재배, 양조 방법, 차 감상 철학에 관한 세계 최초의 책을 집필하여 '차성자(teasage)'로 존경받습니다.",
      "ja": "お茶の栽培、淹れ方、お茶の鑑賞哲学に関する世界初の本を執筆したことで「茶の賢者」（茶圣）として尊敬されています。",
      "lo": "Revered as the 'Sage of Tea' (茶圣) ສໍາ​ລັບ​ການ​ຂຽນ​ຫນັງ​ສື​ທໍາ​ອິດ​ຂອງ​ໂລກ​ກ່ຽວ​ກັບ​ການ​ປູກ​ຊາ​, ວິ​ທີ​ການ​ຜະ​ລິດ​, ແລະ​ປັດ​ຊະ​ຍາ​ການ​ຊື່ນ​ຊົມ​ຊາ​.",
      "th": "ได้รับการยกย่องว่าเป็น 'ปราชญ์แห่งชา' (茶圣) จากการเขียนหนังสือเล่มแรกของโลกเกี่ยวกับการเพาะปลูกชา วิธีการต้มเบียร์ และปรัชญาการชื่นชมชา",
      "ms": "Dihormati sebagai 'Sage of Tea' (茶圣) kerana menulis buku pertama di dunia mengenai penanaman teh, kaedah membancuh dan falsafah penghargaan teh."
    },
    "achievements": {
      "es": "Es autor de 'El clásico del té' (茶经), que establece las tradiciones culturales, espirituales y estéticas de la ceremonia del té china.",
      "pt-BR": "É o autor de 'O Clássico do Chá' (茶经), estabelecendo as tradições culturais, espirituais e estéticas da cerimônia do chá chinesa.",
      "de": "Autor von „The Classic of Tea“ (茶经), in dem er die kulturellen, spirituellen und ästhetischen Traditionen der chinesischen Teezeremonie begründet.",
      "fr": "Il est l'auteur de « Le classique du thé » (茶经), établissant les traditions culturelles, spirituelles et esthétiques de la cérémonie du thé chinoise.",
      "ru": "Автор «Классики чая» (茶经), устанавливающей культурные, духовные и эстетические традиции китайской чайной церемонии.",
      "ko": "중국 다도의 문화적, 정신적, 미적 전통을 확립한 '다경'(多经)을 저술했습니다.",
      "ja": "中国の茶道の文化的、精神的、美的伝統を確立した「茶经」を執筆。",
      "lo": "​ໄດ້​ຂຽນ​ບົດ​ຂຽນ​ວ່າ 'ຄລາ​ສ​ສິກ​ຂອງ​ຊາ' (茶经), ສ້າງ​ປະ​ເພນີ​ທາງ​ດ້ານ​ວັດທະນະທຳ, ຈິດ​ວິນ​ຍານ, ​ແລະ ຄວາມ​ງາມ​ຂອງ​ພິທີຊາ​ຈີນ.",
      "th": "ประพันธ์ 'The Classic of Tea' (茶经) ซึ่งกำหนดวัฒนธรรม จิตวิญญาณ และประเพณีอันงดงามของพิธีชงชาจีน",
      "ms": "Mengarang 'The Classic of Tea' (茶经), mewujudkan tradisi budaya, rohani dan estetik upacara minum teh Cina."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "魏征",
    "pinyin": "Wèi Zhēng",
    "dynasty": "Tang Dynasty",
    "era": "580–643 AD",
    "description": "A legendary advisor of Emperor Taizong of Tang, celebrated for his courage to speak out and correct the Emperor's administrative mistakes, acting as a moral mirror.",
    "achievement": "Helped guide the 'Zhenguan Reign' (贞观之治) of Tang. Famous for Taizong's quote: 'Using a man as a mirror allows one to see one's merits and faults.'",
    "relatedChars": [
      "正",
      "直",
      "忠",
      "德",
      "廉"
    ],
    "descriptions": {
      "es": "Un asesor legendario del emperador Taizong de Tang, célebre por su valentía para hablar y corregir los errores administrativos del emperador, actuando como un espejo moral.",
      "pt-BR": "Lendário conselheiro do Imperador Taizong de Tang, célebre por sua coragem de falar e corrigir os erros administrativos do Imperador, agindo como um espelho moral.",
      "de": "Ein legendärer Berater von Kaiser Taizong von Tang, der für seinen Mut gefeiert wurde, seine Stimme zu erheben und die Verwaltungsfehler des Kaisers zu korrigieren, wobei er als moralischer Spiegel fungierte.",
      "fr": "Un conseiller légendaire de l'empereur Taizong de Tang, célèbre pour son courage à s'exprimer et à corriger les erreurs administratives de l'empereur, agissant comme un miroir moral.",
      "ru": "Легендарный советник императора Тан Тайцзун, прославившийся своей смелостью высказываться и исправлять административные ошибки императора, действуя как моральное зеркало.",
      "ko": "당태종의 전설적인 조언자로서, 황제의 행정적 실수를 폭로하고 시정하는 용기를 기리며 도덕적 거울 역할을 했습니다.",
      "ja": "唐の太宗皇帝の伝説的な顧問であり、道徳の鏡としての役割を果たし、皇帝の行政上の誤りを声をあげて正した勇気が称賛されました。",
      "lo": "ທີ່ປຶກສາຕໍານານຂອງຈັກກະພັດ Taizong ຂອງ Tang, ໄດ້ສະຫລອງສໍາລັບຄວາມກ້າຫານຂອງລາວທີ່ຈະເວົ້າແລະແກ້ໄຂຄວາມຜິດພາດທາງບໍລິຫານຂອງ Emperor, ເຮັດຫນ້າທີ່ເປັນບ່ອນແລກປ່ຽນຄວາມສົມບັດສິນທໍາ.",
      "th": "ที่ปรึกษาในตำนานของจักรพรรดิ Taizong แห่ง Tang เฉลิมฉลองให้กับความกล้าหาญของเขาที่จะพูดออกมาและแก้ไขข้อผิดพลาดด้านการบริหารของจักรพรรดิ โดยทำหน้าที่เป็นกระจกสะท้อนศีลธรรม",
      "ms": "Penasihat legenda Maharaja Taizong dari Tang, diraikan kerana keberaniannya bersuara dan membetulkan kesilapan pentadbiran Maharaja, bertindak sebagai cermin moral."
    },
    "achievements": {
      "es": "Ayudó a guiar el 'Reinado Zhenguan' (贞观之治) de Tang. Famoso por la cita de Taizong: \"Usar a un hombre como espejo permite ver sus méritos y defectos\".",
      "pt-BR": "Ajudou a orientar o 'Reinado Zhengguan' (贞观之治) de Tang. Famoso pela citação de Taizong: 'Usar um homem como espelho permite ver os próprios méritos e defeitos.'",
      "de": "Hat geholfen, die „Zhenguan-Herrschaft“ (贞观之治) von Tang zu leiten. Berühmt für Taizongs Zitat: „Wenn man einen Mann als Spiegel benutzt, kann man seine Vorzüge und Fehler erkennen.“",
      "fr": "A aidé à guider le « règne de Zhenguan » (贞观之治) de Tang. Célèbre pour la citation de Taizong : « Utiliser un homme comme miroir permet de voir ses mérites et ses défauts. »",
      "ru": "Помогал руководить «правлением Чжэньгуань» (贞观之治) Тан. Известен цитатой Тайцзуна: «Использование человека как зеркала позволяет увидеть свои достоинства и недостатки».",
      "ko": "당나라의 정관정(贞观之治)을 지도하는데 도움을 주었다. 태종의 명언으로 유명합니다: '사람을 거울로 삼으면 그 사람의 장점과 단점을 볼 수 있습니다.'",
      "ja": "唐の「贞观之治」の指導に貢献した。 「人を鏡にすれば、自分の長所も欠点も見えるようになる」という太宗の言葉は有名です。",
      "lo": "ໄດ້​ຊ່ວຍ​ຊີ້​ນໍາ 'ການ​ປົກ​ຄອງ Zhenguan​' (贞观之治​) ຂອງ Tang​. ຊື່ສຽງຂອງ Taizong: 'ການໃຊ້ຜູ້ຊາຍເປັນກະຈົກເຮັດໃຫ້ຄົນເຫັນຄຸນງາມຄວາມດີແລະຄວາມຜິດຂອງຕົນເອງ.'",
      "th": "ช่วยชี้นำ 'รัชสมัยเจิ้งกวน' (贞观之治) ของถัง คำพูดที่โด่งดังของ Taizong: 'การใช้ผู้ชายเป็นกระจกช่วยให้มองเห็นข้อดีและข้อเสียของตนเอง'",
      "ms": "Membantu membimbing 'Pemerintahan Zhenguan' (贞观之治) Tang. Terkenal dengan petikan Taizong: 'Menggunakan seorang lelaki sebagai cermin membolehkan seseorang melihat kebaikan dan kesalahan seseorang.'"
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "苏轼",
    "pinyin": "Sū Shì",
    "dynasty": "Song Dynasty",
    "era": "1037–1101 AD",
    "description": "Famous as Su Dongpo, he was a Song Dynasty polymath, poet, calligrapher, painter, and statesman, celebrated for his optimistic Daoist philosophy.",
    "achievement": "Mastered multiple art forms; his ci poetry revolutionized Song literature. Engineered the Su Causeway on West Lake.",
    "relatedChars": [
      "文",
      "博",
      "豪",
      "逸",
      "达"
    ],
    "descriptions": {
      "es": "Famoso como Su Dongpo, fue un erudito, poeta, calígrafo, pintor y estadista de la dinastía Song, célebre por su optimista filosofía taoísta.",
      "pt-BR": "Famoso como Su Dongpo, ele foi um polímata, poeta, calígrafo, pintor e estadista da Dinastia Song, celebrado por sua filosofia taoísta otimista.",
      "de": "Berühmt als Su Dongpo, war er ein Universalgelehrter, Dichter, Kalligraph, Maler und Staatsmann der Song-Dynastie, der für seine optimistische daoistische Philosophie gefeiert wurde.",
      "fr": "Célèbre sous le nom de Su Dongpo, il était un mathématicien, poète, calligraphe, peintre et homme d'État de la dynastie Song, célèbre pour sa philosophie taoïste optimiste.",
      "ru": "Известный как Су Дунпо, он был эрудитом, поэтом, каллиграфом, художником и государственным деятелем династии Сун, прославившимся своей оптимистичной даосской философией.",
      "ko": "소동포(Su Dongpo)로 유명한 그는 송나라 박식가, 시인, 서예가, 화가, 정치가였으며 낙관적인 도교 철학으로 유명했습니다.",
      "ja": "蘇東坡として有名な彼は、宋代の博学者、詩人、書道家、画家、政治家であり、その楽観的な道教哲学で有名でした。",
      "lo": "ມີຊື່ສຽງໂດ່ງດັງໃນນາມ Su Dongpo, ລາວເປັນ polymath ຂອງລາຊະວົງ Song, ນັກກະວີ, ນັກຂຽນອັກສອນ, ນັກແຕ້ມຮູບ, ແລະລັດ, ສະເຫຼີມສະຫຼອງສໍາລັບປັດຊະຍາ Daoist ໃນແງ່ດີຂອງລາວ.",
      "th": "มีชื่อเสียงในฐานะซู ตงโป เขาเป็นพหูสูต กวี นักอักษรวิจิตร จิตรกร และรัฐบุรุษแห่งราชวงศ์ซ่ง ได้รับการยกย่องจากปรัชญา Daoist ที่มองโลกในแง่ดี",
      "ms": "Terkenal sebagai Su Dongpo, beliau adalah seorang polymath Dinasti Song, penyair, ahli kaligrafi, pelukis, dan negarawan, yang diraikan kerana falsafah Daoisnya yang optimis."
    },
    "achievements": {
      "es": "Dominó múltiples formas de arte; su poesía ci revolucionó la literatura song. Diseñó la Su Causeway en West Lake.",
      "pt-BR": "Domina múltiplas formas de arte; sua poesia ci revolucionou a literatura Song. Projetou a Su Causeway em West Lake.",
      "de": "Beherrschte mehrere Kunstformen; Seine Ci-Poesie revolutionierte die Liedliteratur. Bau des Su Causeway am West Lake.",
      "fr": "Maîtriser plusieurs formes d'art ; sa poésie ci a révolutionné la littérature Song. Conception de la chaussée Su sur le lac de l'Ouest.",
      "ru": "Освоил несколько видов искусства; его поэзия произвела революцию в литературе песни. Спроектировал дорогу Су на Западном озере.",
      "ko": "다양한 예술 형식을 마스터했습니다. 그의 시는 송 문학에 혁명을 일으켰습니다. West Lake의 Su Causeway를 설계했습니다.",
      "ja": "複数の芸術形式をマスターしました。彼の詩は宋文学に革命をもたらしました。西湖のスーコーズウェイを設計しました。",
      "lo": "Mastered ຫຼາຍຮູບແບບສິລະປະ; ບົດກະວີຂອງລາວໄດ້ປະຕິວັດວັນນະຄະດີເພງ. ວິສະວະກໍາ Su Causeway ໃນ West Lake.",
      "th": "เชี่ยวชาญศิลปะหลายรูปแบบ บทกวี ci ของเขาปฏิวัติวรรณกรรมเพลง ออกแบบทางข้ามแม่น้ำซูบนทะเลสาบตะวันตก",
      "ms": "Menguasai pelbagai bentuk seni; puisi ci beliau merevolusikan sastera Lagu. Merekayasa Tambak Su di Tasik Barat."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "贾谊",
    "pinyin": "Jiǎ Yì",
    "dynasty": "Western Han Dynasty",
    "era": "200–168 BC",
    "description": "A brilliant Han Dynasty poet and statesman, famous for his early prose analyzing the collapse of the Qin Dynasty and recommending policies for social peace.",
    "achievement": "Authored the famous essay 'Finding Fault with Qin' (过秦论) and the rhapsody 'Ode to the Owl' (鵩鸟赋), establishing Han dynasty political prose.",
    "relatedChars": [
      "文",
      "才",
      "智",
      "思",
      "正"
    ],
    "descriptions": {
      "es": "Un brillante poeta y estadista de la dinastía Han, famoso por su prosa temprana que analizaba el colapso de la dinastía Qin y recomendaba políticas para la paz social.",
      "pt-BR": "Um brilhante poeta e estadista da Dinastia Han, famoso por sua prosa inicial analisando o colapso da Dinastia Qin e recomendando políticas para a paz social.",
      "de": "Ein brillanter Dichter und Staatsmann aus der Han-Dynastie, berühmt für seine frühe Prosa, in der er den Zusammenbruch der Qin-Dynastie analysierte und Maßnahmen für den sozialen Frieden empfahl.",
      "fr": "Brillant poète et homme d'État de la dynastie Han, célèbre pour ses premières proses analysant l'effondrement de la dynastie Qin et recommandant des politiques de paix sociale.",
      "ru": "Блестящий поэт и государственный деятель династии Хань, известный своей ранней прозой, анализирующей крах династии Цинь и рекомендовавшей политику социального мира.",
      "ko": "진나라의 멸망을 분석하고 사회평화정책을 권고하는 초기 산문으로 유명한 한나라의 뛰어난 시인이자 정치가.",
      "ja": "漢代の優れた詩人であり政治家であり、秦王朝の崩壊を分析し、社会平和のための政策を推奨した初期の散文で有名です。",
      "lo": "ນັກ​ກະວີ​ແລະ​ລັດ​ຖະ​ກອນ​ສະ​ໄໝ​ລາດ​ຊະ​ວົງ​ຮັນ​ທີ່​ເກັ່ງ​ກ້າ, ມີ​ຊື່​ສຽງ​ໃນ​ການ​ວິ​ເຄາະ​ວິ​ເຄາະ​ການ​ພັງ​ທະ​ລາຍ​ຂອງ​ລາ​ຊະ​ວົງ Qin ແລະ​ແນະ​ນຳ​ນະ​ໂຍ​ບາຍ​ເພື່ອ​ສັນ​ຕິ​ພາບ​ສັງ​ຄົມ.",
      "th": "กวีและรัฐบุรุษสมัยราชวงศ์ฮั่นผู้ปราดเปรื่อง มีชื่อเสียงจากการเขียนร้อยแก้วในยุคแรกๆ ที่วิเคราะห์การล่มสลายของราชวงศ์ฉิน และแนะนำนโยบายเพื่อสันติภาพทางสังคม",
      "ms": "Seorang penyair dan negarawan Dinasti Han yang cemerlang, terkenal dengan prosa awalnya yang menganalisis keruntuhan Dinasti Qin dan mengesyorkan dasar untuk keamanan sosial."
    },
    "achievements": {
      "es": "Fue autor del famoso ensayo \"Encontrar fallas en Qin\" (过秦论) y de la rapsodia \"Oda al búho\" (鵩鸟赋), que establecieron la prosa política de la dinastía Han.",
      "pt-BR": "Foi autor do famoso ensaio 'Encontrando a falha em Qin' (过秦论) e da rapsódia 'Ode à coruja' (鵩鸟赋), estabelecendo a prosa política da dinastia Han.",
      "de": "Verfasste den berühmten Aufsatz „Finding Fault with Qin“ (过秦论) und die Rhapsodie „Ode an die Eule“ (鵩鸟赋) und begründete damit die politische Prosa der Han-Dynastie.",
      "fr": "Il est l'auteur du célèbre essai « Finding Fault with Qin » (过秦论) et de la rhapsodie « Ode to the Owl » (鵩鸟赋), établissant la prose politique de la dynastie Han.",
      "ru": "Автор знаменитого эссе «Придирки к Цинь» (过秦论) и рапсодии «Ода сове» (鵩鸟赋), положивших начало политической прозе династии Хань.",
      "ko": "유명한 수필 '진과 실책(过秦论)'과 랩소디 '부엉이송(鵩鸟赋)'을 집필하여 한 왕조의 정치적 산문을 확립했습니다.",
      "ja": "有名なエッセイ「秦の欠点探し」（过秦论）と狂詩曲「梟への頌歌」（鵩鸟赋）を執筆し、漢代の政治散文を確立した。",
      "lo": "ຜູ້ຂຽນບົດເລື່ອງທີ່ມີຊື່ສຽງ 'ຊອກຫາຄວາມຜິດກັບ Qin' (过秦论) ແລະ rhapsody 'Ode to the Owl' (鵩鸟赋), ການສ້າງຄໍາເວົ້າທາງດ້ານການເມືອງຂອງລາຊະວົງ Han.",
      "th": "ประพันธ์เรียงความที่มีชื่อเสียงเรื่อง 'Finding Fault with Qin' (过秦论) และบทกลอน 'Ode to the Owl' (鵩鸟赋) ซึ่งสถาปนาร้อยแก้วทางการเมืองของราชวงศ์ฮั่น",
      "ms": "Mengarang esei terkenal 'Mencari Kesalahan dengan Qin' (过秦论) dan rhapsody 'Ode to the Owl' (鵩鸟赋), menubuhkan prosa politik dinasti Han."
    },
    "dynasties": {
      "es": "Dinastía Han Occidental",
      "pt-BR": "Dinastia Han Ocidental",
      "de": "Westliche Han-Dynastie",
      "fr": "Dynastie des Han occidentaux",
      "ru": "Западная династия Хань",
      "ko": "서한 왕조",
      "ja": "西漢時代",
      "lo": "ລາຊະວົງ Han ຕາເວັນຕົກ",
      "th": "ราชวงศ์ฮั่นตะวันตก",
      "ms": "Dinasti Han Barat"
    }
  },
  {
    "name": "程颢",
    "pinyin": "Chéng Hào",
    "dynasty": "Song Dynasty",
    "era": "1032–1085 AD",
    "description": "A leading philosopher of Song Dynasty Neo-Confucianism, who emphasized that the principle (Li) of the universe is present in all things and can be understood through calm study.",
    "achievement": "Co-founded the 'Cheng-Zhu School' of Confucianism, which shaped East Asian moral philosophy, ethics, and civil education.",
    "relatedChars": [
      "理",
      "德",
      "学",
      "静",
      "诚"
    ],
    "descriptions": {
      "es": "Un destacado filósofo del neoconfucianismo de la dinastía Song, que enfatizó que el principio (Li) del universo está presente en todas las cosas y puede entenderse mediante un estudio tranquilo.",
      "pt-BR": "Um importante filósofo do Neo-Confucionismo da Dinastia Song, que enfatizou que o princípio (Li) do universo está presente em todas as coisas e pode ser compreendido através de um estudo calmo.",
      "de": "Ein führender Philosoph des Neokonfuzianismus der Song-Dynastie, der betonte, dass das Prinzip (Li) des Universums in allen Dingen vorhanden ist und durch ruhiges Studium verstanden werden kann.",
      "fr": "Un éminent philosophe du néoconfucianisme de la dynastie Song, qui a souligné que le principe (Li) de l'univers est présent en toutes choses et peut être compris par une étude calme.",
      "ru": "Ведущий философ неоконфуцианства династии Сун, который подчеркивал, что принцип (Ли) Вселенной присутствует во всех вещах и его можно понять посредством спокойного изучения.",
      "ko": "만물에는 우주의 이치(Li)가 존재하며, 차분한 공부를 통해 이해할 수 있음을 강조한 송나라 성리학의 대표적인 철학자이다.",
      "ja": "宇宙の原理（理）は万物に存在し、冷静に学問すれば理解できると主張した宋代の朱子学を代表する哲学者。",
      "lo": "ນັກປັດຊະຍາຊັ້ນນໍາຂອງລາຊະວົງຊົ້ງ-ຂົງຈື້, ຜູ້ທີ່ເນັ້ນຫນັກວ່າຫຼັກການ (Li) ຂອງຈັກກະວານມີຢູ່ໃນທຸກສິ່ງແລະສາມາດເຂົ້າໃຈໄດ້ໂດຍຜ່ານການສຶກສາທີ່ສະຫງົບສຸກ.",
      "th": "นักปรัชญาชั้นนำของลัทธิขงจื้อใหม่แห่งราชวงศ์ซ่ง ซึ่งเน้นย้ำว่าหลักการ (หลี่) ของจักรวาลมีอยู่ในทุกสิ่งและสามารถเข้าใจได้ผ่านการศึกษาอย่างสงบ",
      "ms": "Seorang ahli falsafah terkemuka Neo-Konfusianisme Dinasti Song, yang menekankan bahawa prinsip (Li) alam semesta hadir dalam semua perkara dan boleh difahami melalui kajian yang tenang."
    },
    "achievements": {
      "es": "Cofundó la 'Escuela Cheng-Zhu' de confucianismo, que dio forma a la filosofía moral, la ética y la educación civil del este de Asia.",
      "pt-BR": "Co-fundou a 'Escola Cheng-Zhu' de confucionismo, que moldou a filosofia moral, a ética e a educação civil do Leste Asiático.",
      "de": "Mitbegründer der „Cheng-Zhu-Schule“ des Konfuzianismus, die die ostasiatische Moralphilosophie, Ethik und bürgerliche Bildung prägte.",
      "fr": "Co-fondateur de « l'école Cheng-Zhu » du confucianisme, qui a façonné la philosophie morale, l'éthique et l'éducation civile de l'Asie de l'Est.",
      "ru": "Сооснователь конфуцианской школы Ченг-Чжу, которая сформировала восточноазиатскую моральную философию, этику и гражданское образование.",
      "ko": "동아시아의 도덕 철학, 윤리, 시민 교육을 형성한 유교 '성주학파'를 공동 창립했습니다.",
      "ja": "東アジアの道徳哲学、倫理、公民教育を形成した儒教「成朱学派」を共同設立した。",
      "lo": "ໄດ້​ຮ່ວມ​ກັນ​ສ້າງ​ຕັ້ງ 'ໂຮງຮຽນ Cheng-Zhu' ຂອງ​ຂົງ​ຈື້​, ຊຶ່ງ​ເປັນ​ຮູບ​ແບບ​ປັດ​ຊະ​ຍາ​ສິນ​ທໍາ​, ຈັນ​ຍາ​ບັນ​, ແລະ​ການ​ສຶກ​ສາ​ອາ​ຊີ​ຕາ​ເວັນ​ອອກ​.",
      "th": "ร่วมก่อตั้ง 'โรงเรียนเฉิงจู้' แห่งลัทธิขงจื๊อ ซึ่งกำหนดปรัชญาศีลธรรม จริยธรรม และการศึกษาพลเรือนของเอเชียตะวันออก",
      "ms": "Mengasaskan bersama 'Mazhab Cheng-Zhu' Konfusianisme, yang membentuk falsafah moral, etika dan pendidikan awam Asia Timur."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "沈括",
    "pinyin": "Shěn Kuò",
    "dynasty": "Song Dynasty",
    "era": "1031–1095 AD",
    "description": "One of China's greatest scientific minds, a polymath who documented magnetic compass declination, fossil formation, and astronomical observations.",
    "achievement": "Authored 'Dream Pool Essays' (梦溪笔谈), detailing early formulas for gunpowder, metallurgy, astronomy, and geomancy.",
    "relatedChars": [
      "智",
      "博",
      "科",
      "精",
      "创"
    ],
    "descriptions": {
      "es": "Una de las mentes científicas más importantes de China, un erudito que documentó la declinación de la brújula magnética, la formación de fósiles y observaciones astronómicas.",
      "pt-BR": "Uma das maiores mentes científicas da China, um polímata que documentou a declinação da bússola magnética, a formação de fósseis e as observações astronômicas.",
      "de": "Einer der größten wissenschaftlichen Köpfe Chinas, ein Universalgelehrter, der die Deklination des magnetischen Kompasses, die Fossilienbildung und astronomische Beobachtungen dokumentierte.",
      "fr": "L'un des plus grands esprits scientifiques de Chine, un mathématicien qui a documenté la déclinaison du compas magnétique, la formation des fossiles et les observations astronomiques.",
      "ru": "Один из величайших научных умов Китая, эрудит, документировавший склонение магнитного компаса, образование окаменелостей и астрономические наблюдения.",
      "ko": "중국의 가장 위대한 과학자 중 한 명으로, 자기 나침반 적위, 화석 형성 및 천문 관측을 기록한 박식가입니다.",
      "ja": "中国の最も偉大な科学的頭脳の一人であり、磁気コンパスの偏角、化石の形成、天体観測を記録した博学者。",
      "lo": "ຫນຶ່ງໃນຈິດໃຈວິທະຍາສາດທີ່ຍິ່ງໃຫຍ່ທີ່ສຸດຂອງຈີນ, ເປັນ polymath ທີ່ບັນທຶກການຫຼຸດລົງຂອງເຂັມທິດແມ່ເຫຼັກ, ການສ້າງຟອດຊິວທໍາແລະການສັງເກດທາງດາລາສາດ.",
      "th": "หนึ่งในผู้มีความคิดทางวิทยาศาสตร์ที่ยิ่งใหญ่ที่สุดของจีน ผู้รอบรู้ซึ่งบันทึกการปฏิเสธของเข็มทิศแม่เหล็ก การก่อตัวของฟอสซิล และการสังเกตการณ์ทางดาราศาสตร์",
      "ms": "Salah satu minda saintifik terhebat China, polymath yang mendokumentasikan deklinasi kompas magnetik, pembentukan fosil dan pemerhatian astronomi."
    },
    "achievements": {
      "es": "Fue autor de 'Ensayos de Dream Pool' (梦溪笔谈), que detallan las primeras fórmulas de la pólvora, la metalurgia, la astronomía y la geomancia.",
      "pt-BR": "Autor de 'Dream Pool Essays' (梦溪笔谈), detalhando as primeiras fórmulas para pólvora, metalurgia, astronomia e geomancia.",
      "de": "Verfasser von „Dream Pool Essays“ (梦溪笔谈), in denen frühe Formeln für Schießpulver, Metallurgie, Astronomie und Geomantie detailliert beschrieben werden.",
      "fr": "Auteur de « Dream Pool Essays » (梦溪笔谈), détaillant les premières formules pour la poudre à canon, la métallurgie, l'astronomie et la géomancie.",
      "ru": "Автор «Очерков бассейна снов» (梦溪笔谈), в которых подробно описываются ранние формулы пороха, металлургии, астрономии и геомантии.",
      "ko": "화약, 야금술, 천문학 및 풍수학에 대한 초기 공식을 자세히 설명하는 '꿈의 풀 에세이'(梦溪笔谈)를 저술했습니다.",
      "ja": "火薬、冶金学、天文学、風水術の初期の公式を詳述した「夢のプールエッセイ」（梦溪笔谈）を執筆。",
      "lo": "ຂຽນ 'Dream Pool Essays' (梦溪笔谈), ລາຍລະອຽດສູດຕົ້ນໆສໍາລັບຝຸ່ນປືນ, ໂລຫະ, ດາລາສາດ, ແລະພູມສາດ.",
      "th": "ผู้เขียน 'Dream Pool Essays' (梦溪笔谈) ให้รายละเอียดเกี่ยวกับสูตรดินปืน โลหะวิทยา ดาราศาสตร์ และธรณีวิทยาในยุคแรกๆ",
      "ms": "Mengarang 'Dream Pool Essays' (梦溪笔谈), memperincikan formula awal untuk serbuk mesiu, metalurgi, astronomi dan geomansi."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "姜子牙",
    "pinyin": "Jiāng Zǐ Yá",
    "dynasty": "Western Zhou Dynasty",
    "era": "11th century BC",
    "description": "A legendary military strategist and advisor who patiently fished with a straight hook waiting for a righteous leader, helping King Wu overthrow the Shang Dynasty.",
    "achievement": "Served as Prime Minister of Zhou, engineered the military victory at Muye, and is revered as the patron of strategy.",
    "relatedChars": [
      "智",
      "谋",
      "武",
      "德",
      "毅"
    ],
    "descriptions": {
      "es": "Un legendario estratega y asesor militar que pescó pacientemente con un anzuelo recto esperando a un líder justo, ayudando al rey Wu a derrocar a la dinastía Shang.",
      "pt-BR": "Um lendário estrategista militar e conselheiro que pacientemente pescou com um anzol reto esperando por um líder justo, ajudando o Rei Wu a derrubar a Dinastia Shang.",
      "de": "Ein legendärer Militärstratege und Berater, der geduldig mit einem geraden Haken fischte und auf einen rechtschaffenen Anführer wartete, um König Wu beim Sturz der Shang-Dynastie zu helfen.",
      "fr": "Un stratège et conseiller militaire légendaire qui a patiemment pêché avec un hameçon droit en attendant un chef juste, aidant le roi Wu à renverser la dynastie Shang.",
      "ru": "Легендарный военный стратег и советник, который терпеливо ловил рыбу прямым крючком, ожидая праведного лидера, помогая королю У свергнуть династию Шан.",
      "ko": "정의로운 지도자를 기다리며 끈기 있게 낚싯바늘로 낚시를 하여 무왕이 상 왕조를 무너뜨리는 데 도움을 준 전설적인 군사 전략가이자 조언자입니다.",
      "ja": "正義の指導者を待ってまっすぐな釣り針で辛抱強く釣りをし、武王が殷王朝を打倒するのを助けた伝説的な軍事戦略家であり顧問。",
      "lo": "ເປັນ​ນັກ​ຍຸດ​ທະ​ສາດ​ແລະ​ທີ່​ປຶກ​ສາ​ການ​ທະ​ຫານ​ທີ່​ມີ​ຄວາມ​ອົດ​ທົນ​ທີ່​ອົດ​ທົນ​ກັບ​ການ​ຫາ​ສຽງ​ຊື່​ທີ່​ລໍ​ຖ້າ​ສໍາ​ລັບ​ຜູ້​ນໍາ​ທີ່​ຊອບ​ທໍາ​, ການ​ຊ່ວຍ​ເຫຼືອ​ກະ​ສັດ Wu ລົ້ມ​ລາຊະວົງ Shang​.",
      "th": "นักยุทธศาสตร์ทางทหารในตำนานและที่ปรึกษาที่อดทนตกปลาด้วยเบ็ดตรงเพื่อรอผู้นำที่ชอบธรรม ช่วยกษัตริย์หวู่โค่นล้มราชวงศ์ซาง",
      "ms": "Seorang ahli strategi dan penasihat tentera legenda yang sabar menangkap ikan dengan mata kail lurus menunggu pemimpin yang soleh, membantu Raja Wu menggulingkan Dinasti Shang."
    },
    "achievements": {
      "es": "Fue Primer Ministro de Zhou, diseñó la victoria militar en Muye y es reverenciado como el patrón de la estrategia.",
      "pt-BR": "Serviu como primeiro-ministro de Zhou, planejou a vitória militar em Muye e é reverenciado como patrono da estratégia.",
      "de": "Diente als Premierminister von Zhou, bereitete den militärischen Sieg bei Muye vor und wird als Patron der Strategie verehrt.",
      "fr": "A été Premier ministre de Zhou, a organisé la victoire militaire à Muye et est vénéré comme le patron de la stratégie.",
      "ru": "Служил премьер-министром Чжоу, организовал военную победу при Муе и почитается как покровитель стратегии.",
      "ko": "주나라의 재상을 역임하고 무예에서 군사적 승리를 거두었으며 전략의 수호자로 추앙받습니다.",
      "ja": "周の宰相を務め、牧野で軍事的勝利を導き、戦略の守護者として尊敬されています。",
      "lo": "ຮັບ​ໃຊ້​ເປັນ​ນາ​ຍົກ​ລັດ​ຖະ​ມົນ​ຕີ Zhou​, ວິ​ສະ​ວະ​ກໍາ​ການ​ເຊື່ອ​ທາງ​ທະ​ຫານ​ຢູ່ Muye​, ແລະ​ໄດ້​ຮັບ​ການ​ເຄົາ​ລົບ​ເປັນ​ຜູ້​ອຸ​ປະ​ຖໍາ​ຂອງ​ຍຸດ​ທະ​ສາດ​.",
      "th": "ดำรงตำแหน่งนายกรัฐมนตรีของโจว วางแผนชัยชนะทางทหารที่มู่เย่ และได้รับการยกย่องว่าเป็นผู้อุปถัมภ์ยุทธศาสตร์",
      "ms": "Berkhidmat sebagai Perdana Menteri Zhou, merekayasa kemenangan tentera di Muye, dan dihormati sebagai penaung strategi."
    },
    "dynasties": {
      "es": "Dinastía Zhou occidental",
      "pt-BR": "Dinastia Zhou Ocidental",
      "de": "Westliche Zhou-Dynastie",
      "fr": "Dynastie Zhou occidentale",
      "ru": "Западная династия Чжоу",
      "ko": "서주(西周)나라",
      "ja": "西周時代",
      "lo": "ລາຊະວົງ Zhou ຕາເວັນຕົກ",
      "th": "ราชวงศ์โจวตะวันตก",
      "ms": "Dinasti Zhou Barat"
    }
  },
  {
    "name": "范仲淹",
    "pinyin": "Fàn Zhòng Yān",
    "dynasty": "Song Dynasty",
    "era": "989–1052 AD",
    "description": "A monumental Confucian statesman, general, and writer, famous for his reform policies and his definition of the ideal scholar's moral responsibility.",
    "achievement": "Coined the phrase: 'Be the first to worry about the state's affairs, and the last to enjoy its comforts' in 'Yueyang Tower' (岳阳楼记).",
    "relatedChars": [
      "忠",
      "仁",
      "德",
      "忧",
      "文"
    ],
    "descriptions": {
      "es": "Un monumental estadista, general y escritor confuciano, famoso por sus políticas reformistas y su definición de la responsabilidad moral del erudito ideal.",
      "pt-BR": "Um monumental estadista, general e escritor confucionista, famoso por suas políticas de reforma e por sua definição da responsabilidade moral do estudioso ideal.",
      "de": "Ein monumentaler konfuzianistischer Staatsmann, General und Schriftsteller, berühmt für seine Reformpolitik und seine Definition der moralischen Verantwortung des idealen Gelehrten.",
      "fr": "Homme d'État, général et écrivain confucianiste monumental, célèbre pour sa politique de réforme et sa définition de la responsabilité morale de l'érudit idéal.",
      "ru": "Выдающийся конфуцианский государственный деятель, генерал и писатель, известный своей политикой реформ и определением моральной ответственности идеального ученого.",
      "ko": "기념비적인 유교 정치가, 장군, 작가로 개혁 정책과 이상적인 학자의 도덕적 책임에 대한 정의로 유명합니다.",
      "ja": "記念碑的な儒教の政治家、将軍、作家であり、改革政策と理想的な学者の道徳的責任の定義で有名です。",
      "lo": "ລັດ​ຖະ​ມົນ​ຕີ​ຂົງ​ຈື້​ຜູ້​ໃຫຍ່, ສາ​ມັນ​ຊົນ, ແລະ​ນັກ​ຂຽນ, ມີ​ຊື່​ສຽງ​ສຳ​ລັບ​ນະ​ໂຍ​ບາຍ​ການ​ປະ​ຕິ​ຮູບ ແລະ​ນິ​ຍາມ​ຄວາມ​ຮັບ​ຜິດ​ຊອບ​ທາງ​ສິນ​ທຳ​ຂອງ​ນັກ​ວິ​ຊາ​ການ.",
      "th": "รัฐบุรุษ นายพล และนักเขียนของลัทธิขงจื๊อผู้ยิ่งใหญ่ มีชื่อเสียงในด้านนโยบายการปฏิรูปและคำจำกัดความความรับผิดชอบทางศีลธรรมของนักวิชาการในอุดมคติ",
      "ms": "Seorang negarawan, jeneral, dan penulis Confucian yang monumental, terkenal dengan dasar pembaharuannya dan definisinya tentang tanggungjawab moral ulama yang ideal."
    },
    "achievements": {
      "es": "Acuñó la frase: 'Sé el primero en preocuparte por los asuntos del Estado y el último en disfrutar de sus comodidades' en la 'Torre Yueyang' (岳阳楼记).",
      "pt-BR": "Cunhou a frase: 'Seja o primeiro a se preocupar com os assuntos do estado e o último a desfrutar de seu conforto' em 'Torre Yueyang' (岳阳楼记).",
      "de": "Prägte den Satz: „Seien Sie der Erste, der sich um die Angelegenheiten des Staates kümmert, und der Letzte, der seine Annehmlichkeiten genießt“ im „Yueyang Tower“ (岳阳楼记).",
      "fr": "A inventé l'expression : « Soyez le premier à vous soucier des affaires de l'État et le dernier à profiter de son confort » dans la « Tour Yueyang » (岳阳楼记).",
      "ru": "Придумал фразу: «Будьте первым, кто беспокоится о делах государства, и последним, кто сможет насладиться его удобствами» в «Башне Юэян» (岳阳楼记).",
      "ko": "'악양탑(岳阳楼记)'에는 '국사를 가장 먼저 걱정하고, 가장 나중에 안락함을 누린다'는 문구가 만들어졌다.",
      "ja": "「岳阳楼记」の造語: 「国政について最初に心配し、その快適さを楽しむのは最後になろう」。",
      "lo": "ປະກອບຄຳສັບທີ່ວ່າ: 'ຈົ່ງເປັນຄົນທຳອິດທີ່ເປັນຫ່ວງເລື່ອງລັດ, ແລະຄົນສຸດທ້າຍທີ່ມີຄວາມສຸກກັບຄວາມສະດວກສະບາຍຂອງຕົນ' ໃນ 'Yueyang Tower' (岳阳楼记).",
      "th": "บัญญัติวลี: 'เป็นคนแรกที่ต้องกังวลเกี่ยวกับกิจการของรัฐ และเป็นคนสุดท้ายที่จะเพลิดเพลินไปกับความสะดวกสบาย' ใน 'หอคอยเย่ว์หยาง' (岳阳楼记)",
      "ms": "Mencipta frasa: 'Jadilah orang pertama yang bimbang tentang hal ehwal negara, dan yang terakhir menikmati keselesaannya' dalam 'Menara Yueyang' (岳阳楼记)."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "谭嗣同",
    "pinyin": "Tán Sì Tóng",
    "dynasty": "Qing Dynasty",
    "era": "1865–1898 AD",
    "description": "A courageous reformer and philosopher who willingly sacrificed his life during the Hundred Days' Reform to inspire the Chinese nation's awakening.",
    "achievement": "Authored 'Ren Xue' (Study of Benevolence) advocating for freedom and science; became one of the 'Six Gentlemen of Wuxu' (戊戌六君子).",
    "relatedChars": [
      "仁",
      "勇",
      "义",
      "强",
      "烈"
    ],
    "descriptions": {
      "es": "Un valiente reformador y filósofo que voluntariamente sacrificó su vida durante la Reforma de los Cien Días para inspirar el despertar de la nación china.",
      "pt-BR": "Um reformador e filósofo corajoso que sacrificou voluntariamente a sua vida durante a Reforma dos Cem Dias para inspirar o despertar da nação chinesa.",
      "de": "Ein mutiger Reformer und Philosoph, der während der Hundert-Tage-Reform bereitwillig sein Leben opferte, um das Erwachen der chinesischen Nation anzustoßen.",
      "fr": "Un réformateur et philosophe courageux qui a volontairement sacrifié sa vie pendant la Réforme des Cent Jours pour inspirer le réveil de la nation chinoise.",
      "ru": "Мужественный реформатор и философ, который добровольно пожертвовал своей жизнью во время Реформы Ста дней, чтобы вдохновить пробуждение китайской нации.",
      "ko": "백일개혁 시대에 기꺼이 목숨을 바쳐 중화민족의 각성을 고취한 용감한 개혁가이자 철학자입니다.",
      "ja": "勇敢な改革者であり哲学者であり、百日改革の際に自らの命を犠牲にして中華民族の覚醒を鼓舞した。",
      "lo": "ນັກປະຕິຮູບແລະນັກປັດຊະຍາທີ່ກ້າຫານທີ່ເຕັມໃຈເສຍສະລະຊີວິດຂອງລາວໃນລະຫວ່າງການປະຕິຮູບຮ້ອຍມື້ເພື່ອກະຕຸ້ນໃຫ້ປະເທດຊາດຈີນຕື່ນຕົວ.",
      "th": "นักปฏิรูปและนักปรัชญาผู้กล้าหาญผู้เต็มใจสละชีวิตระหว่างการปฏิรูปร้อยวันเพื่อสร้างแรงบันดาลใจให้ประชาชาติจีนตื่นตัว",
      "ms": "Pembaharu dan ahli falsafah yang berani mengorbankan nyawanya semasa Reformasi Seratus Hari untuk memberi inspirasi kepada kebangkitan negara China."
    },
    "achievements": {
      "es": "Autor de 'Ren Xue' (Estudio de Benevolencia) que aboga por la libertad y la ciencia; se convirtió en uno de los 'Seis Caballeros de Wuxu' (戊戌六君子).",
      "pt-BR": "Autor de 'Ren Xue' (Estudo da Benevolência) que defende a liberdade e a ciência; tornou-se um dos 'Seis Cavalheiros de Wuxu' (戊戌六君子).",
      "de": "Autor von „Ren Xue“ (Studie der Wohltätigkeit), der sich für Freiheit und Wissenschaft einsetzt; wurde einer der „Sechs Herren von Wuxu“ (戊戌六君子).",
      "fr": "Auteur de « Ren Xue » (Étude de la bienveillance) qui prône la liberté et la science ; est devenu l'un des « Six Messieurs de Wuxu » (戊戌六君子).",
      "ru": "Автор книги «Жэнь Сюэ» («Исследование благотворительности»), выступающей за свободу и науку; стал одним из «Шести джентльменов Усюй» (戊戌六君子).",
      "ko": "자유와 과학을 옹호하는 'Ren Xue'(인의 연구) 저술; 오서육군자(戊戌六君子)의 한 사람이 되었다.",
      "ja": "自由と科学を主張する「仁学」（仁学）を著す。 「戊戌六君子」の一人となった。",
      "lo": "ຜູ້ຂຽນ 'Ren Xue' (ການສຶກສາຂອງ Benevolence) ສະຫນັບສະຫນູນເສລີພາບແລະວິທະຍາສາດ; ກາຍເປັນໜຶ່ງໃນ 'ຫົກສຸພາບບຸລຸດຂອງວູຊູ' (戊戌六君子).",
      "th": "ผู้เขียน 'Ren Xue' (การศึกษาความเมตตากรุณา) เพื่อสนับสนุนเสรีภาพและวิทยาศาสตร์ กลายเป็นหนึ่งใน 'สุภาพบุรุษทั้งหกแห่งอู๋ซู' (戊戌六君子)",
      "ms": "Mengarang 'Ren Xue' (Kajian Kebajikan) yang menyokong kebebasan dan sains; menjadi salah seorang daripada 'Enam Lelaki Wuxu' (戊戌六君子)."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "廖化",
    "pinyin": "Liào Huà",
    "dynasty": "Three Kingdoms",
    "era": "185–264 AD",
    "description": "A general of the State of Shu Han, famous for his longevity and serving from the Yellow Turban Rebellion until the fall of Shu Han with constant loyalty.",
    "achievement": "Served as a general under Guan Yu and Zhuge Liang, becoming a symbol of reliability and experience in battle.",
    "relatedChars": [
      "忠",
      "勇",
      "长",
      "毅",
      "坚"
    ],
    "descriptions": {
      "es": "Un general del Estado de Shu Han, famoso por su longevidad y que sirvió desde la Rebelión del Turbante Amarillo hasta la caída de Shu Han con constante lealtad.",
      "pt-BR": "General do Estado de Shu Han, famoso por sua longevidade e servindo desde a Rebelião do Turbante Amarelo até a queda de Shu Han com lealdade constante.",
      "de": "Ein General des Staates Shu Han, berühmt für seine Langlebigkeit und seinen Dienst von der Gelben Turban-Rebellion bis zum Fall von Shu Han mit beständiger Loyalität.",
      "fr": "Un général de l'État de Shu Han, célèbre pour sa longévité et servant de la rébellion des Turbans jaunes jusqu'à la chute de Shu Han avec une loyauté constante.",
      "ru": "Генерал штата Шу Хань, известный своим долголетием и служивший с момента восстания желтых повязок до падения Шу Ханя с постоянной преданностью.",
      "ko": "장수로 유명한 촉한국의 장군으로, 황건의 난부터 촉한이 멸망할 때까지 변함없는 충성심으로 복무했다.",
      "ja": "蜀漢の将軍で、黄巾の乱から蜀漢の滅亡まで変わらぬ忠誠を尽くして長寿を全うしたことで有名。",
      "lo": "ນາຍ​ພົນ​ຂອງ​ລັດ Shu Han, ມີ​ຊື່​ສຽງ​ໃນ​ການ​ມີ​ຊີວິດ​ຍືນ​ຍາວ​ຂອງ​ຕົນ ​ແລະ ​ໄດ້​ຮັບ​ໃຊ້​ຈາກ​ການ​ກະບົດ​ຂອງ​ຊາວ Shu Han ​ໄປ​ຈົນ​ເຖິງ​ການ​ຕົກ​ຂອງ​ເມືອງ Shu Han ດ້ວຍ​ຄວາມ​ສັດຊື່​ຕໍ່​ເນື່ອງ.",
      "th": "นายพลแห่งรัฐ Shu Han มีชื่อเสียงในด้านอายุยืนยาวและรับใช้ตั้งแต่กบฏโพกผ้าเหลืองจนกระทั่งการล่มสลายของ Shu Han ด้วยความภักดีอย่างต่อเนื่อง",
      "ms": "Seorang jeneral Negeri Shu Han, terkenal dengan umur panjangnya dan berkhidmat dari Pemberontakan Turban Kuning sehingga kejatuhan Shu Han dengan kesetiaan yang berterusan."
    },
    "achievements": {
      "es": "Sirvió como general bajo Guan Yu y Zhuge Liang, convirtiéndose en un símbolo de confiabilidad y experiencia en la batalla.",
      "pt-BR": "Serviu como general sob o comando de Guan Yu e Zhuge Liang, tornando-se um símbolo de confiabilidade e experiência em batalha.",
      "de": "Diente als General unter Guan Yu und Zhuge Liang und wurde zum Symbol für Zuverlässigkeit und Erfahrung im Kampf.",
      "fr": "A servi comme général sous Guan Yu et Zhuge Liang, devenant un symbole de fiabilité et d'expérience au combat.",
      "ru": "Служил генералом при Гуань Юе и Чжугэ Ляне, став символом надежности и опыта в бою.",
      "ko": "관우와 제갈량 휘하의 장군으로 복무하여 전투에서 신뢰와 경험의 상징이 되었습니다.",
      "ja": "関羽や諸葛亮のもとで将軍として活躍し、戦いにおける信頼と経験の象徴となった。",
      "lo": "ເປັນນາຍພົນພາຍໃຕ້ການ Guan Yu ແລະ Zhuge Liang, ກາຍເປັນສັນຍາລັກຂອງຄວາມຫນ້າເຊື່ອຖືແລະປະສົບການໃນການສູ້ຮົບ.",
      "th": "ทำหน้าที่เป็นนายพลภายใต้กวนอูและจูกัดเหลียง กลายเป็นสัญลักษณ์ของความน่าเชื่อถือและประสบการณ์ในการรบ",
      "ms": "Berkhidmat sebagai jeneral di bawah Guan Yu dan Zhuge Liang, menjadi simbol kebolehpercayaan dan pengalaman dalam pertempuran."
    },
    "dynasties": {
      "es": "Tres Reinos",
      "pt-BR": "Três Reinos",
      "de": "Drei Königreiche",
      "fr": "Trois Royaumes",
      "ru": "Троецарствие",
      "ko": "삼국지",
      "ja": "三国志",
      "lo": "ສາມອານາຈັກ",
      "th": "สามก๊ก",
      "ms": "Tiga Kerajaan"
    }
  },
  {
    "name": "石涛",
    "pinyin": "Shí Tāo",
    "dynasty": "Qing Dynasty",
    "era": "1642–1707 AD",
    "description": "A legendary Buddhist monk painter and art theorist, who rejected copying classical masters and advocated for a free, individualistic brushstroke ('single ink stroke').",
    "achievement": "Created landscape paintings of supreme originality and wrote 'Dialogues on Painting,' defining modern ink art aesthetics.",
    "relatedChars": [
      "画",
      "艺",
      "逸",
      "奇",
      "创"
    ],
    "descriptions": {
      "es": "Un legendario monje budista, pintor y teórico del arte, que rechazó copiar a los maestros clásicos y abogó por una pincelada libre e individualista ('una sola pincelada').",
      "pt-BR": "Um lendário pintor monge budista e teórico da arte, que rejeitou a cópia dos mestres clássicos e defendeu uma pincelada livre e individualista ('pincelada única').",
      "de": "Ein legendärer buddhistischer Mönchsmaler und Kunsttheoretiker, der das Kopieren klassischer Meister ablehnte und sich für einen freien, individualistischen Pinselstrich („einzelner Tuschestrich“) einsetzte.",
      "fr": "Moine peintre et théoricien de l'art légendaire qui rejetait la copie des maîtres classiques et prônait un coup de pinceau libre et individualiste (« un seul coup d'encre »).",
      "ru": "Легендарный буддийский монах-художник и теоретик искусства, который отвергал копирование классических мастеров и выступал за свободный, индивидуалистический мазок («одиночный мазок чернил»).",
      "ko": "고전 대가의 모방을 거부하고 자유롭고 개성 있는 붓터치('일묵')를 옹호한 전설적인 불교 승려 화가이자 미술 이론가.",
      "ja": "伝説的な僧侶画家であり芸術理論家であり、古典の巨匠の模倣を拒否し、自由で個人主義的な筆運び（「一筆書き」）を提唱しました。",
      "lo": "ຊ່າງແຕ້ມຮູບພຣະສົງ ແລະນັກທິດສະດີສິລະປະທີ່ມີຊື່ສຽງຂອງພຸດທະສາສະນິກະຊົນ, ຜູ້ທີ່ປະຕິເສດການຄັດລອກຕົ້ນສະບັບແບບເກົ່າແກ່ ແລະສົ່ງເສີມການແປງແບບເປັນແບບສ່ວນຕົວໂດຍບໍ່ເສຍຄ່າ ('ການຊັກຫມຶກດຽວ').",
      "th": "พระภิกษุจิตรกรและนักทฤษฎีศิลปะในตำนาน ผู้ปฏิเสธการลอกเลียนแบบปรมาจารย์คลาสสิก และสนับสนุนให้ใช้พู่กันแบบอิสระและมีเอกลักษณ์เฉพาะตัว (\"เส้นหมึกเดียว\")",
      "ms": "Seorang pelukis sami Buddha yang lagenda dan ahli teori seni, yang menolak penyalinan sarjana klasik dan menganjurkan sapuan berus individualistik percuma ('sapuan dakwat tunggal')."
    },
    "achievements": {
      "es": "Creó pinturas de paisajes de suprema originalidad y escribió 'Diálogos sobre la pintura', definiendo la estética moderna del arte con tinta.",
      "pt-BR": "Criou pinturas de paisagens de suprema originalidade e escreveu 'Diálogos sobre Pintura', definindo a estética moderna da arte em tinta.",
      "de": "Er schuf Landschaftsgemälde von höchster Originalität und schrieb „Dialoge über die Malerei“, die die Ästhetik der modernen Tuschekunst definierten.",
      "fr": "Il a créé des peintures de paysages d'une originalité suprême et a écrit « Dialogues sur la peinture », définissant l'esthétique moderne de l'art de l'encre.",
      "ru": "Создавал пейзажи высочайшей оригинальности и написал «Диалоги о живописи», определяющие эстетику современного искусства тушью.",
      "ko": "최고의 독창성을 지닌 풍경화를 창작하고 현대 수묵화 미학을 정의하는 '회화에 대한 대화'를 집필했습니다.",
      "ja": "最高のオリジナリティを持った風景画を制作し、現代の水墨画の美学を定義する『絵画に関する対話』を執筆。",
      "lo": "ໄດ້ສ້າງຮູບແຕ້ມພູມສັນຖານຂອງຕົ້ນສະບັບສູງສຸດແລະຂຽນ 'Dialogues on Painting,' ກໍານົດຄວາມງາມຂອງສິນລະປະຫມຶກທີ່ທັນສະໄຫມ.",
      "th": "สร้างภาพวาดทิวทัศน์ที่มีความคิดริเริ่มสูงสุดและเขียน 'Dialogues on Painting' ซึ่งกำหนดสุนทรียศาสตร์ของศิลปะหมึกสมัยใหม่",
      "ms": "Mencipta lukisan landskap dengan keaslian tertinggi dan menulis 'Dialogues on Painting,' yang mentakrifkan estetika seni dakwat moden."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "金圣叹",
    "pinyin": "Jīn Shèng Tàn",
    "dynasty": "Ming/Qing Dynasty",
    "era": "1608–1661 AD",
    "description": "A brilliant literary critic and writer who elevated vernacular novels (like Water Margin and West Chamber) to the same high status as classical poetry.",
    "achievement": "Edited and critiqued the 'Six Genius Books,' establishing systematic literary criticism for novels and dramas in China.",
    "relatedChars": [
      "才",
      "智",
      "评",
      "文",
      "艺"
    ],
    "descriptions": {
      "es": "Un brillante crítico literario y escritor que elevó las novelas vernáculas (como Water Margin y West Chamber) al mismo estatus que la poesía clásica.",
      "pt-BR": "Um brilhante crítico literário e escritor que elevou os romances vernáculos (como Water Margin e West Chamber) ao mesmo status elevado da poesia clássica.",
      "de": "Ein brillanter Literaturkritiker und Autor, der einheimische Romane (wie Water Margin und West Chamber) auf den gleichen hohen Stellenwert wie klassische Poesie erhob.",
      "fr": "Un brillant critique littéraire et écrivain qui a élevé les romans vernaculaires (comme Water Margin et West Chamber) au même statut élevé que la poésie classique.",
      "ru": "Блестящий литературный критик и писатель, поднявший народные романы (такие как «Водный берег» и «Западная палата») на тот же высокий статус, что и классическая поэзия.",
      "ko": "워터 마진(Water Margin)이나 웨스트 챔버(West Chamber)와 같은 토속 소설을 고전 시와 같은 높은 지위로 끌어올린 뛰어난 문학 평론가이자 작가입니다.",
      "ja": "優れた文芸批評家であり作家であり、現地の小説 (水滸伝や西の部屋など) を古典詩と同じくらい高い地位に押し上げました。",
      "lo": "ນັກວິຈານວັນນະຄະດີ ແລະນັກຂຽນທີ່ເກັ່ງກ້າທີ່ຍົກລະດັບນະວະນິຍາຍພື້ນເມືອງ (ເຊັ່ນ: Water Margin ແລະ West Chamber) ໃຫ້ມີຖານະສູງເທົ່າກັບບົດກະວີຄລາສສິກ.",
      "th": "นักวิจารณ์วรรณกรรมและนักเขียนที่เก่งกาจซึ่งยกระดับนวนิยายพื้นถิ่น (เช่น Water Margin และ West Chamber) ให้อยู่ในสถานะที่สูงพอ ๆ กับบทกวีคลาสสิก",
      "ms": "Seorang pengkritik dan penulis sastera yang cemerlang yang mengangkat novel vernakular (seperti Water Margin dan West Chamber) ke status tinggi yang sama seperti puisi klasik."
    },
    "achievements": {
      "es": "Editó y criticó los 'Six Genius Books', estableciendo una crítica literaria sistemática para novelas y dramas en China.",
      "pt-BR": "Editou e criticou os 'Seis Livros Geniais', estabelecendo crítica literária sistemática para romances e dramas na China.",
      "de": "Herausgeber und Kritiker der „Six Genius Books“ und Etablierung einer systematischen Literaturkritik für Romane und Dramen in China.",
      "fr": "A édité et critiqué les « Six Genius Books », établissant une critique littéraire systématique des romans et des pièces de théâtre en Chine.",
      "ru": "Редактировал и критиковал «Шесть гениальных книг», создав систематическую литературную критику романов и драм в Китае.",
      "ko": "중국 소설과 드라마에 대한 체계적인 문학 비평을 확립하기 위해 '육천재서'의 편집 및 비평을 맡았습니다.",
      "ja": "「六天才書」を編集・批評し、中国における小説やドラマの体系的な文学批評を確立した。",
      "lo": "ດັດ​ແກ້​ແລະ​ວິ​ຈານ 'ຫົກ Genius Books​'​, ການ​ສ້າງ​ການ​ວິ​ຈານ​ວັນ​ນະ​ຄະ​ດີ​ລະ​ບົບ​ສໍາ​ລັບ​ນະ​ວະ​ນິ​ຍາຍ​ແລະ​ການ​ລະ​ຄອນ​ໃນ​ປະ​ເທດ​ຈີນ​.",
      "th": "เรียบเรียงและวิจารณ์ 'Six Genius Books' ซึ่งสร้างการวิจารณ์วรรณกรรมอย่างเป็นระบบสำหรับนวนิยายและละครในประเทศจีน",
      "ms": "Menyunting dan mengkritik 'Enam Buku Genius,' mewujudkan kritikan sastera yang sistematik untuk novel dan drama di China."
    },
    "dynasties": {
      "es": "Dinastía Ming/Qing",
      "pt-BR": "Dinastia Ming/Qing",
      "de": "Ming/Qing-Dynastie",
      "fr": "Dynastie Ming/Qing",
      "ru": "Династия Мин/Цин",
      "ko": "명/청 왕조",
      "ja": "明・清時代",
      "lo": "ລາຊະວົງ Ming/Qing",
      "th": "ราชวงศ์หมิง/ชิง",
      "ms": "Dinasti Ming/Qing"
    }
  },
  {
    "name": "韦应物",
    "pinyin": "Wéi Yìng Wù",
    "dynasty": "Tang Dynasty",
    "era": "737–791 AD",
    "description": "A celebrated Tang Dynasty poet, known for his quiet, pastoral poetry capturing rivers, rainfall, and mountains with deep Daoist tranquility.",
    "achievement": "Wrote the famous poem 'Chuzhou West Gate' (滁州西涧), capturing quiet, natural landscapes with delicate poetic sentiment.",
    "relatedChars": [
      "诗",
      "静",
      "闲",
      "清",
      "和"
    ],
    "descriptions": {
      "es": "Un célebre poeta de la dinastía Tang, conocido por su poesía tranquila y pastoral que captura ríos, lluvias y montañas con una profunda tranquilidad taoísta.",
      "pt-BR": "Um célebre poeta da Dinastia Tang, conhecido por sua poesia pastoral tranquila que captura rios, chuvas e montanhas com profunda tranquilidade taoísta.",
      "de": "Ein gefeierter Dichter der Tang-Dynastie, bekannt für seine ruhige, pastorale Poesie, die Flüsse, Regenfälle und Berge mit tiefer daoistischer Ruhe einfängt.",
      "fr": "Célèbre poète de la dynastie Tang, connu pour sa poésie calme et pastorale capturant les rivières, les précipitations et les montagnes avec une profonde tranquillité taoïste.",
      "ru": "Знаменитый поэт династии Тан, известный своей тихой пасторальной поэзией, в которой реки, осадки и горы изображены с глубоким даосским спокойствием.",
      "ko": "당나라의 유명한 시인으로, 깊은 도교적 평온함으로 강, 비, 산을 포착한 조용하고 목가적인 시로 유명합니다.",
      "ja": "唐代の著名な詩人。川、雨、山々を深い道教の静けさとともに捉えた、静かで田園的な詩で知られています。",
      "lo": "ນັກ​ກະວີ​ທີ່​ມີ​ຊື່​ສຽງ​ໃນ​ລາຊະວົງ​ຖາງ, ​ເປັນ​ທີ່​ຮູ້​ຈັກ​ດ້ວຍ​ບົດ​ກະວີ​ທີ່​ງຽບ​ສະ​ຫງົບ​ຂອງ​ລາວ​ທີ່​ຖ່າຍ​ທອດ​ແມ່​ນ້ຳ, ນ້ຳ​ຝົນ, ພູ​ເຂົາ​ດ້ວຍ​ຄວາມ​ສະຫງົບ​ຂອງ​ຊາວ​ເຜົ່າ​ໄຕ.",
      "th": "กวีชื่อดังแห่งราชวงศ์ถัง มีชื่อเสียงจากบทกวีอภิบาลอันเงียบสงบที่ถ่ายทอดแม่น้ำ สายฝน และภูเขาด้วยความสงบอันลึกซึ้งของลัทธิเต๋า",
      "ms": "Seorang penyair Dinasti Tang yang terkenal, terkenal dengan puisi pastoral yang tenang menangkap sungai, hujan dan gunung dengan ketenangan Taois yang mendalam."
    },
    "achievements": {
      "es": "Escribió el famoso poema 'Chuzhou West Gate' (滁州西涧), que captura paisajes tranquilos y naturales con un delicado sentimiento poético.",
      "pt-BR": "Escreveu o famoso poema 'Chuzhou West Gate' (滁州西涧), capturando paisagens naturais e tranquilas com delicado sentimento poético.",
      "de": "Schrieb das berühmte Gedicht „Chuzhou West Gate“ (滁州西涧), in dem er ruhige, natürliche Landschaften mit zarter poetischer Stimmung einfängt.",
      "fr": "A écrit le célèbre poème « Chuzhou West Gate » (滁州西涧), capturant des paysages calmes et naturels avec un sentiment poétique délicat.",
      "ru": "Написал знаменитое стихотворение «Западные ворота Чучжоу» (滁州西涧), в котором запечатлел тихие, природные пейзажи с тонким поэтическим чувством.",
      "ko": "고요한 자연의 풍경을 섬세한 시적 정서로 담아낸 유명한 시 '추저우서문(滁州西涧)'을 지었다.",
      "ja": "静かな自然の風景を繊細な詩情で捉えた有名な詩「滁州西門」を書きました。",
      "lo": "ໄດ້ຂຽນບົດກະວີທີ່ມີຊື່ສຽງ 'Chuzhou West Gate' (滁州西涧), ບັນທຶກທິວທັດທຳມະຊາດທີ່ງຽບສະຫງົບ ດ້ວຍອາລົມກະວີອັນລະອຽດອ່ອນ.",
      "th": "เขียนบทกวีอันโด่งดัง 'Chuzhou West Gate' (滁州西涧) ซึ่งรวบรวมทิวทัศน์ธรรมชาติอันเงียบสงบพร้อมความรู้สึกเชิงกวีที่ละเอียดอ่อน",
      "ms": "Menulis puisi terkenal 'Chuzhou West Gate' (滁州西涧), merakam landskap semula jadi yang tenang dengan sentimen puitis yang halus."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "侯方域",
    "pinyin": "Hóu Fāng Yù",
    "dynasty": "Qing Dynasty",
    "era": "1618–1655 AD",
    "description": "A prominent writer and scholar during the Ming-Qing transition, known as one of the 'Four Young Masters of the Jinling School,' whose romance inspired famous dramas.",
    "achievement": "Wrote brilliant classical essays; his romance with Li Xiangjun was dramatized in the classic play 'The Peach Blossom Fan' (桃花扇).",
    "relatedChars": [
      "文",
      "才",
      "雅",
      "韶",
      "情"
    ],
    "descriptions": {
      "es": "Destacado escritor y académico durante la transición Ming-Qing, conocido como uno de los \"Cuatro Jóvenes Maestros de la Escuela Jinling\", cuyo romance inspiró dramas famosos.",
      "pt-BR": "Um proeminente escritor e estudioso durante a transição Ming-Qing, conhecido como um dos 'Quatro Jovens Mestres da Escola Jinling', cujo romance inspirou dramas famosos.",
      "de": "Ein prominenter Schriftsteller und Gelehrter während des Ming-Qing-Übergangs, bekannt als einer der „Vier jungen Meister der Jinling-Schule“, dessen Romanze berühmte Dramen inspirierte.",
      "fr": "Écrivain et érudit éminent de la transition Ming-Qing, connu comme l'un des « quatre jeunes maîtres de l'école Jinling », dont la romance a inspiré des drames célèbres.",
      "ru": "Выдающийся писатель и ученый периода перехода Мин-Цин, известный как один из «Четырех молодых мастеров школы Цзиньлин», чей роман вдохновил на создание знаменитых драм.",
      "ko": "명청 전환기의 저명한 작가이자 학자로, 유명한 드라마에 영감을 준 로맨스를 가진 '금릉 사청' 중 한 명으로 알려져 있습니다.",
      "ja": "明清移行期の著名な作家および学者であり、「金陵派四賢人」の一人として知られ、そのロマンスが有名なドラマに影響を与えた。",
      "lo": "ນັກຂຽນ ແລະນັກສືກສາທີ່ໂດດເດັ່ນໃນໄລຍະການຫັນປ່ຽນ ໝິງ-ຊິງ, ເປັນທີ່ຮູ້ຈັກກັນໃນນາມໜຶ່ງໃນ 'ອາຈານໜຸ່ມສີ່ຄົນຂອງໂຮງຮຽນ ຈິນລິງ', ເຊິ່ງຄວາມໂລແມນຕິກໄດ້ສ້າງແຮງບັນດານໃຈໃຫ້ກັບລະຄອນທີ່ມີຊື່ສຽງ.",
      "th": "นักเขียนและนักวิชาการที่มีชื่อเสียงในช่วงเปลี่ยนผ่านของหมิง-ชิง ซึ่งเป็นที่รู้จักในฐานะหนึ่งใน 'สี่ปรมาจารย์รุ่นเยาว์ของโรงเรียนจินหลิง' ซึ่งความโรแมนติกเป็นแรงบันดาลใจให้กับละครชื่อดัง",
      "ms": "Seorang penulis dan cendekiawan terkemuka semasa peralihan Ming-Qing, dikenali sebagai salah seorang daripada 'Empat Sarjana Muda Sekolah Jinling,' yang percintaannya mengilhamkan drama terkenal."
    },
    "achievements": {
      "es": "Escribió brillantes ensayos clásicos; su romance con Li Xiangjun fue dramatizado en la obra clásica 'The Peach Blossom Fan' (桃花扇).",
      "pt-BR": "Escreveu ensaios clássicos brilhantes; seu romance com Li Xiangjun foi dramatizado na peça clássica 'The Peach Blossom Fan' (桃花扇).",
      "de": "Schrieb brillante klassische Essays; seine Romanze mit Li Xiangjun wurde in dem klassischen Stück „The Peach Blossom Fan“ (桃花扇) dramatisiert.",
      "fr": "A écrit de brillants essais classiques ; sa romance avec Li Xiangjun a été dramatisée dans la pièce classique « L'éventail des fleurs de pêcher » (桃花扇).",
      "ru": "Писал блестящие классические эссе; его роман с Ли Сянцзюнем был драматизирован в классической пьесе «Веер цветения персика» (桃花扇).",
      "ko": "훌륭한 고전 에세이를 썼습니다. Li Xiangjun과의 로맨스는 고전 연극 '도화선'(桃꽃扇)으로 각색되었습니다.",
      "ja": "素晴らしい古典的なエッセイを書きました。李香君とのロマンスは古典劇「桃花扇」でドラマ化されました。",
      "lo": "ຂຽນ essay ຄລາສສິກ brilliant; ຄວາມໂລແມນຕິກຂອງລາວກັບ Li Xiangjun ໄດ້ສະແດງລະຄອນໃນລະຄອນຄລາສສິກ 'The Peach Blossom Fan' (桃花扇).",
      "th": "เขียนเรียงความคลาสสิกที่ยอดเยี่ยม ความรักของเขากับหลี่เซียงจุนได้รับการแสดงเป็นละครในละครคลาสสิกเรื่อง 'The Peach Blossom Fan' (桃花扇)",
      "ms": "Menulis esei klasik yang cemerlang; percintaannya dengan Li Xiangjun telah didramatkan dalam drama klasik 'The Peach Blossom Fan' (桃花扇)."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "白居易",
    "pinyin": "Bái Jū Yì",
    "dynasty": "Tang Dynasty",
    "era": "772–846 AD",
    "description": "A celebrated Tang Dynasty poet whose simple, direct, and socially critical poems were understood by children and elderly alike.",
    "achievement": "Authored the legendary narrative poems 'Song of Everlasting Regret' (长恨歌) and 'Song of the Pipa' (琵琶行), celebrating music and love.",
    "relatedChars": [
      "诗",
      "白",
      "易",
      "通",
      "韵"
    ],
    "descriptions": {
      "es": "Un célebre poeta de la dinastía Tang cuyos poemas sencillos, directos y socialmente críticos fueron entendidos tanto por niños como por ancianos.",
      "pt-BR": "Um célebre poeta da Dinastia Tang cujos poemas simples, diretos e socialmente críticos foram compreendidos tanto por crianças como por idosos.",
      "de": "Ein gefeierter Dichter der Tang-Dynastie, dessen einfache, direkte und sozialkritische Gedichte von Kindern und älteren Menschen gleichermaßen verstanden wurden.",
      "fr": "Célèbre poète de la dynastie Tang dont les poèmes simples, directs et socialement critiques étaient compris aussi bien par les enfants que par les personnes âgées.",
      "ru": "Знаменитый поэт династии Тан, чьи простые, прямые и социально критические стихи были понятны как детям, так и пожилым людям.",
      "ko": "단순하고 직접적이며 사회적으로 비판적인 시를 쓴 당나라의 유명한 시인으로 어린이와 노인 모두가 이해했습니다.",
      "ja": "唐代の有名な詩人で、そのシンプルで直接的かつ社会批判的な詩は、子供からお年寄りまで同様に理解されました。",
      "lo": "ນັກ​ກະວີ​ສະ​ເຫຼີມ​ສະ​ຫຼອງ​ລາ​ຊະ​ວົງ​ຖາງ​ທີ່​ມີ​ບົດ​ກະ​ວີ​ງ່າຍ​ດາຍ, ກົງ​ໄປ​ກົງ​ມາ, ແລະ​ວິ​ຈານ​ສັງ​ຄົມ​ໄດ້​ຮັບ​ຄວາມ​ເຂົ້າ​ໃຈ​ຂອງ​ເດັກ​ນ້ອຍ​ແລະ​ຜູ້​ສູງ​ອາ​ຍຸ​ເຊັ່ນ​ດຽວ​ກັນ.",
      "th": "กวีผู้โด่งดังแห่งราชวงศ์ถังซึ่งมีบทกวีที่เรียบง่าย ตรงไปตรงมา และวิจารณ์สังคม เป็นที่เข้าใจทั้งเด็กและผู้สูงอายุ",
      "ms": "Seorang penyair terkenal Dinasti Tang yang puisinya yang ringkas, langsung dan kritis dari segi sosial difahami oleh kanak-kanak dan orang tua."
    },
    "achievements": {
      "es": "Fue autor de los legendarios poemas narrativos 'Song of Everlasting Regret' (长恨歌) y 'Song of the Pipa' (琵琶行), que celebran la música y el amor.",
      "pt-BR": "É autor dos lendários poemas narrativos 'Canção do Arrependimento Eterno' (长恨歌) e 'Canção da Pipa' (琵琶行), celebrando a música e o amor.",
      "de": "Verfasser der legendären Erzählgedichte „Lied des ewigen Bedauerns“ (长恨歌) und „Lied der Pipa“ (琵琶行), in denen er Musik und Liebe feiert.",
      "fr": "Il est l'auteur des poèmes narratifs légendaires « Chanson du regret éternel » (长恨歌) et « Chanson du Pipa » (琵琶行), célébrant la musique et l'amour.",
      "ru": "Автор легендарных поэм «Песнь вечного сожаления» (长恨歌) и «Песня пипа» (琵琶行), воспевающих музыку и любовь.",
      "ko": "음악과 사랑을 기리는 전설적인 설화시 '영원가(长恨歌)'와 '비파의 노래(琵琶行)'를 지었습니다.",
      "ja": "音楽と愛を讃えた伝説的な物語詩「长恨歌」と「琵琶行」を執筆。",
      "lo": "ແຕ່ງບົດກະວີເລົ່ານິທານທີ່ເປັນນິທານເລື່ອງ 'ເພງແຫ່ງຄວາມເສຍໃຈຕະຫຼອດໄປ' (长恨歌) ແລະ 'ເພງພິລາ' (琵琶行), ສະເຫຼີມສະຫຼອງດົນຕີ ແລະຄວາມຮັກ.",
      "th": "ประพันธ์บทกวีบรรยายในตำนาน 'บทเพลงแห่งความเสียใจชั่วนิรันดร์' (长恨歌) และ 'เพลงแห่งปิปา' (琵琶行) เพื่อเฉลิมฉลองดนตรีและความรัก",
      "ms": "Mengarang puisi naratif legenda 'Song of Everlasting Regret' (长恨歌) dan 'Song of the Pipa' (琵琶行), meraikan muzik dan cinta."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "崔颢",
    "pinyin": "Cuī Hào",
    "dynasty": "Tang Dynasty",
    "era": "704–754 AD",
    "description": "A Tang Dynasty poet whose masterpiece describing the Yellow Crane Tower was praised by Li Bai as so perfect that no further poetry could match it.",
    "achievement": "Wrote 'Yellow Crane Tower' (黄鹤楼), considered by many classical critics as the greatest seven-character regulated poem in Chinese history.",
    "relatedChars": [
      "诗",
      "逸",
      "雅",
      "景",
      "浩"
    ],
    "descriptions": {
      "es": "Un poeta de la dinastía Tang cuya obra maestra que describe la Torre de la Grulla Amarilla fue elogiada por Li Bai como tan perfecta que ninguna otra poesía podría igualarla.",
      "pt-BR": "Um poeta da Dinastia Tang cuja obra-prima que descreve a Torre da Garça Amarela foi elogiada por Li Bai como tão perfeita que nenhuma outra poesia poderia igualá-la.",
      "de": "Ein Dichter aus der Tang-Dynastie, dessen Meisterwerk, das den Gelben Kranichturm beschreibt, von Li Bai als so perfekt gelobt wurde, dass keine weitere Poesie damit mithalten könne.",
      "fr": "Un poète de la dynastie Tang dont le chef-d'œuvre décrivant la Tour de la Grue Jaune a été salué par Li Bai comme étant si parfait qu'aucune autre poésie ne pouvait l'égaler.",
      "ru": "Поэт династии Тан, чей шедевр, описывающий Башню желтого журавля, был оценен Ли Бай как настолько совершенный, что никакая поэзия не могла с ним сравниться.",
      "ko": "황학루를 묘사한 걸작을 쓴 당나라 시인 이백은 그 어떤 시도 따라올 수 없을 만큼 완벽하다고 칭찬했습니다.",
      "ja": "唐代の詩人で、黄鶴楼を描いた傑作は、これに匹敵する詩はないほど完璧だと李白に賞賛された。",
      "lo": "ນັກ​ກະວີ​ລາຊະວົງ​ຖາງ​ທີ່​ມີ​ບົດ​ຂຽນ​ທີ່​ອະ​ທິ​ບາຍ​ຫໍ​ກະ​ລັງ​ສີ​ເຫຼືອງ​ໄດ້​ຮັບ​ການ​ຍ້ອງ​ຍໍ​ຈາກ​ທ່ານ Li Bai ວ່າ​ດີ​ເລີດ​ຈົນ​ບໍ່​ມີ​ບົດ​ກະວີ​ໃດ​ຈະ​ສົມ​ກັບ​ມັນ.",
      "th": "กวีสมัยราชวงศ์ถังซึ่งมีผลงานชิ้นเอกที่บรรยายเกี่ยวกับหอคอยกระเรียนเหลืองได้รับการยกย่องจากหลี่ไป๋ว่าสมบูรณ์แบบมากจนไม่มีบทกวีใดจะเทียบได้อีกต่อไป",
      "ms": "Seorang penyair Dinasti Tang yang karya agungnya menggambarkan Menara Kren Kuning dipuji oleh Li Bai sebagai begitu sempurna sehingga tiada puisi lagi yang dapat menandinginya."
    },
    "achievements": {
      "es": "Escribió 'Torre de la Grulla Amarilla' (黄鹤楼), considerado por muchos críticos clásicos como el mayor poema regulado de siete caracteres de la historia de China.",
      "pt-BR": "Escreveu 'Yellow Crane Tower' (黄鹤楼), considerado por muitos críticos clássicos como o maior poema regulamentado de sete caracteres da história chinesa.",
      "de": "Schrieb den „Yellow Crane Tower“ (黄鹤楼), der von vielen klassischen Kritikern als das größte siebenstellige Gedicht in der chinesischen Geschichte angesehen wird.",
      "fr": "A écrit « La Tour de la Grue Jaune » (黄鹤楼), considéré par de nombreux critiques classiques comme le plus grand poème réglementé à sept caractères de l'histoire chinoise.",
      "ru": "Написал «Башню желтого журавля» (黄鹤楼), которую многие классические критики считают величайшим стихотворением из семи символов в истории Китая.",
      "ko": "많은 고전 비평가들에 의해 중국 역사상 가장 위대한 7자 규정 시로 평가되는 '황학루(黄鹤楼)'를 썼습니다.",
      "ja": "多くの古典評論家から中国史上最大の七文字規制詩とみなされている「黄鶴楼」を執筆。",
      "lo": "ຂຽນ 'Yellow Crane Tower' (黄鹤楼), ພິ​ຈາ​ລະ​ນາ​ໂດຍ​ນັກ​ວິ​ຈານ​ຄລາ​ສ​ສິກ​ຈໍາ​ນວນ​ຫຼາຍ​ເປັນ​ບົດ​ກະ​ວີ​ທີ່​ມີ​ລະ​ບຽບ​ການ​ທີ່​ຍິ່ງ​ໃຫຍ່​ທີ່​ສຸດ 7 ຕົວ​ອັກ​ສອນ​ໃນ​ປະ​ຫວັດ​ສາດ​ຈີນ​.",
      "th": "เขียน 'Yellow Crane Tower' (黄鹤楼) ซึ่งนักวิจารณ์คลาสสิกหลายคนมองว่าเป็นบทกวีควบคุมเจ็ดตัวอักษรที่ยิ่งใหญ่ที่สุดในประวัติศาสตร์จีน",
      "ms": "Menulis 'Menara Kren Kuning' (黄鹤楼), dianggap oleh ramai pengkritik klasik sebagai puisi terhebat tujuh aksara terkawal dalam sejarah China."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "康有为",
    "pinyin": "Kāng Yǒu Wéi",
    "dynasty": "Qing Dynasty",
    "era": "1858–1927 AD",
    "description": "A key philosopher, calligrapher, and political reformer who led the Hundred Days' Reform to modernize China's political and educational systems.",
    "achievement": "Led the Wuxu Reform, drafted constitutional reform proposals, and authored 'The Book of Great Harmony' (大同书) presenting a utopian global vision.",
    "relatedChars": [
      "学",
      "博",
      "同",
      "创",
      "志"
    ],
    "descriptions": {
      "es": "Un filósofo, calígrafo y reformador político clave que dirigió la Reforma de los Cien Días para modernizar los sistemas políticos y educativos de China.",
      "pt-BR": "Um importante filósofo, calígrafo e reformador político que liderou a Reforma dos Cem Dias para modernizar os sistemas políticos e educacionais da China.",
      "de": "Ein bedeutender Philosoph, Kalligraph und politischer Reformer, der die Hundert-Tage-Reform anführte, um Chinas politisches und Bildungssystem zu modernisieren.",
      "fr": "Philosophe, calligraphe et réformateur politique clé qui a dirigé la réforme des Cent Jours pour moderniser les systèmes politique et éducatif de la Chine.",
      "ru": "Ключевой философ, каллиграф и политический реформатор, возглавивший «Реформу ста дней», направленную на модернизацию политической и образовательной систем Китая.",
      "ko": "백일개혁을 주도하여 중국의 정치 및 교육 시스템을 현대화한 핵심 철학자, 서예가, 정치 개혁가입니다.",
      "ja": "中国の政治制度と教育制度を近代化するために百日改革を主導した重要な哲学者、書道家、政治改革者。",
      "lo": "ນັກປັດຊະຍາຄົນສຳຄັນ, ນັກຂຽນຕົວຂຽນ, ແລະນັກປະຕິຮູບທາງດ້ານການເມືອງທີ່ເປັນຜູ້ນຳພາການປະຕິຮູບຮ້ອຍວັນເພື່ອເຮັດໃຫ້ລະບົບການເມືອງ ແລະການສຶກສາຂອງຈີນມີຄວາມທັນສະໄໝ.",
      "th": "นักปรัชญาคนสำคัญ นักอักษรวิจิตร และนักปฏิรูปการเมืองที่เป็นผู้นำการปฏิรูปร้อยวันเพื่อปรับปรุงระบบการเมืองและการศึกษาของจีนให้ทันสมัย",
      "ms": "Seorang ahli falsafah utama, ahli kaligrafi dan pembaharu politik yang mengetuai Pembaharuan Seratus Hari untuk memodenkan sistem politik dan pendidikan China."
    },
    "achievements": {
      "es": "Lideró la reforma de Wuxu, redactó propuestas de reforma constitucional y fue autor del 'Libro de la Gran Armonía' (大同书), que presenta una visión global utópica.",
      "pt-BR": "Liderou a Reforma Wuxu, elaborou propostas de reforma constitucional e escreveu 'O Livro da Grande Harmonia' (大同书), apresentando uma visão global utópica.",
      "de": "Leitete die Wuxu-Reform, entwarf Verfassungsreformvorschläge und verfasste „Das Buch der großen Harmonie“ (大同书), das eine utopische globale Vision vorstellte.",
      "fr": "A dirigé la réforme Wuxu, rédigé des propositions de réforme constitutionnelle et rédigé « Le Livre de la Grande Harmonie » (大同书) présentant une vision globale utopique.",
      "ru": "Возглавил реформу Усюй, разработал предложения по конституционной реформе и написал «Книгу великой гармонии» (大同书), представляющую утопическое глобальное видение.",
      "ko": "우쑤 개혁을 주도하고, 헌법 개혁 제안 초안을 작성했으며, 유토피아적 글로벌 비전을 제시하는 '대동보(大同书)'를 저술했습니다.",
      "ja": "呉習改革を主導し、憲法改正案を起草し、ユートピア的な世界観を提示した『大調和の書』（大同书）を著した。",
      "lo": "ໄດ້ນໍາພາການປະຕິຮູບ Wuxu, ຮ່າງບົດສະເຫນີການປະຕິຮູບລັດຖະທໍາມະນູນ, ແລະຂຽນ 'The Book of Great Harmony' (大同书) ສະເຫນີວິໄສທັດໂລກ utopian.",
      "th": "เป็นผู้นำการปฏิรูป Wuxu ร่างข้อเสนอการปฏิรูปรัฐธรรมนูญ และประพันธ์ 'The Book of Great Harmony' (大同书) นำเสนอวิสัยทัศน์ระดับโลกในอุดมคติ",
      "ms": "Mengetuai Pembaharuan Wuxu, merangka cadangan pembaharuan perlembagaan, dan mengarang 'The Book of Great Harmony' (大同书) membentangkan visi global utopia."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "汪曾祺",
    "pinyin": "Wāng Zēng Qí",
    "dynasty": "PRC",
    "era": "1920–1997 AD",
    "description": "A beloved modern novelist, essayist, and dramatist, celebrated for his warm, simple, and humorous prose describing food, plants, and local characters.",
    "achievement": "Wrote modern short-story masterpieces like 'The Buddhist Temple' (受戒) and detailed essays on Chinese regional gastronomy and customs.",
    "relatedChars": [
      "文",
      "雅",
      "和",
      "润",
      "静"
    ],
    "descriptions": {
      "es": "Un querido novelista, ensayista y dramaturgo moderno, célebre por su prosa cálida, sencilla y humorística que describe alimentos, plantas y personajes locales.",
      "pt-BR": "Um amado romancista, ensaísta e dramaturgo moderno, celebrado por sua prosa calorosa, simples e bem-humorada que descreve alimentos, plantas e personagens locais.",
      "de": "Ein beliebter moderner Romanautor, Essayist und Dramatiker, der für seine warme, einfache und humorvolle Prosa gefeiert wird, in der er Lebensmittel, Pflanzen und lokale Charaktere beschreibt.",
      "fr": "Romancier, essayiste et dramaturge moderne bien-aimé, célèbre pour sa prose chaleureuse, simple et humoristique décrivant la nourriture, les plantes et les personnages locaux.",
      "ru": "Любимый современный писатель, эссеист и драматург, прославившийся своей теплой, простой и юмористической прозой, описывающей еду, растения и местных персонажей.",
      "ko": "사랑받는 현대 소설가, 수필가, 극작가로 음식, 식물, 지역 인물을 묘사하는 따뜻하고 단순하며 유머러스한 산문으로 유명합니다.",
      "ja": "現代の小説家、エッセイスト、劇作家として愛され、食べ物、植物、地元の人物を描写した温かくシンプルでユーモラスな散文で知られています。",
      "lo": "ນັກປະພັນນະວະນິຍາຍ, ນັກຂຽນບົດລະຄອນ, ແລະນັກສະແດງລະຄອນຍຸກສະໄໝທີ່ຮັກແພງ, ໄດ້ສະຫຼອງຄຳເວົ້າທີ່ອົບອຸ່ນ, ລຽບງ່າຍ, ແລະຕະຫຼົກທີ່ອະທິບາຍເຖິງອາຫານ, ພືດ, ແລະຕົວລະຄອນທ້ອງຖິ່ນ.",
      "th": "นักประพันธ์ นักเขียนเรียงความ และนักเขียนบทละครสมัยใหม่ผู้เป็นที่รัก ได้รับการยกย่องจากร้อยแก้วที่อบอุ่น เรียบง่าย และมีอารมณ์ขัน ซึ่งบรรยายถึงอาหาร พืช และตัวละครในท้องถิ่น",
      "ms": "Seorang novelis moden yang dikasihi, penulis esei dan dramatis, diraikan kerana prosanya yang hangat, ringkas dan lucu yang menggambarkan makanan, tumbuhan dan watak tempatan."
    },
    "achievements": {
      "es": "Escribió obras maestras de cuentos modernos como 'El templo budista' (受戒) y ensayos detallados sobre la gastronomía y las costumbres regionales chinas.",
      "pt-BR": "Escreveu obras-primas de contos modernos como 'O Templo Budista' (受戒) e ensaios detalhados sobre a gastronomia e os costumes regionais chineses.",
      "de": "Schrieb moderne Meisterwerke der Kurzgeschichten wie „Der buddhistische Tempel“ (受戒) und ausführliche Essays über die regionale Gastronomie und Bräuche Chinas.",
      "fr": "A écrit des chefs-d'œuvre de nouvelles modernes comme « Le Temple bouddhiste » (受戒) et des essais détaillés sur la gastronomie et les coutumes régionales chinoises.",
      "ru": "Написал современные шедевры рассказов, такие как «Буддийский храм» (受戒), а также подробные очерки о китайской региональной гастрономии и обычаях.",
      "ko": "'사찰'(受戒)과 같은 현대 단편 소설을 썼으며 중국 지역 요리법과 관습에 대한 자세한 에세이를 썼습니다.",
      "ja": "「受戒」などの現代短編の傑作や、中国の地方の美食や習慣に関する詳細なエッセイを執筆。",
      "lo": "ຂຽນ​ບົດ​ເລື່ອງ​ສັ້ນ​ທີ່​ທັນ​ສະ​ໄໝ​ເຊັ່ນ 'ວັດ​ພະ​ພຸດ​ທະ​ເຈົ້າ' (受戒) ແລະ​ບົດ​ຂຽນ​ລະອຽດ​ກ່ຽວ​ກັບ​ຮີດຄອງ​ປະ​ເພນີ​ແລະ​ຮີດຄອງ​ປະ​ເພນີ​ໃນ​ພາກ​ພື້ນ​ຂອງ​ຈີນ.",
      "th": "เขียนผลงานเรื่องสั้นชิ้นเอกสมัยใหม่ เช่น 'วัดพุทธ' (受戒) และบทความที่มีรายละเอียดเกี่ยวกับการทำอาหารและประเพณีประจำภูมิภาคของจีน",
      "ms": "Menulis karya cerpen moden seperti 'The Buddhist Temple' (受戒) dan esei terperinci tentang gastronomi dan adat resam serantau Cina."
    },
    "dynasties": {
      "es": "República Popular China",
      "pt-BR": "RPC",
      "de": "VR China",
      "fr": "RPC",
      "ru": "КНР",
      "ko": "중국",
      "ja": "中国",
      "lo": "PRC",
      "th": "ประเทศสาธารณรัฐประชาชนจีน",
      "ms": "PRC"
    }
  },
  {
    "name": "孟子",
    "pinyin": "Mèng Zǐ",
    "dynasty": "Warring States Period",
    "era": "372–289 BC",
    "description": "Known as Mencius, he was the second most important Confucian philosopher (the 'Second Sage'), famous for arguing that human nature is fundamentally good.",
    "achievement": "Authored the 'Mencius' (孟子), establishing theories on benevolent governance (Ren Zheng) and moral cultivation.",
    "relatedChars": [
      "仁",
      "善",
      "义",
      "德",
      "学"
    ],
    "descriptions": {
      "es": "Conocido como Mencio, fue el segundo filósofo confuciano más importante (el \"Segundo Sabio\"), famoso por sostener que la naturaleza humana es fundamentalmente buena.",
      "pt-BR": "Conhecido como Mencius, ele foi o segundo filósofo confucionista mais importante (o 'Segundo Sábio'), famoso por argumentar que a natureza humana é fundamentalmente boa.",
      "de": "Bekannt als Menzius, war er der zweitwichtigste konfuzianistische Philosoph (der „Zweite Weise“) und berühmt dafür, dass er argumentierte, dass die menschliche Natur grundsätzlich gut sei.",
      "fr": "Connu sous le nom de Mencius, il était le deuxième philosophe confucéen le plus important (le « deuxième sage »), célèbre pour son argument selon lequel la nature humaine est fondamentalement bonne.",
      "ru": "Известный как Мэн-цзы, он был вторым по важности конфуцианским философом («Второй мудрец»), известным тем, что утверждал, что человеческая природа в своей основе хороша.",
      "ko": "맹자(孟子)로 알려진 그는 두 번째로 중요한 유교 철학자('제2의 현자')였으며, 인간의 본성은 근본적으로 선하다고 주장한 것으로 유명합니다.",
      "ja": "孟子として知られる彼は、人間の本性は基本的に善であると主張したことで有名な、2 番目に重要な儒教哲学者 (「第 2 の聖人」) です。",
      "lo": "ເປັນທີ່ຮູ້ຈັກໃນນາມ Mencius, ລາວເປັນນັກປັດຊະຍາຂົງຈື້ທີ່ມີຄວາມສໍາຄັນອັນດັບສອງ ( 'ນັກປັນຍາຊົນທີສອງ'), ທີ່ມີຊື່ສຽງສໍາລັບການໂຕ້ຖຽງວ່າທໍາມະຊາດຂອງມະນຸດແມ່ນພື້ນຖານທີ່ດີ.",
      "th": "เป็นที่รู้จักในชื่อ Mencius เขาเป็นนักปรัชญาขงจื้อที่สำคัญที่สุดอันดับสอง (\"ปราชญ์ที่สอง\") ซึ่งมีชื่อเสียงจากการโต้แย้งว่าธรรมชาติของมนุษย์เป็นสิ่งที่ดีโดยพื้นฐาน",
      "ms": "Dikenali sebagai Mencius, beliau adalah ahli falsafah Confucian kedua terpenting ('Second Sage'), terkenal kerana berpendapat bahawa sifat manusia pada asasnya adalah baik."
    },
    "achievements": {
      "es": "Fue autor del 'Mencius' (孟子), que establece teorías sobre el gobierno benévolo (Ren Zheng) y el cultivo moral.",
      "pt-BR": "Foi o autor do 'Mencius' (孟子), estabelecendo teorias sobre governança benevolente (Ren Zheng) e cultivo moral.",
      "de": "Verfasser des „Mencius“ (孟子), in dem er Theorien über wohlwollende Regierungsführung (Ren Zheng) und moralische Kultivierung aufstellte.",
      "fr": "Auteur du « Mencius » (孟子), établissant des théories sur la gouvernance bienveillante (Ren Zheng) et la culture morale.",
      "ru": "Автор «Мэн-цзы» (孟子), создавшего теории доброжелательного управления (Жэнь Чжэн) и нравственного совершенствования.",
      "ko": "『맹자(孟子)』를 집필하여 인(仁) 통치와 도덕 수양에 관한 이론을 정립하였다.",
      "ja": "『孟子』を著し、仁政（Ren Zheng）と道徳の育成に関する理論を確立しました。",
      "lo": "ຜູ້ຂຽນ 'Mencius' (孟子), ການສ້າງທິດສະດີກ່ຽວກັບການປົກຄອງທີ່ມີເມດຕາ (Ren Zheng) ແລະການປູກຝັງສົມບັດສິນທໍາ.",
      "th": "ประพันธ์ 'Mencius' (孟子) ซึ่งก่อตั้งทฤษฎีเกี่ยวกับธรรมาภิบาลที่มีเมตตา (Ren Zheng) และการปลูกฝังคุณธรรม",
      "ms": "Mengarang 'Mencius' (孟子), mewujudkan teori tadbir urus kebajikan (Ren Zheng) dan penanaman moral."
    },
    "dynasties": {
      "es": "Período de los Estados Combatientes",
      "pt-BR": "Período dos Reinos Combatentes",
      "de": "Zeit der Streitenden Reiche",
      "fr": "Période des Royaumes combattants",
      "ru": "Период Воюющих царств",
      "ko": "전국시대",
      "ja": "戦国時代",
      "lo": "ໄລຍະລັດສົງຄາມ",
      "th": "ยุคแห่งการสู้รบระหว่างรัฐ",
      "ms": "Zaman Negara Berperang"
    }
  },
  {
    "name": "龙启瑞",
    "pinyin": "Lóng Qǐ Ruì",
    "dynasty": "Qing Dynasty",
    "era": "1814–1858 AD",
    "description": "A prominent scholar, linguist, and educator who served as commissioner of education and was renowned for his structural studies on ancient phonology.",
    "achievement": "Authored masterworks on Chinese phonology and literature, leading local academies with high moral and educational integrity.",
    "relatedChars": [
      "学",
      "文",
      "正",
      "启",
      "瑞"
    ],
    "descriptions": {
      "es": "Destacado erudito, lingüista y educador que se desempeñó como comisionado de educación y fue reconocido por sus estudios estructurales sobre fonología antigua.",
      "pt-BR": "Um proeminente estudioso, linguista e educador que serviu como comissário de educação e era conhecido por seus estudos estruturais sobre a fonologia antiga.",
      "de": "Ein bekannter Gelehrter, Linguist und Pädagoge, der als Bildungsbeauftragter fungierte und für seine Strukturstudien zur antiken Phonologie bekannt war.",
      "fr": "Un éminent érudit, linguiste et éducateur qui a été commissaire à l'éducation et était réputé pour ses études structurelles sur la phonologie ancienne.",
      "ru": "Выдающийся ученый, лингвист и педагог, который занимал должность комиссара по образованию и был известен своими структурными исследованиями древней фонологии.",
      "ko": "저명한 학자, 언어학자, 교육자로서 교육청장을 역임했으며 고대 음운론에 대한 구조적 연구로 유명하다.",
      "ja": "教育委員を務めた著名な学者、言語学者、教育者であり、古代音韻論の構造研究で知られていました。",
      "lo": "ເປັນນັກວິຊາການ, ນັກພາສາສາດ, ແລະການສຶກສາທີ່ມີຊື່ສຽງ, ເຊິ່ງໄດ້ຮັບຫນ້າທີ່ເປັນກໍາມະການຂອງການສຶກສາແລະມີຊື່ສຽງສໍາລັບການສຶກສາໂຄງສ້າງຂອງລາວກ່ຽວກັບ phonology ວັດຖຸບູຮານ.",
      "th": "นักวิชาการ นักภาษาศาสตร์ และนักการศึกษาที่มีชื่อเสียง ซึ่งทำหน้าที่เป็นกรรมาธิการการศึกษา และมีชื่อเสียงในด้านการศึกษาโครงสร้างเกี่ยวกับสัทวิทยาโบราณ",
      "ms": "Seorang sarjana terkemuka, ahli bahasa, dan pendidik yang berkhidmat sebagai pesuruhjaya pendidikan dan terkenal dengan kajian strukturnya mengenai fonologi purba."
    },
    "achievements": {
      "es": "Es autor de obras maestras sobre fonología y literatura chinas y dirige academias locales con alta integridad moral y educativa.",
      "pt-BR": "Autor de obras-primas sobre fonologia e literatura chinesa, liderando academias locais com alta integridade moral e educacional.",
      "de": "Verfasste Meisterwerke über chinesische Phonologie und Literatur und leitete lokale Akademien mit hoher moralischer und pädagogischer Integrität.",
      "fr": "Auteur de chefs-d'œuvre sur la phonologie et la littérature chinoises, dirigeant des académies locales avec une grande intégrité morale et éducative.",
      "ru": "Автор шедевров по китайской фонологии и литературе, ведущий местные академии с высокими моральными и образовательными принципами.",
      "ko": "중국어 음운론 및 문학에 관한 걸작을 저술하여 높은 도덕적, 교육적 청렴성을 갖춘 지역 아카데미를 선도하고 있습니다.",
      "ja": "中国の音韻論と文学に関する傑作を執筆し、高い道徳性と教育的誠実さで地元のアカデミーを主導しました。",
      "lo": "ຂຽນ​ບົດ​ຂຽນ​ກ່ຽວ​ກັບ phonology ແລະ​ວັນ​ນະ​ຄະ​ດີ​ຈີນ​, ຊັ້ນ​ນໍາ​ຂອງ​ທ້ອງ​ຖິ່ນ​ທີ່​ມີ​ຄຸນ​ນະ​ສົມ​ບັດ​ແລະ​ການ​ສຶກ​ສາ​ສູງ​.",
      "th": "ผลงานชิ้นเอกด้านสัทศาสตร์และวรรณคดีจีน เป็นผู้นำสถาบันการศึกษาในท้องถิ่นที่มีความซื่อสัตย์ทางศีลธรรมและการศึกษาสูง",
      "ms": "Mengarang karya induk mengenai fonologi dan kesusasteraan Cina, menerajui akademi tempatan dengan integriti moral dan pendidikan yang tinggi."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "秦观",
    "pinyin": "Qín Guān",
    "dynasty": "Song Dynasty",
    "era": "1049–1100 AD",
    "description": "A celebrated Song Dynasty lyric poet, famous for his elegant, melancholic, and romantic verses describing deep love, separation, and autumn stars.",
    "achievement": "One of the 'Four Scholars of Su Dongpo,' whose romantic ci poems are celebrated for their linguistic beauty and emotional depth.",
    "relatedChars": [
      "诗",
      "雅",
      "星",
      "柔",
      "韵"
    ],
    "descriptions": {
      "es": "Célebre poeta lírico de la dinastía Song, famoso por sus versos elegantes, melancólicos y románticos que describen el amor profundo, la separación y las estrellas del otoño.",
      "pt-BR": "Um célebre poeta lírico da Dinastia Song, famoso por seus versos elegantes, melancólicos e românticos que descrevem o amor profundo, a separação e as estrelas do outono.",
      "de": "Ein gefeierter Lyriker aus der Song-Dynastie, berühmt für seine eleganten, melancholischen und romantischen Verse, in denen er tiefe Liebe, Trennung und Herbststerne beschreibt.",
      "fr": "Célèbre poète lyrique de la dynastie Song, célèbre pour ses vers élégants, mélancoliques et romantiques décrivant l'amour profond, la séparation et les étoiles de l'automne.",
      "ru": "Знаменитый лирик династии Сун, известный своими элегантными, меланхоличными и романтическими стихами, описывающими глубокую любовь, разлуку и осенние звезды.",
      "ko": "깊은 사랑, 이별, 가을 별을 묘사하는 우아하고 우울하며 낭만적인 시로 유명한 송나라의 유명한 서정시인입니다.",
      "ja": "宋代の著名な抒情詩人であり、深い愛、別離、秋の星を詠んだ優雅でメランコリックでロマンチックな詩で有名です。",
      "lo": "ນັກກະວີບົດເພງສະໄໝລາຊະວົງຊົ້ງທີ່ມີຊື່ສຽງໂດ່ງດັງໃນບົດເພງທີ່ສະຫງ່າງາມ, ຄວາມຫຼົງໄຫຼ, ແລະໂຣແມນຕິກທີ່ພັນລະນາເຖິງຄວາມຮັກອັນເລິກເຊິ່ງ, ການແຍກກັນ, ແລະດວງດາວໃນລະດູໃບໄມ້ປົ່ງ.",
      "th": "กวีผู้แต่งเนื้อร้องสมัยราชวงศ์ซ่งผู้โด่งดัง มีชื่อเสียงจากบทกลอนที่สง่างาม เศร้าโศก และโรแมนติกที่บรรยายถึงความรักอันลึกซึ้ง การพลัดพรากจากกัน และดวงดาวในฤดูใบไม้ร่วง",
      "ms": "Penyair lirik Dinasti Song yang terkenal, terkenal dengan ayat-ayat elegan, melankolik dan romantisnya yang menggambarkan cinta yang mendalam, perpisahan dan bintang musim luruh."
    },
    "achievements": {
      "es": "Uno de los 'Cuatro eruditos de Su Dongpo', cuyos poemas románticos ci son celebrados por su belleza lingüística y profundidad emocional.",
      "pt-BR": "Um dos 'Quatro Estudiosos de Su Dongpo', cujos poemas ci românticos são celebrados pela sua beleza linguística e profundidade emocional.",
      "de": "Einer der „Vier Gelehrten von Su Dongpo“, dessen romantische Ci-Gedichte für ihre sprachliche Schönheit und emotionale Tiefe gefeiert werden.",
      "fr": "L'un des « quatre savants de Su Dongpo », dont les poèmes romantiques ci sont célébrés pour leur beauté linguistique et leur profondeur émotionnelle.",
      "ru": "Один из «четырех ученых Су Дунпо», чьи романтические стихи ци славятся своей языковой красотой и эмоциональной глубиной.",
      "ko": "언어적 아름다움과 정서적 깊이로 평가받는 낭만적인 시를 쓴 '소동포사학자' 중 한 명.",
      "ja": "「蘇東坡の四学者」の一人で、そのロマンチックな詩は言語の美しさと感情の深さで知られています。",
      "lo": "ຫນຶ່ງໃນ 'ນັກວິຊາການສີ່ຄົນຂອງ Su Dongpo', ທີ່ມີບົດກະວີ romantic ci ໄດ້ຮັບການຊົມເຊີຍສໍາລັບຄວາມງາມທາງດ້ານພາສາຂອງເຂົາເຈົ້າແລະຄວາມເລິກທາງດ້ານຈິດໃຈ.",
      "th": "หนึ่งใน 'Four Scholars of Su Dongpo' ผู้ซึ่งบทกวีซีโรแมนติกได้รับการเฉลิมฉลองในด้านความงามทางภาษาและความลึกซึ้งทางอารมณ์",
      "ms": "Salah seorang daripada 'Empat Ulama Su Dongpo,' yang puisi-puisi romantisnya diraikan kerana keindahan linguistik dan kedalaman emosinya."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "阎立本",
    "pinyin": "Yán Lì Běn",
    "dynasty": "Tang Dynasty",
    "era": "601–673 AD",
    "description": "A legendary court painter and architect who captured the imperial majesty of the Tang Dynasty through realistic portraits and historical events.",
    "achievement": "Painted the iconic scrolls 'Emperor Taizong Receiving the Tibetan Envoy' (步辇图) and the 'Scroll of Thirteen Emperors' (历代帝王图).",
    "relatedChars": [
      "画",
      "艺",
      "图",
      "美",
      "忠"
    ],
    "descriptions": {
      "es": "Un legendario pintor y arquitecto de la corte que capturó la majestuosidad imperial de la dinastía Tang a través de retratos realistas y acontecimientos históricos.",
      "pt-BR": "Um lendário pintor e arquiteto da corte que capturou a majestade imperial da Dinastia Tang através de retratos realistas e eventos históricos.",
      "de": "Ein legendärer Hofmaler und Architekt, der die kaiserliche Majestät der Tang-Dynastie durch realistische Porträts und historische Ereignisse einfing.",
      "fr": "Peintre et architecte de cour légendaire qui a capturé la majesté impériale de la dynastie Tang à travers des portraits réalistes et des événements historiques.",
      "ru": "Легендарный придворный художник и архитектор, запечатлевший императорское величие династии Тан через реалистичные портреты и исторические события.",
      "ko": "사실적인 초상화와 역사적 사건을 통해 당나라 황실의 위엄을 담아낸 전설적인 궁중 화가이자 건축가.",
      "ja": "写実的な肖像画や歴史的出来事を通じて唐王朝の皇帝の威厳を表現した伝説的な宮廷画家であり建築家。",
      "lo": "ນັກຈິດຕະກອນ ແລະສະຖາປະນິກຂອງສານທີ່ມີຊື່ສຽງທີ່ໄດ້ບັນທຶກຄວາມຍິ່ງໃຫຍ່ຂອງຈັກກະວານຂອງລາຊະວົງຖາງຜ່ານພາບຖ່າຍຕົວຈິງ ແລະເຫດການປະຫວັດສາດ.",
      "th": "จิตรกรและสถาปนิกในราชสำนักระดับตำนานที่จับภาพความสง่างามของจักรพรรดิแห่งราชวงศ์ถังผ่านภาพถ่ายบุคคลที่เหมือนจริงและเหตุการณ์ทางประวัติศาสตร์",
      "ms": "Seorang pelukis dan arkitek mahkamah legenda yang merakam keagungan empayar Dinasti Tang melalui potret realistik dan peristiwa bersejarah."
    },
    "achievements": {
      "es": "Pintó los icónicos pergaminos 'El emperador Taizong recibe al enviado tibetano' (步辇图) y el 'Pergamino de los trece emperadores' (历代帝王图).",
      "pt-BR": "Pintou os icônicos pergaminhos 'Imperador Taizong Recebendo o Enviado Tibetano' (步辇图) e o 'Pergaminho dos Treze Imperadores' (历代帝王图).",
      "de": "Malte die ikonischen Schriftrollen „Kaiser Taizong empfängt den tibetischen Gesandten“ (步辇图) und die „Schriftrolle der dreizehn Kaiser“ (历代帝王图).",
      "fr": "Peint les rouleaux emblématiques « L'empereur Taizong recevant l'envoyé tibétain » (步辇图) et le « Parchemin des treize empereurs » (历代帝王图).",
      "ru": "Написал культовые свитки «Император Тайцзун принимает тибетского посланника» (步辇图) и «Свиток тринадцати императоров» (历代帝王图).",
      "ko": "상징적인 두루마리인 '티베트 사절을 받는 태종황제'(步辇图)와 '십삼황제두루마리'(历代帝王图)를 그렸습니다.",
      "ja": "象徴的な巻物「チベット使節を迎える太宗皇帝」（步辇图）と「十三皇帝の巻物」（历代帝王图）を描きました。",
      "lo": "​ໄດ້​ແຕ້ມ​ຮູບ​ໜັງສື​ມ້ວນ​ທີ່​ມີ​ຊື່​ສຽງ​ວ່າ 'ຈັກກະພັດ Taizong ຮັບ​ທູດ​ທິ​ເບ​ດ' (步辇图) ແລະ 'Scroll of Thirteen Emperors' (历代帝王图).",
      "th": "วาดภาพม้วนหนังสืออันเป็นสัญลักษณ์ 'จักรพรรดิไท่จงรับทูตทิเบต' (步辇上) และ 'ม้วนคัมภีร์สิบสามจักรพรรดิ' (历代帝王王)",
      "ms": "Melukis skrol ikonik 'Maharaja Taizong Menerima Utusan Tibet' (步辇图) dan 'Skrol Tiga Belas Maharaja' (历代帝王图)."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "薛涛",
    "pinyin": "Xuē Táo",
    "dynasty": "Tang Dynasty",
    "era": "768–831 AD",
    "description": "A distinguished female poet, calligrapher, and writer. She is famous for inventing 'Xue Tao Paper,' a red-tinted, delicate paper used to write poetry.",
    "achievement": "Composed hundreds of poems; invented the personalized 'Xue Tao Poetry Paper' (薛涛笺), which became a popular standard in Chinese literary history.",
    "relatedChars": [
      "诗",
      "艺",
      "才",
      "清",
      "红"
    ],
    "descriptions": {
      "es": "Una distinguida poeta, calígrafa y escritora. Es famosa por inventar el 'Papel Xue Tao', un delicado papel teñido de rojo que se utiliza para escribir poesía.",
      "pt-BR": "Uma distinta poetisa, calígrafa e escritora. Ela é famosa por inventar o 'Xue Tao Paper', um papel delicado de cor vermelha usado para escrever poesia.",
      "de": "Eine angesehene Dichterin, Kalligraphin und Schriftstellerin. Sie ist berühmt für die Erfindung des „Xue Tao-Papiers“, eines rot gefärbten, zarten Papiers, das zum Schreiben von Gedichten verwendet wird.",
      "fr": "Une poète, calligraphe et écrivaine distinguée. Elle est célèbre pour avoir inventé le « papier Xue Tao », un papier délicat teinté rouge utilisé pour écrire de la poésie.",
      "ru": "Выдающаяся поэтесса, каллиграф и писательница. Она известна изобретением «бумаги Сюэ Тао» — нежной бумаги красного оттенка, используемой для написания стихов.",
      "ko": "저명한 여성 시인, 서예가, 작가. 그녀는 시를 쓰는 데 사용되는 붉은 빛을 띠고 섬세한 종이인 '설타오 종이'를 발명한 것으로 유명합니다.",
      "ja": "著名な女性詩人、書道家、作家。彼女は、詩を書くために使用される赤みがかった繊細な紙「雪道紙」を発明したことで有名です。",
      "lo": "ນັກກະວີຍິງດີເດັ່ນ, ນັກຂຽນອັກສອນ, ແລະນັກຂຽນ. ນາງ​ມີ​ຊື່​ສຽງ​ໃນ​ການ​ປະ​ດິດ​ສ້າງ 'ເຈ້ຍ Xue Tao', ເຈ້ຍ​ສີ​ແດງ, ອ່ອນ​ໂຍນ​ທີ່​ໃຊ້​ໃນ​ການ​ຂຽນ​ບົດ​ກະ​ວີ.",
      "th": "กวี นักอักษรวิจิตร และนักเขียนหญิงผู้มีชื่อเสียง เธอมีชื่อเสียงจากการประดิษฐ์ 'กระดาษ Xue Tao' ซึ่งเป็นกระดาษเนื้อละเอียดอ่อนสีแดงที่ใช้เขียนบทกวี",
      "ms": "Seorang penyair, ahli kaligrafi, dan penulis wanita yang terkenal. Dia terkenal kerana mencipta 'Kertas Xue Tao,' kertas halus berwarna merah yang digunakan untuk menulis puisi."
    },
    "achievements": {
      "es": "Compuso cientos de poemas; inventó el 'Papel de poesía Xue Tao' personalizado (薛涛笺), que se convirtió en un estándar popular en la historia literaria china.",
      "pt-BR": "Compôs centenas de poemas; inventou o 'Papel de Poesia Xue Tao' personalizado (薛涛笺), que se tornou um padrão popular na história literária chinesa.",
      "de": "Verfasste Hunderte von Gedichten; erfand das personalisierte „Xue Tao Poetry Paper“ (薛涛笺), das zu einem beliebten Standard in der chinesischen Literaturgeschichte wurde.",
      "fr": "Composé des centaines de poèmes; a inventé le « papier de poésie Xue Tao » personnalisé (薛涛笺), qui est devenu un standard populaire dans l'histoire littéraire chinoise.",
      "ru": "Сочинил сотни стихотворений; изобрел персонализированную «Поэтическую бумагу Сюэ Тао» (薛涛笺), которая стала популярным стандартом в истории китайской литературы.",
      "ko": "수백 편의 시를 작곡했습니다. 중국 문학사에서 대중적인 표준이 된 개인화된 '설타오 시지(薛涛笺)'를 발명했습니다.",
      "ja": "何百もの詩を作りました。個人向けの「薛涛笺」を発明し、これが中国文学史上の一般的な標準となりました。",
      "lo": "ປະກອບບົດກະວີຫຼາຍຮ້ອຍບົດ; ​ໄດ້​ປະດິດ​ເຈ້ຍ​ບົດ​ກະວີ Xue Tao (薛涛笺), ​ເຊິ່ງ​ໄດ້​ກາຍ​ເປັນ​ມາດຕະຖານ​ທີ່​ນິຍົມ​ໃນ​ປະຫວັດສາດ​ວັນນະຄະດີ​ຈີນ.",
      "th": "แต่งบทกวีหลายร้อยบท คิดค้น 'Xue Tao Poetry Paper' (薛涛笺) ส่วนบุคคล ซึ่งกลายเป็นมาตรฐานยอดนิยมในประวัติศาสตร์วรรณกรรมจีน",
      "ms": "Mengarang ratusan puisi; mencipta 'Kertas Puisi Xue Tao' (薛涛笺) yang diperibadikan, yang menjadi standard popular dalam sejarah sastera Cina."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "尹吉甫",
    "pinyin": "Yǐn Jí Fǔ",
    "dynasty": "Western Zhou Dynasty",
    "era": "8th century BC",
    "description": "A prominent general and prime minister who defended the Zhou Dynasty from nomadic invasions and compiled early classical poetry.",
    "achievement": "Revered as the compiler/editor of early poems in the 'Classic of Poetry' (诗经). Commanded key military defenses for the king.",
    "relatedChars": [
      "文",
      "武",
      "忠",
      "信",
      "吉"
    ],
    "descriptions": {
      "es": "Un destacado general y primer ministro que defendió a la dinastía Zhou de las invasiones nómadas y compiló poesía clásica temprana.",
      "pt-BR": "Um proeminente general e primeiro-ministro que defendeu a Dinastia Zhou das invasões nômades e compilou poesia clássica antiga.",
      "de": "Ein prominenter General und Premierminister, der die Zhou-Dynastie vor nomadischen Invasionen verteidigte und frühe klassische Poesie verfasste.",
      "fr": "Un éminent général et premier ministre qui a défendu la dynastie Zhou contre les invasions nomades et a compilé les premiers poèmes classiques.",
      "ru": "Выдающийся полководец и премьер-министр, защищавший династию Чжоу от вторжений кочевников и составитель ранней классической поэзии.",
      "ko": "유목민의 침략으로부터 주나라를 지키고 초기 고전시를 편찬한 저명한 장군이자 재상.",
      "ja": "周王朝を遊牧民の侵略から守り、初期の古典詩を編纂した著名な将軍および首相。",
      "lo": "ນາຍ​ພົນ​ທີ່​ມີ​ຊື່​ສຽງ​ແລະ​ເປັນ​ນາ​ຍົກ​ລັດ​ຖະ​ມົນ​ຕີ​ທີ່​ໄດ້​ປົກ​ປັກ​ຮັກ​ສາ​ລາ​ຊະ​ວົງ Zhou ຈາກ​ການ​ບຸກ​ລຸກ​ແລະ​ການ​ປະ​ກອບ​ບົດ​ກະ​ວີ​ຄລາ​ສ​ສິກ​ໃນ​ຕອນ​ຕົ້ນ​.",
      "th": "นายพลและนายกรัฐมนตรีคนสำคัญผู้ปกป้องราชวงศ์โจวจากการรุกรานของชนเผ่าเร่ร่อน และเรียบเรียงบทกวีคลาสสิกตอนต้น",
      "ms": "Seorang jeneral dan perdana menteri terkemuka yang mempertahankan Dinasti Zhou daripada pencerobohan nomad dan menyusun puisi klasik awal."
    },
    "achievements": {
      "es": "Venerado como compilador/editor de los primeros poemas del 'Clásico de la poesía' (诗经). Dirigió defensas militares clave para el rey.",
      "pt-BR": "Reverenciado como compilador/editor dos primeiros poemas do 'Clássico da Poesia' (诗经). Comandou as principais defesas militares do rei.",
      "de": "Verehrt als Verfasser/Herausgeber früher Gedichte im „Klassiker der Poesie“ (诗经). Kommandierte wichtige militärische Verteidigungsanlagen des Königs.",
      "fr": "Vénéré comme le compilateur/éditeur des premiers poèmes du « Classique de la poésie » (诗经). Commandé les principales défenses militaires du roi.",
      "ru": "Почитается как составитель/редактор ранних стихов «Классика поэзии» (诗经). Командовал ключевыми военными оборонительными сооружениями короля.",
      "ko": "『시경』(诗经)의 초기 시 편찬자/편집자로 존경받습니다. 왕을 위해 주요 군사 방어를 지휘했습니다.",
      "ja": "「古典詩」（诗经）における初期の詩の編纂者/編集者として尊敬されています。王のために重要な軍事防衛を指揮した。",
      "lo": "Revered ເປັນ compiler / ບັນນາທິການຂອງ poems ຕົ້ນໃນ 'Classic ຂອງ poetry' (诗经). ບັນຊາ​ການ​ປ້ອງ​ກັນ​ທາງ​ທະຫານ​ທີ່​ສຳຄັນ​ສຳລັບ​ກະສັດ.",
      "th": "ได้รับการยกย่องในฐานะผู้เรียบเรียง/บรรณาธิการบทกวียุคแรกๆ ใน 'Classic of Poetry' (诗经) ทรงบัญชาการป้องกันทางทหารที่สำคัญแก่กษัตริย์",
      "ms": "Dihormati sebagai penyusun/penyunting puisi awal dalam 'Klasik Puisi' (诗经). Memerintahkan pertahanan ketenteraan utama untuk raja."
    },
    "dynasties": {
      "es": "Dinastía Zhou occidental",
      "pt-BR": "Dinastia Zhou Ocidental",
      "de": "Westliche Zhou-Dynastie",
      "fr": "Dynastie Zhou occidentale",
      "ru": "Западная династия Чжоу",
      "ko": "서주(西周)나라",
      "ja": "西周時代",
      "lo": "ລາຊະວົງ Zhou ຕາເວັນຕົກ",
      "th": "ราชวงศ์โจวตะวันตก",
      "ms": "Dinasti Zhou Barat"
    }
  },
  {
    "name": "万斯同",
    "pinyin": "Wàn Sī Tóng",
    "dynasty": "Qing Dynasty",
    "era": "1638–1702 AD",
    "description": "A prominent historian who compiled the official History of Ming (Ming Shi) with extreme dedication, refusing government salary to maintain historical accuracy.",
    "achievement": "Drafted the massive 'History of Ming' (明史) in 316 volumes, setting a standard for historical integrity and diligence.",
    "relatedChars": [
      "博",
      "学",
      "史",
      "信",
      "正"
    ],
    "descriptions": {
      "es": "Un destacado historiador que compiló la Historia oficial de Ming (Ming Shi) con extrema dedicación, negándose a recibir salarios del gobierno para mantener la precisión histórica.",
      "pt-BR": "Um historiador proeminente que compilou a História oficial de Ming (Ming Shi) com extrema dedicação, recusando o salário do governo para manter a precisão histórica.",
      "de": "Ein prominenter Historiker, der die offizielle Geschichte der Ming (Ming Shi) mit äußerster Hingabe zusammenstellte und dafür ein Regierungsgehalt verweigerte, um die historische Genauigkeit aufrechtzuerhalten.",
      "fr": "Un éminent historien qui a compilé l'Histoire officielle de Ming (Ming Shi) avec un dévouement extrême, refusant le salaire du gouvernement pour maintenir l'exactitude historique.",
      "ru": "Выдающийся историк, составивший официальную «Историю Мин» (Мин Ши) с чрезвычайной преданностью, отказываясь от государственной зарплаты ради сохранения исторической точности.",
      "ko": "역사적 정확성을 유지하기 위해 정부 급여를 거부하면서 극도의 헌신으로 명사(Ming Shi)의 공식 역사를 편찬한 저명한 역사가.",
      "ja": "歴史の正確性を維持するために政府からの給与を拒否し、極めて献身的に明の正史（明史）を編纂した著名な歴史家。",
      "lo": "ນັກປະຫວັດສາດທີ່ມີຊື່ສຽງທີ່ລວບລວມປະຫວັດສາດຢ່າງເປັນທາງການຂອງ Ming (Ming Shi) ດ້ວຍຄວາມອຸທິດຕົນທີ່ສຸດ, ປະຕິເສດເງິນເດືອນຂອງລັດຖະບານເພື່ອຮັກສາຄວາມຖືກຕ້ອງທາງປະຫວັດສາດ.",
      "th": "นักประวัติศาสตร์คนสำคัญผู้รวบรวมประวัติศาสตร์อย่างเป็นทางการของหมิง (Ming Shi) ด้วยความทุ่มเทอย่างยิ่ง โดยปฏิเสธเงินเดือนของรัฐบาลเพื่อรักษาความถูกต้องทางประวัติศาสตร์",
      "ms": "Seorang ahli sejarah terkemuka yang menyusun Sejarah rasmi Ming (Ming Shi) dengan dedikasi yang melampau, menolak gaji kerajaan untuk mengekalkan ketepatan sejarah."
    },
    "achievements": {
      "es": "Redactó la enorme 'Historia de Ming' (明史) en 316 volúmenes, estableciendo un estándar de integridad y diligencia histórica.",
      "pt-BR": "Redigiu a enorme 'História de Ming' (明史) em 316 volumes, estabelecendo um padrão de integridade e diligência histórica.",
      "de": "Entwarf die umfangreiche „Geschichte der Ming“ (明史) in 316 Bänden und setzte damit einen Maßstab für historische Integrität und Sorgfalt.",
      "fr": "Rédaction de l'immense « Histoire de Ming » (明史) en 316 volumes, établissant une norme d'intégrité et de diligence historiques.",
      "ru": "Составил обширную «Историю Мин» (明史) в 316 томах, установив стандарт исторической честности и усердия.",
      "ko": "316권으로 구성된 방대한 '명사(명사)' 초안을 작성하여 역사적 진실성과 근면의 기준을 세웠습니다.",
      "ja": "316 巻からなる膨大な『明史』を起草し、歴史の完全性と勤勉さの基準を設定しました。",
      "lo": "ຮ່າງ​ບົດ​ຂຽນ 'ປະຫວັດສາດ​ເມືອງ​ໝິງ' (明史) ຈຳນວນ 316 ສະບັບ, ​ໄດ້​ວາງ​ມາດ​ຕະຖານ​ດ້ານ​ປະຫວັດສາດ ​ແລະ ຄວາມ​ພາກ​ພຽນ.",
      "th": "ร่าง 'ประวัติศาสตร์หมิง' (明史) ขนาดมหึมาในเล่ม 316 เล่ม ซึ่งเป็นการกำหนดมาตรฐานสำหรับความสมบูรณ์ทางประวัติศาสตร์และความขยันหมั่นเพียร",
      "ms": "Merangka 'Sejarah Ming' (明史) secara besar-besaran dalam 316 jilid, menetapkan standard untuk integriti dan ketekunan sejarah."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "段玉裁",
    "pinyin": "Duàn Yù Cái",
    "dynasty": "Qing Dynasty",
    "era": "1735–1815 AD",
    "description": "A legendary philologist and linguist who spent 30 years researching the Shuowen Jiezi, explaining character evolutions with mathematical precision.",
    "achievement": "Authored 'Commentary on Shuowen Jiezi' (说文解字注), the definitive reference work on ancient Chinese characters and phonetics.",
    "relatedChars": [
      "文",
      "学",
      "精",
      "研",
      "才"
    ],
    "descriptions": {
      "es": "Un filólogo y lingüista legendario que pasó 30 años investigando el Shuowen Jiezi, explicando la evolución de los personajes con precisión matemática.",
      "pt-BR": "Um lendário filólogo e linguista que passou 30 anos pesquisando o Shuowen Jiezi, explicando a evolução dos personagens com precisão matemática.",
      "de": "Ein legendärer Philologe und Linguist, der 30 Jahre lang die Shuowen Jiezi erforschte und Charakterentwicklungen mit mathematischer Präzision erklärte.",
      "fr": "Un philologue et linguiste légendaire qui a passé 30 ans à rechercher le Shuowen Jiezi, expliquant les évolutions des personnages avec une précision mathématique.",
      "ru": "Легендарный филолог и лингвист, который 30 лет исследовал Шуовэнь Цзецзы, объясняя эволюцию персонажей с математической точностью.",
      "ko": "30년 동안 『Shuowen Jiezi』를 연구하며 문자 진화를 수학적 정확성으로 설명했던 전설적인 문헌학자이자 언어학자입니다.",
      "ja": "30 年を費やして『書文街子』を研究し、文字の進化を数学的な正確さで説明した伝説的な文献学者兼言語学者。",
      "lo": "ນັກປັດຊະຍາແລະນັກພາສາສາດທີ່ມີຊື່ສຽງທີ່ໄດ້ໃຊ້ເວລາ 30 ປີໃນການຄົ້ນຄວ້າ Shuowen Jiezi, ອະທິບາຍການວິວັດທະນາການລັກສະນະຕ່າງໆດ້ວຍຄວາມແມ່ນຍໍາທາງຄະນິດສາດ.",
      "th": "นักปรัชญาและนักภาษาศาสตร์ระดับตำนานผู้ใช้เวลา 30 ปีค้นคว้า Shuowen Jiezi โดยอธิบายวิวัฒนาการของตัวละครด้วยความแม่นยำทางคณิตศาสตร์",
      "ms": "Seorang ahli filologi dan linguistik legenda yang menghabiskan 30 tahun meneliti Shuowen Jiezi, menerangkan evolusi watak dengan ketepatan matematik."
    },
    "achievements": {
      "es": "Es autor del 'Comentario sobre Shuowen Jiezi' (说文解字注), la obra de referencia definitiva sobre los caracteres y la fonética chinos antiguos.",
      "pt-BR": "É autor de 'Comentário sobre Shuowen Jiezi' (说文解字注), a obra de referência definitiva sobre caracteres e fonética chineses antigos.",
      "de": "Autor von „Kommentar zu Shuowen Jiezi“ (说文解字注), dem maßgeblichen Nachschlagewerk über alte chinesische Schriftzeichen und Phonetik.",
      "fr": "Auteur de « Commentaire sur Shuowen Jiezi » (说文解字注), l'ouvrage de référence définitif sur les caractères chinois anciens et la phonétique.",
      "ru": "Автор «Комментария к Шуовэнь Цзецзы» (说文解字注), исчерпывающего справочника по древним китайским иероглифам и фонетике.",
      "ko": "고대 한자 및 음성학에 관한 최고의 참고서인 '설문해자주해(说文解字注)'를 저술했습니다.",
      "ja": "古代中国の文字と音声に関する決定的な参考文献「说文解字注」を執筆。",
      "lo": "ຂຽນ 'ຄໍາ​ຄິດ​ເຫັນ​ກ່ຽວ​ກັບ Shuowen Jiezi​' (说文解字注​)​, ວຽກ​ງານ​ກະ​ສານ​ອ້າງ​ອີງ​ທີ່​ແນ່​ນອນ​ກ່ຽວ​ກັບ​ຕົວ​ອັກ​ສອນ​ຈີນ​ສະ​ໄຫມ​ບູ​ຮານ​ແລະ​ການ​ອອກ​ສຽງ​.",
      "th": "ประพันธ์ 'ความเห็นเกี่ยวกับ Shuowen Jiezi' (说文解字注) งานอ้างอิงขั้นสุดท้ายเกี่ยวกับตัวอักษรจีนโบราณและการออกเสียง",
      "ms": "Mengarang 'Commentary on Shuowen Jiezi' (说文解字注), karya rujukan muktamad tentang aksara dan fonetik Cina purba."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "钱学森",
    "pinyin": "Qián Xué Sēn",
    "dynasty": "PRC",
    "era": "1911–2009 AD",
    "description": "A legendary aerospace engineer and physicist, revered as the 'Father of Chinese Rocketry' for leading China's space program.",
    "achievement": "Co-founded the Jet Propulsion Laboratory at Caltech; directed the engineering of China's early satellite and rocket systems.",
    "relatedChars": [
      "学",
      "智",
      "博",
      "强",
      "远"
    ],
    "descriptions": {
      "es": "Un legendario ingeniero aeroespacial y físico, venerado como el \"padre de los cohetes chinos\" por liderar el programa espacial de China.",
      "pt-BR": "Um lendário engenheiro e físico aeroespacial, reverenciado como o 'Pai dos Foguetes Chineses' por liderar o programa espacial da China.",
      "de": "Ein legendärer Luft- und Raumfahrtingenieur und Physiker, der als „Vater der chinesischen Raketentechnik“ für die Leitung des chinesischen Raumfahrtprogramms verehrt wird.",
      "fr": "Un ingénieur aérospatial et physicien légendaire, vénéré comme le « père de la fusée chinoise » pour avoir dirigé le programme spatial chinois.",
      "ru": "Легендарный аэрокосмический инженер и физик, почитаемый как «отец китайской ракетной техники» за руководство космической программой Китая.",
      "ko": "전설적인 항공우주 엔지니어이자 물리학자로, 중국의 우주 프로그램을 주도해 '중국 로켓공학의 아버지'로 존경받습니다.",
      "ja": "伝説的な航空宇宙技術者であり物理学者であり、中国の宇宙計画を主導し「中国ロケットの父」として尊敬されている。",
      "lo": "ນັກວິສະວະກອນແລະນັກຟິສິກອະວະກາດທີ່ມີຊື່ສຽງ, ຖືວ່າເປັນ 'ພໍ່ຂອງນັກຍິງຈະຫຼວດຈີນ' ໃນການນໍາພາໂຄງການອະວະກາດຂອງຈີນ.",
      "th": "วิศวกรและนักฟิสิกส์ด้านการบินและอวกาศในตำนาน ได้รับการยกย่องให้เป็น \"บิดาแห่งจรวดของจีน\" สำหรับการเป็นผู้นำโครงการอวกาศของจีน",
      "ms": "Seorang jurutera aeroangkasa dan ahli fizik legenda, dihormati sebagai 'Bapa Roket China' kerana mengetuai program angkasa lepas China."
    },
    "achievements": {
      "es": "Cofundó el Laboratorio de Propulsión a Chorro en Caltech; Dirigió la ingeniería de los primeros sistemas de satélites y cohetes de China.",
      "pt-BR": "Co-fundou o Laboratório de Propulsão a Jato da Caltech; dirigiu a engenharia dos primeiros sistemas de satélites e foguetes da China.",
      "de": "Mitbegründer des Jet Propulsion Laboratory am Caltech; leitete die Konstruktion der frühen Satelliten- und Raketensysteme Chinas.",
      "fr": "Co-fondateur du Jet Propulsion Laboratory à Caltech ; dirigé l'ingénierie des premiers systèmes de satellites et de fusées chinois.",
      "ru": "Соучредитель Лаборатории реактивного движения в Калифорнийском технологическом институте; руководил разработкой первых спутниковых и ракетных систем Китая.",
      "ko": "Caltech에 제트 추진 연구소를 공동 설립했습니다. 중국의 초기 위성 및 로켓 시스템 엔지니어링을 감독했습니다.",
      "ja": "カリフォルニア工科大学にジェット推進研究所を共同設立。中国の初期の衛星およびロケット システムのエンジニアリングを指揮しました。",
      "lo": "ຮ່ວມກໍ່ຕັ້ງຫ້ອງທົດລອງ Jet Propulsion ຢູ່ Caltech; ຊີ້​ນໍາ​ວິ​ສະ​ວະ​ກໍາ​ຂອງ​ດາວ​ທຽມ​ແລະ​ລູກ​ສອນ​ໄຟ​ໃນ​ເບື້ອງ​ຕົ້ນ​ຂອງ​ຈີນ​.",
      "th": "ร่วมก่อตั้ง Jet Propulsion Laboratory ที่ Caltech กำกับวิศวกรรมระบบดาวเทียมและจรวดในยุคแรกๆ ของจีน",
      "ms": "Mengasaskan Makmal Jet Propulsion di Caltech; mengarahkan kejuruteraan sistem satelit dan roket awal China."
    },
    "dynasties": {
      "es": "República Popular China",
      "pt-BR": "RPC",
      "de": "VR China",
      "fr": "RPC",
      "ru": "КНР",
      "ko": "중국",
      "ja": "中国",
      "lo": "PRC",
      "th": "ประเทศสาธารณรัฐประชาชนจีน",
      "ms": "PRC"
    }
  },
  {
    "name": "汤显祖",
    "pinyin": "Tāng Xiǎn Zǔ",
    "dynasty": "Ming Dynasty",
    "era": "1550–1616 AD",
    "description": "A brilliant playwright and poet, widely revered as the 'Shakespeare of China' for his lyrical and romantic dramas exploring dreams and love.",
    "achievement": "Wrote the master drama 'The Peony Pavilion' (牡丹亭), a monument of Kunqu Opera celebrating the triumph of love over death.",
    "relatedChars": [
      "文",
      "艺",
      "才",
      "梦",
      "情"
    ],
    "descriptions": {
      "es": "Un brillante dramaturgo y poeta, ampliamente venerado como el 'Shakespeare de China' por sus dramas líricos y románticos que exploran los sueños y el amor.",
      "pt-BR": "Um brilhante dramaturgo e poeta, amplamente reverenciado como o “Shakespeare da China” pelos seus dramas líricos e românticos que exploram sonhos e amor.",
      "de": "Ein brillanter Dramatiker und Dichter, der wegen seiner lyrischen und romantischen Dramen über Träume und Liebe weithin als „Shakespeare Chinas“ verehrt wird.",
      "fr": "Un brillant dramaturge et poète, largement vénéré comme le « Shakespeare de la Chine » pour ses drames lyriques et romantiques explorant les rêves et l'amour.",
      "ru": "Блестящий драматург и поэт, широко почитаемый как «Китайский Шекспир» за свои лирические и романтические драмы, исследующие мечты и любовь.",
      "ko": "꿈과 사랑을 탐구하는 서정적이고 낭만적인 드라마로 '중국의 셰익스피어'로 널리 존경받는 뛰어난 극작가이자 시인.",
      "ja": "才能ある劇作家であり詩人であり、夢と愛を探求する叙情的でロマンチックなドラマで「中国のシェイクスピア」として広く尊敬されています。",
      "lo": "ນັກຂຽນບົດລະຄອນ ແລະນັກກະວີທີ່ເກັ່ງກ້າ, ໄດ້ຮັບການເຄົາລົບນັບຖືຢ່າງກວ້າງຂວາງວ່າເປັນ 'Shakespeare ຂອງຈີນ' ສໍາລັບລະຄອນເນື້ອເພງ ແລະໂຣແມນຕິກຂອງລາວທີ່ຄົ້ນຫາຄວາມຝັນ ແລະຄວາມຮັກ.",
      "th": "นักเขียนบทละครและกวีผู้เก่งกาจ ได้รับการยกย่องอย่างกว้างขวางว่าเป็น 'เชคสเปียร์แห่งประเทศจีน' จากละครโรแมนติกและโคลงสั้น ๆ ที่สำรวจความฝันและความรัก",
      "ms": "Seorang penulis drama dan penyair yang cemerlang, dihormati secara meluas sebagai 'Shakespeare of China' kerana drama lirik dan romantiknya yang menerokai impian dan cinta."
    },
    "achievements": {
      "es": "Escribió el drama maestro 'The Peony Pavilion' (牡丹亭), un monumento de la Ópera Kunqu que celebra el triunfo del amor sobre la muerte.",
      "pt-BR": "Escreveu o drama principal 'The Peony Pavilion' (牡丹亭), um monumento da Ópera Kunqu que celebra o triunfo do amor sobre a morte.",
      "de": "Schrieb das Meisterdrama „Der Pfingstrosenpavillon“ (牡丹亭), ein Denkmal der Kunqu-Oper, das den Triumph der Liebe über den Tod feiert.",
      "fr": "A écrit le drame principal « Le Pavillon des Pivoines » (牡丹亭), un monument de l'Opéra Kunqu célébrant le triomphe de l'amour sur la mort.",
      "ru": "Написал главную драму «Пионовый павильон» (牡丹亭), памятник Куньцюйской оперы, прославляющий торжество любви над смертью.",
      "ko": "죽음에 대한 사랑의 승리를 기념하는 곤곡 오페라의 기념비인 대극 '모란정'(牡丹亭)을 집필했습니다.",
      "ja": "死に対する愛の勝利を祝う昆曲劇の記念碑である傑作劇「牡丹亭」を執筆。",
      "lo": "ຂຽນລະຄອນຕົ້ນສະບັບ 'The Peony Pavilion' (牡丹亭), monument ຂອງ Kunqu Opera ສະເຫຼີມສະຫຼອງໄຊຊະນະຂອງຄວາມຮັກຄວາມຕາຍ.",
      "th": "เขียนบทละครหลัก 'The Peony Pavilion' (牡丹亭) ซึ่งเป็นอนุสาวรีย์ของ Kunqu Opera เพื่อเฉลิมฉลองชัยชนะของความรักเหนือความตาย",
      "ms": "Menulis drama induk 'The Peony Pavilion' (牡丹亭), sebuah monumen Opera Kunqu yang meraikan kejayaan cinta mengatasi kematian."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "黎民伟",
    "pinyin": "Lí Mín Wěi",
    "dynasty": "PRC",
    "era": "1893–1953 AD",
    "description": "A pioneering film director and producer, universally honored as the 'Father of Hong Kong Cinema' for establishing early film studios.",
    "achievement": "Produced China's first feature-length films and war documentaries, developing cinema as a modern cultural medium.",
    "relatedChars": [
      "艺",
      "创",
      "新",
      "影",
      "伟"
    ],
    "descriptions": {
      "es": "Un director y productor de cine pionero, universalmente honrado como el \"Padre del cine de Hong Kong\" por establecer los primeros estudios cinematográficos.",
      "pt-BR": "Um diretor e produtor de cinema pioneiro, universalmente homenageado como o 'Pai do Cinema de Hong Kong' por estabelecer os primeiros estúdios de cinema.",
      "de": "Ein wegweisender Filmregisseur und Produzent, der allgemein als „Vater des Hongkonger Kinos“ für die Gründung früher Filmstudios geehrt wird.",
      "fr": "Réalisateur et producteur pionnier, universellement honoré comme le « père du cinéma de Hong Kong » pour la création des premiers studios de cinéma.",
      "ru": "Кинорежиссер и продюсер-новатор, всемирно признанный «отцом гонконгского кино» за создание первых киностудий.",
      "ko": "선구적인 영화 감독이자 프로듀서로, 초기 영화 스튜디오를 설립하여 '홍콩 영화의 아버지'로 널리 존경받고 있습니다.",
      "ja": "先駆的な映画監督兼プロデューサーであり、初期の映画スタジオを設立したことで「香港映画の父」として広く称賛されています。",
      "lo": "ຜູ້​ກຳ​ກັບ​ຮູບ​ເງົາ​ຜູ້​ບຸກ​ເບີກ ແລະ​ຜູ້​ຜະ​ລິດ, ໄດ້​ຮັບ​ກຽດ​ຈາກ​ທົ່ວ​ໂລກ​ວ່າ​ເປັນ 'ພຣະ​ບິ​ດາ​ຂອງ​ຮູບ​ເງົາ​ຮົງ​ກົງ' ສໍາ​ລັບ​ການ​ສ້າງ​ຕັ້ງ​ສະ​ຕູ​ດິ​ໂອ​ຮູບ​ເງົາ​ໃນ​ຕອນ​ຕົ້ນ.",
      "th": "ผู้กำกับและโปรดิวเซอร์ภาพยนตร์รุ่นบุกเบิก ได้รับการยกย่องในระดับสากลว่าเป็น 'บิดาแห่งภาพยนตร์ฮ่องกง' จากการก่อตั้งสตูดิโอภาพยนตร์ยุคแรกๆ",
      "ms": "Seorang pengarah dan penerbit filem perintis, dihormati secara universal sebagai 'Bapa Pawagam Hong Kong' kerana menubuhkan studio filem awal."
    },
    "achievements": {
      "es": "Produjo los primeros largometrajes y documentales de guerra de China, desarrollando el cine como medio cultural moderno.",
      "pt-BR": "Produziu os primeiros longas-metragens e documentários de guerra da China, desenvolvendo o cinema como um meio cultural moderno.",
      "de": "Produzierte Chinas erste Langfilme und Kriegsdokumentationen und entwickelte das Kino als modernes Kulturmedium.",
      "fr": "Il a produit les premiers longs métrages et documentaires de guerre de Chine, faisant du cinéma un média culturel moderne.",
      "ru": "Продюсировал первые в Китае полнометражные и документальные фильмы о войне, развивая кино как современную культурную среду.",
      "ko": "중국 최초의 장편영화와 전쟁 다큐멘터리를 제작하여 영화를 현대 문화 매체로 발전시켰습니다.",
      "ja": "中国初の長編映画や戦争ドキュメンタリーを制作し、映画を現代の文化媒体として発展させた。",
      "lo": "ຜະລິດ​ຮູບ​ເງົາ​ແລະ​ສາລະ​ຄະດີ​ສົງຄາມ​ທີ່​ມີ​ຄວາມ​ຍາວ​ເປັນ​ຄັ້ງ​ທຳ​ອິດ​ຂອງ​ຈີນ, ພັດທະນາ​ຮູບ​ເງົາ​ໃຫ້​ເປັນ​ສື່​ວັດທະນະທຳ​ທີ່​ທັນ​ສະ​ໄໝ.",
      "th": "ผลิตภาพยนตร์ขนาดยาวและสารคดีสงครามเรื่องแรกของจีน พัฒนาภาพยนตร์ให้เป็นสื่อกลางทางวัฒนธรรมสมัยใหม่",
      "ms": "Menghasilkan filem panjang pertama China dan dokumentari perang, membangunkan pawagam sebagai medium budaya moden."
    },
    "dynasties": {
      "es": "República Popular China",
      "pt-BR": "RPC",
      "de": "VR China",
      "fr": "RPC",
      "ru": "КНР",
      "ko": "중국",
      "ja": "中国",
      "lo": "PRC",
      "th": "ประเทศสาธารณรัฐประชาชนจีน",
      "ms": "PRC"
    }
  },
  {
    "name": "易顺鼎",
    "pinyin": "Yì Shùn Dǐng",
    "dynasty": "Late Qing Dynasty",
    "era": "1858–1920 AD",
    "description": "A brilliant poet and scholar during the transition from Qing to Republic, famous for his romantic style and landscape poetry.",
    "achievement": "Published numerous volumes of classical poetry; served as an influential educator and literary critic.",
    "relatedChars": [
      "诗",
      "文",
      "才",
      "逸",
      "雅"
    ],
    "descriptions": {
      "es": "Un brillante poeta y erudito durante la transición de Qing a la República, famoso por su estilo romántico y su poesía paisajística.",
      "pt-BR": "Um brilhante poeta e estudioso durante a transição de Qing para a República, famoso por seu estilo romântico e poesia paisagística.",
      "de": "Ein brillanter Dichter und Gelehrter während des Übergangs von Qing zur Republik, berühmt für seinen romantischen Stil und seine Landschaftspoesie.",
      "fr": "Brillant poète et érudit de la transition des Qing à la République, célèbre pour son style romantique et sa poésie paysagère.",
      "ru": "Блестящий поэт и ученый в период перехода от Цин к республике, известный своим романтическим стилем и пейзажной поэзией.",
      "ko": "청나라 전환기의 뛰어난 시인이자 학자로 낭만주의 문체와 산수시로 유명하다.",
      "ja": "清から民国への移行期に活躍した天才詩人兼学者で、ロマンチックな作風と風景詩で有名。",
      "lo": "ເປັນນັກກະວີ ແລະນັກວິຊາການທີ່ເກັ່ງກ້າ ໃນໄລຍະການຫັນປ່ຽນຈາກເມືອງ Qing ມາເປັນສາທາລະນະລັດ, ມີຊື່ສຽງໂດ່ງດັງໃນສະໄຕລ໌ໂຣແມນຕິກ ແລະບົດກະວີພູມສັນຖານຂອງລາວ.",
      "th": "กวีและนักวิชาการที่เก่งกาจในช่วงเปลี่ยนผ่านจากราชวงศ์ชิงมาเป็นสาธารณรัฐ มีชื่อเสียงจากบทกวีแนวโรแมนติกและทิวทัศน์",
      "ms": "Seorang penyair dan cendekiawan yang cemerlang semasa peralihan dari Qing ke Republik, terkenal dengan gaya romantik dan puisi landskapnya."
    },
    "achievements": {
      "es": "Publicó numerosos volúmenes de poesía clásica; Se desempeñó como un influyente educador y crítico literario.",
      "pt-BR": "Publicou numerosos volumes de poesia clássica; serviu como um influente educador e crítico literário.",
      "de": "Veröffentlichte zahlreiche Bände klassischer Lyrik; war ein einflussreicher Pädagoge und Literaturkritiker.",
      "fr": "A publié de nombreux volumes de poésie classique; a été un éducateur et un critique littéraire influent.",
      "ru": "Опубликовал множество томов классической поэзии; служил влиятельным педагогом и литературным критиком.",
      "ko": "수많은 고전 시집을 출판했습니다. 영향력 있는 교육자이자 문학평론가로 활동했다.",
      "ja": "古典詩を多数出版。影響力のある教育者および文芸評論家として活躍した。",
      "lo": "ພິມ​ຈໍາ​ນວນ​ຈໍາ​ນວນ​ຫລາຍ​ຂອງ​ບົດ​ກະ​ວີ​ຄລາ​ສ​ສິກ​; ໄດ້ຮັບໃຊ້ເປັນນັກການສຶກສາທີ່ມີອິດທິພົນແລະນັກວິຈານວັນນະຄະດີ.",
      "th": "ตีพิมพ์บทกวีคลาสสิกหลายเล่ม; ทำหน้าที่เป็นนักการศึกษาผู้มีอิทธิพลและนักวิจารณ์วรรณกรรม",
      "ms": "Menerbitkan banyak jilid puisi klasik; berkhidmat sebagai pendidik dan pengkritik sastera yang berpengaruh."
    },
    "dynasties": {
      "es": "finales de la dinastía Qing",
      "pt-BR": "Final da Dinastia Qing",
      "de": "Späte Qing-Dynastie",
      "fr": "Fin de la dynastie Qing",
      "ru": "Поздняя династия Цин",
      "ko": "청나라 말기",
      "ja": "清朝後期",
      "lo": "ລາຊະວົງ Qing ທ້າຍ",
      "th": "ปลายราชวงศ์ชิง",
      "ms": "Dinasti Qing lewat"
    }
  },
  {
    "name": "常遇春",
    "pinyin": "Cháng Yù Chūn",
    "dynasty": "Ming Dynasty",
    "era": "1330–1369 AD",
    "description": "A legendary general who helped Emperor Zhu Yuanzhang found the Ming Dynasty, celebrated for his courage, marching speed, and undefeated record.",
    "achievement": "Led campaigns that recovered northern borders; honored as the Duke of Kaiping for his supreme military achievements.",
    "relatedChars": [
      "勇",
      "刚",
      "武",
      "猛",
      "捷"
    ],
    "descriptions": {
      "es": "Un general legendario que ayudó al emperador Zhu Yuanzhang a fundar la dinastía Ming, célebre por su coraje, velocidad de marcha y récord invicto.",
      "pt-BR": "Um lendário general que ajudou o Imperador Zhu Yuanzhang a fundar a Dinastia Ming, célebre por sua coragem, velocidade de marcha e recorde de invencibilidade.",
      "de": "Ein legendärer General, der Kaiser Zhu Yuanzhang bei der Gründung der Ming-Dynastie half und für seinen Mut, seine Marschgeschwindigkeit und seine ungeschlagene Bilanz gefeiert wird.",
      "fr": "Un général légendaire qui a aidé l'empereur Zhu Yuanzhang à fonder la dynastie Ming, célèbre pour son courage, sa vitesse de marche et son record d'invincibilité.",
      "ru": "Легендарный генерал, который помог императору Чжу Юаньчжану основать династию Мин, прославился своей храбростью, скоростью марша и непобежденным рекордом.",
      "ko": "주원장(Zhu Yuanzhang) 황제를 도와 명나라를 건국한 전설적인 장군으로, 용기와 행군 속도, 무패 기록으로 유명합니다.",
      "ja": "朱元璋皇帝を助けて明王朝の建国を果たした伝説的な将軍で、その勇気、進軍の速さ、そして無敗の記録が称賛されています。",
      "lo": "ນາຍ​ພົນ​ເອກ​ຜູ້​ໜຶ່ງ​ທີ່​ໄດ້​ຊ່ວຍ​ໃຫ້​ຈັກກະພັດ Zhu Yuanzhang ​ໄດ້​ພົບ​ເຫັນ​ລາຊະວົງ​ໝິງ, ​ໄດ້​ສະ​ເຫຼີ​ມສະຫຼອງ​ຄວາມ​ກ້າຫານ, ຄວາມ​ໄວ​ໃນ​ການ​ເດີນ​ທັບ, ​ແລະ​ສະຖິຕິ​ທີ່​ບໍ່​ເສຍ​ໄຊ.",
      "th": "นายพลในตำนานผู้ช่วยจักรพรรดิ Zhu Yuanzhang ก่อตั้งราชวงศ์หมิง ได้รับการยกย่องในความกล้าหาญ ความเร็วในการเดินทัพ และสถิติไร้พ่าย",
      "ms": "Seorang jeneral legenda yang membantu Maharaja Zhu Yuanzhang menemui Dinasti Ming, diraikan kerana keberaniannya, kepantasan kawad kaki, dan rekod tanpa kalah."
    },
    "achievements": {
      "es": "Lideró campañas que recuperaron las fronteras del norte; honrado como duque de Kaiping por sus supremos logros militares.",
      "pt-BR": "Liderou campanhas que recuperaram as fronteiras do norte; homenageado como Duque de Kaiping por suas conquistas militares supremas.",
      "de": "Leitete Kampagnen zur Wiederherstellung der nördlichen Grenzen; für seine herausragenden militärischen Leistungen als Herzog von Kaiping geehrt.",
      "fr": "Mené des campagnes qui ont récupéré les frontières du nord ; honoré comme duc de Kaiping pour ses réalisations militaires suprêmes.",
      "ru": "Возглавил кампании по восстановлению северных границ; удостоен звания герцога Кайпина за высшие военные достижения.",
      "ko": "북부 국경을 복구하는 캠페인을 주도했습니다. 최고의 군사적 업적을 인정받아 개평공(Kaiping Duke)으로 추대됩니다.",
      "ja": "北の国境を取り戻すキャンペーンを主導した。最高の軍事的功績により開平公爵として表彰される。",
      "lo": "ນໍາພາຂະບວນການທີ່ຟື້ນຟູຊາຍແດນທາງເຫນືອ; ເປັນກຽດເປັນ Duke of Kaiping ສໍາລັບຜົນສໍາເລັດທາງທະຫານສູງສຸດຂອງລາວ.",
      "th": "นำการรณรงค์ฟื้นฟูเขตแดนทางตอนเหนือ ได้รับเกียรติให้เป็นดยุคแห่งไคปิงจากความสำเร็จทางการทหารสูงสุดของเขา",
      "ms": "Mengetuai kempen yang memulihkan sempadan utara; diberi penghormatan sebagai Duke of Kaiping atas pencapaian ketenteraan tertingginya."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "武则天",
    "pinyin": "Wǔ Zé Tiān",
    "dynasty": "Tang/Zhou Dynasty",
    "era": "624–705 AD",
    "description": "The only official female Emperor in Chinese history. She rose from a court lady to run the empire for over 40 years with high intelligence.",
    "achievement": "Founded her own Zhou Dynasty, reformed the imperial exam to promote talent, and expanded the borders of the Tang empire.",
    "relatedChars": [
      "强",
      "威",
      "明",
      "智",
      "天"
    ],
    "descriptions": {
      "es": "La única mujer emperadora oficial en la historia de China. Pasó de ser una dama de la corte a dirigir el imperio durante más de 40 años con gran inteligencia.",
      "pt-BR": "A única mulher imperadora oficial na história chinesa. Ela passou de uma dama da corte para governar o império por mais de 40 anos com grande inteligência.",
      "de": "Die einzige offizielle Kaiserin in der chinesischen Geschichte. Sie stieg von einer Hofdame auf und leitete über 40 Jahre lang mit hoher Intelligenz das Reich.",
      "fr": "La seule femme empereur officielle de l’histoire chinoise. Elle est passée du statut de dame de cour à celle de diriger l'empire pendant plus de 40 ans avec une grande intelligence.",
      "ru": "Единственная официальная женщина-император в истории Китая. Она выросла из придворной дамы и управляла империей более 40 лет, обладая высоким интеллектом.",
      "ko": "중국 역사상 유일한 공식 여성 황제. 그녀는 궁녀에서 일어나 높은 지능으로 40년 넘게 제국을 통치했습니다.",
      "ja": "中国史上唯一の正式な女性皇帝。彼女は女官から出世し、高い知性で40年以上帝国を運営してきた。",
      "lo": "​ເຈົ້າ​ຈັກ​ກະ​ພັດ​ແມ່​ຍິງ​ພຽງ​ອົງ​ດຽວ​ໃນ​ປະ​ຫວັດ​ສາດ​ຈີນ. ນາງ​ໄດ້​ຂຶ້ນ​ຈາກ​ຕຳ​ແໜ່ງ​ນາງ​ສາວ​ສານ​ເພື່ອ​ດຳ​ເນີນ​ການ​ປົກຄອງ​ຈັກກະພັດ​ເປັນ​ເວລາ 40 ກວ່າ​ປີ​ດ້ວຍ​ສະຕິ​ປັນຍາ​ສູງ.",
      "th": "จักรพรรดิหญิงอย่างเป็นทางการเพียงคนเดียวในประวัติศาสตร์จีน เธอเติบโตจากนางในราชสำนักมาบริหารอาณาจักรมานานกว่า 40 ปีด้วยสติปัญญาอันสูงส่ง",
      "ms": "Satu-satunya Maharaja wanita rasmi dalam sejarah China. Dia bangkit daripada seorang wanita istana untuk menjalankan empayar selama lebih 40 tahun dengan kecerdasan tinggi."
    },
    "achievements": {
      "es": "Fundó su propia dinastía Zhou, reformó el examen imperial para promover el talento y amplió las fronteras del imperio Tang.",
      "pt-BR": "Fundou sua própria dinastia Zhou, reformou o exame imperial para promover talentos e expandiu as fronteiras do império Tang.",
      "de": "Sie gründete ihre eigene Zhou-Dynastie, reformierte die kaiserliche Prüfung zur Förderung von Talenten und erweiterte die Grenzen des Tang-Reiches.",
      "fr": "Elle a fondé sa propre dynastie Zhou, réformé l'examen impérial pour promouvoir les talents et élargi les frontières de l'empire Tang.",
      "ru": "Основала собственную династию Чжоу, реформировала имперский экзамен для поощрения талантов и расширила границы империи Тан.",
      "ko": "자신의 주 왕조를 건국하고, 인재를 양성하기 위해 과거를 개혁했으며, 당 제국의 국경을 확장했습니다.",
      "ja": "独自の周王朝を建国し、才能を促進するために科挙を改革し、唐帝国の国境を拡大しました。",
      "lo": "​ໄດ້​ສ້າງ​ຕັ້ງ​ລາຊະວົງ​ໂຈ່​ວຂອງ​ຕົນ, ປະຕິ​ຮູບ​ການ​ສອບ​ເສັງ​ຈັກກະພັດ​ເພື່ອ​ຊຸກຍູ້​ຄວາມ​ສາມາດ, ​ແລະ​ຂະຫຍາຍ​ເຂດ​ຊາຍ​ແດນ​ຂອງ​ຈັກກະພັດ​ຖາງ.",
      "th": "ก่อตั้งราชวงศ์โจวของเธอเอง ปฏิรูปการสอบของจักรวรรดิเพื่อส่งเสริมความสามารถพิเศษ และขยายขอบเขตของอาณาจักรถัง",
      "ms": "Mengasaskan Dinasti Zhou sendiri, memperbaharui peperiksaan empayar untuk mempromosikan bakat, dan meluaskan sempadan empayar Tang."
    },
    "dynasties": {
      "es": "Dinastía Tang/Zhou",
      "pt-BR": "Dinastia Tang/Zhou",
      "de": "Tang/Zhou-Dynastie",
      "fr": "Dynastie Tang/Zhou",
      "ru": "Династия Тан/Чжоу",
      "ko": "당나라/주나라",
      "ja": "唐・周時代",
      "lo": "ລາຊະວົງ Tang/Zhou",
      "th": "ราชวงศ์ถัง/โจว",
      "ms": "Dinasti Tang/Zhou"
    }
  },
  {
    "name": "乔吉",
    "pinyin": "Qiáo Jǐ",
    "dynasty": "Yuan Dynasty",
    "era": "1280–1348 AD",
    "description": "A prominent Yuan Dynasty dramatist and poet, famous for his lyrical songs and Zaju dramas celebrating romantic landscapes.",
    "achievement": "Wrote popular dramas and over 200 lyric songs (Sanqu), shaping the artistic style of Yuan dynasty theater.",
    "relatedChars": [
      "文",
      "艺",
      "诗",
      "逸",
      "美"
    ],
    "descriptions": {
      "es": "Destacado dramaturgo y poeta de la dinastía Yuan, famoso por sus canciones líricas y dramas Zaju que celebran paisajes románticos.",
      "pt-BR": "Um proeminente dramaturgo e poeta da Dinastia Yuan, famoso por suas canções líricas e dramas Zaju que celebram paisagens românticas.",
      "de": "Ein prominenter Dramatiker und Dichter der Yuan-Dynastie, berühmt für seine lyrischen Lieder und Zaju-Dramen, in denen romantische Landschaften gefeiert werden.",
      "fr": "Dramaturge et poète éminent de la dynastie Yuan, célèbre pour ses chansons lyriques et ses drames Zaju célébrant les paysages romantiques.",
      "ru": "Выдающийся драматург и поэт династии Юань, известный своими лирическими песнями и драмами Дзадзю, прославляющими романтические пейзажи.",
      "ko": "원나라의 저명한 극작가이자 시인으로, 서정적인 노래와 낭만적인 풍경을 찬양하는 자주극으로 유명합니다.",
      "ja": "元代の著名な劇作家および詩人であり、叙情的な歌やロマンチックな風景を讃える座州劇で有名です。",
      "lo": "ນັກສະແດງລະຄອນແລະນັກກະວີທີ່ມີຊື່ສຽງຂອງລາຊະວົງຢວນ, ມີຊື່ສຽງໂດ່ງດັງຈາກບົດເພງຂອງລາວ ແລະລະຄອນເພງ Zaju ທີ່ສະເຫຼີມສະຫຼອງພູມສັນຖານທີ່ໂຣແມນຕິກ.",
      "th": "นักเขียนบทละครและกวีชื่อดังแห่งราชวงศ์หยวน มีชื่อเสียงจากบทเพลงและละคร Zaju ที่เฉลิมฉลองให้กับทิวทัศน์อันแสนโรแมนติก",
      "ms": "Seorang dramatis dan penyair terkenal Dinasti Yuan, terkenal dengan lagu liriknya dan drama Zaju yang meraikan landskap romantis."
    },
    "achievements": {
      "es": "Escribió dramas populares y más de 200 canciones líricas (Sanqu), dando forma al estilo artístico del teatro de la dinastía Yuan.",
      "pt-BR": "Escreveu dramas populares e mais de 200 canções líricas (Sanqu), moldando o estilo artístico do teatro da dinastia Yuan.",
      "de": "Er schrieb populäre Dramen und über 200 lyrische Lieder (Sanqu) und prägte damit den künstlerischen Stil des Theaters der Yuan-Dynastie.",
      "fr": "A écrit des drames populaires et plus de 200 chansons lyriques (Sanqu), façonnant le style artistique du théâtre de la dynastie Yuan.",
      "ru": "Написал популярные драмы и более 200 лирических песен («Саньцюй»), сформировавшие художественный стиль театра династии Юань.",
      "ko": "인기 드라마와 200여 곡의 서정가(Sanqu)를 작곡하여 원나라 연극의 예술 스타일을 형성했습니다.",
      "ja": "人気ドラマと 200 を超える抒情歌（三曲）を書き、元代の演劇の芸術スタイルを形成しました。",
      "lo": "​ໄດ້​ຂຽນ​ບົດ​ລະຄອນ​ທີ່​ມີ​ຄວາມ​ນິຍົມ ​ແລະ 200 ກວ່າ​ບົດ​ເພງ (Sanqu), ​ໄດ້​ສ້າງ​ຮູບ​ແບບ​ສິລະ​ປະ​ຂອງ​ໂຮງ​ລະຄອນ​ລາຊະວົງ​ຢວນ.",
      "th": "เขียนบทละครยอดนิยมและบทเพลงกว่า 200 เพลง (Sanqu) ซึ่งกำหนดรูปแบบทางศิลปะของโรงละครราชวงศ์หยวน",
      "ms": "Menulis drama popular dan lebih 200 lagu lirik (Sanqu), membentuk gaya artistik teater dinasti Yuan."
    },
    "dynasties": {
      "es": "Dinastía Yuan",
      "pt-BR": "Dinastia Yuan",
      "de": "Yuan-Dynastie",
      "fr": "Dynastie Yuan",
      "ru": "Династия Юань",
      "ko": "원나라",
      "ja": "元朝",
      "lo": "ລາຊະວົງຢວນ",
      "th": "ราชวงศ์หยวน",
      "ms": "Dinasti Yuan"
    }
  },
  {
    "name": "贺知章",
    "pinyin": "Hè Zhī Zhāng",
    "dynasty": "Tang Dynasty",
    "era": "659–744 AD",
    "description": "A beloved Tang Dynasty poet and calligrapher, one of the 'Eight Immortals of the Wine Cup,' famous for his romantic and free-spirited nature.",
    "achievement": "Wrote the famous poem 'Return to My Homeland' (回乡偶书) and discovered the talent of Li Bai, calling him a 'banished immortal.'",
    "relatedChars": [
      "诗",
      "逸",
      "和",
      "醉",
      "真"
    ],
    "descriptions": {
      "es": "Un querido poeta y calígrafo de la dinastía Tang, uno de los 'Ocho Inmortales de la Copa del Vino', famoso por su naturaleza romántica y de espíritu libre.",
      "pt-BR": "Um querido poeta e calígrafo da Dinastia Tang, um dos 'Oito Imortais da Taça de Vinho', famoso por sua natureza romântica e de espírito livre.",
      "de": "Ein beliebter Dichter und Kalligraph aus der Tang-Dynastie, einer der „Acht Unsterblichen des Weinpokals“, berühmt für seine romantische und freigeistige Art.",
      "fr": "Poète et calligraphe bien-aimé de la dynastie Tang, l'un des « Huit Immortels de la Coupe du Vin », célèbre pour sa nature romantique et libre d'esprit.",
      "ru": "Любимый поэт и каллиграф династии Тан, один из «восьми бессмертных кубка вина», известный своей романтической и свободолюбивой натурой.",
      "ko": "사랑받는 당나라 시인이자 서예가이자 '주잔팔선인' 중 한 명으로, 낭만적이고 자유분방한 성격으로 유명합니다.",
      "ja": "唐代の人々に愛された詩人兼書家であり、ロマンチックで自由な性格で有名な「酒杯八仙」の一人。",
      "lo": "ນັກກະວີແລະນັກຂຽນຕົວຂຽນທີ່ຮັກແພງຂອງລາຊະວົງຖາງ Tang, ຫນຶ່ງໃນ 'ແປດອະມະຕະຂອງຈອກເຫຼົ້າແວງ', ມີຊື່ສຽງຍ້ອນທໍາມະຊາດໂລແມນຕິກແລະບໍ່ມີວິນຍານຂອງລາວ.",
      "th": "กวีและนักอักษรวิจิตรผู้เป็นที่รักของราชวงศ์ถัง หนึ่งใน 'แปดอมตะแห่งถ้วยไวน์' มีชื่อเสียงในด้านความโรแมนติกและจิตวิญญาณอิสระ",
      "ms": "Seorang penyair dan penulis kaligrafi Dinasti Tang yang dikasihi, salah seorang daripada 'Lapan Abadi Piala Wain,' yang terkenal dengan sifat romantis dan bebasnya."
    },
    "achievements": {
      "es": "Escribió el famoso poema 'Regreso a mi patria' (回乡偶书) y descubrió el talento de Li Bai, llamándolo 'inmortal desterrado'.",
      "pt-BR": "Escreveu o famoso poema 'Return to My Homeland' (回乡偶书) e descobriu o talento de Li Bai, chamando-o de 'imortal banido'.",
      "de": "Er schrieb das berühmte Gedicht „Rückkehr in meine Heimat“ (回乡偶书) und entdeckte das Talent von Li Bai, indem er ihn einen „verbannten Unsterblichen“ nannte.",
      "fr": "Il a écrit le célèbre poème « Retour à ma patrie » (回乡偶书) et découvert le talent de Li Bai, le qualifiant d'« immortel banni ».",
      "ru": "Написал знаменитое стихотворение «Возвращение на родину» (回乡偶书) и открыл талант Ли Бая, назвав его «изгнанным бессмертным».",
      "ko": "유명한 시 '回乡偶书'를 지었고 이백의 재능을 발견하여 그를 '추방된 선인'이라고 불렀습니다.",
      "ja": "有名な詩「回乡偶书」を書き、李白の才能を見出し、彼を「追放された仙人」と呼んだ。",
      "lo": "ຂຽນບົດກະວີທີ່ມີຊື່ສຽງ 'ກັບຄືນສູ່ບ້ານເກີດເມືອງນອນຂອງຂ້ອຍ' (回乡偶书) ແລະຄົ້ນພົບພອນສະຫວັນຂອງ Li Bai, ເອີ້ນລາວວ່າເປັນ \"ອະມະຕະທີ່ຖືກຫ້າມ.\"",
      "th": "เขียนบทกวีชื่อดัง 'Return to My Homeland' (回乡偶书) และค้นพบพรสวรรค์ของ Li Bai โดยเรียกเขาว่า 'อมตะที่ถูกเนรเทศ'",
      "ms": "Menulis puisi terkenal 'Kembali ke Tanah Airku' (回乡偶书) dan menemui bakat Li Bai, memanggilnya 'abadi yang dibuang.'"
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "赖布衣",
    "pinyin": "Lài Bù Yī",
    "dynasty": "Song Dynasty",
    "era": "1101–1126 AD",
    "description": "A legendary Song Dynasty feng shui master and geographer, whose predictions and geographical writings made him a legendary cultural figure.",
    "achievement": "Authored early geomancy texts; celebrated in folklore as a sage who protected towns and guided agricultural irrigation.",
    "relatedChars": [
      "智",
      "明",
      "奇",
      "通",
      "和"
    ],
    "descriptions": {
      "es": "Un legendario maestro de feng shui y geógrafo de la dinastía Song, cuyas predicciones y escritos geográficos lo convirtieron en una figura cultural legendaria.",
      "pt-BR": "Um lendário mestre e geógrafo de feng shui da Dinastia Song, cujas previsões e escritos geográficos fizeram dele uma figura cultural lendária.",
      "de": "Ein legendärer Feng-Shui-Meister und Geograph der Song-Dynastie, dessen Vorhersagen und geografische Schriften ihn zu einer legendären Kulturfigur machten.",
      "fr": "Maître légendaire du feng shui et géographe de la dynastie Song, dont les prédictions et les écrits géographiques ont fait de lui une figure culturelle légendaire.",
      "ru": "Легендарный мастер фэн-шуй и географ времен династии Сун, чьи предсказания и географические сочинения сделали его легендарным деятелем культуры.",
      "ko": "전설적인 송나라 풍수 대가이자 지리학자로, 그의 예언과 지리 저작으로 인해 그는 전설적인 문화 인물이 되었습니다.",
      "ja": "宋代の伝説的な風水師兼地理学者であり、その予言と地理的著作により伝説的な文化人となった。",
      "lo": "ນາຍຊ່າງ ແລະ ນັກພູມສາດໃນສະໄໝລາຊະວົງຊົ້ງທີ່ມີຊື່ສຽງໂດ່ງດັງ, ເຊິ່ງການຄາດເດົາ ແລະ ການຂຽນທາງພູມສາດເຮັດໃຫ້ລາວກາຍເປັນຮູບການວັດທະນະທຳທີ່ເປັນນິທານ.",
      "th": "ปรมาจารย์และนักภูมิศาสตร์แห่งราชวงศ์ซ่งในตำนาน ผู้ซึ่งคำทำนายและงานเขียนทางภูมิศาสตร์ทำให้เขากลายเป็นบุคคลสำคัญทางวัฒนธรรมในตำนาน",
      "ms": "Seorang ahli feng shui legenda Dinasti Song dan ahli geografi, yang ramalan dan tulisan geografinya menjadikannya seorang tokoh budaya legenda."
    },
    "achievements": {
      "es": "Fue autor de los primeros textos de geomancia; Celebrado en el folclore como un sabio que protegía las ciudades y guiaba el riego agrícola.",
      "pt-BR": "Autor dos primeiros textos de geomancia; celebrado no folclore como um sábio que protegia cidades e orientava a irrigação agrícola.",
      "de": "Verfasser früher Geomantietexte; In der Folklore wird er als Weiser gefeiert, der Städte beschützte und die landwirtschaftliche Bewässerung leitete.",
      "fr": "Auteur des premiers textes de géomancie ; célébré dans le folklore comme un sage qui protégeait les villes et guidait l'irrigation agricole.",
      "ru": "Автор ранних текстов по геомантии; в фольклоре прославляется как мудрец, защищавший города и управлявший сельскохозяйственным орошением.",
      "ko": "초기 풍수지리학 문서 저작; 민속에서는 마을을 보호하고 농업 관개를 인도한 현자로 기념됩니다.",
      "ja": "初期のジオマンシーのテキストを執筆。民間伝承では町を守り、農業灌漑を指導した賢者として称賛されています。",
      "lo": "ຂຽນບົດເລື່ອງ geomancy ຕົ້ນ; ສະເຫຼີມສະຫຼອງໃນນິທານພື້ນເມືອງເປັນນັກປັນຍາຊົນຜູ້ທີ່ປົກປ້ອງບັນດາຕົວເມືອງ ແລະນໍາພາຊົນລະປະທານກະສິກໍາ.",
      "th": "ประพันธ์ตำรา geomancy ยุคแรก; ได้รับการยกย่องในนิทานพื้นบ้านว่าเป็นปราชญ์ที่ปกป้องเมืองและชี้นำการชลประทานทางการเกษตร",
      "ms": "Mengarang teks geomansi awal; diraikan dalam cerita rakyat sebagai seorang bijak yang melindungi bandar dan membimbing pengairan pertanian."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "龚自珍",
    "pinyin": "Gōng Zì Zhēn",
    "dynasty": "Qing Dynasty",
    "era": "1792–1841 AD",
    "description": "A prominent Qing Dynasty reformer, thinker, and poet whose poetry criticized social decline and advocated for national reform.",
    "achievement": "Wrote the 'Jihai Poems' (己亥杂诗), famously calling for heaven to send down new talents to reform the empire.",
    "relatedChars": [
      "诗",
      "志",
      "新",
      "才",
      "勇"
    ],
    "descriptions": {
      "es": "Un destacado reformador, pensador y poeta de la dinastía Qing cuya poesía criticó el declive social y abogó por la reforma nacional.",
      "pt-BR": "Um proeminente reformador, pensador e poeta da Dinastia Qing, cuja poesia criticava o declínio social e defendia a reforma nacional.",
      "de": "Ein prominenter Reformer, Denker und Dichter der Qing-Dynastie, dessen Gedichte den sozialen Niedergang kritisierten und sich für nationale Reformen einsetzten.",
      "fr": "Un éminent réformateur, penseur et poète de la dynastie Qing dont la poésie critiquait le déclin social et plaidait en faveur d'une réforme nationale.",
      "ru": "Выдающийся реформатор, мыслитель и поэт династии Цин, чья поэзия критиковала социальный упадок и выступала за национальные реформы.",
      "ko": "청나라의 저명한 개혁가이자 사상가, 시인으로, 시를 통해 사회적 쇠퇴를 비판하고 국가 개혁을 옹호했습니다.",
      "ja": "清朝の著名な改革者、思想家、詩人であり、その詩は社会の衰退を批判し、国家改革を提唱した。",
      "lo": "​ເປັນ​ນັກ​ປະຕິ​ຮູບ​ລາຊະວົງ​ຊິງ​ທີ່​ມີ​ຊື່​ສຽງ, ​ເປັນ​ນັກ​ຄິດ, ​ແລະ​ນັກ​ກະວີ​ທີ່​ບົດ​ກະວີ​ວິພາກ​ວິຈານ​ສັງຄົມ​ຫຼຸດ​ລົງ ​ແລະ​ສະໜັບສະໜູນ​ການ​ປະຕິ​ຮູບ​ປະ​ເທດ​ຊາດ.",
      "th": "นักปฏิรูป นักคิด และกวีผู้มีชื่อเสียงแห่งราชวงศ์ชิง ซึ่งบทกวีวิพากษ์วิจารณ์ความเสื่อมถอยทางสังคมและสนับสนุนการปฏิรูปประเทศ",
      "ms": "Seorang pembaharu, pemikir, dan penyair terkenal Dinasti Qing yang puisinya mengkritik kemerosotan sosial dan menganjurkan pembaharuan negara."
    },
    "achievements": {
      "es": "Escribió los 'Poemas Jihai' (己亥杂诗), famosos en los que pedía al cielo que enviara nuevos talentos para reformar el imperio.",
      "pt-BR": "Escreveu os 'Poemas Jihai' (己亥杂诗), notoriamente apelando ao céu para enviar novos talentos para reformar o império.",
      "de": "Schrieb die „Jihai-Gedichte“ (己亥杂诗), in denen er den Himmel aufforderte, neue Talente herabzuschicken, um das Reich zu reformieren.",
      "fr": "A écrit les « Poèmes Jihai » (己亥杂诗), appelant le ciel à envoyer de nouveaux talents pour réformer l'empire.",
      "ru": "Написал «Стихи Дзихай» (己亥杂诗), в которых, как известно, призывал небеса ниспослать новые таланты для реформирования империи.",
      "ko": "'계해시(己亥杂诗)'를 지었는데, 하늘이 새로운 인재를 보내 제국을 개혁할 것을 호소한 것으로 유명합니다.",
      "ja": "帝国を改革するために新たな才能を天に送るよう呼びかけたことで有名な「己亥杂诗」を書いた。",
      "lo": "​ໄດ້​ຂຽນ​ບົດ​ກະວີ​ຈີ​ໄຫ (己亥杂诗), ມີ​ຊື່​ສຽງ​ຮ້ອງ​ຂໍ​ໃຫ້​ສະ​ຫວັນ​ສົ່ງ​ພອນ​ສະຫວັນ​ໃໝ່​ລົງ​ມາ​ປະຕິ​ຮູບ​ຈັກກະພັດ.",
      "th": "เขียน 'บทกวีจีไห่' (己亥杂诗) ซึ่งมีชื่อเสียงเรียกร้องให้สวรรค์ส่งพรสวรรค์ใหม่ๆ มาปฏิรูปจักรวรรดิ",
      "ms": "Menulis 'Puisi Jihai' (己亥杂诗), yang terkenal menyeru syurga untuk menurunkan bakat baru untuk mereformasi empayar."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "文天祥",
    "pinyin": "Wén Tiān Xiáng",
    "dynasty": "Song Dynasty",
    "era": "1236–1283 AD",
    "description": "A revered prime minister and general of the late Song Dynasty. He refused to surrender to the Mongol empire, preferring death to preserve his integrity.",
    "achievement": "Wrote the classic poem 'Song of Righteousness' (正气歌), which remains China's ultimate symbol of national loyalty and moral integrity.",
    "relatedChars": [
      "忠",
      "烈",
      "正",
      "义",
      "坚"
    ],
    "descriptions": {
      "es": "Un venerado primer ministro y general de finales de la dinastía Song. Se negó a rendirse al imperio mongol y prefirió la muerte para preservar su integridad.",
      "pt-BR": "Um reverenciado primeiro-ministro e general do final da Dinastia Song. Recusou-se a render-se ao império mongol, preferindo a morte para preservar a sua integridade.",
      "de": "Ein verehrter Premierminister und General der späten Song-Dynastie. Er weigerte sich, sich dem mongolischen Reich zu ergeben und zog den Tod vor, um seine Integrität zu bewahren.",
      "fr": "Premier ministre et général vénéré de la fin de la dynastie Song. Il refusa de se rendre à l'empire mongol, préférant la mort pour préserver son intégrité.",
      "ru": "Почитаемый премьер-министр и генерал поздней династии Сун. Он отказался сдаться Монгольской империи, предпочитая смерть сохранению своей целостности.",
      "ko": "송나라 말기의 존경받는 재상이자 장군. 그는 몽골 제국에 항복하기를 거부했고, 자신의 온전함을 지키기 위해 죽음을 택했습니다.",
      "ja": "宋代末期の尊敬される宰相および将軍。彼はモンゴル帝国への降伏を拒否し、誠実さを保つために死を選んだ。",
      "lo": "ເປັນນາຍົກລັດຖະມົນຕີທີ່ເຄົາລົບນັບຖື ແລະເປັນນາຍພົນຂອງລາຊະວົງຊົ້ງ. ລາວປະຕິເສດທີ່ຈະຍອມຈໍານົນຕໍ່ອານາຈັກມົງໂກນ, ຕ້ອງການຄວາມຕາຍເພື່ອຮັກສາຄວາມຊື່ສັດຂອງລາວ.",
      "th": "นายกรัฐมนตรีที่เคารพนับถือและนายพลแห่งราชวงศ์ซ่งตอนปลาย เขาปฏิเสธที่จะยอมจำนนต่อจักรวรรดิมองโกล โดยเลือกที่จะตายเพื่อรักษาความสมบูรณ์ของเขา",
      "ms": "Seorang perdana menteri dan jeneral mendiang Dinasti Song. Dia enggan menyerah kepada empayar Mongol, lebih suka kematian untuk memelihara integritinya."
    },
    "achievements": {
      "es": "Escribió el poema clásico 'Canción de justicia' (正气歌), que sigue siendo el máximo símbolo de lealtad nacional e integridad moral de China.",
      "pt-BR": "Escreveu o poema clássico 'Canção da Justiça' (正气歌), que continua a ser o símbolo máximo da lealdade nacional e da integridade moral da China.",
      "de": "Schrieb das klassische Gedicht „Lied der Gerechtigkeit“ (正气歌), das nach wie vor Chinas ultimatives Symbol für nationale Loyalität und moralische Integrität bleibt.",
      "fr": "A écrit le poème classique « Chanson de la justice » (正气歌), qui reste le symbole ultime de la loyauté nationale et de l'intégrité morale de la Chine.",
      "ru": "Написал классическое стихотворение «Песнь праведности» (正气歌), которое остается главным символом национальной преданности и моральной целостности Китая.",
      "ko": "중국의 국가적 충성심과 도덕적 고결함을 상징하는 고전시 '정의가(正气歌)'를 썼습니다.",
      "ja": "古典的な詩「正气歌」を書き、今でも中国の国家忠誠心と道徳的誠実さの究極の象徴となっています。",
      "lo": "ໄດ້​ຂຽນ​ບົດ​ກະວີ​ຄລາ​ສ​ສິກ 'ເພງ​ແຫ່ງ​ຄວາມ​ຊອບ​ທຳ' (正气歌), ເຊິ່ງ​ຍັງ​ຄົງ​ເປັນ​ສັນ​ຍາ​ລັກ​ອັນ​ສູງ​ສຸດ​ຂອງ​ຈີນ​ກ່ຽວ​ກັບ​ຄວາມ​ສັດ​ຊື່​ຕໍ່​ຊາດ ແລະ​ສິນ​ທຳ.",
      "th": "เขียนบทกวีคลาสสิก 'บทเพลงแห่งความชอบธรรม' (正气歌) ซึ่งยังคงเป็นสัญลักษณ์ของความภักดีและความซื่อสัตย์สุจริตของชาติขั้นสูงสุดของจีน",
      "ms": "Menulis puisi klasik 'Song of Righteousness' (正气歌), yang kekal sebagai simbol utama kesetiaan negara dan integriti moral China."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "庞统",
    "pinyin": "Páng Tǒng",
    "dynasty": "Three Kingdoms",
    "era": "179–214 AD",
    "description": "A brilliant military strategist of Shu Han during the Three Kingdoms period. Known as the 'Fledgling Phoenix' (凤雏), he matched Zhuge Liang in intellect.",
    "achievement": "Served as a key military advisor to Liu Bei, designing strategies to conquer Sichuan and establish the Shu Han state.",
    "relatedChars": [
      "智",
      "谋",
      "才",
      "奇",
      "捷"
    ],
    "descriptions": {
      "es": "Un brillante estratega militar de Shu Han durante el período de los Tres Reinos. Conocido como el 'Fénix novato' (凤雏), igualaba a Zhuge Liang en intelecto.",
      "pt-BR": "Um brilhante estrategista militar de Shu Han durante o período dos Três Reinos. Conhecido como 'Fledgling Phoenix' (凤雏), ele se igualou a Zhuge Liang em intelecto.",
      "de": "Ein brillanter Militärstratege von Shu Han während der Zeit der Drei Königreiche. Bekannt als der „junge Phönix“ (凤雏), war er intellektuell so ebenbürtig wie Zhuge Liang.",
      "fr": "Un brillant stratège militaire de Shu Han pendant la période des Trois Royaumes. Connu sous le nom de « Phénix naissant » (凤雏), il égalait Zhuge Liang en termes d'intellect.",
      "ru": "Блестящий военный стратег Шу Ханя периода Троецарствия. Известный как «Юный Феникс» (凤雏), он соответствовал Чжугэ Ляну по интеллекту.",
      "ko": "삼국시대 촉한의 뛰어난 군사 전략가. '신생 봉황'(凤雏)으로 알려진 그는 지능 면에서 제갈량과 맞먹었습니다.",
      "ja": "三国時代の蜀漢の天才軍師。 「駆け出しのフェニックス（凤雏）」として知られる彼は、知性において諸葛亮に匹敵しました。",
      "lo": "ນັກ​ຍຸດ​ທະ​ສາດ​ການ​ທະ​ຫານ​ທີ່​ສະ​ຫຼາດ​ຂອງ Shu Han ໃນ​ໄລ​ຍະ​ສາມ​ອາ​ນາ​ຈັກ​. ເປັນທີ່ຮູ້ຈັກໃນນາມ 'Fledgling Phoenix' (凤雏), ລາວຈັບຄູ່ Zhuge Liang ໃນປັນຍາ.",
      "th": "นักยุทธศาสตร์ทางทหารที่เก่งกาจของ Shu Han ในสมัยสามก๊ก รู้จักกันในชื่อ 'นกฟีนิกซ์ลูกนก' (凤雏) เขาเทียบได้กับจูกัดเหลียงในด้านสติปัญญา",
      "ms": "Seorang ahli strategi ketenteraan Shu Han yang cemerlang semasa zaman Tiga Kerajaan. Dikenali sebagai 'Fledgling Phoenix' (凤雏), dia memadankan Zhuge Liang dari segi intelek."
    },
    "achievements": {
      "es": "Se desempeñó como asesor militar clave de Liu Bei, diseñando estrategias para conquistar Sichuan y establecer el estado Shu Han.",
      "pt-BR": "Serviu como conselheiro militar importante de Liu Bei, projetando estratégias para conquistar Sichuan e estabelecer o estado de Shu Han.",
      "de": "Diente als wichtiger Militärberater von Liu Bei und entwarf Strategien zur Eroberung Sichuans und zur Gründung des Shu-Han-Staates.",
      "fr": "A été un conseiller militaire clé de Liu Bei, concevant des stratégies pour conquérir le Sichuan et établir l'État de Shu Han.",
      "ru": "Служил ключевым военным советником Лю Бэя, разрабатывая стратегию завоевания Сычуани и создания государства Шу Хань.",
      "ko": "유비의 핵심 군사 고문으로 일하면서 쓰촨성을 정복하고 촉한 국가를 세우기 위한 전략을 설계했습니다.",
      "ja": "劉備の重要な軍事顧問として四川を征服し蜀漢国家を樹立する戦略を立案した。",
      "lo": "​ເປັນ​ທີ່​ປຶກສາ​ດ້ານ​ການ​ທະຫານ​ທີ່​ສຳຄັນ​ຂອງ​ທ່ານ Liu Bei, ​ໄດ້​ອອກ​ແບບ​ຍຸດ​ທະ​ສາດ​ເພື່ອ​ເອົາ​ຊະ​ນະ​ແຂວງ Sichuan ​ແລະ ສ້າງ​ຕັ້ງ​ລັດ Shu Han.",
      "th": "ทำหน้าที่เป็นที่ปรึกษาทางทหารคนสำคัญของ Liu Bei ออกแบบกลยุทธ์ในการพิชิตเสฉวนและสถาปนารัฐซู่ฮั่น",
      "ms": "Berkhidmat sebagai penasihat tentera utama kepada Liu Bei, merancang strategi untuk menakluki Sichuan dan menubuhkan negara Shu Han."
    },
    "dynasties": {
      "es": "Tres Reinos",
      "pt-BR": "Três Reinos",
      "de": "Drei Königreiche",
      "fr": "Trois Royaumes",
      "ru": "Троецарствие",
      "ko": "삼국지",
      "ja": "三国志",
      "lo": "ສາມອານາຈັກ",
      "th": "สามก๊ก",
      "ms": "Tiga Kerajaan"
    }
  },
  {
    "name": "樊哙",
    "pinyin": "Fán Kuài",
    "dynasty": "Han Dynasty",
    "era": "242–189 BC",
    "description": "A brave and powerful general who helped Liu Bang establish the Han Dynasty, famously saving Liu Bang's life during the Feast at Hong Gate.",
    "achievement": "Key military commander of early Han. Rescued the future Emperor from assassination through raw courage and quick thinking.",
    "relatedChars": [
      "勇",
      "猛",
      "忠",
      "烈",
      "刚"
    ],
    "descriptions": {
      "es": "Un general valiente y poderoso que ayudó a Liu Bang a establecer la dinastía Han, y le salvó la vida durante la Fiesta en la Puerta Hong.",
      "pt-BR": "Um general corajoso e poderoso que ajudou Liu Bang a estabelecer a Dinastia Han, salvando a vida de Liu Bang durante a Festa em Hong Gate.",
      "de": "Ein mutiger und mächtiger General, der Liu Bang beim Aufbau der Han-Dynastie half und bekanntermaßen Liu Bangs Leben während des Festes am Hong-Tor rettete.",
      "fr": "Un général courageux et puissant qui a aidé Liu Bang à établir la dynastie Han, sauvant notamment la vie de Liu Bang lors de la fête à la porte de Hong.",
      "ru": "Храбрый и могущественный генерал, который помог Лю Бангу основать династию Хань и, как известно, спас Лю Бангу жизнь во время пира у ворот Хун.",
      "ko": "Liu Bang이 한 왕조를 세울 수 있도록 도운 용감하고 강력한 장군으로, Hong Gate의 잔치에서 Liu Bang의 생명을 구한 것으로 유명합니다.",
      "ja": "勇敢で強力な将軍であり、劉邦による漢王朝の設立を支援し、紅門の宴の際に劉邦の命を救ったことで有名です。",
      "lo": "ນາຍ​ພົນ​ທີ່​ກ້າ​ຫານ​ແລະ​ມີ​ພະ​ລັງ​ທີ່​ໄດ້​ຊ່ວຍ​ໃຫ້ Liu Bang ສະ​ຖາ​ປະ​ນາ​ລາດ​ຊະ​ວົງ Han, ມີ​ຊື່​ສຽງ​ໄດ້​ຊ່ວຍ​ປະ​ຢັດ​ຊີ​ວິດ Liu Bang ໃນ​ໄລ​ຍະ​ງານ​ລ້ຽງ​ຢູ່​ປະ​ຕູ Hong.",
      "th": "นายพลผู้กล้าหาญและทรงพลังผู้ช่วยหลิวปังสถาปนาราชวงศ์ฮั่น มีชื่อเสียงโด่งดังในการช่วยชีวิตหลิวปังในช่วงงานเลี้ยงที่ประตูหง",
      "ms": "Seorang jeneral yang berani dan berkuasa yang membantu Liu Bang menubuhkan Dinasti Han, yang terkenal menyelamatkan nyawa Liu Bang semasa Perayaan di Hong Gate."
    },
    "achievements": {
      "es": "Comandante militar clave de los primeros tiempos Han. Rescató al futuro Emperador del asesinato a través de coraje puro y pensamiento rápido.",
      "pt-BR": "Comandante militar chave do início de Han. Resgatou o futuro Imperador do assassinato através de coragem pura e raciocínio rápido.",
      "de": "Wichtiger Militärbefehlshaber der frühen Han-Dynastie. Rettete den zukünftigen Kaiser durch rohen Mut und schnelles Denken vor einem Attentat.",
      "fr": "Commandant militaire clé du début des Han. A sauvé le futur empereur de l'assassinat grâce à son courage brut et à sa rapidité de réflexion.",
      "ru": "Ключевой военачальник ранней Хань. Спас будущего императора от убийства благодаря смелости и быстроте мышления.",
      "ko": "한초의 핵심군사령관. 순수한 용기와 빠른 사고로 미래의 황제를 암살로부터 구했습니다.",
      "ja": "漢初期の主要な武将。生々しい勇気と素早い思考により、将来の皇帝を暗殺から救い出した。",
      "lo": "ຜູ້​ບັນຊາ​ການ​ທະຫານ​ທີ່​ສຳຄັນ​ຂອງ​ຕົ້ນ​ຮັນ. Rescued Emperor ໃນ​ອະ​ນາ​ຄົດ​ຈາກ​ການ​ລອບ​ສັງຫານ​ໂດຍ​ຜ່ານ​ຄວາມ​ກ້າຫານ​ແລະ​ຄວາມ​ຄິດ​ໄວ.",
      "th": "ผู้บัญชาการทหารคนสำคัญของราชวงศ์ฮั่นยุคแรก ช่วยจักรพรรดิในอนาคตจากการลอบสังหารด้วยความกล้าหาญและการคิดที่รวดเร็ว",
      "ms": "Komander tentera utama Han awal. Menyelamatkan Maharaja masa depan daripada pembunuhan melalui keberanian mentah dan pemikiran cepat."
    },
    "dynasties": {
      "es": "Dinastía Han",
      "pt-BR": "Dinastia Han",
      "de": "Han-Dynastie",
      "fr": "Dynastie Han",
      "ru": "Династия Хань",
      "ko": "한나라",
      "ja": "漢の時代",
      "lo": "ລາຊະວົງ Han",
      "th": "ราชวงศ์ฮั่น",
      "ms": "Dinasti Han"
    }
  },
  {
    "name": "兰茂",
    "pinyin": "Lán Mào",
    "dynasty": "Ming Dynasty",
    "era": "1397–1470 AD",
    "description": "A famous scholar, herbalist, and botanist of Yunnan, who traveled to document medicinal plants and wrote regional dictionaries.",
    "achievement": "Authored the early pharmacological work 'Diannan Benca' (滇南本草), predating the Compendium of Materia Medica by a century.",
    "relatedChars": [
      "学",
      "博",
      "草",
      "林",
      "仁"
    ],
    "descriptions": {
      "es": "Famoso erudito, herbolario y botánico de Yunnan, que viajó para documentar plantas medicinales y escribió diccionarios regionales.",
      "pt-BR": "Um famoso estudioso, fitoterapeuta e botânico de Yunnan, que viajou para documentar plantas medicinais e escreveu dicionários regionais.",
      "de": "Ein berühmter Gelehrter, Kräuterkundler und Botaniker aus Yunnan, der reiste, um Heilpflanzen zu dokumentieren und regionale Wörterbücher verfasste.",
      "fr": "Célèbre érudit, herboriste et botaniste du Yunnan, qui a voyagé pour documenter les plantes médicinales et rédigé des dictionnaires régionaux.",
      "ru": "Известный учёный, травник и ботаник Юньнани, который путешествовал, документируя лекарственные растения, и писал региональные словари.",
      "ko": "약용 식물을 기록하기 위해 여행하고 지역 사전을 집필한 운남성의 유명한 학자, 약초학자, 식물학자입니다.",
      "ja": "雲南省の有名な学者、薬草学者、植物学者であり、薬用植物を記録するために旅をし、地域の辞書を執筆しました。",
      "lo": "ເປັນນັກວິຊາການທີ່ມີຊື່ສຽງ, ນັກສະໝຸນໄພ, ແລະນັກພຶກສາສາດຂອງແຂວງຢຸນນານ, ຜູ້ທີ່ໄດ້ເດີນທາງໄປຫາເອກະສານກ່ຽວກັບພືດທີ່ເປັນຢາ ແລະຂຽນວັດຈະນານຸກົມພາກພື້ນ.",
      "th": "นักวิชาการ นักสมุนไพร และนักพฤกษศาสตร์ชื่อดังแห่งยูนนาน เดินทางไปศึกษาเอกสารเกี่ยวกับพืชสมุนไพรและเขียนพจนานุกรมระดับภูมิภาค",
      "ms": "Seorang sarjana terkenal, pakar herba, dan ahli botani Yunnan, yang mengembara untuk mendokumentasikan tumbuhan ubatan dan menulis kamus serantau."
    },
    "achievements": {
      "es": "Fue autor del primer trabajo farmacológico 'Diannan Benca' (滇南本草), anterior al Compendio de Materia Médica en un siglo.",
      "pt-BR": "Foi o autor do primeiro trabalho farmacológico 'Diannan Benca' (滇南本草), anterior ao Compêndio da Matéria Médica em um século.",
      "de": "Verfasser des frühen pharmakologischen Werks „Dannan Benca“ (滇南本草), das ein Jahrhundert älter war als das Compendium of Materia Medica.",
      "fr": "Auteur du premier ouvrage pharmacologique «Diannan Benca» (滇南本草), antérieur d'un siècle au Compendium of Materia Medica.",
      "ru": "Автор ранней фармакологической работы «Дианнан Бенка» (滇南本草), написанной на столетие раньше «Сборника Материи Медика».",
      "ko": "Materia Medica 개요서보다 한 세기 앞선 초기 약리학 저서 'Diannan Benca'(滇南本草)를 저술했습니다.",
      "ja": "マテリアメディカ大要より 1 世紀も前の初期の薬理学的著作「滇南本草」を執筆。",
      "lo": "ຂຽນວຽກທາງຢາໃນຕົ້ນປີ 'Diannan Benca' (滇南本草), predating Compendium of Materia Medica ໂດຍຫນຶ່ງສະຕະວັດ.",
      "th": "ประพันธ์ผลงานทางเภสัชวิทยายุคแรก 'Diannan Benca' (滇南本草) ก่อนบทสรุปของ Materia Medica ภายในหนึ่งศตวรรษ",
      "ms": "Mengarang karya farmakologi awal 'Diannan Benca' (滇南本草), mendahului Compendium of Materia Medica oleh satu abad."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "殷仲堪",
    "pinyin": "Yīn Zhòng Kān",
    "dynasty": "Eastern Jin Dynasty",
    "era": "4th century AD",
    "description": "A prominent statesman and scholar-official during the Eastern Jin Dynasty, known for his moral character and literary administrative skill.",
    "achievement": "Served as Governor of Jingzhou, implementing benevolent reforms and leaving behind elegant philosophical writings.",
    "relatedChars": [
      "文",
      "德",
      "贤",
      "清",
      "正"
    ],
    "descriptions": {
      "es": "Un destacado estadista y erudito-funcionario durante la dinastía Jin del Este, conocido por su carácter moral y su habilidad administrativa literaria.",
      "pt-BR": "Um proeminente estadista e oficial acadêmico durante a Dinastia Jin Oriental, conhecido por seu caráter moral e habilidade administrativa literária.",
      "de": "Ein prominenter Staatsmann und gelehrter Beamter während der östlichen Jin-Dynastie, bekannt für seinen moralischen Charakter und sein literarisches Verwaltungsgeschick.",
      "fr": "Un éminent homme d'État et érudit officiel de la dynastie des Jin de l'Est, connu pour son caractère moral et ses compétences en matière d'administration littéraire.",
      "ru": "Видный государственный деятель и учёный-чиновник династии Восточная Цзинь, известный своими моральными качествами и литературно-управленческими навыками.",
      "ko": "동진(동진) 시대의 저명한 정치가이자 학자로, 도덕적 품성과 문학적 행정 능력으로 잘 알려져 있습니다.",
      "ja": "東晋時代の著名な政治家および学者・役人であり、その道徳的人格と文学的行政手腕で知られています。",
      "lo": "ລັດ​ຖະ​ມົນ​ຕີ​ທີ່​ມີ​ຊື່​ສຽງ​ແລະ​ນັກ​ວິ​ຊາ​ການ​ໃນ​ລະ​ຫວ່າງ​ພາກ​ຕາ​ເວັນ​ອອກ​ລາ​ຊະ​ວົງ Jin, ເປັນ​ທີ່​ຮູ້​ຈັກ​ສໍາ​ລັບ​ລັກ​ສະ​ນະ​ສິນ​ລະ​ທໍາ​ແລະ​ທັກ​ສະ​ການ​ບໍ​ລິ​ຫານ​ວັນ​ນະ​ຄະ​ດີ​.",
      "th": "รัฐบุรุษและนักวิชาการผู้มีชื่อเสียงในสมัยราชวงศ์จินตะวันออก มีชื่อเสียงในด้านศีลธรรมและทักษะการบริหารงานวรรณกรรม",
      "ms": "Seorang negarawan dan pegawai ulama terkemuka semasa Dinasti Jin Timur, terkenal dengan watak moral dan kemahiran pentadbiran sasteranya."
    },
    "achievements": {
      "es": "Se desempeñó como gobernador de Jingzhou, implementó reformas benévolas y dejó elegantes escritos filosóficos.",
      "pt-BR": "Serviu como governador de Jingzhou, implementando reformas benevolentes e deixando para trás elegantes escritos filosóficos.",
      "de": "Diente als Gouverneur von Jingzhou, führte wohlwollende Reformen durch und hinterließ elegante philosophische Schriften.",
      "fr": "A été gouverneur de Jingzhou, mettant en œuvre des réformes bienveillantes et laissant derrière lui d'élégants écrits philosophiques.",
      "ru": "Служил губернатором Цзинчжоу, осуществляя благотворительные реформы и оставив после себя изящные философские сочинения.",
      "ko": "형주(靈州) 태사를 역임하여 자비로운 개혁을 시행하고 품격 있는 철학적 저술을 남겼습니다.",
      "ja": "荊州太守を務め、慈悲深い改革を実行し、優美な哲学的著作を残した。",
      "lo": "ຮັບ​ໃຊ້​ໃນ​ຖາ​ນະ​ເປັນ​ເຈົ້າ​ແຂວງ Jingzhou, ປະ​ຕິ​ບັດ​ການ​ປະ​ຕິ​ຮູບ​ທີ່​ມີ​ຄວາມ​ເມດ​ຕາ​ແລະ​ປະ​ໄວ້​ທາງ​ຫລັງ​ຂອງ​ການ​ຂຽນ​ປັດ​ຊະ​ຍາ​ທີ່​ສວຍ​ງາມ​.",
      "th": "ดำรงตำแหน่งผู้ว่าการจิงโจว ดำเนินการปฏิรูปที่มีเมตตาและทิ้งงานเขียนเชิงปรัชญาอันวิจิตรงดงามไว้เบื้องหลัง",
      "ms": "Berkhidmat sebagai Gabenor Jingzhou, melaksanakan pembaharuan yang baik dan meninggalkan tulisan falsafah yang elegan."
    },
    "dynasties": {
      "es": "Dinastía Jin del Este",
      "pt-BR": "Dinastia Jin Oriental",
      "de": "Östliche Jin-Dynastie",
      "fr": "Dynastie Jin de l'Est",
      "ru": "Восточная династия Цзинь",
      "ko": "동진 왕조",
      "ja": "東晋時代",
      "lo": "ລາຊະວົງຈິນຕາເວັນອອກ",
      "th": "ราชวงศ์จินตะวันออก",
      "ms": "Dinasti Jin Timur"
    }
  },
  {
    "name": "施耐庵",
    "pinyin": "Shī Nài Ān",
    "dynasty": "Ming Dynasty",
    "era": "1296–1372 AD",
    "description": "A master novelist traditionally recognized as the author of 'Water Margin' (Shuihu Zhuan), one of the Four Great Classical Novels of Chinese literature.",
    "achievement": "Compiled and wrote 'Water Margin,' creating legendary, brave characters fighting for justice and loyalty.",
    "relatedChars": [
      "文",
      "豪",
      "义",
      "勇",
      "奇"
    ],
    "descriptions": {
      "es": "Un maestro novelista tradicionalmente reconocido como el autor de 'Margen de agua' (Shuihu Zhuan), una de las cuatro grandes novelas clásicas de la literatura china.",
      "pt-BR": "Um mestre romancista tradicionalmente reconhecido como o autor de 'Margem da Água' (Shuihu Zhuan), um dos Quatro Grandes Romances Clássicos da literatura chinesa.",
      "de": "Ein Meisterromanautor, der traditionell als Autor von „Water Margin“ (Shuihu Zhuan) gilt, einem der vier großen klassischen Romane der chinesischen Literatur.",
      "fr": "Un maître romancier traditionnellement reconnu comme l'auteur de « Water Margin » (Shuihu Zhuan), l'un des quatre grands romans classiques de la littérature chinoise.",
      "ru": "Мастер-романист, традиционно признанный автором «Заречья воды» (Шуйху Чжуань), одного из четырех великих классических романов китайской литературы.",
      "ko": "중국 4대 고전소설 중 하나인 '수호전'(수호전)의 작가로 전통적으로 인정받는 소설의 대가.",
      "ja": "中国文学の四大古典小説の一つである「水滸伝」の作者として伝統的に認められている巨匠。",
      "lo": "ນັກ​ປະ​ພັນ​ປະ​ຫວັດ​ສາດ​ຜູ້​ໜຶ່ງ​ທີ່​ໄດ້​ຮັບ​ການ​ຍອມ​ຮັບ​ຕາມ​ປະ​ເພ​ນີ​ເປັນ​ຜູ້​ປະ​ພັນ 'ຂອບ​ນ້ຳ' (Shuihu Zhuan), ໜຶ່ງ​ໃນ​ນະ​ວະ​ນິ​ຍາຍ​ຄລາ​ສ​ສິກ​ທີ່​ຍິ່ງ​ໃຫຍ່​ທັງ​ສີ່​ຂອງ​ວັນ​ນະ​ຄະ​ດີ​ຈີນ.",
      "th": "นักเขียนนวนิยายระดับปรมาจารย์ซึ่งเป็นที่ยอมรับกันโดยทั่วไปว่าเป็นผู้แต่ง 'Water Margin' (Shuihu Zhuan) ซึ่งเป็นหนึ่งในสี่นวนิยายคลาสสิกที่ยิ่งใหญ่ของวรรณคดีจีน",
      "ms": "Seorang novelis induk yang secara tradisinya diiktiraf sebagai pengarang 'Water Margin' (Shuihu Zhuan), salah satu daripada Empat Novel Klasik Besar kesusasteraan Cina."
    },
    "achievements": {
      "es": "Compiló y escribió 'Water Margin', creando personajes legendarios y valientes que luchan por la justicia y la lealtad.",
      "pt-BR": "Compilou e escreveu 'Water Margin', criando personagens lendários e corajosos que lutam por justiça e lealdade.",
      "de": "Er hat „Water Margin“ zusammengestellt und geschrieben und dabei legendäre, mutige Charaktere geschaffen, die für Gerechtigkeit und Loyalität kämpfen.",
      "fr": "Compilé et écrit « Water Margin », créant des personnages légendaires et courageux luttant pour la justice et la loyauté.",
      "ru": "Составил и написал «Water Margin», создав легендарных, отважных персонажей, борющихся за справедливость и верность.",
      "ko": "정의와 충성을 위해 싸우는 전설적이고 용감한 캐릭터를 탄생시킨 'Water Margin'을 편찬하고 집필했습니다.",
      "ja": "「水滸伝」を編纂、執筆し、正義と忠誠のために戦う伝説的で勇敢なキャラクターを生み出しました。",
      "lo": "ລວບລວມແລະຂຽນ 'Water Margin,' ການສ້າງຕົວລະຄອນທີ່ມີຄວາມກ້າຫານ, ຕໍ່ສູ້ເພື່ອຄວາມຍຸດຕິ ທຳ ແລະຄວາມສັດຊື່.",
      "th": "รวบรวมและเขียนบท 'Water Margin' สร้างตัวละครในตำนานผู้กล้าหาญที่ต่อสู้เพื่อความยุติธรรมและความจงรักภักดี",
      "ms": "Menyusun dan menulis 'Water Margin,' mencipta watak legenda dan berani yang memperjuangkan keadilan dan kesetiaan."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "陶渊明",
    "pinyin": "Táo Yuán Míng",
    "dynasty": "Eastern Jin Dynasty",
    "era": "365–427 AD",
    "description": "A legendary poet and former official who resigned to live a quiet life of farming. He is the pioneer of Chinese pastoral and fields poetry.",
    "achievement": "Wrote the poetic essay 'The Peach Blossom Spring' (桃花源记) and poems celebrating rural life, pine trees, and chrysanthemums.",
    "relatedChars": [
      "诗",
      "闲",
      "悠",
      "菊",
      "静"
    ],
    "descriptions": {
      "es": "Un poeta legendario y ex funcionario que renunció para vivir una vida tranquila en la agricultura. Es el pionero de la poesía pastoral y campestre china.",
      "pt-BR": "Um poeta lendário e ex-funcionário que renunciou para viver uma vida tranquila na agricultura. Ele é o pioneiro da pastoral chinesa e da poesia de campo.",
      "de": "Ein legendärer Dichter und ehemaliger Beamter, der sein Amt niedergelegt hat, um ein ruhiges Leben als Landwirt zu führen. Er ist der Pionier der chinesischen Pastoral- und Feldpoesie.",
      "fr": "Un poète légendaire et ancien fonctionnaire qui a démissionné pour vivre une vie tranquille d'agriculteur. Il est le pionnier de la poésie pastorale et des champs chinois.",
      "ru": "Легендарный поэт и бывший чиновник, который ушел в отставку, чтобы жить тихой фермерской жизнью. Он является пионером китайской пасторали и поэзии.",
      "ko": "전설적인 시인이자 전직 관직에서 물러나 조용한 농사생활을 하고 있는 인물. 그는 중국 목가시와 들시가의 선구자이다.",
      "ja": "伝説的な詩人であり、静かな農業生活を送るために辞職した元役人。彼は中国の牧歌詩と野詩の先駆者です。",
      "lo": "ເປັນນັກກະວີທີ່ມີຊື່ສຽງແລະອະດີດເຈົ້າຫນ້າທີ່ຜູ້ທີ່ລາອອກເພື່ອດໍາລົງຊີວິດທີ່ງຽບສະຫງົບຂອງກະສິກໍາ. ລາວເປັນຜູ້ບຸກເບີກຂອງ pastoral ແລະ poetry ທົ່ງນາຂອງຈີນ.",
      "th": "กวีในตำนานและอดีตข้าราชการที่ลาออกจากชีวิตเกษตรกรรมอย่างเงียบสงบ เขาเป็นผู้บุกเบิกบทกวีอภิบาลและทุ่งนาของจีน",
      "ms": "Seorang penyair legenda dan bekas pegawai yang meletak jawatan untuk menjalani kehidupan pertanian yang tenang. Beliau adalah perintis pastoral dan puisi bidang Cina."
    },
    "achievements": {
      "es": "Escribió el ensayo poético 'La primavera en flor de durazno' (桃花源记) y poemas que celebran la vida rural, los pinos y los crisantemos.",
      "pt-BR": "Escreveu o ensaio poético 'The Peach Blossom Spring' (桃花源记) e poemas celebrando a vida rural, pinheiros e crisântemos.",
      "de": "Schrieb den poetischen Aufsatz „Der Pfirsichblütenfrühling“ (桃花源记) und Gedichte, in denen das Landleben, Kiefern und Chrysanthemen gefeiert werden.",
      "fr": "A écrit l'essai poétique « The Peach Blossom Spring » (桃花源记) et des poèmes célébrant la vie rurale, les pins et les chrysanthèmes.",
      "ru": "Написал поэтическое эссе «Весна цветения персика» (桃花源记) и стихи, воспевающие сельскую жизнь, сосны и хризантемы.",
      "ko": "수필 '복숭아꽃봄'(桃꽃源记)과 농촌 생활, 소나무, 국화를 찬양하는 시를 썼습니다.",
      "ja": "詩的なエッセイ「桃花源记」や田舎の生活、松、菊を讃える詩を書いた。",
      "lo": "ຂຽນບົດກະວີ 'The Peach Blossom Spring' (桃花源记) ແລະບົດກະວີສະເຫຼີມສະຫຼອງຊີວິດຊົນນະບົດ, ຕົ້ນແປກ, ແລະ chrysanthemums.",
      "th": "เขียนเรียงความบทกวี 'The Peach Blossom Spring' (桃花源记) และบทกวีที่เฉลิมฉลองชีวิตในชนบท ต้นสน และดอกเบญจมาศ",
      "ms": "Menulis esei puisi 'The Peach Blossom Spring' (桃花源记) dan puisi yang meraikan kehidupan luar bandar, pokok pain dan kekwa."
    },
    "dynasties": {
      "es": "Dinastía Jin del Este",
      "pt-BR": "Dinastia Jin Oriental",
      "de": "Östliche Jin-Dynastie",
      "fr": "Dynastie Jin de l'Est",
      "ru": "Восточная династия Цзинь",
      "ko": "동진 왕조",
      "ja": "東晋時代",
      "lo": "ລາຊະວົງຈິນຕາເວັນອອກ",
      "th": "ราชวงศ์จินตะวันออก",
      "ms": "Dinasti Jin Timur"
    }
  },
  {
    "name": "洪升",
    "pinyin": "Hóng Shēng",
    "dynasty": "Qing Dynasty",
    "era": "1645–1704 AD",
    "description": "A brilliant Qing Dynasty playwright and poet, celebrated for his classical dramas combining romance with historical reflections.",
    "achievement": "Wrote the masterpiece drama 'The Palace of Eternal Youth' (长生殿), one of the greatest works of classical Chinese musical theater.",
    "relatedChars": [
      "文",
      "艺",
      "才",
      "情",
      "华"
    ],
    "descriptions": {
      "es": "Un brillante dramaturgo y poeta de la dinastía Qing, célebre por sus dramas clásicos que combinan el romance con reflexiones históricas.",
      "pt-BR": "Um brilhante dramaturgo e poeta da Dinastia Qing, célebre por seus dramas clássicos que combinam romance com reflexões históricas.",
      "de": "Ein brillanter Dramatiker und Dichter aus der Qing-Dynastie, der für seine klassischen Dramen gefeiert wird, die Romantik mit historischen Reflexionen verbinden.",
      "fr": "Brillant dramaturge et poète de la dynastie Qing, célèbre pour ses drames classiques alliant romance et réflexions historiques.",
      "ru": "Блестящий драматург и поэт династии Цин, прославившийся своими классическими драмами, сочетающими романтику с историческими размышлениями.",
      "ko": "뛰어난 청나라 극작가이자 시인으로, 로맨스와 역사적 성찰을 결합한 고전 희곡으로 유명합니다.",
      "ja": "清朝の才気あふれる劇作家兼詩人であり、ロマンスと歴史的考察を組み合わせた古典劇で知られています。",
      "lo": "ນັກຂຽນບົດລະຄອນ ແລະນັກກະວີສະໄໝລາຊະວົງຊິງທີ່ເກັ່ງກ້າ, ໄດ້ສະຫຼອງລະຄອນຄລາດສິກຂອງລາວທີ່ປະສົມປະສານຄວາມໂລແມນຕິກດ້ວຍການສະທ້ອນປະຫວັດສາດ.",
      "th": "นักเขียนบทละครและกวีผู้เก่งกาจแห่งราชวงศ์ชิง ได้รับการยกย่องจากละครคลาสสิกที่ผสมผสานความโรแมนติกเข้ากับภาพสะท้อนทางประวัติศาสตร์",
      "ms": "Seorang penulis drama dan penyair Dinasti Qing yang cemerlang, diraikan kerana drama klasiknya yang menggabungkan percintaan dengan refleksi sejarah."
    },
    "achievements": {
      "es": "Escribió la obra maestra dramática 'El Palacio de la Eterna Juventud' (长生殿), una de las mayores obras del teatro musical clásico chino.",
      "pt-BR": "Escreveu a obra-prima dramática 'O Palácio da Juventude Eterna' (长生殿), uma das maiores obras do teatro musical clássico chinês.",
      "de": "Schrieb das Meisterwerk „Der Palast der ewigen Jugend“ (长生殿), eines der größten Werke des klassischen chinesischen Musiktheaters.",
      "fr": "A écrit le chef-d'œuvre dramatique « Le Palais de la jeunesse éternelle » (长生殿), l'une des plus grandes œuvres du théâtre musical classique chinois.",
      "ru": "Написал шедевральную драму «Дворец вечной молодости» (长生殿), одно из величайших произведений классического китайского музыкального театра.",
      "ko": "중국 고전 뮤지컬의 가장 위대한 작품 중 하나인 명작 드라마 '영생궁(长生殿)'을 집필했습니다.",
      "ja": "中国古典楽劇の最高傑作の一つである傑作戯曲「长生殿」を執筆。",
      "lo": "​ໄດ້​ຂຽນ​ບົດ​ລະຄອນ​ເອກ​ວ່າ 'ວັງ​ຂອງ​ຊາວ​ໜຸ່ມ​ນິລັນດອນ' (长生殿), ​ເປັນ​ໜຶ່ງ​ໃນ​ຜົນງານ​ໃຫຍ່​ທີ່​ສຸດ​ຂອງ​ລະຄອນ​ດົນຕີ​ຄລາສສິກ​ຂອງ​ຈີນ.",
      "th": "เขียนบทละครชิ้นเอก 'The Palace of Eternal Youth' (长生殿) ซึ่งเป็นหนึ่งในผลงานที่ยิ่งใหญ่ที่สุดของละครเพลงจีนคลาสสิก",
      "ms": "Menulis drama agung 'The Palace of Eternal Youth' (长生殿), salah satu karya terbesar teater muzikal Cina klasik."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "翟灏",
    "pinyin": "Zhái Hào",
    "dynasty": "Qing Dynasty",
    "era": "1736–1788 AD",
    "description": "A distinguished scholar and philologist, renowned for compiling dictionaries explaining the etymological histories of vernacular phrases.",
    "achievement": "Authored 'Tongsu Bian' (通俗编 - Compilation of Popular Idioms), providing invaluable records on modern Chinese language history.",
    "relatedChars": [
      "学",
      "博",
      "真",
      "理",
      "研"
    ],
    "descriptions": {
      "es": "Distinguido erudito y filólogo, conocido por compilar diccionarios que explican la historia etimológica de frases vernáculas.",
      "pt-BR": "Um ilustre estudioso e filólogo, conhecido por compilar dicionários que explicam as histórias etimológicas de frases vernáculas.",
      "de": "Ein angesehener Gelehrter und Philologe, bekannt für die Zusammenstellung von Wörterbüchern, die die etymologische Geschichte volkssprachlicher Phrasen erklären.",
      "fr": "Érudit et philologue distingué, réputé pour avoir compilé des dictionnaires expliquant l'histoire étymologique des expressions vernaculaires.",
      "ru": "Выдающийся ученый и филолог, известный составителем словарей, объясняющих этимологическую историю просторечных словосочетаний.",
      "ko": "토착어구의 어원사를 설명하는 사전 편찬으로 유명한 저명한 학자이자 언어학자.",
      "ja": "著名な学者であり文献学者であり、現地の言葉の語源の歴史を説明する辞書を編纂したことで知られています。",
      "lo": "ເປັນນັກວິຊາການທີ່ໂດດເດັ່ນແລະນັກປັດຊະຍາ, ມີຊື່ສຽງສໍາລັບການລວບລວມວັດຈະນານຸກົມທີ່ອະທິບາຍປະຫວັດສາດ etymological ຂອງປະໂຫຍກພາສາທ້ອງຖິ່ນ.",
      "th": "นักวิชาการและนักปรัชญาผู้มีชื่อเสียง มีชื่อเสียงในการรวบรวมพจนานุกรมที่อธิบายประวัตินิรุกติศาสตร์ของวลีภาษาถิ่น",
      "ms": "Seorang sarjana dan ahli filologi yang terkenal, terkenal kerana menyusun kamus yang menerangkan sejarah etimologi frasa vernakular."
    },
    "achievements": {
      "es": "Es autor de 'Tongsu Bian' (通俗编 - Compilación de modismos populares), que proporciona registros invaluables sobre la historia moderna del idioma chino.",
      "pt-BR": "De autoria de 'Tongsu Bian' (通俗编 - Compilação de expressões idiomáticas populares), fornecendo registros inestimáveis ​​sobre a história moderna da língua chinesa.",
      "de": "Autor von „Tongsu Bian“ (通俗编 – Zusammenstellung populärer Redewendungen), der unschätzbare Aufzeichnungen zur modernen chinesischen Sprachgeschichte liefert.",
      "fr": "L'auteur de « Tongsu Bian » (通俗编 - Compilation d'idiomes populaires), fournit des documents inestimables sur l'histoire de la langue chinoise moderne.",
      "ru": "Автор книги «Тунсу Бянь» (通俗编 — «Сборник популярных идиом»), содержащей бесценные сведения по современной истории китайского языка.",
      "ko": "현대 중국어 역사에 귀중한 기록을 제공하는 '통수변'을 저술했습니다.",
      "ja": "『通俗编 - 人気の慣用句を編集したもの』を執筆し、現代中国語の歴史に関する貴重な記録を提供。",
      "lo": "ຂຽນ 'Tongsu Bian' (通俗编 - ການ​ສັງ​ລວມ​ຂອງ​ສໍາ​ນວນ​ທີ່​ນິ​ຍົມ​)​, ໂດຍ​ສະ​ຫນອງ​ການ​ບັນ​ທຶກ​ທີ່​ມີ​ຄ່າ​ກ່ຽວ​ກັບ​ປະ​ຫວັດ​ສາດ​ພາ​ສາ​ຈີນ​ທີ່​ທັນ​ສະ​ໄຫມ​.",
      "th": "ประพันธ์ 'Tongsu Bian' (通俗编 - การรวบรวมสำนวนยอดนิยม) ซึ่งรวบรวมบันทึกอันล้ำค่าเกี่ยวกับประวัติศาสตร์ภาษาจีนสมัยใหม่",
      "ms": "Mengarang 'Tongsu Bian' (通俗编 - Kompilasi Idiom Popular), menyediakan rekod yang tidak ternilai tentang sejarah bahasa Cina moden."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "颜真卿",
    "pinyin": "Yán Zhēn Qīng",
    "dynasty": "Tang Dynasty",
    "era": "709–785 AD",
    "description": "A legendary Tang Dynasty statesman and calligraphy master. His bold, muscular script represents righteousness, strength, and integrity.",
    "achievement": "Created the 'Yan style' of regular script. Wrote 'Draft of a Requiem to My Nephew' (祭侄文稿), the second greatest work of running script.",
    "relatedChars": [
      "书",
      "刚",
      "正",
      "德",
      "烈"
    ],
    "descriptions": {
      "es": "Un legendario estadista y maestro de caligrafía de la dinastía Tang. Su guión audaz y musculoso representa rectitud, fuerza e integridad.",
      "pt-BR": "Um lendário estadista e mestre de caligrafia da Dinastia Tang. Sua escrita ousada e musculosa representa retidão, força e integridade.",
      "de": "Ein legendärer Staatsmann und Kalligraphiemeister der Tang-Dynastie. Seine kühne, kraftvolle Schrift steht für Rechtschaffenheit, Stärke und Integrität.",
      "fr": "Homme d'État légendaire de la dynastie Tang et maître de calligraphie. Son écriture audacieuse et musclée représente la droiture, la force et l'intégrité.",
      "ru": "Легендарный государственный деятель и мастер каллиграфии династии Тан. Его смелый, мускулистый почерк олицетворяет праведность, силу и честность.",
      "ko": "당나라의 전설적인 정치가이자 서예가. 그의 대담하고 근육질의 대본은 정의, 힘, 고결함을 나타냅니다.",
      "ja": "唐代の伝説的な政治家であり、書道の達人。彼の大胆で力強い脚本は、正義、強さ、誠実さを表しています。",
      "lo": "ລັດ​ຖະ​ມົນ​ຕີ​ລາ​ຊະ​ວົງ​ຖາງ​ທີ່​ມີ​ລັກ​ສະ​ນະ​ແລະ​ແມ່​ບົດ​ການ​ພິມ​ຕົວ​ອັກ​ສອນ​. ຕົວອັກສອນທີ່ກ້າຫານ, ກ້າມຂອງລາວສະແດງເຖິງຄວາມຊອບທໍາ, ຄວາມເຂັ້ມແຂງ, ແລະຄວາມຊື່ສັດ.",
      "th": "รัฐบุรุษในตำนานของราชวงศ์ถังและปรมาจารย์ด้านการประดิษฐ์ตัวอักษร ตัวอักษรที่กล้าหาญและกำยำของเขาแสดงถึงความชอบธรรม ความแข็งแกร่ง และความซื่อสัตย์",
      "ms": "Seorang negarawan Dinasti Tang yang legenda dan mahir kaligrafi. Tulisannya yang berani dan berotot mewakili kebenaran, kekuatan, dan integriti."
    },
    "achievements": {
      "es": "Creó el 'estilo Yan' de la escritura normal. Escribió 'Borrador de un Réquiem para mi sobrino' (祭侄文稿), el segundo mejor trabajo de guión en ejecución.",
      "pt-BR": "Criou o 'estilo Yan' de escrita regular. Escreveu 'Rascunho de um Réquiem para Meu Sobrinho' (祭侄文稿), o segundo maior trabalho de roteiro executado.",
      "de": "Erstellt den „Yan-Stil“ der regulären Schrift. Schrieb „Entwurf eines Requiems für meinen Neffen“ (祭侄文稿), das zweitgrößte Drehbuchwerk.",
      "fr": "Création du « style Yan » du script régulier. A écrit « Brouillon d'un requiem à mon neveu » (祭侄文稿), la deuxième plus grande œuvre de script en cours d'exécution.",
      "ru": "Создан обычный сценарий в стиле Ян. Написал «Черновик реквиема моему племяннику» (祭侄文稿), второе величайшее произведение по написанию сценария.",
      "ko": "일반 스크립트의 'Yan 스타일'을 만들었습니다. 대본작의 두 번째 걸작인 '조카에게 바치는 진혼곡'(祭侄文稿)을 썼다.",
      "ja": "楷書「燕体」を創設。脚本の二番目に偉大な作品「祭侄文稿」を執筆。",
      "lo": "ສ້າງ 'ແບບ Yan' ຂອງ script ປົກກະຕິ. ຂຽນ 'Draft of a Requiem to My Nephew' (祭侄文稿), ວຽກງານອັນທີສອງຂອງການແລ່ນ script.",
      "th": "Created the 'Yan style' of regular script. เขียน 'Draft of a Requiem to My Nephew' (祭侄文稿) ซึ่งเป็นผลงานที่ยิ่งใหญ่ที่สุดอันดับสองของการรันสคริปต์",
      "ms": "Mencipta 'gaya Yan' skrip biasa. Menulis 'Draf Requiem to My Nephew' (祭侄文稿), karya kedua terbesar dalam menjalankan skrip."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "莫友芝",
    "pinyin": "Mò Yǒu Zhī",
    "dynasty": "Qing Dynasty",
    "era": "1811–1871 AD",
    "description": "A prominent scholar, calligrapher, and bibliophile who dedicated his life to preserving rare ancient Chinese manuscripts and books.",
    "achievement": "Compiled detailed catalogs of classical books and was celebrated for his elegant seal script calligraphy.",
    "relatedChars": [
      "书",
      "博",
      "文",
      "信",
      "雅"
    ],
    "descriptions": {
      "es": "Destacado erudito, calígrafo y bibliófilo que dedicó su vida a preservar raros manuscritos y libros chinos antiguos.",
      "pt-BR": "Um proeminente estudioso, calígrafo e bibliófilo que dedicou sua vida à preservação de raros manuscritos e livros chineses antigos.",
      "de": "Ein bekannter Gelehrter, Kalligraph und Bibliophiler, der sein Leben der Bewahrung seltener alter chinesischer Manuskripte und Bücher widmete.",
      "fr": "Un éminent érudit, calligraphe et bibliophile qui a consacré sa vie à la préservation de manuscrits et de livres chinois anciens rares.",
      "ru": "Выдающийся учёный, каллиграф и библиофил, посвятивший свою жизнь сохранению редких древнекитайских рукописей и книг.",
      "ko": "희귀한 고대 중국 사본과 서적을 보존하는 데 평생을 바친 저명한 학자, 서예가, 애서가입니다.",
      "ja": "著名な学者、書家、愛書家であり、貴重な古代中国の写本や書籍の保存に生涯を捧げた。",
      "lo": "ເປັນນັກວິຊາການທີ່ມີຊື່ສຽງ, ນັກຂຽນອັກສອນຕົວຂຽນ, ແລະນັກບັນນານຸກົມທີ່ອຸທິດຊີວິດຂອງລາວເພື່ອຮັກສາຫນັງສືໃບລານແລະຫນັງສືເກົ່າແກ່ຂອງຈີນທີ່ຫາຍາກ.",
      "th": "นักวิชาการ นักอักษรวิจิตร และผู้อ่านหนังสือชื่อดังผู้อุทิศชีวิตเพื่ออนุรักษ์ต้นฉบับและหนังสือจีนโบราณที่หายาก",
      "ms": "Seorang sarjana terkemuka, ahli kaligrafi dan ahli bibliofil yang mendedikasikan hidupnya untuk memelihara manuskrip dan buku Cina purba yang jarang ditemui."
    },
    "achievements": {
      "es": "Compiló catálogos detallados de libros clásicos y fue célebre por su elegante caligrafía con sellos.",
      "pt-BR": "Compilou catálogos detalhados de livros clássicos e foi celebrado por sua elegante caligrafia em sinete.",
      "de": "Er stellte detaillierte Kataloge klassischer Bücher zusammen und wurde für seine elegante Siegelschrift-Kalligraphie gefeiert.",
      "fr": "Il a compilé des catalogues détaillés de livres classiques et a été célèbre pour son élégante calligraphie en sceau.",
      "ru": "Составил подробные каталоги классических книг и прославился своей элегантной каллиграфией с печатью.",
      "ko": "고전 서적의 상세한 카탈로그를 편집했으며 그의 우아한 전서 서예로 찬사를 받았습니다.",
      "ja": "古典書籍の詳細な目録を編纂し、優美な篆書書道で名声を博した。",
      "lo": "ລວບລວມລາຍການລາຍລະອຽດຂອງປຶ້ມຄລາສສິກແລະໄດ້ຮັບການສະຫຼອງສໍາລັບການຂຽນຕົວອັກສອນປະທັບຕາທີ່ສະຫງ່າງາມຂອງລາວ.",
      "th": "รวบรวมแคตตาล็อกหนังสือคลาสสิกโดยละเอียดและได้รับการยกย่องจากการประดิษฐ์ตัวอักษรอักษรประทับตราอันสง่างามของเขา",
      "ms": "Menyusun katalog terperinci buku klasik dan diraikan untuk kaligrafi skrip mohornya yang elegan."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "邢昺",
    "pinyin": "Xíng Bǐng",
    "dynasty": "Song Dynasty",
    "era": "948–1010 AD",
    "description": "A distinguished Song Dynasty classicist and imperial lecturer, who wrote standard commentaries on Confucian classics like the Analects.",
    "achievement": "Authored authoritative sub-commentaries on the 'Analects of Confucius' (论语正义) and other canonical works.",
    "relatedChars": [
      "学",
      "理",
      "正",
      "明",
      "德"
    ],
    "descriptions": {
      "es": "Distinguido clasicista y conferenciante imperial de la dinastía Song, que escribió comentarios estándar sobre clásicos confucianos como las Analectas.",
      "pt-BR": "Um ilustre classicista e conferencista imperial da Dinastia Song, que escreveu comentários padrão sobre clássicos confucionistas como os Analectos.",
      "de": "Ein angesehener Klassiker der Song-Dynastie und kaiserlicher Dozent, der Standardkommentare zu konfuzianischen Klassikern wie den Analekten verfasste.",
      "fr": "Un éminent classique de la dynastie Song et conférencier impérial, qui a écrit des commentaires standards sur les classiques confucéens comme les Entretiens.",
      "ru": "Выдающийся классик династии Сун и имперский лектор, написавший стандартные комментарии к конфуцианской классике, такой как «Аналекты».",
      "ko": "논어 등 유교 고전에 대한 표준적인 주석서를 집필한 송나라의 저명한 고전학자이자 황실 강사.",
      "ja": "宋代の著名な古典学者であり、帝室の講師でもあり、『論語』などの儒教の古典に関する標準的な解説書を執筆しました。",
      "lo": "ນັກຄລາສສິກຂອງລາຊະວົງ Song ທີ່ໂດດເດັ່ນ ແລະອາຈານຈັກກະພັດ, ຜູ້ທີ່ຂຽນບົດວິຈານມາດຕະຖານກ່ຽວກັບຄລາສສິກຂອງຂົງຈື້ຄືນັກອະວະກາດ.",
      "th": "นักเขียนคลาสสิกของราชวงศ์ซ่งผู้มีชื่อเสียงและเป็นอาจารย์ของจักรพรรดิ ผู้เขียนบทวิจารณ์มาตรฐานเกี่ยวกับวรรณกรรมคลาสสิกของขงจื๊อ เช่น กวีนิพนธ์",
      "ms": "Seorang ahli klasik dan pensyarah empayar Dinasti Song yang terkenal, yang menulis ulasan standard tentang klasik Confucian seperti Analects."
    },
    "achievements": {
      "es": "Fue autor de subcomentarios autorizados sobre las 'Analectas de Confucio' (论语正义) y otras obras canónicas.",
      "pt-BR": "Autor de subcomentários oficiais sobre os 'Analectos de Confúcio' (论语正义) e outras obras canônicas.",
      "de": "Verfasste maßgebliche Unterkommentare zu den „Analekten des Konfuzius“ (论语正义) und anderen kanonischen Werken.",
      "fr": "Auteur de sous-commentaires faisant autorité sur les « Entretiens de Confucius » (论语正义) et d'autres ouvrages canoniques.",
      "ru": "Автор авторитетных комментариев к «Аналектам Конфуция» (论语正义) и другим каноническим произведениям.",
      "ko": "공자의 논어(论语正义) 및 기타 경전에 대한 권위 있는 부주석을 저술했습니다.",
      "ja": "「論語」（论语正义）およびその他の正規著作に関する権威ある副注釈を執筆。",
      "lo": "ຜູ້ຂຽນຄໍາຄິດເຫັນຍ່ອຍທີ່ມີອໍານາດກ່ຽວກັບ 'Analects of Confucius' (论语正义) ແລະວຽກງານ canonical ອື່ນໆ.",
      "th": "ผู้เขียนบทวิจารณ์ย่อยที่เชื่อถือได้เกี่ยวกับ 'นักวิเคราะห์ของขงจื๊อ' (论语正义) และผลงานอื่น ๆ ตามบัญญัติ",
      "ms": "Mengarang subkomentar berwibawa tentang 'Analects of Confucius' (论语正义) dan karya kanonik lain."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  },
  {
    "name": "邱处机",
    "pinyin": "Qiū Chǔ Jī",
    "dynasty": "Yuan Dynasty",
    "era": "1148–1227 AD",
    "description": "A famous Daoist master and leader of the Quanzhen Sect, who traveled to Central Asia to meet Genghis Khan, persuading him to stop mass killings.",
    "achievement": "His historical meeting with Genghis Khan saved millions of lives in northern China. Founded the Baiyun Temple in Beijing.",
    "relatedChars": [
      "德",
      "和",
      "静",
      "远",
      "仁"
    ],
    "descriptions": {
      "es": "Un famoso maestro taoísta y líder de la secta Quanzhen, que viajó a Asia Central para encontrarse con Genghis Khan y persuadirlo de detener los asesinatos en masa.",
      "pt-BR": "Um famoso mestre taoísta e líder da seita Quanzhen, que viajou para a Ásia Central para se encontrar com Genghis Khan, persuadindo-o a parar com os assassinatos em massa.",
      "de": "Ein berühmter daoistischer Meister und Anführer der Quanzhen-Sekte, der nach Zentralasien reiste, um Dschingis Khan zu treffen und ihn davon zu überzeugen, die Massenmorde zu stoppen.",
      "fr": "Un célèbre maître taoïste et chef de la secte Quanzhen, qui s'est rendu en Asie centrale pour rencontrer Gengis Khan, le persuadant d'arrêter les massacres.",
      "ru": "Знаменитый даосский мастер и лидер секты Цюаньчжэнь, который отправился в Среднюю Азию, чтобы встретиться с Чингисханом и убедить его прекратить массовые убийства.",
      "ko": "유명한 도교 스승이자 전진종의 지도자로서 징기스칸을 만나기 위해 중앙아시아로 여행을 떠나 대량 학살을 중단하라고 설득했습니다.",
      "ja": "有名な道教の師範であり、泉真宗の指導者。中央アジアを訪れ、チンギス・ハーンに会い、大量殺人を止めるよう説得した。",
      "lo": "ນາຍ Daoist ທີ່ມີຊື່ສຽງແລະເປັນຜູ້ນໍາຂອງນິກາຍ Quanzhen, ຜູ້ທີ່ເດີນທາງໄປອາຊີກາງເພື່ອຕອບສະຫນອງ Genghis Khan, ຊັກຊວນໃຫ້ລາວຢຸດເຊົາການສັງຫານຫມູ່.",
      "th": "ปรมาจารย์ลัทธิเต๋าผู้มีชื่อเสียงและผู้นำนิกาย Quanzhen ผู้ซึ่งเดินทางไปยังเอเชียกลางเพื่อพบกับเจงกีสข่าน ชักชวนให้เขาหยุดการสังหารหมู่",
      "ms": "Seorang guru Daois terkenal dan ketua Mazhab Quanzhen, yang mengembara ke Asia Tengah untuk bertemu Genghis Khan, memujuknya untuk menghentikan pembunuhan besar-besaran."
    },
    "achievements": {
      "es": "Su histórico encuentro con Genghis Khan salvó millones de vidas en el norte de China. Fundó el templo Baiyun en Beijing.",
      "pt-BR": "O seu encontro histórico com Genghis Khan salvou milhões de vidas no norte da China. Fundou o Templo Baiyun em Pequim.",
      "de": "Sein historisches Treffen mit Dschingis Khan rettete Millionen von Menschenleben in Nordchina. Gründung des Baiyun-Tempels in Peking.",
      "fr": "Sa rencontre historique avec Gengis Khan a sauvé des millions de vies dans le nord de la Chine. Fondé le temple Baiyun à Pékin.",
      "ru": "Его историческая встреча с Чингисханом спасла миллионы жизней в северном Китае. Основал храм Байюнь в Пекине.",
      "ko": "징기스칸과의 역사적인 만남은 중국 북부에서 수백만 명의 생명을 구했습니다. 베이징에 백운사를 건립함.",
      "ja": "チンギス・ハーンとの歴史的な出会いは、中国北部の何百万もの命を救った。北京に白雲寺を建立。",
      "lo": "ການ​ພົບ​ປະ​ຄັ້ງ​ປະຫວັດສາດ​ຂອງ​ທ່ານ​ກັບ​ທ່ານ Genghis Khan ​ໄດ້​ຊ່ວຍ​ຊີວິດ​ຄົນ​ຫຼາຍ​ລ້ານ​ຄົນ​ໃນ​ພາກ​ເໜືອ​ຂອງ​ຈີນ. ສ້າງຕັ້ງວັດ Baiyun ໃນປັກກິ່ງ.",
      "th": "การพบปะครั้งประวัติศาสตร์ของเขากับเจงกีสข่านช่วยชีวิตผู้คนนับล้านในภาคเหนือของจีน ก่อตั้งวัดไป่หยุนในกรุงปักกิ่ง",
      "ms": "Pertemuan bersejarahnya dengan Genghis Khan telah menyelamatkan berjuta-juta nyawa di utara China. Mengasaskan Kuil Baiyun di Beijing."
    },
    "dynasties": {
      "es": "Dinastía Yuan",
      "pt-BR": "Dinastia Yuan",
      "de": "Yuan-Dynastie",
      "fr": "Dynastie Yuan",
      "ru": "Династия Юань",
      "ko": "원나라",
      "ja": "元朝",
      "lo": "ລາຊະວົງຢວນ",
      "th": "ราชวงศ์หยวน",
      "ms": "Dinasti Yuan"
    }
  },
  {
    "name": "骆宾王",
    "pinyin": "Luò Bīn Wáng",
    "dynasty": "Tang Dynasty",
    "era": "619–684 AD",
    "description": "One of the 'Four Greats of the Early Tang' (初唐四杰), he was a child prodigy who wrote famous nature poetry at a very young age.",
    "achievement": "Wrote the iconic children's poem 'Ode to the Goose' (咏鹅) at age seven, which remains the first poem learned by children in China.",
    "relatedChars": [
      "诗",
      "才",
      "清",
      "童",
      "韶"
    ],
    "descriptions": {
      "es": "Uno de los 'Cuatro Grandes de los primeros Tang' (初唐四杰), fue un niño prodigio que escribió famosa poesía sobre la naturaleza a una edad muy temprana.",
      "pt-BR": "Um dos 'Quatro Grandes dos Primeiros Tang' (初唐四杰), ele foi uma criança prodígio que escreveu famosas poesias sobre a natureza desde muito jovem.",
      "de": "Als einer der „Vier Großen des frühen Tang“ (初唐四杰) war er ein Wunderkind, das schon in jungen Jahren berühmte Naturgedichte schrieb.",
      "fr": "L'un des « Quatre Grands des premiers Tang » (初唐四杰), il était un enfant prodige qui écrivait très jeune de célèbres poésies sur la nature.",
      "ru": "Один из «четырех великих времен раннего Тан» (初唐四杰), он был вундеркиндом, написавшим знаменитые стихи о природе в очень молодом возрасте.",
      "ko": "선당사대(初唐四杰)의 한 사람인 그는 아주 어린 나이에 유명한 자연시를 지은 신동이었다.",
      "ja": "「初唐四杰」の 1 人である彼は、幼い頃から有名な自然詩を書いた神童でした。",
      "lo": "ຫນຶ່ງໃນ 'ສີ່ທີ່ຍິ່ງໃຫຍ່ຂອງຕົ້ນ Tang' (初唐四杰), ລາວເປັນ prodigy ເດັກນ້ອຍຜູ້ທີ່ຂຽນບົດກະວີທໍາມະຊາດທີ່ມີຊື່ສຽງໃນໄວຫນຸ່ມ.",
      "th": "หนึ่งใน 'สี่ผู้ยิ่งใหญ่ในยุคต้น' (初唐四杰) เขาเป็นเด็กอัจฉริยะที่เขียนบทกวีเกี่ยวกับธรรมชาติที่มีชื่อเสียงตั้งแต่อายุยังน้อยมาก",
      "ms": "Salah seorang daripada 'Four Greats of the Early Tang' (初唐四杰), dia seorang anak ajaib yang menulis puisi alam semula jadi yang terkenal pada usia yang sangat muda."
    },
    "achievements": {
      "es": "Escribió el icónico poema infantil 'Oda al ganso' (咏鹅) a los siete años, que sigue siendo el primer poema aprendido por los niños en China.",
      "pt-BR": "Escreveu o icônico poema infantil 'Ode ao Ganso' (咏鹅) aos sete anos, que continua sendo o primeiro poema aprendido por crianças na China.",
      "de": "Schrieb im Alter von sieben Jahren das berühmte Kindergedicht „Ode an die Gans“ (咏鹅), das nach wie vor das erste Gedicht ist, das Kinder in China lernen.",
      "fr": "A écrit le poème pour enfants emblématique « Ode à l'oie » (咏鹅) à l'âge de sept ans, qui reste le premier poème appris par les enfants en Chine.",
      "ru": "В семь лет написал культовое детское стихотворение «Ода гусю» (咏鹅), которое остается первым стихотворением, выученным детьми в Китае.",
      "ko": "7세 때 상징적인 동화 시 '거위 송가'(咏鹅)를 썼는데, 이 시는 중국 어린이들이 배운 최초의 시로 남아 있습니다.",
      "ja": "7 歳で代表的な児童詩「雁鹅」を書きました。これは今でも中国の児童が最初に習った詩です。",
      "lo": "​ໄດ້​ຂຽນ​ບົດ​ກະວີ​ທີ່​ມີ​ຊື່​ສຽງ​ຂອງ​ເດັກນ້ອຍ 'Ode to the Goose' (咏鹅) ເມື່ອ​ອາຍຸ 7 ປີ, ເຊິ່ງ​ຍັງ​ຄົງ​ເປັນ​ບົດ​ກະວີ​ທຳ​ອິດ​ທີ່​ເດັກນ້ອຍ​ຮຽນ​ຢູ່​ຈີນ.",
      "th": "เขียนบทกวีสำหรับเด็กอันโด่งดังเรื่อง 'Ode to the Goose' (咏鹅) เมื่ออายุได้ 7 ขวบ ซึ่งยังคงเป็นบทกวีบทแรกที่เด็กๆ ในประเทศจีนเรียนรู้",
      "ms": "Menulis puisi ikonik kanak-kanak 'Ode to the Goose' (咏鹅) pada usia tujuh tahun, yang kekal sebagai puisi pertama yang dipelajari oleh kanak-kanak di China."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "丁宝桢",
    "pinyin": "Dīng Bǎo Zhēn",
    "dynasty": "Qing Dynasty",
    "era": "1820–1886 AD",
    "description": "A highly capable Qing Dynasty governor of Sichuan, famous for his water-control engineering, reform of salt trade, and personal integrity.",
    "achievement": "In culinary history, his title 'Gongbao' (Palace Guardian) inspired the naming of the internationally beloved dish Kung Pao Chicken (宫保鸡丁).",
    "relatedChars": [
      "贤",
      "正",
      "廉",
      "行",
      "和"
    ],
    "descriptions": {
      "es": "Un gobernador de Sichuan de la dinastía Qing altamente capaz, famoso por su ingeniería de control del agua, la reforma del comercio de sal y su integridad personal.",
      "pt-BR": "Um governador altamente capaz da Dinastia Qing de Sichuan, famoso por sua engenharia de controle de água, reforma do comércio de sal e integridade pessoal.",
      "de": "Ein äußerst fähiger Gouverneur von Sichuan aus der Qing-Dynastie, berühmt für seine Wasserkontrolltechnik, die Reform des Salzhandels und seine persönliche Integrität.",
      "fr": "Un gouverneur hautement compétent de la dynastie Qing du Sichuan, célèbre pour son ingénierie de contrôle de l'eau, sa réforme du commerce du sel et son intégrité personnelle.",
      "ru": "Очень способный губернатор провинции Сычуань времен династии Цин, известный своей инженерией по контролю воды, реформой торговли солью и личной честностью.",
      "ko": "뛰어난 능력을 지닌 청나라 쓰촨성 총독으로, 물 관리 공학, 소금 무역 개혁, 개인의 성실함으로 유명합니다.",
      "ja": "清朝時代の非常に有能な四川省総督で、治水工学、塩貿易の改革、そして個人的な高潔さで有名。",
      "lo": "ຜູ້​ປົກຄອງ​ລາຊະວົງ​ຊິງ​ທີ່​ມີ​ຄວາມ​ສາມາດ​ສູງ​ຂອງ​ແຂວງ​ເສ​ສວນ, ມີ​ຊື່​ສຽງ​ໃນ​ດ້ານ​ວິສະວະກຳ​ຄວບ​ຄຸມ​ນ້ຳ, ການ​ປະຕິ​ຮູບ​ການ​ຄ້າ​ເກືອ, ​ແລະ​ຄວາມ​ສັດ​ຊື່​ຂອງ​ຕົນ.",
      "th": "ผู้ว่าการมณฑลเสฉวนที่มีความสามารถสูงในราชวงศ์ชิง มีชื่อเสียงในด้านวิศวกรรมควบคุมน้ำ การปฏิรูปการค้าเกลือ และความซื่อสัตย์ส่วนบุคคล",
      "ms": "Gabenor Dinasti Qing yang berkebolehan tinggi di Sichuan, terkenal dengan kejuruteraan kawalan air, pembaharuan perdagangan garam, dan integriti peribadi."
    },
    "achievements": {
      "es": "En la historia culinaria, su título 'Gongbao' (Guardián del Palacio) inspiró el nombre del plato internacionalmente amado Pollo Kung Pao (宫保鸡丁).",
      "pt-BR": "Na história da culinária, seu título 'Gongbao' (Guardião do Palácio) inspirou o nome do prato internacionalmente apreciado Kung Pao Chicken (宫保鸡丁).",
      "de": "In der kulinarischen Geschichte inspirierte sein Titel „Gongbao“ (Palastwächter) die Benennung des international beliebten Gerichts Kung Pao Chicken (宫保鸡丁).",
      "fr": "Dans l'histoire culinaire, son titre « Gongbao » (Gardien du Palais) a inspiré le nom du plat internationalement apprécié Kung Pao Chicken (宫保鸡丁).",
      "ru": "В кулинарной истории его титул «Гунбао» (Дворцовый страж) вдохновил на название всемирно любимого блюда «Цыпленок Кунг Пао» (宫保鸡丁).",
      "ko": "요리의 역사에서 그의 '공바오'(궁전 수호자)라는 칭호는 세계적으로 사랑받는 요리인 쿵파오치킨(宫保鸡丁)의 이름에 영감을 주었습니다.",
      "ja": "料理の歴史において、彼の称号「ゴンパオ」（宮殿の守護者）は、世界中で愛されている料理「クンパオチキン」（宫保鸡丁）の命名に影響を与えました。",
      "lo": "ໃນ​ປະ​ຫວັດ​ສາດ​ການ​ປຸງ​ແຕ່ງ​ອາ​ຫານ​, ຫົວ​ຂໍ້​ຂອງ​ຕົນ 'Gongbao​' (Palace Guardian​) ໄດ້​ດົນ​ໃຈ​ໃຫ້​ຊື່​ຂອງ​ອາ​ຫານ Kung Pao ເປັນ​ທີ່​ຮັກ​ສາ​ສາ​ກົນ (宫保鸡丁​)​.",
      "th": "ในประวัติศาสตร์การทำอาหาร ชื่อของเขาว่า 'กงเปา' (ผู้พิทักษ์พระราชวัง) เป็นแรงบันดาลใจในการตั้งชื่ออาหารจานโปรดของนานาชาติอย่าง Kung Pao Chicken (宫保鸡丁)",
      "ms": "Dalam sejarah masakan, gelarannya 'Gongbao' (Penjaga Istana) mengilhamkan penamaan hidangan kegemaran antarabangsa Kung Pao Chicken (宫保鸡丁)."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "戴震",
    "pinyin": "Dài Zhēn",
    "dynasty": "Qing Dynasty",
    "era": "1724–1777 AD",
    "description": "A prominent philosopher, mathematician, and philologist who challenged the rigid Neo-Confucian orthdoxy and advocated for human emotional rights.",
    "achievement": "Made important advances in geometry, astronomy, and etymology. Authored 'Commentary on Evidential Study of Mencius.'",
    "relatedChars": [
      "理",
      "学",
      "博",
      "智",
      "真"
    ],
    "descriptions": {
      "es": "Un destacado filósofo, matemático y filólogo que desafió la rígida ortodoxia neoconfuciana y abogó por los derechos emocionales humanos.",
      "pt-BR": "Um proeminente filósofo, matemático e filólogo que desafiou a rígida ortodoxia neoconfucionista e defendeu os direitos emocionais humanos.",
      "de": "Ein bekannter Philosoph, Mathematiker und Philologe, der die starre neokonfuzianische Orthodoxie herausforderte und sich für die emotionalen Menschenrechte der Menschen einsetzte.",
      "fr": "Un éminent philosophe, mathématicien et philologue qui a défié l'orthodoxie néo-confucéenne rigide et défendu les droits émotionnels de l'homme.",
      "ru": "Выдающийся философ, математик и филолог, бросивший вызов жесткой неоконфуцианской ортодоксии и выступавший за эмоциональные права человека.",
      "ko": "경직된 성리학의 정통성에 도전하고 인간의 정서적 권리를 옹호한 저명한 철학자, 수학자, 문헌학자.",
      "ja": "著名な哲学者、数学者、文献学者であり、厳格な朱子学の正統性に異議を唱え、人権の感情的権利を主張しました。",
      "lo": "ເປັນນັກປັດຊະຍາ, ນັກຄະນິດສາດ, ແລະນັກປັດຊະຍາທີ່ໂດດເດັ່ນທີ່ທ້າທາຍການດັ້ງເດີມຂອງ Neo-Confucian ທີ່ເຂັ້ມງວດ ແລະສະໜັບສະໜູນສິດທິທາງດ້ານອາລົມຂອງມະນຸດ.",
      "th": "นักปรัชญา นักคณิตศาสตร์ และนักปรัชญาผู้มีชื่อเสียง ผู้ท้าทายลัทธิขงจื้อใหม่ที่เข้มงวด และสนับสนุนสิทธิทางอารมณ์ของมนุษย์",
      "ms": "Seorang ahli falsafah, ahli matematik, dan ahli filologi terkemuka yang mencabar ortodoksi Neo-Confucian yang tegar dan memperjuangkan hak emosi manusia."
    },
    "achievements": {
      "es": "Hizo importantes avances en geometría, astronomía y etimología. Autor del 'Comentario sobre el estudio probatorio de Mencio'.",
      "pt-BR": "Fez avanços importantes em geometria, astronomia e etimologia. De autoria de 'Comentário sobre o estudo evidencial de Mencius'.",
      "de": "Erzielte wichtige Fortschritte in der Geometrie, Astronomie und Etymologie. Verfasster „Kommentar zur Evidential Study of Mencius“.",
      "fr": "A fait des progrès importants en géométrie, en astronomie et en étymologie. Auteur de « Commentaire sur l'étude des preuves de Mencius ».",
      "ru": "Сделал важные достижения в геометрии, астрономии и этимологии. Автор «Комментария к доказательному исследованию Мэн-цзы».",
      "ko": "기하학, 천문학, 어원학에서 중요한 발전을 이루었습니다. '맹자 증거 연구에 대한 논평' 저술.",
      "ja": "幾何学、天文学、語源学において重要な進歩を遂げました。著書に『孟子の実証研究注釈』。",
      "lo": "ໄດ້ມີຄວາມກ້າວຫນ້າທີ່ສໍາຄັນໃນເລຂາຄະນິດ, ດາລາສາດ, ແລະ etymology. ຂຽນ 'ຄໍາຄິດເຫັນກ່ຽວກັບການສຶກສາຫຼັກຖານຂອງ Mencius.'",
      "th": "ทำให้เกิดความก้าวหน้าที่สำคัญในด้านเรขาคณิต ดาราศาสตร์ และนิรุกติศาสตร์ ประพันธ์ 'ความเห็นเกี่ยวกับการศึกษาหลักฐานของ Mencius'",
      "ms": "Membuat kemajuan penting dalam geometri, astronomi, dan etimologi. Mengarang 'Ulasan pada Kajian Bukti Mencius.'"
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "夏完淳",
    "pinyin": "Xià Wán Chún",
    "dynasty": "Ming Dynasty",
    "era": "1631–1647 AD",
    "description": "A legendary child prodigy, poet, and patriotic general who composed mature classical poetry at age nine and died defending his country at age sixteen.",
    "achievement": "Wrote poems of extraordinary maturity and grief; revered as China's ultimate teenage national hero and martyr.",
    "relatedChars": [
      "诗",
      "烈",
      "勇",
      "才",
      "忠"
    ],
    "descriptions": {
      "es": "Un legendario niño prodigio, poeta y general patriótico que compuso poesía clásica madura a los nueve años y murió defendiendo a su país a los dieciséis.",
      "pt-BR": "Uma lendária criança prodígio, poeta e general patriótico que compôs poesia clássica madura aos nove anos e morreu defendendo seu país aos dezesseis.",
      "de": "Ein legendäres Wunderkind, Dichter und patriotischer General, der im Alter von neun Jahren reife klassische Gedichte verfasste und im Alter von 16 Jahren bei der Verteidigung seines Landes starb.",
      "fr": "Un enfant prodige légendaire, poète et général patriote qui a composé de la poésie classique mature à l'âge de neuf ans et est mort en défendant son pays à seize ans.",
      "ru": "Легендарный вундеркинд, поэт и генерал-патриот, сочинивший зрелую классическую поэзию в девять лет и погибший, защищая свою страну в шестнадцать лет.",
      "ko": "아홉 살에 성숙한 고전시를 짓고 열여섯 살에 조국을 지키다 세상을 떠난 전설적인 신동이자 시인, 애국 장군.",
      "ja": "伝説的な神童、詩人、愛国心のある将軍で、9歳で成熟した古典詩を作曲し、16歳で祖国を守って亡くなった。",
      "lo": "ນັກກະວີເດັກນ້ອຍຜູ້ມີຊື່ສຽງ, ນັກກະວີ, ແລະຜູ້ຮັກຊາດທີ່ປະພັນບົດກະວີຄລາສສິກທີ່ໃຫຍ່ເຕັມທີ່ໃນອາຍຸເກົ້າປີແລະເສຍຊີວິດເພື່ອປົກປ້ອງປະເທດຂອງລາວໃນອາຍຸສິບຫົກປີ.",
      "th": "เด็กอัจฉริยะในตำนาน กวี และนายพลผู้รักชาติ ผู้แต่งบทกวีคลาสสิกสำหรับผู้ใหญ่เมื่ออายุเก้าขวบ และเสียชีวิตเพื่อปกป้องประเทศของเขาเมื่ออายุสิบหก",
      "ms": "Seorang anak ajaib, penyair, dan jeneral patriotik legenda yang mengarang puisi klasik yang matang pada usia sembilan tahun dan meninggal dunia mempertahankan negaranya pada usia enam belas tahun."
    },
    "achievements": {
      "es": "Escribió poemas de extraordinaria madurez y dolor; venerado como el máximo héroe y mártir nacional adolescente de China.",
      "pt-BR": "Escreveu poemas de extraordinária maturidade e tristeza; reverenciado como o maior herói e mártir nacional adolescente da China.",
      "de": "Schrieb Gedichte von außergewöhnlicher Reife und Trauer; wird als Chinas ultimativer jugendlicher Nationalheld und Märtyrer verehrt.",
      "fr": "A écrit des poèmes d'une maturité et d'un chagrin extraordinaires ; vénéré comme l'ultime héros national adolescent et martyr de la Chine.",
      "ru": "Писал стихи необычайной зрелости и скорби; почитается как главный национальный герой и мученик Китая-подростка.",
      "ko": "비범한 성숙함과 슬픔을 담은 시를 썼습니다. 중국의 궁극적인 십대 민족 영웅이자 순교자로 존경받습니다.",
      "ja": "並外れた成熟と悲しみの詩を書きました。中国の究極の十代の国民的英雄および殉教者として尊敬されている。",
      "lo": "ໄດ້​ຂຽນ​ບົດ​ກະ​ວີ​ຂອງ​ການ​ໃຫຍ່​ເຕັມ​ທີ່​ຊຸມ​ສະ​ໄຫມ​ວິ​ແລະ​ຄວາມ​ໂສກ​ເສົ້າ​; ຖື​ເປັນ​ວິລະ​ຊົນ​ແລະ​ນັກຮົບ​ເສຍສະຫຼະ​ຊີວິດ​ເພື່ອ​ຊາດ​ຂອງ​ຈີນ.",
      "th": "เขียนบทกวีของวุฒิภาวะและความเศร้าโศกที่ไม่ธรรมดา ได้รับการยกย่องว่าเป็นวีรบุรุษและพลีชีพวัยรุ่นคนสำคัญของจีน",
      "ms": "Menulis puisi kematangan dan kesedihan yang luar biasa; dihormati sebagai wira negara remaja dan syahid utama China."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "钟子期",
    "pinyin": "Zhōng Zǐ Qī",
    "dynasty": "Spring and Autumn Period",
    "era": "6th century BC",
    "description": "A mythological music listener who could listen to Bo Ya's guqin playing and perfectly understand the inner thoughts (mountains and flowing water) of the musician.",
    "achievement": "Folklore archetype of the 'Zhiyin' (知音 - the soulmate who understands one's music/mind), celebrating spiritual friendship.",
    "relatedChars": [
      "听",
      "琴",
      "和",
      "雅",
      "知"
    ],
    "descriptions": {
      "es": "Un oyente de música mitológica que podía escuchar el guqin de Bo Ya y comprender perfectamente los pensamientos internos (montañas y agua corriente) del músico.",
      "pt-BR": "Um ouvinte de música mitológica que podia ouvir o guqin de Bo Ya tocando e compreender perfeitamente os pensamentos íntimos (montanhas e água corrente) do músico.",
      "de": "Ein Hörer mythologischer Musik, der Bo Yas Guqin-Spiel hören und die inneren Gedanken (Berge und fließendes Wasser) des Musikers perfekt verstehen konnte.",
      "fr": "Un auditeur de musique mythologique qui pouvait écouter le guqin de Bo Ya et comprendre parfaitement les pensées intérieures (montagnes et eau qui coule) du musicien.",
      "ru": "Мифологический слушатель музыки, который мог слушать игру гуциня Бо Я и прекрасно понимать сокровенные мысли (горы и текущая вода) музыканта.",
      "ko": "보야의 고금 연주를 듣고 악사의 내면(산과 흐르는 물)을 완벽하게 이해할 수 있는 신화음악 청취자.",
      "ja": "ボー・ヤの古琴の演奏を聴き、音楽家の内面（山と流れる水）を完全に理解することができる神話の音楽リスナー。",
      "lo": "ຜູ້ຟັງດົນຕີ mythological ຜູ້ທີ່ສາມາດຟັງ guqin ຂອງ Bo Ya ຫຼີ້ນແລະເຂົ້າໃຈຢ່າງສົມບູນກ່ຽວກັບຄວາມຄິດພາຍໃນ (ພູເຂົາແລະນ້ໍາໄຫຼ) ຂອງນັກດົນຕີ.",
      "th": "ผู้ฟังเพลงในตำนานที่สามารถฟังกู่ฉินเล่นของป๋อหยาและเข้าใจความคิดภายใน (ภูเขาและน้ำไหล) ของนักดนตรีได้อย่างสมบูรณ์แบบ",
      "ms": "Pendengar muzik mitologi yang boleh mendengar permainan guqin Bo Ya dan memahami dengan sempurna fikiran dalaman (gunung dan air yang mengalir) pemuzik."
    },
    "achievements": {
      "es": "Arquetipo folclórico del 'Zhiyin' (知音 - el alma gemela que entiende la propia música/mente), que celebra la amistad espiritual.",
      "pt-BR": "Arquétipo folclórico do 'Zhiyin' (知音 - a alma gêmea que entende a música/mente), celebrando a amizade espiritual.",
      "de": "Folklore-Archetyp des „Zhiyin“ (知音 – der Seelenverwandte, der die eigene Musik/den eigenen Geist versteht), der spirituelle Freundschaft feiert.",
      "fr": "Archétype folklorique du « Zhiyin » (知音 – l'âme sœur qui comprend sa musique/son esprit), célébrant l'amitié spirituelle.",
      "ru": "Фольклорный архетип «Чжиинь» (知音 - родственная душа, понимающая музыку/разум), прославляющий духовную дружбу.",
      "ko": "영적 우정을 기념하는 '지음'(지음 - 자신의 음악/마음을 이해하는 소울메이트)의 민속 원형입니다.",
      "ja": "精神的な友情を祝う、民間伝承の「知音」（知音 - 自分の音楽や心を理解するソウルメイト）の原型。",
      "lo": "ປະເພນີພື້ນເມືອງຂອງ 'Zhiyin' (知音 - ຈິດວິນຍານທີ່ເຂົ້າໃຈດົນຕີ / ຈິດໃຈຂອງຕົນເອງ), ສະເຫຼີມສະຫຼອງມິດຕະພາບທາງວິນຍານ.",
      "th": "ต้นแบบคติชนของ 'Zhiyin' (知音 - เนื้อคู่ที่เข้าใจดนตรี/ความคิดของตนเอง) เฉลิมฉลองมิตรภาพทางจิตวิญญาณ",
      "ms": "Arketaip cerita rakyat 'Zhiyin' (知音 - pasangan jiwa yang memahami muzik/fikiran seseorang), meraikan persahabatan rohani."
    },
    "dynasties": {
      "es": "Período de primavera y otoño",
      "pt-BR": "Período de primavera e outono",
      "de": "Frühlings- und Herbstperiode",
      "fr": "Période Printemps et Automne",
      "ru": "Весенний и осенний период",
      "ko": "봄과 가을 기간",
      "ja": "春秋時代",
      "lo": "ລະດູໃບໄມ້ປົ່ງ ແລະລະດູໃບໄມ້ປົ່ງ",
      "th": "ช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง",
      "ms": "Tempoh Musim Bunga dan Musim Luruh"
    }
  },
  {
    "name": "卢照邻",
    "pinyin": "Lú Zhào Lín",
    "dynasty": "Tang Dynasty",
    "era": "637–689 AD",
    "description": "One of the 'Four Greats of the Early Tang' (初唐四杰) poets, celebrated for his long-form narrative poetry capturing metropolitan life.",
    "achievement": "Perfected early Tang poetry structures, writing rich verses filled with landscape details and romantic sentiments.",
    "relatedChars": [
      "诗",
      "文",
      "才",
      "逸",
      "雅"
    ],
    "descriptions": {
      "es": "Uno de los 'cuatro grandes poetas de los primeros Tang' (初唐四杰), célebre por su poesía narrativa de larga duración que captura la vida metropolitana.",
      "pt-BR": "Um dos poetas dos 'Quatro Grandes do Primeiro Tang' (初唐四杰), célebre por sua poesia narrativa longa que captura a vida metropolitana.",
      "de": "Einer der „Vier Großen des frühen Tang“ (初唐四杰)-Dichters, der für seine langen Erzählpoesien gefeiert wird, die das Leben in der Metropole einfangen.",
      "fr": "L'un des « quatre grands poètes des premiers Tang » (初唐四杰), célèbre pour sa poésie narrative de longue durée capturant la vie métropolitaine.",
      "ru": "Один из «четырех великих поэтов раннего Тан» (初唐四杰), прославившийся своей длинной повествовательной поэзией, отражающей столичную жизнь.",
      "ko": "당나라 사대(初唐4杰) 시인 중 한 명으로, 대도시 생활을 포착한 장문의 서사시로 유명합니다.",
      "ja": "「初唐四杰」の詩人の 1 人で、大都市の生活を捉えた長編物語詩で知られています。",
      "lo": "ຫນຶ່ງໃນນັກກະວີ 'ສີ່ທີ່ຍິ່ງໃຫຍ່ຂອງຕົ້ນ Tang' (初唐四杰), ສະເຫຼີມສະຫຼອງສໍາລັບ poet narrative ຮູບແບບຍາວຂອງລາວໄດ້ຈັບເອົາຊີວິດຂອງນະຄອນ.",
      "th": "หนึ่งในกวี 'สี่ผู้ยิ่งใหญ่ในยุค Tang ยุคแรก' (初唐四杰) ได้รับการยกย่องจากบทกวีบรรยายเรื่องยาวที่รวบรวมชีวิตในเมืองใหญ่",
      "ms": "Salah seorang penyair 'Four Greats of the Early Tang' (初唐四杰), diraikan kerana puisi naratif bentuk panjangnya yang menangkap kehidupan metropolitan."
    },
    "achievements": {
      "es": "Perfeccionó las primeras estructuras de la poesía Tang, escribiendo ricos versos llenos de detalles paisajísticos y sentimientos románticos.",
      "pt-BR": "Aperfeiçoou as primeiras estruturas da poesia Tang, escrevendo versos ricos cheios de detalhes de paisagens e sentimentos românticos.",
      "de": "Perfektionierte frühe Tang-Dichtungsstrukturen und schrieb reichhaltige Verse voller Landschaftsdetails und romantischer Gefühle.",
      "fr": "Perfectionnement des premières structures de la poésie Tang, écriture de vers riches remplis de détails paysagers et de sentiments romantiques.",
      "ru": "Совершенствовал раннюю структуру поэзии Тан, писал богатые стихи, наполненные пейзажными деталями и романтическими чувствами.",
      "ko": "초기 당나라 시의 구조를 완성하여 풍경의 세부 묘사와 낭만적인 감정으로 가득 찬 풍부한 시를 썼습니다.",
      "ja": "初期の唐の詩の構造を完成させ、風景の細部とロマンチックな感情に満ちた豊かな詩を書きました。",
      "lo": "ໂຄງ​ສ້າງ​ບົດ​ກະ​ວີ Tang ​ໃນ​ຕອນ​ຕົ້ນ​ທີ່​ດີ​ເລີດ, ຂຽນ​ບົດ​ຂຽນ​ທີ່​ເຕັມ​ໄປ​ດ້ວຍ​ລາຍ​ລະ​ອຽດ​ພູມ​ສັນ​ຖານ​ແລະ​ຈິດ​ໃຈ romantic.",
      "th": "โครงสร้างบทกวี Tang ยุคแรกที่สมบูรณ์แบบ การเขียนบทกวีที่เต็มไปด้วยรายละเอียดภูมิทัศน์และความรู้สึกโรแมนติก",
      "ms": "Menyempurnakan struktur puisi Tang awal, menulis ayat yang kaya dengan butiran landskap dan sentimen romantis."
    },
    "dynasties": {
      "es": "Dinastía Tang",
      "pt-BR": "Dinastia Tang",
      "de": "Tang-Dynastie",
      "fr": "Dynastie Tang",
      "ru": "Династия Тан",
      "ko": "당나라",
      "ja": "唐の時代",
      "lo": "ລາຊະວົງ Tang",
      "th": "ราชวงศ์ถัง",
      "ms": "Dinasti Tang"
    }
  },
  {
    "name": "郝懿行",
    "pinyin": "Hǎo Yì Xíng",
    "dynasty": "Qing Dynasty",
    "era": "1757–1825 AD",
    "description": "A distinguished classicist and naturalist who spent decades researching ancient geographical and agricultural texts, cataloging plants and birds.",
    "achievement": "Authored the definitive commentary on the ancient geographical classic 'Erya' (尔雅义疏), advancing linguistic and natural science studies.",
    "relatedChars": [
      "学",
      "博",
      "真",
      "草",
      "理"
    ],
    "descriptions": {
      "es": "Un distinguido clasicista y naturalista que pasó décadas investigando textos geográficos y agrícolas antiguos, catalogando plantas y aves.",
      "pt-BR": "Um ilustre classicista e naturalista que passou décadas pesquisando antigos textos geográficos e agrícolas, catalogando plantas e pássaros.",
      "de": "Ein angesehener Klassizist und Naturforscher, der jahrzehntelang alte geografische und landwirtschaftliche Texte erforschte und Pflanzen und Vögel katalogisierte.",
      "fr": "Un classique et naturaliste distingué qui a passé des décennies à rechercher des textes géographiques et agricoles anciens, à cataloguer les plantes et les oiseaux.",
      "ru": "Выдающийся классик и натуралист, посвятивший десятилетия исследованию древних географических и сельскохозяйственных текстов, каталогизации растений и птиц.",
      "ko": "고대 지리학 및 농업 문헌을 연구하고 식물과 새를 분류하는 데 수십 년을 보낸 뛰어난 고전주의자이자 박물학자입니다.",
      "ja": "著名な古典主義者であり博物学者であり、数十年をかけて古代の地理書や農業文書を研究し、植物や鳥類の目録を作成しました。",
      "lo": "ນັກຄລາສສິກທີ່ໂດດເດັ່ນ ແລະນັກທໍາມະຊາດທີ່ໃຊ້ເວລາຫຼາຍທົດສະວັດເພື່ອຄົ້ນຄວ້າບົດເລື່ອງທາງພູມສາດ ແລະກະສິກຳບູຮານ, ການຈັດລາຍການພືດ ແລະນົກ.",
      "th": "นักธรรมชาติวิทยาคลาสสิกและนักธรรมชาติวิทยาผู้มีชื่อเสียงซึ่งใช้เวลาหลายทศวรรษค้นคว้าตำราภูมิศาสตร์และเกษตรกรรมโบราณ จัดทำรายการพืชและนก",
      "ms": "Seorang klasikis dan naturalis terkenal yang menghabiskan beberapa dekad menyelidik teks geografi dan pertanian purba, mengkatalogkan tumbuhan dan burung."
    },
    "achievements": {
      "es": "Fue autor del comentario definitivo sobre el antiguo clásico geográfico 'Erya' (尔雅义疏), que promueve los estudios lingüísticos y de ciencias naturales.",
      "pt-BR": "Foi o autor do comentário definitivo sobre o antigo clássico geográfico 'Erya' (尔雅义疏), avançando nos estudos linguísticos e de ciências naturais.",
      "de": "Verfasste den maßgeblichen Kommentar zum antiken geografischen Klassiker „Erya“ (尔雅义疏) und förderte damit sprachliche und naturwissenschaftliche Studien.",
      "fr": "Auteur du commentaire définitif sur l'ancien classique géographique « Erya » (尔雅义疏), faisant progresser les études linguistiques et des sciences naturelles.",
      "ru": "Автор исчерпывающего комментария к древней классической географической книге «Эрия» (尔雅义疏), способствующей развитию лингвистических и естественнонаучных исследований.",
      "ko": "고대 지리 고전 '에리아(尔雅义疏)'에 대한 최종적인 논평을 집필하여 언어학 및 자연과학 연구를 발전시켰습니다.",
      "ja": "古代地理学の古典「尔雅义疏」の決定的な解説を執筆し、言語学および自然科学の研究を前進させた。",
      "lo": "ຜູ້ຂຽນຄໍາຄິດຄໍາເຫັນທີ່ຊັດເຈນກ່ຽວກັບ 'Erya' (尔雅义疏), ການສຶກສາທາງດ້ານພາສາສາດແລະວິທະຍາສາດທໍາມະຊາດທີ່ກ້າວຫນ້າ.",
      "th": "เขียนบทวิจารณ์ขั้นสุดท้ายเกี่ยวกับ 'Erya' (尔雅义疏) ทางภูมิศาสตร์คลาสสิกโบราณ ซึ่งเป็นการพัฒนาการศึกษาด้านภาษาศาสตร์และวิทยาศาสตร์ธรรมชาติ",
      "ms": "Mengarang ulasan muktamad tentang klasik geografi purba 'Erya' (尔雅义疏), memajukan kajian linguistik dan sains semula jadi."
    },
    "dynasties": {
      "es": "Dinastía Qing",
      "pt-BR": "Dinastia Qing",
      "de": "Qing-Dynastie",
      "fr": "Dynastie Qing",
      "ru": "Династия Цин",
      "ko": "청나라",
      "ja": "清朝",
      "lo": "ລາຊະວົງຊິງ",
      "th": "ราชวงศ์ชิง",
      "ms": "Dinasti Qing"
    }
  },
  {
    "name": "熊廷弼",
    "pinyin": "Xióng Tíng Bì",
    "dynasty": "Ming Dynasty",
    "era": "1569–1625 AD",
    "description": "A prominent military strategist and general who successfully defended northeastern borders from foreign invasions with advanced fortifications.",
    "achievement": "Commanded the defense of Liaodong borders, developing tactical fortresses and establishing regional military stability.",
    "relatedChars": [
      "勇",
      "刚",
      "武",
      "坚",
      "忠"
    ],
    "descriptions": {
      "es": "Un destacado estratega militar y general que defendió con éxito las fronteras nororientales de las invasiones extranjeras con fortificaciones avanzadas.",
      "pt-BR": "Um proeminente estrategista militar e general que defendeu com sucesso as fronteiras do Nordeste contra invasões estrangeiras com fortificações avançadas.",
      "de": "Ein bekannter Militärstratege und General, der die nordöstlichen Grenzen mit fortschrittlichen Befestigungsanlagen erfolgreich vor ausländischen Invasionen verteidigte.",
      "fr": "Un éminent stratège militaire et général qui a défendu avec succès les frontières du nord-est contre les invasions étrangères grâce à des fortifications avancées.",
      "ru": "Выдающийся военный стратег и генерал, успешно защищавший северо-восточные границы от иностранных вторжений с помощью передовых укреплений.",
      "ko": "뛰어난 요새를 구축하여 외세의 침략으로부터 북동쪽 국경을 성공적으로 방어한 저명한 군사 전략가이자 장군입니다.",
      "ja": "著名な軍事戦略家であり将軍であり、高度な要塞によって外国の侵略から北東部の国境を守ることに成功しました。",
      "lo": "ເປັນນັກຍຸດທະສາດການທະຫານທີ່ໂດດເດັ່ນ ແລະເປັນນາຍພົນທີ່ໄດ້ປ້ອງກັນຊາຍແດນທາງຕາເວັນອອກສຽງເໜືອຢ່າງສຳເລັດຜົນຈາກການຮຸກຮານຂອງຕ່າງປະເທດດ້ວຍປ້ອມປ້ອງກັນທີ່ກ້າວໜ້າ.",
      "th": "นักยุทธศาสตร์ทางทหารและนายพลผู้มีชื่อเสียงที่ประสบความสำเร็จในการป้องกันชายแดนภาคตะวันออกเฉียงเหนือจากการรุกรานจากต่างประเทศด้วยป้อมปราการขั้นสูง",
      "ms": "Seorang pakar strategi dan jeneral tentera terkemuka yang berjaya mempertahankan sempadan timur laut daripada pencerobohan asing dengan kubu maju."
    },
    "achievements": {
      "es": "Dirigió la defensa de las fronteras de Liaodong, desarrolló fortalezas tácticas y estableció la estabilidad militar regional.",
      "pt-BR": "Comandou a defesa das fronteiras de Liaodong, desenvolvendo fortalezas táticas e estabelecendo a estabilidade militar regional.",
      "de": "Befahl die Verteidigung der Grenzen von Liaodong, baute taktische Festungen und sorgte für regionale militärische Stabilität.",
      "fr": "Commandé la défense des frontières du Liaodong, développant des forteresses tactiques et établissant la stabilité militaire régionale.",
      "ru": "Командовал обороной границ Ляодуна, развивал тактические крепости и устанавливал военную стабильность в регионе.",
      "ko": "요동 국경 방어를 지휘하고 전술 요새를 개발하며 지역 군사 안정을 확립했습니다.",
      "ja": "遼東国境の防衛を指揮し、戦術的要塞を発展させ、地域の軍事的安定を確立した。",
      "lo": "ບັນຊາ​ການ​ປ້ອງ​ກັນ​ຊາຍ​ແດນ Liaodong, ພັດທະນາ​ປ້ອມ​ຍຸດ​ທະ​ສາດ ​ແລະ ສ້າງ​ສະຖຽນ​ລະ​ພາບ​ທາງ​ການ​ທະຫານ​ໃນ​ພາກ​ພື້ນ.",
      "th": "บัญชาการป้องกันชายแดนเหลียวตง พัฒนาป้อมปราการทางยุทธวิธี และสร้างเสถียรภาพทางการทหารในภูมิภาค",
      "ms": "Memerintahkan pertahanan sempadan Liaodong, membangunkan kubu taktikal dan mewujudkan kestabilan tentera serantau."
    },
    "dynasties": {
      "es": "Dinastía Ming",
      "pt-BR": "Dinastia Ming",
      "de": "Ming-Dynastie",
      "fr": "Dynastie Ming",
      "ru": "Династия Мин",
      "ko": "명나라",
      "ja": "明代",
      "lo": "ລາຊະວົງ Ming",
      "th": "ราชวงศ์หมิง",
      "ms": "Dinasti Ming"
    }
  },
  {
    "name": "邵雍",
    "pinyin": "Shào Yōng",
    "dynasty": "Song Dynasty",
    "era": "1011–1077 AD",
    "description": "A major Neo-Confucian philosopher, cosmologist, and poet who developed mathematical systems based on the I Ching to explain cosmic changes.",
    "achievement": "Authored the cosmological text 'Huangji Jingshi' and wrote beautiful, philosophical poems celebrating spring, flowers, and natural harmony.",
    "relatedChars": [
      "理",
      "学",
      "和",
      "易",
      "诗"
    ],
    "descriptions": {
      "es": "Importante filósofo, cosmólogo y poeta neoconfuciano que desarrolló sistemas matemáticos basados ​​en el I Ching para explicar los cambios cósmicos.",
      "pt-BR": "Um importante filósofo, cosmólogo e poeta neoconfucionista que desenvolveu sistemas matemáticos baseados no I Ching para explicar as mudanças cósmicas.",
      "de": "Ein bedeutender neokonfuzianischer Philosoph, Kosmologe und Dichter, der auf dem I Ging basierende mathematische Systeme entwickelte, um kosmische Veränderungen zu erklären.",
      "fr": "Philosophe, cosmologue et poète néo-confucéen majeur qui a développé des systèmes mathématiques basés sur le Yi Ching pour expliquer les changements cosmiques.",
      "ru": "Крупный неоконфуцианский философ, космолог и поэт, разработавший математические системы, основанные на «И Цзин», для объяснения космических изменений.",
      "ko": "우주 변화를 설명하기 위해 역경을 기반으로 수학적 시스템을 개발한 주요 성리학 철학자, 우주론자, 시인입니다.",
      "ja": "主要な朱子学哲学者、宇宙学者、詩人であり、宇宙の変化を説明するために易経に基づいて数学的システムを開発しました。",
      "lo": "ເປັນນັກປັດຊະຍາ Neo-Confucian ທີ່ສໍາຄັນ, cosmologist, ແລະນັກກະວີຜູ້ທີ່ພັດທະນາລະບົບຄະນິດສາດໂດຍອີງໃສ່ I Ching ເພື່ອອະທິບາຍການປ່ຽນແປງ cosmic.",
      "th": "นักปรัชญา นักจักรวาลวิทยา และกวีชาวนีโอ-ขงจื๊อคนสำคัญ ผู้พัฒนาระบบทางคณิตศาสตร์โดยใช้ I Ching เพื่ออธิบายการเปลี่ยนแปลงของจักรวาล",
      "ms": "Seorang ahli falsafah, kosmologi, dan penyair Neo-Confucian utama yang membangunkan sistem matematik berdasarkan I Ching untuk menerangkan perubahan kosmik."
    },
    "achievements": {
      "es": "Fue autor del texto cosmológico 'Huangji Jingshi' y escribió hermosos poemas filosóficos que celebran la primavera, las flores y la armonía natural.",
      "pt-BR": "Foi autor do texto cosmológico 'Huangji Jingshi' e escreveu belos poemas filosóficos celebrando a primavera, as flores e a harmonia natural.",
      "de": "Verfasste den kosmologischen Text „Huangji Jingshi“ und schrieb wunderschöne, philosophische Gedichte, in denen er den Frühling, Blumen und natürliche Harmonie feierte.",
      "fr": "Il est l'auteur du texte cosmologique « Huangji Jingshi » et a écrit de magnifiques poèmes philosophiques célébrant le printemps, les fleurs et l'harmonie naturelle.",
      "ru": "Автор космологического текста «Хуанцзи Цзинши» и написал прекрасные философские стихи, воспевающие весну, цветы и гармонию природы.",
      "ko": "우주론적 텍스트 '황지경시'를 저술했으며 봄, 꽃, 자연의 조화를 찬양하는 아름답고 철학적인 시를 썼습니다.",
      "ja": "宇宙論的なテキスト「黄辞経詩」を執筆し、春、花、自然の調和を祝う美しく哲学的な詩を書きました。",
      "lo": "ໄດ້​ປະ​ພັນ​ບົດ​ຄວາມ​ຂອງ​ຈັກ​ກະ​ວານ 'Huangji Jingshi' ແລະ​ໄດ້​ຂຽນ​ບົດ​ກະ​ວີ​ທີ່​ສວຍ​ງາມ​, ປັດ​ຊະ​ຍາ​ສະ​ເຫຼີມ​ສະ​ຫຼອງ​ພາກ​ຮຽນ spring​, ດອກ​ໄມ້​, ແລະ​ຄວາມ​ກົມ​ກຽວ​ຂອງ​ທໍາ​ມະ​ຊາດ​.",
      "th": "ประพันธ์ข้อความเกี่ยวกับจักรวาลวิทยา 'Huangji Jingshi' และเขียนบทกวีเชิงปรัชญาที่สวยงามเพื่อเฉลิมฉลองฤดูใบไม้ผลิ ดอกไม้ และความกลมกลืนของธรรมชาติ",
      "ms": "Mengarang teks kosmologi 'Huangji Jingshi' dan menulis puisi falsafah yang indah meraikan musim bunga, bunga dan keharmonian semula jadi."
    },
    "dynasties": {
      "es": "Dinastía Song",
      "pt-BR": "Dinastia Song",
      "de": "Song-Dynastie",
      "fr": "Dynastie Song",
      "ru": "Династия Сун",
      "ko": "송나라",
      "ja": "宋の時代",
      "lo": "ລາຊະວົງ Song",
      "th": "ราชวงศ์ซ่ง",
      "ms": "Dinasti Song"
    }
  }
];
