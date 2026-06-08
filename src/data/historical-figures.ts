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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  }
];
