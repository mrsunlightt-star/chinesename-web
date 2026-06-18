import { HistoricalFigure } from './historical-figures';

export interface Surname {
  character: string;
  pinyin: string;
  meaning: string;
  origin: string;
  historicalFigures?: HistoricalFigure[];
  meanings?: Record<string, string>;
  origins?: Record<string, string>;
}

export const SURNAMES: Surname[] = [
  {
    "character": "王",
    "pinyin": "Wáng",
    "meaning": "King, Monarch",
    "origin": "The surname Wang literally means 'King' or 'Monarch.' It originated from descendants of royal families of the Zhou Dynasty who adopted the title of their ancestors as their surname. Historically, it is associated with the great calligrapher Wang Xizhi, whose 'Lanting Xu' is celebrated as the pinnacle of Chinese running script. This surname is culturally linked to the **Mao Gong Ding (毛公鼎)**, a royal Zhou Dynasty bronze tripod vessel famous for carrying the longest bronze inscription in the world, symbolizing royal mandate and early Chinese governance.",
    "meanings": {
      "es": "rey, monarca",
      "pt-BR": "Rei, Monarca",
      "de": "König, Monarch",
      "fr": "Roi, monarque",
      "ru": "Король, Монарх",
      "ko": "왕, 군주",
      "ja": "王様、君主",
      "lo": "ກະສັດ, ກະສັດ",
      "th": "กษัตริย์, พระมหากษัตริย์",
      "ms": "Raja, Raja"
    },
    "origins": {
      "es": "El apellido Wang significa literalmente \"Rey\" o \"Monarca\". Se originó a partir de descendientes de familias reales de la dinastía Zhou que adoptaron el título de sus antepasados ​​como apellido. Históricamente, se asocia con el gran calígrafo Wang Xizhi, cuyo 'Lanting Xu' se celebra como el pináculo de la escritura china. Este apellido está culturalmente vinculado al **Mao Gong Ding (毛公鼎)**, una vasija trípode de bronce de la dinastía Zhou real famosa por llevar la inscripción de bronce más larga del mundo, que simboliza el mandato real y el primer gobierno chino.",
      "pt-BR": "O sobrenome Wang significa literalmente 'Rei' ou 'Monarca'. Originou-se de descendentes de famílias reais da Dinastia Zhou que adotaram o título de seus ancestrais como sobrenome. Historicamente, está associado ao grande calígrafo Wang Xizhi, cujo 'Lanting Xu' é celebrado como o auge da escrita chinesa. Este sobrenome está culturalmente ligado ao **Mao Gong Ding (毛公鼎)**, um tripé de bronze da dinastia Zhou real, famoso por carregar a mais longa inscrição de bronze do mundo, simbolizando o mandato real e o início da governança chinesa.",
      "de": "Der Nachname Wang bedeutet wörtlich „König“ oder „Monarch“. Er stammt von Nachkommen königlicher Familien der Zhou-Dynastie ab, die den Titel ihrer Vorfahren als Nachnamen annahmen. Historisch gesehen wird es mit dem großen Kalligraphen Wang Xizhi in Verbindung gebracht, dessen „Lanting Xu“ als Höhepunkt der chinesischen Laufschrift gefeiert wird. Dieser Nachname ist kulturell mit dem **Mao Gong Ding (毛公鼎)** verbunden, einem bronzenen Dreibeinschiff der Zhou-Dynastie, das dafür bekannt ist, die längste Bronzeinschrift der Welt zu tragen, die königliches Mandat und frühe chinesische Regierungsführung symbolisiert.",
      "fr": "Le nom de famille Wang signifie littéralement « Roi » ou « Monarque ». Il est issu des descendants des familles royales de la dynastie Zhou qui ont adopté le titre de leurs ancêtres comme nom de famille. Historiquement, il est associé au grand calligraphe Wang Xizhi, dont le « Lanting Xu » est célébré comme le summum de l'écriture courante chinoise. Ce nom de famille est culturellement lié au **Mao Gong Ding (毛公鼎)**, un trépied en bronze royal de la dynastie Zhou, célèbre pour porter la plus longue inscription en bronze au monde, symbolisant le mandat royal et les débuts de la gouvernance chinoise.",
      "ru": "Фамилия Ван буквально означает «король» или «монарх». Оно произошло от потомков королевских семей династии Чжоу, которые приняли титул своих предков в качестве своей фамилии. Исторически он связан с великим каллиграфом Ван Сичжи, чей «Ланьтин Сюй» считается вершиной китайской беговой письменности. Эта фамилия культурно связана с **Мао Гун Дином (毛公鼎)**, бронзовым треножным сосудом королевской династии Чжоу, известным тем, что на нем находится самая длинная бронзовая надпись в мире, символизирующая королевский мандат и раннее китайское управление.",
      "ko": "왕(Wang)이라는 성은 문자 그대로 '왕' 또는 '군주'를 의미합니다. 이는 주(周)나라 왕실의 후손들이 조상의 칭호를 성(姓)으로 삼은 데서 유래한 것이다. 역사적으로 이는 중국 서체의 정점으로 칭송받는 '란정서'의 위대한 서예가 왕희지와 관련이 있습니다. 이 성은 문화적으로 **마오공딩(毛公鼎)**과 연결되어 있습니다. 이 선박은 왕실 명령과 초기 중국 통치를 상징하는 세계에서 가장 긴 청동 비문을 담고 있는 것으로 유명한 주왕조 왕실의 청동 삼각대 선박입니다.",
      "ja": "王という姓は文字通り「王」または「君主」を意味します。周王朝の王家の子孫が祖先の称号を姓としたことに由来します。歴史的には、この文字は偉大な書道家、王羲之と関連付けられており、彼の「Lanting Xu」は中国の行書の最高峰として称賛されています。この姓は、王室の委任と初期の中国統治を象徴する、世界最長の青銅製の碑文を載せたことで有名な周時代の王室青銅製三脚船である**毛公鼎(毛公鼎)**と文化的に結びついています。",
      "lo": "ນາມສະກຸນ Wang ຫມາຍຄວາມວ່າ \"ກະສັດ\" ຫຼື \"ກະສັດ\". ມັນ​ມາ​ຈາກ​ລູກ​ຫລານ​ຂອງ​ວົງ​ການ​ລາດ​ຊະ​ວົງ Zhou ທີ່​ໄດ້​ຮັບ​ຮອງ​ເອົາ​ຕໍາ​ແຫນ່ງ​ບັນ​ພະ​ບຸ​ລຸດ​ຂອງ​ເຂົາ​ເຈົ້າ​ເປັນ​ນາມ​ສະ​ກຸນ​ຂອງ​ເຂົາ​ເຈົ້າ​. ໃນປະຫວັດສາດ, ມັນພົວພັນກັບນັກຂຽນຕົວຂຽນທີ່ຍິ່ງໃຫຍ່ Wang Xizhi, ເຊິ່ງ 'Lanting Xu' ໄດ້ຖືກສະຫຼອງວ່າເປັນຈຸດສູງສຸດຂອງຕົວອັກສອນຈີນ. ນາມສະກຸນ​ນີ້​ແມ່ນ​ເຊື່ອມ​ໂຍງ​ທາງ​ດ້ານ​ວັດທະນະ​ທຳ​ກັບ **​ເໝົາກວາງ​ດິງ (毛公鼎)**, ​ເຮືອ​ຂາ​ຂາ​ຂາ​ຂາ​ອອກ​ຂອງ​ລາຊະວົງ​ໂຈ່​ວ​ທີ່​ມີ​ຊື່​ສຽງ​ໃນ​ການ​ບັນ​ຈາ​ຈາ​ຈາລຶກ​ທອງ​ແດງ​ທີ່​ຍາວ​ທີ່​ສຸດ​ໃນ​ໂລກ, ​ເປັນ​ສັນຍາ​ລັກ​ໃຫ້​ແກ່​ອຳນາດ​ການ​ປົກຄອງ​ຂອງ​ລາຊະວົງ ​ແລະ ການ​ປົກຄອງ​ຂອງ​ຈີນ.",
      "th": "นามสกุล Wang แปลว่า 'กษัตริย์' หรือ 'พระมหากษัตริย์' อย่างแท้จริง มีต้นกำเนิดมาจากลูกหลานของราชวงศ์ราชวงศ์โจวซึ่งใช้ตำแหน่งบรรพบุรุษเป็นนามสกุล ในอดีตมีความเกี่ยวข้องกับนักเขียนอักษรวิจิตรผู้ยิ่งใหญ่ Wang Xizhi ผู้ซึ่ง 'Lanting Xu' ได้รับการเฉลิมฉลองในฐานะจุดสุดยอดของอักษรวิ่งของจีน นามสกุลนี้มีความเชื่อมโยงทางวัฒนธรรมกับ **Mao Gong Ding (毛公鼎)** ซึ่งเป็นเรือขาตั้งสำริดของราชวงศ์โจวที่มีชื่อเสียงจากการถือจารึกทองสัมฤทธิ์ที่ยาวที่สุดในโลก ซึ่งเป็นสัญลักษณ์ของพระราชอาณัติและการปกครองของจีนในยุคแรก",
      "ms": "Nama keluarga Wang bermaksud 'Raja' atau 'Raja.' Ia berasal daripada keturunan keluarga diraja Dinasti Zhou yang menggunakan gelaran nenek moyang mereka sebagai nama keluarga mereka. Dari segi sejarah, ia dikaitkan dengan ahli kaligrafi hebat Wang Xizhi, yang 'Lanting Xu' diraikan sebagai kemuncak skrip larian Cina. Nama keluarga ini dikaitkan secara budaya dengan **Mao Gong Ding (毛公鼎)**, kapal tripod gangsa Dinasti Zhou yang terkenal kerana membawa inskripsi gangsa terpanjang di dunia, melambangkan mandat diraja dan pemerintahan awal China."
    }
  },
  {
    "character": "李",
    "pinyin": "Lǐ",
    "meaning": "Plum Tree",
    "origin": "The Li surname is legendary, tracing back to Li Er (Laozi), the founder of Daoism and author of the Tao Te Ching. It became the royal surname during the golden Tang Dynasty, founded by Emperor Li Shimin. Originally, the name derived from the court title of 'Li' (理), meaning judge, before adopting the homophonic plum tree character. Culturally, this surname is symbolized by the **Tang Dynasty Sancai Glazed Horses (唐三彩馬)**, reflecting the vitality, military strength, and open cosmopolitan nature of the Tang empire.",
    "meanings": {
      "es": "ciruelo",
      "pt-BR": "Ameixeira",
      "de": "Pflaumenbaum",
      "fr": "Prunier",
      "ru": "Сливовое дерево",
      "ko": "매화나무",
      "ja": "梅の木",
      "lo": "ຕົ້ນໄມ້ Plum",
      "th": "ต้นพลัม",
      "ms": "Pokok Plum"
    },
    "origins": {
      "es": "El apellido Li es legendario y se remonta a Li Er (Laozi), el fundador del taoísmo y autor del Tao Te Ching. Se convirtió en el apellido real durante la dorada dinastía Tang, fundada por el emperador Li Shimin. Originalmente, el nombre derivaba del título judicial de 'Li' (理), que significa juez, antes de adoptar el carácter homofónico del ciruelo. Culturalmente, este apellido está simbolizado por los **Caballos Glaseados Sancai de la Dinastía Tang (唐三彩馬)**, que reflejan la vitalidad, la fuerza militar y la naturaleza cosmopolita abierta del imperio Tang.",
      "pt-BR": "O sobrenome Li é lendário, remontando a Li Er (Laozi), o fundador do taoísmo e autor do Tao Te Ching. Tornou-se o sobrenome real durante a dourada Dinastia Tang, fundada pelo Imperador Li Shimin. Originalmente, o nome derivou do título de tribunal de 'Li' (理), que significa juiz, antes de adotar o caráter homofônico de ameixeira. Culturalmente, este sobrenome é simbolizado pelos **Cavalos Esmaltados Sancai da Dinastia Tang (唐三彩馬)**, refletindo a vitalidade, a força militar e a natureza cosmopolita aberta do império Tang.",
      "de": "Der Nachname Li ist legendär und geht auf Li Er (Laozi) zurück, den Begründer des Daoismus und Autor des Tao Te Ching. Während der goldenen Tang-Dynastie, die von Kaiser Li Shimin gegründet wurde, wurde es zum königlichen Nachnamen. Ursprünglich leitete sich der Name vom Gerichtstitel „Li“ (理) ab, was „Richter“ bedeutet, bevor er den homophonen Pflaumenbaumcharakter annahm. Kulturell wird dieser Nachname durch die **glasierten Sancai-Pferde (唐三彩馬)** der Tang-Dynastie symbolisiert, die die Vitalität, militärische Stärke und den offenen kosmopolitischen Charakter des Tang-Reiches widerspiegeln.",
      "fr": "Le nom de famille Li est légendaire et remonte à Li Er (Laozi), fondateur du taoïsme et auteur du Tao Te Ching. Il est devenu le nom de famille royal pendant la dynastie dorée Tang, fondée par l'empereur Li Shimin. À l'origine, le nom dérive du titre judiciaire de « Li » (理), signifiant juge, avant d'adopter le caractère homophonique de prunier. Culturellement, ce nom de famille est symbolisé par les **Chevaux glacés Sancai de la dynastie Tang (唐三彩馬)**, reflétant la vitalité, la force militaire et la nature cosmopolite ouverte de l'empire Tang.",
      "ru": "Фамилия Ли легендарна и восходит к Ли Эру (Лаоцзы), основателю даосизма и автору «Дао Дэ Цзин». Она стала королевской фамилией во времена золотой династии Тан, основанной императором Ли Шимином. Первоначально название произошло от судебного титула «Ли» (理), что означает судья, а затем было принято гомофонное иероглиф сливового дерева. В культурном отношении эта фамилия символизируется **Глазурными лошадьми Саньцай династии Тан (唐三彩馬)**, отражающими жизненную силу, военную мощь и открытый космополитический характер империи Тан.",
      "ko": "Li 성은 전설적이며 도교의 창시자이자 도덕경의 저자인 Li Er(Laozi)로 거슬러 올라갑니다. 이세민(Li Shimin) 황제가 건국한 황금 당나라 시대에 왕실의 성씨가 되었습니다. 원래 이름은 판사를 뜻하는 '리'라는 궁중 호칭에서 유래한 이름으로, 동음이의어 매화문자를 채택했다. 문화적으로 이 성은 당나라 제국의 활력, 군사적 힘, 개방적인 국제적 성격을 반영하는 **당나라 산채유마(唐三彩마)**로 상징됩니다.",
      "ja": "李姓は伝説的で、その起源は道教の創始者であり『道経経』の著者である李爾（老子）にまで遡ります。李世民皇帝が建国した黄金の唐時代に王室の姓になりました。もともとこの名前は、同音異義語の梅の文字を採用する前に、裁判官を意味する「理」の裁判所の称号に由来しました。文化的には、この姓は **唐時代の三彩馬 (唐三彩馬)** に象徴され、唐帝国の活力、軍事力、オープンな国際性を反映しています。",
      "lo": "ນາມສະກຸນ Li ແມ່ນນິທານ, ຕິດຕາມກັບ Li Er (Laozi), ຜູ້ກໍ່ຕັ້ງຂອງ Daoism ແລະຜູ້ຂຽນຂອງ Tao Te Ching. ມັນ​ໄດ້​ກາຍ​ເປັນ​ນາມ​ສະ​ກຸນ​ຕໍາ​ແຫນ່ງ​ໃນ​ໄລ​ຍະ​ລາ​ຊະ​ວົງ Tang ທອງ​, ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ໂດຍ Emperor Li Shimin​. ໃນເບື້ອງຕົ້ນ, ຊື່ທີ່ມາຈາກຊື່ສານຂອງ 'Li' (理), ຊຶ່ງຫມາຍຄວາມວ່າຜູ້ພິພາກສາ, ກ່ອນທີ່ຈະຮັບຮອງເອົາລັກສະນະຕົ້ນໄມ້ plum homophonic. ຕາມວັດທະນະທໍາ, ນາມສະກຸນນີ້ແມ່ນສັນຍາລັກໂດຍ ** ລາຊະວົງ Tang Sancai Glazed Horses (唐三彩馬)**, ສະທ້ອນໃຫ້ເຫັນເຖິງຄວາມມີຊີວິດຊີວາ, ຄວາມເຂັ້ມແຂງທາງທະຫານ, ແລະລັກສະນະທົ່ວໄປຂອງອານາຈັກ Tang.",
      "th": "นามสกุลหลี่เป็นตำนาน ย้อนกลับไปถึงหลี่เอ๋อ (ลาวซี) ผู้ก่อตั้งลัทธิเต๋าและผู้เขียนเต๋าเต๋อจิง มันกลายเป็นนามสกุลของราชวงศ์ในสมัยราชวงศ์ถังสีทอง ซึ่งก่อตั้งโดยจักรพรรดิหลี่ซือหมิน เดิมชื่อนี้ได้มาจากคำนำหน้าศาลว่า 'หลี่' (理) ซึ่งหมายถึงผู้พิพากษา ก่อนที่จะใช้คำเหมือนต้นพลัมแบบโฮโมโฟนิก ตามวัฒนธรรมแล้ว นามสกุลนี้เป็นสัญลักษณ์ของ **ม้าเคลือบซันไช่แห่งราชวงศ์ถัง (唐三彩馬)** ซึ่งสะท้อนถึงความมีชีวิตชีวา ความแข็งแกร่งทางการทหาร และธรรมชาติที่เปิดกว้างของอาณาจักรถัง",
      "ms": "Nama keluarga Li adalah legenda, menelusuri kembali kepada Li Er (Laozi), pengasas Daoisme dan pengarang Tao Te Ching. Ia menjadi nama keluarga diraja semasa Dinasti Tang emas, yang diasaskan oleh Maharaja Li Shimin. Pada asalnya, nama itu berasal daripada gelaran mahkamah 'Li' (理), yang bermaksud hakim, sebelum menggunakan watak pokok plum homophonic. Dari segi budaya, nama keluarga ini dilambangkan dengan **Kuda Kaca Sancai Dinasti Tang (唐三彩馬)**, mencerminkan daya hidup, kekuatan ketenteraan dan sifat kosmopolitan terbuka empayar Tang."
    }
  },
  {
    "character": "张",
    "pinyin": "Zhāng",
    "meaning": "To stretch, to open (a bow)",
    "origin": "The character Zhang depicts a hand stretching a bow. It originated from Hui, a grandson of the legendary Yellow Emperor, who invented the bow and arrow. As a reward, he was granted the surname Zhang. Notable historical figures include Zhang Qian, the diplomat who opened the Silk Road, and Zhang Heng, the polymath who invented the world's first seismoscope. Its cultural artifact is the **Gansu Bronze Running Horse (馬踏飛燕)**, representing the speed, archery prowess, and pioneering spirit of ancient explorers.",
    "meanings": {
      "es": "Estirar, abrir (un arco)",
      "pt-BR": "Esticar, abrir (uma reverência)",
      "de": "Dehnen, öffnen (eine Verbeugung)",
      "fr": "Pour s'étirer, pour ouvrir (un arc)",
      "ru": "Растянуть, раскрыть (лук)",
      "ko": "펴다, 펴다 (활을)",
      "ja": "伸ばす、開く（弓）",
      "lo": "ຢຽດ, ເປີດ (ກົ້ມ)",
      "th": "ยืด, เปิด (โค้งคำนับ)",
      "ms": "Untuk meregangkan, untuk membuka (busur)"
    },
    "origins": {
      "es": "El personaje Zhang representa una mano tensando un arco. Se originó en Hui, nieto del legendario Emperador Amarillo, quien inventó el arco y la flecha. Como recompensa, se le concedió el apellido Zhang. Entre las figuras históricas notables se incluyen Zhang Qian, el diplomático que abrió la Ruta de la Seda, y Zhang Heng, el erudito que inventó el primer sismoscopio del mundo. Su artefacto cultural es el **Caballo de carrera de bronce de Gansu (馬踏飛燕)**, que representa la velocidad, la destreza del tiro con arco y el espíritu pionero de los antiguos exploradores.",
      "pt-BR": "O personagem Zhang retrata uma mão esticando um arco. Originou-se de Hui, neto do lendário Imperador Amarelo, que inventou o arco e a flecha. Como recompensa, ele recebeu o sobrenome Zhang. Figuras históricas notáveis ​​incluem Zhang Qian, o diplomata que abriu a Rota da Seda, e Zhang Heng, o polímata que inventou o primeiro sismoscópio do mundo. Seu artefato cultural é o **Cavalo de Corrida de Bronze Gansu (馬踏飛燕)**, representando a velocidade, a habilidade no tiro com arco e o espírito pioneiro dos antigos exploradores.",
      "de": "Die Figur Zhang stellt eine Hand dar, die einen Bogen spannt. Es stammt von Hui, einem Enkel des legendären Gelben Kaisers, der Pfeil und Bogen erfunden hat. Als Belohnung wurde ihm der Nachname Zhang verliehen. Zu den bemerkenswerten historischen Persönlichkeiten zählen Zhang Qian, der Diplomat, der die Seidenstraße eröffnete, und Zhang Heng, der Universalgelehrte, der das erste Seismoskop der Welt erfand. Sein kulturelles Artefakt ist das **Gansu Bronze Running Horse (馬踏飛燕)**, das die Geschwindigkeit, das Können des Bogenschießens und den Pioniergeist antiker Entdecker repräsentiert.",
      "fr": "Le personnage Zhang représente une main tendant un arc. Il provient de Hui, petit-fils du légendaire Empereur Jaune, qui a inventé l'arc et les flèches. En récompense, il reçut le nom de famille Zhang. Parmi les personnages historiques notables figurent Zhang Qian, le diplomate qui a ouvert la Route de la Soie, et Zhang Heng, le mathématicien qui a inventé le premier sismoscope au monde. Son artefact culturel est le **Gansu Bronze Running Horse (馬踏飛燕)**, représentant la vitesse, les prouesses du tir à l'arc et l'esprit pionnier des anciens explorateurs.",
      "ru": "Персонаж Чжан изображает руку, натягивающую лук. Оно произошло от Хуэя, внука легендарного Желтого императора, который изобрел лук и стрелы. В награду ему была присвоена фамилия Чжан. Среди известных исторических личностей — Чжан Цянь, дипломат, открывший Шелковый путь, и Чжан Хэн, эрудит, изобретший первый в мире сейсмоскоп. Его культурным артефактом является **Бронзовый бегущий конь Ганьсу (馬踏飛燕)**, олицетворяющий скорость, мастерство стрельбы из лука и новаторский дух древних исследователей.",
      "ko": "Zhang이라는 캐릭터는 활을 뻗은 손을 묘사합니다. 활과 화살을 발명한 전설적인 황제(黃帝)의 손자 회(回)에게서 유래했다. 그 보상으로 그는 장(張)이라는 성을 받았습니다. 주목할만한 역사적 인물로는 실크로드를 개척한 외교관 장첸(Zhang Qian), 세계 최초의 지진계를 발명한 박식가 장헝(Zhang Heng) 등이 있습니다. 문화유물은 고대 탐험가의 속도, 궁술 기량, 개척 정신을 대표하는 **감숙 청동 달리는 말(마踏飛燕)**입니다.",
      "ja": "張というキャラクターは、弓を伸ばす手を描いています。弓矢を発明した伝説の黄帝の孫、慧に由来します。褒美として張姓を与えられた。著名な歴史上の人物には、シルクロードを開いた外交官の張騫や、世界初の地震計を発明した博学者の張恒などが挙げられます。その文化的遺物は **甘粛青銅走馬 (踏馬飛燕)** で、古代の探検家のスピード、アーチェリーの腕前、開拓者精神を表しています。",
      "lo": "ຕົວລະຄອນ Zhang ສະແດງໃຫ້ເຫັນມືທີ່ຍືດຄັນທະນູ. ມັນ​ມາ​ຈາກ Hui, ຫລານ​ຊາຍ​ຂອງ​ຈັກ​ກະ​ວານ​ສີ​ເຫຼືອງ​, ຜູ້​ທີ່​ໄດ້​ປະ​ດິດ​ສ້າງ​ທະ​ນູ​ແລະ​ລູກ​ທະ​ນູ​. ໃນຖານະເປັນລາງວັນ, ລາວໄດ້ຮັບນາມສະກຸນ Zhang. ຕົວເລກປະຫວັດສາດທີ່ໂດດເດັ່ນລວມມີ Zhang Qian, ນັກການທູດຜູ້ທີ່ເປີດເສັ້ນທາງສາຍໄໝ, ແລະ Zhang Heng, polymath ຜູ້ທີ່ປະດິດສ້າງ seismoscope ທໍາອິດຂອງໂລກ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ມ້າ​ແລ່ນ Gansu Bronze (馬踏飛燕)**, ເປັນ​ຕົວ​ແທນ​ຂອງ​ຄວາມ​ໄວ, ຄວາມ​ສາ​ມາດ​ຍິງ​ທະ​ນູ, ແລະ​ຈິດ​ໃຈ​ບຸກ​ເບີກ​ຂອງ​ນັກ​ຄົ້ນ​ຫາ​ໃນ​ສະ​ໄຫມ​ໂບ​ຮານ.",
      "th": "ตัวละคร Zhang พรรณนาถึงมือที่เหยียดคันธนู มีต้นกำเนิดมาจากฮุย หลานชายของจักรพรรดิเหลืองในตำนาน ผู้คิดค้นธนูและลูกธนู เพื่อเป็นรางวัล เขาได้รับนามสกุลจาง บุคคลสำคัญทางประวัติศาสตร์ ได้แก่ Zhang Qian นักการทูตที่เปิดเส้นทางสายไหม และ Zhang Heng ผู้รอบรู้ผู้คิดค้นเครื่องวัดแผ่นดินไหวเครื่องแรกของโลก สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ม้าวิ่งสีบรอนซ์กานซู (馬踏飛燕)** ซึ่งเป็นตัวแทนของความเร็ว ความสามารถในการยิงธนู และจิตวิญญาณแห่งการบุกเบิกของนักสำรวจในสมัยโบราณ",
      "ms": "Watak Zhang menggambarkan tangan menghulurkan busur. Ia berasal dari Hui, cucu kepada Maharaja Kuning yang lagenda, yang mencipta busur dan anak panah. Sebagai ganjaran, dia diberi nama keluarga Zhang. Tokoh sejarah terkenal termasuk Zhang Qian, diplomat yang membuka Jalan Sutera, dan Zhang Heng, polimat yang mencipta seismoskop pertama di dunia. Artifak budayanya ialah **Kuda Larian Gangsa Gangsu (馬踏飛燕)**, yang mewakili kepantasan, kehebatan memanah dan semangat perintis penjelajah purba."
    }
  },
  {
    "character": "刘",
    "pinyin": "Liú",
    "meaning": "To kill, battle-axe",
    "origin": "The Liu surname represents imperial leadership, being the ruling family of the Han Dynasty founded by Liu Bang. The Han Dynasty established the cultural and philosophical foundations of China. Historically, it represents military might and administrative wisdom. It is closely linked to the **Jade Shroud Sewn with Gold Wire (金縷玉衣)**, an extraordinary Han Dynasty imperial burial suit made of thousands of jade pieces, symbolizing immortality and the highest craftsmanship of the Han aristocracy.",
    "meanings": {
      "es": "Para matar, hacha de batalla",
      "pt-BR": "Para matar, machado de batalha",
      "de": "Zum Töten, Streitaxt",
      "fr": "Pour tuer, hache de combat",
      "ru": "Убить, боевой топор",
      "ko": "죽이기 위해, 전투 도끼",
      "ja": "殺すには戦斧",
      "lo": "ເພື່ອຂ້າ, ຮົບຕັດທອນລາຍຈ່າຍ",
      "th": "เพื่อฆ่าขวานรบ",
      "ms": "Untuk membunuh, perang-kapak"
    },
    "origins": {
      "es": "El apellido Liu representa el liderazgo imperial, siendo la familia gobernante de la dinastía Han fundada por Liu Bang. La dinastía Han estableció las bases culturales y filosóficas de China. Históricamente, representa el poder militar y la sabiduría administrativa. Está estrechamente relacionado con la **Sábana Santa de Jade Cosida con Hilo de Oro (金縷玉衣)**, un extraordinario traje funerario imperial de la Dinastía Han hecho de miles de piezas de jade, que simboliza la inmortalidad y la más alta artesanía de la aristocracia Han.",
      "pt-BR": "O sobrenome Liu representa a liderança imperial, sendo a família governante da Dinastia Han fundada por Liu Bang. A Dinastia Han estabeleceu as bases culturais e filosóficas da China. Historicamente, representa o poder militar e a sabedoria administrativa. Está intimamente ligado ao **Sudário de Jade Costurado com Fio de Ouro (金縷玉衣)**, um extraordinário traje funerário imperial da Dinastia Han feito de milhares de peças de jade, simbolizando a imortalidade e o mais alto artesanato da aristocracia Han.",
      "de": "Der Nachname Liu steht für die kaiserliche Führung und ist die herrschende Familie der von Liu Bang gegründeten Han-Dynastie. Die Han-Dynastie legte die kulturellen und philosophischen Grundlagen Chinas. Historisch gesehen repräsentiert es militärische Macht und administrative Weisheit. Es ist eng mit dem **mit Golddraht genähten Jade-Leichentuch (金縷玉衣)** verbunden, einem außergewöhnlichen kaiserlichen Grabgewand aus der Han-Dynastie, das aus Tausenden von Jadestücken besteht und Unsterblichkeit und höchste Handwerkskunst der Han-Aristokratie symbolisiert.",
      "fr": "Le nom de famille Liu représente le leadership impérial, étant la famille régnante de la dynastie Han fondée par Liu Bang. La dynastie Han a établi les fondements culturels et philosophiques de la Chine. Historiquement, il représente la puissance militaire et la sagesse administrative. Il est étroitement lié au **Suaire de jade cousu avec du fil d'or (金縷玉衣)**, un extraordinaire costume funéraire impérial de la dynastie Han composé de milliers de pièces de jade, symbolisant l'immortalité et le plus haut savoir-faire de l'aristocratie Han.",
      "ru": "Фамилия Лю представляет имперское руководство, будучи правящей семьей династии Хань, основанной Лю Бангом. Династия Хань заложила культурные и философские основы Китая. Исторически он олицетворяет военную мощь и административную мудрость. Он тесно связан с **Нефритовым саваном, прошитым золотой проволокой (金縷玉衣)**, необычным императорским погребальным костюмом династии Хань, сделанным из тысяч кусочков нефрита, символизирующим бессмертие и высочайшее мастерство ханьской аристократии.",
      "ko": "Liu 성은 Liu Bang이 세운 한 왕조의 지배 가문인 황실 리더십을 나타냅니다. 한 왕조는 중국의 문화적, 철학적 기반을 확립했습니다. 역사적으로 이는 군사력과 행정적 지혜를 상징합니다. 이는 수천 개의 옥 조각으로 만든 특별한 한 왕조 황실 수의인 **금선으로 수 놓은 옥 수의(金縷玉衣)**와 밀접하게 연결되어 있으며, 불멸과 한 귀족의 최고의 장인 정신을 상징합니다.",
      "ja": "劉姓は、劉邦によって設立された漢王朝の豪族であり、帝国のリーダーシップを表しています。漢王朝は中国の文化的および哲学的基盤を確立しました。歴史的には、それは軍事力と行政上の知恵を表しています。これは、不滅と漢貴族の最高の職人技を象徴する、何千もの翡翠のかけらで作られた特別な漢時代の皇室の埋葬服である **金線で縫い付けられた翡翠のシュラウド (金縷玉衣)** と密接に関連しています。",
      "lo": "ນາມ​ສະ​ກຸນ Liu ​ເປັນ​ຕົວ​ແທນ​ໃຫ້​ແກ່​ການ​ເປັນ​ຜູ້​ນຳ​ຂອງ​ຈັກ​ກະ​ພັດ, ເປັນ​ຄອບ​ຄົວ​ປົກ​ຄອງ​ຂອງ​ລາ​ຊະ​ວົງ Han ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ໂດຍ Liu Bang. ລາຊະວົງ Han ໄດ້​ສ້າງ​ພື້ນຖານ​ວັດທະນະທຳ​ແລະ​ປັດຊະຍາ​ຂອງ​ຈີນ. ໃນປະຫວັດສາດ, ມັນເປັນຕົວແທນຂອງກໍາລັງທະຫານແລະປັນຍາບໍລິຫານ. ມັນເຊື່ອມຕໍ່ຢ່າງໃກ້ຊິດກັບ ** ຜ້າຫິນຫິນທີ່ຫຍິບດ້ວຍສາຍທອງ (金縷玉衣)** ເຊິ່ງເປັນຊຸດຝັງສົບຂອງລາຊະວົງ Han ພິເສດທີ່ເຮັດດ້ວຍຫີຫຼາຍພັນຊິ້ນ, ເປັນສັນຍາລັກຂອງຄວາມເປັນອະມະຕະ ແລະ ຝີມືອັນສູງສົ່ງຂອງຊົນຊັ້ນກຳມະກອນຊາວເຜົ່າ ຮານ.",
      "th": "นามสกุลหลิวแสดงถึงความเป็นผู้นำของจักรวรรดิ ซึ่งเป็นตระกูลผู้ปกครองของราชวงศ์ฮั่นที่ก่อตั้งโดยหลิวปัง ราชวงศ์ฮั่นได้สถาปนารากฐานทางวัฒนธรรมและปรัชญาของจีน ในอดีต มันแสดงถึงความแข็งแกร่งทางการทหารและภูมิปัญญาด้านการบริหาร มีความเชื่อมโยงอย่างใกล้ชิดกับ **ผ้าห่อศพหยกที่เย็บด้วยลวดทองคำ (金縷玉衣)** ซึ่งเป็นชุดฝังศพของจักรวรรดิฮั่นที่ไม่ธรรมดาซึ่งทำจากหยกหลายพันชิ้น ซึ่งเป็นสัญลักษณ์ของความเป็นอมตะและงานฝีมือชั้นสูงของขุนนางฮั่น",
      "ms": "Nama keluarga Liu mewakili kepimpinan empayar, menjadi keluarga pemerintah Dinasti Han yang diasaskan oleh Liu Bang. Dinasti Han menubuhkan asas budaya dan falsafah China. Dari segi sejarah, ia mewakili kekuatan ketenteraan dan kebijaksanaan pentadbiran. Ia berkait rapat dengan **Kafan Jade Dijahit dengan Kawat Emas (金縷玉衣)**, pakaian pengebumian empayar Dinasti Han yang luar biasa yang diperbuat daripada beribu-ribu kepingan jed, melambangkan keabadian dan ketukangan tertinggi golongan bangsawan Han."
    }
  },
  {
    "character": "陈",
    "pinyin": "Chén",
    "meaning": "To display, ancient",
    "origin": "The Chen surname originated from the ancient State of Chen during the Zhou Dynasty. Its descendants eventually migrated southward, making Chen one of the most prominent surnames in southern China and overseas. A legendary figure is Xuanzang (born Chen Yi), the Tang Dynasty Buddhist monk whose historic journey to India inspired the classic novel 'Journey to the West.' Its representative artifact is the **Longquan Celadon Vase (龍泉窯青瓷)**, representing southern elegance and jade-like glaze perfection.",
    "meanings": {
      "es": "Para mostrar, antiguo",
      "pt-BR": "Para exibir, antigo",
      "de": "Zum Ausstellen, uralt",
      "fr": "A afficher, ancien",
      "ru": "Чтобы показать, древний",
      "ko": "표시하려면 고대",
      "ja": "展示する、古代",
      "lo": "ເພື່ອສະແດງ, ວັດຖຸບູຮານ",
      "th": "เพื่อจัดแสดงโบราณสถาน",
      "ms": "Untuk dipamerkan, kuno"
    },
    "origins": {
      "es": "El apellido Chen se originó en el antiguo estado de Chen durante la dinastía Zhou. Sus descendientes finalmente emigraron hacia el sur, convirtiendo a Chen en uno de los apellidos más destacados del sur de China y del extranjero. Una figura legendaria es Xuanzang (nacido como Chen Yi), el monje budista de la dinastía Tang cuyo histórico viaje a la India inspiró la novela clásica \"Viaje al Oeste\". Su artefacto representativo es el **Jarrón Longquan Celadon (龍泉窯青瓷)**, que representa la elegancia sureña y la perfección del esmalte similar al jade.",
      "pt-BR": "O sobrenome Chen originou-se do antigo estado de Chen durante a Dinastia Zhou. Seus descendentes eventualmente migraram para o sul, tornando Chen um dos sobrenomes mais proeminentes no sul da China e no exterior. Uma figura lendária é Xuanzang (nascido Chen Yi), o monge budista da Dinastia Tang cuja viagem histórica à Índia inspirou o romance clássico 'Jornada ao Ocidente'. Seu artefato representativo é o **Vaso Longquan Celadon (龍泉窯青瓷)**, representando a elegância do sul e a perfeição do esmalte semelhante ao jade.",
      "de": "Der Familienname Chen stammt aus dem antiken Bundesstaat Chen während der Zhou-Dynastie. Seine Nachkommen wanderten schließlich nach Süden aus und machten Chen zu einem der bekanntesten Nachnamen in Südchina und Übersee. Eine legendäre Figur ist Xuanzang (geb. Chen Yi), der buddhistische Mönch der Tang-Dynastie, dessen historische Reise nach Indien den klassischen Roman „Reise in den Westen“ inspirierte. Ihr repräsentatives Artefakt ist die **Longquan Celadon Vase (龍泉窯青瓷)**, die südliche Eleganz und jadeartige Glasurperfektion repräsentiert.",
      "fr": "Le nom de famille Chen est originaire de l'ancien État de Chen pendant la dynastie Zhou. Ses descendants ont finalement migré vers le sud, faisant de Chen l'un des noms de famille les plus importants du sud de la Chine et d'outre-mer. Une figure légendaire est Xuanzang (né Chen Yi), le moine bouddhiste de la dynastie Tang dont le voyage historique en Inde a inspiré le roman classique « Voyage vers l'Ouest ». Son artefact représentatif est le **Vase Longquan Celadon (龍泉窯青瓷)**, représentant l'élégance du sud et la perfection de la glaçure semblable à celle du jade.",
      "ru": "Фамилия Чэнь произошла от древнего государства Чэнь во времена династии Чжоу. Его потомки в конечном итоге мигрировали на юг, что сделало Чэнь одной из самых известных фамилий на юге Китая и за рубежом. Легендарной фигурой является Сюаньцзан (урожденный Чэнь И), буддийский монах династии Тан, чье историческое путешествие в Индию послужило вдохновением для написания классического романа «Путешествие на Запад». Его представительным артефактом является **Ваза из селадона Лунцюань (龍泉窯青瓷)**, олицетворяющая южную элегантность и совершенство нефритовой глазури.",
      "ko": "진(陳) 성은 고대 주(周)나라 진(陳)나라에서 유래되었습니다. 그 후손은 결국 남쪽으로 이주하여 Chen을 중국 남부와 해외에서 가장 유명한 성 중 하나로 만들었습니다. 전설적인 인물은 당나라 불교 승려 Xuanzang(첸이 출생)입니다. 그는 역사적인 인도 여행을 통해 고전 소설 '서유기'에 영감을 받았습니다. 대표적인 유물은 **용천청자병(龍泉窯青瓷)**으로 남부의 우아함과 옥 같은 유약의 완벽함을 표현합니다.",
      "ja": "陳の姓は、周王朝時代の古代の陳に由来します。その子孫は最終的に南に移住し、チェンは中国南部および海外で最も著名な姓の 1 つになりました。伝説的な人物は、インドへの歴史的な旅が古典小説「西遊記」のインスピレーションとなった唐時代の僧侶、玄奘三蔵（本名は陳儀）です。その代表的な工芸品は **龍泉窯青瓷** で、南方の優雅さと翡翠のような釉薬の完璧さを表しています。",
      "lo": "ນາມສະກຸນ Chen ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ລັດ Chen ໃນ​ສະ​ໄຫມ​ລາ​ຊະ​ວົງ Zhou​. ເຊື້ອສາຍຂອງມັນໃນທີ່ສຸດໄດ້ອົບພະຍົບໄປທາງໃຕ້, ເຮັດໃຫ້ Chen ເປັນນາມສະກຸນທີ່ໂດດເດັ່ນທີ່ສຸດໃນພາກໃຕ້ຂອງຈີນ ແລະ ຕ່າງປະເທດ. ບຸກຄົນທີ່ມີຊື່ສຽງແມ່ນ Xuanzang (ເກີດ Chen Yi), ພຣະສົງພຸດທະສາສະ ໜາ ລາຊະວົງ Tang ທີ່ການເດີນທາງປະຫວັດສາດໄປອິນເດຍເປັນແຮງບັນດານໃຈຂອງນະວະນິຍາຍຄລາສສິກ 'Journey to the West'. ວັດຖຸບູຮານທີ່ເປັນຕົວແທນຂອງມັນແມ່ນ **Longquan Celadon Vase (龍泉窯青瓷)**, ເປັນຕົວແທນຂອງຄວາມສະຫງ່າງາມຂອງພາກໃຕ້ແລະຄວາມສົມບູນແບບ glaze ຄ້າຍຄື jade.",
      "th": "นามสกุลเฉินมีต้นกำเนิดมาจากรัฐเฉินโบราณในสมัยราชวงศ์โจว ในที่สุดลูกหลานก็อพยพไปทางใต้ ทำให้ Chen เป็นหนึ่งในนามสกุลที่โดดเด่นที่สุดในจีนตอนใต้และในต่างประเทศ บุคคลในตำนานคือ Xuanzang (เกิด Chen Yi) พระภิกษุในสมัยราชวงศ์ถังผู้การเดินทางทางประวัติศาสตร์สู่อินเดียเป็นแรงบันดาลใจให้กับนวนิยายคลาสสิกเรื่อง 'Journey to the West' สิ่งประดิษฐ์ที่เป็นตัวแทนของมันคือ **แจกันศิลาดลหลงฉวน (龍泉窯青瓷)** ซึ่งแสดงถึงความสง่างามทางตอนใต้และความสมบูรณ์แบบเคลือบคล้ายหยก",
      "ms": "Nama keluarga Chen berasal dari Negeri Chen purba semasa Dinasti Zhou. Keturunannya akhirnya berhijrah ke selatan, menjadikan Chen salah satu nama keluarga yang paling terkenal di selatan China dan luar negara. Tokoh legenda ialah Xuanzang (lahir Chen Yi), sami Buddha Dinasti Tang yang perjalanan bersejarahnya ke India mengilhami novel klasik 'Journey to the West.' Artifak wakilnya ialah **Pasu Celadon Longquan (龍泉窯青瓷)**, yang mewakili keanggunan selatan dan kesempurnaan sayu seperti jed."
    }
  },
  {
    "character": "杨",
    "pinyin": "Yáng",
    "meaning": "Poplar tree",
    "origin": "Derived from the ancient Duchy of Yang during the Zhou Dynasty, Yang became the imperial surname of the Sui Dynasty, which reunited China and built the Grand Canal. It is also famous for the 'Generals of the Yang Family,' a lineage of military commanders renowned for their extreme loyalty and defense of the Song Dynasty. Culturally, it is associated with the **Grand Canal Stone Reliefs and Bricks**, representing the engineering marvel of the Sui Dynasty and the resilient spirit of the Yang clan.",
    "meanings": {
      "es": "álamo",
      "pt-BR": "Álamo",
      "de": "Pappelbaum",
      "fr": "Peuplier",
      "ru": "Тополь",
      "ko": "포플러나무",
      "ja": "ポプラの木",
      "lo": "ຕົ້ນໄມ້ Poplar",
      "th": "ต้นป็อปลาร์",
      "ms": "Pokok poplar"
    },
    "origins": {
      "es": "Derivado del antiguo Ducado de Yang durante la Dinastía Zhou, Yang se convirtió en el apellido imperial de la Dinastía Sui, que unificó China y construyó el Gran Canal. También es famoso por los \"Generales de la Familia Yang\", un linaje de comandantes militares famosos por su extrema lealtad y defensa de la dinastía Song. Culturalmente, se asocia con los **Relieves de Piedra y Ladrillos del Gran Canal**, que representan la maravilla de la ingeniería de la dinastía Sui y el espíritu resistente del clan Yang.",
      "pt-BR": "Derivado do antigo Ducado de Yang durante a Dinastia Zhou, Yang tornou-se o sobrenome imperial da Dinastia Sui, que reuniu a China e construiu o Grande Canal. É também famosa pelos “Generais da Família Yang”, uma linhagem de comandantes militares conhecidos pela sua extrema lealdade e defesa da Dinastia Song. Culturalmente, está associado aos **Relevos e Tijolos de Pedra do Grande Canal**, representando a maravilha da engenharia da Dinastia Sui e o espírito resiliente do clã Yang.",
      "de": "Yang stammt aus dem alten Herzogtum Yang während der Zhou-Dynastie und wurde zum kaiserlichen Nachnamen der Sui-Dynastie, die China wieder vereinte und den Canal Grande baute. Es ist auch berühmt für die „Generäle der Yang-Familie“, eine Linie von Militärkommandanten, die für ihre extreme Loyalität und Verteidigung der Song-Dynastie bekannt sind. Kulturell wird es mit den **Steinreliefs und Ziegeln des Großen Kanals** in Verbindung gebracht, die das technische Wunderwerk der Sui-Dynastie und den widerstandsfähigen Geist des Yang-Clans repräsentieren.",
      "fr": "Dérivé de l'ancien duché de Yang sous la dynastie Zhou, Yang est devenu le nom de famille impérial de la dynastie Sui, qui a réuni la Chine et construit le Grand Canal. Elle est également célèbre pour les « Généraux de la famille Yang », une lignée de commandants militaires réputés pour leur extrême loyauté et leur défense de la dynastie Song. Culturellement, il est associé aux **reliefs en pierre et briques du Grand Canal**, représentant la merveille d'ingénierie de la dynastie Sui et l'esprit résilient du clan Yang.",
      "ru": "Происходя из древнего герцогства Ян во времена династии Чжоу, Ян стал императорской фамилией династии Суй, которая воссоединила Китай и построила Большой канал. Он также известен «генералами семьи Ян», родом военачальников, известным своей чрезвычайной преданностью и защитой династии Сун. В культурном отношении он ассоциируется с **Каменными рельефами и кирпичами Большого канала**, олицетворяющими инженерное чудо династии Суй и стойкий дух клана Ян.",
      "ko": "고대 주나라 양공국에서 유래한 양씨는 중국을 통일하고 대운하를 건설한 수나라의 성씨가 되었습니다. 송나라에 대한 극도의 충성심과 수호로 유명한 무장 가문인 '양씨 장수'로도 유명합니다. 문화적으로 이는 수 왕조의 공학적 경이로움과 양씨족의 강인한 정신을 대표하는 **대운하 석조 부조 및 벽돌**과 관련이 있습니다.",
      "ja": "楊は、周王朝時代の古代の楊公国に由来し、中国を統一し、大運河を建設した隋王朝の皇帝の姓になりました。また、宋王朝への極度の忠誠心と防衛で有名な武将の家系である「楊家の将軍」でも有名です。文化的には、**大運河の石のレリーフとレンガ**と関連付けられており、隋の驚異的な工学技術と楊氏の回復力のある精神を表しています。",
      "lo": "ມາຈາກ Duchy ບູຮານຂອງ Yang ໃນລາຊະວົງ Zhou, Yang ໄດ້ກາຍເປັນນາມສະກຸນຂອງ imperial ຂອງລາຊະວົງ Sui, ເຊິ່ງໄດ້ໂຮມຈີນຄືນໃຫມ່ແລະສ້າງ Grand Canal. ມັນ​ຍັງ​ມີ​ຊື່​ສຽງ​ສໍາ​ລັບ 'ນາຍ​ພົນ​ຂອງ​ຄອບ​ຄົວ Yang​'​, ເຊື້ອ​ສາຍ​ຂອງ​ຜູ້​ບັນ​ຊາ​ການ​ທະ​ຫານ​ທີ່​ມີ​ຊື່​ສຽງ​ສໍາ​ລັບ​ການ​ຈົງ​ຮັກ​ພັກ​ດີ​ທີ່​ສຸດ​ແລະ​ການ​ປ້ອງ​ກັນ​ຂອງ​ລາ​ຊະ​ວົງ​ຊົ້ງ​. ທາງ​ດ້ານ​ວັດ​ທະ​ນະ​ທໍາ​, ມັນ​ກ່ຽວ​ຂ້ອງ​ກັບ ** Grand Canal Stone Reliefs ແລະ bricks ** , ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ຄວາມ​ປະ​ເສີດ​ດ້ານ​ວິ​ສະ​ວະ​ກໍາ​ຂອງ​ລາ​ຊະ​ວົງ Sui ແລະ​ຈິດ​ວິນ​ຍານ​ຂອງ​ຕະ​ກູນ Yang ໄດ້​.",
      "th": "หยางได้มาจากราชรัฐหยางโบราณในสมัยราชวงศ์โจว โดยหยางกลายเป็นนามสกุลของราชวงศ์ซุย ซึ่งรวมประเทศจีนเข้าด้วยกันและสร้างคลองแกรนด์ นอกจากนี้ยังมีชื่อเสียงจาก 'นายพลแห่งตระกูลหยาง' ซึ่งเป็นสายเลือดของผู้บัญชาการทหารที่มีชื่อเสียงในด้านความภักดีและการปกป้องราชวงศ์ซ่งอย่างที่สุด ในเชิงวัฒนธรรม มีความเกี่ยวข้องกับ **ภาพนูนต่ำและอิฐหินแกรนด์คาแนล** ซึ่งแสดงถึงความมหัศจรรย์ทางวิศวกรรมของราชวงศ์ซุยและจิตวิญญาณที่เข้มแข็งของตระกูลหยาง",
      "ms": "Berasal daripada Kadipaten Yang purba semasa Dinasti Zhou, Yang menjadi nama keluarga empayar Dinasti Sui, yang menyatukan semula China dan membina Terusan Besar. Ia juga terkenal dengan 'Jeneral Keluarga Yang,' keturunan komander tentera yang terkenal kerana kesetiaan dan pertahanan mereka yang melampau terhadap Dinasti Song. Dari segi budaya, ia dikaitkan dengan **Grand Canal Stone Relief and Bricks**, mewakili keajaiban kejuruteraan Dinasti Sui dan semangat berdaya tahan puak Yang."
    }
  },
  {
    "character": "赵",
    "pinyin": "Zhào",
    "meaning": "To walk quickly, to hasten",
    "origin": "The ancestor of Zhao was Zaofu, a legendary charioteer for King Mu of Zhou, who was granted the city of Zhao for his valor. Zhao became the royal family name of the Song Dynasty. It is listed first in the classic book 'Hundred Family Surnames' (百家姓) because of Song imperial patronage. The Song Dynasty was an era of supreme artistic refinement, represented by **Song Ru Ware Porcelain (汝窯青瓷)**, a rare, sky-blue glaze of minimalist beauty representing the intellectual spirit and imperial taste of the Zhao dynasty.",
    "meanings": {
      "es": "Caminar rápido, apresurarse.",
      "pt-BR": "Andar rápido, apressar",
      "de": "Schnell gehen, sich beeilen",
      "fr": "Marcher vite, se hâter",
      "ru": "Быстро идти, спешить",
      "ko": "빨리 걷다, 서두르다",
      "ja": "急いで歩く、急いで歩く",
      "lo": "ຍ່າງໄວ, ເລັ່ງ",
      "th": "ที่จะเดินอย่างรวดเร็ว, เร่งรีบ",
      "ms": "Untuk berjalan dengan cepat, untuk mempercepatkan"
    },
    "origins": {
      "es": "El antepasado de Zhao fue Zaofu, un auriga legendario del rey Mu de Zhou, a quien se le concedió la ciudad de Zhao por su valor. Zhao se convirtió en el apellido real de la dinastía Song. Aparece en primer lugar en el libro clásico 'Cien apellidos de familias' (百家姓) debido al patrocinio imperial Song. La dinastía Song fue una era de supremo refinamiento artístico, representada por la **Porcelana Song Ru Ware (汝窯青瓷)**, un raro esmalte azul cielo de belleza minimalista que representa el espíritu intelectual y el gusto imperial de la dinastía Zhao.",
      "pt-BR": "O ancestral de Zhao foi Zaofu, um lendário cocheiro do rei Mu de Zhou, a quem foi concedida a cidade de Zhao por seu valor. Zhao tornou-se o nome da família real da Dinastia Song. Ele está listado em primeiro lugar no livro clássico 'Cem Sobrenomes de Família' (百家姓) por causa do patrocínio imperial Song. A Dinastia Song foi uma era de supremo refinamento artístico, representada pela **Porcelana Song Ru Ware (汝窯青瓷)**, um raro esmalte azul-celeste de beleza minimalista que representa o espírito intelectual e o gosto imperial da dinastia Zhao.",
      "de": "Der Vorfahre von Zhao war Zaofu, ein legendärer Wagenlenker von König Mu von Zhou, dem für seine Tapferkeit die Stadt Zhao verliehen wurde. Zhao wurde zum königlichen Familiennamen der Song-Dynastie. Im klassischen Buch „Hundert Familiennamen“ (百家姓) wird es aufgrund der kaiserlichen Schirmherrschaft von Song an erster Stelle aufgeführt. Die Song-Dynastie war eine Ära höchster künstlerischer Raffinesse, repräsentiert durch **Song Ru Ware Porcelain (汝窯青瓷)**, eine seltene, himmelblaue Glasur von minimalistischer Schönheit, die den intellektuellen Geist und den imperialen Geschmack der Zhao-Dynastie repräsentiert.",
      "fr": "L'ancêtre de Zhao était Zaofu, un conducteur de char légendaire du roi Mu de Zhou, qui reçut la ville de Zhao pour sa bravoure. Zhao est devenu le nom de la famille royale de la dynastie Song. Il est répertorié en premier dans le livre classique « Cent noms de famille » (百家姓) en raison du patronage impérial Song. La dynastie Song était une époque de raffinement artistique suprême, représentée par la **Song Ru Ware Porcelain (汝窯青瓷)**, une rare glaçure bleu ciel d'une beauté minimaliste représentant l'esprit intellectuel et le goût impérial de la dynastie Zhao.",
      "ru": "Предком Чжао был Цзаофу, легендарный возничий короля Чжоу Му, которому за доблесть был пожалован город Чжао. Чжао стал королевской фамилией династии Сун. Он указан первым в классической книге «Сто семейных фамилий» (百家姓) из-за покровительства императора Сун. Династия Сун была эпохой высшей художественной изысканности, представленной **Фарфором Сун Ру (汝窯青瓷)**, редкой небесно-голубой глазурью минималистской красоты, олицетворяющей интеллектуальный дух и имперский вкус династии Чжао.",
      "ko": "조(趙)의 조상은 조복(趙富)으로, 주(周)나라 목왕(穆王)의 전설적인 마차꾼이었는데, 그 공로로 조(趙)성을 하사받았다. 조(趙)는 송나라의 왕족이 되었습니다. 송나라의 후원으로 고전 『백가성(百家姓)』에 처음으로 기재되어 있다. 송나라는 조나라의 지적 정신과 황실 취향을 대표하는 희귀한 하늘색 유약으로 미니멀한 아름다움을 지닌 **송여자기(汝窯青瓷)**로 대표되는 최고의 예술적 세련미를 지닌 시대였습니다.",
      "ja": "趙の祖先は周の武王の伝説的な御者、趙府であり、その武勇により趙の都市が与えられた。趙は宋の王室の姓になりました。宋の皇室の後援により、古典的な本「百家姓」の最初に記載されています。宋代は、趙王朝の知的精神と帝国的趣味を代表するミニマルな美しさの珍しい空色の釉薬である**宋汝磁器 (許窯青瓷)** に代表される、最高の芸術的洗練の時代でした。",
      "lo": "ບັນ​ພະ​ບຸ​ລຸດ​ຂອງ Zhao ແມ່ນ Zaofu, ເປັນ​ລົດ​ຮົບ​ຕໍາ​ແຫນ່ງ​ຂອງ​ກະສັດ Mu ຂອງ Zhou, ຜູ້​ທີ່​ໄດ້​ຮັບ​ອະ​ນຸ​ຍາດ​ໃຫ້​ນະ​ຄອນ Zhao ສໍາ​ລັບ​ຄວາມ​ກ້າ​ຫານ​ຂອງ​ຕົນ​. Zhao ໄດ້​ກາຍ​ເປັນ​ຊື່​ຄອບ​ຄົວ​ຂອງ​ລາ​ຊະ​ວົງ Song​. ມັນ​ໄດ້​ຖືກ​ລະ​ບຸ​ໄວ້​ຄັ້ງ​ທໍາ​ອິດ​ໃນ​ປຶ້ມ​ຄລາ​ສ​ສິກ 'ຮ້ອຍ​ນາມ​ສະ​ກຸນ​' (百家姓​) ເນື່ອງ​ຈາກ​ວ່າ​ການ​ອຸ​ປະ​ຖໍາ​ຂອງ Song imperial​. ລາຊະວົງ​ຊົ້ງ​ແມ່ນ​ຍຸກ​ແຫ່ງ​ການ​ປະດິດ​ສ້າງ​ດ້ານ​ສິລະ​ປະ​ທີ່​ດີ​ເດັ່ນ, ​ເປັນ​ຕົວ​ແທນ​ໂດຍ **ຊົ້ງ​ຣູ​ແວ່​ປໍ​ຊ​ເລນ (汝窯青瓷)**, ເປັນ​ຮູບ​ເງົາ​ທີ່​ຫາ​ຍາກ​ໃນ​ທ້ອງຟ້າ​ທີ່​ມີ​ຄວາມ​ສວຍ​ງາມ​ແບບ​ນ້ອຍ​ທີ່​ເປັນ​ຕົວ​ແທນ​ໃຫ້​ແກ່​ຈິດ​ໃຈ​ປັນຍາ​ແລະ​ລົດ​ຊາດ​ຂອງ​ລາຊະວົງ Zhao.",
      "th": "บรรพบุรุษของ Zhao คือ Zaofu คนขับรถม้าในตำนานของกษัตริย์ Mu แห่ง Zhou ผู้ซึ่งได้รับมอบเมือง Zhao จากความกล้าหาญของเขา Zhao กลายเป็นพระราชวงศ์ของราชวงศ์ซ่ง มีการระบุไว้เป็นอันดับแรกในหนังสือคลาสสิก 'Hundred Family Surnames' (百家姓) เนื่องจากการอุปถัมภ์ของจักรพรรดิซ่ง ราชวงศ์ซ่งเป็นยุคแห่งความประณีตทางศิลปะขั้นสูงสุด นำเสนอโดย **เครื่องเคลือบ Song Ru Ware (汝窯青瓷)** ซึ่งเป็นเครื่องเคลือบสีฟ้าครามที่หายากของความงามแบบมินิมอล ซึ่งแสดงถึงจิตวิญญาณทางสติปัญญาและรสนิยมของจักรพรรดิแห่งราชวงศ์ Zhao",
      "ms": "Nenek moyang Zhao ialah Zaofu, seorang penunggang kuda legenda untuk Raja Mu Zhou, yang telah diberikan kota Zhao untuk keberaniannya. Zhao menjadi nama keluarga diraja Dinasti Song. Ia disenaraikan pertama dalam buku klasik 'Hundred Family Surnames' (百家姓) kerana naungan empayar Song. Dinasti Song ialah era pemurnian artistik tertinggi, diwakili oleh **Song Ru Ware Porcelain (汝窯青瓷)**, sayu biru langit yang jarang ditemui dengan keindahan minimalis yang mewakili semangat intelektual dan cita rasa empayar dinasti Zhao."
    }
  },
  {
    "character": "黄",
    "pinyin": "Huáng",
    "meaning": "Yellow, gold",
    "origin": "Huang is deeply linked to the Yellow River and the legendary Yellow Emperor (Huangdi), the mythological ancestor of the Chinese people. It originated from the ancient State of Huang during the Zhou Dynasty. Yellow represents the earth, gold, and imperial authority in Chinese culture. Its representative artifact is the **Neolithic Painted Pottery Basin with Human Mask and Fish Design (人面魚紋彩陶盆)** from the Yangshao culture, representing the early river-dwelling roots of the Huang clan.",
    "meanings": {
      "es": "amarillo, dorado",
      "pt-BR": "Amarelo, ouro",
      "de": "Gelb, Gold",
      "fr": "Jaune, or",
      "ru": "Желтый, золотой",
      "ko": "옐로우, 골드",
      "ja": "イエロー、ゴールド",
      "lo": "ສີເຫຼືອງ, ສີທອງ",
      "th": "สีเหลืองทอง",
      "ms": "Kuning, emas"
    },
    "origins": {
      "es": "Huang está profundamente vinculado al río Amarillo y al legendario Emperador Amarillo (Huangdi), el antepasado mitológico del pueblo chino. Se originó en el antiguo estado de Huang durante la dinastía Zhou. El amarillo representa la tierra, el oro y la autoridad imperial en la cultura china. Su artefacto representativo es el **Cuenco neolítico de cerámica pintada con máscara humana y diseño de pez (人面魚紋彩陶盆)** de la cultura Yangshao, que representa las primeras raíces ribereñas del clan Huang.",
      "pt-BR": "Huang está profundamente ligado ao Rio Amarelo e ao lendário Imperador Amarelo (Huangdi), o ancestral mitológico do povo chinês. Originou-se no antigo estado de Huang durante a dinastia Zhou. O amarelo representa a terra, o ouro e a autoridade imperial na cultura chinesa. Seu artefato representativo é a **Bacia de Cerâmica Pintada Neolítica com Máscara Humana e Desenho de Peixe (人面魚紋彩陶盆)** da cultura Yangshao, representando as primeiras raízes fluviais do clã Huang.",
      "de": "Huang ist eng mit dem Gelben Fluss und dem legendären Gelben Kaiser (Huangdi), dem mythologischen Vorfahren des chinesischen Volkes, verbunden. Es entstand im alten Bundesstaat Huang während der Zhou-Dynastie. Gelb steht in der chinesischen Kultur für Erde, Gold und kaiserliche Autorität. Sein repräsentatives Artefakt ist das **neolithische bemalte Keramikbecken mit menschlicher Maske und Fischmuster (人面魚紋彩陶盆)** aus der Yangshao-Kultur, das die frühen Flussbewohnerwurzeln des Huang-Clans darstellt.",
      "fr": "Huang est profondément lié au fleuve Jaune et au légendaire empereur jaune (Huangdi), l'ancêtre mythologique du peuple chinois. Il est originaire de l’ancien État de Huang sous la dynastie Zhou. Le jaune représente la terre, l'or et l'autorité impériale dans la culture chinoise. Son artefact représentatif est le **Bassin de poterie peinte néolithique avec un masque humain et un motif de poisson (人面魚紋彩陶盆)** de la culture Yangshao, représentant les premières racines fluviales du clan Huang.",
      "ru": "Хуан тесно связан с Желтой рекой и легендарным Желтым императором (Хуанди), мифологическим предком китайского народа. Он возник в древнем государстве Хуан во времена династии Чжоу. Желтый представляет землю, золото и имперскую власть в китайской культуре. Его типичным артефактом является **Неолитическая расписная керамическая чаша с человеческой маской и рисунком рыбы (人面魚紋彩陶盆)** из культуры Яншао, представляющая ранние речные корни клана Хуан.",
      "ko": "황은 황하 및 중국인의 신화적 조상인 전설적인 황제(황제)와 깊은 연관이 있습니다. 그것은 주(周)나라 때의 고대 황(黃)나라에서 유래되었다. 노란색은 중국 문화에서 흙, 금, 제국의 권위를 나타냅니다. 대표적인 유물은 양소문화의 **인면魚紋彩陶盆(인면魚紋彩陶盆)**으로, 초기 강에 거주했던 황족의 뿌리를 대표합니다.",
      "ja": "黄は黄河と、中国人の神話上の祖先である伝説の黄帝 (黄帝) と深く結びついています。周王朝時代の古代黄州に起源を持ちます。黄色は中国文化における土、金、帝国の権威を表します。その代表的な遺物は、揚韶文化の **新石器時代の人面魚紋彩陶盆 (人面魚紋彩陶盆)** で、黄氏の初期の河川居住のルーツを表しています。",
      "lo": "Huang ແມ່ນ​ເຊື່ອມ​ໂຍງ​ຢ່າງ​ເລິກ​ເຊິ່ງ​ກັບ​ແມ່​ນ້ຳ​ເຫຼືອງ​ແລະ​ເຈົ້າ​ຈັກ​ກະ​ພັດ​ສີ​ເຫຼືອງ (Huangdi), ບັນ​ພະ​ບຸ​ລຸດ mythological ຂອງ​ປະ​ຊາ​ຊົນ​ຈີນ. ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ວັດ​ຖຸ​ບູ​ຮານ​ຂອງ​ລັດ Huang ໃນ​ສະ​ໄຫມ​ລາ​ຊະ​ວົງ Zhou​. ສີ​ເຫຼືອງ​ເປັນ​ຕົວ​ແທນ​ຂອງ​ແຜ່ນ​ດິນ​ໂລກ​, ຄໍາ​, ແລະ​ສິດ​ອໍາ​ນາດ imperial ໃນ​ວັດ​ທະ​ນະ​ທໍາ​ຈີນ​. ເຄື່ອງປັ້ນດິນເຜົາທີ່ເປັນຕົວແທນຂອງມັນແມ່ນ ** ອ່າງເຄື່ອງປັ້ນດິນເຜົາສີ Neolithic ທີ່ມີຜ້າອັດດັງຂອງມະນຸດແລະປາ (人面魚紋彩陶盆)** ຈາກວັດທະນະທໍາ Yangshao, ເປັນຕົວແທນຂອງຮາກແມ່ນ້ໍາຕົ້ນຂອງຊົນເຜົ່າ Huang.",
      "th": "Huang มีความเชื่อมโยงอย่างลึกซึ้งกับแม่น้ำเหลืองและจักรพรรดิเหลืองในตำนาน (Huangdi) ซึ่งเป็นบรรพบุรุษในตำนานของชาวจีน มีต้นกำเนิดมาจากรัฐหวงโบราณในสมัยราชวงศ์โจว สีเหลือง หมายถึง แผ่นดิน ทองคำ และอำนาจของจักรพรรดิในวัฒนธรรมจีน สิ่งประดิษฐ์ที่เป็นตัวแทนของมันคือ **อ่างเครื่องปั้นดินเผาทาสียุคหินใหม่พร้อมการออกแบบหน้ากากมนุษย์และปลา (人的魚紋彩陶盆)** จากวัฒนธรรม Yangshao ซึ่งเป็นตัวแทนของรากฐานที่อาศัยอยู่ในแม่น้ำในยุคแรก ๆ ของตระกูล Huang",
      "ms": "Huang berkait rapat dengan Sungai Kuning dan Maharaja Kuning yang lagenda (Huangdi), nenek moyang mitologi orang Cina. Ia berasal dari Negeri Huang purba semasa Dinasti Zhou. Kuning mewakili bumi, emas, dan kuasa empayar dalam budaya Cina. Artifak perwakilannya ialah **Lembangan Tembikar Bercat Neolitik dengan Topeng Manusia dan Rekaan Ikan (人面魚紋彩陶盆)** daripada budaya Yangshao, yang mewakili akar awal puak Huang yang tinggal di sungai."
    }
  },
  {
    "character": "周",
    "pinyin": "Zhōu",
    "meaning": "Cycle, complete, Zhou Dynasty",
    "origin": "This surname directly honors the Zhou Dynasty, the longest-running dynasty in Chinese history and the cradle of Confucianism, Daoism, and classical ritual systems. Historically associated with Zhou Gong (Duke of Zhou), who established the rites and music system. Its cultural artifact is the **He Zun (何尊)**, a Zhou Dynasty ritual bronze vessel containing the earliest known written record of the term 'Zhongguo' (Middle Kingdom / China), symbolizing the cultural core of the Zhou name.",
    "meanings": {
      "es": "Ciclo, completo, dinastía Zhou.",
      "pt-BR": "Ciclo, completo, Dinastia Zhou",
      "de": "Zyklus, komplett, Zhou-Dynastie",
      "fr": "Cycle complet, dynastie Zhou",
      "ru": "Полный цикл, династия Чжоу",
      "ko": "순환, 완전, 주나라",
      "ja": "サイクル、完全、周王朝",
      "lo": "ວົງຈອນ, ສົມບູນ, ລາຊະວົງ Zhou",
      "th": "วงจร สมบูรณ์ ราชวงศ์โจว",
      "ms": "Kitaran, lengkap, Dinasti Zhou"
    },
    "origins": {
      "es": "Este apellido honra directamente a la dinastía Zhou, la dinastía más antigua de la historia china y cuna del confucianismo, el taoísmo y los sistemas rituales clásicos. Históricamente asociado con Zhou Gong (Duque de Zhou), quien estableció los ritos y el sistema musical. Su artefacto cultural es el **He Zun (何尊)**, una vasija ritual de bronce de la dinastía Zhou que contiene el registro escrito más antiguo conocido del término 'Zhongguo' (Reino Medio/China), que simboliza el núcleo cultural del nombre Zhou.",
      "pt-BR": "Este sobrenome homenageia diretamente a Dinastia Zhou, a dinastia mais antiga da história chinesa e o berço do confucionismo, do taoísmo e dos sistemas rituais clássicos. Historicamente associado a Zhou Gong (duque de Zhou), que estabeleceu os ritos e o sistema musical. Seu artefato cultural é o **He Zun (何尊)**, um vaso ritual de bronze da Dinastia Zhou contendo o registro escrito mais antigo conhecido do termo 'Zhongguo' (Reino Médio / China), simbolizando o núcleo cultural do nome Zhou.",
      "de": "Dieser Nachname ehrt direkt die Zhou-Dynastie, die am längsten bestehende Dynastie in der chinesischen Geschichte und die Wiege des Konfuzianismus, Daoismus und klassischer Ritualsysteme. Historisch gesehen mit Zhou Gong (Herzog von Zhou) verbunden, der die Rituale und das Musiksystem etablierte. Sein kulturelles Artefakt ist das **He Zun (何尊)**, ein rituelles Bronzegefäß aus der Zhou-Dynastie, das die früheste bekannte schriftliche Erwähnung des Begriffs „Zhongguo“ (Reich der Mitte/China) enthält und den kulturellen Kern des Namens Zhou symbolisiert.",
      "fr": "Ce nom de famille honore directement la dynastie Zhou, la dynastie la plus ancienne de l'histoire chinoise et le berceau du confucianisme, du taoïsme et des systèmes rituels classiques. Historiquement associé à Zhou Gong (duc de Zhou), qui a établi les rites et le système musical. Son artefact culturel est le **He Zun (何尊)**, un récipient rituel en bronze de la dynastie Zhou contenant la plus ancienne trace écrite connue du terme « Zhongguo » (Empire du Milieu / Chine), symbolisant le noyau culturel du nom Zhou.",
      "ru": "Эта фамилия напрямую отдает дань уважения династии Чжоу, старейшей династии в истории Китая и колыбели конфуцианства, даосизма и классических ритуальных систем. Исторически связан с Чжоу Гуном (герцогом Чжоу), который установил обряды и музыкальную систему. Его культурным артефактом является **Хе Цзунь (何尊)**, ритуальный бронзовый сосуд династии Чжоу, содержащий самое раннее известное письменное упоминание термина «Чжунго» (Срединное царство / Китай), символизирующего культурное ядро ​​имени Чжоу.",
      "ko": "이 성은 중국 역사상 가장 오래 지속된 왕조이자 유교, 도교 및 고전 의식 체계의 요람인 주 왕조를 직접적으로 기리는 것입니다. 역사적으로 의례와 음악 체계를 확립한 주공(주공)과 관련이 있습니다. 그 문화 유물은 '중국'(중국/중국)이라는 용어에 대한 최초의 기록이 들어 있는 저우 왕조의 의식 청동 그릇인 **허준(何尊)**이며, 이는 저우 이름의 문화적 핵심을 상징합니다.",
      "ja": "この姓は、中国史上最も長く続いた王朝であり、儒教、道教、古典的な儀式体系の発祥地である周王朝を直接称えています。歴史的には、儀式と音楽のシステムを確立した周公 (周公) と関係があります。その文化的遺物は、周王朝の祭祀用青銅器である **何尊 (何尊)** で、これには「中國」 (中王国 / 中国) という用語に関する知られている限り最古の文書記録が含まれており、周という名前の文化的核心を象徴しています。",
      "lo": "ນາມສະກຸນ​ນີ້​ໃຫ້​ກຽດ​ແກ່​ລາຊະວົງ​ໂຈ່​ວ​ໂດຍ​ກົງ, ​ເປັນ​ລາຊະວົງ​ທີ່​ຍາວ​ນານ​ທີ່​ສຸດ​ໃນ​ປະຫວັດສາດ​ຂອງ​ຈີນ ​ແລະ​ເປັນ​ວົງ​ຕະກຸນ​ຂອງ​ລັດທິ​ຂົງຈື້, ລັດທິດາ​ວ, ​ແລະ​ລະບົບ​ພິທີກຳ​ແບບ​ຄລາສສິກ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Zhou Gong (Duke of Zhou​)​, ຜູ້​ທີ່​ໄດ້​ສ້າງ​ຕັ້ງ​ຂຶ້ນ rites ແລະ​ລະ​ບົບ​ດົນ​ຕີ​. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **He Zun (何尊)**, ເປັນ​ກຳ​ປັ່ນ​ທອງ​ສຳ​ລິດ​ໃນ​ສະ​ໄໝ​ລາດ​ຊະ​ວົງ​ໂຈ່​ວ ທີ່​ບັນ​ຈຸ​ບັນ​ທຶກ​ເປັນ​ລາຍ​ລັກ​ອັກ​ສອນ​ທີ່​ຮູ້​ຈັກ​ທຳ​ອິດ​ຂອງ​ຄຳ​ວ່າ 'Zhongguo' (ອາ​ນາ​ຈັກ​ກາງ/ຈີນ), ເປັນ​ສັນ​ຍາ​ລັກ​ໃຫ້​ແກ່​ຫຼັກ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ຊື່ Zhou.",
      "th": "นามสกุลนี้เป็นเกียรติโดยตรงต่อราชวงศ์โจว ซึ่งเป็นราชวงศ์ที่ดำเนินมายาวนานที่สุดในประวัติศาสตร์จีน และเป็นแหล่งกำเนิดของลัทธิขงจื๊อ ลัทธิเต๋า และระบบพิธีกรรมคลาสสิก มีความเกี่ยวข้องทางประวัติศาสตร์กับ Zhou Gong (Duke of Zhou) ผู้ก่อตั้งพิธีกรรมและระบบดนตรี สิ่งประดิษฐ์ทางวัฒนธรรมของมันคือ **He Zun (何尊)** ซึ่งเป็นภาชนะสำริดสำหรับพิธีกรรมของราชวงศ์ Zhou บรรจุบันทึกลายลักษณ์อักษรที่เก่าแก่ที่สุดที่รู้จักของคำว่า 'Zhongguo' (อาณาจักรกลาง / จีน) ซึ่งเป็นสัญลักษณ์ของแกนกลางทางวัฒนธรรมของชื่อ Zhou",
      "ms": "Nama keluarga ini secara langsung menghormati Dinasti Zhou, dinasti yang paling lama berkuasa dalam sejarah China dan tempat lahirnya Konfusianisme, Taoisme dan sistem ritual klasik. Dari segi sejarah dikaitkan dengan Zhou Gong (Adipati Zhou), yang menubuhkan upacara dan sistem muzik. Artifak kebudayaannya ialah **He Zun (何尊)**, sebuah kapal gangsa ritual Dinasti Zhou yang mengandungi rekod bertulis terawal yang diketahui tentang istilah 'Zhongguo' (Kerajaan Tengah / China), melambangkan teras budaya nama Zhou."
    }
  },
  {
    "character": "吴",
    "pinyin": "Wú",
    "meaning": "Ancient state of Wu",
    "origin": "The Wu surname originates from the ancient State of Wu, located in the Yangtze River Delta. It represents the rich, aquatic culture of southeastern China. Notable figures include Sun Wu (better known as Sun Tzu), the general who wrote 'The Art of War' in the state of Wu. The surname is culturally represented by the **Sword of Goujian (越王勾踐劍)**, a legendary bronze sword from the Wu-Yue region that remains incredibly sharp and untarnished after 2,500 years, showcasing advanced ancient metallurgy.",
    "meanings": {
      "es": "Antiguo estado de Wu",
      "pt-BR": "Antigo estado de Wu",
      "de": "Alter Bundesstaat Wu",
      "fr": "Ancien état de Wu",
      "ru": "Древнее государство Ву",
      "ko": "고대 오(吳)나라",
      "ja": "呉の古代国家",
      "lo": "ລັດ​ວັດ​ຖຸ​ບູ​ຮານ​ຂອງ Wu​",
      "th": "สภาพโบราณของวู",
      "ms": "Negeri purba Wu"
    },
    "origins": {
      "es": "El apellido Wu tiene su origen en el antiguo estado de Wu, situado en el delta del río Yangtze. Representa la rica cultura acuática del sureste de China. Figuras notables incluyen a Sun Wu (más conocido como Sun Tzu), el general que escribió \"El arte de la guerra\" en el estado de Wu. El apellido está representado culturalmente por la **Espada de Goujian (越王勾踐劍)**, una espada de bronce legendaria de la región de Wu-Yue que permanece increíblemente afilada e intacta después de 2500 años, mostrando una metalurgia antigua avanzada.",
      "pt-BR": "O sobrenome Wu é originário do antigo estado de Wu, localizado no delta do rio Yangtze. Representa a rica cultura aquática do sudeste da China. Figuras notáveis ​​incluem Sun Wu (mais conhecido como Sun Tzu), o general que escreveu “A Arte da Guerra” no estado de Wu. O sobrenome é culturalmente representado pela **Espada de Goujian (越王勾踐劍)**, uma lendária espada de bronze da região de Wu-Yue que permanece incrivelmente afiada e imaculada após 2.500 anos, apresentando a metalurgia antiga avançada.",
      "de": "Der Familienname Wu stammt aus dem alten Bundesstaat Wu im Jangtse-Delta. Es repräsentiert die reiche Wasserkultur im Südosten Chinas. Zu den bemerkenswerten Persönlichkeiten gehört Sun Wu (besser bekannt als Sun Tzu), der General, der im Bundesstaat Wu „Die Kunst des Krieges“ schrieb. Der Nachname wird kulturell durch das **Schwert von Goujian (越王勾踐劍)** repräsentiert, ein legendäres Bronzeschwert aus der Wu-Yue-Region, das auch nach 2.500 Jahren noch unglaublich scharf und makellos ist und ein Beweis für fortschrittliche antike Metallurgie ist.",
      "fr": "Le nom de famille Wu provient de l’ancien État de Wu, situé dans le delta du fleuve Yangtze. Il représente la riche culture aquatique du sud-est de la Chine. Parmi les personnalités notables figurent Sun Wu (mieux connu sous le nom de Sun Tzu), le général qui a écrit « L'Art de la guerre » dans l'État de Wu. Le nom de famille est culturellement représenté par l'**Épée de Goujian (越王勾踐劍)**, une épée de bronze légendaire de la région de Wu-Yue qui reste incroyablement tranchante et intacte après 2 500 ans, mettant en valeur une métallurgie ancienne avancée.",
      "ru": "Фамилия У происходит от древнего государства У, расположенного в дельте реки Янцзы. Он представляет собой богатую водную культуру юго-восточного Китая. Среди известных фигур - Сунь У (более известный как Сунь Цзы), генерал, написавший «Искусство войны» в штате Ву. Фамилия в культурном отношении представлена ​​**Мечом Гуцзянь (越王勾踐劍)**, легендарным бронзовым мечом из региона У-Юэ, который остается невероятно острым и непотускневшим спустя 2500 лет, демонстрируя передовую древнюю металлургию.",
      "ko": "우(Wu) 성은 양쯔강 삼각주에 위치한 고대 우(Wu) 주에서 유래되었습니다. 이는 중국 남동부의 풍부한 수생 문화를 대표합니다. 주목할만한 인물로는 오(吳)나라에서 '손자병법'을 쓴 장군 손무(손자)가 있습니다. 성은 문화적으로 **구천검(越王勾踐劍)**으로 대표됩니다. 이 검은 오월(Wu-Yue) 지역의 전설적인 청동 검으로, 2,500년이 지난 후에도 놀라울 정도로 날카롭고 변색되지 않은 상태로 남아 있으며 첨단 고대 야금술을 보여줍니다.",
      "ja": "呉の姓は、長江デルタに位置する古代の呉州に由来します。中国南東部の豊かな水生文化を表しています。著名な人物には、呉国の「兵法」を著した将軍、孫武（孫子としてよく知られている）が含まれます。この姓は文化的には、呉越地方の伝説的な青銅の剣である **Goojian の剣 (越王勾踐劍)** によって表されており、2,500 年経っても信じられないほど鋭く、変色せず、高度な古代冶金術を示しています。",
      "lo": "ນາມ​ສະ​ກຸນ Wu ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ລັດ​ສະ​ໄໝ​ບູ​ຮານ Wu, ຕັ້ງ​ຢູ່​ເຂດ​ທົ່ງ​ພຽງ​ແມ່​ນ້ຳ​ຢາງ​ຊີ. ມັນເປັນຕົວແທນຂອງວັດທະນະທໍານ້ໍາອຸດົມສົມບູນຂອງພາກຕາເວັນອອກສຽງໃຕ້ຂອງຈີນ. ຕົວເລກທີ່ໂດດເດັ່ນລວມມີ Sun Wu (ທີ່ຮູ້ຈັກກັນດີໃນນາມ Sun Tzu), ນາຍພົນທີ່ຂຽນ 'The Art of War' ໃນລັດ Wu. ນາມສະກຸນແມ່ນເປັນຕົວແທນທາງດ້ານວັດທະນະທໍາໂດຍ **ດາບ Goujian (越王勾踐劍)**, ດາບທອງເຫລືອງທີ່ມີຊື່ສຽງຈາກເຂດ Wu-Yue ທີ່ຍັງຄົງແຫຼມແລະບໍ່ມີສີເຫລືອງຫຼັງຈາກ 2,500 ປີ, ສະແດງໃຫ້ເຫັນເຖິງໂລຫະວັດຖຸບູຮານທີ່ກ້າວຫນ້າ.",
      "th": "นามสกุล Wu มาจากรัฐ Wu โบราณที่ตั้งอยู่ในสามเหลี่ยมปากแม่น้ำแยงซี แสดงถึงวัฒนธรรมทางน้ำอันอุดมสมบูรณ์ของจีนตะวันออกเฉียงใต้ บุคคลสำคัญ ได้แก่ ซุนหวู่ (รู้จักกันดีในนามซุนวู) นายพลผู้เขียน 'ศิลปะแห่งสงคราม' ในรัฐหวู่ นามสกุลนี้แสดงตามวัฒนธรรมด้วย **ดาบ Goujian (越王勾踐劍)** ดาบทองสัมฤทธิ์ในตำนานจากภูมิภาค Wu-Yue ที่ยังคงความคมอย่างไม่น่าเชื่อและปราศจากมลทินหลังจาก 2,500 ปี จัดแสดงถึงวิทยาการโลหะวิทยาขั้นสูง",
      "ms": "Nama keluarga Wu berasal dari Negeri Wu purba, yang terletak di Delta Sungai Yangtze. Ia mewakili budaya akuatik yang kaya di tenggara China. Tokoh terkenal termasuk Sun Wu (lebih dikenali sebagai Sun Tzu), jeneral yang menulis 'The Art of War' di negeri Wu. Nama keluarga diwakili secara budaya oleh **Pedang Goujian (越王勾踐劍)**, pedang gangsa legenda dari wilayah Wu-Yue yang kekal sangat tajam dan tidak ternoda selepas 2,500 tahun, mempamerkan metalurgi kuno yang canggih."
    }
  },
  {
    "character": "徐",
    "pinyin": "Xú",
    "meaning": "Slow, gentle, composed",
    "origin": "The surname Xu originated from the ancient State of Xu, founded by Boyi, a minister who helped control the Great Flood during the Xia Dynasty. The character represents composure and a calm demeanor. A famous historic figure is Xu Fu, the court wizard sent by Emperor Qin Shi Huang to find the elixir of immortality, who eventually sailed to Japan. Its cultural artifact is the **Xu State Bronze Ding Vessels**, decorated with delicate geometric and snake patterns, representing the unique culture of the Huai River region.",
    "meanings": {
      "es": "Lento, gentil, sereno.",
      "pt-BR": "Lento, gentil, composto",
      "de": "Langsam, sanft, gelassen",
      "fr": "Lent, doux, composé",
      "ru": "Медленный, нежный, сдержанный",
      "ko": "느리다, 온화하다, 침착하다",
      "ja": "ゆっくり、優しく、落ち着いた",
      "lo": "ຊ້າ, ອ່ອນໂຍນ, ປະກອບ",
      "th": "ช้า อ่อนโยน สงบ",
      "ms": "Perlahan, lembut, tenang"
    },
    "origins": {
      "es": "El apellido Xu se originó en el antiguo Estado de Xu, fundado por Boyi, un ministro que ayudó a controlar la Gran Inundación durante la Dinastía Xia. El personaje representa compostura y un comportamiento tranquilo. Una figura histórica famosa es Xu Fu, el mago de la corte enviado por el emperador Qin Shi Huang para encontrar el elixir de la inmortalidad, que finalmente navegó a Japón. Su artefacto cultural son los **Vasos Ding de Bronce del Estado Xu**, decorados con delicados patrones geométricos y de serpientes, que representan la cultura única de la región del río Huai.",
      "pt-BR": "O sobrenome Xu originou-se do antigo Estado de Xu, fundado por Boyi, um ministro que ajudou a controlar o Grande Dilúvio durante a Dinastia Xia. O personagem representa compostura e comportamento calmo. Uma figura histórica famosa é Xu Fu, o mago da corte enviado pelo imperador Qin Shi Huang para encontrar o elixir da imortalidade, que acabou navegando para o Japão. Seu artefato cultural são os **Vasos Ding de Bronze do Estado de Xu**, decorados com delicados padrões geométricos e de cobra, representando a cultura única da região do Rio Huai.",
      "de": "Der Familienname Xu stammt aus dem alten Staat Xu, der von Boyi gegründet wurde, einem Minister, der während der Xia-Dynastie zur Kontrolle der Großen Flut beitrug. Der Charakter steht für Gelassenheit und ein ruhiges Auftreten. Eine berühmte historische Figur ist Xu Fu, der Hofzauberer, der von Kaiser Qin Shi Huang geschickt wurde, um das Elixier der Unsterblichkeit zu finden, und der schließlich nach Japan segelte. Sein kulturelles Artefakt sind die **Bronze-Ding-Gefäße des Staates Xu**, die mit zarten geometrischen Mustern und Schlangenmustern verziert sind und die einzigartige Kultur der Huai-Flussregion repräsentieren.",
      "fr": "Le nom de famille Xu provient de l'ancien État de Xu, fondé par Boyi, un ministre qui a aidé à contrôler le Grand Déluge pendant la dynastie Xia. Le personnage représente le sang-froid et une attitude calme. Un personnage historique célèbre est Xu Fu, le sorcier de la cour envoyé par l'empereur Qin Shi Huang pour trouver l'élixir d'immortalité, qui a finalement navigué vers le Japon. Son artefact culturel est le **Xu State Bronze Ding Vessels**, décoré de délicats motifs géométriques et de serpents, représentant la culture unique de la région de la rivière Huai.",
      "ru": "Фамилия Сюй произошла от древнего государства Сюй, основанного Бойи, министром, который помог контролировать Великий потоп во времена династии Ся. Характер олицетворяет хладнокровие и спокойное поведение. Известная историческая личность — Сюй Фу, придворный волшебник, посланный императором Цинь Шихуанди на поиски эликсира бессмертия, который в конце концов отплыл в Японию. Его культурным артефактом являются **Бронзовые сосуды Дин государства Сюй**, украшенные изящными геометрическими узорами и змеиными узорами, представляющие уникальную культуру региона реки Хуай.",
      "ko": "Xu라는 성은 Xia 왕조의 대홍수를 통제하는 데 도움을 준 장관 Boyi가 세운 고대 Xu 국가에서 유래되었습니다. 캐릭터는 평정심과 차분한 태도를 나타냅니다. 유명한 역사적 인물로는 진시황이 불로불사의 비약을 찾기 위해 파견한 궁중 마법사 쉬푸(Xu Fu)가 있는데, 그는 결국 일본으로 항해했습니다. 이곳의 문화 유물은 회강(Huai River) 지역의 독특한 문화를 대표하는 섬세한 기하학과 뱀 문양으로 장식된 **서주 청동 정 그릇**입니다.",
      "ja": "The surname Xu originated from the ancient State of Xu, founded by Boyi, a minister who helped control the Great Flood during the Xia Dynasty. The character represents composure and a calm demeanor.有名な歴史上の人物は、不老不死の秘薬を見つけるために秦の始皇帝から派遣され、最終的に日本へ航海した徐福です。その文化的工芸品は、繊細な幾何学模様と蛇の模様で装飾された **徐州青銅定器** で、淮河地域の独特な文化を表しています。",
      "lo": "ນາມສະກຸນ Xu ມີຕົ້ນກຳເນີດມາຈາກລັດ Xu ບູຮານ, ສ້າງຕັ້ງໂດຍ Boyi, ລັດຖະມົນຕີທີ່ຊ່ວຍຄວບຄຸມນໍ້າຖ້ວມໃຫຍ່ໃນສະໄໝລາຊະວົງ Xia. ລັກສະນະສະແດງເຖິງຄວາມສະບາຍໃຈ ແລະ ທ່າທາງທີ່ສະຫງົບສຸກ. ບຸກຄົນປະຫວັດສາດທີ່ມີຊື່ສຽງແມ່ນ Xu Fu, ຜູ້ຊ່ວຍສານໄດ້ສົ່ງໂດຍຈັກກະວານ Qin Shi Huang ເພື່ອຊອກຫາຢາ elixir ຂອງຄວາມເປັນອະມະຕະ, ເຊິ່ງໃນທີ່ສຸດໄດ້ເດີນທາງໄປຍີ່ປຸ່ນ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຮືອ​ບັນ​ຊີ​ທອງ​ແດງ Xu ລັດ** ທີ່​ໄດ້​ຕົກ​ແຕ່ງ​ດ້ວຍ​ລວດ​ລາຍ​ເລຂາ​ຄະ​ນິດ​ທີ່​ອ່ອນ​ໂຍນ​ແລະ​ຮູບ​ແບບ​ງູ, ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ວັດ​ທະ​ນະ​ທຳ​ທີ່​ເປັນ​ເອ​ກະ​ລັກ​ສະ​ເພາະ​ຂອງ​ເຂດ​ແມ່​ນ້ຳ​ຫ້ວຍ.",
      "th": "นามสกุล Xu มาจากรัฐ Xu โบราณ ก่อตั้งโดย Boyi ซึ่งเป็นรัฐมนตรีที่ช่วยควบคุมน้ำท่วมใหญ่ในสมัยราชวงศ์ Xia ตัวละครแสดงถึงความสงบและท่าทางที่สงบ บุคคลสำคัญทางประวัติศาสตร์ที่มีชื่อเสียงคือ Xu Fu พ่อมดในราชสำนักที่จักรพรรดิ Qin Shi Huang ส่งมาเพื่อค้นหาน้ำอมฤตแห่งความเป็นอมตะ ซึ่งในที่สุดก็ล่องเรือไปญี่ปุ่น ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **เรือสำริด Ding ของรัฐ Xu** ซึ่งตกแต่งด้วยรูปทรงเรขาคณิตอันละเอียดอ่อนและลวดลายงู ซึ่งแสดงถึงวัฒนธรรมอันเป็นเอกลักษณ์ของภูมิภาคแม่น้ำห้วย",
      "ms": "Nama keluarga Xu berasal dari Negeri Xu purba, yang diasaskan oleh Boyi, seorang menteri yang membantu mengawal Banjir Besar semasa Dinasti Xia. Watak mewakili ketenangan dan sikap tenang. Tokoh bersejarah yang terkenal ialah Xu Fu, ahli sihir mahkamah yang dihantar oleh Maharaja Qin Shi Huang untuk mencari penawar keabadian, yang akhirnya belayar ke Jepun. Artifak kebudayaannya ialah **Bejana Ding Gangsa Negeri Xu**, dihiasi dengan corak geometri dan ular yang halus, mewakili budaya unik di kawasan Sungai Huai."
    }
  },
  {
    "character": "孙",
    "pinyin": "Sūn",
    "meaning": "Grandchild, descendant",
    "origin": "Originating from the royal family of the Qi and Wei states during the Spring and Autumn period, Sun represents lineage continuity and legacy. Notable figures include the great military strategist Sun Tzu and Sun Yat-sen, the founding father of modern China. Its cultural artifact is the **Linyi Yinqueshan Bamboo Slips of Sun Tzu's Art of War (銀雀山漢簡)**, a discovery that confirmed the authenticity of ancient military texts and the timeless strategic wisdom of the Sun name.",
    "meanings": {
      "es": "Nieto, descendiente",
      "pt-BR": "Neto, descendente",
      "de": "Enkel, Nachkomme",
      "fr": "Petit-enfant, descendant",
      "ru": "Внук, потомок",
      "ko": "손자, 후손",
      "ja": "孫、子孫",
      "lo": "ຫລານ, ລູກຫລານ",
      "th": "หลาน, ทายาท",
      "ms": "Cucu, keturunan"
    },
    "origins": {
      "es": "Originario de la familia real de los estados Qi y Wei durante el período de primavera y otoño, Sun representa la continuidad y el legado del linaje. Entre las figuras notables se incluyen el gran estratega militar Sun Tzu y Sun Yat-sen, el padre fundador de la China moderna. Su artefacto cultural son las **Tablas de bambú Linyi Yinqueshan del arte de la guerra de Sun Tzu (銀雀山漢簡)**, un descubrimiento que confirmó la autenticidad de los antiguos textos militares y la eterna sabiduría estratégica del nombre del Sol.",
      "pt-BR": "Originário da família real dos estados de Qi e Wei durante o período da primavera e do outono, o Sol representa a continuidade e o legado da linhagem. Figuras notáveis ​​incluem o grande estrategista militar Sun Tzu e Sun Yat-sen, o pai fundador da China moderna. Seu artefato cultural é o **Linyi Yinqueshan Bamboo Slips of Sun Tzu's Art of War (銀雀山漢簡)**, uma descoberta que confirmou a autenticidade de antigos textos militares e a sabedoria estratégica atemporal do nome do Sol.",
      "de": "Sun stammt aus der königlichen Familie der Qi- und Wei-Staaten im Frühling und Herbst und steht für Kontinuität und Vermächtnis der Abstammung. Zu den bemerkenswerten Persönlichkeiten zählen der große Militärstratege Sun Tzu und Sun Yat-sen, der Gründervater des modernen China. Sein kulturelles Artefakt sind die **Linyi Yinqueshan-Bambusstreifen aus Sun Tzus Kriegskunst (銀雀山漢簡)**, eine Entdeckung, die die Authentizität alter Militärtexte und die zeitlose strategische Weisheit des Namens Sonne bestätigte.",
      "fr": "Originaire de la famille royale des États Qi et Wei au cours de la période du Printemps et de l'Automne, Sun représente la continuité et l'héritage de la lignée. Parmi les personnalités notables figurent le grand stratège militaire Sun Tzu et Sun Yat-sen, le père fondateur de la Chine moderne. Son artefact culturel est le **Linyi Yinqueshan Bamboo Slips of Sun Tzu's Art of War (銀雀山漢簡)**, une découverte qui a confirmé l'authenticité des textes militaires anciens et la sagesse stratégique intemporelle du nom Sun.",
      "ru": "Происходя из королевской семьи государств Ци и Вэй в период весны и осени, Сунь олицетворяет преемственность и наследие рода. Среди выдающихся личностей — великий военный стратег Сунь Цзы и Сунь Ятсен, отец-основатель современного Китая. Его культурным артефактом являются **Бамбуковые пластинки Линьи Инькешань из «Искусства войны Сунь Цзы» (銀雀山漢簡)**, открытие, которое подтвердило подлинность древних военных текстов и вневременную стратегическую мудрость имени Солнца.",
      "ko": "춘추시대 제나라와 위나라 왕실에서 유래한 손은 혈통의 연속성과 유산을 상징합니다. 주목할만한 인물로는 위대한 군사 전략가 손자(Sun Tzu)와 현대 중국의 창시자인 손중산(Sun Yat-sen)이 있습니다. 이곳의 문화 유물은 **린이 인객산 죽전(銀雀山한簡)**으로, 고대 군사 문서의 진위와 태양 이름의 시대를 초월한 전략적 지혜를 확인한 발견입니다.",
      "ja": "春秋時代の斉と魏の王家に由来する太陽は、血統の継続と遺産を表します。著名な人物には、偉大な軍事戦略家である孫子や、現代中国の建国の父である孫文が含まれます。その文化的遺物は **臨沂銀雀山漢簡孫子の兵法 (銀雀山漢簡)** であり、古代の軍事文書の信頼性と太陽の名前の時代を超越した戦略的知恵を裏付ける発見です。",
      "lo": "ຕົ້ນກໍາເນີດມາຈາກຄອບຄົວລາດຊະວົງຂອງລັດ Qi ແລະ Wei ໃນຊ່ວງລຶະເບິ່ງໃບໄມ້ຜລິແລະດູໃບໄມ້ລົ່ນ, Sun ເປັນຕົວແທນຂອງເຊື້ອສາຍແລະມໍລະດົກ. ຕົວ​ເລກ​ທີ່​ໜ້າ​ສັງ​ເກດ​ລວມ​ທັງ​ນັກ​ຍຸດ​ທະ​ສາດ​ການ​ທະ​ຫານ​ທີ່​ຍິ່ງ​ໃຫຍ່​ຂອງ Sun Tzu ແລະ Sun Yat-sen, ພໍ່​ກໍ່​ຕັ້ງ​ຂອງ​ຈີນ​ສະ​ໄໝ​ໃໝ່. ວັດຖຸບູຮານທາງວັດທະນະທໍາຂອງມັນແມ່ນ ** ແຜ່ນໄມ້ໄຜ່ Linyi Yinqueshan ຂອງສິລະປະສົງຄາມຂອງ Sun Tzu (銀雀山漢簡)**, ການຄົ້ນພົບທີ່ໄດ້ຢືນຢັນເຖິງຄວາມແທ້ຈິງຂອງບົດເລື່ອງການທະຫານບູຮານແລະປັນຍາຍຸດທະສາດທີ່ບໍ່ມີເວລາຂອງຊື່ຂອງດວງອາທິດ.",
      "th": "มีต้นกำเนิดมาจากราชวงศ์ของรัฐ Qi และ Wei ในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง Sun เป็นตัวแทนของความต่อเนื่องและมรดกทางสายเลือด บุคคลสำคัญ ได้แก่ ซุนวู นักยุทธศาสตร์การทหารผู้ยิ่งใหญ่ และซุนยัตเซ็น บิดาผู้ก่อตั้งจีนยุคใหม่ ศิลปวัตถุทางวัฒนธรรมคือ **ใบไผ่ Linyi Yinqueshan ของศิลปะแห่งสงครามของซุนวู (銀雀yama漢簡)** การค้นพบที่ยืนยันความถูกต้องของตำราทหารโบราณและภูมิปัญญาเชิงกลยุทธ์เหนือกาลเวลาของชื่อดวงอาทิตย์",
      "ms": "Berasal daripada keluarga diraja negeri Qi dan Wei semasa musim Bunga dan Musim Luruh, Matahari mewakili kesinambungan dan warisan keturunan. Tokoh terkenal termasuk ahli strategi ketenteraan yang hebat Sun Tzu dan Sun Yat-sen, bapa pengasas China moden. Artifak budayanya ialah **Linyi Yinqueshan Bamboo Slips of Sun Tzu's Art of War (銀雀山漢簡)**, penemuan yang mengesahkan keaslian teks tentera purba dan kebijaksanaan strategik abadi nama Matahari."
    }
  },
  {
    "character": "胡",
    "pinyin": "Hú",
    "meaning": "Reckless, wild; dewlap",
    "origin": "The Hu surname traces its roots to Duke Hu of Chen, a descendant of the legendary Emperor Shun, who founded the State of Chen during the Zhou Dynasty. He was renowned for his moral character. The character is also historically associated with northern nomadic cultures. The surname is culturally linked to the **Chen Hou Yin Ci Yan (陳侯因[次]甗)**, an ancient bronze steaming vessel displaying master craftsmanship and representing the lineage of the Duke Hu descendants.",
    "meanings": {
      "es": "Imprudente, salvaje; papada",
      "pt-BR": "Imprudente, selvagem; barbela",
      "de": "Rücksichtslos, wild; Wamme",
      "fr": "Imprudent, sauvage ; fanon",
      "ru": "Безрассудный, дикий; подвес",
      "ko": "무모하고 거칠다. 목 밑에 처진 살",
      "ja": "無謀でワイルド。デラップ",
      "lo": "ແບບຊະຊາຍ, ປ່າທໍາມະຊາດ; ຂີ້ໝິ້ນ",
      "th": "ประมาท, ดุร้าย; เหนียง",
      "ms": "Melulu, liar; dewlap"
    },
    "origins": {
      "es": "El apellido Hu tiene sus raíces en el duque Hu de Chen, descendiente del legendario emperador Shun, quien fundó el estado de Chen durante la dinastía Zhou. Era conocido por su carácter moral. El personaje también está históricamente asociado con las culturas nómadas del norte. El apellido está culturalmente vinculado al **Chen Hou Yin Ci Yan (陳侯因[次]甗)**, un antiguo recipiente humeante de bronce que muestra una maestría artesanal y representa el linaje de los descendientes del duque Hu.",
      "pt-BR": "O sobrenome Hu tem suas raízes no Duque Hu de Chen, um descendente do lendário Imperador Shun, que fundou o Estado de Chen durante a Dinastia Zhou. Ele era conhecido por seu caráter moral. O personagem também está historicamente associado às culturas nômades do norte. O sobrenome está culturalmente ligado ao **Chen Hou Yin Ci Yan (陳侯因[次]甗)**, um antigo navio a vapor de bronze exibindo habilidade magistral e representando a linhagem dos descendentes do Duque Hu.",
      "de": "Der Familienname Hu geht auf Herzog Hu von Chen zurück, einen Nachkommen des legendären Kaisers Shun, der während der Zhou-Dynastie den Staat Chen gründete. Er war für seinen moralischen Charakter bekannt. Der Charakter wird historisch auch mit nördlichen Nomadenkulturen in Verbindung gebracht. Der Nachname ist kulturell mit dem **Chen Hou Yin Ci Yan (陳侯因[次]甗)** verbunden, einem antiken Dampfschiff aus Bronze, das meisterhafte Handwerkskunst zeigt und die Abstammungslinie der Nachkommen des Herzogs Hu darstellt.",
      "fr": "Le nom de famille Hu trouve ses racines dans le duc Hu de Chen, descendant du légendaire empereur Shun, qui a fondé l'État de Chen pendant la dynastie Zhou. Il était réputé pour son caractère moral. Le personnage est également historiquement associé aux cultures nomades du nord. Le nom de famille est culturellement lié au **Chen Hou Yin Ci Yan (陳侯因[次]甗)**, un ancien navire à vapeur en bronze présentant un savoir-faire artisanal et représentant la lignée des descendants du duc Hu.",
      "ru": "Фамилия Ху берет свое начало от герцога Ху Чэньского, потомка легендарного императора Шуня, который основал государство Чэнь во времена династии Чжоу. Он был известен своими моральными качествами. Персонаж также исторически связан с северными кочевым культурами. Эта фамилия в культурном отношении связана с **Чэнь Хоу Инь Ци Янь (陳侯因[次]甗)**, древним бронзовым дымящимся сосудом, демонстрирующим искусное мастерство и представляющим линию потомков герцога Ху.",
      "ko": "호(胡) 성은 주(周)나라 때 진(陳)나라를 세운 전설적인 순황제(順帝)의 후손인 진(陳)공의 후(後)공에서 유래한다. 그는 도덕적인 성격으로 유명했습니다. 이 캐릭터는 역사적으로 북부 유목민 문화와도 관련이 있습니다. 성은 문화적으로 **Chen Hou Yin Ci Yan(陳侯因[次]甗)**과 연결되어 있습니다. 이 선박은 장인의 솜씨를 보여주고 Hu Duke 후손의 혈통을 대표하는 고대 청동 증기선입니다.",
      "ja": "胡姓のルーツは、周王朝に陳を建国した伝説の皇帝順帝の子孫である陳の胡公に遡ります。彼はその道徳的な人格で有名でした。このキャラクターは歴史的に北方の遊牧文化とも結びついています。この姓は、熟練した職人技を発揮し、胡公の子孫の系譜を表す古代の青銅製の蒸し器である **陳侯因[次]甗)** と文化的に結びついています。",
      "lo": "ນາມສະກຸນ Hu ຕິດຕາມຮາກຂອງ Duke Hu ຂອງ Chen, ເຊື້ອສາຍຂອງ Emperor Shun, ຜູ້ກໍ່ຕັ້ງລັດ Chen ໃນລາຊະວົງ Zhou. ລາວມີຊື່ສຽງຍ້ອນລັກສະນະສິນລະທໍາຂອງລາວ. ລັກສະນະດັ່ງກ່າວຍັງກ່ຽວຂ້ອງກັບປະຫວັດສາດຂອງວັດທະນະທໍາທາງເຫນືອ. ນາມສະກຸນ​ແມ່ນ​ເຊື່ອມ​ໂຍງ​ທາງ​ດ້ານ​ວັດທະນະ​ທຳ​ກັບ **​ເສິນ​ຮ່ວາ​ຢິ່ງ​ຊີ​ຢານ (陳侯因[次]甗)**, ​ແມ່ນ​ກຳ​ປັ່ນ​ອົບ​ທອງ​ແດງ​ບູຮານ​ທີ່​ສະ​ແດງ​ໃຫ້​ເຫັນ​ວິຈິດ​ສິນ​ແມ່​ນ​ແລະ​ເຊື້ອສາຍ​ຂອງ​ລູກ​ຫລານ Duke Hu.",
      "th": "นามสกุล Hu มีต้นกำเนิดมาจาก Duke Hu แห่ง Chen ผู้สืบเชื้อสายมาจากจักรพรรดิ Shun ในตำนาน ผู้ก่อตั้งรัฐ Chen ในสมัยราชวงศ์ Zhou เขามีชื่อเสียงในด้านศีลธรรมของเขา ตัวละครนี้ยังมีความเกี่ยวข้องทางประวัติศาสตร์กับวัฒนธรรมเร่ร่อนทางตอนเหนืออีกด้วย นามสกุลนี้มีความเชื่อมโยงทางวัฒนธรรมกับ **Chen Hou Yin Ci Yan (陳侯因[次]甗)** ซึ่งเป็นเรือกลไฟทองสัมฤทธิ์โบราณที่จัดแสดงงานฝีมือระดับปรมาจารย์และเป็นตัวแทนของเชื้อสายของลูกหลานของ Duke Hu",
      "ms": "Nama keluarga Hu menjejaki akarnya kepada Duke Hu dari Chen, keturunan Maharaja Shun yang lagenda, yang mengasaskan Negeri Chen semasa Dinasti Zhou. Dia terkenal dengan akhlaknya. Watak itu juga dikaitkan secara sejarah dengan budaya nomad utara. Nama keluarga dikaitkan secara budaya dengan **Chen Hou Yin Ci Yan (陳侯因[次]甗)**, sebuah kapal pengukus gangsa kuno yang mempamerkan ketukangan mahir dan mewakili keturunan keturunan Duke Hu."
    }
  },
  {
    "character": "朱",
    "pinyin": "Zhū",
    "meaning": "Vermilion, bright red",
    "origin": "The Zhu surname, meaning vermilion or bright red, was the royal family name of the Ming Dynasty, founded by Zhu Yuanzhang. Red represents luck, energy, and imperial fire in Chinese culture. The neo-Confucian philosopher Zhu Xi also popularized this surname worldwide. Its cultural artifact is the **Ming Dynasty Underglaze Blue and Copper-Red Porcelain (青花釉裏紅)**, combining cobalt blue and vermilion red glazes in a single kiln firing, representing Ming dynasty artistic prestige.",
    "meanings": {
      "es": "Bermellón, rojo brillante",
      "pt-BR": "Vermelhão, vermelho brilhante",
      "de": "Zinnoberrot, leuchtendes Rot",
      "fr": "Vermillon, rouge vif",
      "ru": "Вермилион, ярко-красный",
      "ko": "버밀리온, 밝은 빨간색",
      "ja": "朱色、鮮やかな赤色",
      "lo": "Vermilion, ສີແດງສົດໃສ",
      "th": "สีแดงชาดสีแดงสด",
      "ms": "Vermilion, merah terang"
    },
    "origins": {
      "es": "El apellido Zhu, que significa bermellón o rojo brillante, era el apellido real de la dinastía Ming, fundada por Zhu Yuanzhang. El rojo representa suerte, energía y fuego imperial en la cultura china. El filósofo neoconfuciano Zhu Xi también popularizó este apellido en todo el mundo. Su artefacto cultural es la **Porcelana azul bajo vidriado y rojo cobre de la dinastía Ming (青花釉裏紅)**, que combina esmaltes azul cobalto y rojo bermellón en una sola cocción en horno, lo que representa el prestigio artístico de la dinastía Ming.",
      "pt-BR": "O sobrenome Zhu, que significa vermelhão ou vermelho brilhante, era o nome da família real da Dinastia Ming, fundada por Zhu Yuanzhang. O vermelho representa sorte, energia e fogo imperial na cultura chinesa. O filósofo neoconfucionista Zhu Xi também popularizou esse sobrenome em todo o mundo. Seu artefato cultural é a **Porcelana Azul Underglaze e Vermelho Cobre da Dinastia Ming (青花釉裏紅)**, combinando esmaltes azul cobalto e vermelho vermelhão em uma única queima de forno, representando o prestígio artístico da dinastia Ming.",
      "de": "Der Nachname Zhu bedeutet Zinnoberrot oder leuchtendes Rot und war der königliche Familienname der von Zhu Yuanzhang gegründeten Ming-Dynastie. Rot steht in der chinesischen Kultur für Glück, Energie und kaiserliches Feuer. Auch der neokonfuzianische Philosoph Zhu Xi machte diesen Nachnamen weltweit populär. Sein kulturelles Artefakt ist das unterglasurblaue und kupferrote Porzellan der Ming-Dynastie (青花釉裏紅)**, das kobaltblaue und zinnoberrote Glasuren in einem einzigen Ofenbrand kombiniert und das künstlerische Prestige der Ming-Dynastie repräsentiert.",
      "fr": "Le nom de famille Zhu, qui signifie vermillon ou rouge vif, était le nom de famille royale de la dynastie Ming, fondée par Zhu Yuanzhang. Le rouge représente la chance, l'énergie et le feu impérial dans la culture chinoise. Le philosophe néo-confucéen Zhu Xi a également popularisé ce nom de famille dans le monde entier. Son artefact culturel est la **Porcelaine bleue sous glaçure et rouge cuivre de la dynastie Ming (青花釉裏紅)**, combinant des glaçures bleu cobalt et rouge vermillon dans une seule cuisson au four, représentant le prestige artistique de la dynastie Ming.",
      "ru": "Фамилия Чжу, означающая ярко-красный или ярко-красный цвет, была королевской фамилией династии Мин, основанной Чжу Юаньчжаном. Красный цвет символизирует удачу, энергию и имперский огонь в китайской культуре. Неоконфуцианский философ Чжу Си также популяризировал эту фамилию во всем мире. Его культурным артефактом является **Подглазурный синий и медно-красный фарфор династии Мин (青花釉裏紅)**, сочетающий в себе кобальтово-синюю и ярко-красную глазури при обжиге в одной печи, что символизирует художественный престиж династии Мин.",
      "ko": "주홍 또는 밝은 빨간색을 의미하는 Zhu 성은 Zhu Yuanzhang이 설립 한 명나라 왕족의 이름이었습니다. 빨간색은 중국 문화에서 행운, 에너지, 제국의 불을 상징합니다. 성리학자 주희(朱熙)도 이 성을 전 세계적으로 대중화했습니다. 이곳의 문화 유물은 **명나라 청화백자(青花釉裏紅)**로, 한 번의 가마에서 코발트 블루와 주홍색 유약을 결합하여 명나라 예술적 명성을 대표합니다.",
      "ja": "朱姓は朱色または真っ赤を意味し、朱元璋が建国した明王朝の王室の姓である。赤は中国文化において幸運、エネルギー、帝国の火を表します。新儒教哲学者の朱熹もこの姓を世界中に広めました。その文化的工芸品は **明代青花釉裏紅磁器 (青花釉裏紅)** で、コバルトブルーと朱赤の釉薬を単一の窯で焼成して組み合わせたもので、明代の芸術的威信を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Zhu, ຊຶ່ງ​ຫມາຍ​ຄວາມ​ວ່າ vermilion ຫຼື​ສີ​ແດງ​ສົດ​ໃສ​, ແມ່ນ​ຊື່​ຂອງ​ຄອບ​ຄົວ​ຂອງ​ລາ​ຊະ​ວົງ Ming​, ສ້າງ​ຕັ້ງ​ໂດຍ Zhu Yuanzhang​. ສີແດງເປັນຕົວແທນຂອງໂຊກ, ພະລັງງານ, ແລະໄຟ imperial ໃນວັດທະນະທໍາຈີນ. ນັກປັດຊະຍາ neo-Confucian Zhu Xi ຍັງນິຍົມນາມສະກຸນນີ້ທົ່ວໂລກ. ວັດ​ຖຸ​ບູ​ຮານ​ດ້ານ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ມັນ​ແມ່ນ **​ເຄື່ອງ​ປັ້ນ​ດິນ​ເຜົາ​ສີ​ຟ້າ​ລາ​ຊະ​ວົງ​ມິງ ແລະ​ສີ​ແດງ​ທອງ​ແດງ (青花釉裏紅)**, ການ​ປະ​ສົມ​ກາບ​ສີ​ຟ້າ cobalt ແລະ​ສີ​ແດງ vermilion ໃນ​ເຕົາ​ເຜົາ​ດຽວ, ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ກຽດ​ສັກ​ສີ​ດ້ານ​ສິ​ລະ​ປະ​ລາດ​ຊະ​ວົງ​ໝິງ.",
      "th": "นามสกุล Zhu หมายถึง สีแดงหรือสีแดงสด เป็นชื่อราชวงศ์ของราชวงศ์หมิง ซึ่งก่อตั้งโดย Zhu Yuanzhang สีแดง หมายถึง โชค พลังงาน และไฟจักรพรรดิในวัฒนธรรมจีน นักปรัชญานีโอขงจื๊อ Zhu Xi ยังทำให้นามสกุลนี้เป็นที่นิยมไปทั่วโลก ศิลปวัตถุทางวัฒนธรรมคือ **เครื่องเคลือบสีน้ำเงินและทองแดง-แดงของราชวงศ์หมิง (青花釉裏紅)** ซึ่งผสมผสานการเคลือบสีน้ำเงินโคบอลต์และสีแดงชาดไว้ในเตาเผาเดียว ซึ่งแสดงถึงศักดิ์ศรีทางศิลปะของราชวงศ์หมิง",
      "ms": "Nama keluarga Zhu, yang bermaksud merah terang atau merah terang, ialah nama keluarga diraja Dinasti Ming, yang diasaskan oleh Zhu Yuanzhang. Merah melambangkan tuah, tenaga, dan api empayar dalam budaya Cina. Ahli falsafah neo-Confucian Zhu Xi juga mempopularkan nama keluarga ini di seluruh dunia. Artifak kebudayaannya ialah **Porselin Biru dan Tembaga-Merah Dinasti Ming (青花釉裏紅)**, menggabungkan kilauan biru kobalt dan merah vermilion dalam satu pembakaran tanur, mewakili prestij artistik dinasti Ming."
    }
  },
  {
    "character": "高",
    "pinyin": "Gāo",
    "meaning": "Tall, high, exalted",
    "origin": "Gao originates from Qi State aristocracy, descended from the legendary Jiang Ziya. It means tall, exalted, or lofty, representing ambition and noble ideals. It was the royal surname of the Northern Qi Dynasty. Culturally, it is represented by **Han Dynasty Glazed Clay Watchtowers (綠釉陶望樓)**, which were buried in tombs to represent the high viewpoints, defense, and architectural height of the era, reflecting the lofty meaning of the name.",
    "meanings": {
      "es": "Alto, alto, exaltado",
      "pt-BR": "Alto, alto, exaltado",
      "de": "Groß, hoch, erhaben",
      "fr": "Grand, haut, exalté",
      "ru": "Высокий, высокий, возвышенный",
      "ko": "키가 크고, 높고, 고귀하다",
      "ja": "背が高く、高く、高貴",
      "lo": "ສູງ, ສູງ, ສູງສົ່ງ",
      "th": "สูง สูง สูง",
      "ms": "Tinggi, tinggi, tinggi"
    },
    "origins": {
      "es": "Gao proviene de la aristocracia del estado de Qi, descendiente del legendario Jiang Ziya. Quiere decir alto, exaltado o altivo, representando ambición e ideales nobles. Era el apellido real de la dinastía Qi del Norte. Culturalmente, está representado por **Torres de vigilancia de arcilla vidriada de la dinastía Han (綠釉陶望樓)**, que fueron enterradas en tumbas para representar los altos miradores, la defensa y la altura arquitectónica de la época, lo que refleja el elevado significado del nombre.",
      "pt-BR": "Gao é originário da aristocracia do Estado de Qi, descendente do lendário Jiang Ziya. Significa alto, exaltado ou elevado, representando ambição e ideais nobres. Era o sobrenome real da Dinastia Qi do Norte. Culturalmente, é representado pelas **Torres de Vigia de Barro Esmaltado da Dinastia Han (綠釉陶望樓)**, que foram enterradas em tumbas para representar os altos pontos de vista, defesa e altura arquitetônica da época, refletindo o significado elevado do nome.",
      "de": "Gao stammt aus der Aristokratie des Qi-Staates und stammt vom legendären Jiang Ziya ab. Es bedeutet groß, erhaben oder erhaben und steht für Ehrgeiz und edle Ideale. Es war der königliche Nachname der Nördlichen Qi-Dynastie. Kulturell wird es durch **Wachttürme aus glasiertem Ton der Han-Dynastie (綠釉陶望樓)** repräsentiert, die in Gräbern begraben wurden, um die hohen Aussichtspunkte, die Verteidigung und die architektonische Höhe der Ära darzustellen und die erhabene Bedeutung des Namens widerzuspiegeln.",
      "fr": "Gao est originaire de l'aristocratie de l'État Qi, descendant du légendaire Jiang Ziya. Cela signifie grand, exalté ou élevé, représentant l'ambition et les nobles idéaux. C'était le nom de famille royal de la dynastie Qi du Nord. Culturellement, il est représenté par les **tours de guet en argile vitrée de la dynastie Han (綠釉陶望樓)**, qui ont été enterrées dans des tombes pour représenter les points de vue élevés, la défense et la hauteur architecturale de l'époque, reflétant la noble signification du nom.",
      "ru": "Гао происходит из аристократии государства Ци, потомка легендарного Цзян Цзыя. Это означает высокий, возвышенный или возвышенный, олицетворяющий амбиции и благородные идеалы. Это была королевская фамилия династии Северная Ци. В культурном отношении он представлен **Сторожевыми башнями из глазурованной глины династии Хань (綠釉陶望樓)**, которые были похоронены в гробницах, чтобы символизировать высокие смотровые площадки, оборону и архитектурную высоту той эпохи, отражая высокое значение названия.",
      "ko": "Gao는 전설적인 Jiang Ziya의 후손인 Qi State 귀족 출신입니다. 이는 키가 크고, 고귀하거나, 고상함을 의미하며 야망과 고귀한 이상을 나타냅니다. 북제나라 왕의 성씨였다. 문화적으로는 **한나라유약토루(綠釉陶望樓)**로 대표되는데, 이는 무덤에 묻혀 그 시대의 높은 전망대, 방어력, 건축적 높이를 나타내며 이름의 고상한 의미를 반영합니다.",
      "ja": "ガオは斉国の貴族の出身で、伝説的な姜子牙の子孫です。これは、高い、高貴な、または高尚を意味し、野心と高貴な理想を表します。北斉王朝の王室の姓でした。文化的には、**漢時代の綠釉陶望樓**に代表されます。これらは、その時代の高い視点、防御力、建築の高さを表すために墓に埋められ、その名前の崇高な意味を反映しています。",
      "lo": "Gao ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ຊົນ​ຊັ້ນ​ສູງ​ຂອງ​ລັດ Qi​, ສືບ​ເຊື້ອ​ສາຍ Jiang Ziya​. ມັນຫມາຍຄວາມວ່າສູງ, ສູງ, ຫຼືສູງ, ເປັນຕົວແທນຂອງທະເຍີທະຍານແລະອຸດົມການສູງ. ມັນແມ່ນນາມສະກຸນຂອງລາຊະວົງ Qi ພາກເຫນືອ. ທາງດ້ານວັດທະນະທໍາ, ມັນຖືກສະແດງໂດຍ ** ຫໍສັງເກດການ Glazed Clay ລາຊະວົງ Han (綠釉陶望樓)**, ເຊິ່ງຖືກຝັງໄວ້ໃນອຸບໂມງເພື່ອສະແດງທັດສະນະທີ່ສູງ, ການປ້ອງກັນ, ແລະຄວາມສູງຂອງສະຖາປັດຕະຍະກໍາຂອງຍຸກ, ສະທ້ອນໃຫ້ເຫັນຄວາມຫມາຍອັນສູງສົ່ງຂອງຊື່.",
      "th": "Gao มีต้นกำเนิดมาจากชนชั้นสูงของรัฐ Qi และสืบเชื้อสายมาจาก Jiang Ziya ในตำนาน หมายถึง สูง สูงส่ง หรือสูงส่ง แสดงถึงความทะเยอทะยานและอุดมการณ์อันสูงส่ง เป็นพระนามของราชวงศ์ฉีเหนือ ในเชิงวัฒนธรรม สัญลักษณ์นี้แสดงโดย **หอสังเกตการณ์ดินเคลือบราชวงศ์ฮั่น (綠釉陶望樓)** ซึ่งถูกฝังอยู่ในสุสานเพื่อแสดงถึงมุมมองที่สูง การป้องกัน และความสูงทางสถาปัตยกรรมของยุคนั้น สะท้อนถึงความหมายอันสูงส่งของชื่อนี้",
      "ms": "Gao berasal dari golongan bangsawan Negeri Qi, keturunan Jiang Ziya yang legenda. Ia bermaksud tinggi, tinggi, atau tinggi, mewakili cita-cita dan cita-cita mulia. Ia adalah nama keluarga diraja Dinasti Qi Utara. Dari segi budaya, ia diwakili oleh **Menara Pengawal Tanah Liat Kaca Dinasti Han (綠釉陶望樓)**, yang dikebumikan di dalam makam untuk mewakili sudut pandangan tinggi, pertahanan dan ketinggian seni bina pada era itu, mencerminkan makna tinggi nama itu."
    }
  },
  {
    "character": "林",
    "pinyin": "Lín",
    "meaning": "Forest, grove",
    "origin": "The Lin surname originated from Jian, the son of the loyal Shang Dynasty prince Bi Gan, who fled into a forest to escape oppression. King Wu of Zhou later granted him the surname Lin (Forest) to commemorate his forest origin. It represents nature, integrity, and renewal. Highly common in coastal Fujian and Taiwan. Its cultural artifact is the **Qing Dynasty Imperial Jade Forest Carvings (碧玉山水林木擺件)**, showcasing lush trees, mountains, and scholars, symbolizing the peaceful integrity of the Lin name.",
    "meanings": {
      "es": "bosque, arboleda",
      "pt-BR": "Floresta, bosque",
      "de": "Wald, Hain",
      "fr": "Forêt, bosquet",
      "ru": "Лес, роща",
      "ko": "숲, 작은 숲",
      "ja": "森、木立",
      "lo": "ປ່າ, ປ່າດົງ",
      "th": "ป่าดง",
      "ms": "Hutan, hutan"
    },
    "origins": {
      "es": "El apellido Lin se originó en Jian, el hijo del leal príncipe Bi Gan de la dinastía Shang, quien huyó a un bosque para escapar de la opresión. Posteriormente, el rey Wu de Zhou le concedió el apellido Lin (Bosque) para conmemorar su origen forestal. Representa la naturaleza, la integridad y la renovación. Muy común en la costa de Fujian y Taiwán. Su artefacto cultural son las **tallas del bosque de jade imperial de la dinastía Qing (碧玉山水林木擺件)**, que exhiben árboles frondosos, montañas y eruditos, que simbolizan la integridad pacífica del nombre Lin.",
      "pt-BR": "O sobrenome Lin originou-se de Jian, filho do leal príncipe da dinastia Shang, Bi Gan, que fugiu para uma floresta para escapar da opressão. Mais tarde, o rei Wu de Zhou concedeu-lhe o sobrenome Lin (Floresta) para comemorar sua origem na floresta. Representa natureza, integridade e renovação. Altamente comum na costa de Fujian e Taiwan. Seu artefato cultural são as **Esculturas da Floresta Imperial de Jade da Dinastia Qing (碧玉山水林木擺件)**, exibindo árvores exuberantes, montanhas e estudiosos, simbolizando a integridade pacífica do nome Lin.",
      "de": "Der Nachname Lin stammt von Jian, dem Sohn des loyalen Prinzen Bi Gan aus der Shang-Dynastie, der in einen Wald floh, um der Unterdrückung zu entgehen. König Wu von Zhou verlieh ihm später den Nachnamen Lin (Wald), um an seine Herkunft aus dem Wald zu erinnern. Es steht für Natur, Integrität und Erneuerung. Sehr häufig an den Küsten von Fujian und Taiwan. Sein kulturelles Artefakt sind die **kaiserlichen Jadewaldschnitzereien der Qing-Dynastie (碧玉山水林木擺件)**, die üppige Bäume, Berge und Gelehrte zeigen und die friedliche Integrität des Namens Lin symbolisieren.",
      "fr": "Le nom de famille Lin vient de Jian, le fils du fidèle prince Bi Gan de la dynastie Shang, qui a fui dans une forêt pour échapper à l'oppression. Le roi Wu de Zhou lui accorda plus tard le nom de famille Lin (Forêt) pour commémorer son origine forestière. Il représente la nature, l’intégrité et le renouveau. Très commun sur la côte du Fujian et à Taiwan. Son artefact culturel est les **Sculptures impériales de la forêt de jade de la dynastie Qing (碧玉山水林木擺件)**, mettant en valeur des arbres luxuriants, des montagnes et des érudits, symbolisant l'intégrité paisible du nom Lin.",
      "ru": "Фамилия Линь произошла от Цзяня, сына верного принца династии Шан Би Ганя, который бежал в лес, спасаясь от притеснений. Король Чжоу У позже даровал ему фамилию Линь (Лес) в память о его лесном происхождении. Он символизирует природу, целостность и обновление. Очень распространен в прибрежной провинции Фуцзянь и на Тайване. Его культурным артефактом является **Резьба из императорского нефритового леса династии Цин (碧玉山水林木擺件)**, на которой изображены пышные деревья, горы и ученые, что символизирует мирную целостность имени Линь.",
      "ko": "린(Lin) 성은 억압을 피해 숲으로 도망친 상나라 왕자 비간(Bi Gan)의 아들 지안(Jian)에게서 유래되었습니다. 나중에 주 무왕은 그의 숲 출신을 기념하기 위해 그에게 임(숲)이라는 성을 하사했습니다. 그것은 자연, 완전성, 갱신을 나타냅니다. 푸젠성 해안과 대만에서 매우 흔합니다. 이곳의 문화 유물은 무성한 나무, 산, 학자를 보여주는 **청나라 황실 옥림 조각(碧玉山수림목擺件)**으로 린 이름의 평화로운 성실성을 상징합니다.",
      "ja": "林姓は、殷王朝の忠実な王子ビー・ガンの息子であり、弾圧から逃れるために森に逃げ込んだジャンに由来します。後に周の武王は、森林の出身であることを記念して、林（森林）という姓を彼に与えました。それは自然、誠実さ、再生を表します。福建省沿岸部と台湾で非常に一般的です。その文化的工芸品は **清朝帝国翡翠林彫刻 (碧玉山水林木擺件)** で、緑豊かな木々、山、学者を展示し、林の名前の平和的な誠実さを象徴しています。",
      "lo": "ນາມສະກຸນ Lin ແມ່ນມາຈາກ Jian, ລູກຊາຍຂອງເຈົ້າຊາຍລາຊະວົງ Shang ທີ່ຈົງຮັກພັກດີ Bi Gan, ຜູ້ທີ່ຫລົບຫນີເຂົ້າໄປໃນປ່າເພື່ອຫນີຈາກການຂົ່ມເຫັງ. ຕໍ່ມາກະສັດ Wu ຂອງ Zhou ໄດ້ມອບນາມສະກຸນໃຫ້ລາວເປັນ Lin (ປ່າໄມ້) ເພື່ອເປັນການລະນຶກເຖິງຕົ້ນກໍາເນີດຂອງປ່າໄມ້ຂອງລາວ. ມັນສະແດງເຖິງທໍາມະຊາດ, ຄວາມສົມບູນ, ແລະການຕໍ່ອາຍຸ. ພົບຫຼາຍຢູ່ເຂດຝັ່ງທະເລ Fujian ແລະໄຕ້ຫວັນ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາຊະວົງ Qing Imperial Jade ແກະ​ສະ​ຫລັກ​ປ່າ​ໄມ້ (碧玉山水林木擺件)**, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຕົ້ນ​ໄມ້​ທີ່​ຂຽວ​ອຸ່ມ​ທຸ່ມ, ພູ​ເຂົາ, ແລະ​ນັກ​ສຶກ​ສາ, ສັນ​ຍາ​ລັກ​ຄວາມ​ສົມ​ບູນ​ສັນ​ຕິ​ພາບ​ຂອງ​ຊື່ Lin.",
      "th": "นามสกุล Lin มาจาก Jian ลูกชายของเจ้าชาย Bi Gan ผู้ภักดีแห่งราชวงศ์ซาง ซึ่งหนีเข้าไปในป่าเพื่อหนีจากการกดขี่ ต่อมากษัตริย์หวู่แห่งโจวได้พระราชทานนามสกุลหลิน (ป่า) ให้เขาเพื่อรำลึกถึงต้นกำเนิดป่าของเขา แสดงถึงธรรมชาติ ความสมบูรณ์ และการต่ออายุ พบมากในชายฝั่งฝูเจี้ยนและไต้หวัน ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **งานแกะสลักป่าหยกจักรพรรดิราชวงศ์ชิง (碧玉山水林木擺件)** ซึ่งจัดแสดงต้นไม้เขียวชอุ่ม ภูเขา และนักวิชาการ ซึ่งเป็นสัญลักษณ์ของความสมบูรณ์อันเงียบสงบของชื่อหลิน",
      "ms": "Nama keluarga Lin berasal daripada Jian, anak kepada putera Dinasti Shang yang setia Bi Gan, yang melarikan diri ke hutan untuk melarikan diri dari penindasan. Raja Wu Zhou kemudiannya memberikannya nama keluarga Lin (Hutan) untuk memperingati asal usul hutannya. Ia mewakili alam semula jadi, integriti, dan pembaharuan. Sangat biasa di pantai Fujian dan Taiwan. Artifak budayanya ialah **Ukiran Hutan Jed Imperial Dinasti Qing (碧玉山水林木擺件)**, mempamerkan pokok-pokok yang rimbun, gunung dan cendekiawan, melambangkan integriti aman nama Lin."
    }
  },
  {
    "character": "何",
    "pinyin": "Hé",
    "meaning": "What, which (altered from Han)",
    "origin": "The He surname has a fascinating origin. It was altered from the royal surname Han (韓) during the Qin Dynasty to help clan members escape political persecution, adopting the homophonic 'He' which means 'What.' It represents adaptiveness, survival, and intellect. Culturally, it is linked to the **Hejiacun Tang Dynasty Gold and Silver Treasure Hoard (何家村唐代遺寶)**, a legendary collection of gold, silver, and jade vessels discovered in Xi'an, representing supreme elegance and international luxury.",
    "meanings": {
      "es": "Qué, cuál (modificado de Han)",
      "pt-BR": "O quê, qual (alterado de Han)",
      "de": "Was, was (abgeändert von Han)",
      "fr": "Quoi, lequel (modifié de Han)",
      "ru": "Что, что (изменено из Хана)",
      "ko": "뭐, 어느 것 (Han에서 변경)",
      "ja": "何、どれ (漢から変更)",
      "lo": "ແມ່ນຫຍັງ, ເຊິ່ງ (ປ່ຽນຈາກ Han)",
      "th": "อะไร ซึ่ง (ดัดแปลงจากฮั่น)",
      "ms": "Apa, yang (diubah daripada Han)"
    },
    "origins": {
      "es": "El apellido He tiene un origen fascinante. Fue modificado del apellido real Han (韓) durante la dinastía Qin para ayudar a los miembros del clan a escapar de la persecución política, adoptando el homofónico \"Él\", que significa \"Qué\". Representa adaptabilidad, supervivencia e intelecto. Culturalmente, está vinculado al **Tesoro de oro y plata de la dinastía Hejiacun Tang (何家村唐代遺寶)**, una colección legendaria de vasijas de oro, plata y jade descubiertas en Xi'an, que representan la elegancia suprema y el lujo internacional.",
      "pt-BR": "O sobrenome He tem uma origem fascinante. Foi alterado do sobrenome real Han (韓) durante a Dinastia Qin para ajudar os membros do clã a escapar da perseguição política, adotando o homofônico 'Ele', que significa 'O quê'. Representa adaptabilidade, sobrevivência e intelecto. Culturalmente, está ligado ao **Tesouro de Ouro e Prata da Dinastia Hejiacun Tang (何家村唐代遺寶)**, uma coleção lendária de vasos de ouro, prata e jade descobertos em Xi'an, representando elegância suprema e luxo internacional.",
      "de": "Der Nachname He hat einen faszinierenden Ursprung. Der königliche Nachname Han (韓) wurde während der Qin-Dynastie abgeändert, um Clanmitgliedern zu helfen, politischer Verfolgung zu entgehen, und übernahm das homophone „He“, was „Was“ bedeutet. Es steht für Anpassungsfähigkeit, Überleben und Intellekt. Kulturell ist es mit dem **Gold- und Silberschatzschatz der Hejiacun Tang-Dynastie (何家村唐代遺寶)** verbunden, einer legendären Sammlung von Gold-, Silber- und Jadegefäßen, die in Xi'an entdeckt wurden und höchste Eleganz und internationalen Luxus repräsentieren.",
      "fr": "Le nom de famille He a une origine fascinante. Il a été modifié à partir du nom de famille royal Han (韓) pendant la dynastie Qin pour aider les membres du clan à échapper à la persécution politique, en adoptant l'homophonie « Il » qui signifie « Quoi ». Il représente l’adaptabilité, la survie et l’intellect. Culturellement, il est lié au ** Trésor d'or et d'argent de la dynastie Hejiacun Tang (何家村唐代遺寶) **, une collection légendaire de récipients en or, en argent et en jade découverte à Xi'an, représentant l'élégance suprême et le luxe international.",
      "ru": "Фамилия Хе имеет интересное происхождение. Оно было изменено из королевской фамилии Хан (韓) во времена династии Цинь, чтобы помочь членам клана избежать политических преследований, приняв гомофонное «Хе», что означает «Что». Он символизирует адаптивность, выживание и интеллект. В культурном отношении он связан с **Кладом золотых и серебряных сокровищ династии Хэцзякунь Тан (何家村唐代遺寶)**, легендарной коллекцией золотых, серебряных и нефритовых сосудов, обнаруженной в Сиане, олицетворяющей высшую элегантность и международную роскошь.",
      "ko": "He 성에는 매혹적인 기원이 있습니다. 진(秦)나라 때 왕족의 성(姓)인 한(韓)에서 씨족의 정치적 박해를 피하기 위해 '무엇'을 뜻하는 동음이의어 '그(He)'를 따서 개칭한 것이다. 적응성, 생존, 지능을 나타냅니다. 문화적으로 이는 최고의 우아함과 국제적인 사치를 대표하는 시안에서 발견된 전설적인 금, 은, 옥 그릇 컬렉션인 **허자촌 당나라 금은보물(何家村唐代遺寶)**과 연결되어 있습니다.",
      "ja": "何という姓には興味深い起源があります。秦王朝時代に氏族の人々が政治的迫害から逃れられるよう王室の姓である韓（韓）から変更され、「何」を意味する同音異義語の「彼」が採用された。適応力、生存力、知性を表します。文化的には、西安で発見された金、銀、翡翠の器の伝説的なコレクションである **何家村唐代遺寶)** と結びついており、最高の優雅さと国際的な贅沢を象徴しています。",
      "lo": "ນາມສະກຸນລາວມີຕົ້ນກຳເນີດທີ່ໜ້າສົນໃຈ. ມັນໄດ້ຖືກປ່ຽນຈາກນາມສະກຸນ Han (韓) ໃນລະຫວ່າງລາຊະວົງ Qin ເພື່ອຊ່ວຍໃຫ້ສະມາຊິກໃນຕະກູນຫນີຈາກການຂົ່ມເຫັງທາງດ້ານການເມືອງ, ນໍາໃຊ້ຄໍານາມສະກຸນ 'He' ເຊິ່ງຫມາຍຄວາມວ່າ 'ແມ່ນຫຍັງ. ມັນສະແດງເຖິງການປັບຕົວ, ການຢູ່ລອດ, ແລະສະຕິປັນຍາ. ຕາມວັດທະນະ ທຳ, ມັນເຊື່ອມຕໍ່ກັບ ** ເຮືອລາຊະວົງ Hejiacun Tang ທອງແລະເງິນ (何家村唐代遺寶)**, ເຮືອປະເພນີຂອງທອງ, ເງິນ, ແລະ jade ທີ່ຄົ້ນພົບໃນ Xi'an, ເປັນຕົວແທນຂອງຄວາມສະຫງ່າງາມແລະຄວາມຫລູຫລາລະດັບສາກົນ.",
      "th": "นามสกุล He มีต้นกำเนิดที่น่าสนใจ มันถูกเปลี่ยนจากนามสกุลฮั่น (韓) ในสมัยราชวงศ์ฉินเพื่อช่วยให้สมาชิกกลุ่มรอดพ้นจากการประหัตประหารทางการเมือง โดยใช้คำโฮโมโฟนิก 'He' ซึ่งแปลว่า 'อะไร' แสดงถึงการปรับตัว ความอยู่รอด และสติปัญญา ในเชิงวัฒนธรรม มันเชื่อมโยงกับ **คลังสมบัติทองคำและเงินของราชวงศ์ Hejiacun Tang (何家村唐代遺寶)** ซึ่งเป็นคอลเลกชั่นภาชนะทองคำ เงิน และหยกในตำนานที่ค้นพบในซีอาน ซึ่งแสดงถึงความสง่างามสูงสุดและความหรูหราระดับนานาชาติ",
      "ms": "Nama keluarga He mempunyai asal usul yang menarik. Ia telah diubah daripada nama keluarga diraja Han (韓) semasa Dinasti Qin untuk membantu ahli klan melarikan diri daripada penganiayaan politik, menggunakan homophonic 'Dia' yang bermaksud 'Apa.' Ia mewakili penyesuaian, kelangsungan hidup, dan intelek. Dari segi budaya, ia dikaitkan dengan **Hejiacun Tang Dynasty Gold and Silver Treasure Hoard (何家村唐代遺寶)**, koleksi legenda kapal emas, perak dan jed yang ditemui di Xi'an, mewakili keanggunan tertinggi dan kemewahan antarabangsa."
    }
  },
  {
    "character": "郭",
    "pinyin": "Guō",
    "meaning": "Outer wall of a city",
    "origin": "Guo refers to the outer city wall, symbolizing fortification, defense, and civilizational security. It originated from fiefs granted in the Zhou Dynasty near city fortifications. Notable figures include Guo Ziyi, the Tang Dynasty general who saved the empire during the An Lushan Rebellion. Its cultural representation is the **Bricks of the Xi'an Ancient City Wall (西安城牆磚)**, representing monumental military architecture, protection, and the endurance of Chinese cultural communities.",
    "meanings": {
      "es": "Muro exterior de una ciudad",
      "pt-BR": "Muralha externa de uma cidade",
      "de": "Außenmauer einer Stadt",
      "fr": "Mur extérieur d’une ville",
      "ru": "Внешняя стена города",
      "ko": "도시의 외벽",
      "ja": "都市の外壁",
      "lo": "ກໍາ​ແພງ​ດ້ານ​ນອກ​ຂອງ​ນະ​ຄອນ​",
      "th": "ผนังด้านนอกของเมือง",
      "ms": "Tembok luar bandar"
    },
    "origins": {
      "es": "Guo se refiere a la muralla exterior de la ciudad, que simboliza la fortificación, la defensa y la seguridad de la civilización. Se originó en feudos otorgados en la dinastía Zhou cerca de las fortificaciones de la ciudad. Figuras notables incluyen a Guo Ziyi, el general de la dinastía Tang que salvó al imperio durante la rebelión de An Lushan. Su representación cultural son los **Ladrillos de la antigua muralla de la ciudad de Xi'an (西安城牆磚)**, que representan la arquitectura militar monumental, la protección y la resistencia de las comunidades culturales chinas.",
      "pt-BR": "Guo refere-se à muralha externa da cidade, simbolizando fortificação, defesa e segurança civilizacional. Originou-se de feudos concedidos na Dinastia Zhou, perto das fortificações da cidade. Figuras notáveis ​​incluem Guo Ziyi, o general da Dinastia Tang que salvou o império durante a Rebelião An Lushan. Sua representação cultural são os **Tijolos da Antiga Muralha da Cidade de Xi'an (西安城牆磚)**, representando a arquitetura militar monumental, a proteção e a resistência das comunidades culturais chinesas.",
      "de": "Guo bezieht sich auf die äußere Stadtmauer, die Befestigung, Verteidigung und zivilisatorische Sicherheit symbolisiert. Es entstand aus Lehen, die in der Zhou-Dynastie in der Nähe von Stadtbefestigungen gewährt wurden. Zu den bemerkenswerten Persönlichkeiten gehört Guo Ziyi, der General der Tang-Dynastie, der das Reich während der An-Lushan-Rebellion rettete. Seine kulturelle Repräsentation sind die **Ziegel der antiken Stadtmauer von Xi'an (西安城牆磚)**, die monumentale Militärarchitektur, Schutz und die Beständigkeit chinesischer Kulturgemeinschaften repräsentieren.",
      "fr": "Guo fait référence aux murs extérieurs de la ville, symbolisant la fortification, la défense et la sécurité civilisationnelle. Il est issu de fiefs concédés sous la dynastie Zhou à proximité des fortifications de la ville. Parmi les personnalités notables figurent Guo Ziyi, le général de la dynastie Tang qui a sauvé l'empire pendant la rébellion d'An Lushan. Sa représentation culturelle est constituée des **briques de l'ancien mur de la ville de Xi'an (西安城牆磚)**, qui représentent l'architecture militaire monumentale, la protection et l'endurance des communautés culturelles chinoises.",
      "ru": "Го относится к внешней городской стене, символизирующей укрепления, защиту и цивилизационную безопасность. Оно возникло из феодальных владений, пожалованных при династии Чжоу возле городских укреплений. Известные фигуры включают Го Цзыи, генерала династии Тан, который спас империю во время восстания Ань Лушань. Его культурным символом являются **Кирпичи древней городской стены Сианя (西安城牆磚)**, олицетворяющие монументальную военную архитектуру, защиту и выносливость китайских культурных сообществ.",
      "ko": "궈(Guo)는 요새화, 방어, 문명 안보를 상징하는 성벽 바깥쪽을 의미합니다. 이는 주(周)나라 때 도시 요새 근처에 부여한 봉토에서 유래되었습니다. 주목할만한 인물로는 안녹산의 난 당시 제국을 구한 당나라 장군 궈쯔이(Guo Ziyi)가 있습니다. 그 문화적 표현은 **시안성벽돌(西安城牆磚)**로, 기념비적인 군사 건축물, 보호 및 중국 문화 공동체의 인내를 상징합니다.",
      "ja": "郭は城壁の外側を指し、要塞、防衛、文明の安全を象徴しています。それは周王朝に都市の要塞の近くに与えられた領土に由来します。著名な人物には、安禄山の反乱中に帝国を救った唐時代の将軍、郭子儀が含まれます。その文化的表現は **西安城壁のレンガ (西安城牆磚)** であり、記念碑的な軍事建築、保護、中国文化コミュニティの永続を表しています。",
      "lo": "Guo ໝາຍ​ເຖິງ​ກຳ​ແພງ​ນະ​ຄອນ​ນອກ, ເປັນ​ສັນ​ຍາ​ລັກ​ໃຫ້​ແກ່​ປ້ອມ​ປ້ອງ​ກັນ, ປ້ອງ​ກັນ​ປະ​ເທດ ແລະ ຄວາມ​ປອດ​ໄພ​ດ້ານ​ອາ​ລະ​ຍະ​ທຳ. ມັນມີຕົ້ນກຳເນີດມາຈາກ fiefs ທີ່ໄດ້ຮັບອະນຸຍາດໃນລາຊະວົງ Zhou ໃກ້ກັບປ້ອມປ້ອງກັນເມືອງ. ຕົວເລກທີ່ໂດດເດັ່ນລວມມີ Guo Ziyi, ນາຍພົນຂອງລາຊະວົງ Tang ຜູ້ທີ່ໄດ້ຊ່ວຍຊີວິດຈັກກະພັດລະຫວ່າງການກະບົດ An Lushan. ຕົວ​ແທນ​ຂອງ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ດິນ​ຈີ່​ຂອງ​ກໍາ​ແພງ​ເມືອງ​ເກົ່າ Xi'an (西安城牆磚​)**​, ເປັນ​ຕົວ​ແທນ​ໃຫ້​ສະ​ຖາ​ປັດ​ຕະ​ຍະ​ກໍາ​ການ​ທະ​ຫານ​, ການ​ປົກ​ປັກ​ຮັກ​ສາ​, ແລະ​ຄວາມ​ອົດ​ທົນ​ຂອງ​ຊຸມ​ຊົນ​ວັດ​ທະ​ນະ​ທໍາ​ຈີນ​.",
      "th": "กัวหมายถึงกำแพงเมืองชั้นนอก ซึ่งเป็นสัญลักษณ์ของป้อมปราการ การป้องกัน และความมั่นคงทางอารยธรรม มีต้นกำเนิดมาจากศักดินาที่ได้รับในราชวงศ์โจวใกล้กับป้อมปราการของเมือง บุคคลสำคัญ ได้แก่ Guo Ziyi นายพลแห่งราชวงศ์ถังผู้กอบกู้จักรวรรดิในช่วงกบฏ An Lushan การเป็นตัวแทนทางวัฒนธรรมคือ **อิฐของกำแพงเมืองโบราณซีอาน (西安城牆磚)** ซึ่งเป็นตัวแทนของสถาปัตยกรรมทางทหารที่ยิ่งใหญ่ การปกป้อง และความอดทนของชุมชนวัฒนธรรมจีน",
      "ms": "Guo merujuk kepada tembok luar bandar, melambangkan kubu pertahanan, pertahanan dan keselamatan tamadun. Ia berasal dari pergunungan yang diberikan dalam Dinasti Zhou berhampiran kubu kota. Tokoh terkenal termasuk Guo Ziyi, jeneral Dinasti Tang yang menyelamatkan empayar semasa Pemberontakan An Lushan. Perwakilan budayanya ialah **Bricks of the Xi'an Ancient City Wall (西安城牆磚)**, yang mewakili seni bina ketenteraan yang monumental, perlindungan, dan ketahanan masyarakat budaya China."
    }
  },
  {
    "character": "马",
    "pinyin": "Mǎ",
    "meaning": "Horse",
    "origin": "The Ma surname originated from Zhao She, a famous general of the State of Zhao during the Warring States period, who was granted the title of 'Ma Fu Jun' (Lord of the Horse Helper). His descendants adopted Ma as their surname. It is also a very common surname among the Hui Muslim minority in China. Its cultural artifact is the **Qin Terracotta Army Horse Sculptures (秦兵馬俑俑馬)**, representing imperial unity, strength, loyalty, and the vital role of horses in ancient trade and transport.",
    "meanings": {
      "es": "Caballo",
      "pt-BR": "Cavalo",
      "de": "Pferd",
      "fr": "Cheval",
      "ru": "Лошадь",
      "ko": "말",
      "ja": "馬",
      "lo": "ມ້າ",
      "th": "ม้า",
      "ms": "kuda"
    },
    "origins": {
      "es": "El apellido Ma se originó en Zhao She, un famoso general del Estado de Zhao durante el período de los Estados Combatientes, a quien se le concedió el título de 'Ma Fu Jun' (Señor del Ayudante de Caballo). Sus descendientes adoptaron Ma como apellido. También es un apellido muy común entre la minoría musulmana Hui en China. Su artefacto cultural son las **Esculturas de caballos del ejército de terracota de Qin (秦兵馬俑俑馬)**, que representan la unidad imperial, la fuerza, la lealtad y el papel vital de los caballos en el comercio y el transporte antiguos.",
      "pt-BR": "O sobrenome Ma originou-se de Zhao She, um famoso general do Estado de Zhao durante o período dos Reinos Combatentes, a quem foi concedido o título de 'Ma Fu Jun' (Senhor do Cavalo Ajudante). Seus descendentes adotaram Ma como sobrenome. É também um sobrenome muito comum entre a minoria muçulmana Hui na China. Seu artefato cultural são as **Esculturas de Cavalos do Exército de Terracota Qin (秦兵馬俑俑馬)**, representando a unidade imperial, força, lealdade e o papel vital dos cavalos no comércio e transporte antigos.",
      "de": "Der Nachname Ma stammt von Zhao She, einem berühmten General des Staates Zhao während der Zeit der Streitenden Reiche, dem der Titel „Ma Fu Jun“ (Herr des Pferdehelfers) verliehen wurde. Seine Nachkommen nahmen Ma als Nachnamen an. Es ist auch ein sehr verbreiteter Nachname bei der Hui-Muslim-Minderheit in China. Sein kulturelles Artefakt sind die **Pferdeskulpturen der Qin-Terrakotta-Armee (秦兵馬俑俑馬)**, die die imperiale Einheit, Stärke, Loyalität und die wichtige Rolle der Pferde im antiken Handel und Transportwesen darstellen.",
      "fr": "Le nom de famille Ma vient de Zhao She, un célèbre général de l'État de Zhao pendant la période des Royaumes combattants, qui reçut le titre de « Ma Fu Jun » (Seigneur de l'aide-cheval). Ses descendants ont adopté Ma comme nom de famille. C'est également un nom de famille très courant parmi la minorité musulmane Hui en Chine. Son artefact culturel est les **Sculptures de chevaux de l'armée en terre cuite Qin (秦兵馬俑俑馬)**, représentant l'unité impériale, la force, la loyauté et le rôle vital des chevaux dans le commerce et les transports anciens.",
      "ru": "Фамилия Ма произошла от Чжао Шэ, известного генерала государства Чжао в период Воюющих царств, которому был присвоен титул «Ма Фу Цзюнь» (Повелитель конного помощника). Его потомки приняли фамилию Ма. Это также очень распространенная фамилия среди мусульманского меньшинства хуэй в Китае. Его культурным артефактом являются **Скульптуры лошадей терракотовой армии Цинь (秦兵馬俑俑馬)**, олицетворяющие имперское единство, силу, верность и жизненно важную роль лошадей в древней торговле и транспорте.",
      "ko": "마 성씨는 전국시대 조(趙)나라의 유명한 장군 조사(趙沙)에게서 유래되었으며, 마부군(马富君)이라는 칭호를 받았다. 그의 후손들은 마(Ma)를 성으로 삼았습니다. 이는 또한 중국의 회족 무슬림 소수민족 사이에서 매우 흔한 성입니다. 이곳의 문화 유물은 황제의 단결, 힘, 충성심, 고대 무역과 운송에서 말이 차지하는 중요한 역할을 상징하는 **진 병마용 말 조각품(秦兵마俑俑마)**입니다.",
      "ja": "馬姓は、戦国時代の趙国の有名な将軍であり、「馬扶君」（馬を助ける君主）の称号を与えられた趙奢に由来します。彼の子孫は馬姓を採用しました。また、中国の少数派イスラム教徒である回族の間で非常に一般的な姓でもあります。その文化財は **秦兵馬俑俑馬** で、帝国の統一、強さ、忠誠心、そして古代の貿易と輸送における馬の重要な役割を表しています。",
      "lo": "ນາມສະກຸນ Ma ແມ່ນມາຈາກ Zhao She, ນາຍພົນທີ່ມີຊື່ສຽງຂອງລັດ Zhao ໃນຊ່ວງເວລາ Warring States, ຜູ້ທີ່ໄດ້ຮັບນາມມະຍົດເປັນ 'Ma Fu Jun' (ພຣະຜູ້ເປັນເຈົ້າຂອງຜູ້ຊ່ວຍມ້າ). ເຊື້ອສາຍຂອງລາວໄດ້ຮັບຮອງເອົາ Ma ເປັນນາມສະກຸນຂອງເຂົາເຈົ້າ. ມັນຍັງເປັນນາມສະກຸນທົ່ວໄປຫຼາຍໃນບັນດາຊົນເຜົ່າ Hui Muslim ໃນປະເທດຈີນ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ຮູບ​ປັ້ນ​ມ້າ​ກອງ​ທັບ Qin Terracotta (秦兵馬俑俑馬​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ສາ​ມັກ​ຄີ imperial​, ຄວາມ​ເຂັ້ມ​ແຂງ​, ຄວາມ​ສັດ​ຊື່​, ແລະ​ບົດ​ບາດ​ທີ່​ສໍາ​ຄັນ​ຂອງ​ມ້າ​ໃນ​ການ​ຄ້າ​ແລະ​ການ​ຂົນ​ສົ່ງ​ວັດ​ຖຸ​ບູ​ຮານ​.",
      "th": "นามสกุลหม่ามีต้นกำเนิดมาจากจ้าวเชอ แม่ทัพผู้มีชื่อเสียงแห่งรัฐจ้าวในสมัยรัฐสู้รบ ซึ่งได้รับสมญานามว่า 'หม่าฟู่จุน' (เจ้าแห่งผู้ช่วยม้า) ลูกหลานของเขารับเลี้ยงแม่เป็นนามสกุลของพวกเขา นอกจากนี้ยังเป็นนามสกุลที่พบได้ทั่วไปในหมู่ชนกลุ่มน้อยชาวมุสลิมฮุยในประเทศจีน สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ประติมากรรมม้ากองทัพฉิน (秦兵馬俑俑馬)** ซึ่งแสดงถึงความสามัคคี ความแข็งแกร่ง ความภักดี และบทบาทสำคัญของม้าในการค้าและการขนส่งในสมัยโบราณ",
      "ms": "Nama keluarga Ma berasal daripada Zhao She, seorang jeneral terkenal di Negeri Zhao semasa zaman Negara Berperang, yang telah diberi gelaran 'Ma Fu Jun' (Tuan Penolong Kuda). Keturunannya mengambil Ma sebagai nama keluarga mereka. Ia juga merupakan nama keluarga yang sangat biasa di kalangan minoriti Muslim Hui di China. Artifak kebudayaannya ialah **Ukiran Kuda Tentera Qin Terracotta (秦兵馬俑俑馬)**, yang mewakili perpaduan, kekuatan, kesetiaan, dan peranan penting kuda dalam perdagangan dan pengangkutan purba."
    }
  },
  {
    "character": "罗",
    "pinyin": "Luó",
    "meaning": "Silk gauze, net",
    "origin": "Derived from the ancient State of Luo during the Zhou Dynasty, whose ancestors were famous for fabricating fine nets and lightweight silk fabrics. It represents weaving, craftsmanship, and connection. Culturally, it is represented by the **Mawangdui Plain Gauze Gown (直裾素紗襌衣)**, an ultra-lightweight, semi-transparent Han Dynasty silk garment weighing only 49 grams, showing the absolute pinnacle of ancient Chinese silk weaving.",
    "meanings": {
      "es": "Gasa de seda, red",
      "pt-BR": "Gaze de seda, rede",
      "de": "Seidengaze, Netz",
      "fr": "Gaze de soie, filet",
      "ru": "Шелковая марля, сетка",
      "ko": "실크 거즈, 그물",
      "ja": "シルクガーゼ、ネット",
      "lo": "ຜ້າໄຫມ, ສຸດທິ",
      "th": "ผ้ากอซ, ตาข่าย",
      "ms": "Kasa sutera, jaring"
    },
    "origins": {
      "es": "Derivado del antiguo Estado de Luo durante la dinastía Zhou, cuyos antepasados ​​eran famosos por fabricar finas redes y ligeras telas de seda. Representa tejido, artesanía y conexión. Culturalmente, está representado por el **Vestido de gasa liso Mawangdui (直裾素紗襌衣)**, una prenda de seda ultraligera y semitransparente de la dinastía Han que pesa sólo 49 gramos y que muestra el pináculo absoluto del antiguo tejido de seda chino.",
      "pt-BR": "Derivado do antigo Estado de Luo durante a Dinastia Zhou, cujos antepassados ​​eram famosos por fabricar redes finas e tecidos de seda leves. Representa tecelagem, artesanato e conexão. Culturalmente, é representado pelo **Vestido de Gaze Simples Mawangdui (直裾素紗襌衣)**, uma peça de seda ultraleve e semitransparente da Dinastia Han, pesando apenas 49 gramas, mostrando o auge absoluto da antiga tecelagem de seda chinesa.",
      "de": "Abgeleitet aus dem antiken Staat Luo während der Zhou-Dynastie, dessen Vorfahren für die Herstellung feiner Netze und leichter Seidenstoffe berühmt waren. Es steht für Weben, Handwerkskunst und Verbindung. Kulturell wird es durch das **Mawangdui Plain Gaze Gown (直裾素紗襌衣)** repräsentiert, ein ultraleichtes, halbtransparentes Seidenkleidungsstück aus der Han-Dynastie mit einem Gewicht von nur 49 Gramm, das den absoluten Höhepunkt der alten chinesischen Seidenweberei darstellt.",
      "fr": "Dérivé de l'ancien État de Luo sous la dynastie Zhou, dont les ancêtres étaient célèbres pour la fabrication de filets fins et de tissus de soie légers. Il représente le tissage, l’artisanat et la connexion. Culturellement, elle est représentée par la **robe de gaze unie Mawangdui (直裾素紗襌衣)**, un vêtement en soie ultra-léger et semi-transparent de la dynastie Han pesant seulement 49 grammes, montrant le summum absolu du tissage de la soie chinoise ancienne.",
      "ru": "Происходит из древнего государства Ло во времена династии Чжоу, чьи предки славились изготовлением тонких сетей и легких шелковых тканей. Он символизирует ткачество, мастерство и связь. В культурном отношении это представлено **простым марлевым платьем Мавандуй (直裾素紗襌衣)**, сверхлегким полупрозрачным шелковым одеянием династии Хань весом всего 49 граммов, демонстрирующим абсолютную вершину древнего китайского шелководства.",
      "ko": "고대 주(周)나라 나(洛)나라에서 유래되었으며, 그 조상은 가는 그물과 가벼운 비단 직물을 만드는 것으로 유명했습니다. 직조, 장인 정신, 연결을 나타냅니다. 문화적으로는 무게가 49그램에 불과한 초경량 반투명 한나라 비단 의류인 **마왕퇴 평망 거즈 가운(直裾素紗襌衣)**으로 대표되며 고대 중국 비단 직조의 절대적인 정점을 보여줍니다.",
      "ja": "周王朝時代の古代羅州に由来し、その祖先は細い網や軽量の絹織物を製造することで有名でした。織り、職人技、つながりを表しています。文化的には、**Mawangdui Plain Gauze Gown (直裾素紗襌衣)** に代表されます。これは、重さわずか 49 グラムの超軽量で半透明の漢時代の絹の衣服であり、古代中国の絹織物の絶対的な頂点を示しています。",
      "lo": "ມາຈາກລັດລື້ບູຮານໃນສະໄໝລາຊະວົງໂຈວ, ບັນພະບຸລຸດຂອງລາວມີຊື່ສຽງໂດ່ງດັງໃນການຜະລິດຕາໜ່າງອັນດີ ແລະ ຜ້າໄໝນ້ຳໜັກເບົາ. ມັນສະແດງເຖິງການທໍຜ້າ, ຝີມື, ແລະການເຊື່ອມຕໍ່. ​ໃນ​ດ້ານ​ວັດທະນະ​ທຳ, ​ແມ່ນ​ຕົວ​ແທນ​ດ້ວຍ​ຊຸດ​ຜ້າ​ໄໝ​ລາຊະວົງ​ຮັນ​ທີ່​ມີ​ນ້ຳໜັກ​ເບົາ, ນ້ຳໜັກ​ພຽງ 49 ກຣາມ, ​ເຊິ່ງສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ຈຸດ​ເດັ່ນ​ຂອງ​ການ​ທໍ​ໄໝ​ບູຮານ​ຂອງ​ຈີນ.",
      "th": "มาจากรัฐ Luo โบราณในสมัยราชวงศ์ Zhou ซึ่งบรรพบุรุษมีชื่อเสียงในด้านการผลิตตาข่ายและผ้าไหมน้ำหนักเบา เป็นตัวแทนของการทอผ้า งานฝีมือ และความเชื่อมโยง ตามวัฒนธรรม ชุดดังกล่าวจะแสดงโดย **ชุดผ้าก๊อซธรรมดา Mawangdui (直裾素紗襌衣)** ซึ่งเป็นชุดผ้าไหมราชวงศ์ฮั่นที่มีน้ำหนักเบาเป็นพิเศษและกึ่งโปร่งใส ซึ่งมีน้ำหนักเพียง 49 กรัม แสดงให้เห็นถึงจุดสุดยอดของการทอผ้าไหมจีนโบราณ",
      "ms": "Berasal daripada Negeri Luo purba semasa Dinasti Zhou, yang nenek moyangnya terkenal dengan fabrikasi pukat halus dan fabrik sutera ringan. Ia mewakili tenunan, ketukangan, dan sambungan. Dari segi budaya, ia diwakili oleh **Gaun Kasa Plain Mawangdui (直裾素紗襌衣)**, pakaian sutera Dinasti Han yang sangat ringan dan separa lutsinar seberat 49 gram sahaja, menunjukkan kemuncak mutlak tenunan sutera Cina kuno."
    }
  },
  {
    "character": "梁",
    "pinyin": "Liáng",
    "meaning": "Bridge, beam, support",
    "origin": "The Liang surname originated from the ancient State of Liang during the Spring and Autumn period, granted to Qin ancestors for their engineering and military contributions. It represents bridges, support pillars, and connection. Historically associated with Liang Qichao, the modern reformer. Its cultural artifact is the **Han Dynasty Stone Relief Carvings of Bridges (東漢畫像石拱橋)**, depicting architectural marvels and mythological scenes, representing the Liang clan's heritage of support.",
    "meanings": {
      "es": "Puente, viga, soporte.",
      "pt-BR": "Ponte, viga, suporte",
      "de": "Brücke, Balken, Stütze",
      "fr": "Pont, poutre, support",
      "ru": "Мост, балка, опора",
      "ko": "교량, 빔, 지지대",
      "ja": "橋、梁、支柱",
      "lo": "ຂົວ, beam, ສະຫນັບສະຫນູນ",
      "th": "สะพานคานรองรับ",
      "ms": "Jambatan, rasuk, sokongan"
    },
    "origins": {
      "es": "El apellido Liang se originó en el antiguo estado de Liang durante el período de primavera y otoño, otorgado a los antepasados ​​Qin por sus contribuciones militares y de ingeniería. Representa puentes, pilares de soporte y conexión. Históricamente asociado con Liang Qichao, el reformador moderno. Su artefacto cultural son los **Relieve de piedra de los puentes de la dinastía Han (東漢畫像石拱橋)**, que representan maravillas arquitectónicas y escenas mitológicas, que representan la herencia de apoyo del clan Liang.",
      "pt-BR": "O sobrenome Liang originou-se do antigo estado de Liang durante o período da primavera e do outono, concedido aos ancestrais Qin por suas contribuições militares e de engenharia. Representa pontes, pilares de sustentação e conexão. Historicamente associado a Liang Qichao, o reformador moderno. Seu artefato cultural são as **Esculturas de Pontes em Pedra da Dinastia Han (東漢畫像石拱橋)**, representando maravilhas arquitetônicas e cenas mitológicas, representando a herança de apoio do clã Liang.",
      "de": "Der Nachname Liang stammt aus dem alten Bundesstaat Liang während der Frühlings- und Herbstperiode und wurde den Qin-Vorfahren für ihre technischen und militärischen Beiträge verliehen. Es steht für Brücken, Stützpfeiler und Verbindungen. Historisch gesehen mit Liang Qichao, dem modernen Reformator, verbunden. Sein kulturelles Artefakt sind die **Stereliefs von Brücken aus der Han-Dynastie (東漢畫像石拱橋)**, die architektonische Wunderwerke und mythologische Szenen darstellen und das Erbe der Unterstützung des Liang-Clans darstellen.",
      "fr": "Le nom de famille Liang est originaire de l'ancien État de Liang pendant la période des printemps et des automnes, accordé aux ancêtres Qin pour leurs contributions techniques et militaires. Il représente des ponts, des piliers de support et une connexion. Historiquement associé à Liang Qichao, le réformateur moderne. Son artefact culturel est les **Sculptures en relief de ponts en pierre de la dynastie Han (東漢畫像石拱橋)**, représentant des merveilles architecturales et des scènes mythologiques, représentant l'héritage de soutien du clan Liang.",
      "ru": "Фамилия Лян возникла в древнем штате Лян в период весны и осени и была дарована предкам Цинь за их инженерный и военный вклад. Он представляет собой мосты, опорные столбы и связь. Исторически связан с Лян Цичао, современным реформатором. Его культурным артефактом являются **Каменные рельефы мостов династии Хань (東漢畫像石拱橋)**, изображающие архитектурные чудеса и мифологические сцены, представляющие наследие поддержки клана Лян.",
      "ko": "양(梁) 성씨는 춘추시대 양(梁)나라에서 유래되었으며, 진(秦) 조상의 공학과 군사적 공헌을 위해 하사되었습니다. 다리, 지지 기둥, 연결을 나타냅니다. 역사적으로 현대 개혁가인 양치차오(梁秀橋)와 관련이 있다. 그 문화 유물은 **한 왕조 다리의 석조 부조 조각(동한畫상석拱橋)**으로, 건축학적 경이로움과 신화적 장면을 묘사하고 있으며 양씨 가문의 지원 유산을 대표합니다.",
      "ja": "梁の姓は、春秋時代の古代の梁に由来し、工学と軍事への貢献を理由に秦の先祖に与えられました。橋、支柱、つながりを表します。歴史的には現代の改革者梁啓超と関係がある。その文化的工芸品は **漢王朝の橋の石浮彫り (東漢画像石拱橋)** で、建築の驚異と神話の場面が描かれており、梁氏族の支援の遺産を表しています。",
      "lo": "ນາມສະກຸນ Liang ມາຈາກລັດ Liang ບູຮານໃນລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ, ມອບໃຫ້ບັນພະບຸລຸດ Qin ສໍາລັບການປະກອບສ່ວນດ້ານວິສະວະກໍາແລະການທະຫານຂອງພວກເຂົາ. ມັນເປັນຕົວແທນຂອງຂົວ, ເສົາຄ້ໍາ, ແລະການເຊື່ອມຕໍ່. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Liang Qichao, ຜູ້​ປະຕິ​ຮູບ​ທີ່​ທັນ​ສະ​ໄຫມ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ແກະ​ສະ​ຫຼັກ​ຫີນ​ສະ​ແດງ​ໃຫ້​ເຫັນ​ໃນ​ສະ​ໄຫມ​ລາຊະ​ຊະ​ວົງ Han ຂອງ​ຂົວ (東漢畫像石拱橋)**, ສະ​ແດງ​ໃຫ້​ເຫັນ​ສະ​ຖາ​ປັດ​ຕະ​ຍະ​ກໍາ​ມະ​ຫັດ​ສະ​ຈັນ​ແລະ mythological scenes​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ມໍ​ລະ​ດົກ​ຂອງ​ຕະ​ກູນ Liang.",
      "th": "นามสกุลเหลียงมีต้นกำเนิดมาจากรัฐเหลียงโบราณในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งมอบให้กับบรรพบุรุษฉินสำหรับผลงานด้านวิศวกรรมและการทหาร เป็นตัวแทนของสะพาน เสาค้ำยัน และการเชื่อมต่อ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Liang Qichao นักปฏิรูปสมัยใหม่ ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **หินแกะสลักนูนของสะพานสมัยราชวงศ์ฮั่น (東漢畫本石拱橋)** ซึ่งแสดงถึงความมหัศจรรย์ทางสถาปัตยกรรมและฉากในตำนาน ซึ่งแสดงถึงมรดกแห่งการสนับสนุนของตระกูลเหลียง",
      "ms": "Nama keluarga Liang berasal dari Negeri Liang purba semasa tempoh Musim Bunga dan Musim Gugur, yang diberikan kepada nenek moyang Qin untuk sumbangan kejuruteraan dan ketenteraan mereka. Ia mewakili jambatan, tiang sokongan, dan sambungan. Dari segi sejarah dikaitkan dengan Liang Qichao, pembaharu moden. Artifak budayanya ialah **Ukiran Jambatan Batu Dinasti Han (東漢畫像石拱橋)**, menggambarkan keajaiban seni bina dan adegan mitologi, yang mewakili warisan sokongan puak Liang."
    }
  },
  {
    "character": "宋",
    "pinyin": "Sòng",
    "meaning": "Song (dynasty name); residence",
    "origin": "The Song surname was founded by descendants of the royal house of the Shang Dynasty, who were granted the State of Song during the Zhou Dynasty. It later became the name of the Song Dynasty, famous for its literature, landscape paintings, and printing technology. Its cultural artifact is the **Song Dynasty Landscape Hanging Scrolls (宋代山水畫畫軸)**, representing the philosophical depth, Taoist nature, and artistic peak of the Song name.",
    "meanings": {
      "es": "Canción (nombre de la dinastía); residencia",
      "pt-BR": "Canção (nome da dinastia); residência",
      "de": "Lied (Name der Dynastie); Residenz",
      "fr": "Chanson (nom de la dynastie) ; résidence",
      "ru": "Песня (имя династии); резиденция",
      "ko": "송(왕조명); 거주",
      "ja": "宋（王朝名）住居",
      "lo": "ເພງ (ຊື່ລາຊະວົງ); ທີ່ຢູ່ອາໄສ",
      "th": "ซ่ง (ชื่อราชวงศ์); ถิ่นที่อยู่",
      "ms": "Lagu (nama dinasti); kediaman"
    },
    "origins": {
      "es": "El apellido Song fue fundado por descendientes de la casa real de la dinastía Shang, a quienes se les concedió el Estado Song durante la dinastía Zhou. Más tarde se convirtió en el nombre de la dinastía Song, famosa por su literatura, pinturas de paisajes y tecnología de impresión. Su artefacto cultural son los **Rollos colgantes de paisajes de la dinastía Song (宋代山水畫畫軸)**, que representan la profundidad filosófica, la naturaleza taoísta y la cima artística del nombre Song.",
      "pt-BR": "O sobrenome Song foi fundado por descendentes da casa real da Dinastia Shang, que receberam o Estado de Song durante a Dinastia Zhou. Mais tarde, tornou-se o nome da Dinastia Song, famosa por sua literatura, pinturas de paisagens e tecnologia de impressão. Seu artefato cultural são os **Pergaminhos Suspensos de Paisagem da Dinastia Song (宋代山水畫畫軸)**, representando a profundidade filosófica, a natureza taoísta e o auge artístico do nome Song.",
      "de": "Der Familienname Song wurde von Nachkommen des Königshauses der Shang-Dynastie gegründet, denen während der Zhou-Dynastie der Staat Song verliehen wurde. Später wurde daraus der Name der Song-Dynastie, die für ihre Literatur, Landschaftsmalerei und Drucktechnologie berühmt war. Sein kulturelles Artefakt sind die hängenden Schriftrollen aus der Song-Dynastie (宋代山水畫畫軸)**, die die philosophische Tiefe, die taoistische Natur und den künstlerischen Höhepunkt des Song-Namens repräsentieren.",
      "fr": "Le nom de famille Song a été fondé par les descendants de la maison royale de la dynastie Shang, qui ont obtenu l'État de Song pendant la dynastie Zhou. Il devint plus tard le nom de la dynastie Song, célèbre pour sa littérature, ses peintures de paysages et sa technologie d'impression. Son artefact culturel est les **Parchemins suspendus du paysage de la dynastie Song (宋代山水畫畫軸)**, représentant la profondeur philosophique, la nature taoïste et le sommet artistique du nom Song.",
      "ru": "Фамилия Сун была основана потомками королевского дома династии Шан, которым во времена династии Чжоу было даровано государство Сун. Позже оно стало названием династии Сун, известной своей литературой, пейзажной живописью и технологией печати. Его культурным артефактом являются **Висячие свитки с пейзажем династии Сун (宋代山水畫畫軸)**, олицетворяющие философскую глубину, даосскую природу и художественную вершину названия Сун.",
      "ko": "송(宋)이라는 성씨는 주(周)나라 시대에 송(宋)나라를 승계받은 상(商)나라 왕실의 후손들이 창건한 성입니다. 나중에는 문학, 산수화, 인쇄 기술로 유명한 송나라의 이름이 되었습니다. 문화유물은 **송대산수畫軸(송대산수畫軸)**이며, 송나라의 철학적 깊이와 도교적 성격, 예술적 정점을 나타냅니다.",
      "ja": "宋の姓は、周王朝に宋の国を与えられた商王家の子孫によって設立されました。その後、文学、風景画、印刷技術で有名な宋の時代の名前になりました。その文化的遺物は、**宋代山水スケッチ軸**であり、宋の名の哲学的深さ、道教の性質、芸術の頂点を表しています。",
      "lo": "ນາມສະກຸນ​ຊົ້ງ​ໄດ້​ຮັບ​ການ​ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ໂດຍ​ລູກ​ຫລານ​ຂອງ​ລາຊະວົງ​ຊາງ, ຜູ້​ໄດ້​ຮັບ​ການ​ມອບ​ໃຫ້​ລັດ​ຊົ້ງ​ໃນ​ລາຊະວົງ​ໂຈ່​ວ. ຕໍ່ມາມັນໄດ້ກາຍເປັນຊື່ຂອງລາຊະວົງຊົ້ງ, ທີ່ມີຊື່ສຽງທາງດ້ານວັນນະຄະດີ, ຮູບແຕ້ມພູມສັນຖານ, ແລະເຕັກໂນໂລຢີການພິມ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** ແຜ່ນ​ດິນ​ໄຫວ​ລາ​ຊະ​ວົງ​ເພງ​ຫ້ອຍ (宋代山水畫畫軸​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ເລິກ philosophical​, ທໍາ​ມະ​ຊາດ Taoist​, ແລະ​ຈຸດ​ສູງ​ສຸດ​ສິ​ລະ​ປະ​ຂອງ​ຊື່​ເພງ​.",
      "th": "นามสกุลซ่งก่อตั้งโดยทายาทของราชวงศ์ซาง ผู้ซึ่งได้รับสถานะซ่งในสมัยราชวงศ์โจว ต่อมาได้กลายเป็นชื่อของราชวงศ์ซ่ง ซึ่งมีชื่อเสียงในด้านวรรณกรรม จิตรกรรมภูมิทัศน์ และเทคโนโลยีการพิมพ์ ศิลปวัตถุทางวัฒนธรรมคือ **ม้วนภาพแขวนภูมิทัศน์ราชวงศ์ซ่ง (宋代山水畫畫軸)** ซึ่งแสดงถึงความลึกซึ้งทางปรัชญา ธรรมชาติของลัทธิเต๋า และจุดสูงสุดทางศิลปะของชื่อเพลง",
      "ms": "Nama keluarga Song diasaskan oleh keturunan keluarga diraja Dinasti Shang, yang telah diberikan Negeri Song semasa Dinasti Zhou. Ia kemudiannya menjadi nama Dinasti Song, terkenal dengan kesusasteraan, lukisan landskap, dan teknologi percetakan. Artifak budayanya ialah **Skrol Tergantung Landskap Dinasti Lagu (宋代山水畫畫軸)**, yang mewakili kedalaman falsafah, sifat Taoisme dan kemuncak artistik nama Lagu."
    }
  },
  {
    "character": "唐",
    "pinyin": "Táng",
    "meaning": "Tang (dynasty name); grand, magnificent",
    "origin": "The Tang surname is associated with the legendary Emperor Yao, who ruled a territory named Tang. It is also the name of the glorious Tang Dynasty, widely considered the golden age of Chinese cosmopolitanism, poetry, and foreign trade. Its cultural artifact is the **Tang Dynasty Gilded Silver Octagonal Cup with Musicians and Dancers (鎏金仕女狩獵紋八瓣銀杯)**, reflecting the wealthy, multi-ethnic, and artistic culture of the Tang era.",
    "meanings": {
      "es": "Tang (nombre de la dinastía); grandioso, magnífico",
      "pt-BR": "Tang (nome da dinastia); grandioso, magnífico",
      "de": "Tang (Name der Dynastie); großartig, großartig",
      "fr": "Tang (nom de la dynastie) ; grandiose, magnifique",
      "ru": "Тан (имя династии); грандиозный, великолепный",
      "ko": "당(唐)(왕조 이름); 웅장하다, 웅장하다",
      "ja": "唐（王朝名）。壮大な、壮大な",
      "lo": "Tang (ຊື່ລາຊະວົງ); grand, magnificent",
      "th": "ถัง (ชื่อราชวงศ์); ยิ่งใหญ่อลังการ",
      "ms": "Tang (nama dinasti); agung, megah"
    },
    "origins": {
      "es": "El apellido Tang está asociado con el legendario emperador Yao, que gobernó un territorio llamado Tang. También es el nombre de la gloriosa dinastía Tang, ampliamente considerada la edad de oro del cosmopolitismo, la poesía y el comercio exterior chinos. Su artefacto cultural es la **Copa octogonal de plata dorada de la dinastía Tang con músicos y bailarines (鎏金仕女狩獵紋八瓣銀杯)**, que refleja la cultura rica, multiétnica y artística de la era Tang.",
      "pt-BR": "O sobrenome Tang está associado ao lendário imperador Yao, que governou um território chamado Tang. É também o nome da gloriosa Dinastia Tang, amplamente considerada a era de ouro do cosmopolitismo, da poesia e do comércio exterior chinês. Seu artefato cultural é a **Taça Octogonal de Prata Dourada da Dinastia Tang com Músicos e Dançarinos (鎏金仕女狩獵紋八瓣銀杯)**, refletindo a cultura rica, multiétnica e artística da era Tang.",
      "de": "Der Familienname Tang wird mit dem legendären Kaiser Yao in Verbindung gebracht, der ein Gebiet namens Tang regierte. Es ist auch der Name der glorreichen Tang-Dynastie, die weithin als das goldene Zeitalter des chinesischen Kosmopolitismus, der Poesie und des Außenhandels gilt. Sein kulturelles Artefakt ist der vergoldete achteckige Silberbecher der Tang-Dynastie mit Musikern und Tänzern (鎏金仕女狩獵紋八瓣銀杯)**, der die wohlhabende, multiethnische und künstlerische Kultur der Tang-Ära widerspiegelt.",
      "fr": "Le nom de famille Tang est associé au légendaire empereur Yao, qui dirigeait un territoire nommé Tang. C’est aussi le nom de la glorieuse dynastie Tang, largement considérée comme l’âge d’or du cosmopolitisme, de la poésie et du commerce extérieur chinois. Son artefact culturel est la **Coupe octogonale en argent doré de la dynastie Tang avec des musiciens et des danseurs (鎏金仕女狩獵紋八瓣銀杯)**, reflétant la culture riche, multiethnique et artistique de l'ère Tang.",
      "ru": "Фамилия Тан связана с легендарным императором Яо, который правил территорией Тан. Это также имя славной династии Тан, которую многие считают золотым веком китайского космополитизма, поэзии и внешней торговли. Его культурным артефактом является **Восьмиугольный позолоченный серебряный кубок династии Тан с музыкантами и танцорами (鎏金仕女狩獵紋八瓣銀杯)**, отражающий богатую, многонациональную и художественную культуру эпохи Тан.",
      "ko": "Tang 성은 Tang이라는 영토를 통치했던 전설적인 Yao 황제와 관련이 있습니다. 이는 또한 중국 세계주의, 시, 대외 무역의 황금기로 널리 알려진 영광스러운 당나라의 이름이기도 합니다. 문화유물은 **당나라 금은팔각형 잔(鎏金仕女狩獵紋八瓣銀杯)**으로 당 시대의 부유하고 다민족적이며 예술 문화를 반영합니다.",
      "ja": "唐の姓は、唐という名前の領土を統治した伝説の堯帝に関連付けられています。それはまた、中国のコスモポリタニズム、詩、対外貿易の黄金時代として広く考えられている、輝かしい唐の時代の名前でもあります。その文化的遺物は、**唐時代の音楽家と舞踊家が描かれた金箔銀八角杯 (鎏金仕女狩獵紋八瓣銀杯)** で、唐時代の豊かで多民族の芸術文化を反映しています。",
      "lo": "ນາມສະກຸນ Tang ແມ່ນກ່ຽວຂ້ອງກັບເຈົ້າຈັກກະພັດ Yao, ຜູ້ທີ່ປົກຄອງດິນແດນຊື່ Tang. ນອກ​ນີ້​ຍັງ​ແມ່ນ​ຊື່​ຂອງ​ລາຊະວົງ​ຖາງ​ທີ່​ຮຸ່ງ​ເຮືອງ​ເຫຼືອງ​ເຫຼື້ອມ, ​ໄດ້​ຮັບ​ຖື​ວ່າ​ເປັນ​ຍຸກ​ທອງ​ຂອງ​ລັດທິ​ຈັກກະພັດ​ຈີນ, ການ​ແຕ່ງ​ກາບກອນ​ແລະ​ການ​ຄ້າ​ຕ່າງປະ​ເທດ. ສິລະ​ປະ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ຕົນ​ແມ່ນ **​ການ​ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ຄວາມ​ຮັ່ງ​ມີ, ມີ​ຫຼາຍ​ຊົນ​ເຜົ່າ, ແລະ​ວັດ​ທະ​ນະ​ທຳ​ສິ​ລະ​ປະ​ຂອງ​ສະ​ໄໝ​ຖາງ​ປ່າງ.",
      "th": "นามสกุลถังมีความเกี่ยวข้องกับจักรพรรดิเหยาในตำนานซึ่งปกครองดินแดนชื่อถัง นอกจากนี้ยังเป็นชื่อของราชวงศ์ถังอันรุ่งโรจน์ ซึ่งถือเป็นยุคทองของลัทธิสากลนิยม กวีนิพนธ์ และการค้าต่างประเทศของจีน ศิลปวัตถุทางวัฒนธรรมคือ **ถ้วยเงินแปดเหลี่ยมชุบทองสมัยราชวงศ์ถังพร้อมนักดนตรีและนักเต้น (鎏金仕女狩獵紋八瓣銀杯)** ซึ่งสะท้อนถึงวัฒนธรรมที่มั่งคั่ง หลากหลายชาติพันธุ์ และศิลปะแห่งยุคถัง",
      "ms": "Nama keluarga Tang dikaitkan dengan Maharaja Yao yang lagenda, yang memerintah sebuah wilayah bernama Tang. Ia juga merupakan nama Dinasti Tang yang gemilang, secara meluas dianggap sebagai zaman kegemilangan kosmopolitanisme Cina, puisi, dan perdagangan asing. Artifak budayanya ialah **Piala Oktagonal Perak Gilded Dinasti Tang dengan Pemuzik dan Penari (鎏金仕女狩獵紋八瓣銀杯)**, mencerminkan budaya kaya, pelbagai etnik dan seni era Tang."
    }
  },
  {
    "character": "许",
    "pinyin": "Xǔ",
    "meaning": "To promise, to allow, integrity",
    "origin": "The Xu surname originates from the ancient State of Xu, founded by descendants of the legendary Emperor Shennong. The character represents promises, honesty, and alignment with the truth. Notable figures include Xu Shen, the Han Dynasty scholar who wrote the first Chinese dictionary (Shuowen Jiezi). Its cultural artifact is the **Zhou Dynasty Bronze Zun Ritual Wine Vessels (周代青銅尊)**, representing solemn oaths, ritual integrity, and hospitality.",
    "meanings": {
      "es": "Prometer, permitir, integridad.",
      "pt-BR": "Prometer, permitir, integridade",
      "de": "Integrität versprechen, zulassen",
      "fr": "Promettre, permettre, intégrité",
      "ru": "Обещать, позволять честность",
      "ko": "성실함을 약속하고, 허용하고,",
      "ja": "誠実さを約束する、許可する",
      "lo": "ສັນຍາ, ອະນຸຍາດໃຫ້, ຄວາມຊື່ສັດ",
      "th": "เพื่อสัญญาอนุญาตความซื่อสัตย์",
      "ms": "Untuk berjanji, membenarkan, integriti"
    },
    "origins": {
      "es": "El apellido Xu tiene su origen en el antiguo Estado de Xu, fundado por descendientes del legendario emperador Shennong. El personaje representa promesas, honestidad y alineación con la verdad. Figuras notables incluyen a Xu Shen, el erudito de la dinastía Han que escribió el primer diccionario chino (Shuowen Jiezi). Su artefacto cultural son los **Vasos de vino ritual Zun de bronce de la dinastía Zhou (周代青銅尊)**, que representan juramentos solemnes, integridad ritual y hospitalidad.",
      "pt-BR": "O sobrenome Xu tem origem no antigo estado de Xu, fundado por descendentes do lendário imperador Shennong. O personagem representa promessas, honestidade e alinhamento com a verdade. Figuras notáveis ​​incluem Xu Shen, o estudioso da Dinastia Han que escreveu o primeiro dicionário chinês (Shuowen Jiezi). Seu artefato cultural são os **Vasos de Vinho Ritual Zun de Bronze da Dinastia Zhou (周代青銅尊)**, representando juramentos solenes, integridade ritual e hospitalidade.",
      "de": "Der Familienname Xu stammt aus dem alten Bundesstaat Xu, der von Nachkommen des legendären Kaisers Shennong gegründet wurde. Der Charakter steht für Versprechen, Ehrlichkeit und Übereinstimmung mit der Wahrheit. Zu den bemerkenswerten Persönlichkeiten gehört Xu Shen, der Gelehrte der Han-Dynastie, der das erste chinesische Wörterbuch (Shuowen Jiezi) verfasste. Sein kulturelles Artefakt sind die **Zhou-Dynastie-Bronze-Zun-Ritual-Weingefäße (周代青銅尊)**, die feierliche Eide, rituelle Integrität und Gastfreundschaft repräsentieren.",
      "fr": "Le nom de famille Xu provient de l'ancien État de Xu, fondé par les descendants du légendaire empereur Shennong. Le personnage représente les promesses, l'honnêteté et l'alignement avec la vérité. Parmi les personnalités notables figurent Xu Shen, l'érudit de la dynastie Han qui a écrit le premier dictionnaire chinois (Shuowen Jiezi). Son artefact culturel est les **vases à vin rituels Zun en bronze de la dynastie Zhou (周代青銅尊)**, représentant les serments solennels, l'intégrité rituelle et l'hospitalité.",
      "ru": "Фамилия Сюй происходит от древнего государства Сюй, основанного потомками легендарного императора Шэньнуна. Персонаж олицетворяет обещания, честность и соответствие истине. Известные фигуры включают Сюй Шэня, ученого династии Хань, написавшего первый китайский словарь (Шуовэнь Цзецзы). Его культурным артефактом являются **Бронзовые ритуальные сосуды для вина Цзунь династии Чжоу (周代青銅尊)**, олицетворяющие торжественные клятвы, ритуальную честность и гостеприимство.",
      "ko": "Xu 성은 전설적인 Shennong 황제의 후손이 세운 고대 Xu 국가에서 유래되었습니다. 캐릭터는 약속, 정직, 진실에 대한 일치를 나타냅니다. 주목할만한 인물로는 최초의 중국어 사전(Shuowen Jiezi)을 쓴 한 왕조 학자 Xu Shen이 있습니다. 이곳의 문화 유물은 엄숙한 맹세, 의례적 진실성, 환대를 상징하는 **주나라 청동 준 의식용 술 그릇(周代青銅尊)**입니다.",
      "ja": "徐の姓は、伝説の神農皇帝の子孫によって設立された古代の徐国家に由来します。このキャラクターは、約束、誠実さ、真実との一致を表します。著名な人物には、最初の中国語辞書（書文辞典）を書いた漢代の学者、徐申が含まれます。その文化的工芸品は **周代青銅尊儀式酒器 (周代青銅尊)** で、厳粛な誓い、儀式の誠実さ、おもてなしを表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Xu ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ລັດ Xu ໃນ​ສະ​ໄຫມ​ບູ​ຮານ​, ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ໂດຍ​ລູກ​ຫລານ​ຂອງ​ຈັກ​ກະ​ພັດ Shennong legendary​. ລັກສະນະສະແດງເຖິງຄໍາສັນຍາ, ຄວາມຊື່ສັດ, ແລະສອດຄ່ອງກັບຄວາມຈິງ. ຕົວເລກທີ່ໂດດເດັ່ນລວມມີ Xu Shen, ນັກວິຊາການໃນລາຊະວົງ Han ຜູ້ທີ່ຂຽນວັດຈະນານຸກົມຈີນທໍາອິດ (Shuowen Jiezi). ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຮືອ​ເຫຼົ້າ​ອະ​ທິ​ປະ​ໄຕ Bronze Zun ລາຊະວົງ Zhou (周代青銅尊)**, ເຊິ່ງ​ເປັນ​ຕົວ​ແທນ​ໃຫ້​ແກ່​ຄໍາ​ສາ​ບານ​ຢ່າງ​ຈິງ​ຈັງ​, ຄວາມ​ສັດ​ຊື່​ທາງ​ການ​, ແລະ​ການ​ຕ້ອນ​ຮັບ​.",
      "th": "นามสกุล Xu มาจากรัฐ Xu โบราณ ซึ่งก่อตั้งโดยทายาทของจักรพรรดิ Shennong ในตำนาน ตัวละครแสดงถึงคำมั่นสัญญา ความซื่อสัตย์ และสอดคล้องกับความจริง บุคคลสำคัญ ได้แก่ Xu Shen นักวิชาการสมัยราชวงศ์ฮั่นผู้เขียนพจนานุกรมภาษาจีนเล่มแรก (Shuowen Jiezi) สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ภาชนะไวน์สำริดพิธีกรรมซุนของราชวงศ์โจว (周代青銅尊)** ซึ่งเป็นตัวแทนของคำสาบานอันศักดิ์สิทธิ์ ความสมบูรณ์ของพิธีกรรม และการต้อนรับขับสู้",
      "ms": "Nama keluarga Xu berasal dari Negeri Xu purba, yang diasaskan oleh keturunan Maharaja Shennong yang lagenda. Watak mewakili janji, kejujuran, dan keselarasan dengan kebenaran. Tokoh terkenal termasuk Xu Shen, ulama Dinasti Han yang menulis kamus Cina pertama (Shuowen Jiezi). Artifak budayanya ialah **Bejana Wain Ritual Zun Gangsa Dinasti Zhou (周代青銅尊)**, yang mewakili sumpah khusyuk, integriti ritual dan layanan mesra."
    }
  },
  {
    "character": "韩",
    "pinyin": "Hán",
    "meaning": "Ancient state of Han",
    "origin": "The Han surname originated from the ancient State of Han, one of the seven powerful states during the Warring States period. It represents resilience, engineering, and craftsmanship. Famous figures include Han Feizi, the legalist philosopher, and Han Xin, the brilliant military general who helped found the Han Dynasty. Its cultural artifact is the **Warring States Bronze Swords of Han (韓國青銅劍)**, showcasing high-level steel-making and military excellence.",
    "meanings": {
      "es": "Antiguo estado de Han",
      "pt-BR": "Antigo estado de Han",
      "de": "Alter Han-Staat",
      "fr": "Ancien état de Han",
      "ru": "Древнее государство Хань",
      "ko": "고대 한나라",
      "ja": "古代漢国家",
      "lo": "ລັດ​ເກົ່າ​ແກ່​ຂອງ Han​",
      "th": "รัฐฮั่นโบราณ",
      "ms": "Negeri kuno Han"
    },
    "origins": {
      "es": "El apellido Han se originó en el antiguo Estado de Han, uno de los siete estados poderosos durante el período de los Estados Combatientes. Representa resiliencia, ingeniería y artesanía. Entre las figuras famosas se incluyen Han Feizi, el filósofo legalista, y Han Xin, el brillante general militar que ayudó a fundar la dinastía Han. Su artefacto cultural son las **Espadas de bronce de Han de los Estados Combatientes (韓國青銅劍)**, que muestran la excelencia militar y de fabricación de acero de alto nivel.",
      "pt-BR": "O sobrenome Han originou-se do antigo estado de Han, um dos sete estados poderosos durante o período dos Reinos Combatentes. Representa resiliência, engenharia e habilidade. Figuras famosas incluem Han Feizi, o filósofo legalista, e Han Xin, o brilhante general militar que ajudou a fundar a Dinastia Han. Seu artefato cultural são as **Espadas de Bronze de Han dos Reinos Combatentes (韓國青銅劍)**, apresentando produção de aço de alto nível e excelência militar.",
      "de": "Der Familienname Han stammt aus dem alten Staat Han, einem der sieben mächtigen Staaten während der Zeit der Streitenden Reiche. Es steht für Belastbarkeit, Ingenieurskunst und Handwerkskunst. Zu den berühmten Persönlichkeiten zählen Han Feizi, der legalistische Philosoph, und Han Xin, der brillante Militärgeneral, der zur Gründung der Han-Dynastie beitrug. Sein kulturelles Artefakt sind die **Bronzeschwerter der Streitenden Reiche von Han (韓國青銅劍)**, die hochrangige Stahlherstellung und militärische Exzellenz demonstrieren.",
      "fr": "Le nom de famille Han provient de l'ancien État de Han, l'un des sept États puissants de la période des Royaumes combattants. Il représente la résilience, l’ingénierie et le savoir-faire. Parmi les personnalités célèbres figurent Han Feizi, le philosophe légaliste, et Han Xin, le brillant général militaire qui a contribué à la fondation de la dynastie Han. Son artefact culturel est les **Épées de bronze des Han des Royaumes combattants (韓國青銅劍)**, qui mettent en valeur la fabrication d'acier de haut niveau et l'excellence militaire.",
      "ru": "Фамилия Хань произошла от древнего государства Хань, одного из семи могущественных государств периода Воюющих царств. Он символизирует стойкость, инженерию и мастерство. Известные личности включают Хань Фейцзы, философа-законника, и Хань Синь, блестящего военного генерала, который помог основать династию Хань. Его культурным артефактом являются **Бронзовые мечи Хань воюющих государств (韓國青銅劍)**, демонстрирующие высокий уровень сталелитейного производства и военного мастерства.",
      "ko": "한성씨는 전국시대 7대 강국 중 하나였던 고대 한나라에서 유래했다. 이는 탄력성, 엔지니어링 및 장인 정신을 나타냅니다. 유명한 인물로는 율법주의 철학자인 한비자(Han Feizi)와 한 왕조를 건국하는 데 도움을 준 뛰어난 장군 한신(Han Xin)이 있습니다. 문화유물은 **한국동검(한국青銅劍)**으로, 높은 수준의 철강 제조와 군사적 우수성을 보여줍니다.",
      "ja": "漢の姓は、戦国時代の七大国の一つである古代の漢に由来します。それは回復力、エンジニアリング、そして職人技を表しています。有名な人物としては、法学者の韓非子や、漢王朝の建国に貢献した優秀な将軍の韓信などが挙げられます。その文化財は **韓國青銅劍** であり、ハイレベルの製鉄と軍事の卓越性を示しています。",
      "lo": "ນາມສະກຸນ Han ມີຕົ້ນກຳເນີດມາຈາກລັດ Han ບູຮານ, ເຊິ່ງເປັນໜຶ່ງໃນ 7 ລັດທີ່ມີອໍານາດໃນສະໄໝສົງຄາມ. ມັນສະແດງເຖິງຄວາມຢືດຢຸ່ນ, ວິສະວະກໍາ, ແລະຝີມື. ບຸກຄົນທີ່ມີຊື່ສຽງລວມມີ Han Feizi, ນັກປັດຊະຍາທາງດ້ານກົດ ໝາຍ, ແລະ Han Xin, ນາຍພົນທະຫານທີ່ສະຫຼາດທີ່ຊ່ວຍຄົ້ນພົບລາຊະວົງ Han. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** swords Bronze ລັດ​ສົງ​ຄາມ​ຂອງ Han (韓國青銅劍​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ຜະ​ລິດ​ເຫຼັກ​ກ້າ​ລະ​ດັບ​ສູງ​ແລະ​ດີ​ເລີດ​ທາງ​ການ​ທະ​ຫານ​.",
      "th": "นามสกุลฮั่นมีต้นกำเนิดมาจากรัฐฮั่นโบราณ ซึ่งเป็นหนึ่งในเจ็ดรัฐที่ทรงอำนาจในช่วงยุคสงครามรัฐ มันแสดงถึงความยืดหยุ่น วิศวกรรม และหัตถศิลป์ บุคคลที่มีชื่อเสียง ได้แก่ Han Feizi นักปรัชญาผู้เคร่งครัดในกฎหมาย และ Han Xin นายพลทหารที่เก่งกาจผู้ช่วยก่อตั้งราชวงศ์ฮั่น สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ดาบทองแดงแห่งราชวงศ์ฮั่น (韓國青銅劍)** ซึ่งจัดแสดงการผลิตเหล็กระดับสูงและความเป็นเลิศทางการทหาร",
      "ms": "Nama keluarga Han berasal dari Negeri Han purba, salah satu daripada tujuh negeri berkuasa semasa zaman Negara Berperang. Ia mewakili daya tahan, kejuruteraan dan ketukangan. Tokoh terkenal termasuk Han Feizi, ahli falsafah legalis, dan Han Xin, jeneral tentera yang cemerlang yang membantu mengasaskan Dinasti Han. Artifak budayanya ialah **Pedang Gangsa Negara Berperang Han (韓國青銅劍)**, mempamerkan kecemerlangan pembuatan keluli dan ketenteraan peringkat tinggi."
    }
  },
  {
    "character": "冯",
    "pinyin": "Féng",
    "meaning": "To gallop, high speed",
    "origin": "The Feng surname originated from the ancient fief of Feng, granted to royal descendants during the Zhou Dynasty. The character shows a horse galloping, representing rapid progress, ambition, and dynamic energy. Notable figures include Feng Menglong, the Ming Dynasty writer. Its cultural representation is the **Han Dynasty Tomb Bricks with Galloping Horse Relievo (東漢畫像磚奔馬)**, capturing the energy, freedom, and speed of the Feng clan.",
    "meanings": {
      "es": "A galopar, a gran velocidad.",
      "pt-BR": "Galopar em alta velocidade",
      "de": "Galoppieren, hohe Geschwindigkeit",
      "fr": "Au galop, à grande vitesse",
      "ru": "Галопом, на высокой скорости",
      "ko": "질주하다, 고속으로",
      "ja": "疾走する、高速で",
      "lo": "ເພື່ອ gallop, ຄວາມໄວສູງ",
      "th": "เพื่อควบม้าด้วยความเร็วสูง",
      "ms": "Untuk berlari, kelajuan tinggi"
    },
    "origins": {
      "es": "El apellido Feng se originó en el antiguo feudo de Feng, otorgado a los descendientes reales durante la dinastía Zhou. El personaje muestra un caballo al galope, lo que representa un rápido progreso, ambición y energía dinámica. Figuras notables incluyen a Feng Menglong, el escritor de la dinastía Ming. Su representación cultural son los **Ladrillos de la tumba de la dinastía Han con relieve de caballo al galope (東漢畫像磚奔馬)**, que capturan la energía, la libertad y la velocidad del clan Feng.",
      "pt-BR": "O sobrenome Feng originou-se do antigo feudo de Feng, concedido aos descendentes reais durante a Dinastia Zhou. O personagem mostra um cavalo galopando, representando progresso rápido, ambição e energia dinâmica. Figuras notáveis ​​incluem Feng Menglong, o escritor da Dinastia Ming. Sua representação cultural são os **Tijolos da Tumba da Dinastia Han com Relevo do Cavalo Galopante (東漢畫像磚奔馬)**, capturando a energia, a liberdade e a velocidade do clã Feng.",
      "de": "Der Familienname Feng geht auf das alte Lehen Feng zurück, das während der Zhou-Dynastie an königliche Nachkommen vergeben wurde. Die Figur zeigt ein galoppierendes Pferd und steht für schnellen Fortschritt, Ehrgeiz und dynamische Energie. Zu den bemerkenswerten Persönlichkeiten gehört Feng Menglong, der Schriftsteller der Ming-Dynastie. Seine kulturelle Darstellung sind die **Han-Dynastie-Grabsteine ​​mit galoppierendem Pferd Relievo (東漢畫像磚奔馬)**, die die Energie, Freiheit und Geschwindigkeit des Feng-Clans einfangen.",
      "fr": "Le nom de famille Feng provient de l'ancien fief de Feng, accordé aux descendants royaux sous la dynastie Zhou. Le personnage représente un cheval au galop, représentant un progrès rapide, de l'ambition et une énergie dynamique. Parmi les personnalités notables figurent Feng Menglong, l'écrivain de la dynastie Ming. Sa représentation culturelle est constituée des **Briques tombales de la dynastie Han avec relief de cheval au galop (東漢畫像磚奔馬)**, capturant l'énergie, la liberté et la vitesse du clan Feng.",
      "ru": "Фамилия Фэн произошла от древнего феодального владения Фэн, подаренного королевским потомкам во времена династии Чжоу. Персонаж изображает скачущую лошадь, олицетворяющую быстрый прогресс, амбиции и динамическую энергию. Среди известных фигур - Фэн Мэнлун, писатель династии Мин. Его культурным символом являются **Кирпичи-гробницы династии Хань с рельефом скачущей лошади (東漢畫像磚奔馬)**, отражающие энергию, свободу и скорость клана Фэн.",
      "ko": "풍씨(鳳姓)는 주(周)나라 때 왕실 후손들에게 부여되었던 풍(鳳)의 고대 봉토에서 유래되었습니다. 캐릭터는 빠른 발전, 야망, 역동적인 에너지를 상징하는 말의 질주를 보여줍니다. 주목할만한 인물로는 명나라 작가 Feng Menglong이 있습니다. 그 문화적 표현은 풍씨 가문의 에너지, 자유, 속도를 포착한 **말이 달리는 한 왕조 무덤 벽돌(동한畫상磚奔마)**입니다.",
      "ja": "封姓は、周王朝時代に王家の子孫に与えられた古代の封地、封に由来します。このキャラクターは疾走する馬を示しており、急速な進歩、野心、ダイナミックなエネルギーを表しています。著名な人物には、明代の作家、馮夢龍が含まれます。その文化的表現は **東漢画像磚奔馬 (Galloping Horse Relievo) が描かれた漢王朝の墓レンガ** で、風水氏族のエネルギー、自由、スピードを表現しています。",
      "lo": "ນາມສະກຸນ Feng ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ fief ວັດ​ຖຸ​ບູ​ຮານ​ຂອງ Feng ໄດ້​ມອບ​ໃຫ້​ລູກ​ຫລານ​ລາດ​ຊະ​ວົງ Zhou​. ລັກສະນະສະແດງໃຫ້ເຫັນການແລ່ນມ້າ, ເປັນຕົວແທນຂອງຄວາມກ້າວຫນ້າຢ່າງໄວວາ, ຄວາມທະເຍີທະຍານ, ແລະພະລັງງານທີ່ມີການເຄື່ອນໄຫວ. ຕົວ​ເລກ​ທີ່​ໜ້າ​ສັງ​ເກດ​ລວມ​ມີ​ທ່ານ​ເຟິງ​ເມັງ​ລອງ, ນັກ​ຂຽນ​ສະ​ໄໝ​ລາຊະວົງ​ໝິງ. ການສະແດງວັດທະນະທໍາຂອງມັນແມ່ນ ** ຂຸມຝັງດິນຂອງລາຊະວົງ Han ກັບ Galloping Horse Relievo (東漢畫像磚奔馬)**, ຈັບເອົາພະລັງງານ, ອິດສະລະພາບ, ແລະຄວາມໄວຂອງຕະກູນ Feng.",
      "th": "นามสกุลเฟิงมีต้นกำเนิดมาจากศักดินาโบราณของเฟิง ซึ่งมอบให้กับลูกหลานของราชวงศ์ในสมัยราชวงศ์โจว ตัวละครแสดงภาพม้าควบม้า แสดงถึงความก้าวหน้าอย่างรวดเร็ว ความทะเยอทะยาน และพลังงานที่ไม่หยุดนิ่ง บุคคลสำคัญ ได้แก่ เฟิง เหมิงหลง นักเขียนสมัยราชวงศ์หมิง การเป็นตัวแทนทางวัฒนธรรมคือ **อิฐสุสานราชวงศ์ฮั่นพร้อม Galloping Horse Relievo (東漢畫本磚奔馬)** ซึ่งรวบรวมพลัง อิสรภาพ และความเร็วของตระกูลเฟิง",
      "ms": "Nama keluarga Feng berasal dari wilayah kuno Feng, yang diberikan kepada keturunan diraja semasa Dinasti Zhou. Watak itu menunjukkan kuda berlari, mewakili kemajuan pesat, cita-cita, dan tenaga dinamik. Tokoh terkenal termasuk Feng Menglong, penulis Dinasti Ming. Perwakilan budayanya ialah **Batu Makam Dinasti Han dengan Relievo Kuda Berderap (東漢畫像磚奔馬)**, menangkap tenaga, kebebasan dan kelajuan puak Feng."
    }
  },
  {
    "character": "邓",
    "pinyin": "Dèng",
    "meaning": "Ancient state of Deng",
    "origin": "Tracing back to the ancient State of Deng during the Shang Dynasty (1600–1046 BC), Deng is one of the oldest surnames in China. Historically associated with Deng Xiaoping, who led China's economic reform and opening up. Its cultural artifact is the **Deng State Bronze Ritual Vessels (鄧國青銅器)**, displaying intricate animal mask patterns (Taotie) and representing the long-lasting bronze age lineage of the Deng clan.",
    "meanings": {
      "es": "Antiguo estado de Deng",
      "pt-BR": "Antigo estado de Deng",
      "de": "Alter Bundesstaat Deng",
      "fr": "Ancien état de Deng",
      "ru": "Древнее государство Дэн",
      "ko": "고대 덩(鄧)나라",
      "ja": "鄧小平の古代国家",
      "lo": "ລັດບູຮານ Deng",
      "th": "สภาพโบราณของเติ้ง",
      "ms": "Negeri purba Deng"
    },
    "origins": {
      "es": "Remontándose al antiguo estado de Deng durante la dinastía Shang (1600-1046 a. C.), Deng es uno de los apellidos más antiguos de China. Históricamente asociado con Deng Xiaoping, quien lideró la reforma y apertura económica de China. Su artefacto cultural son los **Vasos rituales de bronce del estado de Deng (鄧國青銅器)**, que muestran intrincados patrones de máscaras de animales (Taotie) y representan el linaje duradero de la Edad del Bronce del clan Deng.",
      "pt-BR": "Remontando ao antigo estado de Deng durante a Dinastia Shang (1600–1046 aC), Deng é um dos sobrenomes mais antigos da China. Historicamente associado a Deng Xiaoping, que liderou a reforma e a abertura económica da China. Seu artefato cultural são os **Vasos Rituais de Bronze do Estado de Deng (鄧國青銅器)**, exibindo intrincados padrões de máscaras de animais (Taotie) e representando a linhagem duradoura da Idade do Bronze do clã Deng.",
      "de": "Deng geht auf den antiken Staat Deng während der Shang-Dynastie (1600–1046 v. Chr.) zurück und ist einer der ältesten Nachnamen in China. Historisch gesehen mit Deng Xiaoping verbunden, der die Wirtschaftsreform und Öffnung Chinas leitete. Sein kulturelles Artefakt sind die **Deng State Bronze Ritual Vessels (鄧國青銅器)**, die komplizierte Tiermaskenmuster (Taotie) zeigen und die langlebige Abstammungslinie des Deng-Clans aus der Bronzezeit darstellen.",
      "fr": "Remontant à l'ancien État de Deng pendant la dynastie Shang (1600-1046 avant JC), Deng est l'un des noms de famille les plus anciens de Chine. Historiquement associé à Deng Xiaoping, qui a dirigé la réforme économique et l'ouverture de la Chine. Son artefact culturel est les **Vaisselles rituelles en bronze de l'État Deng (鄧國青銅器)**, affichant des motifs complexes de masques d'animaux (Taotie) et représentant la longue lignée de l'âge du bronze du clan Deng.",
      "ru": "Возвращаясь к древнему государству Дэн во времена династии Шан (1600–1046 до н. э.), Дэн является одной из старейших фамилий в Китае. Исторически связан с Дэн Сяопином, который руководил экономическими реформами и открытостью Китая. Его культурным артефактом являются **Бронзовые ритуальные сосуды штата Дэн (鄧國青銅器)**, на которых изображены замысловатые узоры масок животных (Даоте) и которые представляют давнюю родословную клана Дэн бронзового века.",
      "ko": "은(商)나라(기원전 1600~1046년)의 고대 덩(鄧)나라까지 거슬러 올라가는 덩(鄧)은 중국에서 가장 오래된 성(姓) 중 하나이다. 역사적으로 중국의 경제 개혁과 개방을 이끈 덩샤오핑과 관련이 있다. 이곳의 문화 유물은 **등국 청동기 의례용 그릇(鄧國青銅器)**으로, 복잡한 동물 가면 문양(도철)을 보여주고 오랫동안 이어져 온 덩씨 가문의 청동기 시대 혈통을 상징합니다.",
      "ja": "殷王朝 (紀元前 1600 ～ 1046 年) の古代鄧州にまで遡ると、鄧は中国で最も古い姓の 1 つです。中国の経済改革・開放を主導した鄧小平と歴史的に結びついている。その文化財は **鄧國青銅器** で、複雑な動物の面の模様 (饕餮) が描かれており、鄧族の長く続く青銅器時代の系譜を表しています。",
      "lo": "ສືບ​ຕໍ່​ກັບ​ຄືນ​ໄປ​ສູ່​ສະ​ຖານ​ທີ່​ເກົ່າ​ແກ່​ຂອງ Deng ໃນ​ສະ​ໄຫມ​ລາ​ຊະ​ວົງ Shang (1600-1046 ກ່ອນ​ຄ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ທ່ານ Deng Xiaoping, ຜູ້​ທີ່​ໄດ້​ນຳພາ​ການ​ປະຕິ​ຮູບ​ແລະ​ເປີດ​ກວ້າງ​ເສດຖະກິດ​ຂອງ​ຈີນ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຮືອ​ປະ​ຕິ​ບັດ​ທອງ​ແດງ​ແຫ່ງ​ລັດ Deng (鄧國青銅器)**, ສະ​ແດງ​ຮູບ​ແບບ​ຫນ້າ​ກາກ​ສັດ intricate (Taotie​) ແລະ​ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ເຊື້ອ​ສາຍ​ຂອງ​ຕະ​ກູນ​ທອງ​ແດງ​ທີ່​ມີ​ມາ​ແຕ່​ດົນ​ນານ​.",
      "th": "สืบย้อนไปถึงรัฐโบราณของเติ้งในสมัยราชวงศ์ซาง (1600–1046 ปีก่อนคริสตกาล) เติ้งเป็นหนึ่งในนามสกุลที่เก่าแก่ที่สุดในประเทศจีน มีความเกี่ยวข้องกับเติ้ง เสี่ยวผิง ผู้นำการปฏิรูปเศรษฐกิจและการเปิดประเทศของจีนในอดีต ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภาชนะพิธีกรรมสำริดของรัฐเติ้ง (鄧國青銅器)** จัดแสดงลวดลายหน้ากากสัตว์ที่ซับซ้อน (เต๋าเถี่ย) และเป็นตัวแทนของเชื้อสายยุคสำริดที่สืบทอดมายาวนานของตระกูลเติ้ง",
      "ms": "Menelusuri kembali ke Negeri purba Deng semasa Dinasti Shang (1600–1046 SM), Deng ialah salah satu nama keluarga tertua di China. Dari segi sejarah dikaitkan dengan Deng Xiaoping, yang mengetuai reformasi ekonomi dan keterbukaan China. Artifak kebudayaannya ialah **Kapal Ritual Gangsa Negeri Deng (鄧國青銅器)**, memaparkan corak topeng haiwan yang rumit (Taotie) dan mewakili keturunan zaman gangsa yang tahan lama bagi puak Deng."
    }
  },
  {
    "character": "曹",
    "pinyin": "Cáo",
    "meaning": "A group, department, company",
    "origin": "The Cao surname originated from the State of Cao, founded by a brother of King Wu of Zhou. It is historically famous for Cao Cao, the warlord, strategist, and poet of the Three Kingdoms period, and Cao Xueqin, author of the masterpiece 'Dream of the Red Chamber.' Its cultural artifact is the **Three Kingdoms Period Jade and Stone Official Seals (三國玉印)**, representing state administration, literati culture, and strategic authority.",
    "meanings": {
      "es": "Un grupo, departamento, empresa.",
      "pt-BR": "Um grupo, departamento, empresa",
      "de": "Eine Gruppe, Abteilung, Firma",
      "fr": "Un groupe, un département, une entreprise",
      "ru": "Группа, отдел, компания",
      "ko": "그룹, 부서, 회사",
      "ja": "グループ、部署、会社",
      "lo": "ກຸ່ມ, ພະແນກ, ບໍລິສັດ",
      "th": "กลุ่ม, แผนก, บริษัท",
      "ms": "Sebuah kumpulan, jabatan, syarikat"
    },
    "origins": {
      "es": "El apellido Cao se originó en el estado de Cao, fundado por un hermano del rey Wu de Zhou. Es históricamente famoso por Cao Cao, el señor de la guerra, estratega y poeta del período de los Tres Reinos, y Cao Xueqin, autor de la obra maestra \"El sueño de la Cámara Roja\". Su artefacto cultural son los **Sellos Oficiales de Piedra y Jade del Período de los Tres Reinos (三國玉印)**, que representan la administración estatal, la cultura literaria y la autoridad estratégica.",
      "pt-BR": "O sobrenome Cao originou-se do Estado de Cao, fundado por um irmão do rei Wu de Zhou. É historicamente famoso por Cao Cao, o senhor da guerra, estrategista e poeta do período dos Três Reinos, e por Cao Xueqin, autor da obra-prima 'Sonho da Câmara Vermelha'. Seu artefato cultural são os **Selos Oficiais de Jade e Pedra do Período dos Três Reinos (三國玉印)**, representando a administração do estado, a cultura literária e a autoridade estratégica.",
      "de": "Der Nachname Cao stammt aus dem Bundesstaat Cao, der von einem Bruder von König Wu von Zhou gegründet wurde. Es ist historisch berühmt für Cao Cao, den Kriegsherrn, Strategen und Dichter der Zeit der Drei Königreiche, und Cao Xueqin, Autor des Meisterwerks „Traum von der Roten Kammer“. Sein kulturelles Artefakt sind die **Offiziellen Siegel aus Jade und Stein aus der Zeit der Drei Königreiche (三國玉印)**, die staatliche Verwaltung, Literatenkultur und strategische Autorität repräsentieren.",
      "fr": "Le nom de famille Cao est originaire de l'État de Cao, fondé par un frère du roi Wu de Zhou. Il est historiquement célèbre pour Cao Cao, le chef de guerre, stratège et poète de la période des Trois Royaumes, et pour Cao Xueqin, auteur du chef-d'œuvre « Le Rêve de la Chambre Rouge ». Son artefact culturel est le **Sceau officiel de jade et de pierre de la période des Trois Royaumes (三國玉印)**, représentant l'administration de l'État, la culture littéraire et l'autorité stratégique.",
      "ru": "Фамилия Цао произошла от государства Цао, основанного братом короля Чжоу У. Исторически он известен благодаря Цао Цао, военачальнику, стратегу и поэту периода Троецарствия, и Цао Сюэциню, автору шедевра «Сон о Красной палате». Его культурным артефактом являются **Официальные печати из нефрита и камня периода Трех Королевств (三國玉印)**, представляющие государственное управление, литературную культуру и стратегическую власть.",
      "ko": "조(曹) 성씨는 주(周)나라 무왕(周王)의 형이 세운 조(曹)나라에서 유래했다. 삼국시대의 군벌, 전략가, 시인 조조와 명작 '홍루몽'의 저자 조설근이 역사적으로 유명한 곳입니다. 문화유물은 **삼국시대 옥석인장(三國玉印)**으로 국가 행정, 문인 문화, 전략적 권위를 상징합니다.",
      "ja": "曹操の姓は、周の武王の兄弟によって建国された曹国に由来します。ここは、三国時代の武将、戦略家、詩人である曹操と、傑作「紅楼夢」の著者である曹雪琴で歴史的に有名です。その文化財は **三国時代の玉石官印 (三國玉印)** であり、国家行政、文人文化、戦略的権威を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Cao ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ລັດ Cao​, ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ໂດຍ​ນ້ອງ​ຊາຍ​ຂອງ Wu ຂອງ Zhou​. ມັນ​ເປັນ​ທີ່​ມີ​ຊື່​ສຽງ​ທາງ​ປະ​ຫວັດ​ສາດ​ສໍາ​ລັບ Cao Cao​, warlord​, ນັກ​ຍຸດ​ທະ​ສາດ​, ແລະ​ນັກ​ກະ​ວີ​ຂອງ​ສາມ​ອາ​ນາ​ຈັກ​, ແລະ Cao Xueqin​, ຜູ້​ປະ​ພັນ​ຂອງ masterpiece 'ຝັນ​ຂອງ​ຫ້ອງ​ການ​ແດງ​. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ສາມ​ຊະ​ອາ​ນາ​ຈັກ Jade ແລະ Stone ປະ​ທັບ​ຕາ​ທາງ​ການ (三國玉印​) **​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ການ​ບໍ​ລິ​ຫານ​ລັດ​, ວັດ​ທະ​ນະ​ທໍາ​ທີ່​ຮູ້​ຫນັງ​ສື​, ແລະ​ສິດ​ອໍາ​ນາດ​ຍຸດ​ທະ​ສາດ​.",
      "th": "นามสกุล Cao มาจากรัฐ Cao ซึ่งก่อตั้งโดยน้องชายของ King Wu แห่ง Zhou มีชื่อเสียงในอดีตสำหรับ Cao Cao ขุนศึก นักยุทธศาสตร์ และกวีแห่งยุคสามก๊ก และ Cao Xueqin ผู้เขียนผลงานชิ้นเอก 'Dream of the Red Chamber' สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **หยกและหินอย่างเป็นทางการในยุคสามก๊ก (三國玉印)** ซึ่งเป็นตัวแทนของการบริหารรัฐ วัฒนธรรมการรู้หนังสือ และอำนาจเชิงกลยุทธ์",
      "ms": "Nama keluarga Cao berasal dari Negeri Cao, yang diasaskan oleh abang kepada Raja Wu Zhou. Ia terkenal secara sejarah dengan Cao Cao, panglima perang, ahli strategi, dan penyair zaman Tiga Kerajaan, dan Cao Xueqin, pengarang karya agung 'Dream of the Red Chamber.' Artifak budayanya ialah **Jed dan Batu Mohor Rasmi Zaman Tiga Kerajaan (三國玉印)**, yang mewakili pentadbiran negara, budaya sasterawan dan pihak berkuasa strategik."
    }
  },
  {
    "character": "彭",
    "pinyin": "Péng",
    "meaning": "Ancient state of Peng; longevity",
    "origin": "The Peng surname traces back to the legendary figure Peng Zu, who was granted the State of Peng during the Shang Dynasty and was said to have lived for over 800 years, symbolizing longevity and health. Its cultural artifact is the **Han Dynasty Tomb Murals Depicting the Queen Mother of the West and Peaches of Longevity (漢代王母西王母蟠桃壁畫)**, symbolizing longevity, health, and mythological vitality.",
    "meanings": {
      "es": "Antiguo estado de Peng; longevidad",
      "pt-BR": "Antigo estado de Peng; longevidade",
      "de": "Alter Bundesstaat Peng; Langlebigkeit",
      "fr": "Ancien état de Peng ; longévité",
      "ru": "Древнее государство Пэн; долголетие",
      "ko": "고대 펭(Peng) 국가; 장수",
      "ja": "彭の古代国家。長寿",
      "lo": "ລັດບູຮານ Peng; ອາຍຸຍືນ",
      "th": "สภาพโบราณของเป็ง; อายุยืนยาว",
      "ms": "negeri kuno Peng; panjang umur"
    },
    "origins": {
      "es": "El apellido Peng se remonta a la figura legendaria Peng Zu, a quien se le concedió el Estado de Peng durante la dinastía Shang y se dice que vivió durante más de 800 años, lo que simboliza la longevidad y la salud. Su artefacto cultural son los **Murales de las tumbas de la dinastía Han que representan a la Reina Madre de Occidente y los melocotones de la longevidad (漢代王母西王母蟠桃壁畫)**, que simbolizan la longevidad, la salud y la vitalidad mitológica.",
      "pt-BR": "O sobrenome Peng remonta à figura lendária Peng Zu, que recebeu o Estado de Peng durante a Dinastia Shang e teria vivido por mais de 800 anos, simbolizando longevidade e saúde. Seu artefato cultural são os **Murais da Tumba da Dinastia Han Representando a Rainha Mãe do Ocidente e Pêssegos da Longevidade (漢代王母西王母蟠桃壁畫)**, simbolizando longevidade, saúde e vitalidade mitológica.",
      "de": "Der Nachname Peng geht auf die legendäre Figur Peng Zu zurück, der während der Shang-Dynastie der Staat Peng verliehen wurde und über 800 Jahre gelebt haben soll, was Langlebigkeit und Gesundheit symbolisiert. Sein kulturelles Artefakt sind die **Grabwandgemälde aus der Han-Dynastie, die die Königinmutter des Westens und Pfirsiche der Langlebigkeit (漢代王母西王母蟠桃壁畫)** darstellen und Langlebigkeit, Gesundheit und mythologische Vitalität symbolisieren.",
      "fr": "Le nom de famille Peng remonte au personnage légendaire Peng Zu, qui a obtenu l'État de Peng pendant la dynastie Shang et qui aurait vécu plus de 800 ans, symbolisant la longévité et la santé. Son artefact culturel est les ** Peintures murales des tombes de la dynastie Han représentant la reine mère de l'Occident et les pêches de la longévité (漢代王母西王母蟠桃壁畫)**, symbolisant la longévité, la santé et la vitalité mythologique.",
      "ru": "Фамилия Пэн восходит к легендарному персонажу Пэн Цзу, которому во времена династии Шан было даровано государство Пэн и который, как говорят, прожил более 800 лет, что символизирует долголетие и здоровье. Его культурным артефактом являются **Фрески гробниц династии Хань с изображением королевы-матери Запада и персиков долголетия (漢代王母西王母蟠桃壁畫)**, символизирующие долголетие, здоровье и мифологическую жизненную силу.",
      "ko": "펑조(Peng Zu)라는 성은 은나라 때 펑국을 하사받고 800년 이상 살았다고 전해지는 전설적인 인물 펑조(Peng Zu)의 이름에서 따온 것으로 장수와 건강을 상징한다. 문화유물은 장수와 건강, 신화적 활력을 상징하는 **서왕모와 장수도화를 그린 한나라 고분벽화**입니다.",
      "ja": "彭の姓は、殷の時代に彭国を与えられ、長寿と健康の象徴として 800 歳以上生きたとされる伝説の人物、彭祖に遡ります。その文化的工芸品は、長寿、健康、神話の活力を象徴する **漢代王母西王母蟠桃壁画 (漢代王母西王母蟠桃壁画)** です。",
      "lo": "ນາມສະກຸນ Peng ສືບ​ຕໍ່​ກັບ​ຕົວ​ເລກ​ນິທານ​ຊື່​ດັງ Peng Zu, ຜູ້​ໄດ້​ຮັບ​ມອບ​ໃຫ້​ລັດ Peng ​ໃນ​ສະ​ໄໝ​ລາຊະວົງ​ຊາງ ​ແລະ ​ໄດ້​ມີ​ຊີວິດ​ຢູ່​ມາ​ເປັນ​ເວລາ 800 ກວ່າ​ປີ, ​ເປັນ​ສັນຍາ​ລັກ​ໃຫ້​ແກ່​ຄວາມ​ມີ​ຊີວິດ​ຍືນ​ຍາວ​ແລະ​ສຸຂະພາບ​ເຂັ້ມ​ແຂງ. ວັດ​ຖຸ​ບູ​ຮານ​ດ້ານ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ມັນ​ແມ່ນ **ຮູບ​ແຕ້ມ​ສຸ​ສານ​ລາ​ຊະ​ວົງ​ຮັນ​ທີ່​ພັນ​ລະ​ນາ​ເຖິງ​ພະ​ລາ​ຊີ​ນີ​ແມ່​ຂອງ​ພາກ​ຕາ​ເວັນ​ຕົກ ແລະ​ຮູບ​ແຕ້ມ Peaches of Longevity (漢代王母西王母蟠桃壁畫)** ເຊິ່ງ​ເປັນ​ສັນ​ຍາ​ລັກ​ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ຍືນ​ຍົງ, ສຸ​ຂະ​ພາບ, ແລະ​ຄວາມ​ມີ​ຊີ​ວິດ​ທາງ​ນິ​ທານ.",
      "th": "นามสกุล Peng ย้อนกลับไปถึงบุคคลในตำนาน Peng Zu ผู้ได้รับสถานะ Peng ในสมัยราชวงศ์ซาง และว่ากันว่ามีชีวิตอยู่มานานกว่า 800 ปี ซึ่งเป็นสัญลักษณ์ของความมีอายุยืนยาวและสุขภาพที่ดี ศิลปวัตถุทางวัฒนธรรม ได้แก่ **ภาพจิตรกรรมฝาผนังสุสานราชวงศ์ฮั่น วาดภาพพระมารดาแห่งตะวันตก และลูกพีชแห่งความมีอายุยืนยาว (漢代王母西王母蟠桃壁畫)** ซึ่งเป็นสัญลักษณ์ของการมีอายุยืนยาว สุขภาพ และความมีชีวิตชีวาตามตำนาน",
      "ms": "Nama keluarga Peng menjejak kembali kepada tokoh legenda Peng Zu, yang telah diberikan Negeri Peng semasa Dinasti Shang dan dikatakan telah hidup selama lebih 800 tahun, melambangkan umur panjang dan kesihatan. Artifak budayanya ialah **Mural Makam Dinasti Han Menggambarkan Ibu Permaisuri Barat dan Pic Panjang Umur (漢代王母西王母蟠桃壁畫)**, melambangkan umur panjang, kesihatan dan kecergasan mitologi."
    }
  },
  {
    "character": "曾",
    "pinyin": "Zēng",
    "meaning": "Once, formerly; ancestors",
    "origin": "The Zeng surname originated from the ancient State of Zeng, founded by royal descendants of the Xia Dynasty. It is closely associated with Zengzi (Master Zeng), a major disciple of Confucius who wrote the 'Classic of Filial Piety' and edited 'The Great Learning.' Its cultural artifact is the **Chime Bells of Marquis Yi of Zeng (曾侯乙編鐘)**, a monumental set of 65 bronze bells representing the pinnacle of ancient Chinese acoustics, ritual music, and foundry technology.",
    "meanings": {
      "es": "Una vez, antes; ancestros",
      "pt-BR": "Uma vez, antigamente; ancestrais",
      "de": "Einmal, früher; Vorfahren",
      "fr": "Une fois, autrefois ; ancêtres",
      "ru": "Когда-то, раньше; предки",
      "ko": "한 번, 이전에; 부조",
      "ja": "かつて、以前。先祖",
      "lo": "ເມື່ອ, ເມື່ອກ່ອນ; ບັນພະບຸລຸດ",
      "th": "เมื่อก่อน; บรรพบุรุษ",
      "ms": "Suatu ketika dahulu; nenek moyang"
    },
    "origins": {
      "es": "El apellido Zeng se originó en el antiguo Estado de Zeng, fundado por descendientes reales de la dinastía Xia. Está estrechamente asociado con Zengzi (Maestro Zeng), un importante discípulo de Confucio que escribió el \"Clásico de la piedad filial\" y editó \"El gran aprendizaje\". Su artefacto cultural son las **Campanas del marqués Yi de Zeng (曾侯乙編鐘)**, un conjunto monumental de 65 campanas de bronce que representan el pináculo de la acústica, la música ritual y la tecnología de fundición de la antigua China.",
      "pt-BR": "O sobrenome Zeng originou-se do antigo estado de Zeng, fundado por descendentes reais da Dinastia Xia. Está intimamente associado a Zengzi (Mestre Zeng), um importante discípulo de Confúcio que escreveu o 'Clássico da Piedade Filial' e editou 'O Grande Aprendizado'. Seu artefato cultural são os **Sinos do Marquês Yi de Zeng (曾侯乙編鐘)**, um conjunto monumental de 65 sinos de bronze que representa o auge da antiga acústica chinesa, música ritual e tecnologia de fundição.",
      "de": "Der Nachname Zeng stammt aus dem alten Staat Zeng, der von königlichen Nachkommen der Xia-Dynastie gegründet wurde. Es ist eng mit Zengzi (Meister Zeng) verbunden, einem bedeutenden Schüler von Konfuzius, der den „Klassiker der kindlichen Frömmigkeit“ schrieb und „The Great Learning“ herausgab. Sein kulturelles Artefakt sind die **Glocken des Marquis Yi von Zeng (曾侯乙編鐘)**, ein monumentaler Satz von 65 Bronzeglocken, die den Höhepunkt der alten chinesischen Akustik, Ritualmusik und Gießereitechnologie darstellen.",
      "fr": "Le nom de famille Zeng est originaire de l'ancien État de Zeng, fondé par les descendants royaux de la dynastie Xia. Il est étroitement associé à Zengzi (Maître Zeng), un disciple majeur de Confucius qui a écrit le « Classique de la piété filiale » et édité « Le Grand Apprentissage ». Son artefact culturel est le **Carillon des cloches du marquis Yi de Zeng (曾侯乙編鐘)**, un ensemble monumental de 65 cloches en bronze représentant le summum de l'acoustique chinoise ancienne, de la musique rituelle et de la technologie de fonderie.",
      "ru": "Фамилия Цзэн произошла от древнего государства Цзэн, основанного королевскими потомками династии Ся. Он тесно связан с Цзэнцзы (Мастером Цзэном), главным учеником Конфуция, написавшим «Классику сыновней почтительности» и отредактировавшим «Великое учение». Его культурным артефактом являются **Колокола маркиза И Цзэна (曾侯乙編鐘)**, монументальный набор из 65 бронзовых колоколов, представляющий собой вершину древней китайской акустики, ритуальной музыки и литейной технологии.",
      "ko": "증(曾) 성씨는 하(夏) 왕조의 후손들이 건국한 고대 증(替)나라에서 유래했다. '효경'을 집필하고 '대학'을 편찬한 공자의 주요 제자인 증자와 밀접한 관련이 있습니다. 문화유물은 **曾侯乙編鐘의 종소리**로, 고대 중국 음향학, 의식 음악 및 주조 기술의 정점을 대표하는 65개의 청동 종으로 구성된 기념비적인 세트입니다.",
      "ja": "曾の姓は、夏王朝の王家の子孫によって設立された古代の曾国家に由来します。それは、「親孝行の古典」を著し、「大学」を編纂した孔子の主要な弟子である曽子（曾師）と密接な関係があります。その文化財は **曾侯乙編鐘** で、古代中国の音響、儀式音楽、鋳造技術の頂点を表す 65 個の青銅製の鐘からなる記念碑的なセットです。",
      "lo": "ນາມ​ສະ​ກຸນ Zeng ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ສະ​ຖາ​ນະ​ວັດ​ຖຸ​ບູ​ຮານ Zeng​, ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ໂດຍ​ເຊື້ອ​ສາຍ​ຂອງ​ລາ​ຊະ​ວົງ Xia​. ມັນມີຄວາມກ່ຽວຂ້ອງຢ່າງໃກ້ຊິດກັບ Zengzi (ອາຈານ Zeng), ສານຸສິດໃຫຍ່ຂອງຂົງຈື້ທີ່ຂຽນ 'Classic of Filial Piety' ແລະດັດແກ້ 'The Great Learning'. ວັດຖຸບູຮານທາງດ້ານວັດທະນະທໍາຂອງມັນແມ່ນ ** ລະຄັງກະດິ່ງຂອງ Marquis Yi ຂອງ Zeng (曾侯乙編鐘)**, ຊຸດລະຄັງທອງແດງ 65 ອັນສະແດງເຖິງຈຸດສູງສຸດຂອງສຽງດົນຕີບູຮານ, ດົນຕີພິທີກໍາ, ແລະເຕັກໂນໂລຢີຂອງການກໍ່ສ້າງຂອງຈີນ.",
      "th": "นามสกุล Zeng มาจากรัฐโบราณของ Zeng ซึ่งก่อตั้งโดยลูกหลานของราชวงศ์เซี่ย มีความเกี่ยวข้องอย่างใกล้ชิดกับ Zengzi (ปรมาจารย์ Zeng) ศิษย์สำคัญของขงจื๊อผู้เขียน 'Classic of Filial Piety' และเรียบเรียง 'The Great Learning' ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ระฆังตีระฆังของ Marquis Yi แห่ง Zeng (曾侯乙編鐘)** ซึ่งเป็นชุดระฆังทองสัมฤทธิ์ 65 ใบที่ยิ่งใหญ่ แสดงถึงจุดสุดยอดของเสียงสะท้อนของจีนโบราณ ดนตรีพิธีกรรม และเทคโนโลยีการหล่อโลหะ",
      "ms": "Nama keluarga Zeng berasal dari Negeri kuno Zeng, yang diasaskan oleh keturunan diraja Dinasti Xia. Ia berkait rapat dengan Zengzi (Master Zeng), seorang murid utama Confucius yang menulis 'Classic of Filial Piety' dan menyunting 'The Great Learning.' Artifak budayanya ialah **Chime Bells of Marquis Yi of Zeng (曾侯乙編鐘)**, set monumental 65 loceng gangsa yang mewakili kemuncak akustik Cina purba, muzik ritual dan teknologi faundri."
    }
  },
  {
    "character": "谢",
    "pinyin": "Xiè",
    "meaning": "To thank, gratitude",
    "origin": "The Xie surname originated from the ancient State of Xie during the Zhou Dynasty. It became highly prominent during the Eastern Jin Dynasty, associated with Xie An, the statesman who won the Battle of Fei River, and Xie Lingyun, the father of landscape poetry. It represents elegance, diplomacy, and gratefulness. Its cultural artifact is the **Eastern Jin Calligraphy Rubbings (東晉王謝墓誌拓片)**, commemorating the cultural sophistication of the Xie clan.",
    "meanings": {
      "es": "Agradecer, gratitud",
      "pt-BR": "Para agradecer, gratidão",
      "de": "Zum Dank, Dankbarkeit",
      "fr": "Remercier, gratitude",
      "ru": "Благодарить, благодарность",
      "ko": "감사하다, 감사하다",
      "ja": "感謝すること、感謝すること",
      "lo": "ເພື່ອຂໍຂອບໃຈ, ຄວາມກະຕັນຍູ",
      "th": "เพื่อเป็นการขอบคุณ ความกตัญญู",
      "ms": "Untuk berterima kasih, syukur"
    },
    "origins": {
      "es": "El apellido Xie se originó en el antiguo estado de Xie durante la dinastía Zhou. Se hizo muy prominente durante la dinastía Jin del Este, asociado con Xie An, el estadista que ganó la batalla del río Fei, y Xie Lingyun, el padre de la poesía paisajística. Representa elegancia, diplomacia y agradecimiento. Su artefacto cultural son los **Calcos de caligrafía de Jin Oriental (東晉王謝墓誌拓片)**, que conmemoran la sofisticación cultural del clan Xie.",
      "pt-BR": "O sobrenome Xie originou-se do antigo estado de Xie durante a Dinastia Zhou. Tornou-se altamente proeminente durante a Dinastia Jin Oriental, associado a Xie An, o estadista que venceu a Batalha do Rio Fei, e a Xie Lingyun, o pai da poesia paisagística. Representa elegância, diplomacia e gratidão. Seu artefato cultural são as **Esfregões de Caligrafia Jin Oriental (東晉王謝墓誌拓片)**, comemorando a sofisticação cultural do clã Xie.",
      "de": "Der Familienname Xie stammt aus dem antiken Bundesstaat Xie während der Zhou-Dynastie. Während der östlichen Jin-Dynastie erlangte es große Bedeutung, da es mit Xie An, dem Staatsmann, der die Schlacht am Fei-Fluss gewann, und Xie Lingyun, dem Vater der Landschaftspoesie, in Verbindung gebracht wurde. Es steht für Eleganz, Diplomatie und Dankbarkeit. Sein kulturelles Artefakt sind die **Eastern Jin Kalligraphie Rubbings (東晉王謝墓誌拓片)**, die an die kulturelle Raffinesse des Xie-Clans erinnern.",
      "fr": "Le nom de famille Xie est originaire de l'ancien État de Xie pendant la dynastie Zhou. Il est devenu très important sous la dynastie des Jin de l'Est, associé à Xie An, l'homme d'État qui a remporté la bataille de la rivière Fei, et à Xie Lingyun, le père de la poésie paysagère. Il représente l'élégance, la diplomatie et la gratitude. Son artefact culturel est le **Eastern Jin Calligraphy Rubbings (東晉王謝墓誌拓片)**, commémorant la sophistication culturelle du clan Xie.",
      "ru": "Фамилия Се возникла из древнего государства Се во времена династии Чжоу. Он стал очень известным во времена династии Восточная Цзинь, связанной с Се Анем, государственным деятелем, выигравшим битву на реке Фэй, и Се Линъюнем, отцом пейзажной поэзии. Он символизирует элегантность, дипломатию и благодарность. Его культурным артефактом являются **Натирания каллиграфии Восточной Цзинь (東晉王謝墓誌拓片)**, напоминающие о культурной изысканности клана Се.",
      "ko": "Xie 성은 고대 Zhou 왕조 Xie 국가에서 유래되었습니다. 비수 전투에서 승리한 정치가 셰안(Xie An), 산수시의 아버지 셰링운(Xie Lingyun)과 관련하여 동진 시대에 크게 두각을 나타냈습니다. 우아함, 외교, 감사를 나타냅니다. 그 문화 유물은 Xie 가문의 문화적 정교함을 기념하는 **동진 서예 탁본(東晉王謝墓誌拓文)**입니다.",
      "ja": "謝姓は、周王朝時代の古代謝州に由来します。東晋時代には、飛河の戦いに勝利した政治家謝安や風景詩の父謝霊雲と関連して非常に有名になりました。優雅さ、外交、感謝の気持ちを表します。その文化財は、謝氏の文化の洗練を記念する **東晋書道拓片 (東晉王謝墓誌拓片)** です。",
      "lo": "ນາມສະກຸນ Xie ມາຈາກລັດ Xie ໃນສະໄໝລາຊະວົງ Zhou. ມັນ​ໄດ້​ກາຍ​ເປັນ​ທີ່​ພົ້ນ​ເດັ່ນ​ສູງ​ໃນ​ໄລ​ຍະ​ຕະ​ເວັນ​ອອກ Jin dynasty​, ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Xie An​, ລັດ​ທີ່​ໄດ້​ຊະ​ນະ​ການ​ຮົບ​ນ​້​ໍ​າ Fei​, ແລະ Xie Lingyun​, ພໍ່​ຂອງ​ບົດ​ກະ​ວີ​ພູມ​ສັນ​ຖານ​. ມັນສະແດງເຖິງຄວາມສະຫງ່າງາມ, ການທູດ, ແລະຄວາມກະຕັນຍູ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ຕົນ​ແມ່ນ **​ເຄື່ອງ​ຂຽນ​ຕົວ​ໜັງ​ສື Jin ຕາ​ເວັນ​ອອກ (東晉王謝墓誌拓片)**, ລະ​ນຶກ​ເຖິງ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ເຜົ່າ Xie.",
      "th": "นามสกุล Xie มาจากรัฐ Xie โบราณในสมัยราชวงศ์ Zhou มีความโดดเด่นอย่างมากในสมัยราชวงศ์จินตะวันออก ซึ่งมีความเกี่ยวข้องกับ Xie An รัฐบุรุษที่ชนะการรบที่แม่น้ำ Fei และ Xie Lingyun บิดาแห่งกวีนิพนธ์ภูมิทัศน์ แสดงถึงความสง่างาม การทูต และความกตัญญู สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **Eastern Jin Calligraphy Rubbings (東晉王謝墓誌拓)** ซึ่งสร้างขึ้นเพื่อรำลึกถึงความซับซ้อนทางวัฒนธรรมของตระกูล Xie",
      "ms": "Nama keluarga Xie berasal dari Negeri Xie kuno semasa Dinasti Zhou. Ia menjadi sangat terkenal semasa Dinasti Jin Timur, dikaitkan dengan Xie An, negarawan yang memenangi Pertempuran Sungai Fei, dan Xie Lingyun, bapa puisi landskap. Ia mewakili keanggunan, diplomasi, dan rasa syukur. Artifak budayanya ialah **Gusan Kaligrafi Jin Timur (東晉王謝墓誌拓片)**, memperingati kecanggihan budaya puak Xie."
    }
  },
  {
    "character": "萧",
    "pinyin": "Xiāo",
    "meaning": "Wormwood; tranquil, desolate",
    "origin": "The Xiao surname originated from the State of Xiao during the Spring and Autumn period, granted to a noble of the Song State for his loyalty. It became the royal family name of the Qi and Liang dynasties during the Southern and Northern Dynasties period, famous for imperial sponsorship of Buddhism and literature. Its cultural representation is the **Southern Dynasties Tomb Brick Murals (南朝畫像磚竹林七賢)**, representing the intellectual, tranquil, and Daoist spirit of the Xiao era.",
    "meanings": {
      "es": "Ajenjo; tranquilo, desolado",
      "pt-BR": "Absinto; tranquilo, desolado",
      "de": "Wermut; ruhig, trostlos",
      "fr": "Armoise; tranquille, désolé",
      "ru": "Полынь; спокойный, пустынный",
      "ko": "고민; 고요한, 황량한",
      "ja": "よもぎ;静かな、荒涼とした",
      "lo": "ລຳຕົ້ນ; ງຽບ​ສະ​ຫງົບ, desolate",
      "th": "กลุ้ม; เงียบสงบรกร้าง",
      "ms": "Wormwood; tenang, sunyi"
    },
    "origins": {
      "es": "El apellido Xiao se originó en el estado de Xiao durante el período de primavera y otoño, otorgado a un noble del estado Song por su lealtad. Se convirtió en el apellido real de las dinastías Qi y Liang durante el período de las Dinastías del Sur y del Norte, famoso por el patrocinio imperial del budismo y la literatura. Su representación cultural son los **Murales de ladrillos de la tumba de las Dinastías del Sur (南朝畫像磚竹林七賢)**, que representan el espíritu intelectual, tranquilo y taoísta de la era Xiao.",
      "pt-BR": "O sobrenome Xiao originou-se do Estado de Xiao durante o período da primavera e do outono, concedido a um nobre do Estado Song por sua lealdade. Tornou-se o nome da família real das dinastias Qi e Liang durante o período das Dinastias do Sul e do Norte, famoso pelo patrocínio imperial do Budismo e da literatura. Sua representação cultural são os **Murais de Tumbas das Dinastias do Sul (南朝畫像磚竹林七賢)**, representando o espírito intelectual, tranquilo e taoísta da era Xiao.",
      "de": "Der Familienname Xiao entstand im Frühling und Herbst im Bundesstaat Xiao und wurde einem Adligen des Song-Staates für seine Treue verliehen. Während der Zeit der Südlichen und Nördlichen Dynastien wurde es zum königlichen Familiennamen der Qi- und Liang-Dynastien und war berühmt für die kaiserliche Förderung des Buddhismus und der Literatur. Seine kulturelle Repräsentation sind die **Grabmauern aus Ziegelsteinen der Südlichen Dynastien (南朝畫像磚竹林七賢)**, die den intellektuellen, ruhigen und daoistischen Geist der Xiao-Ära repräsentieren.",
      "fr": "Le nom de famille Xiao est originaire de l'État de Xiao pendant la période des printemps et des automnes, accordé à un noble de l'État Song pour sa loyauté. Il est devenu le nom de famille royale des dynasties Qi et Liang pendant la période des dynasties du Sud et du Nord, célèbre pour son parrainage impérial du bouddhisme et de la littérature. Sa représentation culturelle est constituée des **murales en brique des tombes des dynasties du Sud (南朝畫像磚竹林七賢)**, représentant l'esprit intellectuel, tranquille et taoïste de l'ère Xiao.",
      "ru": "Фамилия Сяо возникла в штате Сяо в период весны и осени и была пожалована дворянину государства Сун за его лояльность. Оно стало королевской фамилией династий Ци и Лян в период Южной и Северной династий, известных императорской поддержкой буддизма и литературы. Его культурным представителем являются **Фрески из кирпичных гробниц Южных династий (南朝畫像磚竹林七賢)**, представляющие интеллектуальный, спокойный и даосский дух эпохи Сяо.",
      "ko": "소(孝)라는 성은 춘추시대 소(孝)나라에서 유래되었으며, 송(宋)나라의 귀족에게 충성을 바쳐 하사하였다. 남북조 시대에는 제나라와 양나라의 왕족이 되었으며, 불교와 문학을 후원한 것으로 유명합니다. 그 문화적 표현은 소시대의 지적, 평온함, 도교 정신을 대표하는 **남조 무덤 벽돌 벽화(南朝畫image磚竹lin七賢)**입니다.",
      "ja": "蕭姓は、春秋時代の蕭国に由来し、忠誠心を称えて宋の国の貴族に与えられました。南北朝時代の斉・梁の王家名となり、仏教と文学の皇室後援で有名となった。その文化的表現は **Southern Dynasties Tomb Brick Murals (南朝手書き像磚竹林七賢)** で、シャオ時代の知的で静かな道教の精神を表しています。",
      "lo": "ນາມສະກຸນ Xiao ມາຈາກລັດ Xiao ໃນຊ່ວງລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ, ມອບໃຫ້ຜູ້ສູງອາຍຸຂອງລັດ Song ສໍາລັບຄວາມສັດຊື່ຂອງລາວ. ມັນໄດ້ກາຍເປັນຊື່ຂອງລາຊະວົງ Qi ແລະ Liang ໃນສະໄຫມລາຊະວົງພາກໃຕ້ແລະພາກເຫນືອ, ມີຊື່ສຽງສໍາລັບການສະຫນັບສະຫນູນຂອງຈັກກະພັດພຸດທະສາດສະຫນາແລະວັນນະຄະດີ. ຕົວ​ແທນ​ຂອງ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ ** Southern Dynasty Tomb Brick Murals (南朝畫像磚竹林七賢​) **​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ປັນ​ຍາ​, ຄວາມ​ສະ​ຫງົບ​, ແລະ​ຈິດ​ວິນ​ຍານ Daoist ຂອງ​ຍຸກ Xiao​.",
      "th": "นามสกุลเสี่ยวมีต้นกำเนิดมาจากรัฐเซียวในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งมอบให้กับขุนนางแห่งรัฐซ่งสำหรับความภักดีของเขา กลายเป็นชื่อราชวงศ์ของราชวงศ์ Qi และ Liang ในสมัยราชวงศ์ใต้และราชวงศ์เหนือ มีชื่อเสียงในด้านการสนับสนุนพระพุทธศาสนาและวรรณกรรมของจักรวรรดิ การเป็นตัวแทนทางวัฒนธรรมคือ **จิตรกรรมฝาผนังอิฐสุสานราชวงศ์ใต้ (南朝畫本磚竹林七賢)** ซึ่งเป็นตัวแทนของจิตวิญญาณแห่งปัญญา เงียบสงบ และลัทธิเต๋าแห่งยุคเซี่ยว",
      "ms": "Nama keluarga Xiao berasal dari Negeri Xiao semasa tempoh Musim Bunga dan Musim Gugur, diberikan kepada seorang bangsawan Negeri Song kerana kesetiaannya. Ia menjadi nama keluarga diraja bagi dinasti Qi dan Liang semasa zaman Dinasti Selatan dan Utara, terkenal dengan tajaan empayar agama Buddha dan kesusasteraan. Perwakilan budayanya ialah **Mural Bata Makam Dinasti Selatan (南朝畫像磚竹林七賢)**, yang mewakili semangat intelektual, tenang dan Taois era Xiao."
    }
  },
  {
    "character": "田",
    "pinyin": "Tián",
    "meaning": "Field, farmland",
    "origin": "The Tian surname originated from the noble family of Chen who fled to the State of Qi, later changing their surname to Tian to signify their governance over farming fields. It represents nature, growth, and agricultural abundance. Historically associated with Tian Dan, the military strategist who saved Qi. Its cultural artifact is the **Han Dynasty Glazed Terracotta Farmland Model (漢代綠釉陶水田池塘)**, depicting ancient irrigation systems and rural prosperity.",
    "meanings": {
      "es": "Campo, tierras de cultivo",
      "pt-BR": "Campo, terras agrícolas",
      "de": "Feld, Ackerland",
      "fr": "Champ, terres agricoles",
      "ru": "Поле, сельхозугодья",
      "ko": "밭, 농지",
      "ja": "畑・農地",
      "lo": "ທົ່ງນາ, ໄຮ່ນາ",
      "th": "ทุ่งนา, พื้นที่เพาะปลูก",
      "ms": "Padang, tanah ladang"
    },
    "origins": {
      "es": "El apellido Tian se originó en la familia noble de Chen, que huyó al estado de Qi y luego cambió su apellido a Tian para indicar su gobierno sobre los campos agrícolas. Representa la naturaleza, el crecimiento y la abundancia agrícola. Históricamente asociado con Tian Dan, el estratega militar que salvó a Qi. Su artefacto cultural es el **Modelo de tierras de cultivo de terracota vidriada de la dinastía Han (漢代綠釉陶水田池塘)**, que representa antiguos sistemas de riego y prosperidad rural.",
      "pt-BR": "O sobrenome Tian originou-se da família nobre de Chen que fugiu para o estado de Qi, mudando posteriormente seu sobrenome para Tian para significar sua governança sobre os campos agrícolas. Representa natureza, crescimento e abundância agrícola. Historicamente associado a Tian Dan, o estrategista militar que salvou Qi. Seu artefato cultural é o **Modelo de Terracota Esmaltada da Dinastia Han (漢代綠釉陶水田池塘)**, representando antigos sistemas de irrigação e prosperidade rural.",
      "de": "Der Nachname Tian stammt von der Adelsfamilie Chen ab, die in den Staat Qi floh und später ihren Nachnamen in Tian änderte, um ihre Herrschaft über die landwirtschaftlichen Felder zu kennzeichnen. Es steht für Natur, Wachstum und landwirtschaftlichen Reichtum. Historisch gesehen mit Tian Dan verbunden, dem Militärstrategen, der Qi rettete. Sein kulturelles Artefakt ist das **Glasierte Terrakotta-Ackerlandmodell der Han-Dynastie (漢代綠釉陶水田池塘)**, das alte Bewässerungssysteme und ländlichen Wohlstand darstellt.",
      "fr": "Le nom de famille Tian provient de la famille noble de Chen qui a fui vers l'État de Qi, changeant plus tard son nom de famille en Tian pour signifier leur gouvernance sur les champs agricoles. Il représente la nature, la croissance et l’abondance agricole. Historiquement associé à Tian Dan, le stratège militaire qui a sauvé Qi. Son artefact culturel est le **Modèle de terres agricoles en terre cuite émaillée de la dynastie Han (漢代綠釉陶水田池塘)**, illustrant les anciens systèmes d'irrigation et la prospérité rurale.",
      "ru": "Фамилия Тянь произошла от благородной семьи Чэнь, которая бежала в государство Ци, позже изменив свою фамилию на Тянь, чтобы обозначить свое управление сельскохозяйственными полями. Он символизирует природу, рост и сельскохозяйственное изобилие. Исторически связан с Тянь Даном, военным стратегом, спасшим Ци. Его культурным артефактом является **Модель глазурованной терракотовой фермы династии Хань (漢代綠釉陶水田池塘)**, изображающая древние ирригационные системы и процветание сельской местности.",
      "ko": "Tian 성은 Qi 국가로 도망친 Chen의 귀족 가문에서 유래되었으며 나중에 농경지에 대한 통치를 의미하기 위해 성을 Tian으로 변경했습니다. 이는 자연, 성장, 농업의 풍요로움을 나타냅니다. 역사적으로 Qi를 구한 군사 전략가 Tian Dan과 관련이 있습니다. 이곳의 문화 유물은 고대 관개 시스템과 농촌의 번영을 묘사한 **한대 유약 병마용 농지 모형(한대綠釉陶水田池塘)**입니다.",
      "ja": "ティアンの姓は、斉国に亡命した陳の貴族に由来し、後に農地の統治を意味するために姓をティアンに変更しました。自然、成長、農業の豊かさを表しています。歴史的に斉を救った軍事戦略家、田丹と関係がある。その文化財は、古代の灌漑システムと農村の繁栄を描いた **漢代綠釉陶水田池塘** です。",
      "lo": "ນາມສະກຸນ Tian ມີຕົ້ນກຳເນີດມາຈາກຄອບຄົວທີ່ສູງສົ່ງຂອງ Chen ທີ່ຫຼົບໜີໄປຢູ່ລັດ Qi, ຕໍ່ມາໄດ້ປ່ຽນນາມສະກຸນເປັນ Tian ເພື່ອສະແດງເຖິງການປົກຄອງຂອງເຂົາເຈົ້າກ່ຽວກັບຂົງເຂດກະສິກຳ. ມັນສະແດງເຖິງທໍາມະຊາດ, ການຂະຫຍາຍຕົວ, ແລະຄວາມອຸດົມສົມບູນທາງດ້ານກະສິກໍາ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Tian Dan, ນັກຍຸດທະສາດການທະຫານທີ່ຊ່ວຍຊີວິດ Qi. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **​ຮູບ​ແບບ​ການ​ປູກ​ຝັງ Glazed Terracotta ຂອງ​ລາຊະ​ວົງ Han (漢代綠釉陶水田池塘)**, ສະ​ແດງ​ໃຫ້​ເຫັນ​ລະ​ບົບ​ຊົນ​ລະ​ປະ​ທານ​ເກົ່າ​ແກ່​ແລະ​ຄວາມ​ຈະ​ເລີນ​ຮຸ່ງ​ເຮືອງ​ຂອງ​ຊົນ​ນະ​ບົດ.",
      "th": "นามสกุล Tian มาจากตระกูลขุนนางของ Chen ซึ่งหนีไปยังรัฐ Qi ต่อมาได้เปลี่ยนนามสกุลเป็น Tian เพื่อแสดงถึงการปกครองเหนือทุ่งนา แสดงถึงธรรมชาติ การเจริญเติบโต และความอุดมสมบูรณ์ทางการเกษตร มีความเกี่ยวข้องกับ Tian Dan นักยุทธศาสตร์ทางทหารผู้ช่วย Qi ในอดีต ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **แบบจำลองดินเผาเคลือบดินเผาราชวงศ์ฮั่น (漢代綠釉陶水田池塘)** ซึ่งแสดงถึงระบบชลประทานโบราณและความเจริญรุ่งเรืองในชนบท",
      "ms": "Nama keluarga Tian berasal daripada keluarga bangsawan Chen yang melarikan diri ke Negeri Qi, kemudian menukar nama keluarga mereka kepada Tian untuk menandakan tadbir urus mereka ke atas ladang pertanian. Ia mewakili alam semula jadi, pertumbuhan, dan kelimpahan pertanian. Dari segi sejarah dikaitkan dengan Tian Dan, ahli strategi tentera yang menyelamatkan Qi. Artifak budayanya ialah **Model Tanah Ladang Terakota Kaca Dinasti Han (漢代綠釉陶水田池塘)**, menggambarkan sistem pengairan kuno dan kemakmuran luar bandar."
    }
  },
  {
    "character": "董",
    "pinyin": "Dǒng",
    "meaning": "To direct, to supervise, supervisor",
    "origin": "Historically, the Dong surname originated from the official title of animal keepers and royal chroniclers in the Xia and Zhou Dynasties. Dong means to direct, supervise, or understand the deep roots of things. Associated with Dong Zhongshu, the Han philosopher who integrated Confucianism into imperial state theory. Its cultural artifact is the **Han Dynasty Jade Bi Disc with Dragon Inscriptions (漢代玉璧)**, representing cosmic order, supervision, and heaven-earth connection.",
    "meanings": {
      "es": "Dirigir, supervisar, supervisor.",
      "pt-BR": "Dirigir, supervisionar, supervisionar",
      "de": "Anweisen, beaufsichtigen, Vorgesetzter",
      "fr": "Diriger, superviser, superviser",
      "ru": "Направлять, контролировать, руководить",
      "ko": "감독하다, 감독하다, 감독하다",
      "ja": "指揮する、監督する、スーパーバイザー",
      "lo": "ຊີ້​ນຳ, ຊີ້​ນຳ, ຊີ້​ນຳ",
      "th": "กำกับ, กำกับดูแล, ผู้บังคับบัญชา",
      "ms": "Untuk mengarahkan, menyelia, penyelia"
    },
    "origins": {
      "es": "Históricamente, el apellido Dong se originó a partir del título oficial de cuidadores de animales y cronistas reales en las dinastías Xia y Zhou. Dong significa dirigir, supervisar o comprender las raíces profundas de las cosas. Asociado con Dong Zhongshu, el filósofo Han que integró el confucianismo en la teoría del estado imperial. Su artefacto cultural es el **Bi Disco de Jade de la Dinastía Han con Inscripciones de Dragón (漢代玉璧)**, que representa el orden cósmico, la supervisión y la conexión entre el cielo y la tierra.",
      "pt-BR": "Historicamente, o sobrenome Dong originou-se do título oficial de tratadores de animais e cronistas reais nas dinastias Xia e Zhou. Dong significa dirigir, supervisionar ou compreender as raízes profundas das coisas. Associado a Dong Zhongshu, o filósofo Han que integrou o confucionismo à teoria do estado imperial. Seu artefato cultural é o **Disco Bi de Jade da Dinastia Han com Inscrições de Dragão (漢代玉璧)**, representando ordem cósmica, supervisão e conexão céu-terra.",
      "de": "Historisch gesehen entstand der Nachname Dong aus dem offiziellen Titel von Tierpflegern und königlichen Chronisten in der Xia- und Zhou-Dynastie. Dong bedeutet, die tiefen Wurzeln der Dinge zu leiten, zu überwachen oder zu verstehen. Verbunden mit Dong Zhongshu, dem Han-Philosophen, der den Konfuzianismus in die Theorie des imperialen Staates integrierte. Sein kulturelles Artefakt ist die **Han-Dynastie-Jade-Bi-Scheibe mit Dracheninschriften (漢代玉璧)**, die kosmische Ordnung, Aufsicht und Himmel-Erde-Verbindung darstellt.",
      "fr": "Historiquement, le nom de famille Dong provient du titre officiel des gardiens d'animaux et des chroniqueurs royaux des dynasties Xia et Zhou. Dong signifie diriger, superviser ou comprendre les racines profondes des choses. Associé à Dong Zhongshu, le philosophe Han qui a intégré le confucianisme dans la théorie de l'État impérial. Son artefact culturel est le **Disque Bi de Jade de la Dynastie Han avec inscriptions de dragon (漢代玉璧)**, représentant l'ordre cosmique, la supervision et la connexion ciel-terre.",
      "ru": "Исторически фамилия Донг произошла от официального титула хранителей животных и королевских летописцев династий Ся и Чжоу. Дун означает направлять, контролировать или понимать глубокие корни вещей. Связан с Дун Чжуншу, ханьским философом, который интегрировал конфуцианство в теорию имперского государства. Его культурным артефактом является **Нефритовый би-диск династии Хань с надписями дракона (漢代玉璧)**, олицетворяющий космический порядок, надзор и связь между небом и землей.",
      "ko": "역사적으로 동 성은 하(夏)나라와 주(周)나라 시대의 동물 사육사 및 왕실 연대기 작가의 공식 직함에서 유래되었습니다. 동은 사물의 깊은 뿌리를 지시하거나 감독하거나 이해하는 것을 의미합니다. 유교를 제국주의 이론에 통합시킨 한족 철학자 동중서(Dong Zhongshu)와 관련이 있다. 문화유물은 우주의 질서, 감독, 천지의 연결을 상징하는 **한대옥비(한대玉璧)**입니다.",
      "ja": "歴史的に、Dong 姓は、夏王朝と周王朝の動物飼育員および王室年代記者の正式な称号に由来しています。洞とは、物事の深い根を指示し、監督し、理解することを意味します。儒教を帝国国家理論に統合した漢の哲学者、董仲舒と関係がある。その文化的遺物は、宇宙の秩序、監視、そして天と地のつながりを表す **漢代玉勲 龍銘入り漢代玉碑** です。",
      "lo": "ຕາມ​ປະຫວັດສາດ, ນາມສະກຸນ​ດົງ​ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ຊື່​ທາງ​ການ​ຂອງ​ຜູ້​ຮັກສາ​ສັດ ​ແລະ ລາຊະວົງ​ໂຈ່​ວ​ໃນ​ລາຊະວົງ Xia ​ແລະ Zhou. ດົ່ງ​ໝາຍ​ເຖິງ​ຊີ້​ນຳ, ຊີ້​ນຳ, ຫຼື​ເຂົ້າ​ໃຈ​ເຖິງ​ຮາກ​ຖານ​ອັນ​ເລິກ​ເຊິ່ງ. ກ່ຽວ​ພັນ​ກັບ Dong Zhongshu, ນັກ​ປັດ​ຊະ​ຍາ Han ຜູ້​ທີ່​ປະ​ສົມ​ປະ​ສານ​ຂອງ​ຂົງ​ຈື້​ເຂົ້າ​ໄປ​ໃນ​ທິດ​ສະ​ດີ imperial ລັດ​. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ແຜ່ນ Jade Bi ໃນ​ຖາ​ນະ​ຖາ​ນະ​ຖາ​ວອນ Han ມີ​ຈາ​ລຶກ​ມັງ​ກອນ (漢代玉璧​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄໍາ​ສັ່ງ cosmic​, ການ​ຄວບ​ຄຸມ​, ແລະ​ການ​ເຊື່ອມ​ຕໍ່​ສະ​ຫວັນ​-​ແຜ່ນ​ດິນ​ໂລກ​.",
      "th": "ในอดีต นามสกุลตงมีต้นกำเนิดมาจากชื่ออย่างเป็นทางการของผู้เลี้ยงสัตว์และผู้บันทึกเรื่องราวในราชวงศ์เซี่ยและโจว ตงหมายถึงการกำกับ กำกับดูแล หรือเข้าใจรากเหง้าของสิ่งต่าง ๆ มีความเกี่ยวข้องกับ Dong Zhongshu นักปรัชญาชาวฮั่นผู้บูรณาการลัทธิขงจื๊อเข้ากับทฤษฎีรัฐของจักรวรรดิ ศิลปวัตถุทางวัฒนธรรมคือ **จานหยกไบแห่งราชวงศ์ฮั่นพร้อมจารึกมังกร (漢代玉璧)** ซึ่งเป็นตัวแทนของระเบียบจักรวาล การกำกับดูแล และการเชื่อมต่อระหว่างสวรรค์-โลก",
      "ms": "Dari segi sejarah, nama keluarga Dong berasal daripada gelaran rasmi penjaga haiwan dan pencatat sejarah diraja dalam Dinasti Xia dan Zhou. Dong bermaksud mengarahkan, menyelia, atau memahami akar umbi yang mendalam. Bersekutu dengan Dong Zhongshu, ahli falsafah Han yang mengintegrasikan Konfusianisme ke dalam teori negara imperial. Artifak budayanya ialah **Cakera Jade Bi Dinasti Han dengan Inskripsi Naga (漢代玉璧)**, yang mewakili susunan kosmik, pengawasan dan sambungan syurga-bumi."
    }
  },
  {
    "character": "袁",
    "pinyin": "Yuán",
    "meaning": "Long robe, robe ornament",
    "origin": "The Yuan surname originated from the noble clan of the State of Chen during the Spring and Autumn period. The character represents a dignified gentleman wearing a long flowing robe. Historically prominent during the Eastern Han and Tang Dynasties. Its cultural artifact is the **Tang Dynasty Silk Damask and Brocades (唐代絲绸織錦)** discovered along the Silk Road, representing the luxury, elegance, and flowing robes of ancient nobility.",
    "meanings": {
      "es": "Túnica larga, adorno de túnica",
      "pt-BR": "Robe longo, enfeite de manto",
      "de": "Langes Gewand, Gewandornament",
      "fr": "Robe longue, ornement de robe",
      "ru": "Длинный халат, украшение халата",
      "ko": "긴 가운, 가운 장식",
      "ja": "長衣、衣飾り",
      "lo": "ເສື້ອຄຸມຍາວ, ເຄື່ອງປະດັບ robe",
      "th": "เสื้อคลุมยาว เครื่องประดับเสื้อคลุม",
      "ms": "Jubah panjang, hiasan jubah"
    },
    "origins": {
      "es": "El apellido Yuan se originó en el clan noble del estado de Chen durante el período de primavera y otoño. El personaje representa a un caballero digno que viste una túnica larga y vaporosa. Históricamente prominente durante las dinastías Han y Tang del Este. Su artefacto cultural es el **Damasco de seda y brocados de la dinastía Tang (唐代絲绸織錦)** descubierto a lo largo de la Ruta de la Seda, que representa el lujo, la elegancia y las túnicas sueltas de la antigua nobleza.",
      "pt-BR": "O sobrenome Yuan originou-se do nobre clã do estado de Chen durante o período da primavera e do outono. O personagem representa um cavalheiro digno vestindo um longo manto esvoaçante. Historicamente proeminente durante as dinastias Han Oriental e Tang. Seu artefato cultural é o **Damasco e Brocados de Seda da Dinastia Tang (唐代絲绸織錦)** descoberto ao longo da Rota da Seda, representando o luxo, a elegância e as vestes esvoaçantes da antiga nobreza.",
      "de": "Der Familienname Yuan entstand während der Frühlings- und Herbstperiode aus dem Adelsclan des Bundesstaates Chen. Die Figur stellt einen würdevollen Herrn dar, der ein langes, fließendes Gewand trägt. Historisch bedeutend während der östlichen Han- und Tang-Dynastie. Sein kulturelles Artefakt ist der **Seidendamast und Brokat aus der Tang-Dynastie (唐代絲绸織錦)**, der entlang der Seidenstraße entdeckt wurde und den Luxus, die Eleganz und die fließenden Gewänder des alten Adels repräsentiert.",
      "fr": "Le nom de famille Yuan est issu du clan noble de l'État de Chen pendant la période des printemps et des automnes. Le personnage représente un gentleman digne vêtu d’une longue robe fluide. Historiquement important sous les dynasties Han de l’Est et Tang. Son artefact culturel est le **Damas de soie et brocarts de la dynastie Tang (唐代絲绸織錦)** découvert le long de la Route de la Soie, représentant le luxe, l'élégance et les robes fluides de l'ancienne noblesse.",
      "ru": "Фамилия Юань произошла от благородного клана штата Чэнь в период весны и осени. Персонаж представляет собой достойного джентльмена в длинном струящемся одеянии. Исторически известный во времена династий Восточная Хань и Тан. Его культурным артефактом является **Шелковый дамаск и парча династии Тан (唐代絲绸織錦)**, обнаруженный на Шелковом пути, олицетворяющий роскошь, элегантность и струящиеся одежды древней знати.",
      "ko": "원 성은 춘추시대 진(陳)나라의 귀족 가문에서 유래했다. 캐릭터는 길게 늘어진 옷을 입고 있는 위엄 있는 신사를 나타냅니다. 동부한(Eastern Han)과 당(Tang) 왕조 시대에 역사적으로 유명합니다. 그 문화유물은 실크로드를 따라 발견된 **당대 비단 다마스크와 양단(唐代絲绸織錦)**으로, 고대 귀족의 사치품, 우아함, 흐르는 듯한 예복을 상징합니다.",
      "ja": "元姓は春秋時代の陳国の貴族に由来します。このキャラクターは、長く流れるローブを着た威厳のある紳士を表しています。歴史的には後漢と唐の時代に顕著でした。その文化的工芸品は、シルクロード沿いで発見された **唐代絲绸織錦** で、古代貴族の豪華さ、優雅さ、流れるような衣装を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ​ຢວນ​ໄດ້​ກຳ​ເນີດ​ມາ​ຈາກ​ຕະ​ກຸນ​ທີ່​ສູງ​ສົ່ງ​ຂອງ​ລັດ Chen ໃນ​ລະ​ດູ​ໃບ​ໄມ້​ປົ່ງ​ແລະ​ດູ​ໃບ​ໄມ້​ລົ່ນ. ຕົວລະຄອນສະແດງເຖິງສຸພາບບຸລຸດທີ່ສະຫງ່າງາມທີ່ໃສ່ເສື້ອຄຸມຍາວໄຫຼ. ​ເປັນ​ທີ່​ພົ້ນ​ເດັ່ນ​ທາງ​ປະຫວັດສາດ​ໃນ​ສະ​ໄໝ​ລາຊະວົງ​ຮັນ​ຕາ​ເວັນ​ອອກ ​ແລະ ຖາງ. ວັດ​ທະ​ນະ​ທໍາ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ຜ້າໄຫມ Damask ແລະ Brocades ລາຊະວົງ Tang (唐代絲绸織錦)** ຄົ້ນພົບຕາມເສັ້ນທາງຜ້າໄຫມ, ເປັນຕົວແທນຂອງຄວາມຫລູຫລາ, ສະຫງ່າງາມ, ແລະ robes ໄຫຼຂອງຊັ້ນສູງວັດຖຸບູຮານ.",
      "th": "นามสกุลหยวนมีต้นกำเนิดมาจากตระกูลขุนนางของรัฐเฉินในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ตัวละครแสดงถึงสุภาพบุรุษผู้สง่างามสวมเสื้อคลุมยาวพลิ้วไหว โดดเด่นทางประวัติศาสตร์ในสมัยราชวงศ์ฮั่นตะวันออกและราชวงศ์ถัง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ผ้าไหมดามาสก์และผ้าโบรเคด (唐代絲绸織錦)** ของราชวงศ์ถังที่ค้นพบตามเส้นทางสายไหม ซึ่งเป็นตัวแทนของความหรูหรา ความสง่างาม และเสื้อคลุมที่พลิ้วไหวของขุนนางโบราณ",
      "ms": "Nama keluarga Yuan berasal dari puak bangsawan Negeri Chen semasa musim bunga dan musim luruh. Watak itu mewakili seorang lelaki yang bermaruah memakai jubah labuh. Terkenal dari segi sejarah semasa Dinasti Han dan Tang Timur. Artifak kebudayaannya ialah **Damask Sutera Dinasti Tang dan Brocades (唐代絲绸織錦)** yang ditemui di sepanjang Jalan Sutera, mewakili kemewahan, keanggunan dan jubah kebesaran bangsawan purba."
    }
  },
  {
    "character": "潘",
    "pinyin": "Pān",
    "meaning": "Water, swirling stream",
    "origin": "The Pan surname traces back to the royal family of the Zhou Dynasty, who granted a fief near the Pan River. The character depicts water, representing fluidity, clarity, and adaptation. Historically associated with Pan An, who was celebrated in Chinese folklore as the archetype of male physical beauty and literary charm. Its cultural artifact is the **Qing Dynasty White Jade Carved Water Dropper (白玉雕山水洗)**, representing clear water and scholarly refinement.",
    "meanings": {
      "es": "Agua, corriente arremolinada",
      "pt-BR": "Água, riacho rodopiante",
      "de": "Wasser, wirbelnder Bach",
      "fr": "Eau, ruisseau tourbillonnant",
      "ru": "Вода, бурлящий поток",
      "ko": "물, 소용돌이치는 시냇물",
      "ja": "水、渦巻く流れ",
      "lo": "ນ້ໍາ, ນ້ໍາ swirling",
      "th": "น้ำ, กระแสน้ำที่หมุนวน",
      "ms": "Air, aliran berpusar"
    },
    "origins": {
      "es": "El apellido Pan se remonta a la familia real de la dinastía Zhou, que otorgó un feudo cerca del río Pan. El personaje representa el agua, que representa fluidez, claridad y adaptación. Históricamente asociado con Pan An, celebrado en el folclore chino como el arquetipo de la belleza física masculina y el encanto literario. Su artefacto cultural es el **Gotero de agua tallado en jade blanco de la dinastía Qing (白玉雕山水洗)**, que representa agua clara y refinamiento académico.",
      "pt-BR": "O sobrenome Pan remonta à família real da Dinastia Zhou, que concedeu um feudo perto do rio Pan. O personagem retrata água, representando fluidez, clareza e adaptação. Historicamente associado a Pan An, que foi celebrado no folclore chinês como o arquétipo da beleza física masculina e do encanto literário. Seu artefato cultural é o **Conta-gotas de água esculpida em jade branco da Dinastia Qing (白玉雕山水洗)**, representando água cristalina e refinamento acadêmico.",
      "de": "Der Familienname Pan geht auf die königliche Familie der Zhou-Dynastie zurück, die ein Lehen in der Nähe des Pan-Flusses gewährte. Die Figur stellt Wasser dar und steht für Fließfähigkeit, Klarheit und Anpassung. Historisch gesehen mit Pan An verbunden, der in der chinesischen Folklore als Archetyp männlicher körperlicher Schönheit und literarischen Charmes gefeiert wurde. Sein kulturelles Artefakt ist der **geschnitzte Wassertropfen aus weißer Jade der Qing-Dynastie (白玉雕山水洗)**, der für klares Wasser und wissenschaftliche Raffinesse steht.",
      "fr": "Le nom de famille Pan remonte à la famille royale de la dynastie Zhou, qui accorda un fief près de la rivière Pan. Le personnage représente l'eau, représentant la fluidité, la clarté et l'adaptation. Historiquement associé à Pan An, célébré dans le folklore chinois comme l'archétype de la beauté physique masculine et du charme littéraire. Son artefact culturel est le **compte-gouttes d'eau sculpté en jade blanc de la dynastie Qing (白玉雕山水洗)**, représentant l'eau claire et le raffinement érudit.",
      "ru": "Фамилия Пань восходит к королевской семье династии Чжоу, которая предоставила феодальное владение возле реки Пань. Персонаж изображает воду, олицетворяющую текучесть, прозрачность и адаптацию. Исторически связан с Пан Анем, который в китайском фольклоре прославлялся как архетип мужской физической красоты и литературного обаяния. Его культурным артефактом является **Капельница для воды из белого нефрита династии Цин (白玉雕山水洗)**, олицетворяющая чистую воду и научную изысканность.",
      "ko": "판(Pan) 성은 판강(Pan River) 근처에 봉토를 부여한 주(周) 왕조의 왕가에서 유래되었습니다. 캐릭터는 물을 묘사하며 유동성, 명확성 및 적응력을 나타냅니다. 역사적으로 판안(Pan An)은 중국 민속에서 남성의 육체적 아름다움과 문학적 매력의 원형으로 칭송받았습니다. 문화유물은 **청나라 백옥조각물방울(白玉雕山水洗)**으로 맑은 물과 학문적 세련미를 상징합니다.",
      "ja": "潘の姓は、潘川の近くに領土を与えた周王朝の王家に遡ります。このキャラクターは水を描写し、流動性、透明性、順応性を表しています。歴史的には、中国の民間伝承で男性の肉体美と文学的魅力の原型として称賛された潘安と関連付けられています。その文化財は **清朝の白玉雕山水洗** で、澄んだ水と学術的な洗練を表しています。",
      "lo": "ນາມສະກຸນ​ແພນ​ຕາມ​ຮ່ອງຮອຍ​ຂອງ​ລາຊະວົງ​ໂຈ່​ວ​ໃນ​ລາຊະວົງ​ໂຈ່​ວ, ​ເຊິ່ງ​ໄດ້​ມອບ​ໃຫ້​ເຈົ້າ​ຊີວິດ​ຢູ່​ໃກ້​ແມ່​ນ້ຳ Pan. ຕົວລະຄອນພັນລະນາເຖິງນໍ້າ, ສະແດງເຖິງຄວາມຄ່ອງຕົວ, ຄວາມຊັດເຈນ, ແລະການປັບຕົວ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Pan An, ຜູ້​ທີ່​ໄດ້​ຮັບ​ການ​ສະ​ເຫຼີມ​ສະ​ຫຼອງ​ໃນ​ນິ​ທານ​ພື້ນ​ເມືອງ​ຂອງ​ຈີນ​ເປັນ​ຕົ້ນ​ຕໍ​ຂອງ​ຄວາມ​ງາມ​ທາງ​ດ້ານ​ຮ່າງ​ກາຍ​ຂອງ​ຜູ້​ຊາຍ​ແລະ​ສະ​ເໜ່​ທາງ​ວັນນະຄະດີ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** Dynasty Qing ສີ​ຂາວ Jade Dropper ແກະ​ສະ​ຫລັກ (白玉雕山水洗​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ນ​້​ໍ​າ​ທີ່​ຈະ​ແຈ້ງ​ແລະ​ການ​ປັບ​ປຸງ​ທາງ​ວິ​ຊາ​ການ​.",
      "th": "นามสกุลแพนมีร่องรอยย้อนกลับไปถึงราชวงศ์ของราชวงศ์โจว ผู้ซึ่งได้รับศักดินาใกล้แม่น้ำปัน ตัวละครแสดงถึงน้ำ แสดงถึงความลื่นไหล ความชัดเจน และการปรับตัว มีความเกี่ยวข้องกับปันอันในอดีต ซึ่งได้รับการยกย่องในนิทานพื้นบ้านของจีนว่าเป็นต้นแบบของความงามทางกายภาพและเสน่ห์ทางวรรณกรรมของผู้ชาย ศิลปวัตถุทางวัฒนธรรมคือ **หยดน้ำแกะสลักหยกขาวสมัยราชวงศ์ชิง (白玉雕山水洗)** ซึ่งเป็นตัวแทนของน้ำใสและความประณีตทางวิชาการ",
      "ms": "Nama keluarga Pan menjejaki kembali kepada keluarga diraja Dinasti Zhou, yang memberikan fief berhampiran Sungai Pan. Watak itu menggambarkan air, mewakili kecairan, kejelasan, dan penyesuaian. Dari segi sejarah dikaitkan dengan Pan An, yang diraikan dalam cerita rakyat Cina sebagai arketip kecantikan fizikal lelaki dan daya tarikan sastera. Artifak budayanya ialah **Penitis Air Ukiran Jed Putih Dinasti Qing (白玉雕山水洗)**, mewakili air jernih dan penghalusan ilmiah."
    }
  },
  {
    "character": "于",
    "pinyin": "Yú",
    "meaning": "In, at, to go, peace",
    "origin": "The Yu surname originated from the royal Ji family of the Zhou Dynasty, when King Wu of Zhou granted a fief named Yu to his second son. It represents peace, spatial presence, and harmony. Historically associated with Yu Qian, the loyal Ming Dynasty minister who defended Beijing. Its cultural artifact is the **Zhou Dynasty Bronze Zun Vessel with Dragon-shaped Handles (周代青銅龍耳尊)**, representing royal trust and stability.",
    "meanings": {
      "es": "En, en, ir, paz",
      "pt-BR": "Em, em, para ir, paz",
      "de": "In, in, zu gehen, Frieden",
      "fr": "Dans, à, pour aller, en paix",
      "ru": "В, в, идти, мир",
      "ko": "에, 에, 가다, 평화",
      "ja": "平和に、そして平和に",
      "lo": "ໃນ, ຢູ່, ໄປ, ຄວາມສະຫງົບ",
      "th": "ใน, ที่, ที่จะไป, ความสงบสุข",
      "ms": "Dalam, pada, untuk pergi, damai"
    },
    "origins": {
      "es": "El apellido Yu se originó en la familia real Ji de la dinastía Zhou, cuando el rey Wu de Zhou concedió un feudo llamado Yu a su segundo hijo. Representa paz, presencia espacial y armonía. Históricamente asociado con Yu Qian, el leal ministro de la dinastía Ming que defendió Beijing. Su artefacto cultural es el **Vaso Zun de bronce de la dinastía Zhou con asas en forma de dragón (周代青銅龍耳尊)**, que representa la confianza y la estabilidad reales.",
      "pt-BR": "O sobrenome Yu originou-se da família real Ji da Dinastia Zhou, quando o rei Wu de Zhou concedeu um feudo chamado Yu a seu segundo filho. Representa paz, presença espacial e harmonia. Historicamente associado a Yu Qian, o leal ministro da Dinastia Ming que defendeu Pequim. Seu artefato cultural é o **Vaso Zun de Bronze da Dinastia Zhou com Alças em Forma de Dragão (周代青銅龍耳尊)**, representando a confiança e a estabilidade reais.",
      "de": "Der Nachname Yu stammt aus der königlichen Ji-Familie der Zhou-Dynastie, als König Wu von Zhou seinem zweiten Sohn ein Lehen namens Yu verlieh. Es steht für Frieden, räumliche Präsenz und Harmonie. Historisch gesehen mit Yu Qian verbunden, dem loyalen Minister der Ming-Dynastie, der Peking verteidigte. Sein kulturelles Artefakt ist das **Zhou-Dynastie-Bronze-Zun-Gefäß mit drachenförmigen Griffen (周代青銅龍耳尊)**, das königliches Vertrauen und Stabilität symbolisiert.",
      "fr": "Le nom de famille Yu provient de la famille royale Ji de la dynastie Zhou, lorsque le roi Wu de Zhou accorda un fief nommé Yu à son deuxième fils. Il représente la paix, la présence spatiale et l’harmonie. Historiquement associé à Yu Qian, le fidèle ministre de la dynastie Ming qui a défendu Pékin. Son artefact culturel est le **Vaisseau Zun en bronze de la dynastie Zhou avec poignées en forme de dragon (周代青銅龍耳尊)**, représentant la confiance et la stabilité royales.",
      "ru": "Фамилия Юй произошла от королевской семьи Цзи династии Чжоу, когда король Чжоу У подарил феодальное владение по имени Ю своему второму сыну. Он символизирует мир, пространственное присутствие и гармонию. Исторически связан с Юй Цянем, верным министром династии Мин, защищавшим Пекин. Его культурным артефактом является **Бронзовый сосуд Цзунь династии Чжоу с ручками в форме дракона (周代青銅龍耳尊)**, олицетворяющий королевское доверие и стабильность.",
      "ko": "우씨의 성씨는 주(周)나라 무왕(周王)이 둘째 아들에게 우(宇)라는 봉토를 하사했을 때 주(周)왕조 기씨(姨) 가문에서 유래했다. 평화, 공간적 존재감, 조화를 나타냅니다. 역사적으로 베이징을 방어한 명나라의 충성스러운 장관 Yu Qian과 연관되어 있습니다. 문화유물은 왕실의 신뢰와 안정을 상징하는 **周代青銅龍耳尊(周代青銅龍耳尊)**입니다.",
      "ja": "禹姓は、周の武王が次男に禹という領土を与えたとき、周王朝の吉家に由来します。平和、空間的存在、調和を表します。歴史的には、北京を守った明代の忠実な大臣、Yu Qian と関係がありました。その文化財は、**周代青銅龍耳尊(周代青銅龍耳尊)**であり、王室の信頼と安定を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Yu ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ຄອບ​ຄົວ​ລາດ​ຊະ​ວົງ Ji ໃນ​ສະ​ໄໝ​ລາຊະວົງ Zhou, ເມື່ອ​ກະ​ສັດ Wu ຂອງ Zhou ໄດ້​ມອບ​ສັດ​ຊື່​ໃຫ້​ແກ່​ລູກ​ຊາຍ​ຄົນ​ທີ​ສອງ​ຂອງ Yu. ມັນສະແດງເຖິງສັນຕິພາບ, ການມີຢູ່ໃນພື້ນທີ່, ແລະຄວາມສາມັກຄີ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Yu Qian, ລັດ​ຖະ​ມົນ​ຕີ​ລາ​ຊະ​ວົງ​ມິງ​ທີ່​ສັດ​ຊື່​ທີ່​ປົກ​ປັກ​ຮັກ​ສາ​ປັກ​ກິ່ງ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** ເຮືອ​ບັນ​ຈຸ​ທອງ​ລຸນ Zun ລາຊະວົງ Zhou ມີ​ມື​ຮູບ​ມັງ​ກອນ (周代青銅龍耳尊​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ໄວ້​ວາງ​ໃຈ​ຂອງ​ລາດ​ຊະ​ວົງ​ແລະ​ຄວາມ​ຫມັ້ນ​ຄົງ​.",
      "th": "นามสกุล Yu มาจากราชวงศ์ Ji ของราชวงศ์ Zhou เมื่อกษัตริย์ Wu แห่ง Zhou มอบศักดินาชื่อ Yu ให้กับลูกชายคนที่สองของเขา แสดงถึงความสงบ การปรากฏตัวในเชิงพื้นที่ และความกลมกลืน ประวัติศาสตร์เกี่ยวข้องกับ Yu Qian รัฐมนตรีผู้ภักดีของราชวงศ์หมิงที่ปกป้องปักกิ่ง ศิลปวัตถุทางวัฒนธรรมคือ **เรือสำริดซุนของราชวงศ์โจวพร้อมที่จับทรงมังกร (周代青銅龍耳尊)** ซึ่งแสดงถึงความไว้วางใจและความมั่นคงของกษัตริย์",
      "ms": "Nama keluarga Yu berasal daripada keluarga diraja Ji dari Dinasti Zhou, apabila Raja Wu dari Zhou menganugerahkan sebuah pergunungan bernama Yu kepada anak keduanya. Ia mewakili keamanan, kehadiran ruang dan keharmonian. Dari segi sejarah dikaitkan dengan Yu Qian, menteri setia Dinasti Ming yang mempertahankan Beijing. Artifak kebudayaannya ialah **Bejana Zun Gangsa Dinasti Zhou dengan Pemegang berbentuk Naga (周代青銅龍耳尊)**, mewakili kepercayaan dan kestabilan diraja."
    }
  },
  {
    "character": "蒋",
    "pinyin": "Jiǎng",
    "meaning": "Wild rice, reed",
    "origin": "The Jiang surname originated from the State of Jiang, a vassal state during the Zhou Dynasty located in central China. It represents nature, flexibility, and resilience. Historically associated with Jiang Wan, a prime minister of Shu Han during the Three Kingdoms period. Its cultural artifact is the **Chu State Lacquerware and Wood Carved Plates (楚國黑漆朱繪漆器)**, representing the artistic refinement of the ancient southern regions where Jiang originated.",
    "meanings": {
      "es": "Arroz salvaje, caña",
      "pt-BR": "Arroz selvagem, junco",
      "de": "Wildreis, Schilf",
      "fr": "Riz sauvage, roseau",
      "ru": "Дикий рис, тростник",
      "ko": "야생벼, 갈대",
      "ja": "ワイルドライス、リード",
      "lo": "ເຂົ້າປ່າ, ລີ້ນ",
      "th": "ข้าวป่ากก",
      "ms": "Nasi liar, buluh"
    },
    "origins": {
      "es": "El apellido Jiang se originó en el estado de Jiang, un estado vasallo durante la dinastía Zhou ubicado en el centro de China. Representa la naturaleza, la flexibilidad y la resiliencia. Históricamente asociado con Jiang Wan, primer ministro de Shu Han durante el período de los Tres Reinos. Su artefacto cultural son los **Lacados y platos de madera tallada del estado de Chu (楚國黑漆朱繪漆器)**, que representan el refinamiento artístico de las antiguas regiones del sur donde se originó Jiang.",
      "pt-BR": "O sobrenome Jiang originou-se do Estado de Jiang, um estado vassalo durante a Dinastia Zhou localizado no centro da China. Representa natureza, flexibilidade e resiliência. Historicamente associado a Jiang Wan, primeiro-ministro de Shu Han durante o período dos Três Reinos. Seu artefato cultural é a **Laca do Estado de Chu e Pratos Esculpidos em Madeira (楚國黑漆朱繪漆器)**, representando o refinamento artístico das antigas regiões do sul onde Jiang se originou.",
      "de": "Der Nachname Jiang stammt aus dem Staat Jiang, einem Vasallenstaat während der Zhou-Dynastie in Zentralchina. Es steht für Natur, Flexibilität und Belastbarkeit. Historisch gesehen mit Jiang Wan verbunden, einem Premierminister von Shu Han während der Zeit der Drei Königreiche. Sein kulturelles Artefakt sind die **lackierten und holzgeschnitzten Teller des Chu-Staates (楚國黑漆朱繪漆器)**, die die künstlerische Raffinesse der alten südlichen Regionen repräsentieren, in denen Jiang seinen Ursprung hat.",
      "fr": "Le nom de famille Jiang est originaire de l'État de Jiang, un État vassal de la dynastie Zhou situé dans le centre de la Chine. Il représente la nature, la flexibilité et la résilience. Historiquement associé à Jiang Wan, premier ministre de Shu Han pendant la période des Trois Royaumes. Son artefact culturel est la **Laque de l'État de Chu et plaques sculptées en bois (楚國黑漆朱繪漆器)**, représentant le raffinement artistique des anciennes régions du sud d'où Jiang est originaire.",
      "ru": "Фамилия Цзян произошла от государства Цзян, вассального государства во времена династии Чжоу, расположенного в центральном Китае. Он символизирует природу, гибкость и устойчивость. Исторически связан с Цзян Ванем, премьер-министром Шу Ханя в период Троецарствия. Его культурным артефактом являются **лаковые изделия и резные деревянные тарелки штата Чу (楚國黑漆朱繪漆器)**, представляющие художественную изысканность древних южных регионов, где родился Цзян.",
      "ko": "장(江) 성은 중국 중부에 위치한 주(周)나라의 가신국이었던 장(江)나라에서 유래했다. 자연, 유연성, 탄력성을 나타냅니다. 역사적으로 삼국시대 촉한의 재상 강완과 관련이 있다. 문화유물은 **추국칠기목각판(楚國黑漆朱繪漆器)**으로 장쩌민이 발생한 고대 남부 지역의 예술적 세련미를 대표합니다.",
      "ja": "江姓は、中国中部にあった周王朝の属国であった江州に由来します。自然、柔軟性、回復力を表します。歴史的には、三国時代の蜀漢の宰相、蒋琬と関係がある。その文化的工芸品は **楚國黑漆繪漆器 (楚國黑漆繪漆器)** で、江族の発祥の地である古代南部地域の芸術的洗練を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ​ຈຽງ​ແມ່ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ລັດ​ຈຽງ, ລັດ​ຖະ​ສະ​ຖາ​ບັນ​ລັດ​ຖະ​ກອນ​ໃນ​ສະ​ໄໝ​ລາດ​ຊະ​ວົງ​ໂຈ່​ວ​ຢູ່​ພາກ​ກາງ​ຂອງ​ຈີນ. ມັນສະແດງເຖິງທໍາມະຊາດ, ຄວາມຍືດຫຍຸ່ນ, ແລະຄວາມຢືດຢຸ່ນ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ທ່ານ Jiang Wan, ນາ​ຍົກ​ລັດ​ຖະ​ມົນ​ຕີ Shu Han ໃນ​ໄລ​ຍະ​ສາມ​ອາ​ນາ​ຈັກ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຄື່ອງ​ປັ້ນ​ດິນ​ເຜົາ Chu State ແລະ​ແຜ່ນ​ແກະ​ສະ​ຫລັກ​ໄມ້ (楚國黑漆朱繪漆器)**, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ປັບ​ປຸງ​ສິ​ລະ​ປະ​ຂອງ​ເຂດ​ພື້ນ​ທີ່​ວັດ​ຖຸ​ບູ​ຮານ​ພາກ​ໃຕ້​ທີ່ Jiang ກໍາ​ເນີດ​.",
      "th": "นามสกุลเจียงมีต้นกำเนิดมาจากรัฐเจียง ซึ่งเป็นรัฐข้าราชบริพารในสมัยราชวงศ์โจวที่ตั้งอยู่ทางตอนกลางของประเทศจีน แสดงถึงธรรมชาติ ความยืดหยุ่น และความยืดหยุ่น ประวัติศาสตร์เกี่ยวข้องกับ Jiang Wan นายกรัฐมนตรีของ Shu Han ในสมัยสามก๊ก ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **เครื่องเขิน Chu State และแผ่นไม้แกะสลัก (楚國黑漆朱繪漆器)** ซึ่งแสดงถึงความประณีตทางศิลปะของภูมิภาคโบราณทางตอนใต้ซึ่งเป็นต้นกำเนิดของเจียง",
      "ms": "Nama keluarga Jiang berasal dari Negeri Jiang, sebuah negeri vasal semasa Dinasti Zhou yang terletak di tengah China. Ia mewakili sifat, fleksibiliti, dan daya tahan. Dari segi sejarah dikaitkan dengan Jiang Wan, seorang perdana menteri Shu Han semasa tempoh Tiga Kerajaan. Artifak budayanya ialah **Peralatan Lacquer Negeri Chu dan Plat Ukiran Kayu (楚國黑漆朱繪漆器)**, mewakili penghalusan artistik wilayah selatan purba tempat Jiang berasal."
    }
  },
  {
    "character": "蔡",
    "pinyin": "Cài",
    "meaning": "Tortoise shell (for divination); wild grass",
    "origin": "The Cai surname originated from the State of Cai, granted to Ji Du, a brother of King Wu of Zhou. The name is historically associated with Cai Lun, the Han Dynasty court official who invented modern paper-making, revolutionizing global science and literature. Its cultural artifact is the **Eastern Han Dynasty Early Paper Sheets (東漢蔡侯紙)**, representing the invention of paper, communication, and intellectual recording.",
    "meanings": {
      "es": "Caparazón de tortuga (para adivinación); hierba salvaje",
      "pt-BR": "Carapaça de tartaruga (para adivinhação); grama selvagem",
      "de": "Schildkrötenpanzer (zur Wahrsagerei); wildes Gras",
      "fr": "Écaille de tortue (pour la divination) ; herbe sauvage",
      "ru": "Панцирь черепахи (для гадания); дикая трава",
      "ko": "거북이 껍질(점술용); 야생초",
      "ja": "亀の甲羅（占い用）。野草",
      "lo": "ຫອຍເຕົ່າ (ເພື່ອທໍານາຍ); ຫຍ້າປ່າ",
      "th": "กระดองเต่า (สำหรับการทำนาย); หญ้าป่า",
      "ms": "Tempurung kura-kura (untuk ramalan); rumput liar"
    },
    "origins": {
      "es": "El apellido Cai se originó en el estado de Cai, otorgado a Ji Du, hermano del rey Wu de Zhou. El nombre está históricamente asociado con Cai Lun, el funcionario de la corte de la dinastía Han que inventó la fabricación moderna de papel, revolucionando la ciencia y la literatura globales. Su artefacto cultural son las **Hojas de papel tempranas de la dinastía Han del Este (東漢蔡侯紙)**, que representan la invención del papel, la comunicación y el registro intelectual.",
      "pt-BR": "O sobrenome Cai originou-se do estado de Cai, concedido a Ji Du, irmão do rei Wu de Zhou. O nome está historicamente associado a Cai Lun, o oficial da corte da Dinastia Han que inventou a moderna fabricação de papel, revolucionando a ciência e a literatura globais. Seu artefato cultural são as **Folhas de Papel Antigas da Dinastia Han Oriental (東漢蔡侯紙)**, representando a invenção do papel, da comunicação e do registro intelectual.",
      "de": "Der Familienname Cai stammt aus dem Bundesstaat Cai und wurde Ji Du, einem Bruder von König Wu von Zhou, verliehen. Der Name ist historisch mit Cai Lun verbunden, dem Gerichtsbeamten der Han-Dynastie, der die moderne Papierherstellung erfand und damit die globale Wissenschaft und Literatur revolutionierte. Sein kulturelles Artefakt sind die **Frühen Papierbögen der östlichen Han-Dynastie (東漢蔡侯紙)**, die die Erfindung des Papiers, der Kommunikation und der intellektuellen Aufzeichnung darstellen.",
      "fr": "Le nom de famille Cai est originaire de l'État de Cai, accordé à Ji Du, frère du roi Wu de Zhou. Le nom est historiquement associé à Cai Lun, le fonctionnaire de la cour de la dynastie Han qui a inventé la fabrication moderne du papier, révolutionnant ainsi la science et la littérature mondiales. Son artefact culturel est les ** Feuilles de papier des débuts de la dynastie des Han de l'Est (東漢蔡侯紙) **, représentant l'invention du papier, de la communication et de l'enregistrement intellectuel.",
      "ru": "Фамилия Цай произошла от штата Цай, пожалованного Цзи Ду, брату короля Чжоу У. Это имя исторически связано с Цай Лунем, придворным чиновником династии Хань, который изобрел современное производство бумаги, произведя революцию в мировой науке и литературе. Его культурным артефактом являются **Ранние бумажные листы династии Восточная Хань (東漢蔡侯紙)**, олицетворяющие изобретение бумаги, средств связи и интеллектуальной записи.",
      "ko": "채(蔡)라는 성은 채(蔡)나라에서 주(周)나라 무왕(吳王)의 형 기도(吉村)에게 하사된 성이다. 이 이름은 역사적으로 현대 제지법을 발명하고 세계 과학과 문학에 혁명을 일으킨 한 왕조 궁정 관리인 채륜(Cai Lun)과 관련이 있습니다. 그 문화유물은 종이, 의사소통, 지적 기록의 발명을 대표하는 **동한초기종이편지(donghan 蔡侯紙)**입니다.",
      "ja": "蔡の姓は、周の武王の兄弟である季度に与えられた蔡国に由来します。この名前は歴史的に、現代の製紙を発明し、世界の科学と文学に革命をもたらした漢代の宮廷官吏、蔡倫にちなんで付けられています。その文化的遺物は **東漢蔡侯紙** であり、紙の発明、通信、知的記録を表しています。",
      "lo": "ນາມສະກຸນ Cai ໄດ້ມາຈາກລັດ Cai, ມອບໃຫ້ Ji Du, ນ້ອງຊາຍຂອງກະສັດ Wu ຂອງ Zhou. ຊື່​ແມ່ນ​ກ່ຽວ​ພັນ​ກັບ​ປະຫວັດສາດ Cai Lun, ເຈົ້າ​ໜ້າ​ທີ່​ສານ​ລາຊະວົງ Han ຜູ້​ທີ່​ປະດິດ​ສ້າງ​ເຈ້ຍ​ທັນ​ສະ​ໄໝ, ປະຕິ​ວັດ​ວິທະຍາສາດ ​ແລະ ວັນນະຄະດີ​ໂລກ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ແຜ່ນ​ເຈ້ຍ​ໃນ​ສະ​ໄຫມ​ລາດ​ຊະ​ວົງ Han ຕາ​ເວັນ​ອອກ (東漢蔡侯紙​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ປະ​ດິດ​ສ້າງ​ຂອງ​ເຈ້ຍ​, ການ​ສື່​ສານ​, ແລະ​ການ​ບັນ​ທຶກ​ທາງ​ປັນ​ຍາ​.",
      "th": "นามสกุล Cai มีต้นกำเนิดมาจากรัฐ Cai ซึ่งมอบให้กับ Ji Du น้องชายของ King Wu แห่ง Zhou ชื่อนี้มีความเกี่ยวข้องในอดีตกับ Cai Lun เจ้าหน้าที่ราชสำนักของราชวงศ์ฮั่น ผู้คิดค้นการทำกระดาษสมัยใหม่ ซึ่งปฏิวัติวิทยาศาสตร์และวรรณกรรมระดับโลก สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **กระดาษแผ่นแรกสมัยราชวงศ์ฮั่นตะวันออก (東漢蔡侯紙)** ซึ่งเป็นตัวแทนของการประดิษฐ์กระดาษ การสื่อสาร และการบันทึกทางปัญญา",
      "ms": "Nama keluarga Cai berasal dari Negeri Cai, diberikan kepada Ji Du, abang kepada Raja Wu Zhou. Nama itu secara sejarah dikaitkan dengan Cai Lun, pegawai istana Dinasti Han yang mencipta pembuatan kertas moden, merevolusikan sains dan kesusasteraan global. Artifak budayanya ialah **Helaian Kertas Awal Dinasti Han Timur (東漢蔡侯紙)**, yang mewakili ciptaan kertas, komunikasi dan rakaman intelektual."
    }
  },
  {
    "character": "余",
    "pinyin": "Yú",
    "meaning": "I, me; surplus, abundance",
    "origin": "The Yu surname originated from You Yu, a famous prime minister of the State of Qin during the Spring and Autumn period. The character also homophonically represents 'surplus' or 'abundance' in Chinese culture, symbolizing wealth. Its cultural artifact is the **Han Dynasty Bronze Basin with Fish Inscriptions (雙魚紋青銅洗)**, representing fish (Yu) and the cultural wish for constant surplus and prosperity.",
    "meanings": {
      "es": "Yo, yo; excedente, abundancia",
      "pt-BR": "eu, eu; excedente, abundância",
      "de": "Ich, ich; Überschuss, Fülle",
      "fr": "Moi, moi ; surplus, abondance",
      "ru": "я, я; избыток, изобилие",
      "ko": "나, 나; 잉여, 풍요",
      "ja": "私、私。余剰、豊かさ",
      "lo": "ຂ້ອຍ, ຂ້ອຍ; ສ່ວນເກີນ, ຄວາມອຸດົມສົມບູນ",
      "th": "ฉัน ฉัน; ส่วนเกินความอุดมสมบูรณ์",
      "ms": "saya, saya; lebihan, kelimpahan"
    },
    "origins": {
      "es": "El apellido Yu se originó en You Yu, un famoso primer ministro del estado de Qin durante el período de primavera y otoño. El carácter también representa homofónicamente \"excedente\" o \"abundancia\" en la cultura china, simbolizando riqueza. Su artefacto cultural es la **Cuenca de bronce de la dinastía Han con inscripciones de peces (雙魚紋青銅洗)**, que representa los peces (Yu) y el deseo cultural de prosperidad y excedente constante.",
      "pt-BR": "O sobrenome Yu originou-se de You Yu, um famoso primeiro-ministro do Estado de Qin durante o período da primavera e do outono. O personagem também representa homofonicamente 'excedente' ou 'abundância' na cultura chinesa, simbolizando riqueza. Seu artefato cultural é a **Bacia de Bronze da Dinastia Han com Inscrições de Peixes (雙魚紋青銅洗)**, representando peixes (Yu) e o desejo cultural de constante excedente e prosperidade.",
      "de": "Der Nachname Yu stammt von You Yu, einem berühmten Premierminister des Staates Qin während der Frühlings- und Herbstperiode. Das Zeichen steht in der chinesischen Kultur auch homophon für „Überschuss“ oder „Überfluss“ und symbolisiert Reichtum. Sein kulturelles Artefakt ist das **Bronzebecken aus der Han-Dynastie mit Fischinschriften (雙魚紋青銅洗)**, das Fische (Yu) und den kulturellen Wunsch nach ständigem Überschuss und Wohlstand darstellt.",
      "fr": "Le nom de famille Yu vient de You Yu, un célèbre premier ministre de l'État de Qin pendant la période des printemps et des automnes. Le caractère représente également de manière homophonique le « surplus » ou « l'abondance » dans la culture chinoise, symbolisant la richesse. Son artefact culturel est le **Bassin en bronze de la dynastie Han avec inscriptions de poissons (雙魚紋青銅洗)**, représentant le poisson (Yu) et le souhait culturel d'un surplus et d'une prospérité constants.",
      "ru": "Фамилия Юй произошла от Ю Ю, известного премьер-министра государства Цинь в период весны и осени. Этот иероглиф также гомофонно представляет «избыток» или «изобилие» в китайской культуре, символизируя богатство. Его культурным артефактом является **Бронзовый бассейн династии Хань с надписями о рыбах (雙魚紋青銅洗)**, символизирующий рыбу (Юй) и культурное стремление к постоянному избытку и процветанию.",
      "ko": "유씨(玉姓)는 춘추시대 진(秦)나라의 유명한 재상 유유(佐玉)에게서 유래했다. 이 문자는 또한 중국 문화에서 '잉여' 또는 '풍요'를 동음이의어로 표현하며 부를 상징합니다. 문화유물은 물고기(雙魚紋青銅洗)**로 물고기(Yu)와 끊임없는 풍요와 번영에 대한 문화적 염원을 상징합니다.",
      "ja": "禹姓は、春秋時代の秦国の有名な宰相である禹瑜に由来します。この文字はまた、中国文化における「余剰」または「豊かさ」を同音異義的に表し、富を象徴します。その文化財は **漢代の魚紋青銅洗 (雙魚紋青銅洗)** で、これは魚 (Yu) と、恒常的な黒字と繁栄の文化的願いを表しています。",
      "lo": "ນາມສະກຸນ Yu ແມ່ນມາຈາກ You Yu, ນາຍົກລັດຖະມົນຕີທີ່ມີຊື່ສຽງຂອງລັດ Qin ໃນລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ. ຕົວລະຄອນດັ່ງກ່າວຍັງສະແດງເຖິງ 'ສ່ວນເກີນ' ຫຼື 'ຄວາມອຸດົມສົມບູນ' ໃນວັດທະນະ ທຳ ຂອງຈີນ, ເປັນສັນຍາລັກຂອງຄວາມຮັ່ງມີ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ຕົນ​ແມ່ນ **​ອ່າງ​ນ້ຳ​ທອງ​ສຳ​ເລັດ​ໃນ​ສະ​ໄໝ​ລາດ​ຊະ​ວົງ​ຮັນ​ທີ່​ມີ​ຄຳ​ຈາ​ລຶກ​ປາ (雙魚紋青銅洗)** ​ເຊິ່ງ​ເປັນ​ຕົວ​ແທນ​ໃຫ້​ປາ (ຢູ) ແລະ​ຄວາມ​ປາດ​ຖະ​ໜາ​ທາງ​ດ້ານ​ວັດ​ທະ​ນະ​ທຳ​ທີ່​ມີ​ຄວາມ​ສົມ​ບູນ​ແບບ​ບໍ່​ຢຸດ​ຢັ້ງ.",
      "th": "นามสกุล Yu มาจาก You Yu ซึ่งเป็นนายกรัฐมนตรีที่มีชื่อเสียงของรัฐ Qin ในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ตัวละครยังสื่อถึง 'ส่วนเกิน' หรือ 'ความอุดมสมบูรณ์' ในวัฒนธรรมจีนแบบโฮโมโฟโฟนี ซึ่งเป็นสัญลักษณ์ของความมั่งคั่ง สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **อ่างทองสัมฤทธิ์สมัยราชวงศ์ฮั่นพร้อมจารึกปลา (雙魚紋青銅洗)** ซึ่งเป็นตัวแทนของปลา (Yu) และความปรารถนาทางวัฒนธรรมที่จะมีส่วนเกินและความเจริญรุ่งเรืองอย่างต่อเนื่อง",
      "ms": "Nama keluarga Yu berasal daripada You Yu, seorang perdana menteri terkenal di Negeri Qin semasa musim bunga dan musim luruh. Watak itu juga secara homofonik mewakili 'lebihan' atau 'kelimpahan' dalam budaya Cina, melambangkan kekayaan. Artifak budayanya ialah **Lembangan Gangsa Dinasti Han dengan Inskripsi Ikan (雙魚紋青銅洗)**, mewakili ikan (Yu) dan keinginan budaya untuk lebihan dan kemakmuran yang berterusan."
    }
  },
  {
    "character": "杜",
    "pinyin": "Dù",
    "meaning": "Pear tree; to prevent, to close",
    "origin": "The Du surname originated from the ancient State of Tangdu during the Zhou Dynasty. It is historically associated with Du Fu, widely regarded as one of China's greatest poets, whose realist verses captured the transition of the Tang Dynasty. Its cultural artifact is the **Tang Dynasty Inkstone and Ink-stick sets (唐代端硯)**, representing the scholarly dedication, poetry, and calligraphic excellence associated with the Du name.",
    "meanings": {
      "es": "Peral; prevenir, cerrar",
      "pt-BR": "Pereira; impedir, fechar",
      "de": "Birnbaum; verhindern, schließen",
      "fr": "Poirier; prévenir, fermer",
      "ru": "грушевое дерево; предотвратить, закрыть",
      "ko": "배나무; 막다, 닫다",
      "ja": "梨の木。防ぐ、閉じる",
      "lo": "ຕົ້ນໄມ້ Pear; ເພື່ອປ້ອງກັນ, ປິດ",
      "th": "ต้นแพร์; เพื่อป้องกันปิด",
      "ms": "Pokok pir; untuk mencegah, untuk menutup"
    },
    "origins": {
      "es": "El apellido Du se originó en el antiguo estado de Tangdu durante la dinastía Zhou. Está históricamente asociado con Du Fu, ampliamente considerado como uno de los más grandes poetas de China, cuyos versos realistas capturaron la transición de la dinastía Tang. Su artefacto cultural son los **juegos de piedras de entintar y barras de tinta de la dinastía Tang (唐代端硯)**, que representan la dedicación académica, la poesía y la excelencia caligráfica asociadas con el nombre Du.",
      "pt-BR": "O sobrenome Du originou-se do antigo estado de Tangdu durante a Dinastia Zhou. Está historicamente associado a Du Fu, amplamente considerado um dos maiores poetas da China, cujos versos realistas capturaram a transição da Dinastia Tang. Seu artefato cultural são os **conjuntos de tinta e bastão de tinta da Dinastia Tang (唐代端硯)**, representando a dedicação acadêmica, a poesia e a excelência caligráfica associadas ao nome Du.",
      "de": "Der Familienname Du stammt aus dem antiken Bundesstaat Tangdu während der Zhou-Dynastie. Es ist historisch mit Du Fu verbunden, der weithin als einer der größten Dichter Chinas gilt und dessen realistische Verse den Übergang der Tang-Dynastie einfingen. Sein kulturelles Artefakt sind die **Sets aus Tintensteinen und Tintenstiften aus der Tang-Dynastie (唐代端硯)**, die das wissenschaftliche Engagement, die Poesie und die kalligraphische Exzellenz repräsentieren, die mit dem Namen Du verbunden sind.",
      "fr": "Le nom de famille Du est originaire de l'ancien État de Tangdu pendant la dynastie Zhou. Il est historiquement associé à Du Fu, largement considéré comme l'un des plus grands poètes chinois, dont les vers réalistes capturent la transition de la dynastie Tang. Son artefact culturel est les **ensembles de pierres à encre et de bâtons d'encre de la dynastie Tang (唐代端硯)**, représentant le dévouement scientifique, la poésie et l'excellence calligraphique associés au nom Du.",
      "ru": "Фамилия Ду возникла из древнего государства Танду во времена династии Чжоу. Исторически он связан с Ду Фу, широко известным как один из величайших поэтов Китая, чьи реалистические стихи запечатлели переходный период династии Тан. Его культурным артефактом являются **Наборы чернильных камней и чернильных палочек династии Тан (唐代端硯)**, олицетворяющие научную преданность, поэзию и каллиграфическое мастерство, связанные с именем Ду.",
      "ko": "두 성은 주(周) 왕조 시대의 고대 탕두(唐渡) 국가에서 유래되었습니다. 이 작품은 역사적으로 중국의 가장 위대한 시인 중 한 명으로 널리 알려진 두보(Du Fu)와 관련이 있으며 그의 사실주의적 시는 당나라의 변화를 포착했습니다. 이곳의 문화 유물은 **당나라 벼루와 먹 세트(唐代端硯)**로, 두 이름과 관련된 학문적 헌신, 시, 서예의 우수성을 나타냅니다.",
      "ja": "Du 姓は、周王朝時代の古代の唐都に由来します。歴史的には、写実的な詩で唐王朝の変遷を捉えた中国最大の詩人の一人として広く認められている杜甫と関係があります。その文化的遺物は **唐代端硯** であり、杜の名に関連する学術的献身、詩、書道の卓越性を表しています。",
      "lo": "ນາມສະກຸນ Du ມາຈາກລັດ Tangdu ບູຮານໃນສະໄໝລາຊະວົງ Zhou. ມັນມີຄວາມກ່ຽວພັນທາງປະຫວັດສາດກັບ Du Fu, ຖືຢ່າງກວ້າງຂວາງວ່າເປັນນັກກະວີທີ່ຍິ່ງໃຫຍ່ທີ່ສຸດຂອງຈີນ, ເຊິ່ງຂໍ້ພຣະຄໍາພີທີ່ແທ້ຈິງໄດ້ບັນທຶກການຫັນປ່ຽນຂອງລາຊະວົງ Tang. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຄື່ອງ​ຫມຶກ​ແລະ​ຫມຶກ​ຂອງ​ລາ​ຊະ​ວົງ​ຖາ​ວອນ (唐代端硯​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ອຸ​ທິດ​ຕົນ​ທາງ​ວິ​ຊາ​ການ​, poetry​, ແລະ​ການ​ຂຽນ​ທີ່​ດີ​ເລີດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ຊື່ Du​.",
      "th": "นามสกุล Du มาจากรัฐ Tangdu โบราณในสมัยราชวงศ์ Zhou มีความเกี่ยวข้องทางประวัติศาสตร์กับ Du Fu ซึ่งได้รับการยกย่องอย่างกว้างขวางว่าเป็นหนึ่งในกวีที่ยิ่งใหญ่ที่สุดของจีน ซึ่งบทกวีสัจนิยมกล่าวถึงการเปลี่ยนแปลงของราชวงศ์ถัง ศิลปวัตถุทางวัฒนธรรมคือ **ชุดหินหมึกและแท่งหมึกของราชวงศ์ถัง (唐代端硯)** ซึ่งแสดงถึงความทุ่มเททางวิชาการ บทกวี และความเป็นเลิศด้านอักษรวิจิตรที่เกี่ยวข้องกับชื่อ Du",
      "ms": "Nama keluarga Du berasal dari Negeri Tangdu purba semasa Dinasti Zhou. Ia dikaitkan secara sejarah dengan Du Fu, yang dianggap secara meluas sebagai salah seorang penyair terhebat China, yang ayat-ayat realisnya menangkap peralihan Dinasti Tang. Artifak kebudayaannya ialah **set Batu Tinta Dinasti Tang dan batang dakwat (唐代端硯)**, mewakili dedikasi ilmiah, puisi dan kecemerlangan kaligrafi yang dikaitkan dengan nama Du."
    }
  },
  {
    "character": "叶",
    "pinyin": "Yè",
    "meaning": "Leaf, page",
    "origin": "The Ye surname originated from Shen Zhiliang, a military commander of the State of Chu during the Spring and Autumn period, who was granted the fief of Ye (now in Henan). He was known as Duke of Ye. The character represents growth, natural beauty, and documentation. Its cultural artifact is the **Tang Dynasty Gilded Silver Tea Set (唐代法門寺茶具)**, representing leaf tea appreciation, Zen Buddhism, and tranquility.",
    "meanings": {
      "es": "hoja, página",
      "pt-BR": "Folha, página",
      "de": "Blatt, Seite",
      "fr": "Feuille, page",
      "ru": "Лист, страница",
      "ko": "잎, 페이지",
      "ja": "葉っぱ、ページ",
      "lo": "ໃບ, ໜ້າ",
      "th": "ใบไม้, หน้า",
      "ms": "Daun, halaman"
    },
    "origins": {
      "es": "El apellido Ye se originó en Shen Zhiliang, un comandante militar del estado de Chu durante el período de primavera y otoño, a quien se le concedió el feudo de Ye (ahora en Henan). Era conocido como duque de Ye. El personaje representa crecimiento, belleza natural y documentación. Su artefacto cultural es el **Juego de té de plata dorada de la dinastía Tang (唐代法門寺茶具)**, que representa la apreciación del té de hojas, el budismo zen y la tranquilidad.",
      "pt-BR": "O sobrenome Ye originou-se de Shen Zhiliang, um comandante militar do Estado de Chu durante o período da primavera e do outono, a quem foi concedido o feudo de Ye (agora em Henan). Ele era conhecido como Duque de Ye. O personagem representa crescimento, beleza natural e documentação. Seu artefato cultural é o **Conjunto de Chá de Prata Dourada da Dinastia Tang (唐代法門寺茶具)**, representando a apreciação do chá de folhas, o Zen Budismo e a tranquilidade.",
      "de": "Der Nachname Ye stammt von Shen Zhiliang, einem Militärkommandanten des Staates Chu während der Frühlings- und Herbstperiode, dem das Lehen von Ye (heute in Henan) verliehen wurde. Er war als Herzog von Ye bekannt. Der Charakter steht für Wachstum, natürliche Schönheit und Dokumentation. Sein kulturelles Artefakt ist das **Tang-Dynastie-Teeservice aus vergoldetem Silber (唐代法門寺茶具)**, das Wertschätzung für Blatttee, Zen-Buddhismus und Ruhe symbolisiert.",
      "fr": "Le nom de famille Ye provient de Shen Zhiliang, un commandant militaire de l'État de Chu pendant la période des printemps et des automnes, qui a obtenu le fief de Ye (maintenant dans le Henan). Il était connu sous le nom de duc de Ye. Le personnage représente la croissance, la beauté naturelle et la documentation. Son artefact culturel est le **Service à thé en argent doré de la dynastie Tang (唐代法門寺茶具)**, représentant l'appréciation du thé en feuilles, le bouddhisme zen et la tranquillité.",
      "ru": "Фамилия Е произошла от Шэнь Чжиляна, военного командира штата Чу в период весны и осени, которому было пожаловано феодальное владение Е (ныне в провинции Хэнань). Он был известен как герцог Е. Персонаж олицетворяет рост, естественную красоту и документацию. Его культурным артефактом является **Позолоченный серебряный чайный сервиз династии Тан (唐代法門寺茶具)**, олицетворяющий любовь к листовому чаю, дзен-буддизм и спокойствие.",
      "ko": "예씨(業姓)는 춘추시대 초나라의 무장 심즈량이 예(현 하남성)의 영지를 하사받은 인물이다. 그는 예(Ye) 공작으로 알려졌습니다. 캐릭터는 성장, 자연의 아름다움, 기록을 나타냅니다. 이곳의 문화 유물은 잎차 감상, 선불교, 평온함을 상징하는 **당대 금은차 세트(唐代法文寺多具)**입니다.",
      "ja": "葉姓は、春秋時代の楚国の武将、沈志良に由来し、葉（現在の河南省）の封土を与えられました。彼はイェ公として知られていました。このキャラクターは、成長、自然の美しさ、記録を表します。その文化的工芸品は **唐代法門寺茶具** で、葉茶の鑑賞、禅宗、静けさを表しています。",
      "lo": "ນາມສະກຸນ Ye ມາຈາກ Shen Zhiliang, ຜູ້ບັນຊາການທະຫານຂອງລັດ Chu ໃນລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ, ຜູ້ທີ່ໄດ້ຮັບມອບໃຫ້ fief ຂອງ Ye (ປະຈຸບັນຢູ່ໃນແຂວງ Henan). ພຣະອົງໄດ້ຖືກເອີ້ນວ່າ Duke of Ye. ລັກສະນະສະແດງເຖິງການເຕີບໂຕ, ຄວາມງາມທໍາມະຊາດ, ແລະເອກະສານ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ຊຸດ​ຊາ​ເງິນ Gilded Dynasty Tang (唐代法門寺茶具​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ຊື່ນ​ຊົມ​ຊາ​ໃບ​, ພຸດ​ທະ​ສາ Zen​, ແລະ​ຄວາມ​ສະ​ຫງົບ​.",
      "th": "นามสกุลเย่มีต้นกำเนิดมาจาก Shen Zhiliang ผู้บัญชาการทหารของรัฐ Chu ในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งได้รับศักดินาของ Ye (ปัจจุบันอยู่ในเหอหนาน) เขาเป็นที่รู้จักในนาม Duke of Ye ตัวละครแสดงถึงการเติบโต ความงามตามธรรมชาติ และเอกสารประกอบ ศิลปวัตถุทางวัฒนธรรมคือ **ชุดน้ำชาเงินเคลือบทองสมัยราชวงศ์ถัง (唐代法門寺茶具)** ซึ่งแสดงถึงความชื่นชมจากใบชา พุทธศาสนานิกายเซน และความเงียบสงบ",
      "ms": "Nama keluarga Ye berasal daripada Shen Zhiliang, seorang komander tentera Negeri Chu semasa tempoh Musim Bunga dan Musim Gugur, yang telah diberikan wilayah Ye (sekarang di Henan). Dia dikenali sebagai Duke of Ye. Watak mewakili pertumbuhan, keindahan semula jadi dan dokumentasi. Artifak budayanya ialah **Set Teh Perak Berlapis Emas Dinasti Tang (唐代法門寺茶具)**, mewakili penghargaan teh daun, Buddhisme Zen dan ketenangan."
    }
  },
  {
    "character": "陆",
    "pinyin": "Lù",
    "meaning": "Land, continent; high, steep",
    "origin": "The Lu surname originated from the ancient territory of Lu during the Spring and Autumn period, granted to Qi descendants. Notable figures include Lu Yu, the 'Sage of Tea' who wrote the classic book 'The Classic of Tea' (Cha Jing). Its cultural artifact is the **Tang Dynasty Celadon Yue Ware Tea Bowls (越窯青瓷茶盞)**, mimicking green jade and showcasing the tranquil tea culture popularized by Lu Yu.",
    "meanings": {
      "es": "Tierra, continente; alto, empinado",
      "pt-BR": "Terra, continente; alto, íngreme",
      "de": "Land, Kontinent; hoch, steil",
      "fr": "Terre, continent ; haut, raide",
      "ru": "Земля, континент; высокий, крутой",
      "ko": "땅, 대륙; 높고, 가파른",
      "ja": "土地、大陸。高い、急な",
      "lo": "ແຜ່ນດິນ, ທະວີບ; ສູງ, ຊັນ",
      "th": "ที่ดินทวีป; สูงชัน",
      "ms": "Tanah, benua; tinggi, curam"
    },
    "origins": {
      "es": "El apellido Lu se originó en el antiguo territorio de Lu durante el período de primavera y otoño, otorgado a los descendientes de Qi. Figuras notables incluyen a Lu Yu, el 'Sabio del Té' que escribió el libro clásico 'El Clásico del Té' (Cha Jing). Su artefacto cultural son los **Tazones de té Celadon Yue Ware de la dinastía Tang (越窯青瓷茶盞)**, que imitan el jade verde y muestran la tranquila cultura del té popularizada por Lu Yu.",
      "pt-BR": "O sobrenome Lu originou-se do antigo território de Lu durante o período da Primavera e Outono, concedido aos descendentes de Qi. Figuras notáveis ​​incluem Lu Yu, o 'Sábio do Chá' que escreveu o livro clássico 'O Clássico do Chá' (Cha Jing). Seu artefato cultural são as **Tigelas de Chá Celadon Yue Ware da Dinastia Tang (越窯青瓷茶盞)**, imitando o jade verde e apresentando a tranquila cultura do chá popularizada por Lu Yu.",
      "de": "Der Familienname Lu entstand in der Frühlings- und Herbstperiode im alten Gebiet von Lu und wurde den Qi-Nachkommen verliehen. Zu den bemerkenswerten Persönlichkeiten gehört Lu Yu, der „Weise des Tees“, der das klassische Buch „Der Klassiker des Tees“ (Cha Jing) geschrieben hat. Sein kulturelles Artefakt sind die **Tang-Dynastie Celadon Yue Ware Tea Bowls (越窯青瓷茶盞)**, die grüne Jade imitieren und die ruhige Teekultur präsentieren, die durch Lu Yu populär gemacht wurde.",
      "fr": "Le nom de famille Lu est originaire de l'ancien territoire de Lu pendant la période des printemps et des automnes, accordé aux descendants Qi. Parmi les personnalités notables figurent Lu Yu, le « Sage du Thé » qui a écrit le livre classique « Le Classique du Thé » (Cha Jing). Son artefact culturel est les **bols à thé Celadon Yue Ware de la dynastie Tang (越窯青瓷茶盞)**, imitant le jade vert et mettant en valeur la culture tranquille du thé popularisée par Lu Yu.",
      "ru": "Фамилия Лу возникла на древней территории Лу в период весны и осени, предоставленной потомкам Ци. Среди выдающихся личностей - Лу Юй, «Чайный мудрец», написавший классическую книгу «Классика чая» (Ча Цзин). Его культурным артефактом являются **Чайные чаши из селадона Юэ эпохи династии Тан (越窯青瓷茶盞)**, имитирующие зеленый нефрит и демонстрирующие спокойную чайную культуру, популяризированную Лу Юем.",
      "ko": "여씨(魯姓)는 춘추시대 여(魯)의 고대 영토에서 유래되었으며, 제(齊) 후손에게 부여되었습니다. 주목할만한 인물로는 고전 '다경(Cha Jing)'을 쓴 '차의 현자' 육우(Lu Yu)가 있습니다. 문화유물은 **당나라 청자 월자차 다완(越窯青瓷다盞)**으로 녹옥을 모방하고 육우가 대중화한 고요한 차 문화를 보여줍니다.",
      "ja": "魯姓は、春秋時代の魯の古代領土に由来し、斉の子孫に与えられました。著名な人物には、古典的な本「茶経」を著した「茶の賢者」陸羽が含まれます。その文化的工芸品は **唐代青磁越窯茶盞 (越窯青瓷茶盞)** で、緑色の翡翠を模倣し、陸羽によって広められた静かな茶文化を表しています。",
      "lo": "ນາມສະກຸນ Lu ໄດ້ມາຈາກອານາເຂດບູຮານຂອງ Lu ໃນລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ, ມອບໃຫ້ລູກຫລານ Qi. ຕົວເລກທີ່ໂດດເດັ່ນລວມມີ Lu Yu, 'Sage of Tea' ຜູ້ທີ່ຂຽນປື້ມຄລາສສິກ 'The Classic of Tea' (Cha Jing). ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **​ຊາມ​ຊາ​ຊາ​ຊະ​ນະ​ວົງ​ຖາງ​ຖາງ​ຢູ້ (越窯青瓷茶盞)**, ຫຼໍ່​ຫຼອມ​ຫິນ​ຂຽວ​ແລະ​ສະ​ແດງ​ໃຫ້​ເຫັນ​ວັດ​ທະ​ນະ​ທຳ​ຊາ​ທີ່​ງຽບ​ສະ​ຫງົບ​ເປັນ​ທີ່​ນິ​ຍົມ​ຂອງ Lu Yu.",
      "th": "นามสกุล Lu มีต้นกำเนิดมาจากดินแดนโบราณของ Lu ในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งมอบให้กับลูกหลาน Qi บุคคลที่มีชื่อเสียง ได้แก่ Lu Yu 'ปราชญ์แห่งชา' ผู้เขียนหนังสือคลาสสิก 'The Classic of Tea' (Cha Jing) สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ชามชา Celadon Yue Ware สมัยราชวงศ์ถัง (越窯青瓷茶盞)** ซึ่งเลียนแบบหยกสีเขียวและจัดแสดงวัฒนธรรมชาอันเงียบสงบซึ่งเป็นที่นิยมของ Lu Yu",
      "ms": "Nama keluarga Lu berasal dari wilayah purba Lu semasa tempoh Musim Bunga dan Musim Gugur, yang diberikan kepada keturunan Qi. Tokoh terkenal termasuk Lu Yu, 'Sage of Tea' yang menulis buku klasik 'The Classic of Tea' (Cha Jing). Artifak budayanya ialah ** Mangkuk Teh Celadon Yue Ware Dinasti Tang (越窯青瓷茶盞)**, meniru jed hijau dan mempamerkan budaya teh tenang yang dipopularkan oleh Lu Yu."
    }
  },
  {
    "character": "魏",
    "pinyin": "Wèi",
    "meaning": "High, lofty, towering",
    "origin": "The Wei surname originated from the ancient State of Wei, one of the three states formed by the partition of Jin during the Warring States period, later becoming a major kingdom. The character signifies towering height, power, and majesty. Historically associated with Wei Zheng, the outspoken Tang advisor. Its cultural artifact is the **Northern Wei Dynasty Grotto Stone Sculptures (北魏石窟佛像)**, representing monumental art, towering scale, and deep spiritual heritage.",
    "meanings": {
      "es": "Alto, elevado, imponente",
      "pt-BR": "Alto, elevado, imponente",
      "de": "Hoch, erhaben, gewaltig",
      "fr": "Haut, élevé, imposant",
      "ru": "Высокий, величественный, возвышающийся",
      "ko": "높고, 높고, 우뚝 솟은",
      "ja": "高く、高く、そびえ立つ",
      "lo": "ສູງ, ສູງ, ສູງ",
      "th": "สูงตระหง่านสูงตระหง่าน",
      "ms": "Tinggi, tinggi, menjulang tinggi"
    },
    "origins": {
      "es": "El apellido Wei se originó en el antiguo Estado de Wei, uno de los tres estados formados por la partición de Jin durante el período de los Estados Combatientes, convirtiéndose más tarde en un reino importante. El personaje significa altura imponente, poder y majestuosidad. Históricamente asociado con Wei Zheng, el franco asesor Tang. Su artefacto cultural son las **Esculturas de piedra de la gruta de la dinastía Wei del Norte (北魏石窟佛像)**, que representan arte monumental, escala imponente y una profunda herencia espiritual.",
      "pt-BR": "O sobrenome Wei originou-se do antigo estado de Wei, um dos três estados formados pela divisão de Jin durante o período dos Reinos Combatentes, tornando-se mais tarde um grande reino. O personagem significa altura imponente, poder e majestade. Historicamente associado a Wei Zheng, o franco conselheiro Tang. Seu artefato cultural são as **Esculturas de Pedra da Gruta da Dinastia Wei do Norte (北魏石窟佛像)**, representando arte monumental, escala imponente e profunda herança espiritual.",
      "de": "Der Nachname Wei stammt aus dem alten Staat Wei, einem der drei Staaten, die durch die Teilung von Jin während der Zeit der Streitenden Reiche entstanden und später zu einem großen Königreich wurden. Das Zeichen steht für gewaltige Größe, Macht und Majestät. Historisch gesehen mit Wei Zheng, dem ausgesprochenen Tang-Berater, verbunden. Sein kulturelles Artefakt sind die **Steinskulpturen der Nördlichen Wei-Dynastie (北魏石窟佛像)**, die monumentale Kunst, gewaltige Ausmaße und ein tiefes spirituelles Erbe repräsentieren.",
      "fr": "Le nom de famille Wei est originaire de l'ancien État de Wei, l'un des trois États formés par la partition de Jin pendant la période des Royaumes combattants, devenant plus tard un royaume majeur. Le personnage signifie hauteur, puissance et majesté imposantes. Historiquement associé à Wei Zheng, le conseiller Tang au franc-parler. Son artefact culturel est les **Sculptures en pierre de la grotte de la dynastie Wei du Nord (北魏石窟佛像)**, représentant un art monumental, une échelle imposante et un profond héritage spirituel.",
      "ru": "Фамилия Вэй произошла от древнего государства Вэй, одного из трех государств, образовавшихся в результате раздела Цзинь в период Воюющих царств, которое позже стало крупным королевством. Этот персонаж означает выдающуюся высоту, силу и величие. Исторически связан с Вэй Чжэном, откровенным советником Тан. Его культурным артефактом являются **Каменные скульптуры Грота Северной династии Вэй (北魏石窟佛像)**, олицетворяющие монументальное искусство, выдающиеся масштабы и глубокое духовное наследие.",
      "ko": "위(魏) 성은 전국시대 진(晉)이 분단되어 형성된 3국 중 하나인 고대 위(魏)나라에서 유래되었으며, 후에 대왕국이 되었다. 캐릭터는 우뚝 솟은 키, 힘, 위엄을 의미합니다. 역사적으로 당나라의 노골적인 고문인 Wei Zheng과 연관되어 있습니다. 문화유물은 **북위석굴불상**으로, 기념비적인 예술, 우뚝 솟은 규모, 깊은 정신적 유산을 대표합니다.",
      "ja": "魏の姓は、戦国時代に晋が分割して形成された 3 つの国の 1 つである古代の魏に由来し、後に大きな王国となりました。この文字は、そびえ立つ高さ、力、威厳を意味します。歴史的には唐の率直な顧問、魏徴と関係があった。その文化財は **北魏石窟佛像** で、記念碑的な芸術、そびえ立つ規模、そして深い精神的遺産を表しています。",
      "lo": "ນາມສະກຸນ Wei ມີຕົ້ນກຳເນີດມາຈາກລັດ Wei ບູຮານ ເຊິ່ງເປັນໜຶ່ງໃນສາມລັດທີ່ເກີດຈາກການແບ່ງແຍກຂອງ Jin ໃນສະໄໝສົງຄາມ, ຕໍ່ມາກາຍເປັນອານາຈັກໃຫຍ່. ລັກສະນະດັ່ງກ່າວຫມາຍເຖິງຄວາມສູງ, ພະລັງງານ, ແລະຄວາມສະຫງ່າງາມ. ມີ​ການ​ພົວພັນ​ທາງ​ປະຫວັດສາດ​ກັບ​ທ່ານ Wei Zheng, ທີ່​ປຶກສາ Tang ທີ່​ເວົ້າ​ອອກ​ມາ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ພະ​ລາ​ຊະ​ວົງ Wei ພາກ​ເຫນືອ Grotto Stone Sculptures (北魏石窟佛像)**, ສະ​ແດງ​ໃຫ້​ເຫັນ​ສິ​ລະ​ປະ​ທີ່​ໃຫຍ່​ຫຼວງ​, ຂະ​ຫນາດ​ສູງ​, ແລະ​ມໍ​ລະ​ດົກ​ທາງ​ວິນ​ຍານ​ເລິກ​ຊຶ້ງ​.",
      "th": "นามสกุล Wei มีต้นกำเนิดมาจากรัฐ Wei โบราณ ซึ่งเป็นหนึ่งในสามรัฐที่เกิดจากการแบ่งแยกของ Jin ในช่วงสงครามรัฐ และต่อมาได้กลายเป็นอาณาจักรใหญ่ ตัวละครแสดงถึงความสูงตระหง่าน อำนาจ และความสง่างาม มีความเกี่ยวข้องในอดีตกับ Wei Zheng ที่ปรึกษา Tang ที่พูดตรงไปตรงมา สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ประติมากรรมหินถ้ำราชวงศ์เว่ยเหนือ (北魏石窟佛本)** ซึ่งเป็นตัวแทนของศิลปะที่ยิ่งใหญ่ ขนาดที่สูงตระหง่าน และมรดกทางจิตวิญญาณอันล้ำลึก",
      "ms": "Nama keluarga Wei berasal dari Negara Wei purba, salah satu daripada tiga negeri yang dibentuk oleh partisi Jin semasa zaman Negara Berperang, kemudian menjadi kerajaan utama. Watak itu menandakan ketinggian, kuasa, dan keagungan yang menjulang tinggi. Dari segi sejarah dikaitkan dengan Wei Zheng, penasihat Tang yang lantang. Artifak budayanya ialah **Ukiran Batu Grotto Dinasti Wei Utara (北魏石窟佛像)**, yang mewakili seni monumental, skala yang menjulang tinggi, dan warisan rohani yang mendalam."
    }
  },
  {
    "character": "苏",
    "pinyin": "Sū",
    "meaning": "Revive, wake up; perilla herb",
    "origin": "The Su surname originated from the ancient State of Su during the Zhou Dynasty. Historically associated with Su Shi (Su Dongpo), the Song Dynasty polymath, poet, calligrapher, and gastrologist, renowned for his optimistic philosophy. Its cultural artifact is the **Song Dynasty Handscrolls of Red Cliff (赤壁赋图卷)**, representing literary freedom, optimistic philosophy, and artistic mastery.",
    "meanings": {
      "es": "Revivir, despertar; hierba perilla",
      "pt-BR": "Reviva, acorde; erva perilla",
      "de": "Wiederbeleben, aufwachen; Perillakraut",
      "fr": "Réveillez-vous, réveillez-vous; herbe de périlla",
      "ru": "Оживи, проснись; трава периллы",
      "ko": "부활하고 일어나십시오. 들깨 허브",
      "ja": "生き返れ、目覚めよ。シソハーブ",
      "lo": "ຟື້ນຟູ, ຕື່ນ; ພືດສະຫມຸນໄພ perilla",
      "th": "ฟื้นคืนชีพ; สมุนไพรเพริลลา",
      "ms": "Hidupkan, bangun; herba perilla"
    },
    "origins": {
      "es": "El apellido Su se originó en el antiguo estado de Su durante la dinastía Zhou. Históricamente asociado con Su Shi (Su Dongpo), el erudito, poeta, calígrafo y gasterólogo de la dinastía Song, conocido por su filosofía optimista. Su artefacto cultural son los **Pergaminos de Red Cliff de la Dinastía Song (赤壁赋图卷)**, que representan la libertad literaria, la filosofía optimista y el dominio artístico.",
      "pt-BR": "O sobrenome Su originou-se do antigo estado de Su durante a dinastia Zhou. Historicamente associado a Su Shi (Su Dongpo), o polímata, poeta, calígrafo e gastrologista da Dinastia Song, conhecido por sua filosofia otimista. Seu artefato cultural são os **Rolos de Mão de Red Cliff (赤壁赋图卷)** da Dinastia Song, representando liberdade literária, filosofia otimista e domínio artístico.",
      "de": "Der Familienname Su stammt aus dem alten Bundesstaat Su während der Zhou-Dynastie. Historisch verbunden mit Su Shi (Su Dongpo), dem Universalgelehrten, Dichter, Kalligraphen und Gastrologen der Song-Dynastie, der für seine optimistische Philosophie bekannt ist. Sein kulturelles Artefakt sind die **Song Dynasty Handscrolls of Red Cliff (赤壁赋图卷)**, die literarische Freiheit, optimistische Philosophie und künstlerische Meisterschaft repräsentieren.",
      "fr": "Le nom de famille Su est originaire de l'ancien État de Su pendant la dynastie Zhou. Historiquement associé à Su Shi (Su Dongpo), mathématicien, poète, calligraphe et gastrologue de la dynastie Song, réputé pour sa philosophie optimiste. Son artefact culturel est les **Song Dynasty Handscrolls of Red Cliff (赤壁赋图卷)**, représentant la liberté littéraire, la philosophie optimiste et la maîtrise artistique.",
      "ru": "Фамилия Су возникла из древнего государства Су во времена династии Чжоу. Исторически связан с Су Ши (Су Дунпо), эрудитом династии Сун, поэтом, каллиграфом и гастрологом, известным своей оптимистической философией. Его культурным артефактом являются **Свитки Красной скалы времен династии Сун (赤壁赋图卷)**, олицетворяющие литературную свободу, оптимистическую философию и художественное мастерство.",
      "ko": "소(蘇) 성은 고대 주(周)나라 소(蘇)나라에서 유래되었습니다. 역사적으로 송나라 박식가, 시인, 서예가, 위장학자인 Su Shi(Su Dongpo)와 관련이 있으며 낙천적인 철학으로 유명합니다. 이곳의 문화 유물은 **송대 적벽 두루마리(赤壁赋图卷)**로, 문학적 자유, 낙관적 철학, 예술적 숙달을 상징합니다.",
      "ja": "蘇の姓は、周王朝時代の蘇の国に由来します。歴史的には、楽観的な哲学で有名な宋代の博学者、詩人、書道家、胃学者である蘇軾（蘇東坡）と深い関係があります。その文化的遺物は **宋代の赤壁絵巻 (赤壁赋图卷)** であり、文学の自由、楽観的な哲学、芸術の熟練を表しています。",
      "lo": "ນາມສະກຸນ Su ມາຈາກລັດຊູບູຮານໃນສະໄໝລາຊະວົງໂຈວ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Su Shi (Su Dongpo), polymath ລາຊະວົງ Song, ນັກກະວີ, ນັກຂຽນຕົວອັກສອນ, ແລະ gastrologist, ມີຊື່ສຽງສໍາລັບປັດຊະຍາໃນແງ່ດີຂອງລາວ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ແຕ້ມ​ຮູບ​ຂອງ​ລາ​ຊະ​ວົງ​ເພງ​ຂອງ​ຫນ້າ​ຜາ​ແດງ (赤壁赋图卷​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ສິດ​ເສລີ​ພາບ​ທາງ​ດ້ານ​ວັນ​ນະ​ຄະ​ດີ​, ປັດ​ຊະ​ຍາ​ໃນ​ແງ່​ດີ​, ແລະ​ອາ​ຊີບ​ສິ​ລະ​ປະ​.",
      "th": "นามสกุลซูมีต้นกำเนิดมาจากรัฐซู่โบราณในสมัยราชวงศ์โจว มีความเกี่ยวข้องทางประวัติศาสตร์กับ Su Shi (Su Dongpo) ซึ่งเป็นพหูสูตของราชวงศ์ซ่ง กวี นักอักษรวิจิตร และผู้เชี่ยวชาญด้านระบบทางเดินอาหาร ซึ่งมีชื่อเสียงจากปรัชญาที่มองโลกในแง่ดี สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **Handscrolls of Red Cliff (赤壁赋上卷)** ของราชวงศ์ซ่ง ซึ่งเป็นตัวแทนของเสรีภาพทางวรรณกรรม ปรัชญาในแง่ดี และความเชี่ยวชาญทางศิลปะ",
      "ms": "Nama keluarga Su berasal dari Negeri kuno Su semasa Dinasti Zhou. Dari segi sejarah dikaitkan dengan Su Shi (Su Dongpo), polimat Dinasti Song, penyair, ahli kaligrafi, dan pakar gastrologi, terkenal dengan falsafah optimistiknya. Artifak budayanya ialah **Song Dynasty Handscrolls of Red Cliff (赤壁赋图卷)**, mewakili kebebasan sastera, falsafah optimis dan penguasaan seni."
    }
  },
  {
    "character": "贾",
    "pinyin": "Jiǎ",
    "meaning": "Merchant, trader; value",
    "origin": "The Jia surname originated from the ancient State of Jia, granted to a son of King Kang of Zhou. In ancient China, the character also refers to merchants and valued treasures. Historically associated with Jia Yi, the Han dynasty poet and political writer. Its cultural artifact is the **Han Dynasty Bronze Coin Molds and Ban Liang Coins (半兩錢銅範)**, representing early commerce, trade wealth, and national standard standardization.",
    "meanings": {
      "es": "Comerciante, comerciante; valor",
      "pt-BR": "Comerciante, comerciante; valor",
      "de": "Kaufmann, Händler; Wert",
      "fr": "Marchand, commerçant; valeur",
      "ru": "Купец, торговец; ценить",
      "ko": "상인, 상인; 값",
      "ja": "商人、トレーダー。価値",
      "lo": "ພໍ່ຄ້າ, ພໍ່ຄ້າ; ຄ່າ",
      "th": "พ่อค้า, พ่อค้า; ค่า",
      "ms": "Pedagang, peniaga; nilai"
    },
    "origins": {
      "es": "El apellido Jia se originó en el antiguo Estado de Jia, otorgado a un hijo del rey Kang de Zhou. En la antigua China, el carácter también se refiere a comerciantes y tesoros valiosos. Históricamente asociado con Jia Yi, el poeta y escritor político de la dinastía Han. Su artefacto cultural son los **Moldes de monedas de bronce de la dinastía Han y las monedas Ban Liang (半兩錢銅範)**, que representan el comercio temprano, la riqueza comercial y la estandarización de estándares nacionales.",
      "pt-BR": "O sobrenome Jia originou-se do antigo estado de Jia, concedido a um filho do rei Kang de Zhou. Na China antiga, o personagem também se refere a comerciantes e tesouros valiosos. Historicamente associado a Jia Yi, o poeta e escritor político da dinastia Han. Seu artefato cultural são os **Moldes de Moedas de Bronze da Dinastia Han e Moedas Ban Liang (半兩錢銅範)**, representando o comércio inicial, a riqueza comercial e a padronização dos padrões nacionais.",
      "de": "Der Nachname Jia stammt aus dem alten Bundesstaat Jia und wurde einem Sohn von König Kang von Zhou verliehen. Im alten China bezeichnete das Schriftzeichen auch Händler und geschätzte Schätze. Historisch gesehen mit Jia Yi verbunden, dem Dichter und politischen Schriftsteller der Han-Dynastie. Sein kulturelles Artefakt sind die **Münzformen aus Bronze und Ban-Liang-Münzen (半兩錢銅範) aus der Han-Dynastie**, die den frühen Handel, den Handelsreichtum und die Standardisierung nationaler Standards repräsentieren.",
      "fr": "Le nom de famille Jia est originaire de l'ancien État de Jia, accordé à un fils du roi Kang de Zhou. Dans la Chine ancienne, le personnage faisait également référence aux marchands et aux trésors précieux. Historiquement associé à Jia Yi, poète et écrivain politique de la dynastie Han. Son artefact culturel est les **Moules de pièces de monnaie en bronze de la dynastie Han et les pièces de monnaie Ban Liang (半兩錢銅範)**, représentant les débuts du commerce, la richesse commerciale et la normalisation des normes nationales.",
      "ru": "Фамилия Цзя произошла от древнего государства Цзя, подаренного сыну короля Чжоу Канга. В древнем Китае этот иероглиф также относится к торговцам и ценным сокровищам. Исторически связан с Цзя И, поэтом и политическим писателем династии Хань. Его культурным артефактом являются **Бронзовые формы для монет династии Хань и монеты Бан Лян (半兩錢銅範)**, символизирующие раннюю торговлю, торговое богатство и стандартизацию национальных стандартов.",
      "ko": "가(嘉)라는 성은 고대 가(崎)나라에서 주(周)나라 강왕의 아들에게 하사된 성(姓)이다. 고대 중국에서는 이 문자가 상인과 귀중한 보물을 의미하기도 했습니다. 역사적으로 한 왕조의 시인이자 정치 작가인 Jia Yi와 관련이 있습니다. 이곳의 문화 유물은 초기 상업, 무역 부, 국가 표준 표준화를 대표하는 **한대 청동 주화 주형과 반량 주화(半兩錢銅範)**입니다.",
      "ja": "賈姓は、周の康王の息子に与えられた古代賈州に由来します。古代中国では、この文字は商人や貴重な宝物も指します。歴史的には漢代の詩人で政治作家の賈懿と関係がある。その文化的遺物は **漢代の銅貨鋳型と半兩錢銅範**であり、初期の商業、貿易の富、国家標準の標準化を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Jia ມີ​ກຳ​ເນີດ​ມາ​ຈາກ​ສະ​ໄໝ​ບູ​ຮານ​ຂອງ​ລັດ Jia, ມອບ​ໃຫ້​ລູກ​ຊາຍ​ຂອງ​ກະ​ສັດ Kang ຂອງ Zhou. ​ໃນ​ສະ​ໄໝ​ບູຮານ​ຂອງ​ຈີນ, ຕົວ​ລະຄອນ​ດັ່ງກ່າວ​ຍັງ​ໝາຍ​ເຖິງ​ນັກ​ຄ້າ​ແລະ​ຊັບ​ສົມບັດ​ທີ່​ມີ​ຄຸນຄ່າ. ມີ​ການ​ພົວ​ພັນ​ທາງ​ປະ​ຫວັດ​ສາດ​ກັບ Jia Yi, ນັກ​ກະ​ວີ​ລາ​ຊະ​ວົງ Han ແລະ​ນັກ​ຂຽນ​ການ​ເມືອງ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** ຫຼຽນ​ທອງ​ແດງ​ໃນ​ສະ​ໄຫມ​ລາດ​ຊະ​ວົງ Han ແລະ​ບ້ານ Liang (半兩錢銅範​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ຄ້າ​ໃນ​ເບື້ອງ​ຕົ້ນ​, ຄວາມ​ຮັ່ງ​ມີ​ການ​ຄ້າ​, ແລະ​ມາດ​ຕະ​ຖານ​ຂອງ​ຊາດ​.",
      "th": "นามสกุลเจียมีต้นกำเนิดมาจากรัฐเจียโบราณ ซึ่งมอบให้กับโอรสของกษัตริย์คังแห่งโจว ในประเทศจีนโบราณ ตัวละครยังหมายถึงพ่อค้าและสมบัติล้ำค่าอีกด้วย มีความเกี่ยวข้องทางประวัติศาสตร์กับ Jia Yi กวีและนักเขียนการเมืองแห่งราชวงศ์ฮั่น ศิลปวัตถุทางวัฒนธรรมคือ **แม่พิมพ์เหรียญทองแดงสมัยราชวงศ์ฮั่นและเหรียญบันเหลียง (半兩錢銅範)** ซึ่งเป็นตัวแทนของการค้าในยุคแรก ความมั่งคั่งทางการค้า และมาตรฐานแห่งชาติ",
      "ms": "Nama keluarga Jia berasal dari Negeri Jia purba, diberikan kepada seorang anak Raja Kang Zhou. Di China purba, watak itu juga merujuk kepada pedagang dan khazanah berharga. Dari segi sejarah dikaitkan dengan Jia Yi, penyair dan penulis politik dinasti Han. Artifak budayanya ialah **Acuan Syiling Gangsa Dinasti Han dan Syiling Ban Liang (半兩錢銅範)**, yang mewakili perdagangan awal, kekayaan perdagangan dan penyeragaman standard negara."
    }
  },
  {
    "character": "程",
    "pinyin": "Chéng",
    "meaning": "Journey, schedule; rule, standard",
    "origin": "The Cheng surname originated from the State of Cheng during the Zhou Dynasty, where ancestors were royal astronomers and timekeepers. Cheng represents journeys, standards, and rules. Historically associated with the Cheng brothers (Cheng Hao and Cheng Yi), founders of Song neo-Confucianism. Its cultural artifact is the **Song Dynasty Astronomical Clock Tower Drawings (水運儀象台圖)**, representing precision, cosmology, and timekeeping.",
    "meanings": {
      "es": "Viaje, horario; regla, estándar",
      "pt-BR": "Viagem, horário; regra, padrão",
      "de": "Reise, Zeitplan; Regel, Standard",
      "fr": "Trajet, horaire ; règle, norme",
      "ru": "Путешествие, расписание; правило, стандарт",
      "ko": "여행, 일정; 규칙, 표준",
      "ja": "旅程、スケジュール。ルール、標準",
      "lo": "ການເດີນທາງ, ຕາຕະລາງ; ກົດລະບຽບ, ມາດຕະຖານ",
      "th": "การเดินทาง ตารางเวลา; กฎมาตรฐาน",
      "ms": "Perjalanan, jadual; peraturan, standard"
    },
    "origins": {
      "es": "El apellido Cheng se originó en el estado de Cheng durante la dinastía Zhou, donde los antepasados ​​eran astrónomos reales y cronometradores. Cheng representa viajes, estándares y reglas. Históricamente asociado con los hermanos Cheng (Cheng Hao y Cheng Yi), fundadores del neoconfucianismo Song. Su artefacto cultural son los **Dibujos de la torre del reloj astronómico de la dinastía Song (水運儀象台圖)**, que representan precisión, cosmología y cronometraje.",
      "pt-BR": "O sobrenome Cheng originou-se do estado de Cheng durante a dinastia Zhou, onde os ancestrais eram astrônomos reais e cronometristas. Cheng representa jornadas, padrões e regras. Historicamente associado aos irmãos Cheng (Cheng Hao e Cheng Yi), fundadores do neoconfucionismo Song. Seu artefato cultural são os **Desenhos da Torre do Relógio Astronômico da Dinastia Song (水運儀象台圖)**, representando precisão, cosmologia e cronometragem.",
      "de": "Der Nachname Cheng stammt aus dem Bundesstaat Cheng während der Zhou-Dynastie, wo Vorfahren königliche Astronomen und Zeitnehmer waren. Cheng steht für Reisen, Standards und Regeln. Historisch gesehen mit den Cheng-Brüdern (Cheng Hao und Cheng Yi) verbunden, den Begründern des Song-Neokonfuzianismus. Sein kulturelles Artefakt sind die **Zeichnungen des astronomischen Uhrturms der Song-Dynastie (水運儀象台圖)**, die Präzision, Kosmologie und Zeitmessung repräsentieren.",
      "fr": "Le nom de famille Cheng est originaire de l'État de Cheng pendant la dynastie Zhou, où les ancêtres étaient des astronomes royaux et des chronométreurs. Cheng représente les voyages, les normes et les règles. Historiquement associé aux frères Cheng (Cheng Hao et Cheng Yi), fondateurs du néo-confucianisme Song. Son artefact culturel est les **Dessins de la tour de l'horloge astronomique de la dynastie Song (水運儀象台圖)**, représentant la précision, la cosmologie et la chronologie.",
      "ru": "Фамилия Чэн произошла от штата Чэн во времена династии Чжоу, где предки были королевскими астрономами и хронометристами. Ченг представляет путешествия, стандарты и правила. Исторически связан с братьями Ченг (Чэн Хао и Ченг И), основателями неоконфуцианства Сун. Его культурным артефактом являются **Рисунки башни с астрономическими часами династии Сун (水運儀象台圖)**, олицетворяющие точность, космологию и хронометраж.",
      "ko": "Cheng 성은 조상이 왕실 천문학자와 계시원이었던 Zhou 왕조의 Cheng 주에서 유래되었습니다. Cheng은 여정, 표준 및 규칙을 나타냅니다. 역사적으로 송 성리학의 창시자인 Cheng 형제(Cheng Hao 및 Cheng Yi)와 관련이 있습니다. 이곳의 문화 유물은 정확성, 우주론, 시간 측정을 대표하는 **송나라 천문시계탑 도면(水運儀象台圖)**입니다.",
      "ja": "鄭姓は周王朝時代の鄭州に由来し、祖先は王室の天文学者や計時者でした。 Cheng は旅、基準、ルールを表します。宋の朱子学の創始者であるチェン兄弟（チェンハオとチェンイー）と歴史的に関係があります。その文化財は **宋代の天文時計塔図 (水運儀象台圖)** であり、精度、宇宙論、計時を表しています。",
      "lo": "ນາມສະກຸນ Cheng ມາຈາກລັດ Cheng ໃນລາຊະວົງ Zhou, ເຊິ່ງບັນພະບຸລຸດແມ່ນນັກດາລາສາດລາດຊະວົງແລະຜູ້ຮັກສາເວລາ. Cheng ເປັນຕົວແທນຂອງການເດີນທາງ, ມາດຕະຖານ, ແລະກົດລະບຽບ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບອ້າຍນ້ອງ Cheng (Cheng Hao ແລະ Cheng Yi), ຜູ້ກໍ່ຕັ້ງຂອງ Song neo-Confucian. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ຮູບ​ແຕ້ມ​ຫໍ​ໂມງ​ດາ​ລາ​ສາດ​ລາ​ຊະ​ວົງ​ສົງ​ຊະ​ວົງ (水運儀象台圖​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ແມ່ນ​ຍໍາ​, cosmology​, ແລະ​ການ​ຈັບ​ເວ​ລາ​.",
      "th": "นามสกุลเฉิงมีต้นกำเนิดมาจากรัฐเฉิงในสมัยราชวงศ์โจว ซึ่งบรรพบุรุษเป็นนักดาราศาสตร์และผู้จับเวลาในราชวงศ์ เฉิงเป็นตัวแทนของการเดินทาง มาตรฐาน และกฎเกณฑ์ มีความเกี่ยวข้องทางประวัติศาสตร์กับพี่น้อง Cheng (Cheng Hao และ Cheng Yi) ผู้ก่อตั้งลัทธิซ่งนีโอ-ขงจื๊อ สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ภาพวาดหอนาฬิกาดาราศาสตร์ราชวงศ์ซ่ง (水運儀象台圖)** ซึ่งแสดงถึงความแม่นยำ จักรวาลวิทยา และการบอกเวลา",
      "ms": "Nama keluarga Cheng berasal dari Negeri Cheng semasa Dinasti Zhou, di mana nenek moyang adalah ahli astronomi diraja dan penjaga masa. Cheng mewakili perjalanan, piawaian dan peraturan. Dari segi sejarah dikaitkan dengan saudara Cheng (Cheng Hao dan Cheng Yi), pengasas Song neo-Konfusianisme. Artifak budayanya ialah **Lukisan Menara Jam Astronomi Dinasti Lagu (水運儀象台圖)**, yang mewakili ketepatan, kosmologi dan ketepatan masa."
    }
  },
  {
    "character": "沈",
    "pinyin": "Shěn",
    "meaning": "Deep, profound; sink",
    "origin": "The Shen surname originated from the ancient State of Shen, founded by a son of King Wen of Zhou. It represents depth, profound thoughts, and water flow. Historically associated with Shen Kuo, the Song Dynasty scientist who documented the magnetic compass and geology. Its cultural artifact is the **Song Dynasty Mariner's Compass (宋代羅盤)**, representing scientific discovery, exploration, and profound natural understanding.",
    "meanings": {
      "es": "Profundo, profundo; hundir",
      "pt-BR": "Profundo, profundo; afundar",
      "de": "Tief, tiefgründig; Waschbecken",
      "fr": "Profond, profond ; couler",
      "ru": "Глубокий, глубокий; раковина",
      "ko": "깊고 심오합니다. 싱크대",
      "ja": "深い、深い。シンク",
      "lo": "ເລິກ, ເລິກ; ຈົມ",
      "th": "ลึกล้ำลึก; จม",
      "ms": "Dalam, mendalam; tenggelam"
    },
    "origins": {
      "es": "El apellido Shen se originó en el antiguo Estado de Shen, fundado por un hijo del rey Wen de Zhou. Representa profundidad, pensamientos profundos y flujo de agua. Históricamente asociado con Shen Kuo, el científico de la dinastía Song que documentó la brújula magnética y la geología. Su artefacto cultural es la **Brújula del marinero de la dinastía Song (宋代羅盤)**, que representa el descubrimiento científico, la exploración y la profunda comprensión natural.",
      "pt-BR": "O sobrenome Shen originou-se do antigo estado de Shen, fundado por um filho do rei Wen de Zhou. Representa profundidade, pensamentos profundos e fluxo de água. Historicamente associado a Shen Kuo, o cientista da Dinastia Song que documentou a bússola magnética e a geologia. Seu artefato cultural é a **Bússola do Marinheiro da Dinastia Song (宋代羅盤)**, representando descoberta científica, exploração e profunda compreensão natural.",
      "de": "Der Nachname Shen stammt aus dem alten Staat Shen, der von einem Sohn von König Wen von Zhou gegründet wurde. Es steht für Tiefe, tiefe Gedanken und Wasserfluss. Historisch gesehen mit Shen Kuo verbunden, dem Wissenschaftler der Song-Dynastie, der den Magnetkompass und die Geologie dokumentierte. Sein kulturelles Artefakt ist der **Song Dynasty Mariner's Compass (宋代羅盤)**, der wissenschaftliche Entdeckungen, Erkundungen und tiefes Naturverständnis repräsentiert.",
      "fr": "Le nom de famille Shen est originaire de l'ancien État de Shen, fondé par un fils du roi Wen de Zhou. Il représente la profondeur, les pensées profondes et le flux d’eau. Historiquement associé à Shen Kuo, le scientifique de la dynastie Song qui a documenté la boussole magnétique et la géologie. Son artefact culturel est la **Boussole du marin de la dynastie Song (宋代羅盤)**, représentant la découverte scientifique, l'exploration et la compréhension profonde de la nature.",
      "ru": "Фамилия Шэнь произошла от древнего государства Шен, основанного сыном короля Чжоу Вэня. Он символизирует глубину, глубокие мысли и поток воды. Исторически связан с Шэнь Го, учёным династии Сун, который задокументировал магнитный компас и геологию. Его культурным артефактом является **Компас моряка династии Сун (宋代羅盤)**, олицетворяющий научные открытия, исследования и глубокое понимание природы.",
      "ko": "신(Shen) 성씨는 주(周)나라 문왕(文王)의 아들이 건국한 고대 신(沈)나라에서 유래했다. 깊이, 심오한 생각, 물의 흐름을 상징합니다. 역사적으로 자기 나침반과 지질학을 기록한 송나라 과학자 Shen Kuo와 관련이 있습니다. 이곳의 문화 유물은 **송대 뱃사람의 나침반(宋代羅盤)**으로 과학적 발견, 탐험, 심오한 자연 이해를 상징합니다.",
      "ja": "シェンの姓は、周の文王の息子によって設立された古代シェン州に由来します。深さ、深い思想、水の流れを表します。磁気コンパスと地質学を記録した宋代の科学者、沈括と歴史的につながりがあります。その文化的遺物は **宋代羅盤** であり、科学的発見、探検、そして深い自然理解を表しています。",
      "lo": "ນາມສະກຸນ Shen ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ລັດ Shen ໃນ​ສະ​ໄຫມ​ບູ​ຮານ​, ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ໂດຍ​ລູກ​ຊາຍ​ຂອງ​ທ່ານ Wen ຂອງ Zhou​. ມັນສະແດງເຖິງຄວາມເລິກ, ຄວາມຄິດທີ່ເລິກເຊິ່ງ, ແລະການໄຫຼຂອງນ້ໍາ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Shen Kuo, ນັກວິທະຍາສາດຂອງລາຊະວົງ Song ຜູ້ທີ່ໄດ້ບັນທຶກເຂັມທິດແມ່ເຫຼັກແລະທໍລະນີສາດ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **Dynasty Mariner's Compass (宋代羅盤)**, ເປັນ​ຕົວ​ແທນ​ໃຫ້​ການ​ຄົ້ນ​ພົບ​ວິ​ທະ​ຍາ​ສາດ, ການ​ສໍາ​ຫຼວດ, ແລະ​ຄວາມ​ເຂົ້າ​ໃຈ​ທໍາ​ມະ​ຊາດ​ທີ່​ເລິກ​ຊຶ້ງ.",
      "th": "นามสกุล Shen มาจากรัฐโบราณของ Shen ซึ่งก่อตั้งโดยบุตรชายของกษัตริย์เหวินแห่งโจว แสดงถึงความลึก ความคิดอันลึกซึ้ง และการไหลของน้ำ มีความเกี่ยวข้องกับ Shen Kuo นักวิทยาศาสตร์สมัยราชวงศ์ซ่งซึ่งบันทึกเข็มทิศแม่เหล็กและธรณีวิทยาในอดีต สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **เข็มทิศนาวิกโยธินราชวงศ์ซ่ง (宋代羅盤)** ซึ่งแสดงถึงการค้นพบทางวิทยาศาสตร์ การสำรวจ และความเข้าใจทางธรรมชาติอย่างลึกซึ้ง",
      "ms": "Nama keluarga Shen berasal dari Negeri Shen kuno, yang diasaskan oleh seorang anak Raja Wen dari Zhou. Ia mewakili kedalaman, pemikiran yang mendalam, dan aliran air. Dari segi sejarah dikaitkan dengan Shen Kuo, saintis Dinasti Song yang mendokumentasikan kompas magnetik dan geologi. Artifak budayanya ialah **Kompas Mariner Dinasti Lagu (宋代羅盤)**, yang mewakili penemuan saintifik, penerokaan dan pemahaman semula jadi yang mendalam."
    }
  },
  {
    "character": "姜",
    "pinyin": "Jiāng",
    "meaning": "Ginger; Jiang River",
    "origin": "Jiang is one of the oldest maternal surnames in China, dating back to the legendary Shennong (the Divine Farmer), who lived near the Jiang River. Historically famous for Jiang Ziya, the military strategist who helped King Wu overthrow the Shang Dynasty. Its cultural artifact is the **Western Zhou Dynasty Bronze Ge Daggers (西周青銅戈)**, representing the military strategies and defensive actions that founded the Zhou Dynasty under Jiang Ziya's guidance.",
    "meanings": {
      "es": "Jengibre; Río Jiang",
      "pt-BR": "Ruivo; Rio Jiang",
      "de": "Ingwer; Jiang-Fluss",
      "fr": "Gingembre; Rivière Jiang",
      "ru": "Имбирь; Река Цзян",
      "ko": "생강; 장강",
      "ja": "ジンジャー;江川",
      "lo": "ຂີງ; ແມ່ນ້ຳຈຽງ",
      "th": "ขิง; แม่น้ำเจียง",
      "ms": "Halia; Sungai Jiang"
    },
    "origins": {
      "es": "Jiang es uno de los apellidos maternos más antiguos de China y se remonta al legendario Shennong (el Divino Granjero), que vivía cerca del río Jiang. Históricamente famoso por Jiang Ziya, el estratega militar que ayudó al rey Wu a derrocar a la dinastía Shang. Su artefacto cultural son las **Dagas Ge de Bronce de la Dinastía Zhou Occidental (西周青銅戈)**, que representan las estrategias militares y acciones defensivas que fundaron la Dinastía Zhou bajo la dirección de Jiang Ziya.",
      "pt-BR": "Jiang é um dos sobrenomes maternos mais antigos da China, que remonta ao lendário Shennong (o Divino Fazendeiro), que morava perto do rio Jiang. Historicamente famoso por Jiang Ziya, o estrategista militar que ajudou o Rei Wu a derrubar a Dinastia Shang. Seu artefato cultural são as **Adagas Ge de Bronze da Dinastia Zhou Ocidental (西周青銅戈)**, representando as estratégias militares e ações defensivas que fundaram a Dinastia Zhou sob a orientação de Jiang Ziya.",
      "de": "Jiang ist einer der ältesten mütterlichen Nachnamen in China und geht auf den legendären Shennong (den göttlichen Bauern) zurück, der in der Nähe des Flusses Jiang lebte. Historisch berühmt für Jiang Ziya, den Militärstrategen, der König Wu beim Sturz der Shang-Dynastie half. Sein kulturelles Artefakt sind die **Bronze-Ge-Dolche der westlichen Zhou-Dynastie (西周青銅戈)**, die die militärischen Strategien und Verteidigungsmaßnahmen repräsentieren, die die Zhou-Dynastie unter der Führung von Jiang Ziya gründeten.",
      "fr": "Jiang est l'un des noms de famille maternels les plus anciens de Chine, remontant au légendaire Shennong (le fermier divin), qui vivait près de la rivière Jiang. Historiquement célèbre pour Jiang Ziya, le stratège militaire qui a aidé le roi Wu à renverser la dynastie Shang. Son artefact culturel est les **Dagues Ge en bronze de la dynastie Zhou occidentale (西周青銅戈)**, représentant les stratégies militaires et les actions défensives qui ont fondé la dynastie Zhou sous la direction de Jiang Ziya.",
      "ru": "Цзян — одна из старейших материнских фамилий в Китае, восходящая к легендарному Шэннуну (Божественному земледельцу), жившему недалеко от реки Цзян. Исторически известен Цзян Цзыя, военным стратегом, который помог королю У свергнуть династию Шан. Его культурным артефактом являются **Бронзовые кинжалы Гэ династии Западная Чжоу (西周青銅戈)**, представляющие военные стратегии и оборонительные действия, которые основали династию Чжоу под руководством Цзян Цзыя.",
      "ko": "Jiang은 중국에서 가장 오래된 모성 성 중 하나이며, 장강 근처에 살았던 전설적인 신농(신농)의 성씨입니다. 무왕이 상나라를 무너뜨리는 데 도움을 준 군사 전략가 강자야(Jiang Ziya)로 역사적으로 유명합니다. 문화유물은 **서주왕조 청동거대검(西周青銅戈)**으로, 장자야의 지도 하에 주왕조를 건국한 군사 전략과 방어 활동을 나타냅니다.",
      "ja": "Jiang は中国で最も古い母方の姓の 1 つで、その起源は江川の近くに住んでいた伝説の神農 (神農) にまで遡ります。歴史的には、武王が殷王朝を打倒するのを助けた軍事戦略家、蒋子耶で有名です。その文化的工芸品は **西周王朝青銅戈** で、姜子牙の指導の下で周王朝を設立した軍事戦略と防御行動を表しています。",
      "lo": "ຈຽງ​ແມ່ນ​ນາມສະກຸນ​ແມ່​ທີ່​ເກົ່າ​ແກ່​ທີ່​ສຸດ​ຂອງ​ຈີນ, ​ແມ່ນ​ມີ​ມາ​ແຕ່​ບູຮານ​ນະ​ການ​ຂອງ​ເຈົ້າ​ຊີວິດ Shennong (ຊາວ​ກະສິກອນ​ແຫ່ງ​ສະຫວັນ), ​ເຊິ່ງອາ​ໄສ​ຢູ່​ໃກ້​ແມ່​ນ້ຳ​ຈຽງ. ມີຊື່ສຽງໃນປະຫວັດສາດຂອງ Jiang Ziya, ນັກຍຸດທະສາດການທະຫານທີ່ຊ່ວຍກະສັດ Wu ລົ້ມລາຊະວົງ Shang. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **​ຕາ​ເວັນ​ຕົກ Zhou Dynasty Bronze Ge Daggers (西周青銅戈​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຍຸດ​ທະ​ສາດ​ການ​ທະ​ຫານ​ແລະ​ການ​ປ້ອງ​ກັນ​ປະ​ເທດ​ທີ່​ໄດ້​ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ຂອງ Zhou Dynasty ພາຍ​ໃຕ້​ການ​ຊີ້​ນໍາ​ຂອງ Jiang Ziya​.",
      "th": "Jiang เป็นหนึ่งในนามสกุลมารดาที่เก่าแก่ที่สุดในประเทศจีน ย้อนกลับไปถึง Shennong ในตำนาน (ชาวนาศักดิ์สิทธิ์) ซึ่งอาศัยอยู่ใกล้แม่น้ำ Jiang มีชื่อเสียงในอดีตจาก Jiang Ziya นักยุทธศาสตร์การทหารผู้ช่วยกษัตริย์ Wu ล้มล้างราชวงศ์ซาง วัตถุทางวัฒนธรรมของมันคือ **กริชสำริด Ge ของราชวงศ์โจวตะวันตก (西周青銅戈)** ซึ่งเป็นตัวแทนของกลยุทธ์ทางการทหารและการป้องกันที่ก่อตั้งราชวงศ์โจวภายใต้การแนะนำของเจียง จื่อหยา",
      "ms": "Jiang ialah salah satu nama keluarga ibu tertua di China, sejak Shennong (Petani Ilahi) legenda, yang tinggal berhampiran Sungai Jiang. Dari segi sejarah terkenal dengan Jiang Ziya, ahli strategi tentera yang membantu Raja Wu menggulingkan Dinasti Shang. Artifak budayanya ialah **Keris Gangsa Dinasti Zhou Barat (西周青銅戈)**, yang mewakili strategi ketenteraan dan tindakan pertahanan yang mengasaskan Dinasti Zhou di bawah bimbingan Jiang Ziya."
    }
  },
  {
    "character": "范",
    "pinyin": "Fàn",
    "meaning": "Pattern, model, limit",
    "origin": "The Fan surname originated from the fief of Fan during the Zhou Dynasty, granted to descendants of Emperor Yao. The character represents patterns, molds, or noble models. Historically associated with Fan Zhongyan, the Song dynasty statesman who coined the phrase: 'Be the first to worry about the affairs of the state, and the last to enjoy its comforts.' Its cultural artifact is the **Song Dynasty White Glazed Ceramics (宋代白瓷)**, representing purity and the moral model of the scholar-official.",
    "meanings": {
      "es": "Patrón, modelo, límite",
      "pt-BR": "Padrão, modelo, limite",
      "de": "Muster, Modell, Grenze",
      "fr": "Modèle, modèle, limite",
      "ru": "Шаблон, модель, предел",
      "ko": "패턴, 모델, 한계",
      "ja": "パターン、モデル、リミット",
      "lo": "ຮູບແບບ, ຮູບແບບ, ຈໍາກັດ",
      "th": "รูปแบบ รุ่น ขีดจำกัด",
      "ms": "Corak, model, had"
    },
    "origins": {
      "es": "El apellido Fan se originó en el feudo de Fan durante la dinastía Zhou, otorgado a los descendientes del emperador Yao. El personaje representa patrones, moldes o modelos nobles. Históricamente asociado con Fan Zhongyan, el estadista de la dinastía Song que acuñó la frase: \"Sé el primero en preocuparte por los asuntos del estado y el último en disfrutar de sus comodidades\". Su artefacto cultural es la **Cerámica Esmaltada Blanca de la Dinastía Song (宋代白瓷)**, que representa la pureza y el modelo moral del erudito-funcionario.",
      "pt-BR": "O sobrenome Fan originou-se do feudo de Fan durante a Dinastia Zhou, concedido aos descendentes do Imperador Yao. O personagem representa padrões, moldes ou modelos nobres. Historicamente associado a Fan Zhongyan, o estadista da dinastia Song que cunhou a frase: 'Seja o primeiro a se preocupar com os assuntos do Estado e o último a desfrutar de seu conforto.' Seu artefato cultural é a **Cerâmica Vitrificada Branca da Dinastia Song (宋代白瓷)**, representando a pureza e o modelo moral do oficial acadêmico.",
      "de": "Der Familienname Fan entstand aus dem Lehen Fan während der Zhou-Dynastie, das den Nachkommen von Kaiser Yao verliehen wurde. Das Zeichen stellt Muster, Formen oder edle Modelle dar. Historisch verbunden mit Fan Zhongyan, dem Staatsmann der Song-Dynastie, der den Satz prägte: „Seien Sie der Erste, der sich um die Angelegenheiten des Staates kümmert, und der Letzte, der seine Annehmlichkeiten genießt.“ Sein kulturelles Artefakt ist die **weiß glasierte Keramik aus der Song-Dynastie (宋代白瓷)**, die Reinheit und das moralische Modell des gelehrten Beamten darstellt.",
      "fr": "Le nom de famille Fan provient du fief de Fan pendant la dynastie Zhou, accordé aux descendants de l'empereur Yao. Le personnage représente des motifs, des moules ou des modèles nobles. Historiquement associé à Fan Zhongyan, l'homme d'État de la dynastie Song qui a inventé l'expression : « Soyez le premier à vous soucier des affaires de l'État et le dernier à profiter de son confort ». Son artefact culturel est la **Céramique émaillée blanche de la dynastie Song (宋代白瓷)**, représentant la pureté et le modèle moral du savant-fonctionnaire.",
      "ru": "Фамилия Фань произошла от феодального владения Фань во времена династии Чжоу, пожалованного потомкам императора Яо. Персонаж представляет собой узоры, формы или благородные модели. Исторически связан с Фань Чжуняном, государственным деятелем династии Сун, который придумал фразу: «Будьте первым, кто беспокоится о делах государства, и последним, кто сможет насладиться его удобствами». Его культурным артефактом является **Белая глазурованная керамика династии Сун (宋代白瓷)**, олицетворяющая чистоту и моральный образец учёного-чиновника.",
      "ko": "범 성(求姓)은 주(周)나라 때 범(象)의 봉토에서 유래되었으며, 요(姚) 황제의 후손들에게 하사되었습니다. 캐릭터는 패턴, 주형 또는 고귀한 모델을 나타냅니다. 역사적으로 송나라의 정치가 판중옌(Fan Zhongyan)은 다음과 같은 문구를 만들었습니다. '국가의 일을 가장 먼저 걱정하고 마지막으로 안락함을 즐기십시오.' 문화재는 **송대백유도자기(宋代白瓷)**로 선비의 순수함과 도덕적 모델을 상징합니다.",
      "ja": "樊姓は、周王朝時代に堯帝の子孫に与えられた樊の封地に由来します。文字はパターン、型、または高貴なモデルを表します。歴史的には、「国政について最初に心配し、その快適さを楽しむのは最後になれ」というフレーズを生み出した宋代の政治家、范仲燕と深いつながりがあります。その文化的遺物は **宋代白瓷** で、純粋さと学者・役人の道徳的モデルを表しています。",
      "lo": "ນາມສະກຸນ Fan ໄດ້ມາຈາກ fief ຂອງ Fan ໃນສະໄໝລາຊະວົງ Zhou, ມອບໃຫ້ລູກຫລານຂອງຈັກກະພັດ Yao. ລັກສະນະເປັນຕົວແທນຂອງຮູບແບບ, molds, ຫຼືຕົວແບບທີ່ສູງສົ່ງ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Fan Zhongyan, ລັດຂອງລາຊະວົງ Song ຜູ້ທີ່ສ້າງປະໂຫຍກທີ່ວ່າ: 'ເປັນຄົນທໍາອິດທີ່ກັງວົນກ່ຽວກັບເລື່ອງຂອງລັດ, ແລະສຸດທ້າຍທີ່ຈະມີຄວາມສຸກກັບຄວາມສະດວກສະບາຍຂອງມັນ.' ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາຊະວົງ Song Dynasty Glazed Ceramics ສີ​ຂາວ (宋代白瓷)**, ເປັນ​ຕົວ​ແທນ​ໃຫ້​ບໍ​ລິ​ສຸດ​ແລະ​ແບບ​ຢ່າງ​ສິນ​ລະ​ທໍາ​ຂອງ​ນັກ​ສຶກ​ສາ​ທາງ​ການ​.",
      "th": "นามสกุลฟานมีต้นกำเนิดมาจากศักดินาของฟ่านในสมัยราชวงศ์โจว ซึ่งมอบให้กับทายาทของจักรพรรดิเหยา ตัวละครแสดงถึงรูปแบบ แม่พิมพ์ หรือแบบจำลองอันสูงส่ง ประวัติศาสตร์เกี่ยวข้องกับ Fan Zhongyan รัฐบุรุษแห่งราชวงศ์ซ่งผู้บัญญัติวลีที่ว่า \"จงเป็นคนแรกที่ต้องกังวลเกี่ยวกับกิจการของรัฐ และเป็นคนสุดท้ายที่จะเพลิดเพลินไปกับความสะดวกสบาย\" ศิลปวัตถุทางวัฒนธรรมคือ **เครื่องเคลือบสีขาวของราชวงศ์ซ่ง (宋代白瓷)** ซึ่งแสดงถึงความบริสุทธิ์และต้นแบบทางศีลธรรมของนักวิชาการ",
      "ms": "Nama keluarga Fan berasal dari wilayah Fan semasa Dinasti Zhou, yang diberikan kepada keturunan Maharaja Yao. Watak mewakili corak, acuan, atau model mulia. Dari segi sejarah dikaitkan dengan Fan Zhongyan, negarawan dinasti Song yang mencipta frasa: 'Jadilah yang pertama bimbang tentang hal ehwal negara, dan yang terakhir menikmati keselesaannya.' Artifak budayanya ialah **Song Dynasty White Glazed Ceramics (宋代白瓷)**, yang mewakili kesucian dan model moral seorang ulama."
    }
  },
  {
    "character": "谭",
    "pinyin": "Tán",
    "meaning": "To talk, to discuss, vast",
    "origin": "The Tan surname originated from the State of Tan, a vassal state during the Spring and Autumn period located in modern Shandong. The character represents communication, discussion, and open-mindedness. Historically associated with Tan Sitong, the Qing Dynasty reformer. Its cultural artifact is the **Han Dynasty Painted Pottery Figures of Storytellers (東漢說唱俑)**, representing oral history, performance art, and open discussion.",
    "meanings": {
      "es": "Hablar, discutir, vasto.",
      "pt-BR": "Para conversar, discutir, vasto",
      "de": "Zu reden, zu diskutieren, riesig",
      "fr": "Pour parler, discuter, vaste",
      "ru": "Говорить, обсуждать, обширно",
      "ko": "이야기하다, 토론하다, 광대하다",
      "ja": "話すこと、議論すること、広大な",
      "lo": "ສົນທະນາ, ສົນທະນາ, ກວ້າງຂວາງ",
      "th": "เพื่อพูดคุย, อภิปราย, กว้างใหญ่",
      "ms": "Untuk bercakap, berbincang, luas"
    },
    "origins": {
      "es": "El apellido Tan se originó en el estado de Tan, un estado vasallo durante el período de primavera y otoño ubicado en la moderna Shandong. El personaje representa la comunicación, la discusión y la apertura de mente. Históricamente asociado con Tan Sitong, el reformador de la dinastía Qing. Su artefacto cultural son las **Figuras de narradores de cerámica pintadas de la dinastía Han (東漢說唱俑)**, que representan la historia oral, el arte escénico y la discusión abierta.",
      "pt-BR": "O sobrenome Tan originou-se do Estado de Tan, um estado vassalo durante o período da primavera e do outono localizado na moderna Shandong. O personagem representa comunicação, discussão e mente aberta. Historicamente associado a Tan Sitong, o reformador da Dinastia Qing. Seu artefato cultural são as **Figuras de Contadores de Histórias em Cerâmica Pintada da Dinastia Han (東漢說唱俑)**, representando história oral, arte performática e discussão aberta.",
      "de": "Der Familienname Tan stammt aus dem Bundesstaat Tan, einem Vasallenstaat im Frühling und Herbst im modernen Shandong. Der Charakter steht für Kommunikation, Diskussion und Aufgeschlossenheit. Historisch gesehen mit Tan Sitong, dem Reformator der Qing-Dynastie, verbunden. Sein kulturelles Artefakt sind die **bemalten Keramikfiguren von Geschichtenerzählern (東漢說唱俑) aus der Han-Dynastie**, die mündliche Überlieferung, Performance-Kunst und offene Diskussion repräsentieren.",
      "fr": "Le nom de famille Tan est originaire de l'État de Tan, un état vassal pendant la période du printemps et de l'automne situé dans l'actuel Shandong. Le personnage représente la communication, la discussion et l’ouverture d’esprit. Historiquement associé à Tan Sitong, le réformateur de la dynastie Qing. Son artefact culturel est les **Figures de conteurs en poterie peinte de la dynastie Han (東漢說唱俑)**, représentant l'histoire orale, l'art de la performance et la discussion ouverte.",
      "ru": "Фамилия Тан произошла от государства Тан, вассального государства в период весны и осени, расположенного в современном Шаньдуне. Персонаж олицетворяет общение, обсуждение и непредвзятость. Исторически связан с Тан Ситуном, реформатором династии Цин. Его культурным артефактом являются **Расписные керамические фигурки рассказчиков династии Хань (東漢說唱俑)**, представляющие устную историю, исполнительское искусство и открытую дискуссию.",
      "ko": "담(Tan) 성은 현재의 산둥(Shandong)에 위치한 춘추시대의 가신 국가인 담(Tan) 국가에서 유래되었습니다. 캐릭터는 의사소통, 토론, 열린 마음을 나타냅니다. 역사적으로 청나라 개혁가 탄사통(Tan Sitong)과 관련이 있습니다. 문화유물은 **한나라 이야기꾼도자도(동한說唱俑)**이며, 구술 역사, 공연 예술, 공개 토론을 대표합니다.",
      "ja": "タン姓は、現在の山東省にあった春秋時代の属国であるタン州に由来します。この文字は、コミュニケーション、議論、そして寛容さを表します。歴史的には清朝の改革者タン・シトンと関係がある。その文化的遺物は、オーラルヒストリー、パフォーマンスアート、オープンディスカッションを表す **漢王朝の語り手絵陶人形 (東漢說唱俑)** です。",
      "lo": "ນາມ​ສະ​ກຸນ Tan ມີ​ກຳ​ເນີດ​ມາ​ຈາກ​ລັດ Tan, ລັດ​ວິ​ສາ​ຫະ​ກິດ​ໃນ​ໄລ​ຍະ​ລະ​ດູ​ໃບ​ໄມ້​ປົ່ງ​ແລະ​ດູ​ໃບ​ໄມ້​ລົ່ນ​ຕັ້ງ​ຢູ່​ໃນ​ທັນ​ສະ​ໄຫມ Shandong. ລັກສະນະສະແດງເຖິງການສື່ສານ, ການສົນທະນາ, ແລະການເປີດໃຈ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Tan Sitong, ຜູ້​ປະຕິ​ຮູບ​ລາຊະວົງ​ຊິງ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຄື່ອງ​ປັ້ນ​ດິນ​ເຜົາ​ທີ່​ທາ​ສີ​ລາ​ຊະ​ວົງ Han ຂອງ​ນັກ​ເລົ່າ​ນິ​ທານ (東漢說唱俑)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ປະ​ຫວັດ​ສາດ​ປາກ​ເປົ່າ​, ການ​ສະ​ແດງ​ສິ​ລະ​ປະ​, ແລະ​ການ​ສົນ​ທະ​ນາ​ເປີດ​.",
      "th": "นามสกุล Tan มีต้นกำเนิดมาจากรัฐ Tan ซึ่งเป็นรัฐข้าราชบริพารในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วงที่ตั้งอยู่ในมณฑลซานตงสมัยใหม่ ตัวละครแสดงถึงการสื่อสาร การอภิปราย และการเปิดใจกว้าง มีความเกี่ยวข้องทางประวัติศาสตร์กับ Tan Sitong นักปฏิรูปสมัยราชวงศ์ชิง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **รูปปั้นเครื่องปั้นดินเผาของนักเล่าเรื่องสมัยราชวงศ์ฮั่น (東漢說唱俑)** ซึ่งเป็นตัวแทนของประวัติศาสตร์บอกเล่า ศิลปะการแสดง และการอภิปรายแบบเปิด",
      "ms": "Nama keluarga Tan berasal dari Negeri Tan, sebuah negeri bawahan semasa musim Musim Bunga dan Musim Luruh yang terletak di Shandong moden. Watak mewakili komunikasi, perbincangan, dan berfikiran terbuka. Dari segi sejarah dikaitkan dengan Tan Sitong, pembaharu Dinasti Qing. Artifak budayanya ialah **Tokoh Tembikar Lukisan Dinasti Han (東漢說唱俑)**, mewakili sejarah lisan, seni persembahan dan perbincangan terbuka."
    }
  },
  {
    "character": "廖",
    "pinyin": "Liào",
    "meaning": "Empty, silent, spacious",
    "origin": "The Liao surname originated from the State of Liao (also called Liu) during the Zhou Dynasty, located in central Henan. The character represents spaciousness, tranquility, and inner focus. Historically associated with Liao Hua, a loyal general of Shu Han during the Three Kingdoms period. Its cultural artifact is the **Chu State Silk Manuscripts with Painted Constellations (楚國帛書)**, representing the vast universe, stars, and early cosmological studies.",
    "meanings": {
      "es": "Vacío, silencioso, espacioso.",
      "pt-BR": "Vazio, silencioso, espaçoso",
      "de": "Leer, still, geräumig",
      "fr": "Vide, silencieux, spacieux",
      "ru": "Пусто, тихо, просторно",
      "ko": "비어 있음, 조용함, 넓음",
      "ja": "空いている、静か、広い",
      "lo": "ຫວ່າງເປົ່າ, ງຽບ, ກວ້າງຂວາງ",
      "th": "ว่างเปล่า เงียบสงบ กว้างขวาง",
      "ms": "Kosong, senyap, luas"
    },
    "origins": {
      "es": "El apellido Liao se originó en el estado de Liao (también llamado Liu) durante la dinastía Zhou, ubicado en el centro de Henan. El personaje representa amplitud, tranquilidad y concentración interior. Históricamente asociado con Liao Hua, un general leal de Shu Han durante el período de los Tres Reinos. Su artefacto cultural son los **Manuscritos de seda del estado de Chu con constelaciones pintadas (楚國帛書)**, que representan el vasto universo, las estrellas y los primeros estudios cosmológicos.",
      "pt-BR": "O sobrenome Liao originou-se do estado de Liao (também chamado de Liu) durante a Dinastia Zhou, localizado no centro de Henan. O personagem representa amplitude, tranquilidade e foco interior. Historicamente associado a Liao Hua, um general leal de Shu Han durante o período dos Três Reinos. Seu artefato cultural são os **Manuscritos de Seda do Estado de Chu com Constelações Pintadas (楚國帛書)**, representando o vasto universo, as estrelas e os primeiros estudos cosmológicos.",
      "de": "Der Familienname Liao stammt aus dem Bundesstaat Liao (auch Liu genannt) während der Zhou-Dynastie im Zentrum von Henan. Der Charakter steht für Weite, Ruhe und innere Konzentration. Historisch gesehen mit Liao Hua verbunden, einem loyalen General von Shu Han während der Zeit der Drei Königreiche. Sein kulturelles Artefakt sind die Seidenmanuskripte des Staates Chu mit gemalten Sternbildern (楚國帛書)**, die das riesige Universum, Sterne und frühe kosmologische Studien darstellen.",
      "fr": "Le nom de famille Liao est originaire de l'État de Liao (également appelé Liu) pendant la dynastie Zhou, situé dans le centre du Henan. Le personnage représente l’espace, la tranquillité et la concentration intérieure. Historiquement associé à Liao Hua, un général fidèle de Shu Han pendant la période des Trois Royaumes. Son artefact culturel est les ** Manuscrits en soie de l'État Chu avec des constellations peintes (楚國帛書) **, représentant le vaste univers, les étoiles et les premières études cosmologiques.",
      "ru": "Фамилия Ляо возникла из штата Ляо (также называемого Лю) во времена династии Чжоу, расположенного в центральной провинции Хэнань. Персонаж олицетворяет простор, спокойствие и внутреннюю сосредоточенность. Исторически связан с Ляо Хуа, верным генералом Шу Ханя в период Троецарствия. Его культурным артефактом являются **Шелковые рукописи штата Чу с нарисованными созвездиями (楚國帛書)**, представляющие огромную Вселенную, звезды и ранние космологические исследования.",
      "ko": "Liao 성은 주(周) 왕조 시대 허난(河南) 중부에 위치한 요(遼)국(유라고도 함)에서 유래되었습니다. 캐릭터는 광활함, 평온함, 내면의 집중을 나타냅니다. 역사적으로 삼국시대 촉한의 충장인 요화와 관련이 있다. 이곳의 문화 유물은 광대한 우주와 별, 초기 우주론 연구를 대표하는 **성좌가 그려진 추국비사본(楚國帛書)**입니다.",
      "ja": "遼姓は、河南省中部に位置する周王朝時代の遼州（劉とも呼ばれる）に由来します。この文字は、広さ、静けさ、内なる集中を表します。歴史的には、三国時代の蜀漢の忠実な将軍、廖化と関係があります。その文化的遺物は、広大な宇宙、星、初期の宇宙論研究を表す **星座を描いた楚國帛書** です。",
      "lo": "ນາມສະກຸນ Liao ມາຈາກລັດ Liao (ຍັງເອີ້ນວ່າ Liu) ໃນສະໄໝລາຊະວົງ Zhou, ຕັ້ງຢູ່ໃຈກາງແຂວງ Henan. ລັກສະນະສະແດງເຖິງຄວາມກວ້າງຂວາງ, ຄວາມສະຫງົບ, ແລະຈຸດສຸມພາຍໃນ. ມີຄວາມສໍາພັນທາງປະຫວັດສາດກັບ Liao Hua, ນາຍພົນທີ່ສັດຊື່ຂອງ Shu Han ໃນໄລຍະສາມອານາຈັກ. ວັດ​ທະ​ນະ​ທໍາ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ໃບ​ລານ​ຜ້າ​ໄຫມ​ຂອງ​ລັດ Chu ທີ່​ມີ​ກຸ່ມ​ສີ (楚國帛書​) **​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ຈັກ​ກະ​ວານ​ທີ່​ກວ້າງ​ໃຫຍ່​, ດາວ​, ແລະ​ການ​ສຶກ​ສາ cosmological ຕົ້ນ​.",
      "th": "นามสกุลเหลียวมีต้นกำเนิดมาจากรัฐเหลียว (หรือเรียกว่าหลิว) ในสมัยราชวงศ์โจว ซึ่งตั้งอยู่ในเหอหนานตอนกลาง ตัวละครแสดงถึงความกว้างขวาง ความเงียบสงบ และความมุ่งมั่นจากภายใน มีความเกี่ยวข้องทางประวัติศาสตร์กับ Liao Hua นายพลผู้จงรักภักดีของ Shu Han ในสมัยสามก๊ก ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ต้นฉบับผ้าไหมแห่งรัฐชูพร้อมกลุ่มดาวทาสี (楚國帛書)** ซึ่งเป็นตัวแทนของจักรวาลอันกว้างใหญ่ ดวงดาว และการศึกษาเกี่ยวกับจักรวาลวิทยาในยุคแรกๆ",
      "ms": "Nama keluarga Liao berasal dari Negeri Liao (juga dipanggil Liu) semasa Dinasti Zhou, terletak di tengah Henan. Watak mewakili kelapangan, ketenangan, dan tumpuan dalaman. Dari segi sejarah dikaitkan dengan Liao Hua, seorang jeneral setia Shu Han semasa tempoh Tiga Kerajaan. Artifak budayanya ialah **Manuskrip Sutera Negeri Chu dengan Buruj Bercat (楚國帛書)**, mewakili alam semesta yang luas, bintang dan kajian kosmologi awal."
    }
  },
  {
    "character": "石",
    "pinyin": "Shí",
    "meaning": "Stone, rock; firm",
    "origin": "The Shi surname originated from the State of Wey during the Spring and Autumn period, where a noble adopted the name to symbolize firmness and reliability. It represents strength, rock-solid determination, and earth. Historically associated with Shi Tao, the Ming-Qing monk painter. Its cultural artifact is the **Mogao Caves Stone Grotto Paintings (莫高窟石窟壁畫)**, representing rock art, spirituality, and geological durability.",
    "meanings": {
      "es": "Piedra, roca; firme",
      "pt-BR": "Pedra, rocha; empresa",
      "de": "Stein, Fels; Firma",
      "fr": "Pierre, rocher ; ferme",
      "ru": "Камень, скала; твердый",
      "ko": "돌, 바위; 단단한",
      "ja": "石、岩。固い",
      "lo": "ຫີນ, ຫີນ; ໜັກແໜ້ນ",
      "th": "หินหิน; บริษัท",
      "ms": "Batu, batu; tegas"
    },
    "origins": {
      "es": "El apellido Shi se originó en el estado de Wey durante el período de primavera y otoño, donde un noble adoptó el nombre para simbolizar firmeza y confiabilidad. Representa fuerza, determinación sólida como una roca y tierra. Históricamente asociado con Shi Tao, el pintor monje Ming-Qing. Su artefacto cultural son las **Pinturas de la gruta de piedra de las cuevas de Mogao (莫高窟石窟壁畫)**, que representan el arte rupestre, la espiritualidad y la durabilidad geológica.",
      "pt-BR": "O sobrenome Shi originou-se no estado de Wey durante o período de primavera e outono, onde um nobre adotou o nome para simbolizar firmeza e confiabilidade. Representa força, determinação sólida e terra. Historicamente associado a Shi Tao, o monge pintor Ming-Qing. Seu artefato cultural são as **Pinturas da Gruta de Pedra das Cavernas de Mogao (莫高窟石窟壁畫)**, representando arte rupestre, espiritualidade e durabilidade geológica.",
      "de": "Der Familienname Shi entstand im Frühling und Herbst im Bundesstaat Wey, wo ein Adliger den Namen annahm, um Festigkeit und Zuverlässigkeit zu symbolisieren. Es steht für Stärke, felsenfeste Entschlossenheit und Erde. Historisch gesehen mit Shi Tao, dem Ming-Qing-Mönchsmaler, verbunden. Sein kulturelles Artefakt sind die **Steingrottengemälde der Mogao-Höhlen (莫高窟石窟壁畫)**, die Felskunst, Spiritualität und geologische Beständigkeit repräsentieren.",
      "fr": "Le nom de famille Shi est originaire de l'État de Wey pendant la période des printemps et des automnes, où un noble a adopté ce nom pour symboliser la fermeté et la fiabilité. Il représente la force, la détermination à toute épreuve et la terre. Historiquement associé à Shi Tao, le moine peintre Ming-Qing. Son artefact culturel est les **Peintures de grottes en pierre des grottes de Mogao (莫高窟石窟壁畫)**, représentant l'art rupestre, la spiritualité et la durabilité géologique.",
      "ru": "Фамилия Ши возникла в штате Вэй в период весны и осени, где дворянин принял это имя, чтобы символизировать твердость и надежность. Он олицетворяет силу, непоколебимую решимость и землю. Исторически связан с Ши Тао, художником-монахом Мин-Цин. Его культурным артефактом являются **Росписи каменных гротов пещер Могао (莫高窟石窟壁畫)**, олицетворяющие наскальное искусство, духовность и геологическую долговечность.",
      "ko": "시(Shi) 성은 춘추시대 웨이(Wey) 주에서 유래했는데, 그곳의 귀족은 견고함과 신뢰성을 상징하기 위해 이 이름을 채택했습니다. 그것은 힘, 확고한 결단력, 그리고 지구를 나타냅니다. 역사적으로 명청 승려 화가 Shi Tao와 관련이 있습니다. 이곳의 문화 유물은 암벽화, 영성 및 지질학적 내구성을 대표하는 **막고굴 석굴 그림(莫高窟석窟壁畫)**입니다.",
      "ja": "Shiの姓は春秋時代のウェイ州に由来し、貴族が堅実さと信頼性を象徴するためにその名前を採用しました。強さ、揺るぎない決意、大地を表します。明清時代の僧侶画家、石濤と歴史的に関わりがある。その文化的遺物は**莫高窟石窟壁画**であり、岩絵、精神性、地質学的耐久性を表しています。",
      "lo": "ນາມສະກຸນ Shi ໄດ້ມາຈາກລັດ Wey ໃນຊ່ວງລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ, ບ່ອນທີ່ຜູ້ສູງອາຍຸໄດ້ຮັບຮອງເອົາຊື່ເພື່ອເປັນສັນຍາລັກຂອງຄວາມຫມັ້ນຄົງແລະຄວາມຫນ້າເຊື່ອຖື. ມັນສະແດງເຖິງຄວາມເຂັ້ມແຂງ, ຄວາມຕັ້ງໃຈທີ່ແຂງແກ່ນ, ແລະແຜ່ນດິນໂລກ. ມີ​ການ​ພົວ​ພັນ​ທາງ​ປະ​ຫວັດ​ສາດ​ກັບ Shi Tao, ຈິດ​ຕະ​ກອນ Ming-Qing. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** Mogao Cave Stone Grotto Paintings (莫高窟石窟壁畫​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ສິ​ລະ​ປະ Rock​, ທາງ​ວິນ​ຍານ​, ແລະ​ຄວາມ​ທົນ​ທານ​ທາງ​ທໍ​ລະ​ນີ​ສາດ​.",
      "th": "นามสกุล Shi มาจากรัฐ Wey ในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งขุนนางใช้ชื่อนี้เพื่อเป็นสัญลักษณ์ของความหนักแน่นและความน่าเชื่อถือ แสดงถึงความเข้มแข็ง ความมุ่งมั่นอันแข็งแกร่ง และแผ่นดิน มีความเกี่ยวข้องทางประวัติศาสตร์กับ Shi Tao จิตรกรพระภิกษุหมิงชิง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภาพวาดหินถ้ำโมเกา (莫高窟石窟壁畫)** ซึ่งเป็นตัวแทนของศิลปะหิน จิตวิญญาณ และความทนทานทางธรณีวิทยา",
      "ms": "Nama keluarga Shi berasal dari Negeri Wey semasa tempoh Musim Bunga dan Musim Gugur, di mana seorang bangsawan menggunakan nama itu untuk melambangkan keteguhan dan kebolehpercayaan. Ia mewakili kekuatan, penentuan batu-pepejal, dan bumi. Dari segi sejarah dikaitkan dengan Shi Tao, pelukis sami Ming-Qing. Artifak budayanya ialah **Lukisan Gua Batu Gua Mogao (莫高窟石窟壁畫)**, yang mewakili seni batu, kerohanian dan ketahanan geologi."
    }
  },
  {
    "character": "金",
    "pinyin": "Jīn",
    "meaning": "Gold, metal; money",
    "origin": "The Jin surname originated from the Shao Hao clan (legendary ancient king) and also from Jin Midi, a Xiongnu prince who was granted the surname Jin by Emperor Wu of Han due to his integrity. Gold represents wealth, incorruptibility, and light. Historically associated with Jin Shengtan, the literary critic. Its cultural artifact is the **Han Dynasty Gilded Bronze Horse (漢代鎏金銅馬)**, representing imperial wealth and the refined processing of metal art.",
    "meanings": {
      "es": "Oro, metales; dinero",
      "pt-BR": "Ouro, metal; dinheiro",
      "de": "Gold, Metall; Geld",
      "fr": "Or, métal; argent",
      "ru": "Золото, металл; деньги",
      "ko": "금, 금속; 돈",
      "ja": "Gold, metal;お金",
      "lo": "ຄໍາ, ໂລຫະ; ເງິນ",
      "th": "ทองโลหะ เงิน",
      "ms": "Emas, logam; wang"
    },
    "origins": {
      "es": "El apellido Jin se originó en el clan Shao Hao (antiguo rey legendario) y también en Jin Midi, un príncipe Xiongnu a quien el emperador Wu de Han le concedió el apellido Jin debido a su integridad. El oro representa riqueza, incorruptibilidad y luz. Históricamente asociado con Jin Shengtan, el crítico literario. Su artefacto cultural es el **Caballo de Bronce Dorado de la Dinastía Han (漢代鎏金銅馬)**, que representa la riqueza imperial y el refinado procesamiento del arte en metal.",
      "pt-BR": "O sobrenome Jin originou-se do clã Shao Hao (lendário rei antigo) e também de Jin Midi, um príncipe Xiongnu que recebeu o sobrenome Jin do imperador Wu de Han devido à sua integridade. O ouro representa riqueza, incorruptibilidade e luz. Historicamente associado a Jin Shengtan, o crítico literário. Seu artefato cultural é o **Cavalo de Bronze Dourado da Dinastia Han (漢代鎏金銅馬)**, representando a riqueza imperial e o processamento refinado da arte em metal.",
      "de": "Der Nachname Jin stammt vom Shao Hao-Clan (legendärer alter König) und auch von Jin Midi, einem Xiongnu-Prinzen, dem Kaiser Wu von Han aufgrund seiner Integrität den Nachnamen Jin verlieh. Gold steht für Reichtum, Unbestechlichkeit und Licht. Historisch gesehen mit Jin Shengtan, dem Literaturkritiker, verbunden. Sein kulturelles Artefakt ist das vergoldete Bronzepferd der Han-Dynastie (漢代鎏金銅馬)**, das den kaiserlichen Reichtum und die raffinierte Verarbeitung von Metallkunst repräsentiert.",
      "fr": "Le nom de famille Jin provient du clan Shao Hao (ancien roi légendaire) et également de Jin Midi, un prince Xiongnu qui a reçu le nom de famille Jin par l'empereur Wu de Han en raison de son intégrité. L'or représente la richesse, l'incorruptibilité et la lumière. Historiquement associé à Jin Shengtan, le critique littéraire. Son artefact culturel est le **Cheval de bronze doré de la dynastie Han (漢代鎏金銅馬)**, représentant la richesse impériale et le traitement raffiné de l'art du métal.",
      "ru": "Фамилия Цзинь произошла от клана Шао Хао (легендарного древнего короля), а также от Цзинь Миди, принца хунну, которому император Хань Ву даровал фамилию Цзинь из-за его честности. Золото символизирует богатство, неподкупность и свет. Исторически связан с Цзинь Шэнтанем, литературным критиком. Его культурным артефактом является **Позолоченный бронзовый конь династии Хань (漢代鎏金銅馬)**, олицетворяющий имперское богатство и изысканную обработку металла.",
      "ko": "진 성은 소호씨족(고대 전설의 왕)과 한무제의 성실성으로 인해 진이라는 성을 부여받은 흉노 왕자 진 미디에게서 유래되었습니다. 금은 부와 부패하지 않음, 빛을 상징합니다. 역사적으로 문학 평론가 진성탄(Jin Shengtan)과 관련이 있다. 문화재는 **한대금동마(한대鎏金銅마)**이며, 이는 황실의 부와 세련된 금속공예 가공을 상징합니다.",
      "ja": "ジンの姓は、シャオハオ氏（伝説の古代の王）に由来し、また、その誠実さにより漢の武帝からジンの姓を与えられた匈奴の王子であるジン・ミディに由来します。金は富、不朽性、そして光を表します。文芸評論家のジン・シェンタンと歴史的に交流がある。その文化財は **漢代鎏金銅馬** で、皇帝の富と金属芸術の洗練された加工を表しています。",
      "lo": "ນາມສະກຸນ Jin ໄດ້ມາຈາກຕະກູນ Shao Hao (ກະສັດບູຮານໃນນິທານ) ແລະຍັງມາຈາກ Jin Midi, ເຈົ້າຊາຍ Xiongnu ຜູ້ທີ່ໄດ້ຮັບນາມສະກຸນ Jin ໂດຍ Emperor Wu ຂອງ Han ເນື່ອງຈາກຄວາມຊື່ສັດຂອງລາວ. ທອງຄໍາເປັນຕົວແທນຂອງຄວາມຮັ່ງມີ, ຄວາມບໍ່ເສຍຫາຍ, ແລະຄວາມສະຫວ່າງ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Jin Shengtan, ນັກວິຈານວັນນະຄະດີ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາ​ຊະ​ວົງ Han Dilded Bronze Horse (漢代鎏金銅馬)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ຮັ່ງ​ມີ​ຂອງ​ຈັກ​ກະ​ວານ​ແລະ​ການ​ປຸງ​ແຕ່ງ​ຂອງ​ສິ​ລະ​ປະ​ໂລ​ຫະ​ທີ່​ຫລອມ​ໂລ​ຫະ​.",
      "th": "นามสกุลจินมาจากตระกูล Shao Hao (กษัตริย์โบราณในตำนาน) และจากจิน Midi เจ้าชายซงหนูที่ได้รับนามสกุลจินโดยจักรพรรดิหวู่แห่งฮั่นเนื่องจากความซื่อสัตย์ของเขา ทองคำ หมายถึง ความมั่งคั่ง ความไม่เสื่อมสลาย และแสงสว่าง มีความเกี่ยวข้องทางประวัติศาสตร์กับ Jin Shengtan นักวิจารณ์วรรณกรรม สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ม้าสำริดปิดทองสมัยราชวงศ์ฮั่น (漢代鎏金銅馬)** ซึ่งเป็นตัวแทนของความมั่งคั่งของจักรวรรดิและการแปรรูปงานศิลปะโลหะอย่างประณีต",
      "ms": "Nama keluarga Jin berasal daripada puak Shao Hao (raja purba yang legenda) dan juga daripada Jin Midi, seorang putera Xiongnu yang diberikan nama keluarga Jin oleh Maharaja Wu dari Han kerana integritinya. Emas melambangkan kekayaan, tidak boleh rosak, dan cahaya. Dari segi sejarah dikaitkan dengan Jin Shengtan, pengkritik sastera. Artifak kebudayaannya ialah **Kuda Gangsa Sepuh Dinasti Han (漢代鎏金銅馬)**, yang mewakili kekayaan empayar dan pemprosesan halus seni logam."
    }
  },
  {
    "character": "韦",
    "pinyin": "Wéi",
    "meaning": "Soft leather; surrounding defense",
    "origin": "The Wei surname originated from the ancient State of Shiwei during the Xia Dynasty, whose members were master leatherworkers and defenders. The character depicts surrounding leather, representing protection, flexibility, and safety. Historically associated with Wei Sili, a Tang prime minister. Its cultural artifact is the **Tang Dynasty Painted Leather Shields and Saddles**, representing military defense, horse gear, and leather crafting.",
    "meanings": {
      "es": "Cuero suave; defensa circundante",
      "pt-BR": "Couro macio; defesa circundante",
      "de": "Weiches Leder; umgebende Verteidigung",
      "fr": "Cuir souple ; défense environnante",
      "ru": "Мягкая кожа; окружающая оборона",
      "ko": "부드러운 가죽; 주변 방어",
      "ja": "柔らかい革。周囲の防御",
      "lo": "ຫນັງອ່ອນ; ປ້ອງ​ກັນ​ປະ​ເທດ​ອ້ອມ​ຂ້າງ​",
      "th": "หนังนุ่ม; การป้องกันโดยรอบ",
      "ms": "Kulit lembut; pertahanan sekeliling"
    },
    "origins": {
      "es": "El apellido Wei se originó en el antiguo estado de Shiwei durante la dinastía Xia, cuyos miembros eran maestros peleteros y defensores. El personaje representa el cuero circundante, que representa protección, flexibilidad y seguridad. Históricamente asociado con Wei Sili, un primer ministro Tang. Su artefacto cultural son los **Escudos y sillas de montar de cuero pintados de la dinastía Tang**, que representan la defensa militar, el equipo para caballos y la artesanía en cuero.",
      "pt-BR": "O sobrenome Wei originou-se do antigo estado de Shiwei durante a Dinastia Xia, cujos membros eram mestres marroquinos e defensores. O personagem retrata couro ao redor, representando proteção, flexibilidade e segurança. Historicamente associado a Wei Sili, um primeiro-ministro Tang. Seu artefato cultural são os **Escudos e Selas de Couro Pintado da Dinastia Tang**, representando defesa militar, equipamentos para cavalos e artesanato em couro.",
      "de": "Der Nachname Wei stammt aus dem antiken Staat Shiwei während der Xia-Dynastie, dessen Mitglieder Lederverarbeitungsmeister und Verteidiger waren. Die Figur stellt umgebendes Leder dar, das für Schutz, Flexibilität und Sicherheit steht. Historisch gesehen mit Wei Sili, einem Tang-Premierminister, verbunden. Sein kulturelles Artefakt sind die **bemalten Lederschilde und -sättel der Tang-Dynastie**, die militärische Verteidigung, Pferdeausrüstung und Lederverarbeitung repräsentieren.",
      "fr": "Le nom de famille Wei est originaire de l'ancien État de Shiwei pendant la dynastie Xia, dont les membres étaient des maîtres artisans du cuir et des défenseurs. Le personnage représente le cuir environnant, représentant la protection, la flexibilité et la sécurité. Historiquement associé à Wei Sili, un premier ministre Tang. Son artefact culturel est les **boucliers et selles en cuir peint de la dynastie Tang**, représentant la défense militaire, l'équipement des chevaux et l'artisanat du cuir.",
      "ru": "Фамилия Вэй произошла от древнего государства Шивэй во времена династии Ся, члены которого были мастерами-кожевниками и защитниками. Персонаж изображает окружающую кожу, олицетворяющую защиту, гибкость и безопасность. Исторически связан с Вэй Сили, премьер-министром династии Тан. Его культурным артефактом являются **Расписные кожаные щиты и седла династии Тан**, символизирующие военную оборону, конское снаряжение и производство кожи.",
      "ko": "웨이(Wei) 성은 고대 가죽 세공인이자 수호자였던 하왕조 시대의 고대 시웨이(Shiwei) 국가에서 유래되었습니다. 캐릭터는 보호, 유연성, 안전을 상징하는 주변 가죽을 묘사합니다. 역사적으로 당나라 총리 웨이실리(Wei Sili)와 관련이 있다. 문화유물은 군사 방어, 마구, 가죽 공예를 대표하는 **당나라 채색 가죽 방패와 안장**입니다.",
      "ja": "魏の姓は、夏王朝時代の古代の紫微州に由来し、そのメンバーは熟練した革細工師や守備者でした。このキャラクターは周囲の革を描いており、保護、柔軟性、安全性を表しています。歴史的には唐の宰相魏思麗と関係がある。その文化的工芸品は、軍事防衛、馬具、革細工を表す **唐時代の塗られた革製の盾と鞍** です。",
      "lo": "ນາມສະກຸນ Wei ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ລັດ Shiwei ບູຮານ​ໃນ​ສະ​ໄໝ​ລາຊະວົງ Xia, ຊຶ່ງ​ສະມາຊິກ​ຂອງ​ຕົນ​ເປັນ​ນາຍ​ຊ່າງ​ເຮັດ​ໜັງ ​ແລະ ຜູ້​ປ້ອງ​ກັນ. ຕົວລະຄອນດັ່ງກ່າວພັນລະນາເຖິງໜັງອ້ອມຂ້າງ, ເປັນຕົວແທນຂອງການປົກປ້ອງ, ຄວາມຍືດຫຍຸ່ນ, ແລະຄວາມປອດໄພ. ປະຫວັດສາດ​ກ່ຽວ​ກັບ​ທ່ານ Wei Sili, ນາຍົກລັດຖະມົນຕີ Tang. ສິລະ​ປະ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ຕົນ​ແມ່ນ **​ເຄື່ອງ​ປ້ອງ​ກັນ​ໜັງ​ທີ່​ທາ​ສີ​ລາ​ຊະ​ວົງ​ຖາງ​ຖາງ ແລະ​ອາ​ຄານ** ເຊິ່ງ​ເປັນ​ຕົວ​ແທນ​ໃຫ້​ດ້ານ​ການ​ປ້ອງ​ກັນ​ປະ​ເທດ​ທາງ​ທະ​ຫານ, ເຄື່ອງ​ຈັກ​ມ້າ, ແລະ​ເຄື່ອງ​ເຮັດ​ໜັງ.",
      "th": "นามสกุล Wei มีต้นกำเนิดมาจากรัฐ Shiwei โบราณในสมัยราชวงศ์ Xia ซึ่งสมาชิกเป็นผู้เชี่ยวชาญช่างเครื่องหนังและผู้ปกป้อง ตัวละครนี้สื่อถึงหนังที่อยู่รอบๆ ซึ่งแสดงถึงการปกป้อง ความยืดหยุ่น และความปลอดภัย มีความเกี่ยวข้องกับ Wei Sili นายกรัฐมนตรี Tang ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **โล่และอานหนังทาสีสมัยราชวงศ์ถัง** ซึ่งเป็นตัวแทนของการป้องกันทางทหาร อุปกรณ์ม้า และงานหัตถกรรมเครื่องหนัง",
      "ms": "Nama keluarga Wei berasal dari Negeri Shiwei purba semasa Dinasti Xia, yang ahlinya adalah pekerja kulit dan pembela yang mahir. Watak itu menggambarkan kulit sekeliling, mewakili perlindungan, fleksibiliti dan keselamatan. Dari segi sejarah dikaitkan dengan Wei Sili, seorang perdana menteri Tang. Artifak budayanya ialah **Perisai dan Pelana Kulit Bercat Dinasti Tang**, yang mewakili pertahanan tentera, peralatan kuda dan kerajinan kulit."
    }
  },
  {
    "character": "侯",
    "pinyin": "Hóu",
    "meaning": "Marquis, nobleman; target",
    "origin": "The Hou surname originated from the royal Ji family of the Zhou Dynasty, who adopted the noble title of 'Marquis' (Hou) as their surname. The character also anciently meant an archery target. It represents nobility, aim, and leadership. Its cultural artifact is the **Zhou Dynasty Marquis Bronze Wine Vessels (曾侯青銅器)**, representing noble feasts, ritual drinking, and elite court life.",
    "meanings": {
      "es": "Marqués, noble; objetivo",
      "pt-BR": "Marquês, nobre; alvo",
      "de": "Marquis, Adliger; Ziel",
      "fr": "Marquis, noble ; cible",
      "ru": "Маркиз, дворянин; цель",
      "ko": "후작, 귀족; 목표",
      "ja": "侯爵、貴族。ターゲット",
      "lo": "Marquis, nobleman; ເປົ້າໝາຍ",
      "th": "มาร์ควิสขุนนาง; เป้า",
      "ms": "Marquis, bangsawan; sasaran"
    },
    "origins": {
      "es": "El apellido Hou se originó en la familia real Ji de la dinastía Zhou, que adoptó el título noble de 'Marqués' (Hou) como apellido. El carácter también significaba antiguamente un objetivo de tiro con arco. Representa nobleza, puntería y liderazgo. Su artefacto cultural son los **Vasos de vino de bronce del marqués de la dinastía Zhou (曾侯青銅器)**, que representan fiestas nobles, bebidas rituales y la vida de la corte de élite.",
      "pt-BR": "O sobrenome Hou originou-se da família real Ji da Dinastia Zhou, que adotou o título nobre de 'Marquês' (Hou) como sobrenome. O personagem também significava antigamente um alvo de tiro com arco. Representa nobreza, objetivo e liderança. Seu artefato cultural são os **Vasos de Vinho de Bronze do Marquês da Dinastia Zhou (曾侯青銅器)**, representando festas nobres, bebidas rituais e vida na corte de elite.",
      "de": "Der Nachname Hou stammt von der königlichen Ji-Familie der Zhou-Dynastie, die den Adelstitel „Marquis“ (Hou) als Nachnamen annahm. Das Zeichen bedeutete im Altertum auch ein Bogenschießziel. Es steht für Adel, Ziel und Führung. Sein kulturelles Artefakt sind die **Bronze-Weingefäße des Marquis der Zhou-Dynastie (曾侯青銅器)**, die edle Feste, rituelles Trinken und das elitäre Hofleben repräsentieren.",
      "fr": "Le nom de famille Hou provient de la famille royale Ji de la dynastie Zhou, qui a adopté le titre noble de « Marquis » (Hou) comme nom de famille. Le personnage signifiait aussi autrefois une cible de tir à l’arc. Il représente la noblesse, le but et le leadership. Son artefact culturel est les **vases à vin en bronze du marquis de la dynastie Zhou (曾侯青銅器)**, représentant les fêtes nobles, la consommation rituelle et la vie de cour d'élite.",
      "ru": "Фамилия Хоу произошла от королевской семьи Цзи династии Чжоу, которая приняла в качестве своей фамилии дворянский титул «маркиз» (Хоу). В древности этот персонаж также означал мишень для стрельбы из лука. Он представляет благородство, цель и лидерство. Его культурным артефактом являются **Бронзовые сосуды для вина маркиза династии Чжоу (曾侯青銅器)**, символизирующие благородные пиры, ритуальные питья и элитную придворную жизнь.",
      "ko": "허우(Hou) 성은 주(周)나라 왕실 지씨 가문에서 유래되었으며, 후작(후)이라는 고귀한 칭호를 성으로 채택했습니다. 이 캐릭터는 고대에는 양궁 표적을 의미하기도 했습니다. 이는 고귀함, 목표, 리더십을 나타냅니다. 이곳의 문화 유물은 **주나라 후작 청동주 그릇(曾侯青銅器)**으로, 고귀한 잔치, 의식적인 음주, 엘리트 궁중 생활을 대표합니다.",
      "ja": "侯姓は、周王朝の王家吉家に由来し、「侯」（侯）という高貴な称号を姓として採用しました。この文字は古代には弓の的を意味していました。高貴さ、目標、リーダーシップを表します。その文化的工芸品は、**周王朝侯爵青銅器**であり、高貴な饗宴、儀式的な飲酒、エリート宮廷生活を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Hou ມີ​ກຳ​ເນີດ​ມາ​ຈາກ​ຄອບ​ຄົວ​ລາດ​ຊະ​ວົງ Ji ຂອງ​ລາ​ຊະ​ວົງ Zhou, ຜູ້​ທີ່​ໄດ້​ຮັບ​ເອົາ​ນາມ​ສະ​ກຸນ​ອັນ​ສູງ​ສົ່ງ​ຂອງ 'Marquis' (Hou) ເປັນ​ນາມ​ສະ​ກຸນ​ຂອງ​ເຂົາ​ເຈົ້າ. ລັກສະນະບູຮານຍັງຫມາຍເຖິງເປົ້າຫມາຍຍິງທະນູ. ມັນສະແດງເຖິງຄວາມສູງສົ່ງ, ຈຸດປະສົງ, ແລະຄວາມເປັນຜູ້ ນຳ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຮືອ​ໄວ​ຊະ​ວົງ Zhou Marquis Bronze Wine (曾侯青銅器)**, ເປັນ​ຕົວ​ແທນ​ຂອງ​ງານ​ລ້ຽງ​ທີ່​ສູງ​ສົ່ງ​, ການ​ດື່ມ​ໃນ​ພິ​ທີ​ກໍາ​, ແລະ​ຊີ​ວິດ​ສານ​ຊັ້ນ​ສູງ​.",
      "th": "นามสกุล Hou มาจากราชวงศ์ Ji ของราชวงศ์ Zhou ซึ่งใช้ตำแหน่งอันสูงส่งของ 'Marquis' (Hou) เป็นนามสกุลของพวกเขา ตัวละครในสมัยโบราณยังหมายถึงเป้าหมายยิงธนูด้วย แสดงถึงความสูงส่ง จุดมุ่งหมาย และความเป็นผู้นำ วัตถุทางวัฒนธรรมของที่นี่คือ **เรือสำริด Marquis ของราชวงศ์โจว (曾侯青銅器)** ซึ่งเป็นตัวแทนของงานเลี้ยงอันสูงส่ง การดื่มในพิธีกรรม และชีวิตในราชสำนักชั้นสูง",
      "ms": "Nama keluarga Hou berasal daripada keluarga diraja Ji dari Dinasti Zhou, yang menggunakan gelaran mulia 'Marquis' (Hou) sebagai nama keluarga mereka. Watak itu juga dahulunya bermaksud sasaran memanah. Ia mewakili bangsawan, matlamat, dan kepimpinan. Artifak budayanya ialah **Bejana Wain Gangsa Marquis Dinasti Zhou (曾侯青銅器)**, yang mewakili perayaan mulia, upacara minum minuman keras dan kehidupan mahkamah elit."
    }
  },
  {
    "character": "白",
    "pinyin": "Bái",
    "meaning": "White, pure, clear",
    "origin": "The Bai surname originated from Qin State aristocrats, descended from the legendary general Bai Qi. The character represents purity, light, and transparency. Historically associated with Bai Juyi, the Tang Dynasty poet whose simple, beautiful poems were understood by everyone. Its cultural artifact is the **Tang Dynasty Xing Ware White Porcelain Jugs (邢窯白瓷執壺)**, representing the pure white, jade-like clarity of early high-temperature porcelain.",
    "meanings": {
      "es": "Blanco, puro, claro",
      "pt-BR": "Branco, puro, claro",
      "de": "Weiß, rein, klar",
      "fr": "Blanc, pur, clair",
      "ru": "Белый, чистый, ясный",
      "ko": "흰색, 순수, 투명",
      "ja": "白、純粋、透明",
      "lo": "ຂາວ,ສະອາດ,ຊັດເຈນ",
      "th": "ขาวบริสุทธิ์ใส",
      "ms": "Putih, suci, jernih"
    },
    "origins": {
      "es": "El apellido Bai se originó en los aristócratas del estado de Qin, descendientes del legendario general Bai Qi. El personaje representa pureza, luz y transparencia. Históricamente asociado con Bai Juyi, el poeta de la dinastía Tang cuyos poemas simples y hermosos eran entendidos por todos. Su artefacto cultural son las **Jarras de porcelana blanca Xing Ware de la dinastía Tang (邢窯白瓷執壺)**, que representan la claridad blanca pura, similar al jade, de la porcelana temprana de alta temperatura.",
      "pt-BR": "O sobrenome Bai originou-se dos aristocratas do estado de Qin, descendentes do lendário general Bai Qi. O personagem representa pureza, luz e transparência. Historicamente associado a Bai Juyi, o poeta da Dinastia Tang cujos poemas simples e belos eram compreendidos por todos. Seu artefato cultural são os **Jarros de Porcelana Branca Xing Ware da Dinastia Tang (邢窯白瓷執壺)**, representando o branco puro e a clareza semelhante ao jade da antiga porcelana de alta temperatura.",
      "de": "Der Nachname Bai stammt von Aristokraten des Qin-Staates, die vom legendären General Bai Qi abstammen. Der Charakter steht für Reinheit, Licht und Transparenz. Historisch verbunden mit Bai Juyi, dem Dichter der Tang-Dynastie, dessen einfache, schöne Gedichte von jedem verstanden wurden. Sein kulturelles Artefakt sind die **Krüge aus weißem Xing-Ware-Porzellan der Tang-Dynastie (邢窯白瓷執壺)**, die die reinweiße, jadeartige Klarheit des frühen Hochtemperaturporzellans darstellen.",
      "fr": "Le nom de famille Bai provient des aristocrates de l'État de Qin, descendants du légendaire général Bai Qi. Le personnage représente la pureté, la lumière et la transparence. Historiquement associé à Bai Juyi, le poète de la dynastie Tang dont les poèmes simples et beaux étaient compris de tous. Son artefact culturel est les **cruches en porcelaine blanche Xing Ware de la dynastie Tang (邢窯白瓷執壺)**, représentant la clarté blanche pure, semblable à celle du jade, des premières porcelaines à haute température.",
      "ru": "Фамилия Бай произошла от аристократов государства Цинь, потомков легендарного генерала Бай Ци. Этот персонаж олицетворяет чистоту, свет и прозрачность. Исторически связан с Бай Цзюйи, поэтом династии Тан, чьи простые и красивые стихи были понятны каждому. Его культурным артефактом являются **Белые фарфоровые кувшины из посуды Син времен династии Тан (邢窯白瓷執壺)**, олицетворяющие чисто-белую, нефритовую прозрачность раннего высокотемпературного фарфора.",
      "ko": "백 성(白姓)은 전설적인 장군 백기(白絲)의 후손인 진(秦)나라 귀족에게서 유래했다. 캐릭터는 순수함, 빛, 투명함을 나타냅니다. 단순하고 아름다운 시를 모든 사람이 이해한 당나라 시인 백거이(Bai Juyi)와 역사적으로 관련이 있습니다. 문화유물은 **당나라 성자 백자 주전자(邢窯白瓷執壺)**로, 초기 고온 도자기의 순백색, 옥과 같은 투명함을 표현합니다.",
      "ja": "白姓は、伝説の将軍白起の子孫である秦国の貴族に由来します。この文字は純粋さ、光、透明性を表します。歴史的には、誰もが理解できるシンプルで美しい詩を残した唐時代の詩人、白居易と関連があります。その文化財は **唐代興窯白磁壺 (邢窯白瓷執壺)** で、初期の高温磁器の純白で翡翠のような透明度を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Bai ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ຊົນ​ຊັ້ນ​ສູງ​ຂອງ​ລັດ Qin​, ສືບ​ເຊື້ອ​ສາຍ​ຈາກ​ນາຍ​ພົນ Bai Qi​. ລັກສະນະສະແດງເຖິງຄວາມບໍລິສຸດ, ຄວາມສະຫວ່າງ, ແລະຄວາມໂປ່ງໃສ. ​ໃນ​ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ບ້າ​ຈູ​ຢີ, ນັກ​ກະວີ​ລາຊະວົງ​ຖາງ​ມີ​ບົດ​ກະວີ​ທີ່​ລຽບ​ງ່າຍ, ສວຍ​ງາມ​ໄດ້​ຮັບ​ຄວາມ​ເຂົ້າ​ໃຈ​ຂອງ​ທຸກ​ຄົນ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ມັນ​ແມ່ນ **​ເຄື່ອງ​ປັ້ນ​ດິນ​ເຜົາ Xing Ware White Porcelain Jugs (邢窯白瓷執壺)** ເຊິ່ງ​ເປັນ​ຕົວ​ແທນ​ໃຫ້​ຄວາມ​ແຈ່ມ​ແຈ້ງ​ທີ່​ເປັນ​ສີ​ຂາວ​ອັນ​ບໍລິສຸດ​ຂອງ​ເຄື່ອງ​ປັ້ນ​ດິນ​ເຜົາ​ທີ່​ມີ​ອຸນຫະພູມ​ສູງ​ໃນ​ຕົ້ນ​ປີ.",
      "th": "นามสกุลไป๋มาจากขุนนางของรัฐฉิน สืบเชื้อสายมาจากนายพลไป๋ฉีในตำนาน ตัวละครแสดงถึงความบริสุทธิ์ แสงสว่าง และความโปร่งใส กวีสมัยราชวงศ์ถังมีความเกี่ยวข้องกับ Bai Juyi ในอดีต ซึ่งทุกคนเข้าใจบทกวีที่เรียบง่ายและสวยงาม สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **เหยือกพอร์ซเลนสีขาวของราชวงศ์ถังซิงแวร์ (邢窯白瓷執壺)** ซึ่งเป็นตัวแทนของสีขาวบริสุทธิ์ที่ใสเหมือนหยกของเครื่องเคลือบที่มีอุณหภูมิสูงในยุคแรกๆ",
      "ms": "Nama keluarga Bai berasal daripada bangsawan Negeri Qin, keturunan jeneral legenda Bai Qi. Watak mewakili kesucian, cahaya, dan ketelusan. Dari segi sejarah dikaitkan dengan Bai Juyi, penyair Dinasti Tang yang puisinya yang ringkas dan indah difahami oleh semua orang. Artifak budayanya ialah **Jag Porselin Putih Dinasti Tang Xing Ware (邢窯白瓷執壺)**, mewakili kejernihan putih tulen seperti jed porselin awal suhu tinggi."
    }
  },
  {
    "character": "崔",
    "pinyin": "Cuī",
    "meaning": "Towering mountain, peak",
    "origin": "The Cui surname originated from the royal Jiang clan of the State of Qi, where a prince was granted the fief of Cui (towering mountain). The character depicts a bird on top of a mountain, representing perspective, heights, and stability. Historically associated with Cui Hao, the Tang poet who wrote the famous poem 'Yellow Crane Tower.' Its cultural artifact is the **Tang Dynasty Three-color Glazed Ceramic Mountains (三彩山子)**, representing majestic peaks and Daoist mountain spirituality.",
    "meanings": {
      "es": "Montaña imponente, pico",
      "pt-BR": "Montanha imponente, pico",
      "de": "Hoch aufragender Berg, Gipfel",
      "fr": "Montagne imposante, sommet",
      "ru": "Возвышающаяся гора, вершина",
      "ko": "우뚝 솟은 산, 봉우리",
      "ja": "そびえ立つ山、頂上",
      "lo": "ພູສູງ, ສູງ",
      "th": "ภูเขาสูงตระหง่านยอดเขา",
      "ms": "Gunung yang menjulang tinggi, puncak"
    },
    "origins": {
      "es": "El apellido Cui se originó en el clan real Jiang del estado de Qi, donde a un príncipe se le concedió el feudo de Cui (montaña imponente). El personaje representa un pájaro en la cima de una montaña, lo que representa la perspectiva, las alturas y la estabilidad. Históricamente asociado con Cui Hao, el poeta Tang que escribió el famoso poema \"Torre de la Grulla Amarilla\". Su artefacto cultural son las **Montañas de cerámica vidriada de tres colores de la dinastía Tang (三彩山子)**, que representan picos majestuosos y la espiritualidad montañosa taoísta.",
      "pt-BR": "O sobrenome Cui originou-se do clã real Jiang do estado de Qi, onde um príncipe recebeu o feudo de Cui (montanha imponente). O personagem retrata um pássaro no topo de uma montanha, representando perspectiva, altura e estabilidade. Historicamente associado a Cui Hao, o poeta Tang que escreveu o famoso poema 'Yellow Crane Tower'. Seu artefato cultural são as **Montanhas de Cerâmica Vitrificada de Três Cores da Dinastia Tang (三彩山子)**, representando picos majestosos e a espiritualidade taoísta da montanha.",
      "de": "Der Nachname Cui stammt aus dem königlichen Jiang-Clan des Staates Qi, wo einem Prinzen das Lehen Cui (hoch aufragender Berg) verliehen wurde. Die Figur stellt einen Vogel auf einem Berg dar und repräsentiert Perspektive, Höhe und Stabilität. Historisch gesehen mit Cui Hao verbunden, dem Tang-Dichter, der das berühmte Gedicht „Yellow Crane Tower“ schrieb. Sein kulturelles Artefakt sind die **Dreifarbig glasierten Keramikberge (三彩山子)** aus der Tang-Dynastie, die majestätische Gipfel und daoistische Bergspiritualität repräsentieren.",
      "fr": "Le nom de famille Cui provient du clan royal Jiang de l'État de Qi, où un prince reçut le fief de Cui (montagne imposante). Le personnage représente un oiseau au sommet d'une montagne, représentant la perspective, les hauteurs et la stabilité. Historiquement associé à Cui Hao, le poète Tang qui a écrit le célèbre poème « Yellow Crane Tower ». Son artefact culturel est les **Montagnes en céramique émaillée tricolore de la dynastie Tang (三彩山子)**, représentant des sommets majestueux et la spiritualité des montagnes taoïstes.",
      "ru": "Фамилия Цуй произошла от королевского клана Цзян в штате Ци, где принцу был пожалован феодальный титул Цуй (высокая гора). Персонаж изображает птицу на вершине горы, олицетворяющую перспективу, высоту и стабильность. Исторически связан с Цуй Хао, танским поэтом, написавшим знаменитое стихотворение «Башня желтого журавля». Его культурным артефактом являются **Трехцветные глазурованные керамические горы династии Тан (三彩山子)**, олицетворяющие величественные вершины и даосскую горную духовность.",
      "ko": "추이(Cui) 성은 제(齊)나라 왕족 강씨(江族)에서 유래되었으며, 그곳의 왕자는 추이(우뚝 솟은 산)의 봉토를 받았습니다. 이 캐릭터는 산 꼭대기에 있는 새를 묘사하며 원근감, 높이, 안정성을 나타냅니다. 역사적으로 유명한 시 '황학탑'을 쓴 당나라 시인 최하오(Cui Hao)와 관련이 있습니다. 그 문화 유물은 장엄한 봉우리와 도교 산의 정신을 대표하는 **당나라 삼색유도자산(三彩山子)**입니다.",
      "ja": "崔の姓は斉国の江氏族に由来しており、そこでは王子が崔（そびえ立つ山）の領土を与えられました。このキャラクターは山の頂上に鳥を描いており、遠近感、高さ、安定性を表しています。有名な詩「黄鶴楼」を書いた唐の詩人、崔昊と歴史的にゆかりがあります。その文化財は **唐時代の三彩山子 (三彩山子)** で、雄大な山々や道教の山の精神性を表しています。",
      "lo": "ນາມສະກຸນ Cui ມີ​ກຳ​ເນີດ​ມາ​ຈາກ​ລາຊະວົງ Jiang ຂອງ​ລັດ Qi, ​ເຊິ່ງ​ເຈົ້າ​ຊາຍ​ຄົນ​ໜຶ່ງ​ໄດ້​ຮັບ​ການ​ມອບ​ສິດ​ໃຫ້​ເຈົ້າ​ຊີວິດ Cui (ພູ​ທີ່​ຍາວ​ຢຽດ). ຕົວລະຄອນດັ່ງກ່າວພັນລະນາເຖິງນົກຊະນິດໜຶ່ງຢູ່ເທິງພູ, ສະແດງທັດສະນະ, ຄວາມສູງ, ແລະຄວາມໝັ້ນຄົງ. ກ່ຽວ​ກັບ​ປະຫວັດສາດ​ກັບ Cui Hao, ນັກ​ກະວີ Tang ທີ່​ໄດ້​ຂຽນ​ບົດ​ກະວີ​ທີ່​ມີ​ຊື່​ສຽງ 'ຫໍ​ເຄນ​ເຫຼືອງ'. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາຊະວົງ Tang ພູ Ceramic Glazed ສາມ​ສີ (三彩山子)**, ຕາງ​ໃຫ້​ສູງ​ສຸດ​ທີ່​ສວຍ​ງາມ​ແລະ​ຈິດ​ວິນ​ຍານ Daoist ພູ​ເຂົາ.",
      "th": "นามสกุล Cui มีต้นกำเนิดมาจากราชวงศ์ Jiang ของรัฐ Qi ซึ่งเจ้าชายได้รับมอบศักดินาของ Cui (ภูเขาสูงตระหง่าน) ตัวละครพรรณนาถึงนกบนยอดเขา แสดงถึงมุมมอง ความสูง และความมั่นคง มีความเกี่ยวข้องกับ Cui Hao ในอดีต กวี Tang ผู้เขียนบทกวีชื่อดัง 'Yellow Crane Tower' สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **เทือกเขาเซรามิกเคลือบสามสีสมัยราชวงศ์ถัง (三彩山子)** ซึ่งเป็นตัวแทนของยอดเขาอันงดงามและจิตวิญญาณของภูเขา Daoist",
      "ms": "Nama keluarga Cui berasal dari puak Jiang diraja Negeri Qi, di mana seorang putera raja telah diberikan pergunungan Cui (gunung yang menjulang tinggi). Watak itu menggambarkan burung di atas gunung, mewakili perspektif, ketinggian dan kestabilan. Dari segi sejarah dikaitkan dengan Cui Hao, penyair Tang yang menulis puisi terkenal 'Menara Kren Kuning.' Artifak kebudayaannya ialah **Gunung Seramik Kaca Tiga Warna Dinasti Tang (三彩山子)**, yang mewakili puncak yang megah dan kerohanian gunung Taois."
    }
  },
  {
    "character": "康",
    "pinyin": "Kāng",
    "meaning": "Health, peace, abundance",
    "origin": "The Kang surname originated from the royal Ji family of the Zhou Dynasty, granted to Kang Shu (Duke of Kang), who was praised for his peaceful governance. Kang represents health, prosperity, and peace. Historically associated with Kang Youwei, the Qing dynasty philosopher and political reformer. Its cultural artifact is the **Han Dynasty Bronze Mirrors with Inscriptions of Health and Peace (漢代五銖神獸鏡)**, representing the cultural desire for wellness.",
    "meanings": {
      "es": "Salud, paz, abundancia.",
      "pt-BR": "Saúde, paz, abundância",
      "de": "Gesundheit, Frieden, Fülle",
      "fr": "Santé, paix, abondance",
      "ru": "Здоровья, мира, изобилия",
      "ko": "건강, 평화, 풍요",
      "ja": "健康、平和、豊かさ",
      "lo": "ສຸຂະພາບ, ຄວາມສະຫງົບ, ຄວາມອຸດົມສົມບູນ",
      "th": "สุขภาพความสงบสุขความอุดมสมบูรณ์",
      "ms": "Kesihatan, kedamaian, kelimpahan"
    },
    "origins": {
      "es": "El apellido Kang se originó en la familia real Ji de la dinastía Zhou, otorgado a Kang Shu (duque de Kang), quien fue elogiado por su gobierno pacífico. Kang representa salud, prosperidad y paz. Históricamente asociado con Kang Youwei, el filósofo y reformador político de la dinastía Qing. Su artefacto cultural son los **Espejos de bronce de la dinastía Han con inscripciones de salud y paz (漢代五銖神獸鏡)**, que representan el deseo cultural de bienestar.",
      "pt-BR": "O sobrenome Kang originou-se da família real Ji da Dinastia Zhou, concedido a Kang Shu (Duque de Kang), que foi elogiado por seu governo pacífico. Kang representa saúde, prosperidade e paz. Historicamente associado a Kang Youwei, o filósofo e reformador político da dinastia Qing. Seu artefato cultural são os **Espelhos de Bronze da Dinastia Han com Inscrições de Saúde e Paz (漢代五銖神獸鏡)**, representando o desejo cultural de bem-estar.",
      "de": "Der Familienname Kang stammt aus der königlichen Ji-Familie der Zhou-Dynastie und wurde Kang Shu (Herzog von Kang) verliehen, der für seine friedliche Regierungsführung gelobt wurde. Kang steht für Gesundheit, Wohlstand und Frieden. Historisch gesehen mit Kang Youwei verbunden, dem Philosophen und politischen Reformer der Qing-Dynastie. Sein kulturelles Artefakt sind die **Bronzespiegel der Han-Dynastie mit Inschriften von Gesundheit und Frieden (漢代五銖神獸鏡)**, die den kulturellen Wunsch nach Wohlbefinden repräsentieren.",
      "fr": "Le nom de famille Kang provient de la famille royale Ji de la dynastie Zhou, accordé à Kang Shu (duc de Kang), qui a été félicité pour sa gouvernance pacifique. Kang représente la santé, la prospérité et la paix. Historiquement associé à Kang Youwei, philosophe et réformateur politique de la dynastie Qing. Son artefact culturel est les **Miroirs en bronze de la dynastie Han avec inscriptions de santé et de paix (漢代五銖神獸鏡)**, représentant le désir culturel de bien-être.",
      "ru": "Фамилия Кан произошла от королевской семьи Цзи династии Чжоу, пожалованной Кан Шу (герцогу Канга), которого хвалили за его мирное управление. Канг представляет здоровье, процветание и мир. Исторически связан с Кан Ювэем, философом и политическим реформатором династии Цин. Его культурным артефактом являются **Бронзовые зеркала династии Хань с надписями здоровья и мира (漢代五銖神獸鏡)**, символизирующие культурное стремление к здоровью.",
      "ko": "강씨(康姓)는 주(周)나라 왕실 계씨(桂氏)에서 유래되었으며, 평화로운 통치로 칭찬을 받은 강공(康皇)에게 하사되었다. 강은 건강, 번영, 평화를 상징합니다. 역사적으로 청나라 철학자이자 정치 개혁가인 강유웨이(Kang Youwei)와 관련이 있습니다. 문화유물은 건강과 평화를 비문 한나라 청동거울(한대오류銖신종鏡)**로, 웰빙에 대한 문화적 열망을 표현합니다.",
      "ja": "康の姓は、周王朝の王吉家に由来し、平和な統治を称賛された康叔（康公）に与えられました。カンは健康、繁栄、平和を表します。清朝の哲学者で政治改革者である康有為と歴史的に関係がある。その文化的工芸品は、健康と平和の銘文が入った漢代五銖神獸鏡（漢代五銖神獸鏡）**で、健康への文化的欲求を表しています。",
      "lo": "ນາມສະກຸນ Kang ມີ​ຕົ້ນ​ກຳເນີດ​ມາ​ຈາກ​ລາຊະວົງ Ji ຂອງ​ລາຊະວົງ Zhou, ມອບ​ໃຫ້ Kang Shu (Duke of Kang), ຜູ້​ທີ່​ໄດ້​ຮັບ​ການ​ຍ້ອງຍໍ​ໃນ​ການ​ປົກຄອງ​ທີ່​ສະຫງົບ​ສຸກ. Kang ເປັນຕົວແທນຂອງສຸຂະພາບ, ຄວາມຈະເລີນຮຸ່ງເຮືອງ, ແລະສັນຕິພາບ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Kang Youwei, ນັກ​ປັດຊະຍາ​ລາຊະວົງ​ຊິງ​ແລະ​ນັກ​ປະຕິ​ຮູບ​ດ້ານ​ການ​ເມືອງ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ບ່ອນ​ແລກ​ປ່ຽນ​ຄວາມ​ສໍາ​ເລັດ​ຮູບ Han Dynasty ມີ​ຈາ​ລຶກ​ສຸ​ຂະ​ພາບ​ແລະ​ສັນ​ຕິ​ພາບ (漢代五銖神獸鏡​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ປາ​ຖະ​ຫນາ​ວັດ​ທະ​ນະ​ທໍາ​ສໍາ​ລັບ​ສຸ​ຂະ​ພາບ​.",
      "th": "นามสกุลคังมีต้นกำเนิดมาจากราชวงศ์จีแห่งราชวงศ์โจว ซึ่งมอบให้กับคังซู (ดยุคแห่งคัง) ผู้ได้รับการยกย่องในการปกครองอย่างสันติ คัง หมายถึง สุขภาพ ความเจริญรุ่งเรือง และความสงบสุข มีความเกี่ยวข้องทางประวัติศาสตร์กับ Kang Youwei นักปรัชญาแห่งราชวงศ์ชิงและนักปฏิรูปการเมือง ศิลปวัตถุทางวัฒนธรรมคือ **กระจกสำริดสมัยราชวงศ์ฮั่นพร้อมจารึกสุขภาพและสันติภาพ (漢代五銖神獸鏡)** ซึ่งแสดงถึงความปรารถนาทางวัฒนธรรมเพื่อสุขภาพที่ดี",
      "ms": "Nama keluarga Kang berasal daripada keluarga diraja Ji dari Dinasti Zhou, diberikan kepada Kang Shu (Adipati Kang), yang dipuji kerana pemerintahannya yang aman. Kang mewakili kesihatan, kemakmuran dan keamanan. Dari segi sejarah dikaitkan dengan Kang Youwei, ahli falsafah dan pembaharu politik dinasti Qing. Artifak budayanya ialah **Cermin Gangsa Dinasti Han dengan Inskripsi Kesihatan dan Keamanan (漢代五銖神獸鏡)**, mewakili keinginan budaya untuk kesejahteraan."
    }
  },
  {
    "character": "汪",
    "pinyin": "Wāng",
    "meaning": "Vast ocean, body of water",
    "origin": "The Wang (with water radical) surname originated from the State of Lu during the Spring and Autumn period, where a prince was granted a fief named Wang. The character represents a vast expanse of water, deep wisdom, and magnanimity. Historically associated with Wang Shiduo, a Qing dynasty scholar. Its cultural artifact is the **Southern Song Dynasty Jingdezhen Qingbai Water Vases (景德鎮青白瓷水注)**, representing watery purity and porcelain elegance.",
    "meanings": {
      "es": "Vasto océano, cuerpo de agua",
      "pt-BR": "Vasto oceano, corpo de água",
      "de": "Riesiger Ozean, Gewässer",
      "fr": "Vaste océan, plan d'eau",
      "ru": "Огромный океан, водоем",
      "ko": "광활한 바다, 물의 몸",
      "ja": "広大な海、水域",
      "lo": "ມະຫາສະຫມຸດທີ່ກວ້າງຂວາງ, ຮ່າງກາຍຂອງນ້ໍາ",
      "th": "มหาสมุทรอันกว้างใหญ่แหล่งน้ำ",
      "ms": "Lautan yang luas, badan air"
    },
    "origins": {
      "es": "El apellido Wang (con radical de agua) se originó en el estado de Lu durante el período de primavera y otoño, donde a un príncipe se le concedió un feudo llamado Wang. El personaje representa una vasta extensión de agua, profunda sabiduría y magnanimidad. Históricamente asociado con Wang Shiduo, un erudito de la dinastía Qing. Su artefacto cultural son los **Jarrones de agua Jingdezhen Qingbai de la dinastía Song del Sur (景德鎮青白瓷水注)**, que representan la pureza del agua y la elegancia de la porcelana.",
      "pt-BR": "O sobrenome Wang (com radical água) originou-se do estado de Lu durante o período da primavera e outono, onde um príncipe recebeu um feudo chamado Wang. O personagem representa uma vasta extensão de água, profunda sabedoria e magnanimidade. Historicamente associado a Wang Shiduo, um estudioso da dinastia Qing. Seu artefato cultural são os **Vasos de Água Jingdezhen Qingbai da Dinastia Song do Sul (景德鎮青白瓷水注)**, representando a pureza aquosa e a elegância da porcelana.",
      "de": "Der Nachname Wang (mit Wasserrest) stammt aus dem Bundesstaat Lu während der Frühlings- und Herbstperiode, wo einem Prinzen ein Lehen namens Wang gewährt wurde. Der Charakter repräsentiert eine riesige Wasserfläche, tiefe Weisheit und Großmut. Historisch gesehen mit Wang Shiduo verbunden, einem Gelehrten aus der Qing-Dynastie. Sein kulturelles Artefakt sind die **Jingdezhen-Qingbai-Wasservasen der südlichen Song-Dynastie (景德鎮青白瓷水注)**, die wässrige Reinheit und Porzellaneleganz repräsentieren.",
      "fr": "Le nom de famille Wang (avec radical eau) est originaire de l'État de Lu pendant la période des printemps et des automnes, où un prince reçut un fief nommé Wang. Le personnage représente une vaste étendue d’eau, une profonde sagesse et une magnanimité. Historiquement associé à Wang Shiduo, un érudit de la dynastie Qing. Son artefact culturel est les **Vases à eau Jingdezhen Qingbai de la dynastie des Song du Sud (景德鎮青白瓷水注)**, représentant la pureté de l'eau et l'élégance de la porcelaine.",
      "ru": "Фамилия Ван (с водным радикалом) возникла в штате Лу в период весны и осени, где принцу было пожаловано феодальное владение по имени Ван. Персонаж олицетворяет обширные водные просторы, глубокую мудрость и великодушие. Исторически связан с Ван Шидуо, ученым династии Цин. Его культурным артефактом являются **Вазы для воды Цзиндэчжэнь Цинбай из династии Южная Сун (景德鎮青白瓷水注)**, олицетворяющие водную чистоту и фарфоровую элегантность.",
      "ko": "왕성(王姓)은 춘추시대 노(魯)나라 태자에게 왕(王)이라는 봉토를 주었기 때문에 유래한 성이다. 캐릭터는 광활한 물, 깊은 지혜, 관대함을 나타냅니다. 역사적으로 청나라 학자인 왕스다와 관련이 있다. 이곳의 문화 유물은 **남송 왕조 경덕진 청백수 꽃병(景德鎮青白瓷水注)**으로 물의 순수함과 도자기의 우아함을 상징합니다.",
      "ja": "王（部首が水）の姓は、春秋時代に魯の国に由来し、そこで王子に王という名前の領土が与えられました。この文字は、広大な水、深い知恵、寛大さを表しています。清代の学者、王士多と歴史的に交流がある。その文化的工芸品は **南宋時代の景徳鎮青白水瓶 (景德鎮青白瓷水注)** で、水のような純粋さと磁器の優雅さを表しています。",
      "lo": "ນາມສະກຸນ Wang (ທີ່ມີຮາກນ້ໍາ) ມາຈາກລັດ Lu ໃນລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ, ບ່ອນທີ່ເຈົ້າຊາຍໄດ້ຮັບອະນຸຍາດໃຫ້ fief ຊື່ Wang. ຕົວລະຄອນສະແດງເຖິງຄວາມກວ້າງໃຫຍ່ຂອງນ້ໍາ, ປັນຍາອັນເລິກເຊິ່ງ, ແລະຄວາມສະຫງ່າງາມ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Wang Shiduo, ນັກວິຊາການຂອງລາຊະວົງ Qing. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** ລາຊະວົງ​ຊົ້ງ​ໃຕ້ Jingdezhen Qingbai Water Vases (景德鎮青白瓷水注​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ບໍ​ລິ​ສຸດ​ນ​້​ໍ​າ​ແລະ​ຄວາມ​ສະຫງ່າ​ງາມ porcelain​.",
      "th": "นามสกุลหวัง (มีรากศัพท์น้ำ) มีต้นกำเนิดมาจากรัฐหลู่ในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งเจ้าชายได้รับศักดินาชื่อหวาง ตัวละครนี้เป็นตัวแทนของผืนน้ำที่กว้างใหญ่ สติปัญญาอันล้ำลึก และความเอื้อเฟื้อเผื่อแผ่ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Wang Shiduo นักวิชาการสมัยราชวงศ์ชิง สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **แจกันน้ำจิงเต๋อเจิ้น ชิงไป๋ ราชวงศ์ซ่งใต้ (景德鎮青白瓷水注)** ซึ่งแสดงถึงความบริสุทธิ์ของน้ำและความสง่างามของเครื่องลายคราม",
      "ms": "Nama keluarga Wang (dengan radikal air) berasal dari Negeri Lu semasa tempoh Musim Bunga dan Musim Gugur, di mana seorang putera raja telah diberikan sebuah pergunungan bernama Wang. Watak itu mewakili hamparan air yang luas, kebijaksanaan yang mendalam, dan kemurahan hati. Dari segi sejarah dikaitkan dengan Wang Shiduo, seorang ulama dinasti Qing. Artifak budayanya ialah **Pasu Air Jingdezhen Qingbai Dinasti Song Selatan (景德鎮青白瓷水注)**, mewakili kesucian berair dan keanggunan porselin."
    }
  },
  {
    "character": "孟",
    "pinyin": "Mèng",
    "meaning": "First, eldest; beginning",
    "origin": "The Meng surname originated from the State of Lu during the Zhou Dynasty. It represents the eldest child or new beginnings. Historically associated with Mencius (Meng Ke), the second most important Confucian philosopher who advocated that human nature is fundamentally good. Its cultural artifact is the **Rubbings of Mencius Temple Stone Steles (孟子廟碑拓片)**, representing the propagation of Confucian ethical philosophy and the goodness of humanity.",
    "meanings": {
      "es": "Primero, el mayor; comienzo",
      "pt-BR": "Primeiro, o mais velho; começo",
      "de": "Erstens der Älteste; Anfang",
      "fr": "D’abord, l’aîné ; début",
      "ru": "Во-первых, старший; начало",
      "ko": "첫째, 장남; 시작",
      "ja": "まず長男。始まり",
      "lo": "ຫນ້າທໍາອິດ, elest; ເລີ່ມຕົ້ນ",
      "th": "อันดับแรก พี่คนโต; จุดเริ่มต้น",
      "ms": "Pertama, sulung; permulaan"
    },
    "origins": {
      "es": "El apellido Meng se originó en el estado de Lu durante la dinastía Zhou. Representa al hijo mayor o nuevos comienzos. Históricamente asociado con Mencio (Meng Ke), el segundo filósofo confuciano más importante que defendía que la naturaleza humana es fundamentalmente buena. Su artefacto cultural son los **Calcos de las estelas de piedra del templo de Mencio (孟子廟碑拓片)**, que representan la propagación de la filosofía ética confuciana y la bondad de la humanidad.",
      "pt-BR": "O sobrenome Meng originou-se do estado de Lu durante a dinastia Zhou. Representa o filho mais velho ou novos começos. Historicamente associado a Mencius (Meng Ke), o segundo filósofo confucionista mais importante que defendeu que a natureza humana é fundamentalmente boa. Seu artefato cultural são as **Esfregões das Estelas de Pedra do Templo de Mencius (孟子廟碑拓片)**, representando a propagação da filosofia ética confucionista e a bondade da humanidade.",
      "de": "Der Nachname Meng stammt aus dem Bundesstaat Lu während der Zhou-Dynastie. Es repräsentiert das älteste Kind oder den Neuanfang. Historisch gesehen mit Mencius (Meng Ke) verbunden, dem zweitwichtigsten konfuzianischen Philosophen, der dafür plädierte, dass die menschliche Natur grundsätzlich gut sei. Sein kulturelles Artefakt sind die **Rubbings of Mencius Temple Stone Steles (孟子廟碑拓片)**, die die Verbreitung der konfuzianischen Ethikphilosophie und der Güte der Menschheit darstellen.",
      "fr": "Le nom de famille Meng est originaire de l'État de Lu pendant la dynastie Zhou. Il représente l'aîné des enfants ou un nouveau départ. Historiquement associé à Mencius (Meng Ke), le deuxième philosophe confucéen le plus important qui affirmait que la nature humaine est fondamentalement bonne. Son artefact culturel est les **Frottages des stèles de pierre du temple Mencius (孟子廟碑拓片)**, représentant la propagation de la philosophie éthique confucéenne et la bonté de l'humanité.",
      "ru": "Фамилия Мэн возникла из штата Лу во времена династии Чжоу. Он представляет старшего ребенка или новые начинания. Исторически связан с Мэн-цзы (Мэн Кэ), вторым по важности конфуцианским философом, который утверждал, что человеческая природа в своей основе хороша. Его культурным артефактом являются **Отпечатки каменных стел храма Мэн-цзы (孟子廟碑拓片)**, символизирующие распространение конфуцианской этической философии и доброты человечества.",
      "ko": "맹(孟)성씨는 주(周)나라 때 노(魯)나라에서 유래한 성이다. 장남이나 새로운 시작을 나타냅니다. 역사적으로 인간의 본성은 근본적으로 선하다고 주장한 두 번째로 중요한 유교 철학자인 맹자(맹가)와 관련이 있습니다. 문화유물은 유교윤리철학의 전파와 인류의 선함을 상징하는 **孟子廟碑拓文**입니다.",
      "ja": "孟姓は周王朝の魯の国に由来します。それは長子または新しい始まりを表します。人間の本性は基本的に善であると主張した 2 番目に重要な儒教哲学者、孟子 (孟可) と歴史的に関連しています。その文化的遺物は**孟子廟碑拓片**であり、儒教の倫理哲学の普及と人間性の善性を表しています。",
      "lo": "ນາມສະກຸນ Meng ມາຈາກລັດ Lu ໃນລາຊະວົງ Zhou. ມັນເປັນຕົວແທນຂອງລູກໃຫຍ່ຫຼືການເລີ່ມຕົ້ນໃຫມ່. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Mencius (Meng Ke), ນັກປັດຊະຍາຂອງຂົງຈື້ທີ່ມີຄວາມສໍາຄັນອັນດັບສອງທີ່ສະຫນັບສະຫນູນວ່າທໍາມະຊາດຂອງມະນຸດແມ່ນພື້ນຖານທີ່ດີ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** Rubbings ຂອງ Mencius ວັດ Stone Steles (孟子廟碑拓片​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ຂະ​ຫຍາຍ​ພັນ​ຂອງ​ປັດ​ຊະ​ຍາ​ຈັນ​ຍາ​ບັນ​ຂົງ​ຈື້​ແລະ​ຄວາມ​ດີ​ຂອງ​ມະ​ນຸດ​.",
      "th": "นามสกุลเม้งมีต้นกำเนิดมาจากรัฐหลู่ในสมัยราชวงศ์โจว มันแสดงถึงลูกคนโตหรือการเริ่มต้นใหม่ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Mencius (Meng Ke) นักปรัชญาขงจื๊อที่สำคัญที่สุดอันดับสองที่สนับสนุนว่าธรรมชาติของมนุษย์เป็นสิ่งที่ดีโดยพื้นฐาน ศิลปวัตถุทางวัฒนธรรมคือ **Rubbings of Mencius Temple Stone Steles (孟子廟碑拓本)** ซึ่งแสดงถึงการเผยแพร่ปรัชญาจริยธรรมของขงจื๊อและความดีงามของมนุษยชาติ",
      "ms": "Nama keluarga Meng berasal dari Negeri Lu semasa Dinasti Zhou. Ia mewakili anak sulung atau permulaan baru. Dari segi sejarah dikaitkan dengan Mencius (Meng Ke), ahli falsafah Confucian kedua terpenting yang menganjurkan bahawa sifat manusia pada asasnya adalah baik. Artifak budayanya ialah **Gesekan Batu Kuil Mencius Steles (孟子廟碑拓片)**, mewakili penyebaran falsafah etika Konfusian dan kebaikan manusia."
    }
  },
  {
    "character": "龙",
    "pinyin": "Lóng",
    "meaning": "Dragon; imperial",
    "origin": "The Long surname originated from Huanlong, an ancient mythological figure who was said to train dragons for the emperor during the Xia Dynasty. The dragon is the ultimate symbol of strength, water, rain, and cosmic harmony in China. Its cultural artifact is the **Hongshan Culture Jade Dragon (紅山文化玉豬龍)**, dating back 5,000 years, representing the earliest origins of dragon worship and jade craftsmanship.",
    "meanings": {
      "es": "Dragón; imperial",
      "pt-BR": "Dragão; imperial",
      "de": "Drachen; kaiserlich",
      "fr": "Dragon; impérial",
      "ru": "Дракон; имперский",
      "ko": "용; 장엄한",
      "ja": "ドラゴン;インペリアル",
      "lo": "ມັງກອນ; ຈັກກະພັດ",
      "th": "มังกร; จักรวรรดิ",
      "ms": "Naga; empayar"
    },
    "origins": {
      "es": "El apellido Long se originó en Huanlong, una antigua figura mitológica que se decía que entrenaba dragones para el emperador durante la dinastía Xia. El dragón es el máximo símbolo de fuerza, agua, lluvia y armonía cósmica en China. Su artefacto cultural es el **Dragón de Jade de la Cultura Hongshan (紅山文化玉豬龍)**, que data de hace 5.000 años y representa los orígenes más antiguos del culto al dragón y la artesanía del jade.",
      "pt-BR": "O sobrenome Long originou-se de Huanlong, uma antiga figura mitológica que supostamente treinava dragões para o imperador durante a Dinastia Xia. O dragão é o símbolo máximo de força, água, chuva e harmonia cósmica na China. Seu artefato cultural é o **Dragão de Jade da Cultura Hongshan (紅山文化玉豬龍)**, que remonta a 5.000 anos, representando as primeiras origens da adoração do dragão e do artesanato em jade.",
      "de": "Der Nachname Long stammt von Huanlong, einer antiken mythologischen Figur, die während der Xia-Dynastie Drachen für den Kaiser trainierte. Der Drache ist in China das ultimative Symbol für Stärke, Wasser, Regen und kosmische Harmonie. Sein kulturelles Artefakt ist der **Hongshan Culture Jade Dragon (紅山文化玉豬龍)**, der 5.000 Jahre alt ist und die frühesten Ursprünge der Drachenverehrung und des Jadehandwerks darstellt.",
      "fr": "Le nom de famille Long provient de Huanlong, une ancienne figure mythologique qui entraînait des dragons pour l'empereur pendant la dynastie Xia. Le dragon est le symbole ultime de la force, de l’eau, de la pluie et de l’harmonie cosmique en Chine. Son artefact culturel est le **Dragon de jade de la culture Hongshan (紅山文化玉豬龍)**, datant de 5 000 ans, représentant les premières origines du culte du dragon et de l'artisanat du jade.",
      "ru": "Фамилия Лун произошла от Хуанлуна, древнего мифологического персонажа, который, как говорили, дрессировал драконов для императора во времена династии Ся. Дракон — главный символ силы, воды, дождя и космической гармонии в Китае. Его культурным артефактом является **Нефритовый дракон культуры Хуншань (紅山文化玉豬龍)**, датируемый 5000 лет назад и представляющий самые ранние истоки поклонения дракону и нефритового мастерства.",
      "ko": "장성(長姓)은 하(夏)나라 때 황제를 위해 용을 훈련시켰다고 전해지는 고대 신화 속 인물 환룡(Huanlong)에서 유래했다. 용은 중국에서 힘, 물, 비, 우주 조화의 궁극적인 상징입니다. 이곳의 문화 유물은 **홍산문화옥룡(紅山文化玉豬龍)**으로, 5,000년 전으로 거슬러 올라가며, 용 숭배와 옥 공예의 최초 기원을 대표합니다.",
      "ja": "Long という姓は、夏王朝時代に皇帝のためにドラゴンを訓練したと言われている古代神話の人物、Huanlong に由来します。龍は中国における強さ、水、雨、そして宇宙の調和の究極の象徴です。その文化的工芸品は **紅山文化玉豬龍** で、その起源は 5,000 年前に遡り、龍崇拝と翡翠工芸の最古の起源を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ​ລອງ​ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ Huanlong, ນິ​ທານ​ນິ​ທານ​ເກົ່າ​ແກ່​ທີ່​ເວົ້າ​ວ່າ​ຝຶກ​ຝົນ​ມັງ​ກອນ​ໃຫ້​ຈັກ​ກະ​ພັດ​ໃນ​ສະ​ໄຫມ​ລາ​ຊະ​ວົງ Xia. ມັງກອນແມ່ນສັນຍາລັກສູງສຸດຂອງຄວາມເຂັ້ມແຂງ, ນ້ໍາ, ຝົນ, ແລະຄວາມກົມກຽວຂອງ cosmic ໃນປະເທດຈີນ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ວັດ​ທະ​ນະ​ທໍາ Hongshan Jade Dragon (紅山文化玉豬龍)**, ມີ​ມາ​ແຕ່ 5,000 ປີ, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຕົ້ນ​ກໍາ​ເນີດ​ຕົ້ນ​ກໍາ​ເນີດ​ຂອງ​ການ​ໄຫວ້​ມັງ​ກອນ​ແລະ​ເຄື່ອງ​ຫັດ​ຖະ​ກໍາ jade.",
      "th": "นามสกุลยาวมีต้นกำเนิดมาจาก Huanlong ซึ่งเป็นบุคคลในตำนานโบราณที่ได้รับการกล่าวขานว่าฝึกมังกรให้กับจักรพรรดิในสมัยราชวงศ์เซี่ย มังกรเป็นสัญลักษณ์สูงสุดของความแข็งแกร่ง น้ำ ฝน และความกลมกลืนของจักรวาลในประเทศจีน สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **มังกรหยกวัฒนธรรมหงซาน (紅山文化玉豬龍)** ที่มีอายุย้อนกลับไป 5,000 ปี ซึ่งแสดงถึงต้นกำเนิดที่เก่าแก่ที่สุดของการบูชามังกรและงานฝีมือหยก",
      "ms": "Nama keluarga Long berasal dari Huanlong, seorang tokoh mitologi kuno yang dikatakan melatih naga untuk maharaja semasa Dinasti Xia. Naga adalah simbol utama kekuatan, air, hujan, dan keharmonian kosmik di China. Artifak budayanya ialah **Hongshan Culture Jade Dragon (紅山文化玉豬龍)**, sejak 5,000 tahun lalu, mewakili asal-usul terawal penyembahan naga dan ketukangan jed."
    }
  },
  {
    "character": "秦",
    "pinyin": "Qín",
    "meaning": "Qin (dynasty name); harvest",
    "origin": "The Qin surname originates from the State of Qin, which unified China and founded the Qin Dynasty (221–206 BC) under Emperor Qin Shi Huang. It represents agricultural abundance (harvest) and imperial unity. Historically associated with Qin Liangyu, a female military general of the Ming Dynasty. Its cultural artifact is the **Terracotta Army Bronzes and Chariots (兵馬俑青銅兵器)**, representing military technology, discipline, and imperial organization.",
    "meanings": {
      "es": "Qin (nombre de la dinastía); cosecha",
      "pt-BR": "Qin (nome da dinastia); colheita",
      "de": "Qin (Name der Dynastie); Ernte",
      "fr": "Qin (nom de la dynastie) ; récolte",
      "ru": "Цинь (имя династии); урожай",
      "ko": "진(秦)(왕조 이름); 수확하다",
      "ja": "秦（王朝名）。収穫",
      "lo": "Qin (ຊື່ລາຊະວົງ); ການເກັບກ່ຽວ",
      "th": "ฉิน (ชื่อราชวงศ์); เก็บเกี่ยว",
      "ms": "Qin (nama dinasti); menuai"
    },
    "origins": {
      "es": "El apellido Qin se origina en el Estado de Qin, que unificó China y fundó la dinastía Qin (221-206 a. C.) bajo el emperador Qin Shi Huang. Representa la abundancia agrícola (cosecha) y la unidad imperial. Históricamente asociado con Qin Liangyu, una general militar de la dinastía Ming. Su artefacto cultural son los **bronces y carros del ejército de terracota (兵馬俑青銅兵器)**, que representan la tecnología militar, la disciplina y la organización imperial.",
      "pt-BR": "O sobrenome Qin se origina do Estado de Qin, que unificou a China e fundou a Dinastia Qin (221–206 aC) sob o imperador Qin Shi Huang. Representa abundância agrícola (colheita) e unidade imperial. Historicamente associado a Qin Liangyu, uma general militar da Dinastia Ming. Seu artefato cultural são os **Bronze e Carruagens do Exército de Terracota (兵馬俑青銅兵器)**, representando tecnologia militar, disciplina e organização imperial.",
      "de": "Der Nachname Qin stammt aus dem Staat Qin, der China vereinte und die Qin-Dynastie (221–206 v. Chr.) unter Kaiser Qin Shi Huang gründete. Es repräsentiert landwirtschaftlichen Überfluss (Ernte) und imperiale Einheit. Historisch gesehen mit Qin Liangyu verbunden, einer weiblichen Militärgeneralin der Ming-Dynastie. Sein kulturelles Artefakt sind die **Bronzen und Streitwagen der Terrakotta-Armee (兵馬俑青銅兵器)**, die militärische Technologie, Disziplin und imperiale Organisation repräsentieren.",
      "fr": "Le nom de famille Qin provient de l'État de Qin, qui a unifié la Chine et fondé la dynastie Qin (221-206 avant JC) sous l'empereur Qin Shi Huang. Il représente l'abondance agricole (récolte) et l'unité impériale. Historiquement associé à Qin Liangyu, une femme générale militaire de la dynastie Ming. Son artefact culturel est les **Bronzes et chars de l'armée en terre cuite (兵馬俑青銅兵器)**, représentant la technologie militaire, la discipline et l'organisation impériale.",
      "ru": "Фамилия Цинь происходит от государства Цинь, которое объединило Китай и основало династию Цинь (221–206 до н.э.) при императоре Цинь Шихуанди. Он символизирует сельскохозяйственное изобилие (урожай) и имперское единство. Исторически связан с Цинь Лянъюй, женщиной-военным генералом династии Мин. Его культурным артефактом являются **Бронзы и колесницы Терракотовой армии (兵馬俑青銅兵器)**, олицетворяющие военные технологии, дисциплину и имперскую организацию.",
      "ko": "진 성(秦姓)은 중국을 통일하고 진시황제 아래 진나라(기원전 221~206년)를 세운 진나라에서 유래했다. 농업의 풍요(수확)와 제국의 단결을 상징합니다. 역사적으로 명나라의 여군 장군 진량위(秦梁玉)와 관련이 있다. 그 문화 유물은 군사 기술, 규율 및 제국 조직을 대표하는 **병마용 청동 및 전차(兵oma俑青銅兵器)**입니다.",
      "ja": "秦の姓は、中国を統一し、秦の始皇帝の治世で秦王朝 (紀元前 221 ～ 206 年) を設立した秦国に由来します。農業の豊かさ（収穫）と帝国の統一を表しています。歴史的には、明代の女性将軍、秦良玉と関係があります。その文化財は **兵馬俑青銅戦車** で、軍事技術、規律、帝国組織を表しています。",
      "lo": "ນາມສະກຸນ Qin ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ລັດ Qin ຊຶ່ງ​ເປັນ​ເອກະ​ພາບ​ຂອງ​ຈີນ ແລະ​ໄດ້​ສ້າງ​ຕັ້ງ​ລາຊະວົງ Qin (221-206 ກ່ອນ​ຄ. ມັນສະແດງເຖິງຄວາມອຸດົມສົມບູນທາງດ້ານກະສິກໍາ (ການເກັບກ່ຽວ) ແລະຄວາມສາມັກຄີຂອງຈັກກະພັດ. ມີ​ການ​ພົວພັນ​ທາງ​ປະຫວັດສາດ​ກັບ Qin Liangyu, ນາຍ​ພົນ​ທະຫານ​ຍິງ​ຂອງ​ລາຊະວົງ​ໝິງ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ກອງ​ທັບ Terracotta Bronzes ແລະ Chariots (兵馬俑青銅兵器)**, ເປັນ​ຕົວ​ແທນ​ຂອງ​ເຕັກ​ໂນ​ໂລ​ຊີ​ການ​ທະ​ຫານ, ລະ​ບຽບ​ວິ​ໄນ, ແລະ​ອົງ​ການ​ຈັກ​ກະ​ພັດ.",
      "th": "นามสกุลฉินมีต้นกำเนิดมาจากรัฐฉิน ซึ่งรวมจีนเป็นหนึ่งเดียวและก่อตั้งราชวงศ์ฉิน (221–206 ปีก่อนคริสตกาล) ภายใต้จักรพรรดิฉินซีฮ่องเต้ แสดงถึงความอุดมสมบูรณ์ทางการเกษตร (การเก็บเกี่ยว) และความสามัคคีของจักรวรรดิ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Qin Liangyu แม่ทัพหญิงแห่งราชวงศ์หมิง วัตถุทางวัฒนธรรมที่จัดแสดงคือ **เครื่องสำริดและรถม้าศึกของกองทัพดินเผา (兵馬俑青銅兵器)** ซึ่งเป็นตัวแทนของเทคโนโลยีทางการทหาร ระเบียบวินัย และการจัดระเบียบของจักรวรรดิ",
      "ms": "Nama keluarga Qin berasal dari Negeri Qin, yang menyatukan China dan mengasaskan Dinasti Qin (221–206 SM) di bawah Maharaja Qin Shi Huang. Ia mewakili kelimpahan pertanian (penuaian) dan perpaduan empayar. Dari segi sejarah dikaitkan dengan Qin Liangyu, seorang jeneral tentera wanita Dinasti Ming. Artifak budayanya ialah **Gangsa dan Kereta Tentera Terracotta (兵馬俑青銅兵器)**, yang mewakili teknologi ketenteraan, disiplin dan organisasi empayar."
    }
  },
  {
    "character": "阎",
    "pinyin": "Yán",
    "meaning": "Gate of a village; street",
    "origin": "The Yan surname originated from the royal Ji family of the Zhou Dynasty, granted to a prince who ruled a fief near the village gate (Yan). The character represents communities, entryways, and local governance. Historically associated with Yan Liben, the master court painter of the Tang Dynasty. Its cultural artifact is the **Tang Dynasty Painting 'Emperor Taizong Receiving the Tibetan Envoy' (步辇图)**, created by Yan Liben, representing diplomacy and classical court painting.",
    "meanings": {
      "es": "Puerta de un pueblo; calle",
      "pt-BR": "Portão de uma aldeia; rua",
      "de": "Tor eines Dorfes; Straße",
      "fr": "Porte d'un village ; rue",
      "ru": "Ворота деревни; улица",
      "ko": "마을의 문; 거리",
      "ja": "村の門。通り",
      "lo": "ປະຕູບ້ານ; ຖະໜົນ",
      "th": "ประตูหมู่บ้าน ถนน",
      "ms": "Pintu sebuah kampung; jalan"
    },
    "origins": {
      "es": "El apellido Yan se originó en la familia real Ji de la dinastía Zhou, otorgado a un príncipe que gobernaba un feudo cerca de la puerta de la aldea (Yan). El personaje representa comunidades, entradas y gobernanza local. Históricamente asociado con Yan Liben, el maestro pintor de la corte de la dinastía Tang. Su artefacto cultural es la **Pintura de la dinastía Tang 'El emperador Taizong recibe al enviado tibetano' (步辇图)**, creada por Yan Liben, que representa la diplomacia y la pintura clásica de la corte.",
      "pt-BR": "O sobrenome Yan originou-se da família real Ji da Dinastia Zhou, concedido a um príncipe que governava um feudo próximo ao portão da vila (Yan). O personagem representa comunidades, entradas e governança local. Historicamente associado a Yan Liben, o mestre pintor da dinastia Tang. Seu artefato cultural é a **Pintura da Dinastia Tang 'Imperador Taizong Recebendo o Enviado Tibetano' (步辇图)**, criada por Yan Liben, representando a diplomacia e a pintura clássica da corte.",
      "de": "Der Nachname Yan stammt aus der königlichen Ji-Familie der Zhou-Dynastie und wurde einem Prinzen verliehen, der ein Lehen in der Nähe des Dorftors (Yan) regierte. Der Charakter repräsentiert Gemeinschaften, Eingänge und lokale Regierungsführung. Historisch gesehen mit Yan Liben verbunden, dem Meister-Hofmaler der Tang-Dynastie. Sein kulturelles Artefakt ist das von Yan Liben geschaffene Gemälde „Kaiser Taizong empfängt den tibetischen Gesandten“ (步辇图) aus der Tang-Dynastie, das Diplomatie und klassische Hofmalerei darstellt.",
      "fr": "Le nom de famille Yan provient de la famille royale Ji de la dynastie Zhou, accordé à un prince qui dirigeait un fief près de la porte du village (Yan). Le personnage représente les communautés, les entrées et la gouvernance locale. Historiquement associé à Yan Liben, le maître peintre de la cour de la dynastie Tang. Son artefact culturel est la **Peinture de la dynastie Tang « L'empereur Taizong recevant l'envoyé tibétain » (步辇图)**, créée par Yan Liben, représentant la diplomatie et la peinture de cour classique.",
      "ru": "Фамилия Ян произошла от королевской семьи Цзи династии Чжоу и была пожалована принцу, который правил феодальным владением возле деревенских ворот (Янь). Персонаж представляет сообщества, подъезды и местное самоуправление. Исторически связан с Яном Либэнем, главным придворным художником династии Тан. Его культурным артефактом является **Картина династии Тан «Император Тайцзун принимает тибетского посланника» (步辇图)**, созданная Яном Либэнем и представляющая дипломатию и классическую придворную живопись.",
      "ko": "연(燕)이라는 성은 주(周)나라 왕실 지씨(旧氏)에서 유래되었으며, 마을 문(옌) 근처의 봉토를 다스린 왕자에게 하사되었습니다. 캐릭터는 커뮤니티, 출입구, 지역 거버넌스를 나타냅니다. 역사적으로 당나라의 궁정화가인 안리번(関私文)과 관련이 있다. 문화유물은 당나라 그림 '티베트 사절을 받는 태종'(步辇图)**입니다. 이 작품은 외교와 고전 궁중 회화를 대표하는 Yan Liben이 제작한 것입니다.",
      "ja": "燕の姓は、周王朝の王家吉家に由来し、村の門（燕）の近くの領地を統治する王子に与えられました。このキャラクターはコミュニティ、玄関、地方統治を表しています。歴史的には、唐時代の宮廷画家の巨匠、燕立本とのつながりが深い。その文化的遺物は、ヤン・リーベンによって制作された**唐時代の絵画「チベット使節を迎える太宗皇帝」(步辇图)**であり、外交と古典的な宮廷絵画を表しています。",
      "lo": "ນາມສະກຸນ Yan ມີ​ກຳ​ເນີດ​ມາ​ຈາກ​ລາຊະວົງ Ji ຂອງ​ລາຊະວົງ​ໂຈ່​ວ, ມອບ​ໃຫ້​ເຈົ້າ​ຊາຍ​ຜູ້​ໜຶ່ງ​ປົກຄອງ​ຕົນ​ເອງ​ຢູ່​ໃກ້​ປະຕູ​ບ້ານ (Yan). ລັກສະນະດັ່ງກ່າວເປັນຕົວແທນຂອງຊຸມຊົນ, ເສັ້ນທາງເຂົ້າ, ແລະການປົກຄອງທ້ອງຖິ່ນ. ມີ​ການ​ພົວ​ພັນ​ທາງ​ດ້ານ​ປະ​ຫວັດ​ສາດ​ກັບ Yan Liben, ຈິດ​ຕະ​ນາ​ການ​ປະ​ຊາ​ຊົນ​ຂອງ​ລາ​ຊະ​ວົງ Tang. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ແຕ້ມ​ຮູບ​ລາ​ຊະ​ວົງ​ຖາງ 'Emperor Taizong ໄດ້​ຮັບ​ທູດ​ທິ​ເບດ​' (步辇图​) **​, ສ້າງ​ໂດຍ Yan Liben​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ທູດ​ແລະ​ຮູບ​ແຕ້ມ​ສານ​ຄລາ​ສ​ສິກ​.",
      "th": "นามสกุลหยานมีต้นกำเนิดมาจากราชวงศ์จีแห่งราชวงศ์โจว ซึ่งมอบให้กับเจ้าชายที่ปกครองศักดินาใกล้ประตูหมู่บ้าน (หยาน) ตัวละครเป็นตัวแทนของชุมชน ทางเข้า และการปกครองท้องถิ่น มีความเกี่ยวข้องทางประวัติศาสตร์กับ Yan Liben จิตรกรในราชสำนักแห่งราชวงศ์ถัง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภาพวาดสมัยราชวงศ์ถัง 'จักรพรรดิไท่จงรับทูตทิเบต' (步辇上)** สร้างสรรค์โดยหยาน ลี่เปิน ซึ่งแสดงถึงการทูตและภาพวาดในราชสำนักคลาสสิก",
      "ms": "Nama keluarga Yan berasal daripada keluarga diraja Ji dari Dinasti Zhou, diberikan kepada seorang putera raja yang memerintah sebuah pergunungan berhampiran pintu gerbang kampung (Yan). Watak mewakili komuniti, pintu masuk dan tadbir urus tempatan. Dari segi sejarah dikaitkan dengan Yan Liben, pelukis mahkamah induk Dinasti Tang. Artifak budayanya ialah **Lukisan Dinasti Tang 'Maharaja Taizong Menerima Utusan Tibet' (步辇图)**, yang dicipta oleh Yan Liben, mewakili lukisan diplomasi dan mahkamah klasik."
    }
  },
  {
    "character": "薛",
    "pinyin": "Xuē",
    "meaning": "Artemisia herb; ancient State of Xue",
    "origin": "The Xue surname originated from the ancient State of Xue, founded by Xi Zhong, a legendary minister during the Xia Dynasty who invented the horse carriage. It represents innovation, motion, and heritage. Historically associated with Xue Tao, a female poet of the Tang Dynasty. Its cultural artifact is the **Han Dynasty Stone Reliefs showing Horse Carriages (漢代畫像石車馬圖)**, honoring the invention of transport by the Xue ancestors.",
    "meanings": {
      "es": "Hierba artemisia; antiguo estado de Xue",
      "pt-BR": "Erva Artemísia; antigo estado de Xue",
      "de": "Artemisia-Kraut; antiken Bundesstaat Xue",
      "fr": "Herbe d'armoise; ancien État de Xue",
      "ru": "трава полыни; древнее государство Сюэ",
      "ko": "쑥약초; 고대 Xue 주",
      "ja": "ヨモギのハーブ。古代シュエ州",
      "lo": "ພືດສະຫມຸນໄພ Artemisia; ລັດບູຮານ Xue",
      "th": "สมุนไพรอาร์เทมิเซีย; รัฐโบราณ Xue",
      "ms": "Herba Artemisia; Negeri Xue purba"
    },
    "origins": {
      "es": "El apellido Xue se originó en el antiguo Estado de Xue, fundado por Xi Zhong, un ministro legendario durante la dinastía Xia que inventó el carruaje de caballos. Representa innovación, movimiento y herencia. Históricamente asociado con Xue Tao, una poeta de la dinastía Tang. Su artefacto cultural son los **Relieves de piedra de la dinastía Han que muestran carruajes de caballos (漢代畫像石車馬圖)**, en honor a la invención del transporte por parte de los antepasados ​​Xue.",
      "pt-BR": "O sobrenome Xue originou-se do antigo estado de Xue, fundado por Xi Zhong, um ministro lendário durante a Dinastia Xia que inventou a carruagem. Representa inovação, movimento e herança. Historicamente associado a Xue Tao, uma poetisa da Dinastia Tang. Seu artefato cultural são os **Relevos de Pedra da Dinastia Han mostrando Carruagens de Cavalos (漢代畫像石車馬圖)**, homenageando a invenção do transporte pelos ancestrais Xue.",
      "de": "Der Nachname Xue stammt aus dem alten Bundesstaat Xue, der von Xi Zhong gegründet wurde, einem legendären Minister während der Xia-Dynastie, der die Pferdekutsche erfand. Es steht für Innovation, Bewegung und Erbe. Historisch gesehen mit Xue Tao verbunden, einer Dichterin der Tang-Dynastie. Sein kulturelles Artefakt sind die **Steinreliefs aus der Han-Dynastie, die Pferdekutschen (漢代畫像石車馬圖)** zeigen und die Erfindung des Transportwesens durch die Xue-Vorfahren ehren.",
      "fr": "Le nom de famille Xue est originaire de l'ancien État de Xue, fondé par Xi Zhong, un ministre légendaire de la dynastie Xia qui a inventé la calèche. Il représente l’innovation, le mouvement et le patrimoine. Historiquement associé à Xue Tao, une poète de la dynastie Tang. Son artefact culturel est les **reliefs en pierre de la dynastie Han montrant des calèches (漢代畫像石車馬圖)**, honorant l'invention du transport par les ancêtres Xue.",
      "ru": "Фамилия Сюэ произошла от древнего государства Сюэ, основанного Си Чжуном, легендарным министром династии Ся, который изобрел конную повозку. Он представляет собой инновации, движение и наследие. Исторически связан с Сюэ Тао, поэтессой династии Тан. Его культурным артефактом являются **Каменные рельефы династии Хань с изображением конных повозок (漢代畫像石車馬圖)**, посвященные изобретению транспорта предками Сюэ.",
      "ko": "Xue 성은 마차를 발명한 Xia 왕조의 전설적인 장관 Xi Zhong이 세운 고대 Xue 국가에서 유래되었습니다. 이는 혁신, 모션, 유산을 나타냅니다. 역사적으로 당나라의 여시인 설도와 관련이 있다. 이곳의 문화 유물은 Xue 조상의 운송 수단 발명을 기념하는 **말 마차를 보여주는 한 왕조 석조 부조(한대畫상석車마圖)**입니다.",
      "ja": "Xueの姓は、馬車を発明した夏王朝の伝説的な大臣、Xi Zhongによって設立された古代のXue州に由来します。それは革新、運動、そして伝統を表しています。歴史的には唐の時代の女性詩人、薛濤と関係がありました。その文化的遺物は、薛の祖先による交通手段の発明を称える **漢代の馬車を示す石碑 (漢代高画質石車馬圖)** です。",
      "lo": "ນາມສະກຸນ Xue ມີ​ຕົ້ນ​ກຳເນີດ​ມາ​ຈາກ​ລັດ Xue ບູຮານ, ສ້າງ​ຕັ້ງ​ຂຶ້ນ​ໂດຍ Xi Zhong, ລັດຖະມົນຕີ​ທີ່​ມີ​ຊື່​ສຽງ​ໃນ​ສະ​ໄໝ​ລາຊະວົງ Xia ທີ່​ປະດິດ​ສ້າງ​ລົດ​ມ້າ. ມັນສະແດງເຖິງການປະດິດສ້າງ, ການເຄື່ອນໄຫວ, ແລະມໍລະດົກ. ປະຫວັດສາດ​ກ່ຽວ​ກັບ​ນາງ Xue Tao, ນັກ​ກະວີ​ຍິງ​ຂອງ​ລາຊະວົງ​ຖາງ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ບັນ​ເທົາ​ທຸກ​ດ້ວຍ​ຫີນ​ລາ​ຊະ​ວົງ Han ສະ​ແດງ​ໃຫ້​ເຫັນ​ລົດ​ມ້າ (漢代畫像石車馬圖)**, ​ເປັນ​ກຽດ​ການ​ປະດິດ​ສ້າງ​ຂອງ​ການ​ຂົນ​ສົ່ງ​ໂດຍ​ບັນ​ພະ​ບຸ​ລຸດ Xue​.",
      "th": "นามสกุล Xue มาจากรัฐ Xue โบราณ ก่อตั้งโดย Xi Zhong ซึ่งเป็นรัฐมนตรีในตำนานในสมัยราชวงศ์ Xia ผู้คิดค้นรถม้า แสดงถึงนวัตกรรม การเคลื่อนไหว และมรดก มีความเกี่ยวข้องทางประวัติศาสตร์กับ Xue Tao กวีหญิงแห่งราชวงศ์ถัง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภาพนูนหินสมัยราชวงศ์ฮั่นที่แสดงรถม้า (漢代畫本石車馬圖)** เพื่อเป็นเกียรติแก่การประดิษฐ์การขนส่งโดยบรรพบุรุษ Xue",
      "ms": "Nama keluarga Xue berasal dari Negeri Xue purba, yang diasaskan oleh Xi Zhong, seorang menteri legenda semasa Dinasti Xia yang mencipta kereta kuda. Ia mewakili inovasi, gerakan dan warisan. Dari segi sejarah dikaitkan dengan Xue Tao, seorang penyair wanita Dinasti Tang. Artifak budayanya ialah **Relief Batu Dinasti Han yang menunjukkan Kereta Kuda (漢代畫像石車馬圖)**, menghormati ciptaan pengangkutan oleh nenek moyang Xue."
    }
  },
  {
    "character": "尹",
    "pinyin": "Yǐn",
    "meaning": "To rule, govern, administrator",
    "origin": "The Yin surname originated from the official title of prime ministers and administrative directors during the Shang and Zhou Dynasties. The character depicts a hand holding a scepter of authority, representing governance, justice, and order. Historically associated with Yin Jifu, a Zhou general. Its cultural artifact is the **Zhou Dynasty Bronze Ding Vessel with Administrative Inscriptions (西周大克鼎)**, representing the rule of law and court order.",
    "meanings": {
      "es": "Gobernar, gobernar, administrador",
      "pt-BR": "Governar, governar, administrador",
      "de": "Herrschen, regieren, verwalten",
      "fr": "Gouverner, gouverner, administrer",
      "ru": "Править, управлять, администратор",
      "ko": "다스리다, 통치하다, 행정하다",
      "ja": "統治する、統治する、管理者",
      "lo": "ປົກຄອງ, ປົກຄອງ, ປົກຄອງ",
      "th": "เพื่อปกครอง, ปกครอง, ผู้ดูแลระบบ",
      "ms": "Untuk memerintah, mentadbir, pentadbir"
    },
    "origins": {
      "es": "El apellido Yin se originó en el título oficial de primeros ministros y directores administrativos durante las dinastías Shang y Zhou. El personaje representa una mano sosteniendo un cetro de autoridad, que representa el gobierno, la justicia y el orden. Históricamente asociado con Yin Jifu, un general de Zhou. Su artefacto cultural es el **Vaso Ding de Bronce con Inscripciones Administrativas de la Dinastía Zhou (西周大克鼎)**, que representa el estado de derecho y el orden judicial.",
      "pt-BR": "O sobrenome Yin originou-se do título oficial de primeiros-ministros e diretores administrativos durante as dinastias Shang e Zhou. O personagem retrata uma mão segurando um cetro de autoridade, representando governança, justiça e ordem. Historicamente associado a Yin Jifu, um general Zhou. Seu artefato cultural é o **Vaso Ding de Bronze da Dinastia Zhou com Inscrições Administrativas (西周大克鼎)**, representando o estado de direito e a ordem judicial.",
      "de": "Der Nachname Yin entstand aus den offiziellen Titeln der Premierminister und Verwaltungsdirektoren während der Shang- und Zhou-Dynastien. Die Figur stellt eine Hand dar, die ein Zepter der Autorität hält und Herrschaft, Gerechtigkeit und Ordnung repräsentiert. Historisch gesehen mit Yin Jifu, einem Zhou-General, verbunden. Sein kulturelles Artefakt ist das **Bronze-Ding-Gefäß aus der Zhou-Dynastie mit Verwaltungsinschriften (西周大克鼎)**, das die Rechtsstaatlichkeit und die Gerichtsordnung repräsentiert.",
      "fr": "Le nom de famille Yin provient du titre officiel des premiers ministres et des directeurs administratifs des dynasties Shang et Zhou. Le personnage représente une main tenant un sceptre d'autorité, représentant la gouvernance, la justice et l'ordre. Historiquement associé à Yin Jifu, un général Zhou. Son artefact culturel est le **Vaisseau Ding en bronze de la dynastie Zhou avec inscriptions administratives (西周大克鼎)**, représentant l'état de droit et l'ordre judiciaire.",
      "ru": "Фамилия Инь произошла от официального титула премьер-министров и административных директоров во времена династий Шан и Чжоу. Персонаж изображает руку, держащую скипетр власти, олицетворяющий управление, справедливость и порядок. Исторически связан с Инь Цзифу, генералом Чжоу. Его культурным артефактом является **Бронзовый сосуд Дин династии Чжоу с административными надписями (西周大克鼎)**, олицетворяющий верховенство закона и судебный порядок.",
      "ko": "은(陰) 성은 상(商)나라와 주(周)나라 시대의 총리와 행정관의 공식 명칭에서 유래되었습니다. 이 캐릭터는 통치, 정의, 질서를 상징하는 권위의 홀을 들고 있는 손을 묘사합니다. 역사적으로 Zhou 장군 Yin Jifu와 관련이 있습니다. 이곳의 문화 유물은 법치와 법원 명령을 상징하는 **주나라 행정 비문이 있는 청동 정 그릇(西周大克鼎)**입니다.",
      "ja": "殷の姓は、殷や周の時代の首相や行政長官の官職に由来します。このキャラクターは、統治、正義、秩序を表す権威の笏を持った手を描いています。歴史的には周の将軍、殷季福と関係がある。その文化財は、法の支配と裁判所の秩序を表す **周王朝の行政銘文付き青銅鼎容器 (西周大克鼎)** です。",
      "lo": "ນາມສະກຸນ Yin ມາຈາກນາມທີ່ເປັນທາງການຂອງນາຍົກລັດຖະມົນຕີ ແລະ ຜູ້ບໍລິຫານໃນສະໄໝລາຊະວົງຊາງ ແລະ ໂຈວ. ຕົວລະຄອນສະແດງເຖິງມືທີ່ຖື scepter ຂອງສິດອໍານາດ, ເປັນຕົວແທນຂອງການປົກຄອງ, ຄວາມຍຸດຕິທໍາ, ແລະຄໍາສັ່ງ. ມີຄວາມສໍາພັນທາງປະຫວັດສາດກັບ Yin Jifu, ນາຍພົນ Zhou. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາຊະວົງ Zhou ເຮືອ Bronze Ding ມີ inscriptions ບໍລິຫານ (西周大克鼎)**, ເປັນຕົວແທນຂອງລະບຽບກົດຫມາຍແລະຄໍາສັ່ງຂອງສານ.",
      "th": "นามสกุลหยินมาจากตำแหน่งอย่างเป็นทางการของนายกรัฐมนตรีและผู้อำนวยการบริหารในสมัยราชวงศ์ซางและโจว ตัวละครแสดงถึงมือที่ถือคทาแห่งอำนาจ ซึ่งเป็นตัวแทนของการปกครอง ความยุติธรรม และความเป็นระเบียบเรียบร้อย มีความเกี่ยวข้องทางประวัติศาสตร์กับ Yin Jifu นายพล Zhou วัตถุทางวัฒนธรรมของมันคือ **เรือสำริด Ding ของราชวงศ์โจวพร้อมจารึกฝ่ายบริหาร (西周大克鼎)** ซึ่งเป็นตัวแทนของหลักนิติธรรมและคำสั่งศาล",
      "ms": "Nama keluarga Yin berasal daripada gelaran rasmi perdana menteri dan pengarah pentadbiran semasa Dinasti Shang dan Zhou. Watak itu menggambarkan tangan memegang tongkat kuasa, mewakili pemerintahan, keadilan, dan ketertiban. Dari segi sejarah dikaitkan dengan Yin Jifu, seorang jeneral Zhou. Artifak budayanya ialah **Kapal Ding Gangsa Dinasti Zhou dengan Inskripsi Pentadbiran (西周大克鼎)**, mewakili kedaulatan undang-undang dan perintah mahkamah."
    }
  },
  {
    "character": "万",
    "pinyin": "Wàn",
    "meaning": "Ten thousand; infinity",
    "origin": "The Wan surname originated from the State of Jin during the Spring and Autumn period, where a noble adopted the surname after receiving a fief that supported ten thousand soldiers. It represents vast wealth, infinity, and scale. Historically associated with Wan Baochang, a Sui Dynasty musician. Its cultural artifact is the **Han Dynasty Gilded Bronze Lamp (長信宮燈)**, representing light, warmth, and the eternal continuity of life.",
    "meanings": {
      "es": "Diez mil; infinidad",
      "pt-BR": "Dez mil; infinidade",
      "de": "Zehntausend; Unendlichkeit",
      "fr": "Dix mille; infini",
      "ru": "Десять тысяч; бесконечность",
      "ko": "만; 무한대",
      "ja": "万;無限大",
      "lo": "ສິບພັນ; ບໍ່ມີຂອບເຂດ",
      "th": "หมื่น; อนันต์",
      "ms": "Sepuluh ribu; infiniti"
    },
    "origins": {
      "es": "El apellido Wan se originó en el estado de Jin durante el período de primavera y otoño, donde un noble adoptó el apellido después de recibir un feudo que sustentaba a diez mil soldados. Representa una gran riqueza, infinito y escala. Históricamente asociado con Wan Baochang, un músico de la dinastía Sui. Su artefacto cultural es la **Lámpara de Bronce Dorado de la Dinastía Han (長信宮燈)**, que representa la luz, la calidez y la continuidad eterna de la vida.",
      "pt-BR": "O sobrenome Wan originou-se no estado de Jin durante o período da primavera e outono, onde um nobre adotou o sobrenome após receber um feudo que sustentava dez mil soldados. Representa vasta riqueza, infinito e escala. Historicamente associado a Wan Baochang, um músico da Dinastia Sui. Seu artefato cultural é a **Lâmpada de Bronze Dourado da Dinastia Han (長信宮燈)**, representando luz, calor e a continuidade eterna da vida.",
      "de": "Der Nachname Wan entstand im Frühling und Herbst im Bundesstaat Jin, wo ein Adliger den Nachnamen annahm, nachdem er ein Lehen erhalten hatte, das zehntausend Soldaten unterstützte. Es repräsentiert enormen Reichtum, Unendlichkeit und Ausmaß. Historisch gesehen mit Wan Baochang verbunden, einem Musiker aus der Sui-Dynastie. Ihr kulturelles Artefakt ist die **Lampe aus vergoldeter Bronze der Han-Dynastie (長信宮燈)**, die Licht, Wärme und die ewige Kontinuität des Lebens symbolisiert.",
      "fr": "Le nom de famille Wan est originaire de l'État de Jin au cours de la période des printemps et des automnes, où un noble a adopté ce nom de famille après avoir reçu un fief pouvant soutenir dix mille soldats. Il représente une immense richesse, l’infini et l’échelle. Historiquement associé à Wan Baochang, un musicien de la dynastie Sui. Son artefact culturel est la **Lampe en bronze doré de la dynastie Han (長信宮燈)**, représentant la lumière, la chaleur et la continuité éternelle de la vie.",
      "ru": "Фамилия Ван возникла в штате Цзинь в период весны и осени, когда дворянин принял эту фамилию после того, как получил феодальное владение, поддерживающее десять тысяч солдат. Он символизирует огромное богатство, бесконечность и масштаб. Исторически связан с Ван Баочаном, музыкантом династии Суй. Его культурным артефактом является **Позолоченная бронзовая лампа династии Хань (長信宮燈)**, олицетворяющая свет, тепло и вечную непрерывность жизни.",
      "ko": "만씨(萬氏)는 춘추시대 진(晉)나라에서 유래되었는데, 귀족이 만 명의 군사를 부양하는 봉토를 받아 성씨를 따왔다. 이는 막대한 부와 무한함, 규모를 나타냅니다. 역사적으로 수나라 음악가인 만보창(Wan Baochang)과 관련이 있습니다. 문화재는 빛, 따뜻함, 생명의 영원한 연속성을 상징하는 **한나라 금동등(長信궁燈)**입니다.",
      "ja": "万姓は春秋時代の晋に由来し、貴族が1万人の兵士を支援する領地を与えられた後にその姓を採用した。 It represents vast wealth, infinity, and scale.隋時代の音楽家、万宝昌と歴史的に関わりがある。その文化的工芸品は **漢代金銅ランプ (長信宮燈)** で、光、暖かさ、生命の永遠の継続を表しています。",
      "lo": "ນາມສະກຸນ Wan ແມ່ນມາຈາກລັດ Jin ໃນຊ່ວງລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ, ບ່ອນທີ່ມີກຽດສັກສີໄດ້ຮັບຮອງເອົານາມສະກຸນຫລັງຈາກໄດ້ຮັບ fief ທີ່ສະຫນັບສະຫນູນທະຫານສິບພັນຄົນ. ມັນສະແດງເຖິງຄວາມຮັ່ງມີອັນໃຫຍ່ຫຼວງ, ບໍ່ມີຂອບເຂດ, ແລະຂະຫນາດ. ມີ​ການ​ພົວ​ພັນ​ທາງ​ປະ​ຫວັດ​ສາດ​ກັບ Wan Baochang, ນັກ​ດົນ​ຕີ​ລາ​ຊະ​ວົງ Sui. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ຕົນ​ແມ່ນ **​ໂຄມ​ໄຟ​ທອງ​ສຳ​ເລັດ​ໃນ​ສະ​ໄໝ​ລາຊະ​ວົງ​ຮັນ (長信宮燈)** ຊຶ່ງ​ເປັນ​ການ​ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ສະ​ຫວ່າງ, ຄວາມ​ອົບ​ອຸ່ນ, ແລະ​ຄວາມ​ຄົງ​ຕົວ​ນິ​ລັນ​ດອນ​ຂອງ​ຊີ​ວິດ.",
      "th": "นามสกุลว่านมีต้นกำเนิดมาจากรัฐจินในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งขุนนางได้ใช้นามสกุลนี้หลังจากได้รับศักดินาที่สนับสนุนทหารหมื่นคน แสดงถึงความมั่งคั่ง ไม่มีที่สิ้นสุด และขนาดอันกว้างใหญ่ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Wan Baochang นักดนตรีสมัยราชวงศ์ซุย ศิลปวัตถุทางวัฒนธรรมคือ **ตะเกียงทองแดงปิดทองสมัยราชวงศ์ฮั่น (長信宮燈)** ซึ่งเป็นตัวแทนของแสงสว่าง ความอบอุ่น และความต่อเนื่องชั่วนิรันดร์ของชีวิต",
      "ms": "Nama keluarga Wan berasal dari Negeri Jin semasa tempoh Musim Bunga dan Musim Gugur, di mana seorang bangsawan menggunakan nama keluarga selepas menerima sebuah pergunungan yang menyokong sepuluh ribu askar. Ia mewakili kekayaan yang luas, infiniti, dan skala. Dari segi sejarah dikaitkan dengan Wan Baochang, seorang ahli muzik Dinasti Sui. Artifak budayanya ialah **Lampu Gangsa Sepuh Dinasti Han (長信宮燈)**, yang mewakili cahaya, kehangatan dan kesinambungan kehidupan yang kekal."
    }
  },
  {
    "character": "段",
    "pinyin": "Duàn",
    "meaning": "Section, paragraph; to forge metal",
    "origin": "The Duan surname originated from the State of Zheng during the Spring and Autumn period, where Gongshu Duan (a prince) adopted it. In ancient times, the character also refers to forging metal. It represents structure, precision, and craftsmanship. Historically associated with the ruling family of the Dali Kingdom in Yunnan. Its cultural artifact is the **Dali Kingdom Gilded Bronze Guanyin Statues (大理國金銅觀音像)**, representing southern Buddhist art and metal casting.",
    "meanings": {
      "es": "Sección, párrafo; forjar metal",
      "pt-BR": "Seção, parágrafo; forjar metal",
      "de": "Abschnitt, Absatz; Metall schmieden",
      "fr": "Section, paragraphe ; forger du métal",
      "ru": "Раздел, параграф; ковать металл",
      "ko": "섹션, 단락; 금속을 단조하다",
      "ja": "セクション、段落。金属を鍛造する",
      "lo": "ພາກ, ວັກ; ເພື່ອ forging ໂລຫະ",
      "th": "มาตรา ย่อหน้า; เพื่อหลอมโลหะ",
      "ms": "Bahagian, perenggan; untuk menempa logam"
    },
    "origins": {
      "es": "El apellido Duan se originó en el estado de Zheng durante el período de primavera y otoño, donde lo adoptó Gongshu Duan (un príncipe). En la antigüedad, el personaje también se refiere a la forja de metal. Representa estructura, precisión y artesanía. Históricamente asociado con la familia gobernante del Reino de Dali en Yunnan. Su artefacto cultural son las **Estatuas de Guanyin de Bronce Dorado del Reino de Dali (大理國金銅觀音像)**, que representan el arte budista del sur y la fundición de metales.",
      "pt-BR": "O sobrenome Duan originou-se no estado de Zheng durante o período da primavera e outono, onde Gongshu Duan (um príncipe) o adotou. Nos tempos antigos, o personagem também se referia ao forjamento de metal. Representa estrutura, precisão e habilidade. Historicamente associado à família governante do Reino Dali em Yunnan. Seu artefato cultural são as **Estátuas de Guanyin de Bronze Dourado do Reino de Dali (大理國金銅觀音像)**, representando a arte budista do sul e a fundição de metal.",
      "de": "Der Familienname Duan entstand im Frühling und Herbst im Bundesstaat Zheng, wo ihn Gongshu Duan (ein Prinz) übernahm. In der Antike bezeichnete das Schriftzeichen auch das Schmieden von Metall. Es steht für Struktur, Präzision und Handwerkskunst. Historisch gesehen mit der Herrscherfamilie des Dali-Königreichs in Yunnan verbunden. Sein kulturelles Artefakt sind die **Guanyin-Statuen aus vergoldeter Bronze des Dali-Königreichs (大理國金銅觀音像)**, die südbuddhistische Kunst und Metallguss repräsentieren.",
      "fr": "Le nom de famille Duan est originaire de l'État de Zheng pendant la période des printemps et des automnes, où Gongshu Duan (un prince) l'a adopté. Dans les temps anciens, le personnage faisait également référence au forgeage du métal. Il représente la structure, la précision et le savoir-faire. Historiquement associé à la famille régnante du royaume Dali au Yunnan. Son artefact culturel est les **Statues Guanyin en bronze doré du Royaume de Dali (大理國金銅觀音像)**, représentant l'art bouddhiste du sud et la fonte des métaux.",
      "ru": "Фамилия Дуань возникла в штате Чжэн в период весны и осени, где ее принял Гуншу Дуань (принц). В древности иероглиф также относился к ковке металла. Он олицетворяет структуру, точность и мастерство. Исторически связан с правящей семьей королевства Дали в Юньнани. Его культурным артефактом являются **Позолоченные бронзовые статуи Гуаньинь Королевства Дали (大理國金銅觀音像)**, представляющие южно-буддийское искусство и литье металла.",
      "ko": "단(端)성씨는 춘추시대 정(鄭)나라의 성(姓)에서 유래되었는데, 공수단(孔談)이 양자로 삼았다. 고대에는 이 문자가 금속 단조를 의미하기도 했습니다. 이는 구조, 정확성, 장인정신을 나타냅니다. 역사적으로 운남성 달리 왕국의 지배 가문과 관련이 있습니다. 이곳의 문화 유물은 남방 불교 예술과 금속 주조를 대표하는 **대리국 금동관음상(大理國金銅觀음상)**입니다.",
      "ja": "段姓は、春秋時代の鄭州に由来し、公叔段（王子）がその姓を採用しました。古くは金属を鍛造することも指す。構造、精度、職人技を表しています。歴史的には雲南省のダリ王国の支配者一族と関係がありました。その文化的工芸品は、南方仏教美術と金属鋳造を代表する **大理國金銅観音像 (大理國金銅觀音像)** です。",
      "lo": "ນາມສະກຸນ Duan ແມ່ນມາຈາກລັດ Zheng ໃນລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ, ບ່ອນທີ່ Gongshu Duan (ເຈົ້າຊາຍ) ໄດ້ຮັບຮອງເອົາ. ໃນສະ ໄໝ ບູຮານ, ຕົວລະຄອນຍັງ ໝາຍ ເຖິງການປອມໂລຫະ. ມັນສະແດງເຖິງໂຄງສ້າງ, ຄວາມແມ່ນຍໍາ, ແລະຝີມື. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ຄອບ​ຄົວ​ປົກຄອງ​ຂອງ​ອານາຈັກ​ດາ​ລີ​ໃນ​ແຂວງ​ຢຸນນານ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ສາ​ກົນ Dali Gilded Bronze Guanyin Statues (大理國金銅觀音像​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ສິ​ລະ​ປະ​ພຣະ​ພຸດ​ທະ​ເຈົ້າ​ພາກ​ໃຕ້​ແລະ​ການ​ຫລໍ່​ຫລອມ​ໂລ​ຫະ​.",
      "th": "นามสกุล Duan มาจากรัฐเจิ้งในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่ง Gongshu Duan (เจ้าชาย) รับเลี้ยงบุตรบุญธรรม ในสมัยโบราณตัวละครยังหมายถึงการตีโลหะด้วย แสดงถึงโครงสร้าง ความแม่นยำ และหัตถศิลป์ มีความเกี่ยวข้องทางประวัติศาสตร์กับตระกูลผู้ปกครองของอาณาจักรต้าหลี่ในยูนนาน ศิลปวัตถุทางวัฒนธรรม ได้แก่ **รูปปั้นเจ้าแม่กวนอิมสำริดปิดทองแห่งอาณาจักรต้าหลี่ (大理國金銅觀音子)** ซึ่งเป็นตัวแทนของพุทธศิลป์ภาคใต้และการหล่อโลหะ",
      "ms": "Nama keluarga Duan berasal dari Negeri Zheng semasa tempoh Musim Bunga dan Musim Gugur, di mana Gongshu Duan (seorang putera raja) menerima pakainya. Pada zaman dahulu, watak itu juga merujuk kepada penempaan logam. Ia mewakili struktur, ketepatan, dan ketukangan. Dari segi sejarah dikaitkan dengan keluarga pemerintah Kerajaan Dali di Yunnan. Artifak budayanya ialah **Patung Guanyin Gangsa Berlapis Kerajaan Dali (大理國金銅觀音像)**, mewakili seni Buddha selatan dan tuangan logam."
    }
  },
  {
    "character": "钱",
    "pinyin": "Qián",
    "meaning": "Money, coin; spade tool",
    "origin": "The Qian surname originated from Peng Zu's descendant Fu, who served as the royal treasurer (officially called Qian Fu) during the Zhou Dynasty. He adopted Qian as his surname. Historically associated with the ruling family of the Wuyue Kingdom (Song Dynasty era). Its cultural artifact is the **Han Dynasty Spade Coins and Bronze Coin Trees (漢代搖錢樹)**, representing financial prosperity, trade, and metal craftsmanship.",
    "meanings": {
      "es": "Dinero, moneda; herramienta de pala",
      "pt-BR": "Dinheiro, moeda; ferramenta de espada",
      "de": "Geld, Münze; Spatenwerkzeug",
      "fr": "Argent, pièce de monnaie ; outil de pelle",
      "ru": "Деньги, монета; лопата инструмент",
      "ko": "돈, 동전; 스페이드 도구",
      "ja": "お金、コイン。スペードツール",
      "lo": "ເງິນ, ຫຼຽນ; ເຄື່ອງ​ມື spade​",
      "th": "เงิน, เหรียญ; เครื่องมือจอบ",
      "ms": "Wang, syiling; alat penyodok"
    },
    "origins": {
      "es": "El apellido Qian se originó en el descendiente de Peng Zu, Fu, quien sirvió como tesorero real (oficialmente llamado Qian Fu) durante la dinastía Zhou. Adoptó Qian como apellido. Históricamente asociado con la familia gobernante del Reino Wuyue (era de la dinastía Song). Su artefacto cultural son las **Monedas de espada y árboles de monedas de bronce de la dinastía Han (漢代搖錢樹)**, que representan la prosperidad financiera, el comercio y la artesanía en metal.",
      "pt-BR": "O sobrenome Qian originou-se do descendente de Peng Zu, Fu, que serviu como tesoureiro real (oficialmente chamado de Qian Fu) durante a Dinastia Zhou. Ele adotou Qian como sobrenome. Historicamente associado à família governante do Reino Wuyue (era da Dinastia Song). Seu artefato cultural são as **Moedas Espadas da Dinastia Han e Árvores de Moedas de Bronze (漢代搖錢樹)**, representando prosperidade financeira, comércio e artesanato em metal.",
      "de": "Der Nachname Qian stammt von Peng Zus Nachkomme Fu, der während der Zhou-Dynastie als königlicher Schatzmeister (offiziell Qian Fu genannt) diente. Er nahm Qian als seinen Nachnamen an. Historisch gesehen mit der Herrscherfamilie des Wuyue-Königreichs (Ära der Song-Dynastie) verbunden. Sein kulturelles Artefakt sind die **Pikmünzen und Bronzemünzenbäume der Han-Dynastie (漢代搖錢樹)**, die für finanziellen Wohlstand, Handel und Metallverarbeitung stehen.",
      "fr": "Le nom de famille Qian provient du descendant de Peng Zu, Fu, qui était trésorier royal (officiellement appelé Qian Fu) pendant la dynastie Zhou. Il a adopté Qian comme nom de famille. Historiquement associé à la famille régnante du royaume Wuyue (époque de la dynastie Song). Son artefact culturel est les **pièces de monnaie de la dynastie Han et les arbres de pièces de bronze (漢代搖錢樹)**, représentant la prospérité financière, le commerce et l'artisanat du métal.",
      "ru": "Фамилия Цянь произошла от потомка Пэн Цзу Фу, который служил королевским казначеем (официально называвшимся Цянь Фу) во времена династии Чжоу. Он принял Цянь в качестве своей фамилии. Исторически связан с правящей семьей Королевства Уюэ (эпоха династии Сун). Его культурным артефактом являются **Пиковые монеты династии Хань и бронзовые монетные деревья (漢代搖錢樹)**, олицетворяющие финансовое процветание, торговлю и мастерство обработки металлов.",
      "ko": "Qian 성은 Zhou 왕조 시대에 왕실 재무 (공식적으로 Qian Fu라고 불림)를 역임했던 Peng Zu의 후손 Fu에서 유래되었습니다. 그는 Qian을 그의 성으로 채택했습니다. 역사적으로 오월국(송나라 시대)의 지배 가문과 관련이 있습니다. 문화유물은 금융 번영, 무역, 금속 공예를 상징하는 **한대 가래 주화와 동화나무(한대搖錢樹)**입니다.",
      "ja": "銭の姓は、周王朝時代に王室の財務官（正式には銭福と呼ばれる）を務めた彭祖の子孫であるフーに由来します。彼は銭を姓として採用しました。歴史的には呉越王国 (宋時代) の豪族と関係がありました。その文化的工芸品は **漢代のスペード コインとブロンズ コイン ツリー (漢代搖錢樹)** で、経済的繁栄、貿易、金属工芸を表しています。",
      "lo": "ນາມສະກຸນ Qian ມີຕົ້ນກຳເນີດມາຈາກເຊື້ອສາຍຂອງ Peng Zu, ເຊິ່ງດຳລົງຕຳແໜ່ງເປັນນາຍຄັງ (ເອີ້ນຢ່າງເປັນທາງການວ່າ Qian Fu) ໃນສະໄໝລາຊະວົງ Zhou. ລາວໄດ້ຮັບຮອງເອົາ Qian ເປັນນາມສະກຸນຂອງລາວ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ຄອບ​ຄົວ​ປົກຄອງ​ຂອງ​ອານາຈັກ​ວຸ່ຍ (ຍຸກ​ລາຊະວົງ​ຊົ້ງ). ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ຕົນ​ແມ່ນ **ຫຼຽນ​ໄຊ​ລາດ​ຊະ​ວົງ​ຮັນ ແລະ​ຕົ້ນ​ຫຼຽນ​ທອງ (漢代搖錢樹)** ເຊິ່ງ​ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຖິງ​ຄວາມ​ຈະ​ເລີນ​ຮຸ່ງ​ເຮືອງ​ທາງ​ດ້ານ​ການ​ເງິນ, ການ​ຄ້າ, ແລະ ການ​ປະ​ຫັດ​ຖະ​ກຳ​ໂລຫະ.",
      "th": "นามสกุลเฉียนมีต้นกำเนิดมาจาก Fu ผู้สืบทอดของ Peng Zu ซึ่งทำหน้าที่เป็นเหรัญญิกของราชวงศ์ (เรียกอย่างเป็นทางการว่า Qian Fu) ในสมัยราชวงศ์โจว เขารับเอาเฉียนเป็นนามสกุลของเขา มีความเกี่ยวข้องทางประวัติศาสตร์กับตระกูลผู้ปกครองของอาณาจักร Wuyue (สมัยราชวงศ์ซ่ง) ศิลปวัตถุทางวัฒนธรรม ได้แก่ **เหรียญจอบและต้นเหรียญทองแดง (漢代搖錢樹)** ของราชวงศ์ฮั่น ซึ่งเป็นตัวแทนของความเจริญรุ่งเรืองทางการเงิน การค้าขาย และงานฝีมือจากโลหะ",
      "ms": "Nama keluarga Qian berasal daripada keturunan Peng Zu, Fu, yang berkhidmat sebagai bendahara diraja (secara rasmi dipanggil Qian Fu) semasa Dinasti Zhou. Dia mengambil Qian sebagai nama keluarga. Dari segi sejarah dikaitkan dengan keluarga pemerintah Kerajaan Wuyue (era Dinasti Song). Artifak kebudayaannya ialah **Syiling Spade Dinasti Han dan Pokok Syiling Gangsa (漢代搖錢樹)**, yang mewakili kemakmuran kewangan, perdagangan dan ketukangan logam."
    }
  },
  {
    "character": "汤",
    "pinyin": "Tāng",
    "meaning": "Soup, hot spring; Tang of Shang",
    "origin": "The Tang surname traces back to Cheng Tang (Tang the Completer), the virtuous founder of the Shang Dynasty (1600–1046 BC) who overthrew the corrupt Xia ruler. It represents purification, benevolence, and dynastic foundation. Its cultural artifact is the **Shang Dynasty Bronze Wine Vessel in the Shape of an Owl (婦好鴞尊)**, representing Shang Dynasty bronze casting peak, ritual feasts, and military power.",
    "meanings": {
      "es": "Sopa, aguas termales; Tang de Shang",
      "pt-BR": "Sopa, fonte termal; Tang de Shang",
      "de": "Suppe, heiße Quelle; Tang von Shang",
      "fr": "Soupe, source chaude ; Tang de Shang",
      "ru": "Суп, горячий источник; Тан Шанга",
      "ko": "수프, 온천; 상나라의 당나라",
      "ja": "スープ、温泉。殷の唐",
      "lo": "ແກງ, ນ້ໍາຮ້ອນ; Tang ຂອງ Shang",
      "th": "ซุป, น้ำพุร้อน; ถังแห่งชาง",
      "ms": "Sup, mata air panas; Tang dari Shang"
    },
    "origins": {
      "es": "El apellido Tang se remonta a Cheng Tang (Tang el Completador), el virtuoso fundador de la dinastía Shang (1600-1046 a. C.) que derrocó al corrupto gobernante Xia. Representa purificación, benevolencia y fundación dinástica. Su artefacto cultural es el **Vaso de vino de bronce de la dinastía Shang en forma de búho (婦好鴞尊)**, que representa el pico de fundición de bronce de la dinastía Shang, las fiestas rituales y el poder militar.",
      "pt-BR": "O sobrenome Tang remonta a Cheng Tang (Tang, o Completador), o virtuoso fundador da Dinastia Shang (1600–1046 aC) que derrubou o governante corrupto Xia. Representa purificação, benevolência e fundamento dinástico. Seu artefato cultural é o **Recipiente de Vinho de Bronze da Dinastia Shang em Forma de Coruja (婦好鴞尊)**, representando o pico de fundição de bronze da Dinastia Shang, festas rituais e poder militar.",
      "de": "Der Nachname Tang geht auf Cheng Tang (Tang der Vollenderer) zurück, den tugendhaften Gründer der Shang-Dynastie (1600–1046 v. Chr.), der den korrupten Xia-Herrscher stürzte. Es steht für Reinigung, Wohlwollen und dynastisches Fundament. Sein kulturelles Artefakt ist das **Bronze-Weingefäß aus der Shang-Dynastie in Form einer Eule (婦好鴞尊)**, das den Höhepunkt des Bronzegusses der Shang-Dynastie, rituelle Feste und militärische Macht darstellt.",
      "fr": "Le nom de famille Tang remonte à Cheng Tang (Tang le Complèteur), le vertueux fondateur de la dynastie Shang (1600-1046 avant JC) qui renversa le dirigeant corrompu Xia. Il représente la purification, la bienveillance et la fondation dynastique. Son artefact culturel est le **Vaisseau à vin en bronze de la dynastie Shang en forme de hibou (婦好鴞尊)**, représentant le pic de coulée du bronze de la dynastie Shang, les fêtes rituelles et la puissance militaire.",
      "ru": "Фамилия Тан восходит к Чэн Тану (Тан-Завершитель), добродетельному основателю династии Шан (1600–1046 до н.э.), свергнувшему коррумпированного правителя Ся. Он символизирует очищение, доброжелательность и династическую основу. Его культурным артефактом является **Бронзовый сосуд для вина династии Шан в форме совы (婦好鴞尊)**, символизирующий пик бронзового литья династии Шан, ритуальные пиры и военную мощь.",
      "ko": "Tang 성은 부패한 Xia 통치자를 전복시킨 Shang 왕조 (1600-1046 BC)의 고결한 창시자 Cheng Tang (Tang the Completer)으로 거슬러 올라갑니다. 정화, 자비, 왕조의 기반을 상징합니다. 문화유물은 **상나라 청동주조기(婦好鴞尊)**로 은나라 청동 주조 봉우리와 제사, 군사력을 상징합니다.",
      "ja": "唐の姓は、腐敗した夏支配者を打倒した殷王朝 (紀元前 1600 ～ 1046 年) の高潔な創設者である鄭唐 (唐の完成者) に遡ります。それは浄化、慈悲、王朝の基盤を表します。その文化財は **殷代のフクロウの形をした青銅酒器 (婦好鴞尊)** で、殷代の青銅鋳造の頂点、祭祀の饗宴、軍事力を表しています。",
      "lo": "ນາມສະກຸນ Tang ຕິດຕາມ​ຄືນ​ໄປ​ຫາ Cheng Tang (Tang the Completer), ຜູ້​ກໍ່​ຕັ້ງ​ທີ່​ມີ​ຄຸນ​ງາມ​ຄວາມ​ດີ​ຂອງ​ລາຊະວົງ Shang (1600–1046 ກ່ອນ​ຄ. ມັນສະແດງເຖິງຄວາມບໍລິສຸດ, ຄວາມເມດຕາ, ແລະພື້ນຖານຂອງລາຊະວົງ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຮືອ​ເຫຼົ້າ​ແວງ Bronze Dynasty Shang ໃນ​ຮູບ​ຮ່າງ​ຂອງ Owl (婦好鴞尊​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຈຸດ​ສູງ​ສຸດ​ຂອງ​ການ​ຫລໍ່​ທອງ​ເຫຼືອງ​ລາຊະ​ວົງ Shang​, ງານ​ລ້ຽງ​, ແລະ​ພະ​ລັງ​ງານ​ທາງ​ການ​ທະ​ຫານ​.",
      "th": "นามสกุล Tang สืบย้อนไปถึง Cheng Tang (Tang the Completer) ผู้ก่อตั้งผู้มีคุณธรรมแห่งราชวงศ์ซาง (1600–1046 ปีก่อนคริสตกาล) ผู้โค่นล้มผู้ปกครอง Xia ที่ทุจริต แสดงถึงความบริสุทธิ์ ความเมตตากรุณา และรากฐานของราชวงศ์ ศิลปวัตถุทางวัฒนธรรม ได้แก่ **เรือสำริดรูปนกฮูกของราชวงศ์ซาง (婦好鴞尊)** ซึ่งเป็นตัวแทนของการหล่อทองสัมฤทธิ์ของราชวงศ์ซาง พิธีกรรม และอำนาจทางการทหาร",
      "ms": "Nama keluarga Tang kembali kepada Cheng Tang (Tang the Completer), pengasas Dinasti Shang yang berbudi luhur (1600–1046 SM) yang menggulingkan pemerintah Xia yang korup. Ia mewakili pemurnian, kebajikan, dan asas dinasti. Artifak budayanya ialah **Bejana Wain Gangsa Dinasti Shang Berbentuk Burung Hantu (婦好鴞尊)**, yang mewakili puncak tuangan gangsa Dinasti Shang, pesta ritual dan kuasa ketenteraan."
    }
  },
  {
    "character": "黎",
    "pinyin": "Lí",
    "meaning": "Dawn, black; many, numerous",
    "origin": "The Li surname originates from the ancient State of Li during the Shang Dynasty, and also from the Nine Li (Jiuli) tribes under Chiyou, a mythological leader. The character represents dawn, numerous people, and soil. Historically associated with Li Yuan-hung, a modern statesman. Its cultural artifact is the **Neolithic Jade Axe Heads (良渚文化玉鉞)**, representing early tribal unity, power, and dawn of Chinese history.",
    "meanings": {
      "es": "Amanecer, negro; muchos, numerosos",
      "pt-BR": "Amanhecer, preto; muitos, numerosos",
      "de": "Morgendämmerung, schwarz; viele, zahlreich",
      "fr": "Aube, noire ; beaucoup, nombreux",
      "ru": "Рассвет, черный; многие, многочисленные",
      "ko": "새벽, 검정색; 많은, 수많은",
      "ja": "夜明け、黒。たくさん、たくさんの",
      "lo": "ອາລຸນ, ສີດໍາ; ຫຼາຍ, ຈໍານວນຫລາຍ",
      "th": "รุ่งอรุณสีดำ มากมาย, มากมาย",
      "ms": "Subuh, hitam; banyak, banyak"
    },
    "origins": {
      "es": "El apellido Li se origina en el antiguo Estado de Li durante la dinastía Shang, y también en las tribus Nueve Li (Jiuli) bajo Chiyou, un líder mitológico. El personaje representa el amanecer, numerosas personas y la tierra. Históricamente asociado con Li Yuan-hung, un estadista moderno. Su artefacto cultural son las **Cabezas de hacha de jade neolíticas (良渚文化玉鉞)**, que representan la unidad tribal temprana, el poder y los albores de la historia china.",
      "pt-BR": "O sobrenome Li se origina do antigo estado de Li durante a Dinastia Shang, e também das tribos Nove Li (Jiuli) sob Chiyou, um líder mitológico. O personagem representa o amanhecer, inúmeras pessoas e o solo. Historicamente associado a Li Yuan-hung, um estadista moderno. Seu artefato cultural são as **Cabeças de Machado de Jade Neolíticas (良渚文化玉鉞)**, representando a unidade tribal, o poder e o início da história chinesa.",
      "de": "Der Nachname Li stammt aus dem alten Staat Li während der Shang-Dynastie und auch von den Neun Li-Stämmen (Jiuli) unter Chiyou, einem mythologischen Anführer. Die Figur repräsentiert die Morgendämmerung, zahlreiche Menschen und den Boden. Historisch gesehen mit Li Yuan-hung, einem modernen Staatsmann, verbunden. Sein kulturelles Artefakt sind die **neolithischen Jade-Axtköpfe (良渚文化玉鉞)**, die die frühe Stammeseinheit, Macht und den Beginn der chinesischen Geschichte darstellen.",
      "fr": "Le nom de famille Li provient de l'ancien État de Li pendant la dynastie Shang, ainsi que des tribus Nine Li (Jiuli) sous Chiyou, un chef mythologique. Le personnage représente l'aube, de nombreuses personnes et la terre. Historiquement associé à Li Yuan-hung, un homme d'État moderne. Son artefact culturel est les **têtes de hache de jade néolithiques (良渚文化玉鉞)**, représentant les débuts de l'unité tribale, le pouvoir et l'aube de l'histoire chinoise.",
      "ru": "Фамилия Ли происходит от древнего государства Ли во времена династии Шан, а также от племен Девяти Ли (Цзюли) под предводительством Чию, мифологического вождя. Персонаж олицетворяет рассвет, множество людей и почву. Исторически связан с Ли Юань-хуном, современным государственным деятелем. Его культурным артефактом являются **Неолитические неолитические головы топоров (良渚文化玉鉞)**, олицетворяющие раннее племенное единство, власть и зарю китайской истории.",
      "ko": "리(Li) 성은 고대 상나라(商朝)의 리(Li) 국가와 신화적 지도자인 치우(Chiyou) 휘하의 구리(Jiuli) 부족에서 유래되었습니다. 새벽과 수많은 사람들, 그리고 흙을 상징하는 캐릭터입니다. 역사적으로 현대 정치가인 리위안훙(Li Yuan-Hung)과 관련이 있습니다. 이곳의 문화 유물은 **신석기 시대 옥도끼 머리(良渚文化玉鉞)**로, 초기 부족의 단결, 힘, 중국 역사의 여명을 상징합니다.",
      "ja": "李姓は、殷王朝の古代李州に由来し、また神話の指導者蚩尤が統治していた九里族（九里族）にも由来します。この文字は夜明け、多くの人、そして土を表します。歴史的には現代の政治家である李元宏と関係がある。その文化的遺物は **新石器時代の翡翠斧頭 (良渚文化玉鉞)** で、初期の部族の団結、権力、そして中国の歴史の夜明けを表しています。",
      "lo": "ນາມສະກຸນ Li ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ລັດ Li ບູຮານ​ໃນ​ສະ​ໄຫມ​ລາຊະວົງ Shang, ແລະ​ຍັງ​ມາ​ຈາກ​ຊົນ​ເຜົ່າ Nine Li (Jiuli) ພາຍ​ໃຕ້​ການ Chiyou, ຜູ້​ນໍາ mythological. ລັກສະນະສະແດງເຖິງອາລຸນ, ປະຊາຊົນຈໍານວນຫລາຍ, ແລະດິນ. ມີ​ຄວາມ​ກ່ຽວ​ພັນ​ທາງ​ປະຫວັດສາດ​ກັບ Li Yuan-hung, ລັດ​ຖະ​ກອນ​ສະ​ໄໝ​ໃໝ່. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ຫົວ​ຂວານ Jade Neolithic (良渚文化玉鉞)**, ເປັນ​ຕົວ​ແທນ​ໃຫ້​ຄວາມ​ສາ​ມັກ​ຄີ​ຂອງ​ຊົນ​ເຜົ່າ​ໃນ​ຕອນ​ຕົ້ນ​, ອໍາ​ນາດ​, ແລະ​ອາ​ລຸນ​ຂອງ​ປະ​ຫວັດ​ສາດ​ຈີນ​.",
      "th": "นามสกุลหลี่มีต้นกำเนิดมาจากรัฐหลี่โบราณในสมัยราชวงศ์ซาง และจากชนเผ่าเก้าหลี่ (จิ่วหลี่) ภายใต้การนำของฉือโหย่ว ซึ่งเป็นผู้นำในตำนาน ตัวละครสื่อถึงรุ่งอรุณ ผู้คนมากมาย และดิน มีความเกี่ยวข้องทางประวัติศาสตร์กับหลี่ หยวน-หง รัฐบุรุษสมัยใหม่ ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **หัวขวานหยกยุคหินใหม่ (良渚文化玉鉞)** ซึ่งแสดงถึงความสามัคคี อำนาจ และรุ่งอรุณของประวัติศาสตร์จีนในยุคต้นๆ ของชนเผ่า",
      "ms": "Nama keluarga Li berasal dari Negeri Li purba semasa Dinasti Shang, dan juga dari suku Sembilan Li (Jiuli) di bawah Chiyou, seorang pemimpin mitologi. Watak itu mewakili fajar, ramai orang, dan tanah. Dari segi sejarah dikaitkan dengan Li Yuan-hung, seorang negarawan moden. Artifak budayanya ialah **Kepala Kapak Jed Neolitik (良渚文化玉鉞)**, yang mewakili perpaduan puak awal, kuasa dan permulaan sejarah China."
    }
  },
  {
    "character": "易",
    "pinyin": "Yì",
    "meaning": "Easy; change, exchange; Book of Changes",
    "origin": "The Yi surname originated from the royal Ji family of the Zhou Dynasty, granted to a noble near the Yi River. The character is deeply linked to the 'I Ching' (Book of Changes), representing fluid change, adaptiveness, and cosmic wisdom. Historically associated with Yi Ya, the Spring and Autumn chef. Its cultural artifact is the **Zhou Dynasty Tortoise Shells for Divination (周代占卜甲骨)**, representing the search for cosmic balance and the philosophy of changes.",
    "meanings": {
      "es": "Fácil; cambiar, intercambiar; Libro de cambios",
      "pt-BR": "Fácil; mudar, trocar; Livro das Mutações",
      "de": "Einfach; Veränderung, Austausch; Buch der Veränderungen",
      "fr": "Facile; changement, échange; Livre des changements",
      "ru": "Легкий; изменение, обмен; Книга Перемен",
      "ko": "쉬운; 변경, 교환; 변화의 책",
      "ja": "簡単;変更する、交換する。易経",
      "lo": "ງ່າຍ; ປ່ຽນ, ແລກປ່ຽນ; ປື້ມບັນທຶກການປ່ຽນແປງ",
      "th": "ง่าย; เปลี่ยนแปลง, แลกเปลี่ยน; หนังสือแห่งการเปลี่ยนแปลง",
      "ms": "Mudah; tukar, tukar; Buku Perubahan"
    },
    "origins": {
      "es": "El apellido Yi se originó en la familia real Ji de la dinastía Zhou, otorgado a un noble cerca del río Yi. El personaje está profundamente vinculado al 'I Ching' (Libro de los Cambios), que representa el cambio fluido, la adaptabilidad y la sabiduría cósmica. Históricamente asociado con Yi Ya, el chef de primavera y otoño. Su artefacto cultural son los **Caparazones de tortuga para adivinación de la dinastía Zhou (周代占卜甲骨)**, que representan la búsqueda del equilibrio cósmico y la filosofía de los cambios.",
      "pt-BR": "O sobrenome Yi originou-se da família real Ji da Dinastia Zhou, concedido a um nobre próximo ao rio Yi. O personagem está profundamente ligado ao 'I Ching' (Livro das Mutações), representando mudança fluida, adaptabilidade e sabedoria cósmica. Historicamente associado a Yi Ya, o chef da Primavera e Outono. Seu artefato cultural são as **Características de Tartaruga para Adivinhação da Dinastia Zhou (周代占卜甲骨)**, representando a busca pelo equilíbrio cósmico e a filosofia das mudanças.",
      "de": "Der Familienname Yi stammt aus der königlichen Ji-Familie der Zhou-Dynastie und wurde einem Adligen in der Nähe des Yi-Flusses verliehen. Die Figur ist eng mit dem „I Ging“ (Buch der Veränderungen) verbunden und steht für fließenden Wandel, Anpassungsfähigkeit und kosmische Weisheit. Historisch gesehen mit Yi Ya, dem Frühlings- und Herbstkoch, verbunden. Sein kulturelles Artefakt sind die **Zhou-Dynastie-Schildkrötenpanzer zur Wahrsagerei (周代占卜甲骨)**, die die Suche nach kosmischem Gleichgewicht und die Philosophie des Wandels repräsentieren.",
      "fr": "Le nom de famille Yi provient de la famille royale Ji de la dynastie Zhou, accordé à un noble près de la rivière Yi. Le personnage est profondément lié au « I Ching » (Livre des Changements), représentant le changement fluide, l'adaptabilité et la sagesse cosmique. Historiquement associé à Yi Ya, le chef du Printemps et de l'Automne. Son artefact culturel est les **Carapaces de tortue pour la divination de la dynastie Zhou (周代占卜甲骨)**, représentant la recherche de l'équilibre cosmique et la philosophie du changement.",
      "ru": "Фамилия И произошла от королевской семьи Цзи династии Чжоу и была пожалована дворянину у реки И. Персонаж глубоко связан с «И Цзин» (Книгой Перемен), олицетворяющей плавные изменения, адаптивность и космическую мудрость. Исторически связан с Йи Я, шеф-поваром весны и осени. Его культурным артефактом является **Панцирь черепахи для гадания времен династии Чжоу (周代占卜甲骨)**, олицетворяющий поиск космического баланса и философию перемен.",
      "ko": "이씨 성은 주(周)나라 지씨(求氏) 왕실에서 유래되었으며 이강(Yi River) 근처의 귀족에게 하사되었습니다. 이 캐릭터는 유동적인 변화, 적응성, 우주적 지혜를 상징하는 '주역'(주역)과 깊이 연관되어 있습니다. 역사적으로 봄과 가을 요리사 Yi Ya와 ​​관련이 있습니다. 그 문화유물은 우주의 균형과 변화의 철학에 대한 탐구를 대표하는 **주나라 거북껍질(周代·卜甲骨)**입니다.",
      "ja": "李姓は、周王朝の王吉家に由来し、李川近くの貴族に与えられました。このキャラクターは、流動的な変化、順応性、宇宙の知恵を表す「易経」と深く結びついています。春と秋のシェフであるイー・ヤと歴史的に関係があります。その文化的工芸品は **周代占卜甲骨** で、宇宙のバランスの探求と変化の哲学を表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Yi ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ຄອບ​ຄົວ​ລາດ​ຊະ​ວົງ Ji ຂອງ​ລາ​ຊະ​ວົງ Zhou, ມອບ​ໃຫ້​ຜູ້​ມີ​ກຽດ​ຢູ່​ໃກ້​ແມ່​ນ້ຳ Yi. ລັກ​ສະ​ນະ​ແມ່ນ​ເຊື່ອມ​ໂຍງ​ຢ່າງ​ເລິກ​ເຊິ່ງ​ກັບ 'I Ching​' (ປື້ມ​ບັນ​ທຶກ​ການ​ປ່ຽນ​ແປງ​)​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ການ​ປ່ຽນ​ແປງ​ນ​້​ໍ​າ​, ການ​ປັບ​ຕົວ​, ແລະ​ປັນ​ຍາ cosmic​. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Yi Ya, ພໍ່ຄົວພາກຮຽນ spring ແລະດູໃບໄມ້ລົ່ນ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ຕະ​ກູນ Zhou Dynasty Tortoise ສໍາ​ລັບ​ການ Divination (周代占卜甲骨​) **​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ການ​ຊອກ​ຫາ​ຄວາມ​ສົມ​ດູນ cosmic ແລະ​ປັດ​ຊະ​ຍາ​ຂອງ​ການ​ປ່ຽນ​ແປງ​.",
      "th": "นามสกุลยี่มีต้นกำเนิดมาจากราชวงศ์จีแห่งราชวงศ์โจว ซึ่งมอบให้กับขุนนางที่อยู่ใกล้แม่น้ำยี่ ตัวละครมีความเชื่อมโยงอย่างลึกซึ้งกับ 'I Ching' (หนังสือแห่งการเปลี่ยนแปลง) ซึ่งแสดงถึงการเปลี่ยนแปลงที่ลื่นไหล การปรับตัว และภูมิปัญญาแห่งจักรวาล มีความเกี่ยวข้องกับยี่ ย่า เชฟประจำฤดูใบไม้ผลิและฤดูใบไม้ร่วง สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **กระดองเต่าแห่งราชวงศ์โจวเพื่อการทำนาย (周代占卜甲骨)** ซึ่งเป็นตัวแทนของการค้นหาความสมดุลของจักรวาลและปรัชญาแห่งการเปลี่ยนแปลง",
      "ms": "Nama keluarga Yi berasal daripada keluarga diraja Ji dari Dinasti Zhou, diberikan kepada seorang bangsawan berhampiran Sungai Yi. Watak itu berkait rapat dengan 'I Ching' (Buku Perubahan), yang mewakili perubahan cecair, penyesuaian, dan kebijaksanaan kosmik. Dari segi sejarah dikaitkan dengan Yi Ya, tukang masak Musim Bunga dan Musim Luruh. Artifak budayanya ialah **Kerang Kura-kura Dinasti Zhou untuk Ramalan (周代占卜甲骨)**, yang mewakili pencarian keseimbangan kosmik dan falsafah perubahan."
    }
  },
  {
    "character": "常",
    "pinyin": "Cháng",
    "meaning": "Constant, permanent, ordinary",
    "origin": "The Chang surname originated from Chang Xian, a legendary minister under the Yellow Emperor who invented the flag and system of government banners. It represents constancy, permanence, and reliability. Historically associated with Chang Yuchun, a founding general of the Ming Dynasty. Its cultural artifact is the **Han Dynasty Bronze Banners and Flags (漢代羽人飛仙銅板)**, representing military signaling and permanent loyalty.",
    "meanings": {
      "es": "Constante, permanente, ordinaria.",
      "pt-BR": "Constante, permanente, comum",
      "de": "Konstant, dauerhaft, gewöhnlich",
      "fr": "Constant, permanent, ordinaire",
      "ru": "Постоянный, постоянный, обычный",
      "ko": "변함없는, 영구적인, 평범한",
      "ja": "一定、永続的、普通",
      "lo": "ຄົງ, ຖາວອນ, ທຳມະດາ",
      "th": "คงที่, ถาวร, ธรรมดา",
      "ms": "Malar, kekal, biasa"
    },
    "origins": {
      "es": "El apellido Chang se originó en Chang Xian, un ministro legendario bajo el Emperador Amarillo que inventó la bandera y el sistema de estandartes gubernamentales. Representa constancia, permanencia y confiabilidad. Históricamente asociado con Chang Yuchun, general fundador de la dinastía Ming. Su artefacto cultural son los **Estandartes y banderas de bronce de la dinastía Han (漢代羽人飛仙銅板)**, que representan señales militares y lealtad permanente.",
      "pt-BR": "O sobrenome Chang originou-se de Chang Xian, um lendário ministro do Imperador Amarelo que inventou a bandeira e o sistema de estandartes do governo. Representa constância, permanência e confiabilidade. Historicamente associado a Chang Yuchun, general fundador da Dinastia Ming. Seu artefato cultural são as **Estandartes e Bandeiras de Bronze da Dinastia Han (漢代羽人飛仙銅板)**, representando sinalização militar e lealdade permanente.",
      "de": "Der Nachname Chang stammt von Chang Xian, einem legendären Minister unter dem Gelben Kaiser, der die Flagge und das System der Regierungsbanner erfand. Es steht für Beständigkeit, Beständigkeit und Zuverlässigkeit. Historisch gesehen mit Chang Yuchun verbunden, einem Gründungsgeneral der Ming-Dynastie. Sein kulturelles Artefakt sind die **Bronzebanner und -flaggen der Han-Dynastie (漢代羽人飛仙銅板)**, die militärische Signale und dauerhafte Loyalität darstellen.",
      "fr": "Le nom de famille Chang vient de Chang Xian, un ministre légendaire sous l'Empereur Jaune qui a inventé le drapeau et le système de bannières gouvernementales. Il représente la constance, la permanence et la fiabilité. Historiquement associé à Chang Yuchun, général fondateur de la dynastie Ming. Son artefact culturel est les **Bannières et drapeaux en bronze de la dynastie Han (漢代羽人飛仙銅板)**, représentant la signalisation militaire et la loyauté permanente.",
      "ru": "Фамилия Чанг произошла от Чан Сяня, легендарного министра Желтого императора, который изобрел флаг и систему правительственных знамен. Он символизирует постоянство, постоянство и надежность. Исторически связан с Чан Юйчунем, генералом-основателем династии Мин. Его культурным артефактом являются **Бронзовые знамена и флаги династии Хань (漢代羽人飛仙銅板)**, олицетворяющие военные сигналы и постоянную лояльность.",
      "ko": "창 성(長姓)은 깃발과 정부 깃발 체계를 창안한 황제 시대의 전설적인 장관 장헌(Chang Xian)에게서 유래되었습니다. 불변성, 영속성, 신뢰성을 나타냅니다. 역사적으로 명나라 건국 장군 장유춘(長玉春)과 관련이 있다. 문화재는 **한대청동기(한대청동기)**로, 군사 신호와 영구적인 충성을 상징합니다.",
      "ja": "チャン姓は、黄帝の統治下で国旗と政府の旗のシステムを発明した伝説的な大臣である張仙に由来します。不変性、永続性、信頼性を表します。歴史的には明王朝の建国の将軍、張裕春と関係がある。その文化的工芸品は **漢代羽人飛仙銅板** で、軍事的合図と永続的な忠誠を表しています。",
      "lo": "ນາມສະກຸນ​ຊ້າງ​ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ທ່ານ​ຊາງ​ຊ້ຽນ, ລັດຖະມົນຕີ​ທີ່​ມີ​ຊື່​ສຽງ​ຢູ່​ພາຍ​ໃຕ້​ການ​ປົກຄອງ​ຂອງ​ຈັກກະພັດ​ສີ​ເຫຼືອງ, ຜູ້​ປະດິດ​ສ້າງ​ທຸງ​ແລະ​ລະບົບ​ປ້າຍ​ໂຄສະນາ​ຂອງ​ລັດຖະບານ. ມັນສະແດງເຖິງຄວາມຄົງທີ່, ຄວາມຍືນຍົງ, ແລະຄວາມຫນ້າເຊື່ອຖື. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ຊາງ​ຢູ​ຊຸນ, ຜູ້​ກໍ່​ຕັ້ງ​ລາຊະວົງ​ໝິງ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ປ້າຍ​ໂຄ​ສະ​ນາ​ທອງ​ເຫຼືອງ Han Dynasty ແລະ​ທຸງ​ຊາດ (漢代羽人飛仙銅板)**, ເປັນ​ຕົວ​ແທນ​ໃຫ້​ສັນ​ຍານ​ທາງ​ການ​ທະ​ຫານ​ແລະ​ຄວາມ​ສັດ​ຊື່​ຕໍ່​ຖາ​ວອນ​.",
      "th": "นามสกุลช้างมีต้นกำเนิดมาจาก Chang Xian ซึ่งเป็นรัฐมนตรีในตำนานในจักรพรรดิเหลืองผู้คิดค้นธงและระบบธงของรัฐบาล แสดงถึงความมั่นคง ความคงทน และความน่าเชื่อถือ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Chang Yuchun ผู้ก่อตั้งราชวงศ์หมิง ศิลปวัตถุทางวัฒนธรรมคือ **ธงและธงสำริดสมัยราชวงศ์ฮั่น (漢代羽人飛仙銅板)** ซึ่งแสดงถึงการส่งสัญญาณทางทหารและความภักดีอย่างถาวร",
      "ms": "Nama keluarga Chang berasal daripada Chang Xian, seorang menteri legenda di bawah Maharaja Kuning yang mencipta bendera dan sistem sepanduk kerajaan. Ia mewakili keteguhan, kekekalan dan kebolehpercayaan. Dari segi sejarah dikaitkan dengan Chang Yuchun, seorang jeneral pengasas Dinasti Ming. Artifak budayanya ialah **Sepanduk dan Bendera Gangsa Dinasti Han (漢代羽人飛仙銅板)**, yang mewakili isyarat tentera dan kesetiaan kekal."
    }
  },
  {
    "character": "武",
    "pinyin": "Wǔ",
    "meaning": "Military, martial; brave",
    "origin": "The Wu surname originated from the royal family of the Zhou Dynasty, specifically from King Ping of Zhou's son who displayed great martial arts. The character depicts stopping a weapon, representing defensive strength and peace. Historically associated with Wu Zetian, the only official female reigning Empress of China. Its cultural artifact is the **Tang Dynasty Qianling Stone Statues (乾陵石雕)**, representing the power, scale, and imperial legacy of Wu Zetian's reign.",
    "meanings": {
      "es": "Militar, marcial; corajudo",
      "pt-BR": "Militar, marcial; corajoso",
      "de": "Militärisch, kriegerisch; mutig",
      "fr": "Militaire, martial ; courageux",
      "ru": "Военный, боевой; храбрый",
      "ko": "군사, 군사; 용감한",
      "ja": "軍事的、軍事的。勇敢な",
      "lo": "ທະຫານ, martial; ກ້າຫານ",
      "th": "การทหาร, การต่อสู้; กล้าหาญ",
      "ms": "Tentera, tentera; berani"
    },
    "origins": {
      "es": "El apellido Wu se originó en la familia real de la dinastía Zhou, específicamente en el hijo del rey Ping de Zhou, quien mostró grandes artes marciales. El personaje representa detener un arma, lo que representa fuerza defensiva y paz. Históricamente asociada con Wu Zetian, la única emperatriz reinante oficial de China. Su artefacto cultural son las **Estatuas de piedra Qianling de la dinastía Tang (乾陵石雕)**, que representan el poder, la escala y el legado imperial del reinado de Wu Zetian.",
      "pt-BR": "O sobrenome Wu originou-se da família real da Dinastia Zhou, especificamente do filho do rei Ping de Zhou, que exibia grandes artes marciais. O personagem retrata a parada de uma arma, representando força defensiva e paz. Historicamente associada a Wu Zetian, a única imperatriz reinante oficial da China. Seu artefato cultural são as **Estátuas de Pedra Qianling da Dinastia Tang (乾陵石雕)**, representando o poder, a escala e o legado imperial do reinado de Wu Zetian.",
      "de": "Der Nachname Wu stammt aus der königlichen Familie der Zhou-Dynastie, insbesondere vom Sohn von König Ping von Zhou, der große Kampfkünste zeigte. Die Figur stellt das Anhalten einer Waffe dar und steht für Verteidigungsstärke und Frieden. Historisch gesehen mit Wu Zetian verbunden, der einzigen offiziellen weiblichen regierenden Kaiserin von China. Sein kulturelles Artefakt sind die **Qianling-Steinstatuen (乾陵石雕) aus der Tang-Dynastie**, die die Macht, das Ausmaß und das imperiale Erbe der Herrschaft von Wu Zetian repräsentieren.",
      "fr": "Le nom de famille Wu provient de la famille royale de la dynastie Zhou, en particulier du fils du roi Ping de Zhou qui faisait preuve de grands arts martiaux. Le personnage représente l'arrêt d'une arme, représentant la force défensive et la paix. Historiquement associé à Wu Zetian, la seule femme impératrice régnante officielle de Chine. Son artefact culturel est les **Statues de pierre Qianling de la dynastie Tang (乾陵石雕)**, représentant la puissance, l'ampleur et l'héritage impérial du règne de Wu Zetian.",
      "ru": "Фамилия Ву произошла от королевской семьи династии Чжоу, в частности от короля Пина, сына Чжоу, который продемонстрировал великие боевые искусства. Персонаж изображает остановку оружия, олицетворяющую защитную силу и мир. Исторически связана с У Цзэтянь, единственной официальной женщиной-правящей императрицей Китая. Его культурным артефактом являются **Каменные статуи Цяньлин династии Тан (乾陵石雕)**, олицетворяющие мощь, масштаб и имперское наследие правления У Цзэтяня.",
      "ko": "오씨(吳姓)는 주(周)나라 왕실, 특히 뛰어난 무술을 선보인 주(周)나라의 평왕(平王)에게서 유래한 성이다. 캐릭터는 방어력과 평화를 상징하는 무기를 멈추는 모습을 묘사합니다. 역사적으로 중국의 유일한 공식 여성 황후인 오측천(Wu Zetian)과 관련이 있습니다. 이곳의 문화 유물은 오측천 통치의 권력, 규모, 제국 유산을 대표하는 **당나라 건릉 석상(乾陵stone雕)**입니다.",
      "ja": "呉の姓は周王朝の王家、特に偉大な武術を発揮した周の息子の平王に由来します。このキャラクターは武器を止める様子を描いており、防御力と平和を表しています。歴史的には、中国を統治する唯一の女性の正式な皇后である武則天と関係があります。その文化財は **唐時代の乾陵石雕** で、武則天の治世の力、規模、帝国の遺産を表しています。",
      "lo": "ນາມສະກຸນ Wu ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ວົງ​ການ​ລາຊະວົງ​ໂຈ່​ວ, ​ໂດຍ​ສະ​ເພາະ​ແມ່ນ​ມາ​ຈາກ​ກະສັດ Ping ຂອງ​ລູກ​ຊາຍ Zhou ຜູ້​ທີ່​ສະ​ແດງ​ສິລະ​ປະ​ຍຸດ​ທະ​ສາດ​ອັນ​ດີ​ເດັ່ນ. ຕົວລະຄອນສະແດງເຖິງການຢຸດອາວຸດ, ເປັນຕົວແທນຂອງກຳລັງປ້ອງກັນ ແລະຄວາມສະຫງົບ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ນາງ Wu Zetian, ເຈົ້າ​ຍິງ​ພຽງ​ຜູ້​ດຽວ​ທີ່​ປົກຄອງ​ປະ​ເທດ​ຈີນ​ຢ່າງ​ເປັນ​ທາງ​ການ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາຊະວົງ Tang ຮູບປັ້ນ Qianling Stone (乾陵石雕)**, ເປັນຕົວແທນຂອງອໍານາດ, ຂະຫນາດ, ແລະມໍລະດົກຂອງ imperial ຂອງການປົກຄອງຂອງ Wu Zetian.",
      "th": "นามสกุล Wu มาจากราชวงศ์ของราชวงศ์ Zhou โดยเฉพาะจากลูกชายของ King Ping แห่ง Zhou ผู้แสดงศิลปะการต่อสู้ที่ยอดเยี่ยม ตัวละครนี้แสดงถึงการหยุดอาวุธ ซึ่งแสดงถึงความแข็งแกร่งในการป้องกันและความสงบสุข มีความเกี่ยวข้องทางประวัติศาสตร์กับ Wu Zetian ซึ่งเป็นจักรพรรดินีแห่งจีนอย่างเป็นทางการเพียงคนเดียว สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **รูปปั้นหินเฉียนหลิงของราชวงศ์ถัง (乾陵石雕)** ซึ่งแสดงถึงอำนาจ ขนาด และมรดกตกทอดของจักรวรรดิในรัชสมัยของหวู่เจ๋อเทียน",
      "ms": "Nama keluarga Wu berasal daripada keluarga diraja Dinasti Zhou, khususnya daripada anak Raja Ping daripada Zhou yang mempamerkan seni mempertahankan diri yang hebat. Watak itu menggambarkan menghentikan senjata, mewakili kekuatan pertahanan dan keamanan. Dari segi sejarah dikaitkan dengan Wu Zetian, satu-satunya Maharani wanita rasmi China yang memerintah. Artifak budayanya ialah **Patung Batu Qianling Dinasti Tang (乾陵石雕)**, yang mewakili kuasa, skala, dan warisan empayar pemerintahan Wu Zetian."
    }
  },
  {
    "character": "乔",
    "pinyin": "Qiáo",
    "meaning": "Tall, high; bridge",
    "origin": "The Qiao surname originated from Qiaoshan, the burial place of the Yellow Emperor, where descendants adopted Qiao to honor their ancestor's final resting place. The character represents heights, stability, and memory. Historically associated with Qiao Ji, the Yuan Dynasty playwright. Its cultural artifact is the **Han Dynasty Stone Reliefs of Yellow Emperor Worship (漢代畫像石黃帝升仙圖)**, representing ancestral memory.",
    "meanings": {
      "es": "Alto, alto; puente",
      "pt-BR": "Alto, alto; ponte",
      "de": "Groß, hoch; Brücke",
      "fr": "Grand, haut ; pont",
      "ru": "Высокий, высокий; мост",
      "ko": "크고 높다. 다리",
      "ja": "背が高くて高い。橋",
      "lo": "ສູງ, ສູງ; ຂົວ",
      "th": "สูง สูง; สะพาน",
      "ms": "Tinggi, tinggi; jambatan"
    },
    "origins": {
      "es": "El apellido Qiao se originó en Qiaoshan, el lugar de enterramiento del Emperador Amarillo, donde los descendientes adoptaron a Qiao para honrar el lugar de descanso final de sus antepasados. El personaje representa alturas, estabilidad y memoria. Históricamente asociado con Qiao Ji, el dramaturgo de la dinastía Yuan. Su artefacto cultural son los **Relieves de Piedra de Adoración al Emperador Amarillo de la Dinastía Han (漢代畫像石黃帝升仙圖)**, que representan la memoria ancestral.",
      "pt-BR": "O sobrenome Qiao originou-se de Qiaoshan, o local de sepultamento do Imperador Amarelo, onde os descendentes adotaram Qiao para homenagear o local de descanso final de seu ancestral. O personagem representa altura, estabilidade e memória. Historicamente associado a Qiao Ji, o dramaturgo da Dinastia Yuan. Seu artefato cultural são os **Relevos de Pedra da Dinastia Han da Adoração do Imperador Amarelo (漢代畫像石黃帝升仙圖)**, representando a memória ancestral.",
      "de": "Der Nachname Qiao stammt aus Qiaoshan, der Grabstätte des Gelben Kaisers, wo Nachkommen Qiao adoptierten, um die letzte Ruhestätte ihres Vorfahren zu ehren. Der Charakter steht für Größe, Stabilität und Erinnerung. Historisch gesehen mit Qiao Ji, dem Dramatiker der Yuan-Dynastie, verbunden. Sein kulturelles Artefakt sind die **Steinreliefs der Han-Dynastie zur Verehrung des Gelben Kaisers (漢代畫像石黃帝升仙圖)**, die die Erinnerung an die Vorfahren darstellen.",
      "fr": "Le nom de famille Qiao est originaire de Qiaoshan, le lieu de sépulture de l'Empereur Jaune, où les descendants ont adopté Qiao pour honorer le dernier lieu de repos de leur ancêtre. Le personnage représente les hauteurs, la stabilité et la mémoire. Historiquement associé à Qiao Ji, le dramaturge de la dynastie Yuan. Son artefact culturel est le **Reliefs en pierre du culte de l'empereur jaune de la dynastie Han (漢代畫像石黃帝升仙圖)**, représentant la mémoire ancestrale.",
      "ru": "Фамилия Цяо произошла от Цяошань, места захоронения Желтого Императора, где потомки усыновили Цяо в честь места последнего упокоения своего предка. Персонаж олицетворяет высоту, стабильность и память. Исторически связан с Цяо Цзи, драматургом династии Юань. Его культурным артефактом являются **Каменные рельефы поклонения Желтому императору времен династии Хань (漢代畫像石黃帝升仙圖)**, олицетворяющие память предков.",
      "ko": "Qiao 성은 황제의 매장지인 Qiaoshan에서 유래되었으며, 이곳에서 후손들이 조상의 마지막 안식처를 기리기 위해 Qiao를 입양했습니다. 캐릭터는 높이, 안정성, 기억력을 나타냅니다. 역사적으로 원나라 극작가 차오지(Qiao Ji)와 관련이 있습니다. 문화유물은 조상의 기억을 상징하는 **한대 황제 숭배 석조 부조(한대畫상석黃帝升仙圖)**입니다.",
      "ja": "喬姓は、黄帝の埋葬地である喬山に由来し、子孫が祖先の永眠の地に敬意を表して喬を採用しました。この文字は高さ、安定性、記憶力を表します。元代の劇作家、喬季と歴史的に関わりがある。その文化的遺物は、祖先の記憶を表す **漢代の黄帝崇拝の石碑 (漢代上手像石黃帝升仙圖)** です。",
      "lo": "ນາມສະກຸນ Qiao ມີຕົ້ນກຳເນີດມາຈາກ Qiaoshan, ສະຖານທີ່ຝັງສົບຂອງຈັກກະພັດສີເຫຼືອງ, ບ່ອນທີ່ລູກຫລານໄດ້ຮັບເອົາ Qiao ເພື່ອເປັນກຽດແກ່ບ່ອນພັກຜ່ອນສຸດທ້າຍຂອງບັນພະບຸລຸດ. ຕົວອັກສອນສະແດງເຖິງຄວາມສູງ, ຄວາມຫມັ້ນຄົງ, ແລະຄວາມຊົງຈໍາ. ມີ​ການ​ພົວ​ພັນ​ທາງ​ປະ​ຫວັດ​ສາດ​ກັບ Qiao Ji, ນັກ​ຂຽນ​ບົດ​ລະ​ຄອນ​ລາ​ຊະ​ວົງ​ຢວນ​. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ບັນ​ເທົາ​ທຸກ​ຫີນ​ລາ​ຊະ​ວົງ Han ຂອງ​ການ​ໄຫວ້ Emperor ສີ​ເຫຼືອງ (漢代畫像石黃帝升仙圖​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ຊົງ​ຈໍາ​ບັນ​ພະ​ບຸ​ລຸດ​.",
      "th": "นามสกุลเฉียวมีต้นกำเนิดมาจากเฉียวซาน ซึ่งเป็นสถานที่ฝังศพของจักรพรรดิเหลือง ซึ่งลูกหลานรับเลี้ยงเฉียวเพื่อเป็นเกียรติแก่สถานที่พำนักแห่งสุดท้ายของบรรพบุรุษ ตัวละครแสดงถึงความสูง ความมั่นคง และความทรงจำ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Qiao Ji นักเขียนบทละครแห่งราชวงศ์หยวน ศิลปวัตถุทางวัฒนธรรมคือ **ภาพนูนหินการสักการะจักรพรรดิเหลือง (漢代畫本石黃帝升仙圖)** สมัยราชวงศ์ฮั่น ซึ่งแสดงถึงความทรงจำของบรรพบุรุษ",
      "ms": "Nama keluarga Qiao berasal dari Qiaoshan, tempat pengebumian Maharaja Kuning, di mana keturunan mengambil Qiao untuk menghormati tempat peristirahatan terakhir moyang mereka. Watak mewakili ketinggian, kestabilan, dan ingatan. Dari segi sejarah dikaitkan dengan Qiao Ji, penulis drama Dinasti Yuan. Artifak budayanya ialah **Relief Batu Dinasti Han Penyembahan Maharaja Kuning (漢代畫像石黃帝升仙圖)**, mewakili ingatan nenek moyang."
    }
  },
  {
    "character": "贺",
    "pinyin": "Hè",
    "meaning": "To congratulate, to celebrate",
    "origin": "The He surname originated from Qing State aristocracy, changed from Qing (慶) during the Han Dynasty due to imperial name taboos. He means to congratulate, bring gifts, and celebrate. Historically associated with He Zhizhang, the Tang Dynasty poet and calligrapher. Its cultural artifact is the **Tang Dynasty Gilded Silver Plate with Feasting Inscriptions (唐代鎏金雙獅紋銀盤)**, representing imperial banquets, music, and celebration.",
    "meanings": {
      "es": "Felicitar, celebrar.",
      "pt-BR": "Para parabenizar, para comemorar",
      "de": "Zum Gratulieren, zum Feiern",
      "fr": "Pour féliciter, pour célébrer",
      "ru": "Поздравить, отпраздновать",
      "ko": "축하하다, 축하하다",
      "ja": "祝う、祝う",
      "lo": "ເພື່ອຊົມເຊີຍ, ສະເຫຼີມສະຫຼອງ",
      "th": "เพื่อแสดงความยินดีเพื่อเฉลิมฉลอง",
      "ms": "Untuk mengucapkan tahniah, untuk meraikan"
    },
    "origins": {
      "es": "El apellido He se originó en la aristocracia del estado de Qing, cambió de Qing (慶) durante la dinastía Han debido a los tabúes de nombres imperiales. Quiere felicitar, traer regalos y celebrar. Históricamente asociado con He Zhizhang, el poeta y calígrafo de la dinastía Tang. Su artefacto cultural es el **Plato de plata dorada de la dinastía Tang con inscripciones de banquete (唐代鎏金雙獅紋銀盤)**, que representa banquetes, música y celebraciones imperiales.",
      "pt-BR": "O sobrenome He originou-se da aristocracia do Estado Qing, alterado de Qing (慶) durante a Dinastia Han devido aos tabus de nomes imperiais. Ele quer parabenizar, trazer presentes e comemorar. Historicamente associado a He Zhizhang, o poeta e calígrafo da Dinastia Tang. Seu artefato cultural é a **Placa de Prata Dourada da Dinastia Tang com Inscrições de Festas (唐代鎏金雙獅紋銀盤)**, representando banquetes imperiais, música e celebração.",
      "de": "Der Nachname He stammt aus der Aristokratie des Qing-Staates und wurde während der Han-Dynastie aufgrund kaiserlicher Namenstabus von Qing (慶) geändert. Er meint, zu gratulieren, Geschenke zu bringen und zu feiern. Historisch gesehen mit He Zhizhang, dem Dichter und Kalligraphen der Tang-Dynastie, verbunden. Sein kulturelles Artefakt ist der vergoldete Silberteller der Tang-Dynastie mit Festinschriften (唐代鎏金雙獅紋銀盤)**, der kaiserliche Bankette, Musik und Feierlichkeiten darstellt.",
      "fr": "Le nom de famille He est originaire de l'aristocratie de l'État Qing, changé de Qing (慶) pendant la dynastie Han en raison des tabous sur les noms impériaux. Il veut féliciter, apporter des cadeaux et célébrer. Historiquement associé à He Zhizhang, poète et calligraphe de la dynastie Tang. Son artefact culturel est la **Plaque d'argent dorée de la dynastie Tang avec inscriptions de fête (唐代鎏金雙獅紋銀盤)**, représentant les banquets, la musique et les célébrations impériaux.",
      "ru": "Фамилия Хэ произошла от аристократии государства Цин и была изменена с Цин (慶) во время династии Хань из-за табу на имперские имена. Он означает поздравлять, приносить подарки и праздновать. Исторически связан с Хэ Чжичжаном, поэтом и каллиграфом династии Тан. Его культурным артефактом является **Позолоченная серебряная тарелка династии Тан с праздничными надписями (唐代鎏金雙獅紋銀盤)**, символизирующая императорские банкеты, музыку и праздники.",
      "ko": "허 성은 청나라 귀족에게서 유래되었으며, 한나라 때 황실 명칭의 금기 때문에 청(慶)에서 변경되었습니다. 축하하고, 선물을 가져오고, 축하한다는 의미입니다. 역사적으로 당나라 시인이자 서예가인 허지장(He Zhizhang)과 관련이 있습니다. 문화 유물은 **당나라 금은판(唐代鎏金雙獅紋銀盤)**으로 황실 연회, 음악, 축하 행사를 상징합니다.",
      "ja": "何姓は清国の貴族に由来し、皇帝名のタブーにより漢王朝時代に清（慶）から変更されました。祝福する、贈り物を持ってくる、祝うという意味です。歴史的には唐時代の詩人兼書家、何志章とのつながりが深い。その文化的工芸品は、**唐代鎏金雙士紋銀盤**であり、皇室の宴会、音楽、お祝いを表しています。",
      "lo": "ນາມສະກຸນ​ຂອງ​ພະອົງ​ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ຊົນ​ຊັ້ນ​ສູງ​ຂອງ​ລັດ​ຊິງ, ປ່ຽນ​ຈາກ​ເມືອງ​ຊິງ (慶) ​ໃນ​ສະ​ໄໝ​ລາຊະວົງ​ຮັນ​ຍ້ອນ​ມີ​ຂໍ້​ຫ້າມ​ຊື່​ຂອງ​ຈັກກະພັດ. ລາວຫມາຍເຖິງການຊົມເຊີຍ, ເອົາຂອງຂວັນ, ແລະສະເຫຼີມສະຫຼອງ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ He Zhizhang, ນັກ​ກະວີ​ແລະ​ນັກ​ຂຽນ​ໃນ​ລາຊະວົງ​ຖາງ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ແຜ່ນ​ເງິນ​ຂອງ​ລາ​ຊະ​ວົງ​ຖາງ​ຖາງ​ທີ່​ມີ​ຈາ​ລຶກ​ການ​ຊື່ນ​ຊົມ (唐代鎏金雙獅紋銀盤​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ການ​ລ້ຽງ​ຂອງ​ຈັກ​ກະ​ພັດ​, ດົນ​ຕີ​, ແລະ​ການ​ສະ​ເຫຼີມ​ສະ​ຫຼອງ​.",
      "th": "นามสกุลเหอมีต้นกำเนิดมาจากขุนนางของรัฐชิง เปลี่ยนจากชิง (慶) ในสมัยราชวงศ์ฮั่น เนื่องจากข้อห้ามในการใช้ชื่อจักรพรรดิ เขาหมายถึงการแสดงความยินดี นำของขวัญ และเฉลิมฉลอง มีความเกี่ยวข้องทางประวัติศาสตร์กับ He Zhizhang กวีและช่างเขียนอักษรสมัยราชวงศ์ถัง ศิลปวัตถุทางวัฒนธรรมคือ **จานเงินปิดทองสมัยราชวงศ์ถังพร้อมจารึกงานเลี้ยง (唐代鎏金雙獅紋銀盤)** ซึ่งเป็นตัวแทนของงานเลี้ยง ดนตรี และการเฉลิมฉลองของจักรพรรดิ",
      "ms": "Nama keluarga He berasal dari golongan bangsawan Negeri Qing, ditukar daripada Qing (慶) semasa Dinasti Han kerana pantang larang nama empayar. Dia bermaksud mengucapkan tahniah, membawa hadiah, dan meraikan. Dari segi sejarah dikaitkan dengan He Zhizhang, penyair dan kaligrafi Dinasti Tang. Artifak budayanya ialah **Piring Perak Berlapis Emas Dinasti Tang dengan Inskripsi Perayaan (唐代鎏金雙獅紋銀盤)**, mewakili jamuan, muzik dan perayaan empayar."
    }
  },
  {
    "character": "赖",
    "pinyin": "Lài",
    "meaning": "To rely on, depend; benefit",
    "origin": "The Lai surname originated from the State of Lai, a vassal state during the Spring and Autumn period, located in Henan. It represents dependence, community trust, and mutual benefit. Historically associated with Lai Kang, a philosopher. Its cultural artifact is the **Zhou Dynasty Bronze Cauldrons with Lineage Records (西周青銅鬲)**, representing family gatherings, cooking, and communal support.",
    "meanings": {
      "es": "Confiar, depender; beneficio",
      "pt-BR": "Confiar, depender; beneficiar",
      "de": "Sich darauf verlassen, abhängen; Nutzen",
      "fr": "Compter sur, dépendre; avantage",
      "ru": "Полагаться, зависеть; выгода",
      "ko": "의존하다, 의존하다; 혜택",
      "ja": "頼ること、依存すること。利点",
      "lo": "ຂຶ້ນກັບ, ຂຶ້ນກັບ; ຜົນປະໂຫຍດ",
      "th": "พึ่ง, พึ่ง; ผลประโยชน์",
      "ms": "Untuk bergantung, bergantung; faedah"
    },
    "origins": {
      "es": "El apellido Lai se originó en el estado de Lai, un estado vasallo durante el período de primavera y otoño, ubicado en Henan. Representa dependencia, confianza comunitaria y beneficio mutuo. Históricamente asociado con Lai Kang, un filósofo. Su artefacto cultural son los **Calderos de bronce de la dinastía Zhou con registros de linaje (西周青銅鬲)**, que representan reuniones familiares, cocina y apoyo comunitario.",
      "pt-BR": "O sobrenome Lai originou-se do Estado de Lai, estado vassalo durante o período da primavera e outono, localizado em Henan. Representa dependência, confiança da comunidade e benefício mútuo. Historicamente associado a Lai Kang, um filósofo. Seu artefato cultural são os **Caldeirões de Bronze da Dinastia Zhou com Registros de Linhagem (西周青銅鬲)**, representando reuniões familiares, culinária e apoio comunitário.",
      "de": "Der Nachname Lai stammt aus dem Bundesstaat Lai, einem Vasallenstaat in der Frühlings- und Herbstperiode in Henan. Es steht für Abhängigkeit, Vertrauen in die Gemeinschaft und gegenseitigen Nutzen. Historisch gesehen mit Lai Kang, einem Philosophen, verbunden. Sein kulturelles Artefakt sind die **Bronzekessel der Zhou-Dynastie mit Abstammungsaufzeichnungen (西周青銅鬲)**, die Familientreffen, Kochen und gemeinschaftliche Unterstützung repräsentieren.",
      "fr": "Le nom de famille Lai est originaire de l'État de Lai, un État vassal pendant la période des printemps et des automnes, situé dans le Henan. Cela représente la dépendance, la confiance de la communauté et le bénéfice mutuel. Historiquement associé à Lai Kang, un philosophe. Son artefact culturel est les **Chaudrons en bronze de la dynastie Zhou avec archives de lignée (西周青銅鬲)**, représentant les réunions de famille, la cuisine et le soutien communautaire.",
      "ru": "Фамилия Лай произошла от штата Лай, вассального государства в период весны и осени, расположенного в провинции Хэнань. Он символизирует зависимость, доверие сообщества и взаимную выгоду. Исторически связан с философом Лай Кангом. Его культурным артефактом являются **Бронзовые котлы династии Чжоу с записями о происхождении (西周青銅鬲)**, символизирующие семейные собрания, приготовление пищи и общественную поддержку.",
      "ko": "라이(Lai) 성은 춘추시대 허난(河南)성에 위치한 가신국이었던 라이(象)국에서 유래했다. 이는 의존성, 공동체 신뢰 및 상호 이익을 나타냅니다. 역사적으로 철학자 라이강(Lai Kang)과 관련이 있습니다. 그 문화 유물은 가족 모임, 요리 및 공동 지원을 나타내는 **주나라 청동 가마솥(서周青銅鬲)**입니다.",
      "ja": "ライ姓は、河南省にあった春秋時代の属国であるライ州に由来します。それは依存、コミュニティの信頼、相互利益を表します。哲学者ライ・カンと歴史的に深い関係がある。その文化的遺物は、**周王朝の血統記録付き青銅釜 (西周青銅鬲)** で、家族の集まり、料理、共同体支援を表しています。",
      "lo": "ນາມສະກຸນ Lai ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ລັດ Lai, ລັດ​ວິ​ສາ​ຫະກິດ​ໃນ​ໄລຍະ​ລະດູ​ໃບ​ໄມ້​ປົ່ງ​ແລະ​ລະດູ​ໃບ​ໄມ້​ປົ່ງ, ຕັ້ງ​ຢູ່​ແຂວງ Henan. ມັນສະແດງເຖິງການເພິ່ງພາອາໄສ, ຄວາມໄວ້ວາງໃຈຂອງຊຸມຊົນ, ແລະຜົນປະໂຫຍດເຊິ່ງກັນແລະກັນ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Lai Kang, ນັກປັດຊະຍາ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ມັນ​ແມ່ນ **​ເຄື່ອງ​ປັ້ນ​ດິນ​ເຜົາ​ທອງ​ສຳ​ເລັດ​ຂອງ​ລາຊະວົງ​ໂຈ່​ວ​ທີ່​ມີ​ບັນ​ທຶກ​ເຊື້ອ​ສາຍ (西周青銅鬲)** ເຊິ່ງ​ເປັນ​ຕົວ​ແທນ​ໃຫ້​ແກ່​ການ​ເຕົ້າ​ໂຮມ​ຄອບ​ຄົວ, ການ​ປຸງ​ແຕ່ງ​ອາ​ຫານ, ແລະ​ການ​ຊ່ວຍ​ເຫຼືອ​ຂອງ​ຊຸມ​ຊົນ.",
      "th": "นามสกุลไหลมีต้นกำเนิดมาจากรัฐไหล ซึ่งเป็นรัฐข้าราชบริพารในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งตั้งอยู่ในมณฑลเหอหนาน แสดงถึงการพึ่งพาอาศัยกัน ความไว้วางใจจากชุมชน และผลประโยชน์ร่วมกัน มีประวัติเกี่ยวข้องกับลายคังนักปรัชญา สิ่งประดิษฐ์ทางวัฒนธรรมของมันคือ **หม้อต้มสำริดของราชวงศ์โจวพร้อมบันทึกเชื้อสาย (西周青銅鬲)** ซึ่งเป็นตัวแทนของการสังสรรค์ในครอบครัว การทำอาหาร และการสนับสนุนจากชุมชน",
      "ms": "Nama keluarga Lai berasal dari Negeri Lai, sebuah negeri bawahan semasa musim Bunga dan Musim Luruh, yang terletak di Henan. Ia mewakili pergantungan, kepercayaan masyarakat, dan faedah bersama. Dari segi sejarah dikaitkan dengan Lai Kang, seorang ahli falsafah. Artifak budayanya ialah **Kali Gangsa Dinasti Zhou dengan Rekod Keturunan (西周青銅鬲)**, mewakili perhimpunan keluarga, memasak dan sokongan komunal."
    }
  },
  {
    "character": "龚",
    "pinyin": "Gōng",
    "meaning": "To respect, polite; to provide",
    "origin": "The Gong surname originated from the ancient State of Gong during the Spring and Autumn period. The character represents respect, politeness, and providing support to ancestors. Historically associated with Gong Zizhen, the Qing Dynasty reform poet. Its cultural artifact is the **Song Dynasty Scholar Painting 'Literati Gathering' (宋代文會圖)**, representing respect, academic exchange, and polite scholarly rituals.",
    "meanings": {
      "es": "Respetar, educado; proporcionar",
      "pt-BR": "Respeitar, educado; para fornecer",
      "de": "Respektieren, höflich; bereitzustellen",
      "fr": "Respecter, poli; fournir",
      "ru": "Уважать, вежливый; предоставить",
      "ko": "존경하고 예의 바르게 행동하십시오. 제공하다",
      "ja": "敬意を払うこと、礼儀正しいこと。提供する",
      "lo": "ເຄົາລົບ, ສຸພາບ; ເພື່ອສະຫນອງ",
      "th": "เคารพสุภาพ; เพื่อให้",
      "ms": "Untuk menghormati, sopan; untuk menyediakan"
    },
    "origins": {
      "es": "El apellido Gong se originó en el antiguo Estado de Gong durante el período de primavera y otoño. El personaje representa respeto, cortesía y apoyo a los antepasados. Históricamente asociado con Gong Zizhen, el poeta reformista de la dinastía Qing. Su artefacto cultural es la **Pintura de eruditos de la dinastía Song 'Reunión de literatos' (宋代文會圖)**, que representa el respeto, el intercambio académico y los rituales académicos educados.",
      "pt-BR": "O sobrenome Gong originou-se do antigo estado de Gong durante o período de primavera e outono. O personagem representa respeito, educação e apoio aos ancestrais. Historicamente associado a Gong Zizhen, o poeta reformista da Dinastia Qing. Seu artefato cultural é a **Pintura Acadêmica da Dinastia Song 'Reunião de Literários' (宋代文會圖)**, representando respeito, intercâmbio acadêmico e rituais acadêmicos educados.",
      "de": "Der Familienname Gong entstand im alten Bundesstaat Gong während der Frühlings- und Herbstperiode. Der Charakter steht für Respekt, Höflichkeit und die Unterstützung der Vorfahren. Historisch gesehen mit Gong Zizhen, dem Reformdichter der Qing-Dynastie, verbunden. Sein kulturelles Artefakt ist das **Gelehrtengemälde „Literati Gathering“ (宋代文會圖) aus der Song-Dynastie**, das Respekt, akademischen Austausch und höfliche wissenschaftliche Rituale symbolisiert.",
      "fr": "Le nom de famille Gong est originaire de l'ancien État de Gong pendant la période des printemps et des automnes. Le personnage représente le respect, la politesse et le soutien aux ancêtres. Historiquement associé à Gong Zizhen, le poète réformateur de la dynastie Qing. Son artefact culturel est la **Peinture savante de la dynastie Song « Rassemblement des lettrés » (宋代文會圖)**, représentant le respect, les échanges académiques et les rituels savants polis.",
      "ru": "Фамилия Гонг произошла от древнего штата Гонг в период весны и осени. Персонаж олицетворяет уважение, вежливость и поддержку предков. Исторически связан с Гун Цзычжэнем, поэтом-реформатором династии Цин. Его культурным артефактом является **Картина ученых династии Сун «Собрание литераторов» (宋代文會圖)**, олицетворяющая уважение, академический обмен и вежливые научные ритуалы.",
      "ko": "공(孔) 성씨는 춘추시대 공(孝)나라의 고대 성(姓)에서 유래하였다. 캐릭터는 존경, 공손함, 조상에 대한 지원을 나타냅니다. 역사적으로 청나라 개혁 시인 공자진과 관련이 있다. 그 문화유물은 **송나라 학자 그림 '문인 모임'(宋代文會圖)**으로, 존경과 학술 교류, 예의바른 학문적 의례를 상징합니다.",
      "ja": "Gong 姓は、春秋時代の古代 Gong 国家に由来します。この文字は、先祖への敬意、礼儀正しさ、支援を表しています。歴史的には清朝の改革派詩人、貢子鎮と深い関係がある。その文化的遺物は、**宋代文會圖という学者の絵画「文人集い」**であり、敬意、学術交流、礼儀正しい学術儀式を表しています。",
      "lo": "ນາມສະກຸນ Gong ມີຕົ້ນກຳເນີດມາຈາກລັດໂກງບູຮານໃນລະດູໃບໄມ້ປົ່ງ ແລະລະດູໃບໄມ້ປົ່ງ. ລັກສະນະສະແດງເຖິງຄວາມເຄົາລົບ, ຄວາມສຸພາບ, ແລະໃຫ້ການສະໜັບສະໜູນບັນພະບຸລຸດ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Gong Zizhen, ນັກ​ກະວີ​ປະຕິ​ຮູບ​ລາຊະວົງ​ຊິງ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ແຕ້ມ​ຮູບ​ນັກ​ສຶກ​ສາ​ລາ​ຊະ​ວົງ​ເພງ 'ການ​ເຕົ້າ​ໂຮມ​ຄວາມ​ຮູ້​ຫນັງ​ສື​' (宋代文會圖​)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ເຄົາ​ລົບ​, ການ​ແລກ​ປ່ຽນ​ທາງ​ດ້ານ​ວິ​ຊາ​ການ​, ແລະ​ພິ​ທີ​ການ​ທາງ​ດ້ານ​ສຸ​ຂະ​ພາບ​.",
      "th": "นามสกุลฆ้องมีต้นกำเนิดมาจากรัฐฆ้องโบราณในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ตัวละครแสดงถึงความเคารพ ความสุภาพ และการสนับสนุนบรรพบุรุษ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Gong Zizhen กวีปฏิรูปราชวงศ์ชิง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภาพวาดนักวิชาการสมัยราชวงศ์ซ่ง 'การรวบรวมวรรณกรรม' (宋代文會圖)** ซึ่งแสดงถึงความเคารพ การแลกเปลี่ยนทางวิชาการ และพิธีกรรมทางวิชาการที่สุภาพ",
      "ms": "Nama keluarga Gong berasal dari Negeri Gong purba semasa musim Bunga dan Musim Luruh. Watak itu mewakili rasa hormat, kesopanan, dan memberikan sokongan kepada nenek moyang. Dari segi sejarah dikaitkan dengan Gong Zizhen, penyair pembaharuan Dinasti Qing. Artifak budayanya ialah **Lukisan Cendekiawan Dinasti Lagu 'Perhimpunan Sasterawan' (宋代文會圖)**, mewakili penghormatan, pertukaran akademik dan ritual ilmiah yang sopan."
    }
  },
  {
    "character": "文",
    "pinyin": "Wén",
    "meaning": "Culture, writing, literature; refined",
    "origin": "The Wen surname originated from descendants of King Wen of Zhou (Zhou Wen Wang), who laid the cultural and philosophical foundations of the Zhou Dynasty. The character represents literature, refined culture, and writing. Historically associated with Wen Tianxiang, the loyal Song Dynasty general who wrote 'Song of Righteousness.' Its cultural artifact is the **Song Dynasty Hand-carved Inkstones (宋代龍紋端硯)**, representing scholar culture and writing.",
    "meanings": {
      "es": "Cultura, escritura, literatura; refinado",
      "pt-BR": "Cultura, escrita, literatura; refinado",
      "de": "Kultur, Schreiben, Literatur; raffiniert",
      "fr": "Culture, écriture, littérature ; raffiné",
      "ru": "Культура, письменность, литература; изысканный",
      "ko": "문화, 글쓰기, 문학; 세련된",
      "ja": "文化、執筆、文学。洗練された",
      "lo": "ວັດທະນະທໍາ, ການຂຽນ, ວັນນະຄະດີ; ທີ່ຫລອມໂລຫະ",
      "th": "วัฒนธรรม การเขียน วรรณกรรม; กลั่น",
      "ms": "Budaya, penulisan, kesusasteraan; diperhalusi"
    },
    "origins": {
      "es": "El apellido Wen se originó en los descendientes del rey Wen de Zhou (Zhou Wen Wang), quien sentó las bases culturales y filosóficas de la dinastía Zhou. El personaje representa la literatura, la cultura refinada y la escritura. Históricamente asociado con Wen Tianxiang, el leal general de la dinastía Song que escribió 'Canción de justicia'. Su artefacto cultural son las **Piedras de entintar talladas a mano de la dinastía Song (宋代龍紋端硯)**, que representan la cultura y la escritura académica.",
      "pt-BR": "O sobrenome Wen originou-se dos descendentes do Rei Wen de Zhou (Zhou Wen Wang), que lançou as bases culturais e filosóficas da Dinastia Zhou. O personagem representa literatura, cultura refinada e escrita. Historicamente associado a Wen Tianxiang, o leal general da Dinastia Song que escreveu 'Canção da Justiça'. Seu artefato cultural são as **Pedras de Tinta Esculpidas à Mão da Dinastia Song (宋代龍紋端硯)**, representando a cultura e a escrita acadêmica.",
      "de": "Der Nachname Wen stammt von Nachkommen von König Wen von Zhou (Zhou Wen Wang), der die kulturellen und philosophischen Grundlagen der Zhou-Dynastie legte. Die Figur repräsentiert Literatur, raffinierte Kultur und Schrift. Historisch gesehen mit Wen Tianxiang verbunden, dem loyalen General der Song-Dynastie, der „Lied der Gerechtigkeit“ schrieb. Sein kulturelles Artefakt sind die **handgeschnitzten Tintensteine ​​aus der Song-Dynastie (宋代龍紋端硯)**, die die Gelehrtenkultur und das Schreiben repräsentieren.",
      "fr": "Le nom de famille Wen provient des descendants du roi Wen de Zhou (Zhou Wen Wang), qui a jeté les bases culturelles et philosophiques de la dynastie Zhou. Le personnage représente la littérature, la culture raffinée et l'écriture. Historiquement associé à Wen Tianxiang, le fidèle général de la dynastie Song qui a écrit « Chanson de la justice ». Son artefact culturel est les **pierres à encre sculptées à la main de la dynastie Song (宋代龍紋端硯)**, représentant la culture et l'écriture savantes.",
      "ru": "Фамилия Вэнь произошла от потомков короля Чжоу Вэнь (Чжоу Вэнь Ван), который заложил культурные и философские основы династии Чжоу. Персонаж представляет литературу, изысканную культуру и письмо. Исторически связан с Вэнь Тяньсяном, верным генералом династии Сун, написавшим «Песнь о праведности». Его культурным артефактом являются **Вырезанные вручную чернильные камни времен династии Сун (宋代龍紋端硯)**, представляющие научную культуру и письменность.",
      "ko": "문(文) 성은 주(周) 왕조의 문화적, 철학적 토대를 마련한 주(周)의 문왕(周文王)의 후손에게서 유래되었습니다. 문자는 문학, 세련된 문화, 글쓰기를 상징합니다. 역사적으로 '의의 노래'를 쓴 송나라의 충성스러운 장군 Wen Tianxiang과 관련이 있습니다. 문화유물은 **송대손조각벼루(宋代龍紋端硯)**로 학자문화와 문예를 대표합니다.",
      "ja": "温姓は、周王朝の文化的および哲学的基礎を築いた周の文王 (周文王) の子孫に由来します。この文字は文学、洗練された文化、文章を表します。歴史的には、「義の歌」を書いた宋代の忠実な将軍、文天祥と関係があります。その文化財は **宋代龍紋端硯** であり、学者の文化と文字を代表しています。",
      "lo": "ນາມສະກຸນ Wen ມີຕົ້ນກຳເນີດມາຈາກເຊື້ອສາຍຂອງກະສັດ ເວີນໂຈ່ວ (Zhou Wen Wang), ຜູ້ທີ່ໄດ້ວາງພື້ນຖານວັດທະນະທຳ ແລະ ປັດຊະຍາຂອງລາຊະວົງໂຈວ. ຕົວລະຄອນສະແດງເຖິງວັນນະຄະດີ, ວັດທະນະທໍາທີ່ຫລອມໂລຫະ, ແລະການຂຽນ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Wen Tianxiang, ນາຍພົນຂອງລາຊະວົງ Song ທີ່ຈົງຮັກພັກດີທີ່ຂຽນ 'ເພງແຫ່ງຄວາມຊອບທໍາ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຄື່ອງ​ແກະ​ສະ​ຫຼັກ​ດ້ວຍ​ມື​ໃນ​ສະ​ໄຫມ​ລາຊະ​ວົງ Song (宋代龍紋端硯​)**​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ວັດ​ທະ​ນະ​ທໍາ​ແລະ​ການ​ຂຽນ​.",
      "th": "นามสกุลเหวินมีต้นกำเนิดมาจากทายาทของกษัตริย์เหวินแห่งโจว (โจวเหวินหวาง) ซึ่งเป็นผู้วางรากฐานทางวัฒนธรรมและปรัชญาของราชวงศ์โจว ตัวละครแสดงถึงวรรณกรรม วัฒนธรรมอันประณีต และงานเขียน มีความเกี่ยวข้องทางประวัติศาสตร์กับเหวิน เทียนเซียง นายพลราชวงศ์ซ่งผู้ภักดี ผู้เขียนบทเพลงแห่งความชอบธรรม ศิลปวัตถุทางวัฒนธรรมคือ **หินหมึกแกะสลักด้วยมือของราชวงศ์ซ่ง (宋代龍紋端硯)** ซึ่งเป็นตัวแทนของวัฒนธรรมนักวิชาการและการเขียน",
      "ms": "Nama keluarga Wen berasal daripada keturunan Raja Wen dari Zhou (Zhou Wen Wang), yang meletakkan asas budaya dan falsafah Dinasti Zhou. Watak itu mewakili sastera, budaya halus, dan penulisan. Dari segi sejarah dikaitkan dengan Wen Tianxiang, jeneral Dinasti Song yang setia yang menulis 'Song of Righteousness.' Artifak budayanya ialah **Batu Tinta Ukiran Tangan Dinasti Lagu (宋代龍紋端硯)**, yang mewakili budaya dan tulisan cendekiawan."
    }
  },
  {
    "character": "庞",
    "pinyin": "Páng",
    "meaning": "Vast, huge, grand; face",
    "origin": "The Pang surname originated from the royal Ji family of the Zhou Dynasty, granted to a noble who ruled a fief with grand mountains. The character represents vastness, grand scale, and broad-mindedness. Historically associated with Pang Tong, a strategist during the Three Kingdoms period. Its cultural artifact is the **Han Dynasty Jade Burial Ornaments (漢代玉衣飾)**, representing the grand scale and luxury of the Han imperial family.",
    "meanings": {
      "es": "Vasto, enorme, grandioso; rostro",
      "pt-BR": "Vasto, enorme, grandioso; face",
      "de": "Riesig, riesig, großartig; Gesicht",
      "fr": "Vaste, immense, grandiose ; affronter",
      "ru": "Огромный, огромный, величественный; лицо",
      "ko": "광대하고, 거대하고, 웅장합니다. 얼굴",
      "ja": "広大、巨大、壮大。顔",
      "lo": "ກວ້າງໃຫຍ່, ໃຫຍ່, ໃຫຍ່; ໃບຫນ້າ",
      "th": "ใหญ่โต, ใหญ่โต, ใหญ่โต; ใบหน้า",
      "ms": "Luas, besar, besar; muka"
    },
    "origins": {
      "es": "El apellido Pang se originó en la familia real Ji de la dinastía Zhou, otorgado a un noble que gobernaba un feudo con grandes montañas. El personaje representa inmensidad, gran escala y amplitud de miras. Históricamente asociado con Pang Tong, un estratega durante el período de los Tres Reinos. Su artefacto cultural son los **Adornos funerarios de jade de la dinastía Han (漢代玉衣飾)**, que representan la gran escala y el lujo de la familia imperial Han.",
      "pt-BR": "O sobrenome Pang originou-se da família real Ji da Dinastia Zhou, concedido a um nobre que governava um feudo com grandes montanhas. O personagem representa vastidão, grande escala e mente aberta. Historicamente associado a Pang Tong, um estrategista durante o período dos Três Reinos. Seu artefato cultural são os **Ornamentos Funerários de Jade da Dinastia Han (漢代玉衣飾)**, representando a grande escala e o luxo da família imperial Han.",
      "de": "Der Nachname Pang stammt aus der königlichen Ji-Familie der Zhou-Dynastie und wurde einem Adligen verliehen, der ein Lehen mit großen Bergen regierte. Der Charakter steht für Weite, Großartigkeit und Aufgeschlossenheit. Historisch gesehen mit Pang Tong verbunden, einem Strategen während der Zeit der Drei Königreiche. Sein kulturelles Artefakt sind die **Grabornamente aus Jade aus der Han-Dynastie (漢代玉衣飾)**, die den großen Umfang und Luxus der Han-Kaiserfamilie repräsentieren.",
      "fr": "Le nom de famille Pang provient de la famille royale Ji de la dynastie Zhou, accordé à un noble qui dirigeait un fief avec de grandes montagnes. Le personnage représente l’immensité, la grandeur et la largeur d’esprit. Historiquement associé à Pang Tong, un stratège de la période des Trois Royaumes. Son artefact culturel est les **Ornements funéraires en jade de la dynastie Han (漢代玉衣飾)**, représentant la grande échelle et le luxe de la famille impériale Han.",
      "ru": "Фамилия Пан произошла от королевской семьи Цзи династии Чжоу и была пожалована дворянину, правившему феодальным владением с величественными горами. Персонаж олицетворяет необъятность, грандиозность и широту взглядов. Исторически связан с Пан Тонгом, стратегом периода Троецарствия. Его культурным артефактом являются **Нефритовые погребальные украшения династии Хань (漢代玉衣飾)**, олицетворяющие масштабы и роскошь императорской семьи Хань.",
      "ko": "방씨의 성씨는 주(周)나라 기씨(桂氏)의 성(姓)에서 유래되었으며, 큰 산이 있는 봉토를 다스리는 귀족에게 하사되었습니다. 캐릭터는 광대함, 웅장한 규모, 넓은 마음을 나타냅니다. 역사적으로 삼국시대의 전략가 방통과 관련이 있다. 문화재는 **한대옥장신구(한대玉衣飾)**로 한황실의 장엄함과 사치를 상징합니다.",
      "ja": "龐姓は周王朝の王家吉家に由来し、雄大な山々のある領地を統治する貴族に与えられました。この文字は広大さ、壮大な規模、広い心を表します。三国時代の戦略家、龐統と歴史的に関係がある。その文化財は **漢代玉衣飾** で、漢皇室の壮大な規模と豪華さを表しています。",
      "lo": "ນາມສະກຸນ Pang ມາຈາກລາຊະວົງ Ji ຂອງລາຊະວົງ Zhou, ມອບໃຫ້ຜູ້ມີກຽດທີ່ປົກຄອງ fief ກັບພູເຂົາໃຫຍ່. ຕົວລະຄອນສະແດງເຖິງຄວາມກວ້າງໃຫຍ່ໄພສານ, ຂະໜາດໃຫຍ່, ແລະຈິດໃຈທີ່ກວ້າງຂວາງ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ​ປາງ​ຕົງ, ນັກ​ຍຸດ​ທະ​ສາດ​ໃນ​ໄລຍະ​ສາມ​ອານາຈັກ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຄື່ອງ​ປະ​ດັບ​ຝັງ​ສົບ Jade ລາຊະ​ວົງ Han (漢代玉衣飾)**, ເປັນ​ຕົວ​ແທນ​ຂອງ​ຂະ​ຫນາດ​ໃຫຍ່​ແລະ​ຟຸ່ມ​ເຟືອຍ​ຂອງ​ຄອບ​ຄົວ Han imperial.",
      "th": "นามสกุลปางมีต้นกำเนิดมาจากราชวงศ์จีแห่งราชวงศ์โจว ซึ่งมอบให้กับขุนนางผู้ปกครองศักดินาด้วยภูเขาอันยิ่งใหญ่ ตัวละครแสดงถึงความใหญ่โต ขนาดมหึมา และจิตใจที่กว้างขวาง มีความเกี่ยวข้องกับปางตองซึ่งเป็นนักยุทธศาสตร์ในสมัยสามก๊ก สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **เครื่องประดับฝังศพหยกราชวงศ์ฮั่น (漢代玉衣飾)** ซึ่งแสดงถึงความยิ่งใหญ่และความหรูหราของราชวงศ์ฮั่น",
      "ms": "Nama keluarga Pang berasal daripada keluarga diraja Ji dari Dinasti Zhou, diberikan kepada seorang bangsawan yang memerintah sebuah pergunungan yang besar. Watak itu mewakili keluasan, skala besar, dan pemikiran yang luas. Dari segi sejarah dikaitkan dengan Pang Tong, ahli strategi semasa zaman Tiga Kerajaan. Artifak budayanya ialah **Hiasan Pengebumian Jed Dinasti Han (漢代玉衣飾)**, mewakili skala besar dan kemewahan keluarga empayar Han."
    }
  },
  {
    "character": "樊",
    "pinyin": "Fán",
    "meaning": "Fence, hedge; cage",
    "origin": "The Fan surname originated from the fief of Fan during the Zhou Dynasty, granted to Zhong Shanfu, a legendary minister. The character represents fences, protection, and agricultural boundaries. Historically associated with Fan Kuai, the general who saved Liu Bang during the Feast at Hong Gate. Its cultural artifact is the **Han Dynasty Bronze Wine Containers with Animal Designs (漢代銅鍪)**, representing loyalty and feasting.",
    "meanings": {
      "es": "Valla, seto; jaula",
      "pt-BR": "Cerca, cerca viva; jaula",
      "de": "Zaun, Hecke; Käfig",
      "fr": "Clôture, haie ; cage",
      "ru": "Забор, живая изгородь; клетка",
      "ko": "울타리, 헤지; 새장",
      "ja": "フェンス、生垣;ケージ",
      "lo": "ຮົ້ວ, hedge; ຄອກ",
      "th": "รั้ว, รั้ว; กรง",
      "ms": "Pagar, pagar; sangkar"
    },
    "origins": {
      "es": "El apellido Fan se originó en el feudo de Fan durante la dinastía Zhou, otorgado a Zhong Shanfu, un ministro legendario. El personaje representa vallas, protección y límites agrícolas. Históricamente asociado con Fan Kuai, el general que salvó a Liu Bang durante la Fiesta en Hong Gate. Su artefacto cultural son los **Contenedores de vino de bronce con diseños de animales de la dinastía Han (漢代銅鍪)**, que representan la lealtad y el banquete.",
      "pt-BR": "O sobrenome Fan originou-se do feudo de Fan durante a Dinastia Zhou, concedido a Zhong Shanfu, um ministro lendário. O personagem representa cercas, proteção e limites agrícolas. Historicamente associado a Fan Kuai, o general que salvou Liu Bang durante a Festa em Hong Gate. Seu artefato cultural são os **Recipientes de Vinho de Bronze da Dinastia Han com Desenhos de Animais (漢代銅鍪)**, representando lealdade e festa.",
      "de": "Der Nachname Fan entstand aus dem Lehen Fan während der Zhou-Dynastie, das Zhong Shanfu, einem legendären Minister, verliehen wurde. Der Charakter repräsentiert Zäune, Schutz und landwirtschaftliche Grenzen. Historisch gesehen mit Fan Kuai verbunden, dem General, der Liu Bang während des Festes am Hong Gate rettete. Sein kulturelles Artefakt sind die **Bronze-Weinbehälter aus der Han-Dynastie mit Tiermotiven (漢代銅鍪)**, die Treue und Festlichkeit symbolisieren.",
      "fr": "Le nom de famille Fan provient du fief de Fan sous la dynastie Zhou, accordé à Zhong Shanfu, un ministre légendaire. Le personnage représente les clôtures, la protection et les limites agricoles. Historiquement associé à Fan Kuai, le général qui a sauvé Liu Bang lors de la fête à la porte de Hong. Son artefact culturel est les **Récipients à vin en bronze de la dynastie Han avec des motifs d'animaux (漢代銅鍪)**, représentant la loyauté et les festins.",
      "ru": "Фамилия Фань произошла от феодального владения Фань во времена династии Чжоу, подаренного Чжун Шаньфу, легендарному министру. Персонаж представляет заборы, защиту и сельскохозяйственные границы. Исторически связан с Фань Куай, генералом, который спас Лю Банга во время пира у ворот Хун. Его культурным артефактом являются **Бронзовые винные контейнеры династии Хань с рисунками животных (漢代銅鍪)**, олицетворяющие верность и пиршество.",
      "ko": "범 성(象姓)은 주(周)나라 때 전설적인 장관 종산부(忠山富)에게 하사된 봉토에서 유래했다. 캐릭터는 울타리, 보호, 농업 경계를 나타냅니다. 역사적으로 홍문(Hong Gate)의 잔치 동안 Liu Bang을 구한 장군 Fan Kuai와 관련이 있습니다. 문화유물은 충성과 잔치를 상징하는 **한대 동물문양 청동주 용기**입니다.",
      "ja": "樊姓は、周王朝時代に伝説的な大臣、鍾善福に与えられた樊の領地に由来します。この文字は、フェンス、保護、農業境界を表します。歴史的には、紅門での宴の最中に劉邦を救った将軍、范巌と関係があります。その文化的工芸品は、忠誠心と祝宴を表す **漢代銅鍪動物文様青銅酒器** です。",
      "lo": "ນາມສະກຸນ Fan ແມ່ນມາຈາກ fief ຂອງ Fan ໃນລາຊະວົງ Zhou, ມອບໃຫ້ Zhong Shanfu, ລັດຖະມົນຕີຕໍານານ. ລັກສະນະເປັນຕົວແທນຂອງຮົ້ວ, ການປົກປ້ອງ, ແລະເຂດແດນກະສິກໍາ. ມີ​ຄວາມ​ກ່ຽວ​ພັນ​ກັບ​ທ່ານ Fan Kuai, ນາຍ​ພົນ​ຜູ້​ຊ່ວຍ​ປະ​ຢັດ Liu Bang ໃນ​ລະ​ຫວ່າງ​ງານ​ລ້ຽງ​ຢູ່​ປະ​ຕູ Hong. ວັດ​ທະ​ນະ​ທຳ​ຂອງ​ມັນ​ແມ່ນ **ເຄື່ອງ​ບັນ​ຈຸ​ເຫຼົ້າ​ແວງ​ທອງ​ສຳ​ລິດ​ຂອງ​ລາຊະ​ວົງ​ຮັນ​ທີ່​ມີ​ຮູບ​ແບບ​ສັດ (漢代銅鍪)** ເຊິ່ງ​ເປັນ​ຕົວ​ແທນ​ໃຫ້​ແກ່​ຄວາມ​ສັດ​ຊື່​ແລະ​ງານ​ລ້ຽງ.",
      "th": "นามสกุลฟานมีต้นกำเนิดมาจากศักดินาของฟ่านในสมัยราชวงศ์โจว ซึ่งมอบให้กับจงซานฟู่ ซึ่งเป็นรัฐมนตรีในตำนาน ตัวละครนี้สื่อถึงรั้ว การป้องกัน และขอบเขตทางการเกษตร ประวัติศาสตร์เกี่ยวข้องกับ Fan Kuai นายพลผู้ช่วย Liu Bang ในระหว่างงานเลี้ยงที่ประตูหง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภาชนะบรรจุไวน์สำริดลายสัตว์สมัยราชวงศ์ฮั่น (漢代銅鍪)** ซึ่งแสดงถึงความภักดีและการเลี้ยงฉลอง",
      "ms": "Nama keluarga Fan berasal dari wilayah Fan semasa Dinasti Zhou, diberikan kepada Zhong Shanfu, seorang menteri legenda. Watak mewakili pagar, perlindungan, dan sempadan pertanian. Dari segi sejarah dikaitkan dengan Fan Kuai, jeneral yang menyelamatkan Liu Bang semasa Perayaan di Hong Gate. Artifak budayanya ialah **Bekas Wain Gangsa Dinasti Han dengan Reka Bentuk Haiwan (漢代銅鍪)**, mewakili kesetiaan dan jamuan."
    }
  },
  {
    "character": "兰",
    "pinyin": "Lán",
    "meaning": "Orchid; elegant",
    "origin": "The Lan surname originated from the royal Ji family of the State of Zheng during the Spring and Autumn period, where a prince was named Lan (Orchid) due to a dream about orchids. The orchid represents elegance, purity, and scholar virtue. Historically associated with Lan Mao, a Ming dynasty botanist. Its cultural artifact is the **Song Dynasty Album Leaf Paintings of Orchids (宋代蘭花圖頁)**, representing the elegant, quiet beauty of the flower.",
    "meanings": {
      "es": "Orquídea; elegante",
      "pt-BR": "Orquídea; elegante",
      "de": "Orchidee; elegant",
      "fr": "Orchidée; élégant",
      "ru": "Орхидея; элегантный",
      "ko": "난초; 우아한",
      "ja": "蘭;エレガント",
      "lo": "ດອກກ້ວຍໄມ້; ສະຫງ່າງາມ",
      "th": "กล้วยไม้; สง่างาม",
      "ms": "Orkid; anggun"
    },
    "origins": {
      "es": "El apellido Lan se originó en la familia real Ji del estado de Zheng durante el período de primavera y otoño, donde un príncipe fue nombrado Lan (Orquídea) debido a un sueño sobre orquídeas. La orquídea representa elegancia, pureza y virtud erudita. Históricamente asociado con Lan Mao, un botánico de la dinastía Ming. Su artefacto cultural es el **Álbum de pinturas de hojas de orquídeas de la dinastía Song (宋代蘭花圖頁)**, que representa la belleza elegante y tranquila de la flor.",
      "pt-BR": "O sobrenome Lan originou-se da família real Ji do estado de Zheng durante o período da primavera e outono, onde um príncipe foi nomeado Lan (Orquídea) devido a um sonho com orquídeas. A orquídea representa elegância, pureza e virtude acadêmica. Historicamente associado a Lan Mao, um botânico da dinastia Ming. Seu artefato cultural é o **Álbum de Pinturas de Orquídeas em Folhas do Álbum da Dinastia Song (宋代蘭花圖頁)**, representando a beleza elegante e tranquila da flor.",
      "de": "Der Familienname Lan stammt aus der königlichen Ji-Familie des Bundesstaates Zheng während der Frühlings- und Herbstzeit, wo ein Prinz aufgrund eines Traums von Orchideen den Namen Lan (Orchidee) erhielt. Die Orchidee steht für Eleganz, Reinheit und gelehrte Tugend. Historisch gesehen mit Lan Mao verbunden, einem Botaniker der Ming-Dynastie. Sein kulturelles Artefakt sind die **Albumblattgemälde von Orchideen aus der Song-Dynastie (宋代蘭花圖頁)**, die die elegante, ruhige Schönheit der Blume darstellen.",
      "fr": "Le nom de famille Lan provient de la famille royale Ji de l'État de Zheng pendant la période des printemps et des automnes, où un prince était nommé Lan (Orchidée) en raison d'un rêve sur les orchidées. L'orchidée représente l'élégance, la pureté et la vertu érudite. Historiquement associé à Lan Mao, un botaniste de la dynastie Ming. Son artefact culturel est les **Tableaux d'orchidées sur feuilles d'album de la dynastie Song (宋代蘭花圖頁)**, représentant la beauté élégante et tranquille de la fleur.",
      "ru": "Фамилия Лан произошла от королевской семьи Цзи штата Чжэн в период весны и осени, где принца звали Лан (Орхидея) из-за сна об орхидеях. Орхидея олицетворяет элегантность, чистоту и ученую добродетель. Исторически связан с Лань Мао, ботаником династии Мин. Его культурным артефактом является **Картина листьев орхидей из альбома династии Сун (宋代蘭花圖頁)**, олицетворяющая элегантную, тихую красоту цветка.",
      "ko": "란 성(蘭姓)은 춘추시대 정국(鄭國) 왕실 지씨(求國)의 가문에서 유래한 것으로, 난초에 대한 꿈을 꾼 왕자의 이름을 란(난)으로 지었다. 난초는 우아함, 순수함, 학자적 미덕을 상징합니다. 역사적으로 명나라 식물학자인 란마오(Lan Mao)와 관련이 있습니다. 그 문화재는 꽃의 우아하고 고요한 아름다움을 표현한 **송대난초화(宋代蘭꽃圖頁)**입니다.",
      "ja": "蘭の姓は、春秋時代の鄭州の王家吉家に由来し、王子が蘭の夢にちなんで蘭（蘭）と名付けられました。蘭は優雅さ、純粋さ、学者の美徳を表します。明代の植物学者ラン・マオと歴史的に関わりがある。その文化的遺物は、**宋代蘭花圖頁**であり、花の優雅で静かな美しさを表しています。",
      "lo": "ນາມສະກຸນ ລານ ມີຕົ້ນກຳເນີດມາຈາກຄອບຄົວລາດຊະວົງ ຈີ ແຫ່ງລັດ ເຈີ້ງ ໃນຊ່ວງລະດູໃບໄມ້ປົ່ງ ແລະ ລະດູໃບໄມ້ຫຼົ່ນ, ເຈົ້າຊາຍຄົນໜຶ່ງຊື່ວ່າ ລານ (ກ້ວຍໄມ້) ຍ້ອນຄວາມຝັນກ່ຽວກັບດອກກ້ວຍໄມ້. ດອກກ້ວຍໄມ້ສະແດງເຖິງຄວາມສະຫງ່າງາມ, ຄວາມບໍລິສຸດ, ແລະຄຸນງາມຄວາມດີຂອງນັກວິຊາການ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Lan Mao, ນັກ​ພຶກ​ສາ​ສາດ​ສະ​ໄໝ​ລາຊະວົງ​ໝິງ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ຮູບ​ແຕ້ມ​ໃບ​ລາ​ຊະ​ວົງ​ເພງ​ຂອງ​ດອກ​ກ້ວຍ​ໄມ້ (宋代蘭花圖頁)**, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ງາມ​ທີ່​ສະຫງ່າ​ງາມ, ງຽບ​ສະ​ຫງົບ​ຂອງ​ດອກ.",
      "th": "นามสกุลหลานมีต้นกำเนิดมาจากราชวงศ์จี้แห่งรัฐเจิ้งเหอในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วงซึ่งมีเจ้าชายชื่อหลาน (กล้วยไม้) เนื่องจากความฝันเกี่ยวกับกล้วยไม้ กล้วยไม้ หมายถึง ความสง่างาม ความบริสุทธิ์ และคุณธรรมของนักวิชาการ มีประวัติเกี่ยวข้องกับหลานเหมา นักพฤกษศาสตร์แห่งราชวงศ์หมิง ศิลปวัตถุทางวัฒนธรรมคือ **ภาพวาดใบไม้ของอัลบั้มราชวงศ์ซ่ง (宋代蘭花圖頁)** ซึ่งแสดงถึงความงามอันสง่างามและเงียบสงบของดอกไม้",
      "ms": "Nama keluarga Lan berasal daripada keluarga diraja Ji di Negeri Zheng semasa tempoh Musim Bunga dan Musim Gugur, di mana seorang putera bernama Lan (Orkid) kerana mimpi tentang orkid. Orkid melambangkan keanggunan, kesucian, dan kebajikan ulama. Dari segi sejarah dikaitkan dengan Lan Mao, ahli botani dinasti Ming. Artifak budayanya ialah **Lukisan Daun Album Dinasti Lagu Orkid (宋代蘭花圖頁)**, mewakili keindahan bunga yang elegan dan tenang."
    }
  },
  {
    "character": "殷",
    "pinyin": "Yīn",
    "meaning": "Yin (late Shang Dynasty); rich, abundant",
    "origin": "The Yin surname originates from the late Shang Dynasty, also known as the Yin Dynasty (located in Yin, near Anyang). It represents ancient history, rich culture, and abundance. Historically associated with Yin Wuji, a general. Its cultural artifact is the **Shang Dynasty Simuwu Ding (司母戊鼎)**, the heaviest bronze vessel ever found, representing the peak of the Yin-Shang bronze age civilization.",
    "meanings": {
      "es": "Yin (finales de la dinastía Shang); rico, abundante",
      "pt-BR": "Yin (final da Dinastia Shang); rico, abundante",
      "de": "Yin (späte Shang-Dynastie); reich, reichlich",
      "fr": "Yin (fin de la dynastie Shang) ; riche, abondant",
      "ru": "Инь (конец династии Шан); богатый, обильный",
      "ko": "은(상나라 후기); 풍부하다, 풍부하다",
      "ja": "殷（殷王朝後期）。豊かな、豊かな",
      "lo": "Yin (ລາຊະວົງ Shang ທ້າຍ); ອຸດົມສົມບູນ, ອຸດົມສົມບູນ",
      "th": "หยิน (ปลายราชวงศ์ซาง); อุดมสมบูรณ์อุดมสมบูรณ์",
      "ms": "Yin (akhir Dinasti Shang); kaya, melimpah ruah"
    },
    "origins": {
      "es": "El apellido Yin se origina a finales de la dinastía Shang, también conocida como dinastía Yin (ubicada en Yin, cerca de Anyang). Representa historia antigua, rica cultura y abundancia. Históricamente asociado con Yin Wuji, un general. Su artefacto cultural es el **Simuwu Ding (司母戊鼎)** de la dinastía Shang, la vasija de bronce más pesada jamás encontrada y que representa el apogeo de la civilización de la edad de bronce Yin-Shang.",
      "pt-BR": "O sobrenome Yin tem origem no final da Dinastia Shang, também conhecida como Dinastia Yin (localizada em Yin, perto de Anyang). Representa história antiga, cultura rica e abundância. Historicamente associado a Yin Wuji, um general. Seu artefato cultural é o **Simuwu Ding da Dinastia Shang (司母戊鼎)**, o vaso de bronze mais pesado já encontrado, representando o auge da civilização da idade do bronze Yin-Shang.",
      "de": "Der Nachname Yin stammt aus der späten Shang-Dynastie, auch bekannt als Yin-Dynastie (in Yin, in der Nähe von Anyang gelegen). Es repräsentiert alte Geschichte, reiche Kultur und Fülle. Historisch gesehen mit Yin Wuji, einem General, verbunden. Sein kulturelles Artefakt ist das **Shang-Dynastie Simuwu Ding (司母戊鼎)**, das schwerste jemals gefundene Bronzegefäß, das den Höhepunkt der Yin-Shang-Zivilisation aus der Bronzezeit darstellt.",
      "fr": "Le nom de famille Yin provient de la fin de la dynastie Shang, également connue sous le nom de dynastie Yin (située à Yin, près d'Anyang). Il représente l’histoire ancienne, la richesse culturelle et l’abondance. Historiquement associé à Yin Wuji, un général. Son artefact culturel est le **Simuwu Ding (司母戊鼎)** de la dynastie Shang, le récipient en bronze le plus lourd jamais découvert, représentant l'apogée de la civilisation de l'âge du bronze Yin-Shang.",
      "ru": "Фамилия Инь происходит от поздней династии Шан, также известной как династия Инь (расположенная в Инь, недалеко от Аньяна). Он олицетворяет древнюю историю, богатую культуру и изобилие. Исторически связан с генералом Инь Уцзи. Его культурным артефактом является **Сымуу Дин династии Шан (司母戊鼎)**, самый тяжелый бронзовый сосуд, когда-либо найденный, представляющий собой вершину цивилизации бронзового века Инь-Шан.",
      "ko": "은(陰) 성은 은 왕조(안양 근처 은에 위치)라고도 알려진 은 왕조 말기에서 유래되었습니다. 그것은 고대 역사, 풍부한 문화, 풍요를 상징합니다. 역사적으로 장군인 Yin Wuji와 관련이 있습니다. 이곳의 문화유물은 지금까지 발견된 청동기 중 가장 무거운 **상나라 시무우정(寺母戊鼎)**으로 은상 청동기 문명의 정점을 상징합니다.",
      "ja": "殷の姓は、殷王朝としても知られる殷王朝後期（安陽近くの殷にあります）に由来します。古代の歴史、豊かな文化、豊かさを表しています。歴史的には将軍の殷無忌と関係がある。その文化財は、殷商青銅器時代文明の最盛期を表す、これまでに発見された中で最も重い青銅器である**殷王朝の司母戊鼎**です。",
      "lo": "ນາມສະກຸນ​ຢິນ​ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ສະ​ໄໝ​ລາຊະວົງ​ຊາງ​ໃນ​ທ້າຍ​ສະ​ໄໝ​ລາດ​ຊະ​ວົງ​ຊາງ, ​ເຊິ່ງ​ເອີ້ນ​ກັນ​ວ່າ​ລາຊະວົງ​ຢິນ (ຕັ້ງ​ຢູ່​ເມືອງ​ຢິນ, ​ໃກ້​ກັບ​ອານ​ຢາງ). ມັນສະແດງເຖິງປະຫວັດສາດບູຮານ, ວັດທະນະທໍາທີ່ອຸດົມສົມບູນ, ແລະຄວາມອຸດົມສົມບູນ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Yin Wuji, ນາຍພົນ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາ​ຊະ​ວົງ​ຊາງ Simuwu Ding (司母戊鼎)**​, ເປັນ​ເຮືອ​ສໍາ​ເລັດ​ຮູບ​ຫນັກ​ທີ່​ສຸດ​ທີ່​ເຄີຍ​ພົບ​ເຫັນ​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຈຸດ​ສູງ​ສຸດ​ຂອງ​ອາ​ລະ​ຍະ​ທໍາ​ຍຸກ​ທອງ​ແດງ Yin​-Shang​.",
      "th": "นามสกุลหยินมีต้นกำเนิดมาจากปลายราชวงศ์ซางหรือที่เรียกว่าราชวงศ์หยิน (ตั้งอยู่ในหยิน ใกล้อันหยาง) แสดงถึงประวัติศาสตร์อันเก่าแก่ วัฒนธรรมอันยาวนาน และความอุดมสมบูรณ์ ประวัติศาสตร์เกี่ยวข้องกับ Yin Wuji ซึ่งเป็นนายพล ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภาชนะสำริดที่หนักที่สุดเท่าที่เคยพบมา แสดงถึงจุดสูงสุดของอารยธรรมยุคสำริดหยิน-ชาง",
      "ms": "Nama keluarga Yin berasal dari Dinasti Shang yang lewat, juga dikenali sebagai Dinasti Yin (terletak di Yin, berhampiran Anyang). Ia mewakili sejarah purba, budaya yang kaya, dan kelimpahan. Dari segi sejarah dikaitkan dengan Yin Wuji, seorang jeneral. Artifak kebudayaannya ialah **Dinasti Shang Simuwu Ding (司母戊鼎)**, kapal gangsa paling berat pernah ditemui, mewakili puncak tamadun zaman gangsa Yin-Shang."
    }
  },
  {
    "character": "施",
    "pinyin": "Shī",
    "meaning": "To execute, perform; bestow, give",
    "origin": "The Shi surname originated from the royal family of the State of Lu during the Spring and Autumn period. The character represents bestowing gifts, giving charity, and execution of duties. Historically associated with Shi Nai'an, author of the classic novel 'Water Margin.' Its cultural artifact is the **Song Dynasty Woodblock Prints of Classical Novels (宋代木刻版畫)**, representing the print dissemination of literature.",
    "meanings": {
      "es": "Ejecutar, realizar; otorgar, dar",
      "pt-BR": "Para executar, executar; conceder, dar",
      "de": "Um auszuführen, führen Sie aus; schenken, geben",
      "fr": "Exécuter, exécuter; accorder, donner",
      "ru": "Исполнять, выполнять; одарить, дать",
      "ko": "실행하려면 수행하십시오. 수여하다, 주다",
      "ja": "実行するには、実行します。授ける、与える",
      "lo": "ເພື່ອປະຕິບັດ, ປະຕິບັດ; ມອບ, ໃຫ້",
      "th": "เพื่อดำเนินการดำเนินการ; มอบให้, ให้",
      "ms": "Untuk melaksanakan, melaksanakan; menganugerahkan, memberi"
    },
    "origins": {
      "es": "El apellido Shi se originó en la familia real del estado de Lu durante el período de primavera y otoño. El personaje representa otorgar obsequios, dar caridad y ejecutar deberes. Históricamente asociado con Shi Nai'an, autor de la novela clásica 'Water Margin'. Su artefacto cultural son los **Grabados en madera de novelas clásicas de la dinastía Song (宋代木刻版畫)**, que representan la difusión impresa de la literatura.",
      "pt-BR": "O sobrenome Shi originou-se da família real do Estado de Lu durante o período de primavera e outono. O personagem representa a concessão de presentes, a caridade e o cumprimento de deveres. Historicamente associado a Shi Nai'an, autor do romance clássico 'Water Margin'. Seu artefato cultural são as **Impressões em Xilogravura de Romances Clássicos da Dinastia Song (宋代木刻版畫)**, representando a divulgação impressa da literatura.",
      "de": "Der Familienname Shi entstand in der Frühlings- und Herbstzeit aus der königlichen Familie des Bundesstaates Lu. Der Charakter repräsentiert das Schenken, Wohltätigkeit und die Erfüllung von Pflichten. Historisch verbunden mit Shi Nai'an, Autor des klassischen Romans „Water Margin“. Sein kulturelles Artefakt sind die **Holzschnitte klassischer Romane aus der Song-Dynastie (宋代木刻版畫)**, die die gedruckte Verbreitung von Literatur darstellen.",
      "fr": "Le nom de famille Shi est issu de la famille royale de l'État de Lu pendant la période des printemps et des automnes. Le personnage représente l'octroi de cadeaux, la charité et l'exécution de devoirs. Historiquement associé à Shi Nai'an, auteur du roman classique « Water Margin ». Son artefact culturel est les **Estampes sur bois de romans classiques de la dynastie Song (宋代木刻版畫)**, représentant la diffusion imprimée de la littérature.",
      "ru": "Фамилия Ши произошла от королевской семьи штата Лу в весенне-осенний период. Персонаж олицетворяет раздачу подарков, благотворительность и выполнение обязанностей. Исторически связан с Ши Найаном, автором классического романа «Запас воды». Его культурным артефактом являются **Ксилографические гравюры классических романов династии Сун (宋代木刻版畫)**, представляющие собой печатное распространение литературы.",
      "ko": "시 성은 춘추시대 노(魯)나라 왕실에서 유래했다. 캐릭터는 선물을 주고, 자선을 베풀고, 의무를 수행하는 것을 나타냅니다. 역사적으로 고전소설 '수호전'의 작가인 Shi Nai'an과 관련이 있습니다. 문화유산은 **송대고전목판화(宋代木刻版畫)**이며 문학의 인쇄 보급을 대표합니다.",
      "ja": "石姓は春秋時代の魯国の王家に由来します。この文字は、贈り物の授与、慈善行為、義務の実行を表します。古典小説「水滸伝」の著者、シー・ナイアンと歴史的に深いつながりがある。その文化的遺物は、文学の印刷版普及を代表する **宋代木刻版画** です。",
      "lo": "ນາມສະກຸນ Shi ໄດ້ມາຈາກຄອບຄົວລາດຊະວົງຂອງລັດ Lu ໃນລະດູໃບໄມ້ປົ່ງແລະລະດູໃບໄມ້ປົ່ງ. ຕົວລະຄອນສະແດງເຖິງການມອບຂອງຂວັນ, ການໃຫ້ຄວາມໃຈບຸນ, ແລະການປະຕິບັດຫນ້າທີ່. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Shi Nai'an, ຜູ້ຂຽນຂອງນະວະນິຍາຍຄລາສສິກ 'ຂອບນ້ໍາ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ພິມ​ຈໍາ​ຫນ່າຍ Woodblock ລາຊະວົງ​ເພງ​ຂອງ Novell ຄລາ​ສ​ສິກ (宋代木刻版畫​) **​, ເປັນ​ຕົວ​ແທນ​ການ​ພິມ​ເຜີຍ​ແຜ່​ຂອງ​ວັນ​ນະ​ຄະ​ດີ​.",
      "th": "นามสกุลชิมีต้นกำเนิดมาจากราชวงศ์ของรัฐหลู่ในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ตัวละครเป็นตัวแทนของการมอบของขวัญ การให้การกุศล และการปฏิบัติหน้าที่ มีความเกี่ยวข้องกับ Shi Nai'an ผู้แต่งนวนิยายคลาสสิกเรื่อง 'Water Margin' ในอดีต ศิลปวัตถุทางวัฒนธรรมคือ **ภาพพิมพ์ขัดถูของราชวงศ์ซ่งของนวนิยายคลาสสิก (宋代木刻版畫)** ซึ่งเป็นตัวแทนของการเผยแพร่วรรณกรรม",
      "ms": "Nama keluarga Shi berasal daripada keluarga diraja Negeri Lu semasa musim Bunga dan Musim Luruh. Watak melambangkan pemberian hadiah, sedekah, dan pelaksanaan tugas. Dari segi sejarah dikaitkan dengan Shi Nai'an, pengarang novel klasik 'Water Margin.' Artifak budayanya ialah **Cetakan Blok Kayu Dinasti Lagu Novel Klasik (宋代木刻版畫)**, yang mewakili penyebaran cetakan sastera."
    }
  },
  {
    "character": "陶",
    "pinyin": "Táo",
    "meaning": "Pottery, ceramics; joy",
    "origin": "The Tao surname originated from the ancient mythological ruler Emperor Yao, who was a master potter in his youth. It represents clay, pottery-making, and joy. Historically associated with Tao Yuanming, the Eastern Jin poet who wrote 'The Peach Blossom Spring' and pioneered pastoral poetry. Its cultural artifact is the **Tang Dynasty Celadon Water Dropper in the Shape of a Toad (唐代越窯蟾蜍青瓷水注)**, representing pottery and pastoral joy.",
    "meanings": {
      "es": "Alfarería, cerámica; alegría",
      "pt-BR": "Cerâmica, cerâmica; alegria",
      "de": "Töpferwaren, Keramik; Freude",
      "fr": "Poterie, céramique; joie",
      "ru": "Гончарное дело, керамика; радость",
      "ko": "도자기, 도자기; 기쁨",
      "ja": "陶器、陶磁器;喜び",
      "lo": "ເຄື່ອງປັ້ນດິນເຜົາ, ເຄື່ອງປັ້ນດິນເຜົາ; ຄວາມສຸກ",
      "th": "เครื่องปั้นดินเผา เซรามิกส์; ความสุข",
      "ms": "Tembikar, seramik; kegembiraan"
    },
    "origins": {
      "es": "El apellido Tao se originó en el antiguo gobernante mitológico, el emperador Yao, quien fue un maestro alfarero en su juventud. Representa el barro, la alfarería y la alegría. Históricamente asociado con Tao Yuanming, el poeta de Jin Oriental que escribió 'La primavera en flor de melocotón' y fue pionero en la poesía pastoral. Su artefacto cultural es el **Gotero de agua de celadón de la dinastía Tang en forma de sapo (唐代越窯蟾蜍青瓷水注)**, que representa la cerámica y la alegría pastoral.",
      "pt-BR": "O sobrenome Tao originou-se do antigo governante mitológico Imperador Yao, que foi um mestre oleiro em sua juventude. Representa argila, fabricação de cerâmica e alegria. Historicamente associado a Tao Yuanming, o poeta Jin Oriental que escreveu 'The Peach Blossom Spring' e foi pioneiro na poesia pastoral. Seu artefato cultural é o **Conta-gotas de Água Celadon em Forma de Sapo da Dinastia Tang (唐代越窯蟾蜍青瓷水注)**, representando a cerâmica e a alegria pastoral.",
      "de": "Der Familienname Tao geht auf den antiken mythologischen Herrscher Kaiser Yao zurück, der in seiner Jugend ein Töpfermeister war. Es steht für Ton, Töpferkunst und Freude. Historisch verbunden mit Tao Yuanming, dem östlichen Jin-Dichter, der „Der Pfirsichblütenfrühling“ schrieb und Pionier der pastoralen Poesie war. Sein kulturelles Artefakt ist der **Seladon-Wassertropfen aus der Tang-Dynastie in Form einer Kröte (唐代越窯蟾蜍青瓷水注)**, der Töpferkunst und pastorale Freude symbolisiert.",
      "fr": "Le nom de famille Tao provient de l'ancien dirigeant mythologique, l'empereur Yao, qui était un maître potier dans sa jeunesse. Il représente l'argile, la poterie et la joie. Historiquement associé à Tao Yuanming, le poète des Jin de l'Est qui a écrit « Le printemps des fleurs de pêcher » et a été pionnier de la poésie pastorale. Son artefact culturel est le **compte-gouttes d'eau en céladon de la dynastie Tang en forme de crapaud (唐代越窯蟾蜍青瓷水注)**, représentant la poterie et la joie pastorale.",
      "ru": "Фамилия Тао произошла от древнего мифологического правителя императора Яо, который в юности был мастером-гончаром. Он символизирует глину, гончарное дело и радость. Исторически связан с Тао Юаньмином, поэтом Восточной Цзинь, написавшим «Весну цветения персика» и основоположником пастырской поэзии. Его культурным артефактом является **Капельница для воды из селадона династии Тан в форме жабы (唐代越窯蟾蜍青瓷水注)**, олицетворяющая гончарное дело и пастырскую радость.",
      "ko": "타오(Tao) 성은 젊었을 때 도예의 대가였던 고대 신화의 통치자 야오(Yao) 황제에게서 유래되었습니다. 점토, 도자기 만들기, 기쁨을 상징합니다. 역사적으로 '도화꽃 봄'을 집필하고 목가시를 개척한 동진 시인 도연명(Tao Yuanming)과 관련이 있습니다. 문화재는 **당대청자 두꺼비모양 물방울(唐代越窯蟾蜍青瓷水注)**로 도자기와 목가적 기쁨을 상징합니다.",
      "ja": "タオの姓は、若い頃陶芸の名手であった古代神話の統治者ヤオ皇帝に由来します。粘土、陶芸、喜びを表しています。 「桃花春」を書き、田園詩の先駆者となった東晋の詩人、陶淵明と歴史的に関わりがある。その文化的工芸品は **唐代越窯蟾蜍青瓷水注)** で、陶器と牧歌的な喜びを表しています。",
      "lo": "ນາມສະກຸນ Tao ມີຕົ້ນກຳເນີດມາຈາກເຈົ້າຈັກກະພັດເຈົ້າຈັກກະພັດ Yao, ເຊິ່ງເປັນນາຍຊ່າງໃນໄວໜຸ່ມຂອງລາວ. ມັນເປັນຕົວແທນຂອງດິນເຜົາ, ການເຮັດເຄື່ອງປັ້ນດິນເຜົາ, ແລະຄວາມສຸກ. ມີ​ຄວາມ​ກ່ຽວ​ພັນ​ທາງ​ປະຫວັດສາດ​ກັບ Tao Yuanming, ນັກ​ກະວີ​ພາກ​ຕາ​ເວັນ​ອອກ Jin ທີ່​ຂຽນ 'The Peach Blossom Spring' ​ແລະ​ເປັນ​ຜູ້​ບຸກ​ເບີກ​ບົດ​ກະວີ​ນິກາຍ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** Dynasty Tang Celadon ນ​້​ໍ​າ dropper ໃນ​ຮູບ​ຮ່າງ​ຂອງ​ຄາກ​ຄາກ (唐代越窯蟾蜍青瓷水注​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ເຄື່ອງ​ປັ້ນ​ດິນ​ເຜົາ​ແລະ​ຄວາມ​ສຸກ pastoral​.",
      "th": "นามสกุลเทามีต้นกำเนิดมาจากผู้ปกครองในตำนานโบราณ จักรพรรดิเหยา ซึ่งเป็นปรมาจารย์ช่างปั้นหม้อในวัยเยาว์ สื่อถึงดินเหนียว การทำเครื่องปั้นดินเผา และความสุข กวีจินตะวันออกซึ่งมีความเกี่ยวข้องกับเถา หยวนหมิง ผู้เขียน 'The Peach Blossom Spring' และเป็นผู้บุกเบิกบทกวีอภิบาลมีความเกี่ยวข้องทางประวัติศาสตร์ ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **หยดน้ำศิลาดลทรงคางคกสมัยราชวงศ์ถัง (唐代越窯蟾蜍青瓷水注)** ซึ่งเป็นตัวแทนของเครื่องปั้นดินเผาและความยินดีในการอภิบาล",
      "ms": "Nama keluarga Tao berasal dari penguasa mitologi purba Maharaja Yao, yang merupakan ahli tembikar pada masa mudanya. Ia mewakili tanah liat, pembuatan tembikar, dan kegembiraan. Dari segi sejarah dikaitkan dengan Tao Yuanming, penyair Jin Timur yang menulis 'The Peach Blossom Spring' dan mempelopori puisi pastoral. Artifak budayanya ialah **Penitis Air Celadon Dinasti Tang dalam Bentuk Kodok (唐代越窯蟾蜍青瓷水注)**, mewakili kegembiraan tembikar dan pastoral."
    }
  },
  {
    "character": "洪",
    "pinyin": "Hóng",
    "meaning": "Flood, vast wave; grand",
    "origin": "The Hong surname originated from Gonggong, the mythological water god who controlled the floods. The character represents vast waves, grand scope, and strength. Historically associated with Hong Xiuquan, leader of the Taiping Rebellion. Its cultural artifact is the **Han Dynasty Bronze Mirror with Wave Motifs (漢代水波紋鏡)**, representing the powerful energy and light reflection of vast waters.",
    "meanings": {
      "es": "Inundación, gran ola; magnífico",
      "pt-BR": "Inundação, onda vasta; grande",
      "de": "Überschwemmung, riesige Welle; großartig",
      "fr": "Inondation, vaste vague ; grandiose",
      "ru": "Наводнение, огромная волна; грандиозный",
      "ko": "홍수, 거대한 파도; 멋진",
      "ja": "洪水、大波。壮大な",
      "lo": "ນໍ້າຖ້ວມ, ຄື້ນຟອງໃຫຍ່; ປູ່",
      "th": "น้ำท่วม คลื่นลูกใหญ่ ยิ่งใหญ่",
      "ms": "Banjir, gelombang besar; hebat"
    },
    "origins": {
      "es": "El apellido Hong se originó en Gonggong, el dios mitológico del agua que controlaba las inundaciones. El personaje representa grandes olas, gran alcance y fuerza. Históricamente asociado con Hong Xiuquan, líder de la Rebelión Taiping. Su artefacto cultural es el **Espejo de bronce de la dinastía Han con motivos ondulados (漢代水波紋鏡)**, que representa la poderosa energía y el reflejo de la luz de vastas aguas.",
      "pt-BR": "O sobrenome Hong originou-se de Gonggong, o deus mitológico da água que controlava as enchentes. O personagem representa ondas vastas, grande alcance e força. Historicamente associado a Hong Xiuquan, líder da Rebelião Taiping. Seu artefato cultural é o **Espelho de Bronze da Dinastia Han com Motivos Ondulados (漢代水波紋鏡)**, representando a poderosa energia e o reflexo da luz de vastas águas.",
      "de": "Der Nachname Hong stammt von Gonggong, dem mythologischen Wassergott, der die Überschwemmungen kontrollierte. Der Charakter repräsentiert riesige Wellen, große Reichweite und Stärke. Historisch gesehen mit Hong Xiuquan, dem Anführer der Taiping-Rebellion, verbunden. Sein kulturelles Artefakt ist der **Bronzespiegel aus der Han-Dynastie mit Wellenmotiven (漢代水波紋鏡)**, der die kraftvolle Energie und Lichtreflexion riesiger Gewässer darstellt.",
      "fr": "Le nom de famille Hong vient de Gonggong, le dieu mythologique de l'eau qui contrôlait les inondations. Le personnage représente de vastes vagues, une grande envergure et une force. Historiquement associé à Hong Xiuquan, chef de la rébellion des Taiping. Son artefact culturel est le **Miroir en bronze de la dynastie Han avec motifs de vagues (漢代水波紋鏡)**, représentant l'énergie puissante et le reflet de la lumière des vastes eaux.",
      "ru": "Фамилия Хун произошла от Гунгуна, мифологического бога воды, управлявшего наводнениями. Персонаж представляет собой огромные волны, грандиозный размах и силу. Исторически связан с Хун Сюцюанем, лидером Тайпинского восстания. Его культурным артефактом является **Бронзовое зеркало династии Хань с волнистыми мотивами (漢代水波紋鏡)**, олицетворяющее мощную энергию и отражение света огромных вод.",
      "ko": "홍씨 성씨는 홍수를 관장하는 신화 속 물의 신 공공(孝孫)에게서 유래했다. 캐릭터는 광대한 파도, 웅장한 범위, 힘을 나타냅니다. 역사적으로 태평천국 반란의 지도자 홍수취안(Hong Xiuquan)과 연관되어 있습니다. 문화재는 **한대수波紋鏡(한대수波紋鏡)**이며, 광활한 물의 강력한 에너지와 빛의 반사를 표현합니다.",
      "ja": "ホンという姓は、洪水を制御する神話上の水神ゴンゴンに由来します。この文字は、広大な波、壮大な範囲、力強さを表しています。太平天国の乱の指導者、洪秀全と歴史的に関係がある。その文化財は **漢代水波紋鏡** で、広大な水の力強いエネルギーと光の反射を表しています。",
      "lo": "ນາມສະກຸນ​ຮົງ​ກົງ​ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ Gonggong, ​ເທວະ​ດາ​ນ້ຳ​ໃນ​ນິທານ​ທີ່​ຄວບ​ຄຸມ​ນ້ຳ​ຖ້ວມ. ລັກສະນະສະແດງເຖິງຄື້ນຟອງອັນໃຫຍ່ຫຼວງ, ຂອບເຂດທີ່ຍິ່ງໃຫຍ່, ແລະຄວາມເຂັ້ມແຂງ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Hong Xiuquan, ຜູ້​ນໍາ​ຂອງ​ການ​ກະ​ບົດ Taiping. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ກະ​ຈົກ​ທອງ​ແດງ​ຂອງ​ລາ​ຊະ​ວົງ Han ທີ່​ມີ Wave Motifs (漢代水波紋鏡​) **​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ພະ​ລັງ​ງານ​ທີ່​ມີ​ອໍາ​ນາດ​ແລະ​ແສງ​ສະ​ຫວ່າງ​ຂອງ​ນ​້​ໍ​າ​ທີ່​ກວ້າງ​ຂວາງ​.",
      "th": "นามสกุลหงมีต้นกำเนิดมาจากกงกง เทพเจ้าน้ำในตำนานที่ควบคุมน้ำท่วม ตัวละครแสดงถึงคลื่นลูกใหญ่ ขอบเขตอันยิ่งใหญ่ และความแข็งแกร่ง มีความเกี่ยวข้องทางประวัติศาสตร์กับหง ซิ่วเฉวียน ผู้นำกบฏไทปิง ศิลปวัตถุทางวัฒนธรรมคือ **กระจกสำริดสมัยราชวงศ์ฮั่นที่มีลวดลายคลื่น (漢代水波紋鏡)** ซึ่งแสดงถึงพลังงานอันทรงพลังและการสะท้อนแสงของผืนน้ำอันกว้างใหญ่",
      "ms": "Nama keluarga Hong berasal daripada Gonggong, dewa air mitologi yang mengawal banjir. Watak itu mewakili gelombang yang luas, skop besar dan kekuatan. Dari segi sejarah dikaitkan dengan Hong Xiuquan, pemimpin Pemberontakan Taiping. Artifak budayanya ialah **Cermin Gangsa Dinasti Han dengan Motif Gelombang (漢代水波紋鏡)**, yang mewakili tenaga berkuasa dan pantulan cahaya perairan luas."
    }
  },
  {
    "character": "翟",
    "pinyin": "Zhái",
    "meaning": "Pheasant bird; ancient State of Zhai",
    "origin": "The Zhai surname originated from the ancient State of Zhai during the Zhou Dynasty, whose people were famous for training exotic birds. The character depicts a long-tailed pheasant, representing feathers, speed, and nature. Historically associated with Zhai Xiang, a Ming prime minister. Its cultural artifact is the **Tang Dynasty Silk Embroideries of Phoenix and Pheasant (唐代雙雉花鳥綉品)**, representing bird patterns in imperial textiles.",
    "meanings": {
      "es": "Pájaro faisán; antiguo estado de Zhai",
      "pt-BR": "Pássaro faisão; antigo estado de Zhai",
      "de": "Fasanenvogel; alten Bundesstaat Zhai",
      "fr": "Oiseau faisan ; ancien État de Zhai",
      "ru": "Фазан птица; древнее государство Чжай",
      "ko": "꿩새; 고대 자이(Zhai) 주",
      "ja": "キジ鳥。古代ザイ州",
      "lo": "ນົກກະທາ; ສະ​ຖາ​ນະ​ວັດ​ຖຸ​ບູ​ຮານ​ຂອງ Zhai​",
      "th": "นกไก่ฟ้า; รัฐโบราณของ Zhai",
      "ms": "Burung pheasant; Negeri Zhai purba"
    },
    "origins": {
      "es": "El apellido Zhai se originó en el antiguo estado de Zhai durante la dinastía Zhou, cuyo pueblo era famoso por entrenar aves exóticas. El personaje representa un faisán de cola larga, que representa las plumas, la velocidad y la naturaleza. Históricamente asociado con Zhai Xiang, un primer ministro Ming. Su artefacto cultural son los **Bordados de seda de fénix y faisán de la dinastía Tang (唐代雙雉花鳥綉品)**, que representan patrones de aves en los textiles imperiales.",
      "pt-BR": "O sobrenome Zhai originou-se do antigo estado de Zhai durante a Dinastia Zhou, cujo povo era famoso por treinar pássaros exóticos. O personagem retrata um faisão de cauda longa, representando penas, velocidade e natureza. Historicamente associado a Zhai Xiang, um primeiro-ministro Ming. Seu artefato cultural são os **Bordados de Seda de Fênix e Faisão da Dinastia Tang (唐代雙雉花鳥綉品)**, representando padrões de pássaros em tecidos imperiais.",
      "de": "Der Nachname Zhai stammt aus dem alten Staat Zhai während der Zhou-Dynastie, dessen Volk für die Ausbildung exotischer Vögel berühmt war. Die Figur stellt einen Fasan mit langem Schwanz dar, der Federn, Geschwindigkeit und Natur symbolisiert. Historisch gesehen mit Zhai Xiang, einem Ming-Premierminister, verbunden. Sein kulturelles Artefakt sind die **Seidenstickereien von Phönix und Fasan (唐代雙雉花鳥綉品)** aus der Tang-Dynastie, die Vogelmuster in kaiserlichen Textilien darstellen.",
      "fr": "Le nom de famille Zhai est originaire de l'ancien État de Zhai pendant la dynastie Zhou, dont les habitants étaient célèbres pour dresser des oiseaux exotiques. Le personnage représente un faisan à longue queue, représentant les plumes, la vitesse et la nature. Historiquement associé à Zhai Xiang, un premier ministre Ming. Son artefact culturel est les **Broderies de soie de phénix et de faisan de la dynastie Tang (唐代雙雉花鳥綉品)**, représentant des motifs d'oiseaux dans les textiles impériaux.",
      "ru": "Фамилия Чжай произошла от древнего государства Чжай времен династии Чжоу, жители которого славились дрессировкой экзотических птиц. Персонаж изображает длиннохвостого фазана, олицетворяющего перья, скорость и природу. Исторически связан с Чжай Сяном, премьер-министром династии Мин. Его культурным артефактом является **Шёлковая вышивка Феникса и Фазана династии Тан (唐代雙雉花鳥綉品)**, представляющая орнаменты птиц на императорских тканях.",
      "ko": "자이(Zhai) 성은 이국적인 새를 훈련하는 것으로 유명한 주(周) 왕조 시대의 고대 자이(Zhai) 국가에서 유래되었습니다. 캐릭터는 깃털, 속도, 자연을 상징하는 긴꼬리 꿩을 묘사합니다. 역사적으로 명나라 총리인 자이샹(Zhai Xiang)과 관련이 있습니다. 문화재는 **당대 봉황과 꿩의 비단 자수(唐代雙雉꽃鳥綉품)**이며, 황실 직물에 새 문양을 표현한 것입니다.",
      "ja": "ザイの姓は、周王朝時代の古代ザイ州に由来し、その人々は珍しい鳥を訓練することで有名でした。このキャラクターは尾の長いキジを描いており、羽、スピード、自然を表しています。歴史的には明の宰相ザイシャンと関係がある。その文化的工芸品は、皇室の織物に鳥の模様を表現した **唐代雙雉花鳥綉品** です。",
      "lo": "ນາມສະກຸນ Zhai ມີ​ຕົ້ນ​ກຳ​ເນີດ​ມາ​ຈາກ​ລັດ Zhai ບູຮານ​ໃນ​ສະ​ໄໝ​ລາຊະວົງ​ໂຈ່​ວ, ຜູ້​ຄົນ​ມີ​ຊື່​ສຽງ​ໃນ​ການ​ຝຶກ​ອົບຮົມ​ນົກ​ທີ່​ແປກ​ປະຫຼາດ. ຕົວລະຄອນດັ່ງກ່າວພັນລະນາເຖິງ pheasant ຫາງຍາວ, ເປັນຕົວແທນຂອງຂົນ, ຄວາມໄວ, ແລະທໍາມະຊາດ. ມີ​ການ​ພົວ​ພັນ​ທາງ​ປະ​ຫວັດ​ສາດ​ກັບ Zhai Xiang​, ນາ​ຍົກ​ລັດ​ຖະ​ມົນ​ຕີ Ming​. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ຖັກ​ແສ່ວ​ຜ້າ​ໄຫມ​ລາ​ຊະ​ວົງ Tang ຂອງ Phoenix ແລະ Pheasant (唐代雉花鳥綉品)**, ເປັນ​ຕົວ​ແທນ​ຂອງ​ຮູບ​ແບບ​ນົກ​ໃນ​ແຜ່ນ​ແພ imperial.",
      "th": "นามสกุล Zhai มีต้นกำเนิดมาจากรัฐ Zhai โบราณในสมัยราชวงศ์ Zhou ซึ่งผู้คนมีชื่อเสียงในด้านการฝึกนกหายาก ตัวละครพรรณนาถึงไก่ฟ้าหางยาว ซึ่งเป็นตัวแทนของขนนก ความเร็ว และธรรมชาติ มีความเกี่ยวข้องกับ Zhai Xiang นายกรัฐมนตรีหมิงในอดีต ศิลปวัตถุทางวัฒนธรรมคือ **การปักผ้าไหมของราชวงศ์ถังของฟีนิกซ์และไก่ฟ้า (唐代雙雉花鳥綉品)** ซึ่งแสดงถึงลวดลายนกในสิ่งทอของจักรพรรดิ",
      "ms": "Nama keluarga Zhai berasal dari Negeri Zhai purba semasa Dinasti Zhou, yang penduduknya terkenal dengan latihan burung eksotik. Watak itu menggambarkan burung pegar ekor panjang, mewakili bulu, kelajuan dan alam semula jadi. Dari segi sejarah dikaitkan dengan Zhai Xiang, seorang perdana menteri Ming. Artifak kebudayaannya ialah **Sulaman Sutera Dinasti Tang Phoenix dan Pheasant (唐代雙雉花鳥綉品)**, yang mewakili corak burung dalam tekstil empayar."
    }
  },
  {
    "character": "颜",
    "pinyin": "Yán",
    "meaning": "Face, color; Yan clan of Lu",
    "origin": "The Yan surname originated from the State of Lu, descended from Duke of Zhou's family. Historically associated with Yan Hui, Confucius' favorite disciple who lived in poverty but maintained joy in learning, and Yan Zhenqing, the Tang Dynasty calligraphy master whose handwriting represents righteousness. Its cultural artifact is the **Tang Dynasty Rubbings of Yan Zhenqing Calligraphy (顏真卿書祭姪文稿)**, representing high morality and calligraphy.",
    "meanings": {
      "es": "Cara, color; Clan Yan de Lu",
      "pt-BR": "Rosto, cor; Clã Yan de Lu",
      "de": "Gesicht, Farbe; Yan-Clan von Lu",
      "fr": "Visage, couleur ; Clan Yan de Lu",
      "ru": "Лицо, цвет; Клан Ян Лу",
      "ko": "얼굴, 색상; 루의 연씨족",
      "ja": "顔、色。魯の燕氏",
      "lo": "ໃບຫນ້າ, ສີ; ເຜົ່າ Yan ຂອງ Lu",
      "th": "ใบหน้า สี; ตระกูลหยานแห่งหลู่",
      "ms": "Muka, warna; Puak Yan Lu"
    },
    "origins": {
      "es": "El apellido Yan se originó en el estado de Lu, descendiente de la familia del duque de Zhou. Históricamente asociado con Yan Hui, el discípulo favorito de Confucio que vivió en la pobreza pero mantuvo la alegría de aprender, y Yan Zhenqing, el maestro de caligrafía de la dinastía Tang cuya escritura representa la rectitud. Su artefacto cultural son los **Calcos de la dinastía Tang de la caligrafía de Yan Zhenqing (顏真卿書祭姪文稿)**, que representan la alta moralidad y la caligrafía.",
      "pt-BR": "O sobrenome Yan é originário do estado de Lu, descendente da família do duque de Zhou. Historicamente associado a Yan Hui, o discípulo favorito de Confúcio que viveu na pobreza, mas manteve a alegria em aprender, e a Yan Zhenqing, o mestre de caligrafia da Dinastia Tang cuja caligrafia representa a retidão. Seu artefato cultural é a **Esfregões da Dinastia Tang da Caligrafia de Yan Zhenqing (顏真卿書祭姪文稿)**, representando alta moralidade e caligrafia.",
      "de": "Der Nachname Yan stammt aus dem Bundesstaat Lu und stammt von der Familie des Herzogs von Zhou ab. Historisch verbunden mit Yan Hui, dem Lieblingsschüler von Konfuzius, der in Armut lebte, sich aber Freude am Lernen bewahrte, und Yan Zhenqing, dem Kalligrafiemeister der Tang-Dynastie, dessen Handschrift Rechtschaffenheit darstellt. Sein kulturelles Artefakt sind die **Tang-Dynastie-Reibungen der Yan-Zhenqing-Kalligraphie (顏真卿書祭姪文稿)**, die hohe Moral und Kalligraphie repräsentieren.",
      "fr": "Le nom de famille Yan est originaire de l'État de Lu, descendant de la famille du duc de Zhou. Historiquement associé à Yan Hui, le disciple préféré de Confucius qui vivait dans la pauvreté mais conservait la joie d'apprendre, et à Yan Zhenqing, le maître de calligraphie de la dynastie Tang dont l'écriture représente la droiture. Son artefact culturel est le **Frottages de la dynastie Tang de la calligraphie de Yan Zhenqing (顏真卿書祭姪文稿)**, représentant une haute moralité et une calligraphie.",
      "ru": "Фамилия Ян произошла из штата Лу и происходила из семьи герцога Чжоу. Исторически связан с Янь Хуэй, любимым учеником Конфуция, который жил в бедности, но сохранял радость от обучения, и Янь Чжэньцин, мастером каллиграфии династии Тан, чей почерк символизирует праведность. Его культурным артефактом являются **Наброски каллиграфии Янь Чжэньцин времен династии Тан (顏真卿書祭姪文稿)**, олицетворяющие высокую мораль и каллиграфию.",
      "ko": "연(燕)의 성씨는 노(魯)나라 주공(周皇) 가문의 후손이다. 역사적으로 가난하게 살았지만 배움의 기쁨을 유지한 공자의 가장 총애하는 제자 안회(願會)와 손글씨가 의로움을 상징하는 당나라 서예 대가 안진경(顔眞淸)과 관련이 있습니다. 문화유물은 높은 도덕성과 서예를 대표하는 **당나라 안진경 서예 탁본(顏真卿書祭姪文稿)**입니다.",
      "ja": "燕姓は魯の国に由来し、周公の一族の子孫である。歴史的には、貧困の中で暮らしながらも学ぶ喜びを保った孔子の愛弟子である顔回や、その筆跡が正義を表す唐代の書道の達人である顔真卿と結びついています。その文化的遺物は、**唐代の顔真卿書道拓本 (顏真卿書祭姪文稿)** であり、高い道徳と書道を表しています。",
      "lo": "ນາມສະກຸນ Yan ມາຈາກລັດ Lu, ສືບເຊື້ອສາຍມາຈາກຄອບຄົວ Duke ຂອງ Zhou. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Yan Hui, ສານຸສິດທີ່ຮັກແພງຂອງຂົງຈື້ທີ່ອາໄສຢູ່ໃນຄວາມທຸກຍາກແຕ່ຮັກສາຄວາມສຸກໃນການຮຽນຮູ້, ແລະ Yan Zhenqing, ນາຍຊ່າງຂຽນອັກສອນຂອງລາຊະວົງ Tang ທີ່ການຂຽນດ້ວຍມືສະແດງເຖິງຄວາມຊອບທໍາ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** Dynasty Tang Rubbings ຂອງ Yan Zhenqing Calligraphy (顏真卿書祭姪文稿​) **​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ສິນ​ລະ​ທໍາ​ສູງ​ແລະ​ການ​ຂຽນ​ຕົວ​ຂຽນ​.",
      "th": "นามสกุล Yan มาจากรัฐ Lu สืบเชื้อสายมาจากครอบครัวของ Duke of Zhou ประวัติศาสตร์เกี่ยวข้องกับ Yan Hui ลูกศิษย์คนโปรดของขงจื๊อที่อาศัยอยู่อย่างยากจนแต่ยังคงความสุขในการเรียนรู้ และ Yan Zhenqing ปรมาจารย์ด้านการประดิษฐ์ตัวอักษรของราชวงศ์ถังซึ่งลายมือแสดงถึงความชอบธรรม สิ่งประดิษฐ์ทางวัฒนธรรมของมันคือ **การจารึกอักษรศิลป์สมัยราชวงศ์ถัง Yan Zhenqing (顏真卿書祭姪文稿)** ซึ่งแสดงถึงศีลธรรมอันสูงส่งและการประดิษฐ์ตัวอักษร",
      "ms": "Nama keluarga Yan berasal dari Negeri Lu, keturunan keluarga Duke of Zhou. Dari segi sejarah dikaitkan dengan Yan Hui, murid kegemaran Confucius yang hidup dalam kemiskinan tetapi mengekalkan kegembiraan dalam pembelajaran, dan Yan Zhenqing, ahli kaligrafi Dinasti Tang yang tulisan tangannya mewakili kebenaran. Artifak budayanya ialah **Goselan Dinasti Tang dari Kaligrafi Yan Zhenqing (顏真卿書祭姪文稿)**, mewakili moral dan kaligrafi yang tinggi."
    }
  },
  {
    "character": "莫",
    "pinyin": "Mò",
    "meaning": "No, not; dusk, sunset",
    "origin": "The Mo surname originated from the ancient State of Mo (also called Mumu) during the Zhou Dynasty. The character originally depicted the sun setting behind grass, representing dusk, tranquility, and twilight meditation. Historically associated with Mo Qi, a general. Its cultural artifact is the **Song Dynasty Silk Fan Paintings of Sunset Mountains (宋代落日山水紈扇)**, representing quiet dusk and landscape aesthetics.",
    "meanings": {
      "es": "No, no; anochecer, atardecer",
      "pt-BR": "Não, não; crepúsculo, pôr do sol",
      "de": "Nein, nicht; Dämmerung, Sonnenuntergang",
      "fr": "Non, non ; crépuscule, coucher de soleil",
      "ru": "Нет, нет; сумерки, закат",
      "ko": "아니요, 그렇지 않습니다. 황혼, 일몰",
      "ja": "いいえ、そうではありません。夕暮れ、日没",
      "lo": "ບໍ່, ບໍ່; ຕອນແລງ, ຕາເວັນຕົກ",
      "th": "ไม่ ไม่; พลบค่ำพระอาทิตย์ตก",
      "ms": "Tidak, tidak; senja, matahari terbenam"
    },
    "origins": {
      "es": "El apellido Mo se originó en el antiguo estado de Mo (también llamado Mumu) durante la dinastía Zhou. El personaje originalmente representaba la puesta de sol detrás de la hierba, representando el anochecer, la tranquilidad y la meditación crepuscular. Históricamente asociado con Mo Qi, un general. Su artefacto cultural son las **Pinturas de abanicos de seda de las montañas del atardecer de la dinastía Song (宋代落日山水紈扇)**, que representan el apacible anochecer y la estética del paisaje.",
      "pt-BR": "O sobrenome Mo originou-se do antigo estado de Mo (também chamado de Mumu) durante a Dinastia Zhou. O personagem originalmente representava o pôr do sol atrás da grama, representando o crepúsculo, a tranquilidade e a meditação crepuscular. Historicamente associado a Mo Qi, um general. Seu artefato cultural são as **Pinturas em Leques de Seda das Montanhas do Pôr do Sol da Dinastia Song (宋代落日山水紈扇)**, representando o crepúsculo tranquilo e a estética da paisagem.",
      "de": "Der Familienname Mo stammt aus dem alten Bundesstaat Mo (auch Mumu genannt) während der Zhou-Dynastie. Die Figur stellte ursprünglich den Sonnenuntergang hinter Gras dar und symbolisierte Dämmerung, Ruhe und Dämmerungsmeditation. Historisch gesehen mit Mo Qi, einem General, verbunden. Sein kulturelles Artefakt sind die Seidenfächergemälde der Sonnenuntergangsberge (宋代落日山水紈扇) aus der Song-Dynastie, die eine ruhige Abenddämmerung und Landschaftsästhetik darstellen.",
      "fr": "Le nom de famille Mo est originaire de l'ancien État de Mo (également appelé Mumu) pendant la dynastie Zhou. Le personnage représentait à l'origine le soleil se couchant derrière l'herbe, représentant le crépuscule, la tranquillité et la méditation crépusculaire. Historiquement associé à Mo Qi, un général. Son artefact culturel est les **Peintures en éventail en soie de la dynastie Song des montagnes du coucher du soleil (宋代落日山水紈扇)**, représentant le crépuscule tranquille et l'esthétique du paysage.",
      "ru": "Фамилия Мо произошла от древнего государства Мо (также называемого Муму) во времена династии Чжоу. Первоначально персонаж изображал солнце, садящееся за травой, олицетворяющее сумерки, спокойствие и сумеречную медитацию. Исторически связан с генералом Мо Ци. Его культурным артефактом являются **Шелковые веерные рисунки с изображением закатных гор времен династии Сун (宋代落日山水紈扇)**, олицетворяющие тихие сумерки и эстетику пейзажа.",
      "ko": "모(Mo) 성은 주(周) 왕조 시대의 고대 모(무무라고도 함) 국가에서 유래되었습니다. 이 캐릭터는 원래 잔디 뒤에 지는 해를 묘사했으며 황혼, 평온, 황혼의 명상을 상징합니다. 역사적으로 장군 Mo Qi와 관련이 있습니다. 문화유물은 **송대 노을산 비단 부채화(宋代落日山水紈扇)**로 조용한 황혼과 산수 미학을 표현합니다.",
      "ja": "莫という姓は、周王朝時代の古代の墨州（ムームーとも呼ばれる）に由来します。このキャラクターはもともと草の後ろに沈む太陽を描いており、夕暮れ、静けさ、黄昏の瞑想を表していました。歴史的には将軍、墨起と関係がある。その文化的工芸品は、静かな夕暮れと風景の美学を表す **宋代落日山水紈扇** です。",
      "lo": "ນາມສະກຸນ Mo ມາຈາກລັດ Mo (ຍັງເອີ້ນວ່າ Mumu) ໃນສະໄໝລາຊະວົງ Zhou. ຕົວລະຄອນເດີມພັນລະນາເຖິງດວງຕາເວັນທີ່ຕັ້ງຢູ່ຫຼັງຫຍ້າ, ເປັນຕົວແທນຂອງຕອນກາງຄືນ, ຄວາມງຽບສະຫງົບ, ແລະການນັ່ງສະມາທິຕອນກາງຄືນ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Mo Qi, ນາຍພົນ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **​ຮູບ​ແຕ້ມ​ຜ້າ​ໄຫມ​ລາ​ຊະ​ວົງ​ເພງ​ພັດ​ລົມ​ຂອງ​ພູ Sunset (宋代落日山水紈扇​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ໃນ​ຕອນ​ແລງ​ທີ່​ງຽບ​ສະ​ຫງົບ​ແລະ​ຄວາມ​ງາມ​ພູມ​ສັນ​ຖານ​.",
      "th": "นามสกุลโมมีต้นกำเนิดมาจากรัฐโมโบราณ (เรียกอีกอย่างว่ามูมู) ในสมัยราชวงศ์โจว เดิมทีตัวละครนี้บรรยายภาพพระอาทิตย์ตกดินหลังหญ้า เป็นตัวแทนของยามพลบค่ำ ความเงียบสงบ และการทำสมาธิยามพลบค่ำ ประวัติศาสตร์มีความเกี่ยวข้องกับโมฉีซึ่งเป็นนายพล ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภาพเขียนพัดไหมของราชวงศ์ซ่งแห่งเทือกเขาพระอาทิตย์ตก (宋代落日山水紈扇)** ซึ่งเป็นตัวแทนของความงามยามพลบค่ำอันเงียบสงบและภูมิทัศน์",
      "ms": "Nama keluarga Mo berasal dari Negeri purba Mo (juga dipanggil Mumu) semasa Dinasti Zhou. Watak itu pada asalnya menggambarkan matahari terbenam di belakang rumput, mewakili senja, ketenangan, dan meditasi senja. Dari segi sejarah dikaitkan dengan Mo Qi, seorang jeneral. Artifak budayanya ialah **Lukisan Kipas Sutera Dinasti Lagu Pergunungan Matahari Terbenam (宋代落日山水紈扇)**, mewakili estetika senja dan landskap yang tenang."
    }
  },
  {
    "character": "邢",
    "pinyin": "Xíng",
    "meaning": "Ancient state of Xing; shape",
    "origin": "The Xing surname originated from the State of Xing, granted to the fourth son of Duke of Zhou. It represents shape, structures, and order. Historically associated with Xing Bing, a Song Dynasty classicist. Its cultural artifact is the **Xing State Bronze Vessels with Fine Handles (邢國青銅器)** discovered in Hebei, representing the high casting quality of the early Xing vassal state.",
    "meanings": {
      "es": "Antiguo estado de Xing; forma",
      "pt-BR": "Antigo estado de Xing; forma",
      "de": "Alter Bundesstaat Xing; Form",
      "fr": "Ancien état de Xing ; forme",
      "ru": "Древнее государство Син; форма",
      "ko": "고대 싱(Xing) 국가; 모양",
      "ja": "興の古代国家。形",
      "lo": "ລັດ​ໂບ​ຮານ​ຂອງ Xing​; ຮູບຮ່າງ",
      "th": "สถานะโบราณของ Xing; รูปร่าง",
      "ms": "Negeri purba Xing; bentuk"
    },
    "origins": {
      "es": "El apellido Xing se originó en el estado de Xing, otorgado al cuarto hijo del duque de Zhou. Representa forma, estructuras y orden. Históricamente asociado con Xing Bing, un clasicista de la dinastía Song. Su artefacto cultural son los **Vasos de bronce con asas finas del estado de Xing (邢國青銅器)** descubiertos en Hebei, que representan la alta calidad de fundición del estado vasallo temprano de Xing.",
      "pt-BR": "O sobrenome Xing originou-se do Estado de Xing, concedido ao quarto filho do Duque de Zhou. Representa forma, estruturas e ordem. Historicamente associado a Xing Bing, um classicista da Dinastia Song. Seu artefato cultural são os **Vasos de Bronze do Estado de Xing com Alças Finas (邢國青銅器)** descobertos em Hebei, representando a alta qualidade de fundição do antigo estado vassalo de Xing.",
      "de": "Der Nachname Xing stammt aus dem Bundesstaat Xing und wurde dem vierten Sohn des Herzogs von Zhou verliehen. Es repräsentiert Form, Strukturen und Ordnung. Historisch gesehen mit Xing Bing verbunden, einem Klassiker der Song-Dynastie. Sein kulturelles Artefakt sind die in Hebei entdeckten **Xing-State-Bronzegefäße mit feinen Griffen (邢國青銅器)**, die die hohe Gussqualität des frühen Xing-Vasallenstaates repräsentieren.",
      "fr": "Le nom de famille Xing est originaire de l'État de Xing, accordé au quatrième fils du duc de Zhou. Il représente la forme, les structures et l’ordre. Historiquement associé à Xing Bing, un classique de la dynastie Song. Son artefact culturel est les **Récipients en bronze de l'État Xing avec de fines poignées (邢國青銅器)** découverts dans le Hebei, représentant la haute qualité de moulage du premier état vassal Xing.",
      "ru": "Фамилия Син произошла от штата Син, пожалованного четвертому сыну герцога Чжоу. Он представляет форму, структуру и порядок. Исторически связан с Син Бином, классиком династии Сун. Его культурным артефактом являются **Бронзовые сосуды государства Син с тонкими ручками (邢國青銅器)**, обнаруженные в Хэбэе, олицетворяющие высокое качество литья раннего вассального государства Син.",
      "ko": "성(興)은 성(興)나라에서 유래한 성으로, 주공의 넷째 아들에게 하사되었다. 모양, 구조, 질서를 나타냅니다. 역사적으로 송나라 고전학자 싱빙(Xing Bing)과 관련이 있습니다. 문화유물은 하북성에서 발견된 **성국가 청동기(邢國青銅器)**로 초기 싱신국의 높은 주조품질을 대표한다.",
      "ja": "興姓は周公の四男に与えられた興州に由来する。それは形状、構造、秩序を表します。歴史的には宋代の古典主義者シン・ビンと関係がある。その文化財は河北省で発見された**邢國青銅器**であり、初期の興属国の高い鋳造品質を表しています。",
      "lo": "ນາມສະກຸນ Xing ມາຈາກລັດ Xing, ມອບໃຫ້ລູກຊາຍຄົນທີສີ່ຂອງ Duke of Zhou. ມັນສະແດງຮູບຮ່າງ, ໂຄງສ້າງ, ແລະຄໍາສັ່ງ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Xing Bing, ນັກຄລາສສິກລາຊະວົງ Song. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** ເຮືອ Bronze ຂອງ​ລັດ Xing ທີ່​ມີ​ມື​ທີ່​ດີ (邢國青銅器​) ** ຄົ້ນ​ພົບ​ໃນ Hebei​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄຸນ​ນະ​ພາບ​ການ​ຫລໍ່​ສູງ​ຂອງ​ລັດ vassal Xing ຕົ້ນ​.",
      "th": "นามสกุล Xing มีต้นกำเนิดมาจากรัฐ Xing ซึ่งมอบให้กับบุตรชายคนที่สี่ของ Duke of Zhou แสดงถึงรูปร่าง โครงสร้าง และความเป็นระเบียบ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Xing Bing นักเขียนคลาสสิกของราชวงศ์ซ่ง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **เรือสำริดของรัฐ Xing พร้อมที่จับอย่างดี (邢國青銅器)** ที่ค้นพบในเหอเป่ย ซึ่งแสดงถึงคุณภาพการหล่อที่สูงของรัฐข้าราชบริพาร Xing ในยุคแรก",
      "ms": "Nama keluarga Xing berasal dari Negeri Xing, diberikan kepada anak keempat Duke of Zhou. Ia mewakili bentuk, struktur, dan susunan. Dari segi sejarah dikaitkan dengan Xing Bing, seorang ahli klasik Dinasti Song. Artifak budayanya ialah **Bejana Gangsa Negeri Xing dengan Pemegang Halus (邢國青銅器)** yang ditemui di Hebei, mewakili kualiti tuangan tinggi negeri bawahan Xing awal."
    }
  },
  {
    "character": "邱",
    "pinyin": "Qiū",
    "meaning": "Hill, mound (honorific for Confucius)",
    "origin": "The Qiu surname was historically altered from Qiu (丘, meaning hill) during the Qing Dynasty to avoid using the personal name of Confucius (Kong Qiu), demonstrating supreme respect for the sage. It represents hills, nature, and educational heritage. Historically associated with Qiu Chuji, the Taoist master who met Genghis Khan. Its cultural artifact is the **Qing Dynasty Carved Jade Mountain of Sage Gatherings (清代雕玉山子)**.",
    "meanings": {
      "es": "Colina, montículo (honorífico a Confucio)",
      "pt-BR": "Colina, monte (honorífico para Confúcio)",
      "de": "Hügel, Hügel (zu Ehren von Konfuzius)",
      "fr": "Colline, monticule (honorifique pour Confucius)",
      "ru": "Холм, курган (почетный для Конфуция)",
      "ko": "언덕, 둔덕(공자를 경칭)",
      "ja": "丘、塚（孔子の敬称）",
      "lo": "ພູ, ພູ (ໃຫ້ກຽດແກ່ ຂົງຈື້)",
      "th": "เนินเขาเนินดิน (ยกย่องขงจื๊อ)",
      "ms": "Bukit, busut (penghormatan untuk Confucius)"
    },
    "origins": {
      "es": "El apellido Qiu fue históricamente alterado de Qiu (丘, que significa colina) durante la dinastía Qing para evitar el uso del nombre personal de Confucio (Kong Qiu), lo que demuestra un respeto supremo por el sabio. Representa cerros, naturaleza y patrimonio educativo. Históricamente asociado con Qiu Chuji, el maestro taoísta que conoció a Genghis Khan. Su artefacto cultural es la **Montaña de Jade Tallada de Reuniones de Sabios de la Dinastía Qing (清代雕玉山子)**.",
      "pt-BR": "O sobrenome Qiu foi historicamente alterado de Qiu (丘, que significa colina) durante a Dinastia Qing para evitar o uso do nome pessoal de Confúcio (Kong Qiu), demonstrando respeito supremo pelo sábio. Representa colinas, natureza e patrimônio educacional. Historicamente associado a Qiu Chuji, o mestre taoísta que conheceu Genghis Khan. Seu artefato cultural é a **Montanha de Jade Esculpida de Reuniões de Sábios da Dinastia Qing (清代雕玉山子)**.",
      "de": "Der Nachname Qiu wurde während der Qing-Dynastie historisch von Qiu (丘, was Hügel bedeutet) abgeändert, um die Verwendung des persönlichen Namens Konfuzius (Kong Qiu) zu vermeiden und damit höchsten Respekt vor dem Weisen zu demonstrieren. Es repräsentiert Hügel, Natur und Bildungserbe. Historisch gesehen mit Qiu Chuji verbunden, dem taoistischen Meister, der Dschingis Khan traf. Sein kulturelles Artefakt ist der **geschnitzte Jadeberg der Weisenversammlungen (清代雕玉山子) aus der Qing-Dynastie**.",
      "fr": "Le nom de famille Qiu a été historiquement modifié à partir de Qiu (丘, signifiant colline) pendant la dynastie Qing pour éviter d'utiliser le nom personnel de Confucius (Kong Qiu), démontrant ainsi un respect suprême pour le sage. Il représente les collines, la nature et le patrimoine pédagogique. Historiquement associé à Qiu Chuji, le maître taoïste qui a rencontré Gengis Khan. Son artefact culturel est la **Montagne de jade sculptée des rassemblements de sages de la dynastie Qing (清代雕玉山子)**.",
      "ru": "Фамилия Цю исторически была изменена с Цю (丘, что означает холм) во времена династии Цин, чтобы избежать использования личного имени Конфуция (Кун Цю), демонстрируя высшее уважение к мудрецу. Он представляет холмы, природу и образовательное наследие. Исторически связан с Цю Чуджи, даосским мастером, который встретил Чингисхана. Его культурным артефактом является **Резная Нефритовая гора собраний мудрецов династии Цин (清代雕玉山子)**.",
      "ko": "Qiu 성은 역사적으로 청나라 시대에 공자 (Kong Qiu)의 개인 이름을 사용하지 않기 위해 Qiu (丘, 언덕을 의미)에서 변경되어 현자에 대한 최고의 존경심을 나타냅니다. 언덕, 자연, 교육유산을 상징합니다. 역사적으로 징기스칸을 만난 도교 스승인 추추지(Qiu Chuji)와 관련이 있습니다. 문화유물은 **청나라 조각성옥산(清代雕玉山子)**입니다.",
      "ja": "邱の姓は、歴史的に清朝時代に孔子 (孔秋) の個人名の使用を避けるために、孔子 (孔丘) への最高の敬意を示すために丘 (丘を意味する) から変更されました。それは丘、自然、教育遺産を表しています。歴史的には、チンギス・ハーンと出会った道教の師、邱Chujiと関係があります。その文化財は **清代雕玉山子 (清代雕玉山子) です。",
      "lo": "ນາມສະກຸນ Qiu ໄດ້ຖືກປ່ຽນໃນປະຫວັດສາດຈາກ Qiu (丘, ຊຶ່ງຫມາຍຄວາມວ່າພູ) ໃນລະຫວ່າງລາຊະວົງ Qing ເພື່ອຫຼີກເວັ້ນການໃຊ້ຊື່ສ່ວນຕົວຂອງ Confucius (Kong Qiu), ສະແດງໃຫ້ເຫັນເຖິງຄວາມນັບຖືສູງສຸດສໍາລັບນັກປັນຍາຊົນ. ມັນສະແດງເຖິງເນີນພູ, ທໍາມະຊາດ, ແລະມໍລະດົກທາງການສຶກສາ. ປະຫວັດສາດທີ່ກ່ຽວຂ້ອງກັບ Qiu Chuji, ນາຍ Taoist ຜູ້ທີ່ໄດ້ພົບກັບ Genghis Khan. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາ​ຊະ​ວົງ Qing ແກະ​ສະ​ຫລັກ Jade ພູ​ເຂົາ​ຂອງ Sage Gatherings (清代雕玉山子)**.",
      "th": "นามสกุล Qiu ในอดีตมีการเปลี่ยนแปลงจาก Qiu (丘 หมายถึงเนินเขา) ในสมัยราชวงศ์ชิงเพื่อหลีกเลี่ยงการใช้ชื่อส่วนตัวของขงจื๊อ (Kong Qiu) ซึ่งแสดงให้เห็นถึงความเคารพสูงสุดต่อปราชญ์ แสดงถึงขุนเขา ธรรมชาติ และมรดกทางการศึกษา มีความเกี่ยวข้องทางประวัติศาสตร์กับ Qiu Chuji ปรมาจารย์ลัทธิเต๋าที่ได้พบกับเจงกีสข่าน ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **ภูเขาหยกแกะสลักสมัยราชวงศ์ชิงแห่ง Sage Gatherings (清代雕玉yama子)**",
      "ms": "Nama keluarga Qiu diubah mengikut sejarah daripada Qiu (丘, bermaksud bukit) semasa Dinasti Qing untuk mengelak daripada menggunakan nama peribadi Confucius (Kong Qiu), menunjukkan penghormatan tertinggi kepada orang bijak. Ia mewakili bukit, alam semula jadi, dan warisan pendidikan. Dari segi sejarah dikaitkan dengan Qiu Chuji, guru Tao yang bertemu Genghis Khan. Artifak kebudayaannya ialah **Gunung Jed Ukiran Dinasti Qing of Sage Gatherings (清代雕玉山子)**."
    }
  },
  {
    "character": "骆",
    "pinyin": "Luò",
    "meaning": "Camel; black horse with white mane",
    "origin": "The Luo surname originated from Jiang Ziya's descendant who adopted the name Luo, and also from Silk Road traders who managed camels. The character represents camels, caravans, and trade connections. Historically associated with Luo Binwang, one of the 'Four Greats of Early Tang' poetry. Its cultural artifact is the **Tang Dynasty Sancai Ceramic Camel with Musician Troupe (三彩載樂駱駝)**, representing Silk Road exchange.",
    "meanings": {
      "es": "Camello; caballo negro con melena blanca",
      "pt-BR": "Camelo; cavalo preto com crina branca",
      "de": "Kamel; schwarzes Pferd mit weißer Mähne",
      "fr": "Chameau; cheval noir à crinière blanche",
      "ru": "Верблюд; черная лошадь с белой гривой",
      "ko": "낙다; 흰 갈기를 가진 검은 말",
      "ja": "キャメル;白いたてがみを持つ黒い馬",
      "lo": "ອູດ; ມ້າສີດໍາທີ່ມີ mane ສີຂາວ",
      "th": "อูฐ; ม้าสีดำมีแผงคอสีขาว",
      "ms": "unta; kuda hitam dengan surai putih"
    },
    "origins": {
      "es": "El apellido Luo se originó en el descendiente de Jiang Ziya que adoptó el nombre Luo, y también en los comerciantes de la Ruta de la Seda que manejaban camellos. El personaje representa camellos, caravanas y conexiones comerciales. Históricamente asociado con Luo Binwang, uno de los 'Cuatro grandes de la poesía Tang temprana'. Su artefacto cultural es el **Camello de cerámica Sancai de la dinastía Tang con grupo de músicos (三彩載樂駱駝)**, que representa el intercambio de la Ruta de la Seda.",
      "pt-BR": "O sobrenome Luo originou-se do descendente de Jiang Ziya que adotou o nome Luo, e também de comerciantes da Rota da Seda que administravam camelos. O personagem representa camelos, caravanas e conexões comerciais. Historicamente associado a Luo Binwang, um dos 'Quatro Grandes da Poesia Tang'. Seu artefato cultural é o **Camelo de Cerâmica Sancai da Dinastia Tang com Trupe de Músicos (三彩載樂駱駝)**, representando o intercâmbio da Rota da Seda.",
      "de": "Der Nachname Luo stammt von Jiang Ziyas Nachkommen, der den Namen Luo annahm, und auch von Seidenstraßenhändlern, die Kamele verwalteten. Der Charakter repräsentiert Kamele, Karawanen und Handelsverbindungen. Historisch gesehen mit Luo Binwang verbunden, einem der „Vier Großen der frühen Tang“-Poesie. Sein kulturelles Artefakt ist das **Sancai-Keramikkamel aus der Tang-Dynastie mit Musikertruppe (三彩載樂駱駝)**, das den Seidenstraßenaustausch darstellt.",
      "fr": "Le nom de famille Luo provient du descendant de Jiang Ziya qui a adopté le nom Luo, ainsi que des commerçants de la Route de la Soie qui géraient des chameaux. Le personnage représente des chameaux, des caravanes et des relations commerciales. Historiquement associé à Luo Binwang, l'un des « Quatre Grands du début de la poésie Tang ». Son artefact culturel est le ** chameau en céramique Sancai de la dynastie Tang avec une troupe de musiciens (三彩載樂駱駝) **, représentant l'échange sur la Route de la Soie.",
      "ru": "Фамилия Ло произошла от потомка Цзян Цзы, принявшего имя Ло, а также от торговцев Шелкового пути, которые управляли верблюдами. Персонаж представляет верблюдов, караваны и торговые связи. Исторически связан с Ло Биньваном, одним из «четырех великих поэтов раннего Тан». Его культурным артефактом является **керамический верблюд Саньцай династии Тан с труппой музыкантов (三彩載樂駱駝)**, символизирующий обмен на Шелковом пути.",
      "ko": "Luo 성은 Luo라는 이름을 채택한 Jiang Ziya의 후손과 낙타를 관리하는 실크로드 상인에게서 유래되었습니다. 캐릭터는 낙타, 캐러밴, 무역 관계를 나타냅니다. 역사적으로 '조당사대' 시 중 하나인 낙빈왕(Luo Binwang)과 관련이 있습니다. 문화유물은 실크로드 교류를 대표하는 **당나라 삼채도자기낙타(三彩載樂駱駝)**입니다.",
      "ja": "Luo姓は、Luoという名前を採用したJiang Ziyaの子孫、およびラクダを管理するシルクロードの貿易商に由来します。このキャラクターはラクダ、キャラバン、貿易関係を表しています。歴史的には、「初唐の四大詩」の 1 人である羅賓望と関係があります。その文化財は、シルクロード交流を代表する **唐時代の三彩載樂駱駝** です。",
      "lo": "ນາມສະກຸນ Luo ມາຈາກເຊື້ອສາຍຂອງ Jiang Ziya ຜູ້ທີ່ໄດ້ເອົາຊື່ Luo, ແລະຍັງມາຈາກພໍ່ຄ້າເສັ້ນທາງສາຍໄໝທີ່ຄຸ້ມຄອງອູດ. ລັກສະນະເປັນຕົວແທນຂອງອູດ, caravans, ແລະການເຊື່ອມຕໍ່ການຄ້າ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Luo Binwang, ​ແມ່ນ​ໜຶ່ງ​ໃນ​ບົດ​ກະວີ​ໜຶ່ງ​ໃນ​ບັນດາ​ບົດ​ກະວີ 'ມະຫາ​ທັງ​ສີ່​ຂອງ​ຕົ້ນ​ຖາງ'. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ລາ​ຊະ​ວົງ Tang Sancai Ceramic Camel ກັບ​ກອງ​ປະ​ຊຸມ​ນັກ​ດົນ​ຕີ (三彩載樂駱駝)**, ຕາງ​ຫນ້າ​ການ​ແລກ​ປ່ຽນ​ເສັ້ນ​ທາງ​ສາຍ​ໄຫມ.",
      "th": "นามสกุล Luo มาจากลูกหลานของ Jiang Ziya ซึ่งใช้ชื่อ Luo และจากพ่อค้า Silk Road ที่จัดการอูฐ ตัวละครนี้เป็นตัวแทนของอูฐ คาราวาน และความสัมพันธ์ทางการค้า มีความเกี่ยวข้องทางประวัติศาสตร์กับหลัว ปินหวาง หนึ่งในกวีนิพนธ์ 'สี่ผู้ยิ่งใหญ่ในยุคต้นถัง' ศิลปวัตถุทางวัฒนธรรมคือ **อูฐเซรามิกราชวงศ์ถังซานไช่พร้อมคณะนักดนตรี (三彩載樂駱駝)** ซึ่งเป็นตัวแทนของการแลกเปลี่ยนเส้นทางสายไหม",
      "ms": "Nama keluarga Luo berasal daripada keturunan Jiang Ziya yang menggunakan nama Luo, dan juga daripada peniaga Jalan Sutera yang menguruskan unta. Watak itu mewakili unta, karavan, dan hubungan perdagangan. Dari segi sejarah dikaitkan dengan Luo Binwang, salah satu puisi 'Empat Hebat Tang Awal'. Artifak kebudayaannya ialah **Unta Seramik Dinasti Tang Sancai dengan Rombongan Pemuzik (三彩載樂駱駝)**, mewakili pertukaran Jalan Sutera."
    }
  },
  {
    "character": "丁",
    "pinyin": "Dīng",
    "meaning": "Ding (heavenly stem); adult man; T-shaped",
    "origin": "The Ding surname originated from Duke Ding of Qi during the Zhou Dynasty. The character represents adult strength, structural balance, and integrity. Historically associated with Ding Jing, the Qing Dynasty seal carver who founded the Xiling Society. Its cultural artifact is the **Qing Dynasty Seal Stone Carvings (西泠印社篆刻印章)**, representing adult scholar identity, seal art, and literature.",
    "meanings": {
      "es": "Ding (tallo celestial); hombre adulto; en forma de T",
      "pt-BR": "Ding (haste celestial); homem adulto; Em forma de T",
      "de": "Ding (himmlischer Stamm); erwachsener Mann; T-förmig",
      "fr": "Ding (tige céleste) ; homme adulte; en forme de T",
      "ru": "Дин (небесный стебель); взрослый мужчина; Т-образный",
      "ko": "딩(하늘 줄기); 성인남자; T자형",
      "ja": "丁（天幹）。成人男性。 T字型",
      "lo": "Ding (ລໍາຕົ້ນສະຫວັນ); ຜູ້​ຊາຍ​ຜູ້​ໃຫຍ່​; ຮູບຊົງ T",
      "th": "ติง (ก้านสวรรค์); ผู้ชายที่เป็นผู้ใหญ่ รูปตัว T",
      "ms": "Ding (batang syurga); lelaki dewasa; berbentuk T"
    },
    "origins": {
      "es": "El apellido Ding se originó en el duque Ding de Qi durante la dinastía Zhou. El personaje representa la fuerza adulta, el equilibrio estructural y la integridad. Históricamente asociado con Ding Jing, el tallador de sellos de la dinastía Qing que fundó la Sociedad Xiling. Su artefacto cultural son los **Tallas de piedra con sello de la dinastía Qing (西泠印社篆刻印章)**, que representan la identidad de los eruditos adultos, el arte de los sellos y la literatura.",
      "pt-BR": "O sobrenome Ding originou-se do duque Ding de Qi durante a dinastia Zhou. O personagem representa a força adulta, equilíbrio estrutural e integridade. Historicamente associado a Ding Jing, o escultor de sinetes da Dinastia Qing que fundou a Sociedade Xiling. Seu artefato cultural são as **Esculturas em Pedra do Selo da Dinastia Qing (西泠印社篆刻印章)**, representando a identidade acadêmica adulta, a arte do selo e a literatura.",
      "de": "Der Nachname Ding stammt vom Herzog Ding von Qi während der Zhou-Dynastie. Der Charakter repräsentiert die Stärke, das strukturelle Gleichgewicht und die Integrität eines Erwachsenen. Historisch gesehen mit Ding Jing verbunden, dem Siegelschnitzer der Qing-Dynastie, der die Xiling-Gesellschaft gründete. Sein kulturelles Artefakt sind die Siegelsteinschnitzereien der Qing-Dynastie (西泠印社篆刻印章)**, die die Identität erwachsener Gelehrter, Siegelkunst und Literatur repräsentieren.",
      "fr": "Le nom de famille Ding provient du duc Ding de Qi pendant la dynastie Zhou. Le personnage représente la force adulte, l’équilibre structurel et l’intégrité. Historiquement associé à Ding Jing, le sculpteur de sceaux de la dynastie Qing qui a fondé la société Xiling. Son artefact culturel est les **Sculptures sur pierre de sceau de la dynastie Qing (西泠印社篆刻印章)**, représentant l'identité des érudits adultes, l'art du sceau et la littérature.",
      "ru": "Фамилия Дин произошла от герцога Ци Ци во времена династии Чжоу. Персонаж олицетворяет силу взрослого человека, структурный баланс и целостность. Исторически связан с Дин Цзин, резчиком печатей из династии Цин, который основал Общество Силин. Его культурным артефактом является **Резьба по камню с печатями династии Цин (西泠印社篆刻印章)**, олицетворяющая личность взрослых ученых, искусство печати и литературу.",
      "ko": "Ding 성은 Zhou 왕조 시대의 Qi Duke Ding에게서 유래되었습니다. 캐릭터는 성인의 힘, 구조적 균형 및 성실성을 나타냅니다. 역사적으로 Xiling Society를 설립한 청나라 인장 조각가인 Ding Jing과 관련이 있습니다. 이곳의 문화 유물은 **청나라 인장석조각(西泠印社篆刻印章)**으로, 성인 학자의 정체성, 인장 예술 및 문학을 대표합니다.",
      "ja": "丁姓は周代の斉の丁公に由来する。このキャラクターは大人の強さ、構造的なバランス、誠実さを表します。西陵協会を創設した清朝の篆刻師、丁静と歴史的に関わりがある。その文化財は **清朝篆刻石彫刻 (西泠印社篆刻印章)** であり、成人の学者としてのアイデンティティ、印章芸術、文学を表しています。",
      "lo": "ນາມສະກຸນ Ding ມາຈາກ Duke Ding ຂອງ Qi ໃນລາຊະວົງ Zhou. ລັກສະນະສະແດງເຖິງຄວາມເຂັ້ມແຂງຂອງຜູ້ໃຫຍ່, ຄວາມສົມດູນຂອງໂຄງສ້າງ, ແລະຄວາມຊື່ສັດ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Ding Jing, ຊ່າງ​ແກະສະຫຼັກ​ປະ​ທັບ​ຕາ​ລາຊະວົງ​ຊິງ ຜູ້​ກໍ່​ຕັ້ງ​ສະມາຄົມ Xiling. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ການ​ແກະ​ສະ​ຫຼັກ​ຫີນ​ປະ​ທັບ​ຕາ​ຂອງ​ລາ​ຊະ​ວົງ​ຊິງ​ຊິງ (西泠印社篆刻印章​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຕົວ​ຕົນ​ຂອງ​ນັກ​ສຶກ​ສາ​ຜູ້​ໃຫຍ່​, ສິ​ລະ​ປະ​ປະ​ທັບ​ຕາ​, ແລະ​ວັນ​ນະ​ຄະ​ດີ​.",
      "th": "นามสกุล Ding มีต้นกำเนิดมาจาก Duke Ding แห่ง Qi ในสมัยราชวงศ์ Zhou ตัวละครแสดงถึงความแข็งแกร่ง ความสมดุลของโครงสร้าง และความสมบูรณ์ของผู้ใหญ่ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Ding Jing ช่างแกะสลักตราประทับของราชวงศ์ชิงผู้ก่อตั้ง Xiling Society สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **หินแกะสลักหินตราราชวงศ์ชิง (西泠印社篆刻印章)** ซึ่งแสดงถึงอัตลักษณ์ของนักวิชาการผู้ใหญ่ ศิลปะแมวน้ำ และวรรณกรรม",
      "ms": "Nama keluarga Ding berasal daripada Duke Ding of Qi semasa Dinasti Zhou. Watak mewakili kekuatan dewasa, keseimbangan struktur, dan integriti. Dari segi sejarah dikaitkan dengan Ding Jing, pengukir mohor Dinasti Qing yang mengasaskan Persatuan Xiling. Artifak budayanya ialah **Ukiran Batu Mohor Dinasti Qing (西泠印社篆刻印章)**, yang mewakili identiti sarjana dewasa, seni meterai dan kesusasteraan."
    }
  },
  {
    "character": "戴",
    "pinyin": "Dài",
    "meaning": "To wear on head, to respect, support",
    "origin": "The Dai surname originated from Duke Dai of Song (Zhou Dynasty), whose descendants adopted the title to honor his virtuous rule. The character represents support, respect, and crown ornaments. Historically associated with Dai Zhen, the Qing Dynasty philosopher and mathematician. Its cultural artifact is the **Han Dynasty Jade Crown Ornaments (漢代玉笄玉冠)**, representing royal respect, support, and crown decoration.",
    "meanings": {
      "es": "Llevar en la cabeza, respetar, apoyar.",
      "pt-BR": "Para usar na cabeça, respeitar, apoiar",
      "de": "Auf dem Kopf tragen, respektieren, unterstützen",
      "fr": "A porter sur la tête, à respecter, à soutenir",
      "ru": "Носить на голове, уважать, поддерживать",
      "ko": "머리에 쓰다, 존경하다, 지지하다",
      "ja": "頭にかぶる、尊敬する、応援する",
      "lo": "ໃສ່ຫົວ, ເຄົາລົບ, ສະໜັບສະໜູນ",
      "th": "ไว้สวมศีรษะ ให้ความเคารพ สนับสนุน",
      "ms": "Untuk memakai di kepala, untuk menghormati, menyokong"
    },
    "origins": {
      "es": "El apellido Dai se originó en el duque Dai de Song (dinastía Zhou), cuyos descendientes adoptaron el título para honrar su virtuoso gobierno. El personaje representa apoyo, respeto y adornos de corona. Históricamente asociado con Dai Zhen, el filósofo y matemático de la dinastía Qing. Su artefacto cultural son los **Adornos de la Corona de Jade de la Dinastía Han (漢代玉笄玉冠)**, que representan el respeto, el apoyo y la decoración de la corona real.",
      "pt-BR": "O sobrenome Dai originou-se do Duque Dai de Song (Dinastia Zhou), cujos descendentes adotaram o título para honrar seu governo virtuoso. O personagem representa apoio, respeito e enfeites de coroa. Historicamente associado a Dai Zhen, o filósofo e matemático da Dinastia Qing. Seu artefato cultural são os **Ornamentos de Coroa de Jade da Dinastia Han (漢代玉笄玉冠)**, representando o respeito real, o apoio e a decoração da coroa.",
      "de": "Der Nachname Dai stammt vom Herzog Dai von Song (Zhou-Dynastie), dessen Nachkommen den Titel annahmen, um seine tugendhafte Herrschaft zu ehren. Der Charakter steht für Unterstützung, Respekt und Kronenornamente. Historisch gesehen mit Dai Zhen, dem Philosophen und Mathematiker der Qing-Dynastie, verbunden. Sein kulturelles Artefakt sind die **Kronenornamente aus Jade aus der Han-Dynastie (漢代玉笄玉冠)**, die königlichen Respekt, Unterstützung und Kronenschmuck symbolisieren.",
      "fr": "Le nom de famille Dai provient du duc Dai de Song (dynastie Zhou), dont les descendants ont adopté le titre pour honorer son règne vertueux. Le personnage représente le soutien, le respect et les ornements de la couronne. Historiquement associé à Dai Zhen, philosophe et mathématicien de la dynastie Qing. Son artefact culturel est les **Ornements de couronne de jade de la dynastie Han (漢代玉笄玉冠)**, représentant le respect royal, le soutien et la décoration de la couronne.",
      "ru": "Фамилия Дай произошла от герцога Дая Сун (династия Чжоу), чьи потомки приняли этот титул в честь его добродетельного правления. Персонаж олицетворяет поддержку, уважение и украшения короны. Исторически связан с Дай Чжэнем, философом и математиком династии Цин. Его культурным артефактом являются **Украшения нефритовой короны династии Хань (漢代玉笄玉冠)**, олицетворяющие королевское уважение, поддержку и украшение короны.",
      "ko": "대(大) 성은 송(주) 대공의 후손이 그의 고결한 통치를 기리기 위해 칭호를 따온 데서 유래되었습니다. 캐릭터는 지지, 존경, 왕관 장식을 나타냅니다. 역사적으로 청나라 철학자이자 수학자인 다이진(Dai Zhen)과 관련이 있습니다. 문화유물은 **한대옥관장식(한대玉笄玉冠)**으로 왕실의 존경과 지원, 왕관 장식을 상징합니다.",
      "ja": "戴姓は宋（周王朝）の戴公に由来し、その子孫は彼の徳のある統治を称えるためにその称号を採用しました。この文字は、支持、尊敬、王冠の装飾を表します。歴史的には清朝の哲学者で数学者の戴鎮と関係がある。その文化的工芸品は **漢代玉笄玉冠** で、王室の敬意、支持、王冠の装飾を表しています。",
      "lo": "ນາມສະກຸນ ດ່າ ແມ່ນມາຈາກ Duke Dai ຂອງ Song (ລາຊະວົງ Zhou), ເຊິ່ງບັນດາລູກຫລານໄດ້ຮັບຮອງເອົານາມມະຍົດເພື່ອເຄົາລົບກົດລະບຽບອັນມີຄຸນງາມຄວາມດີຂອງລາວ. ລັກສະນະສະແດງເຖິງການສະຫນັບສະຫນູນ, ຄວາມເຄົາລົບ, ແລະເຄື່ອງປະດັບມົງກຸດ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Dai Zhen, ນັກ​ປັດຊະຍາ​ແລະ​ນັກ​ຄະນິດສາດ​ຂອງ​ລາຊະວົງ​ຊິງ. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຄື່ອງ​ປະ​ດັບ​ມົງ​ກຸດ Jade ລາດ​ຊະ​ວົງ Han (漢代玉笄玉冠​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ຄວາມ​ເຄົາ​ລົບ​ພະ​ລາ​ຊະ​ວັງ​, ສະ​ຫນັບ​ສະ​ຫນູນ​, ແລະ​ການ​ຕົບ​ແຕ່ງ​ມົງ​ກຸດ​.",
      "th": "นามสกุล Dai มาจาก Duke Dai แห่งซ่ง (ราชวงศ์ Zhou) ซึ่งลูกหลานใช้ชื่อนี้เพื่อเป็นเกียรติแก่การปกครองอันมีคุณธรรมของเขา ตัวละครแสดงถึงการสนับสนุน ความเคารพ และการประดับมงกุฎ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Dai Zhen นักปรัชญาและนักคณิตศาสตร์สมัยราชวงศ์ชิง ศิลปวัตถุทางวัฒนธรรมคือ **เครื่องประดับมงกุฎหยกราชวงศ์ฮั่น (漢代玉笄玉冠)** ซึ่งแสดงถึงความเคารพ การสนับสนุน และการประดับมงกุฎ",
      "ms": "Nama keluarga Dai berasal daripada Duke Dai of Song (Dinasti Zhou), yang keturunannya menerima gelaran untuk menghormati pemerintahannya yang murni. Watak itu mewakili sokongan, penghormatan, dan perhiasan mahkota. Dari segi sejarah dikaitkan dengan Dai Zhen, ahli falsafah dan ahli matematik Dinasti Qing. Artifak budayanya ialah **Hiasan Mahkota Jed Dinasti Han (漢代玉笄玉冠)**, yang mewakili penghormatan, sokongan dan hiasan mahkota diraja."
    }
  },
  {
    "character": "夏",
    "pinyin": "Xià",
    "meaning": "Summer; Xia Dynasty (grand)",
    "origin": "The Xia surname originated from the Xia Dynasty (2070–1600 BC), the legendary first dynasty of China founded by Yu the Great, who controlled the floods. It represents summer warmth, agriculture, and dynastic foundation. Historically associated with Xia Gui, the Song landscape painter. Its cultural artifact is the **Erlitou Culture Turquoise-inlaid Bronze Dragon Plaques (二里頭綠松石龍形器)** from the Xia era.",
    "meanings": {
      "es": "Verano; Dinastía Xia (grandiosa)",
      "pt-BR": "Verão; Dinastia Xia (grande)",
      "de": "Sommer; Xia-Dynastie (großartig)",
      "fr": "Été; Dynastie Xia (grande)",
      "ru": "Лето; Династия Ся (великая)",
      "ko": "여름; 하왕조(대)",
      "ja": "夏;夏王朝（グランド）",
      "lo": "ລະດູຮ້ອນ; ລາຊະວົງ Xia (ໃຫຍ່)",
      "th": "ฤดูร้อน; ราชวงศ์เซี่ย (ยิ่งใหญ่)",
      "ms": "Musim panas; Dinasti Xia (besar)"
    },
    "origins": {
      "es": "El apellido Xia se originó en la dinastía Xia (2070-1600 a. C.), la legendaria primera dinastía de China fundada por Yu el Grande, quien controló las inundaciones. Representa el calor del verano, la agricultura y la fundación dinástica. Históricamente asociado con Xia Gui, el paisajista Song. Su artefacto cultural son las **Placas de dragón de bronce con incrustaciones de turquesa de la cultura Erlitou (二里頭綠松石龍形器)** de la era Xia.",
      "pt-BR": "O sobrenome Xia originou-se da Dinastia Xia (2070–1600 aC), a lendária primeira dinastia da China fundada por Yu, o Grande, que controlou as enchentes. Representa o calor do verão, a agricultura e a fundação dinástica. Historicamente associado a Xia Gui, o pintor paisagista Song. Seu artefato cultural são as **Placas de Dragão de Bronze com incrustações de Turquesa da Cultura Erlitou (二里頭綠松石龍形器)** da era Xia.",
      "de": "Der Nachname Xia stammt aus der Xia-Dynastie (2070–1600 v. Chr.), der legendären ersten Dynastie Chinas, die von Yu dem Großen gegründet wurde, der die Überschwemmungen kontrollierte. Es steht für Sommerwärme, Landwirtschaft und dynastische Gründung. Historisch gesehen mit Xia Gui, dem Song-Landschaftsmaler, verbunden. Sein kulturelles Artefakt sind die **mit Türkis eingelegten bronzenen Drachentafeln der Erlitou-Kultur (二里頭綠松石龍形器)** aus der Xia-Ära.",
      "fr": "Le nom de famille Xia provient de la dynastie Xia (2070-1600 avant JC), la légendaire première dynastie de Chine fondée par Yu le Grand, qui contrôlait les inondations. Il représente la chaleur estivale, l’agriculture et la fondation dynastique. Historiquement associé à Xia Gui, le peintre paysagiste Song. Son artefact culturel est les **Plaques de dragon en bronze incrustées de turquoise de la culture Erlitou (二里頭綠松石龍形器)** de l'ère Xia.",
      "ru": "Фамилия Ся произошла от династии Ся (2070–1600 до н.э.), легендарной первой династии Китая, основанной Юем Великим, который контролировал наводнения. Он символизирует летнее тепло, сельское хозяйство и династическое основание. Исторически связан с Ся Гуем, художником-пейзажистом Сун. Его культурным артефактом являются **бронзовые бляшки дракона, инкрустированные бирюзой культуры Эрлитоу (二里頭綠松石龍形器)** эпохи Ся.",
      "ko": "하(夏) 성씨는 홍수를 다스리는 우대왕(玉大王)이 세운 중국 최초의 전설적인 왕조인 하왕조(기원전 2070~1600년)에서 유래했다. 여름의 따뜻함, 농업, 왕조의 기반을 상징합니다. 역사적으로 송(宋)의 산수화가 하귀(夏桂)와 관련이 있다. 문화유물은 하시대의 **이리터우 문화 청록색 상감 청동용 명판(二里頭綠松석龍형器)**입니다.",
      "ja": "夏姓は、洪水を制御した禹大王によって設立された伝説的な中国最初の王朝、夏王朝 (紀元前 2070 ～ 1600 年) に由来します。それは夏の暖かさ、農業、そして王朝の基盤を表しています。歴史的に宋の風景画家、夏桂とのつながりが深い。その文化財は、夏時代の **二里頭文化トルコ石象嵌青銅龍額器 (二里頭綠松石龍形器)** です。",
      "lo": "ນາມສະກຸນ Xia ແມ່ນມາຈາກລາຊະວົງ Xia (2070-1600 ກ່ອນຄ. ມັນສະແດງເຖິງຄວາມອົບອຸ່ນໃນລະດູຮ້ອນ, ການກະສິກໍາ, ແລະພື້ນຖານຂອງລາຊະວົງ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Xia Gui, ນັກ​ແຕ້ມ​ຮູບ​ພູມ​ສັນ​ຖານ Song. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ວັດ​ທະ​ນະ​ທໍາ Erlitou Turquoise-inlaid Bronze Dragon Plaques (二里頭綠松石龍形器)** ຈາກ​ຍຸກ Xia.",
      "th": "นามสกุล Xia มีต้นกำเนิดมาจากราชวงศ์ Xia (2070–1600 ปีก่อนคริสตกาล) ซึ่งเป็นราชวงศ์แรกในตำนานของจีนที่ก่อตั้งโดย Yu the Great ซึ่งเป็นผู้ควบคุมน้ำท่วม สื่อถึงความอบอุ่นในฤดูร้อน เกษตรกรรม และรากฐานของราชวงศ์ มีความเกี่ยวข้องทางประวัติศาสตร์กับ Xia Gui จิตรกรทิวทัศน์ซ่ง ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **แผ่นจารึกมังกรสำริดฝังเทอร์ควอยส์วัฒนธรรม Erlitou (二里頭綠松石龍形器)** จากยุคเซี่ย",
      "ms": "Nama keluarga Xia berasal dari Dinasti Xia (2070–1600 SM), dinasti pertama legenda China yang diasaskan oleh Yu the Great, yang mengawal banjir. Ia mewakili kehangatan musim panas, pertanian dan asas dinasti. Dari segi sejarah dikaitkan dengan Xia Gui, pelukis landskap Song. Artifak kebudayaannya ialah **Plak Naga Gangsa bertatahkan Turquoise Budaya Erlitou (二里頭綠松石龍形器)** dari era Xia."
    }
  },
  {
    "character": "钟",
    "pinyin": "Zhōng",
    "meaning": "Bell, clock; concentration",
    "origin": "The Zhong surname originated from the official position of royal bell-ringers and musicians during the Zhou Dynasty. The character represents bronze bells, music, concentration, and focus. Historically associated with Zhong Ziqi, the legendary music listener who understood the soul of Bo Ya's guqin playing. Its cultural artifact is the **Zhou Dynasty Bronze Ritual Zong Bells (西周青銅鐘)**, representing ritual music and soul connection.",
    "meanings": {
      "es": "Campana, reloj; concentración",
      "pt-BR": "Campainha, relógio; concentração",
      "de": "Glocke, Uhr; Konzentration",
      "fr": "Cloche, horloge ; concentration",
      "ru": "Колокольчик, часы; концентрация",
      "ko": "벨, 시계; 집중",
      "ja": "ベル、時計。集中",
      "lo": "ກະດິ່ງ, ໂມງ; ເອກ",
      "th": "ระฆัง, นาฬิกา; ความเข้มข้น",
      "ms": "Loceng, jam; penumpuan"
    },
    "origins": {
      "es": "El apellido Zhong se originó en la posición oficial de los campaneros y músicos reales durante la dinastía Zhou. El personaje representa campanas de bronce, música, concentración y atención. Históricamente asociado con Zhong Ziqi, el legendario oyente de música que entendió el alma de la interpretación del guqin de Bo Ya. Su artefacto cultural son las **Campanas Zong rituales de bronce de la dinastía Zhou (西周青銅鐘)**, que representan la música ritual y la conexión del alma.",
      "pt-BR": "O sobrenome Zhong originou-se da posição oficial dos tocadores de sinos e músicos reais durante a Dinastia Zhou. O personagem representa sinos de bronze, música, concentração e foco. Historicamente associado a Zhong Ziqi, o lendário ouvinte de música que entendeu a alma do guqin de Bo Ya. Seu artefato cultural é o **Ritual de Bronze da Dinastia Zhou Zong Bells (西周青銅鐘)**, representando música ritual e conexão de alma.",
      "de": "Der Nachname Zhong geht auf die offizielle Stellung königlicher Glöckner und Musiker während der Zhou-Dynastie zurück. Die Figur repräsentiert Bronzeglocken, Musik, Konzentration und Konzentration. Historisch gesehen mit Zhong Ziqi verbunden, dem legendären Musikhörer, der die Seele von Bo Yas Guqin-Spiel verstand. Sein kulturelles Artefakt sind die **Zong-Glocken aus Bronze (西周青銅鐘) aus der Zhou-Dynastie**, die rituelle Musik und Seelenverbindung repräsentieren.",
      "fr": "Le nom de famille Zhong tire son origine de la position officielle des sonneurs de cloches et des musiciens royaux sous la dynastie Zhou. Le personnage représente les cloches de bronze, la musique, la concentration et la concentration. Historiquement associé à Zhong Ziqi, l'auditeur de musique légendaire qui a compris l'âme du jeu de guqin de Bo Ya. Son artefact culturel est les **cloches rituelles en bronze de Zong de la dynastie Zhou (西周青銅鐘)**, représentant la musique rituelle et la connexion de l'âme.",
      "ru": "Фамилия Чжун возникла из-за официального положения королевских звонарей и музыкантов во времена династии Чжоу. Персонаж олицетворяет бронзовые колокольчики, музыку, концентрацию и сосредоточенность. Исторически связан с Чжун Цзыци, легендарным слушателем музыки, который понял душу игры гуциня Бо Я. Его культурным артефактом являются **Бронзовые ритуальные колокола Цзун династии Чжоу (西周青銅鐘)**, олицетворяющие ритуальную музыку и душевную связь.",
      "ko": "종(忠) 성씨는 주(周)나라 시대 왕실 종잡이와 음악가의 공식적인 지위에서 유래되었습니다. 캐릭터는 청동 종, 음악, 집중력, 집중력을 나타냅니다. 역사적으로 Bo Ya의 고친 연주의 영혼을 이해한 전설적인 음악 청취자 Zhong Ziqi와 관련이 있습니다. 그 문화 유물은 의식 음악과 영혼 연결을 대표하는 **주나라 청동 의식 종종(西周青銅鐘)**입니다.",
      "ja": "鍾姓は、周王朝時代の王室の鐘つきや音楽家の官職に由来します。この文字は銅鐸、音楽、集中力、集中力を表しています。歴史的には、ボー・ヤの古琴演奏の魂を理解した伝説の音楽リスナーである鍾子斉とのつながりが深い。その文化的工芸品は、**周王朝の儀式用青銅鐘 (西周青銅鐘)** で、儀式の音楽と魂のつながりを表しています。",
      "lo": "ນາມສະກຸນ Zhong ມີຕົ້ນກຳເນີດມາຈາກຕຳແໜ່ງທີ່ເປັນທາງການຂອງວົງແຫວນ ແລະນັກດົນຕີໃນສະໄໝລາຊະວົງໂຈວ. ຕົວລະຄອນສະແດງເຖິງລະຄັງທອງແດງ, ດົນຕີ, ຄວາມເຂັ້ມຂຸ້ນ, ແລະຈຸດສຸມ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Zhong Ziqi, ຜູ້​ຟັງ​ດົນ​ຕີ legendary ທີ່​ເຂົ້າ​ໃຈ​ຈິດ​ວິນ​ຍານ​ຂອງ​ການ​ຫຼິ້ນ guqin ຂອງ Bo Ya​. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** ລະ​ຄັງ Zhou ລະ​ຫັດ​ຖະ​ກໍາ​ທອງ​ແດງ Zong (西周青銅鐘​) **​, ສະ​ແດງ​ໃຫ້​ເຫັນ​ດົນ​ຕີ​ພິ​ທີ​ກໍາ​ແລະ​ການ​ເຊື່ອມ​ຕໍ່​ຈິດ​ວິນ​ຍານ​.",
      "th": "นามสกุลจงมีต้นกำเนิดมาจากตำแหน่งอย่างเป็นทางการของนักกริ่งและนักดนตรีในสมัยราชวงศ์โจว ตัวละครแสดงถึงระฆังทองสัมฤทธิ์ ดนตรี สมาธิ และสมาธิ มีความเกี่ยวข้องกับ Zhong Ziqi ผู้ฟังเพลงในตำนานที่เข้าใจจิตวิญญาณของการเล่นกู่ฉินของ Bo Ya สิ่งประดิษฐ์ทางวัฒนธรรมของที่นี่คือ **ระฆังซงพิธีกรรมสำริดของราชวงศ์โจว (西周青銅鐘)** ซึ่งเป็นตัวแทนของดนตรีพิธีกรรมและความเชื่อมโยงของจิตวิญญาณ",
      "ms": "Nama keluarga Zhong berasal daripada kedudukan rasmi pembunyi loceng dan pemuzik diraja semasa Dinasti Zhou. Watak itu mewakili loceng gangsa, muzik, tumpuan, dan tumpuan. Dari segi sejarah dikaitkan dengan Zhong Ziqi, pendengar muzik legenda yang memahami jiwa permainan guqin Bo Ya. Artifak budayanya ialah **Zhou Dynasty Bronze Ritual Zong Bells (西周青銅鐘)**, mewakili muzik ritual dan sambungan jiwa."
    }
  },
  {
    "character": "卢",
    "pinyin": "Lú",
    "meaning": "Ancient state of Lu; black pot",
    "origin": "The Lu surname originated from the fief of Lu in Qi State during the Spring and Autumn period, granted to a noble of the Jiang clan. It represents ancient heritage, earth, and stability. Historically associated with Lu Zhi, a Han Dynasty scholar and general. Its cultural artifact is the **Han Dynasty Bronze Tripods with Inscribed Texts (漢代青銅鼎)**, representing the household cooking vessels and stability of the Lu family.",
    "meanings": {
      "es": "Antiguo estado de Lu; olla negra",
      "pt-BR": "Antigo estado de Lu; pote preto",
      "de": "Alter Bundesstaat Lu; schwarzer Topf",
      "fr": "Ancien état de Lu ; pot noir",
      "ru": "Древнее государство Лу; черный горшок",
      "ko": "고대 루(Lu) 국가; 검은 냄비",
      "ja": "魯の古代国家。黒鍋",
      "lo": "ລັດບູຮານ Lu; ໝໍ້ດຳ",
      "th": "สภาพโบราณของหลู; หม้อสีดำ",
      "ms": "Negeri purba Lu; periuk hitam"
    },
    "origins": {
      "es": "El apellido Lu se originó en el feudo de Lu en el estado de Qi durante el período de primavera y otoño, otorgado a un noble del clan Jiang. Representa la herencia antigua, la tierra y la estabilidad. Históricamente asociado con Lu Zhi, un erudito y general de la dinastía Han. Su artefacto cultural son los **Trípodes de bronce de la dinastía Han con textos inscritos (漢代青銅鼎)**, que representan los utensilios de cocina domésticos y la estabilidad de la familia Lu.",
      "pt-BR": "O sobrenome Lu originou-se do feudo de Lu no estado de Qi durante o período da primavera e do outono, concedido a um nobre do clã Jiang. Representa herança antiga, terra e estabilidade. Historicamente associado a Lu Zhi, um estudioso e general da Dinastia Han. Seu artefato cultural são os **Trípodes de Bronze da Dinastia Han com Textos Inscritos (漢代青銅鼎)**, representando os utensílios de cozinha domésticos e a estabilidade da família Lu.",
      "de": "Der Nachname Lu entstand aus dem Lehen von Lu im Qi-Staat während der Frühlings- und Herbstperiode, das einem Adligen des Jiang-Clans verliehen wurde. Es repräsentiert antikes Erbe, Erde und Stabilität. Historisch gesehen mit Lu Zhi verbunden, einem Gelehrten und General der Han-Dynastie. Sein kulturelles Artefakt sind die **Bronzestative aus der Han-Dynastie mit eingeschriebenen Texten (漢代青銅鼎)**, die die Haushaltskochgefäße und die Stabilität der Familie Lu darstellen.",
      "fr": "Le nom de famille Lu provient du fief de Lu dans l'État de Qi pendant la période des printemps et des automnes, accordé à un noble du clan Jiang. Il représente l’héritage ancien, la terre et la stabilité. Historiquement associé à Lu Zhi, érudit et général de la dynastie Han. Son artefact culturel est les **trépieds en bronze de la dynastie Han avec textes inscrits (漢代青銅鼎)**, représentant les ustensiles de cuisine domestiques et la stabilité de la famille Lu.",
      "ru": "Фамилия Лу произошла от феодального владения Лу в штате Ци в период весны и осени, которое было пожаловано дворянину из клана Цзян. Он символизирует древнее наследие, землю и стабильность. Исторически связан с Лу Чжи, учёным и генералом династии Хань. Его культурным артефактом являются **Бронзовые треножники династии Хань с надписанными текстами (漢代青銅鼎)**, олицетворяющие домашнюю посуду и стабильность семьи Лу.",
      "ko": "여씨(魯姓)는 춘추시대 제나라(齊國) 여(魯) 영지에서 강씨(江氏) 귀족에게 하사된 성(姓)에서 유래했다. 이는 고대 유산, 대지, 안정을 나타냅니다. 역사적으로 한 왕조의 학자이자 장군인 Lu Zhi와 관련이 있습니다. 문화유물은 **한대청동삼각대(한대青銅鼎)**이며, 이는 가정 요리 그릇과 루씨 가문의 안정을 상징합니다.",
      "ja": "魯姓は、春秋時代に江氏の貴族に与えられた斉国の魯の封地に由来します。古代の遺産、大地、安定を表します。歴史的には漢時代の学者で将軍の陸志と関係があります。その文化財は、**漢代青銅鼎文入り青銅三脚**であり、家庭用調理器と魯家の安定を表しています。",
      "lo": "ນາມສະກຸນ Lu ມາຈາກ fief ຂອງ Lu ໃນລັດ Qi ໃນຊ່ວງລຶະເບິ່ງໃບໄມ້ຜລິແລະດູໃບໄມ້ລົ່ນ, ມອບໃຫ້ຜູ້ສູງອາຍຸຂອງຕະກູນ Jiang. ມັນເປັນຕົວແທນຂອງມໍລະດົກວັດຖຸບູຮານ, ແຜ່ນດິນໂລກ, ແລະຄວາມຫມັ້ນຄົງ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Lu Zhi, ນັກ​ວິຊາການ​ຂອງ​ລາຊະວົງ Han ແລະ​ນາຍ​ພົນ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ຂາ​ຕັ້ງ​ແທ່ນ​ບູ​ຮານ​ຂອງ​ລາ​ຊະ​ວົງ Han ມີ​ບົດ​ຄວາມ (漢代青銅鼎)**, ເປັນ​ຕົວ​ແທນ​ຂອງ​ເຮືອ​ປຸງ​ແຕ່ງ​ອາ​ຫານ​ເຮືອນ​ແລະ​ຄວາມ​ຫມັ້ນ​ຄົງ​ຂອງ​ຄອບ​ຄົວ Lu ໄດ້​.",
      "th": "นามสกุลหลู่มีต้นกำเนิดมาจากศักดินาของหลู่ในรัฐฉีในช่วงฤดูใบไม้ผลิและฤดูใบไม้ร่วง ซึ่งมอบให้กับขุนนางในตระกูลเจียง แสดงถึงมรดกโบราณ แผ่นดิน และความมั่นคง มีความเกี่ยวข้องทางประวัติศาสตร์กับ Lu Zhi นักวิชาการและนายพลแห่งราชวงศ์ฮั่น ศิลปวัตถุทางวัฒนธรรมคือ **ขาตั้งสำริดสมัยราชวงศ์ฮั่นพร้อมข้อความจารึก (漢代青銅鼎)** ซึ่งเป็นตัวแทนของภาชนะปรุงอาหารในครัวเรือนและความมั่นคงของตระกูลหลู่",
      "ms": "Nama keluarga Lu berasal dari wilayah Lu di Negeri Qi semasa tempoh Musim Bunga dan Musim Luruh, diberikan kepada seorang bangsawan puak Jiang. Ia mewakili warisan purba, bumi, dan kestabilan. Dari segi sejarah dikaitkan dengan Lu Zhi, seorang ulama dan jeneral Dinasti Han. Artifak budayanya ialah **Tripod Gangsa Dinasti Han dengan Teks Bersurat (漢代青銅鼎)**, mewakili bekas memasak isi rumah dan kestabilan keluarga Lu."
    }
  },
  {
    "character": "郝",
    "pinyin": "Hǎo",
    "meaning": "Ancient fief of Hao; bright",
    "origin": "The Hao surname originated from the fief of Hao during the Shang Dynasty, granted to royal descendants. The character represents brightness, clean slate, and regional strength. Historically associated with Hao Chu, a Tang Dynasty general. Its cultural artifact is the **Shang Dynasty Bronze Wine Vessels with Leaf Designs (商代饕餮紋尊)**, representing Shang Dynasty royal banquets and bright metal casting.",
    "meanings": {
      "es": "Antiguo feudo de Hao; brillante",
      "pt-BR": "Antigo feudo de Hao; brilhante",
      "de": "Altes Lehen von Hao; hell",
      "fr": "Ancien fief de Hao ; brillant",
      "ru": "Древнее феодальное владение Хао; яркий",
      "ko": "하오(Hao)의 고대 봉토; 밝은",
      "ja": "ハオの古代領地。明るい",
      "lo": "fief ວັດ​ຖຸ​ບູ​ຮານ​ຂອງ Hao​; ສົດໃສ",
      "th": "ศักดินาโบราณของเฮา; สว่าง",
      "ms": "Fief purba Hao; terang"
    },
    "origins": {
      "es": "El apellido Hao se originó en el feudo de Hao durante la dinastía Shang, otorgado a los descendientes reales. El personaje representa brillo, borrón y cuenta nueva y fuerza regional. Históricamente asociado con Hao Chu, un general de la dinastía Tang. Su artefacto cultural son las **Vasos de vino de bronce con diseños de hojas de la dinastía Shang (商代饕餮紋尊)**, que representan los banquetes reales de la dinastía Shang y la fundición de metales brillantes.",
      "pt-BR": "O sobrenome Hao originou-se do feudo de Hao durante a Dinastia Shang, concedido aos descendentes reais. O personagem representa brilho, lousa limpa e força regional. Historicamente associado a Hao Chu, um general da Dinastia Tang. Seu artefato cultural são os **Vasos de Vinho de Bronze da Dinastia Shang com Desenhos de Folhas (商代饕餮紋尊)**, representando banquetes reais da Dinastia Shang e fundição de metal brilhante.",
      "de": "Der Nachname Hao entstand aus dem Lehen von Hao während der Shang-Dynastie, das königlichen Nachkommen verliehen wurde. Der Charakter steht für Helligkeit, klares Bild und regionale Stärke. Historisch gesehen mit Hao Chu, einem General der Tang-Dynastie, verbunden. Sein kulturelles Artefakt sind die **Bronze-Weingefäße aus der Shang-Dynastie mit Blattmotiven (商代饕餮紋尊)**, die königliche Bankette und glänzenden Metallguss der Shang-Dynastie darstellen.",
      "fr": "Le nom de famille Hao est originaire du fief de Hao sous la dynastie Shang, accordé aux descendants royaux. Le personnage représente la luminosité, la table rase et la force régionale. Historiquement associé à Hao Chu, un général de la dynastie Tang. Son artefact culturel est les **Vaisselles à vin en bronze de la dynastie Shang avec des motifs de feuilles (商代饕餮紋尊)**, représentant les banquets royaux de la dynastie Shang et le moulage de métal brillant.",
      "ru": "Фамилия Хао произошла от феодального владения Хао во времена династии Шан, которое было передано королевским потомкам. Этот персонаж олицетворяет яркость, чистый лист и региональную силу. Исторически связан с Хао Чу, генералом династии Тан. Его культурным артефактом являются **Бронзовые сосуды для вина династии Шан с узором из листьев (商代饕餮紋尊)**, символизирующие королевские банкеты династии Шан и яркое металлическое литье.",
      "ko": "하오 성은 상나라 때 하오의 봉토에서 유래되었으며, 왕실 후손에게 부여되었습니다. 캐릭터는 밝기, 깨끗한 상태, 지역적 강점을 나타냅니다. 역사적으로 당나라 장군 하오추(Hao Chu)와 관련이 있습니다. 문화유물은 **상나라 나뭇잎 문양 청동주 그릇(商代饕餮紋尊)**으로, 상나라 왕실 연회와 밝은 금속 주조를 대표합니다.",
      "ja": "ハオ姓は、殷王朝時代に王家の子孫に与えられたハオの封地に由来します。明るさ、清らかさ、地域力を象徴するキャラクターです。歴史的には唐時代の将軍郝忠と関係がある。その文化財は **商代饕餮紋尊 (商代饕餮紋尊) 商代青銅酒器** で、商代の宮廷宴会と輝く金属鋳物を表しています。",
      "lo": "ນາມສະກຸນ Hao ມາຈາກ fief ຂອງ Hao ໃນລາຊະວົງ Shang, ມອບໃຫ້ລູກຫລານລາຊະວົງ. ຕົວລະຄອນສະແດງເຖິງຄວາມສະຫວ່າງ, ແຜ່ນກະດາດທີ່ສະອາດ, ແລະຄວາມເຂັ້ມແຂງຂອງພາກພື້ນ. ມີ​ການ​ພົວພັນ​ທາງ​ປະຫວັດສາດ​ກັບ​ນາຍ​ພົນ Hao Chu, ນາຍ​ພົນ​ລາຊະວົງ​ຖາງ. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ ** ເຮືອ​ເຫຼົ້າ​ແວງ Bronze Dynasty Shang ກັບ​ຮູບ​ແບບ​ໃບ (商代饕餮紋尊​) **​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ການ​ລ້ຽງ​ລາດ​ຊະ​ວົງ Shang ແລະ​ການ​ຫລໍ່​ຫລອມ​ໂລ​ຫະ​ສົດ​ໃສ​.",
      "th": "นามสกุลห่าวมีต้นกำเนิดมาจากศักดินาของห่าวในสมัยราชวงศ์ซาง ซึ่งมอบให้กับเชื้อพระวงศ์ ตัวละครแสดงถึงความสดใส กระดานชนวนที่สะอาดตา และความแข็งแกร่งของภูมิภาค มีความเกี่ยวข้องทางประวัติศาสตร์กับ Hao Chu นายพลแห่งราชวงศ์ถัง วัตถุทางวัฒนธรรมของที่นี่คือ **ภาชนะไวน์สำริดของราชวงศ์ซางที่มีลวดลายใบไม้ (商代饕餮紋尊)** ซึ่งเป็นตัวแทนของงานเลี้ยงของราชวงศ์ซางและการหล่อโลหะที่สดใส",
      "ms": "Nama keluarga Hao berasal dari wilayah Hao semasa Dinasti Shang, diberikan kepada keturunan diraja. Watak mewakili kecerahan, batu tulis bersih dan kekuatan serantau. Dari segi sejarah dikaitkan dengan Hao Chu, seorang jeneral Dinasti Tang. Artifak kebudayaannya ialah **Bejana Wain Gangsa Dinasti Shang dengan Reka Bentuk Daun (商代饕餮紋尊)**, yang mewakili jamuan diraja Dinasti Shang dan tuangan logam yang terang."
    }
  },
  {
    "character": "熊",
    "pinyin": "Xióng",
    "meaning": "Bear; brave, bright",
    "origin": "The Xiong surname originates from the royal ruling family of the State of Chu (Zhou Dynasty), whose ancestors claimed descent from the legendary fire god Zhurong and used the bear (symbol of strength) as their totem. It represents courage, fire, and southern power. Its cultural artifact is the **Chu State Painted Lacquerware Showing Tigers and Bears (楚國漆雙虎鼓架)**, representing Chu's distinct artistic shamanism.",
    "meanings": {
      "es": "Oso; valiente, brillante",
      "pt-BR": "Urso; corajoso, brilhante",
      "de": "Tragen; mutig, hell",
      "fr": "Ours; courageux, brillant",
      "ru": "Медведь; смелый, яркий",
      "ko": "곰; 용감한, 밝은",
      "ja": "クマ;勇敢な、明るい",
      "lo": "ຫມີ; ກ້າຫານ, ສົດໃສ",
      "th": "หมี; กล้าหาญสดใส",
      "ms": "beruang; berani, terang"
    },
    "origins": {
      "es": "El apellido Xiong se origina en la familia real gobernante del estado de Chu (dinastía Zhou), cuyos antepasados ​​afirmaban descender del legendario dios del fuego Zhurong y usaban el oso (símbolo de fuerza) como tótem. Representa coraje, fuego y poder sureño. Su artefacto cultural es el **Laca pintada del estado de Chu que muestra tigres y osos (楚國漆雙虎鼓架)**, que representa el chamanismo artístico distintivo de Chu.",
      "pt-BR": "O sobrenome Xiong se origina da família real governante do Estado de Chu (Dinastia Zhou), cujos ancestrais afirmavam ser descendentes do lendário deus do fogo Zhurong e usavam o urso (símbolo de força) como totem. Representa coragem, fogo e poder do sul. Seu artefato cultural é a **Laca pintada do estado de Chu mostrando tigres e ursos (楚國漆雙虎鼓架)**, representando o xamanismo artístico distinto de Chu.",
      "de": "Der Familienname Xiong stammt aus der königlichen Herrscherfamilie des Staates Chu (Zhou-Dynastie), deren Vorfahren angeblich vom legendären Feuergott Zhurong abstammen und den Bären (Symbol der Stärke) als Totem verwendeten. Es steht für Mut, Feuer und südliche Macht. Sein kulturelles Artefakt ist die **bemalte Lackware des Staates Chu mit Tigern und Bären (楚國漆雙虎鼓架)**, die Chus ausgeprägten künstlerischen Schamanismus repräsentiert.",
      "fr": "Le nom de famille Xiong provient de la famille royale régnante de l'État de Chu (dynastie Zhou), dont les ancêtres prétendaient descendre du légendaire dieu du feu Zhurong et utilisaient l'ours (symbole de force) comme totem. Il représente le courage, le feu et la puissance du Sud. Son artefact culturel est la **Laque peinte de l'État de Chu montrant des tigres et des ours (楚國漆雙虎鼓架)**, représentant le chamanisme artistique distinct de Chu.",
      "ru": "Фамилия Сюн происходит от королевской правящей семьи государства Чу (династия Чжоу), чьи предки заявляли о своем происхождении от легендарного бога огня Чжуронга и использовали медведя (символ силы) в качестве своего тотема. Он олицетворяет храбрость, огонь и южную силу. Его культурным артефактом является **Расписная лаковая посуда штата Чу с изображением тигров и медведей (楚國漆雙虎鼓架)**, олицетворяющая особый художественный шаманизм Чу.",
      "ko": "Xiong 성은 전설적인 불의 신 Zhurong의 후손이라고 주장하고 곰 (힘의 상징)을 토템으로 사용했던 초 (주 왕조)의 왕실 통치 가문에서 유래되었습니다. 용기, 불, 남부의 힘을 상징합니다. 문화유물은 **추국가호랑이칠기(楚國漆雙虎鼓架)**이며, 이는 추의 독특한 예술적 샤머니즘을 대표합니다.",
      "ja": "シオンという姓は、楚 (周王朝) の王家に由来しており、その先祖は伝説の火の神、祝融の子孫であると主張し、熊 (強さの象徴) をトーテムとして使用していました。勇気、火、南の力を表します。その文化的工芸品は **楚國漆雙虎鼓架** で、楚の独特の芸術的シャーマニズムを表しています。",
      "lo": "ນາມ​ສະ​ກຸນ Xiong ມີ​ຕົ້ນ​ກໍາ​ເນີດ​ມາ​ຈາກ​ຄອບ​ຄົວ​ລາດ​ຊະ​ວົງ​ຂອງ​ລັດ Chu (Zhou Dynasty​)​, ທີ່​ບັນ​ພະ​ບຸ​ລຸດ​ອ້າງ​ວ່າ​ສືບ​ເຊື້ອ​ສາຍ​ຈາກ​ພຣະ​ເຈົ້າ Zhurong ແລະ​ໃຊ້​ຫມີ (ສັນ​ຍາ​ລັກ​ຂອງ​ຄວາມ​ເຂັ້ມ​ແຂງ​) ເປັນ totem ຂອງ​ເຂົາ​ເຈົ້າ​. ມັນສະແດງເຖິງຄວາມກ້າຫານ, ໄຟ, ແລະພະລັງງານພາກໃຕ້. ວັດ​ຖຸ​ບູ​ຮານ​ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຄື່ອງ​ເຄືອບ​ດິນ​ເຜົາ Chu State ສະ​ແດງ​ໃຫ້​ເຫັນ​ເສືອ​ແລະ​ຫມີ​ສວນ​່ (楚國漆雙虎鼓架)**​, ສະ​ແດງ​ໃຫ້​ເຫັນ shaman ສິ​ລະ​ປະ​ທີ່​ແຕກ​ຕ່າງ​ກັນ​ຂອງ Chu​.",
      "th": "นามสกุล Xiong มาจากราชวงศ์ผู้ปกครองของรัฐ Chu (ราชวงศ์ Zhou) ซึ่งบรรพบุรุษอ้างว่าสืบเชื้อสายมาจากเทพเจ้าแห่งไฟในตำนาน Zhurong และใช้หมี (สัญลักษณ์แห่งความแข็งแกร่ง) เป็นโทเท็ม แสดงถึงความกล้าหาญ ไฟ และอำนาจใต้ ศิลปวัตถุทางวัฒนธรรมของที่นี่คือ **เครื่องเขินลายฉู่แสดงเสือและหมี (楚國漆雙虎鼓架)** ซึ่งแสดงถึงลัทธิหมอผีทางศิลปะที่โดดเด่นของ Chu",
      "ms": "Nama keluarga Xiong berasal daripada keluarga pemerintah diraja Negeri Chu (Dinasti Zhou), yang nenek moyangnya mendakwa keturunan dari dewa api legenda Zhurong dan menggunakan beruang (simbol kekuatan) sebagai totem mereka. Ia mewakili keberanian, api, dan kuasa selatan. Artifak budayanya ialah **Perkakas Lacquer Bercat Negeri Chu yang Menunjukkan Harimau dan Beruang (楚國漆雙虎鼓架)**, mewakili dukun seni Chu yang tersendiri."
    }
  },
  {
    "character": "邵",
    "pinyin": "Shào",
    "meaning": "Ancient State of Shao; high status",
    "origin": "The Shao surname originated from Duke of Shao (Shao Gong Shi), a brother of King Wu of Zhou who established the State of Shao. He was famous for his benevolence. It represents high status, moral governance, and nobility. Historically associated with Shao Yong, the Song Dynasty cosmologist and philosopher. Its cultural artifact is the **Zhou Dynasty Bronze Vessels with Shao Inscriptions (召公青銅簋)**, representing early moral governance.",
    "meanings": {
      "es": "Antiguo Estado de Shao; alto estatus",
      "pt-BR": "Antigo Estado de Shao; alto status",
      "de": "Alter Bundesstaat Shao; hohen Stellenwert",
      "fr": "Ancien État de Shao ; statut élevé",
      "ru": "Древнее государство Шао; высокий статус",
      "ko": "고대 소국; 높은 지위",
      "ja": "シャオの古代国家。高いステータス",
      "lo": "ວັດ​ຖຸ​ບູ​ຮານ​ຂອງ​ລັດ Shao​; ສະຖານະພາບສູງ",
      "th": "รัฐโบราณของ Shao; สถานะสูง",
      "ms": "Negeri Shao Purba; status tinggi"
    },
    "origins": {
      "es": "El apellido Shao se originó en el duque de Shao (Shao Gong Shi), hermano del rey Wu de Zhou, quien estableció el estado de Shao. Era famoso por su benevolencia. Representa alto estatus, gobierno moral y nobleza. Históricamente asociado con Shao Yong, el cosmólogo y filósofo de la dinastía Song. Su artefacto cultural son los **Vasos de Bronce de la Dinastía Zhou con Inscripciones Shao (召公青銅簋)**, que representan el gobierno moral temprano.",
      "pt-BR": "O sobrenome Shao originou-se do duque de Shao (Shao Gong Shi), irmão do rei Wu de Zhou que estabeleceu o estado de Shao. Ele era famoso por sua benevolência. Representa status elevado, governança moral e nobreza. Historicamente associado a Shao Yong, o cosmólogo e filósofo da Dinastia Song. Seu artefato cultural são os **Vasos de Bronze da Dinastia Zhou com Inscrições Shao (召公青銅簋)**, representando a governança moral inicial.",
      "de": "Der Nachname Shao stammt vom Herzog von Shao (Shao Gong Shi), einem Bruder von König Wu von Zhou, der den Staat Shao gründete. Er war berühmt für sein Wohlwollen. Es steht für hohen Status, moralische Regierungsführung und Adel. Historisch gesehen mit Shao Yong, dem Kosmologen und Philosophen der Song-Dynastie, verbunden. Sein kulturelles Artefakt sind die **Bronzegefäße der Zhou-Dynastie mit Shao-Inschriften (召公青銅簋)**, die frühe moralische Regierungsführung darstellen.",
      "fr": "Le nom de famille Shao provient du duc de Shao (Shao Gong Shi), frère du roi Wu de Zhou qui a fondé l'État de Shao. Il était célèbre pour sa bienveillance. Il représente un statut élevé, une gouvernance morale et une noblesse. Historiquement associé à Shao Yong, cosmologue et philosophe de la dynastie Song. Son artefact culturel est les **vases en bronze de la dynastie Zhou avec inscriptions Shao (召公青銅簋)**, représentant les débuts de la gouvernance morale.",
      "ru": "Фамилия Шао произошла от герцога Шао (Шао Гун Ши), брата короля Чжоу У, основавшего государство Шао. Он славился своей доброжелательностью. Он символизирует высокий статус, моральное управление и благородство. Исторически связан с Шао Юном, космологом и философом династии Сун. Его культурным артефактом являются **Бронзовые сосуды династии Чжоу с надписями Шао (召公青銅簋)**, олицетворяющие раннее нравственное управление.",
      "ko": "소국(少國)을 세운 주(周)나라 무왕(周王)의 동생인 소공(少孝)의 성(姓)이다. 그는 자비심으로 유명했습니다. 높은 지위, 도덕적 통치, 고귀함을 상징합니다. 역사적으로 송나라의 우주론자이자 철학자인 소용과 관련이 있습니다. 이곳의 문화 유물은 초기 도덕 통치를 대표하는 **주나라 소명 청동기(召公青銅簋)**입니다.",
      "ja": "シャオの姓は、シャオを建国した周の武王の兄弟であるシャオ公（シャオゴンシー）に由来します。彼は慈悲深いことで有名でした。それは高い地位、道徳的統治、高貴さを表します。歴史的には宋代の宇宙学者であり哲学者であるシャオヨンと関係がありました。その文化的遺物は、**周王朝の邵銘文青銅器 (召公青銅簋)** であり、初期の道徳的統治を表しています。",
      "lo": "ນາມສະກຸນ Shao ມີຕົ້ນກຳເນີດມາຈາກ Duke of Shao (Shao Gong Shi), ນ້ອງຊາຍຂອງ King Wu of Zhou ຜູ້ທີ່ສ້າງຕັ້ງລັດ Shao. ລາວມີຊື່ສຽງຍ້ອນຄວາມເມດຕາຂອງລາວ. ມັນສະແດງເຖິງສະຖານະພາບສູງ, ການປົກຄອງທາງດ້ານສິນທໍາ, ແລະຄວາມສູງສົ່ງ. ປະຫວັດສາດ​ທີ່​ກ່ຽວ​ຂ້ອງ​ກັບ Shao Yong, ນັກ​ວິ​ທະ​ຍາ​ສາດ cosmologist ແລະ​ປັດ​ຊະ​ຍາ​ລາ​ຊະ​ວົງ​ຊົ້ງ​. ວັດ​ທະ​ນະ​ທໍາ​ຂອງ​ຕົນ​ແມ່ນ **ເຮືອ​ສໍາ​ເລັດ​ຮູບ Zhou Dynasty ທີ່​ມີ​ຈາ​ລຶກ Shao (召公青銅簋​)**​, ເປັນ​ຕົວ​ແທນ​ຂອງ​ການ​ປົກ​ຄອງ​ສິນ​ທໍາ​ໃນ​ເບື້ອງ​ຕົ້ນ​.",
      "th": "นามสกุล Shao มาจาก Duke of Shao (Shao Gong Shi) น้องชายของ King Wu แห่ง Zhou ผู้ก่อตั้งรัฐ Shao เขามีชื่อเสียงในเรื่องความเมตตากรุณาของเขา แสดงถึงสถานะที่สูงส่ง ธรรมาภิบาล และความสูงส่ง มีความเกี่ยวข้องทางประวัติศาสตร์กับ Shao Yong นักจักรวาลวิทยาและนักปรัชญาแห่งราชวงศ์ซ่ง วัตถุทางวัฒนธรรมของมันคือ **เรือสำริดของราชวงศ์โจวพร้อมจารึก Shao (召公青銅簋)** ซึ่งแสดงถึงธรรมาภิบาลในยุคแรกเริ่ม",
      "ms": "Nama keluarga Shao berasal daripada Duke of Shao (Shao Gong Shi), abang kepada Raja Wu Zhou yang menubuhkan Negeri Shao. Dia terkenal dengan kebajikannya. Ia mewakili status tinggi, tadbir urus moral, dan bangsawan. Dari segi sejarah dikaitkan dengan Shao Yong, ahli kosmologi dan ahli falsafah Dinasti Song. Artifak budayanya ialah **Bejana Gangsa Dinasti Zhou dengan Inskripsi Shao (召公青銅簋)**, yang mewakili tadbir urus moral awal."
    }
  }
];
