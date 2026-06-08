# -*- coding: utf-8 -*-
import json

# Top 100 Chinese surnames data list with detailed origins, figures, and artifacts
surnames_list = [
    # 1 - 10
    {
        "character": "王", "pinyin": "Wáng", "meaning": "King, Monarch",
        "origin": "The surname Wang literally means 'King' or 'Monarch.' It originated from descendants of royal families of the Zhou Dynasty who adopted the title of their ancestors as their surname. Historically, it is associated with the great calligrapher Wang Xizhi, whose 'Lanting Xu' is celebrated as the pinnacle of Chinese running script. This surname is culturally linked to the **Mao Gong Ding (毛公鼎)**, a royal Zhou Dynasty bronze tripod vessel famous for carrying the longest bronze inscription in the world, symbolizing royal mandate and early Chinese governance."
    },
    {
        "character": "李", "pinyin": "Lǐ", "meaning": "Plum Tree",
        "origin": "The Li surname is legendary, tracing back to Li Er (Laozi), the founder of Daoism and author of the Tao Te Ching. It became the royal surname during the golden Tang Dynasty, founded by Emperor Li Shimin. Originally, the name derived from the court title of 'Li' (理), meaning judge, before adopting the homophonic plum tree character. Culturally, this surname is symbolized by the **Tang Dynasty Sancai Glazed Horses (唐三彩馬)**, reflecting the vitality, military strength, and open cosmopolitan nature of the Tang empire."
    },
    {
        "character": "张", "pinyin": "Zhāng", "meaning": "To stretch, to open (a bow)",
        "origin": "The character Zhang depicts a hand stretching a bow. It originated from Hui, a grandson of the legendary Yellow Emperor, who invented the bow and arrow. As a reward, he was granted the surname Zhang. Notable historical figures include Zhang Qian, the diplomat who opened the Silk Road, and Zhang Heng, the polymath who invented the world's first seismoscope. Its cultural artifact is the **Gansu Bronze Running Horse (馬踏飛燕)**, representing the speed, archery prowess, and pioneering spirit of ancient explorers."
    },
    {
        "character": "刘", "pinyin": "Liú", "meaning": "To kill, battle-axe",
        "origin": "The Liu surname represents imperial leadership, being the ruling family of the Han Dynasty founded by Liu Bang. The Han Dynasty established the cultural and philosophical foundations of China. Historically, it represents military might and administrative wisdom. It is closely linked to the **Jade Shroud Sewn with Gold Wire (金縷玉衣)**, an extraordinary Han Dynasty imperial burial suit made of thousands of jade pieces, symbolizing immortality and the highest craftsmanship of the Han aristocracy."
    },
    {
        "character": "陈", "pinyin": "Chén", "meaning": "To display, ancient",
        "origin": "The Chen surname originated from the ancient State of Chen during the Zhou Dynasty. Its descendants eventually migrated southward, making Chen one of the most prominent surnames in southern China and overseas. A legendary figure is Xuanzang (born Chen Yi), the Tang Dynasty Buddhist monk whose historic journey to India inspired the classic novel 'Journey to the West.' Its representative artifact is the **Longquan Celadon Vase (龍泉窯青瓷)**, representing southern elegance and jade-like glaze perfection."
    },
    {
        "character": "杨", "pinyin": "Yáng", "meaning": "Poplar tree",
        "origin": "Derived from the ancient Duchy of Yang during the Zhou Dynasty, Yang became the imperial surname of the Sui Dynasty, which reunited China and built the Grand Canal. It is also famous for the 'Generals of the Yang Family,' a lineage of military commanders renowned for their extreme loyalty and defense of the Song Dynasty. Culturally, it is associated with the **Grand Canal Stone Reliefs and Bricks**, representing the engineering marvel of the Sui Dynasty and the resilient spirit of the Yang clan."
    },
    {
        "character": "赵", "pinyin": "Zhào", "meaning": "To walk quickly, to hasten",
        "origin": "The ancestor of Zhao was Zaofu, a legendary charioteer for King Mu of Zhou, who was granted the city of Zhao for his valor. Zhao became the royal family name of the Song Dynasty. It is listed first in the classic book 'Hundred Family Surnames' (百家姓) because of Song imperial patronage. The Song Dynasty was an era of supreme artistic refinement, represented by **Song Ru Ware Porcelain (汝窯青瓷)**, a rare, sky-blue glaze of minimalist beauty representing the intellectual spirit and imperial taste of the Zhao dynasty."
    },
    {
        "character": "黄", "pinyin": "Huáng", "meaning": "Yellow, gold",
        "origin": "Huang is deeply linked to the Yellow River and the legendary Yellow Emperor (Huangdi), the mythological ancestor of the Chinese people. It originated from the ancient State of Huang during the Zhou Dynasty. Yellow represents the earth, gold, and imperial authority in Chinese culture. Its representative artifact is the **Neolithic Painted Pottery Basin with Human Mask and Fish Design (人面魚紋彩陶盆)** from the Yangshao culture, representing the early river-dwelling roots of the Huang clan."
    },
    {
        "character": "周", "pinyin": "Zhōu", "meaning": "Cycle, complete, Zhou Dynasty",
        "origin": "This surname directly honors the Zhou Dynasty, the longest-running dynasty in Chinese history and the cradle of Confucianism, Daoism, and classical ritual systems. Historically associated with Zhou Gong (Duke of Zhou), who established the rites and music system. Its cultural artifact is the **He Zun (何尊)**, a Zhou Dynasty ritual bronze vessel containing the earliest known written record of the term 'Zhongguo' (Middle Kingdom / China), symbolizing the cultural core of the Zhou name."
    },
    {
        "character": "吴", "pinyin": "Wú", "meaning": "Ancient state of Wu",
        "origin": "The Wu surname originates from the ancient State of Wu, located in the Yangtze River Delta. It represents the rich, aquatic culture of southeastern China. Notable figures include Sun Wu (better known as Sun Tzu), the general who wrote 'The Art of War' in the state of Wu. The surname is culturally represented by the **Sword of Goujian (越王勾踐劍)**, a legendary bronze sword from the Wu-Yue region that remains incredibly sharp and untarnished after 2,500 years, showcasing advanced ancient metallurgy."
    },
    # 11 - 20
    {
        "character": "徐", "pinyin": "Xú", "meaning": "Slow, gentle, composed",
        "origin": "The surname Xu originated from the ancient State of Xu, founded by Boyi, a minister who helped control the Great Flood during the Xia Dynasty. The character represents composure and a calm demeanor. A famous historic figure is Xu Fu, the court wizard sent by Emperor Qin Shi Huang to find the elixir of immortality, who eventually sailed to Japan. Its cultural artifact is the **Xu State Bronze Ding Vessels**, decorated with delicate geometric and snake patterns, representing the unique culture of the Huai River region."
    },
    {
        "character": "孙", "pinyin": "Sūn", "meaning": "Grandchild, descendant",
        "origin": "Originating from the royal family of the Qi and Wei states during the Spring and Autumn period, Sun represents lineage continuity and legacy. Notable figures include the great military strategist Sun Tzu and Sun Yat-sen, the founding father of modern China. Its cultural artifact is the **Linyi Yinqueshan Bamboo Slips of Sun Tzu's Art of War (銀雀山漢簡)**, a discovery that confirmed the authenticity of ancient military texts and the timeless strategic wisdom of the Sun name."
    },
    {
        "character": "胡", "pinyin": "Hú", "meaning": "Reckless, wild; dewlap",
        "origin": "The Hu surname traces its roots to Duke Hu of Chen, a descendant of the legendary Emperor Shun, who founded the State of Chen during the Zhou Dynasty. He was renowned for his moral character. The character is also historically associated with northern nomadic cultures. The surname is culturally linked to the **Chen Hou Yin Ci Yan (陳侯因[次]甗)**, an ancient bronze steaming vessel displaying master craftsmanship and representing the lineage of the Duke Hu descendants."
    },
    {
        "character": "朱", "pinyin": "Zhū", "meaning": "Vermilion, bright red",
        "origin": "The Zhu surname, meaning vermilion or bright red, was the royal family name of the Ming Dynasty, founded by Zhu Yuanzhang. Red represents luck, energy, and imperial fire in Chinese culture. The neo-Confucian philosopher Zhu Xi also popularized this surname worldwide. Its cultural artifact is the **Ming Dynasty Underglaze Blue and Copper-Red Porcelain (青花釉裏紅)**, combining cobalt blue and vermilion red glazes in a single kiln firing, representing Ming dynasty artistic prestige."
    },
    {
        "character": "高", "pinyin": "Gāo", "meaning": "Tall, high, exalted",
        "origin": "Gao originates from Qi State aristocracy, descended from the legendary Jiang Ziya. It means tall, exalted, or lofty, representing ambition and noble ideals. It was the royal surname of the Northern Qi Dynasty. Culturally, it is represented by **Han Dynasty Glazed Clay Watchtowers (綠釉陶望樓)**, which were buried in tombs to represent the high viewpoints, defense, and architectural height of the era, reflecting the lofty meaning of the name."
    },
    {
        "character": "林", "pinyin": "Lín", "meaning": "Forest, grove",
        "origin": "The Lin surname originated from Jian, the son of the loyal Shang Dynasty prince Bi Gan, who fled into a forest to escape oppression. King Wu of Zhou later granted him the surname Lin (Forest) to commemorate his forest origin. It represents nature, integrity, and renewal. Highly common in coastal Fujian and Taiwan. Its cultural artifact is the **Qing Dynasty Imperial Jade Forest Carvings (碧玉山水林木擺件)**, showcasing lush trees, mountains, and scholars, symbolizing the peaceful integrity of the Lin name."
    },
    {
        "character": "何", "pinyin": "Hé", "meaning": "What, which (altered from Han)",
        "origin": "The He surname has a fascinating origin. It was altered from the royal surname Han (韓) during the Qin Dynasty to help clan members escape political persecution, adopting the homophonic 'He' which means 'What.' It represents adaptiveness, survival, and intellect. Culturally, it is linked to the **Hejiacun Tang Dynasty Gold and Silver Treasure Hoard (何家村唐代遺寶)**, a legendary collection of gold, silver, and jade vessels discovered in Xi'an, representing supreme elegance and international luxury."
    },
    {
        "character": "郭", "pinyin": "Guō", "meaning": "Outer wall of a city",
        "origin": "Guo refers to the outer city wall, symbolizing fortification, defense, and civilizational security. It originated from fiefs granted in the Zhou Dynasty near city fortifications. Notable figures include Guo Ziyi, the Tang Dynasty general who saved the empire during the An Lushan Rebellion. Its cultural representation is the **Bricks of the Xi'an Ancient City Wall (西安城牆磚)**, representing monumental military architecture, protection, and the endurance of Chinese cultural communities."
    },
    {
        "character": "马", "pinyin": "Mǎ", "meaning": "Horse",
        "origin": "The Ma surname originated from Zhao She, a famous general of the State of Zhao during the Warring States period, who was granted the title of 'Ma Fu Jun' (Lord of the Horse Helper). His descendants adopted Ma as their surname. It is also a very common surname among the Hui Muslim minority in China. Its cultural artifact is the **Qin Terracotta Army Horse Sculptures (秦兵馬俑俑馬)**, representing imperial unity, strength, loyalty, and the vital role of horses in ancient trade and transport."
    },
    {
        "character": "罗", "pinyin": "Luó", "meaning": "Silk gauze, net",
        "origin": "Derived from the ancient State of Luo during the Zhou Dynasty, whose ancestors were famous for fabricating fine nets and lightweight silk fabrics. It represents weaving, craftsmanship, and connection. Culturally, it is represented by the **Mawangdui Plain Gauze Gown (直裾素紗襌衣)**, an ultra-lightweight, semi-transparent Han Dynasty silk garment weighing only 49 grams, showing the absolute pinnacle of ancient Chinese silk weaving."
    },
    # 21 - 30
    {
        "character": "梁", "pinyin": "Liáng", "meaning": "Bridge, beam, support",
        "origin": "The Liang surname originated from the ancient State of Liang during the Spring and Autumn period, granted to Qin ancestors for their engineering and military contributions. It represents bridges, support pillars, and connection. Historically associated with Liang Qichao, the modern reformer. Its cultural artifact is the **Han Dynasty Stone Relief Carvings of Bridges (東漢畫像石拱橋)**, depicting architectural marvels and mythological scenes, representing the Liang clan's heritage of support."
    },
    {
        "character": "宋", "pinyin": "Sòng", "meaning": "Song (dynasty name); residence",
        "origin": "The Song surname was founded by descendants of the royal house of the Shang Dynasty, who were granted the State of Song during the Zhou Dynasty. It later became the name of the Song Dynasty, famous for its literature, landscape paintings, and printing technology. Its cultural artifact is the **Song Dynasty Landscape Hanging Scrolls (宋代山水畫畫軸)**, representing the philosophical depth, Taoist nature, and artistic peak of the Song name."
    },
    {
        "character": "唐", "pinyin": "Táng", "meaning": "Tang (dynasty name); grand, magnificent",
        "origin": "The Tang surname is associated with the legendary Emperor Yao, who ruled a territory named Tang. It is also the name of the glorious Tang Dynasty, widely considered the golden age of Chinese cosmopolitanism, poetry, and foreign trade. Its cultural artifact is the **Tang Dynasty Gilded Silver Octagonal Cup with Musicians and Dancers (鎏金仕女狩獵紋八瓣銀杯)**, reflecting the wealthy, multi-ethnic, and artistic culture of the Tang era."
    },
    {
        "character": "许", "pinyin": "Xǔ", "meaning": "To promise, to allow, integrity",
        "origin": "The Xu surname originates from the ancient State of Xu, founded by descendants of the legendary Emperor Shennong. The character represents promises, honesty, and alignment with the truth. Notable figures include Xu Shen, the Han Dynasty scholar who wrote the first Chinese dictionary (Shuowen Jiezi). Its cultural artifact is the **Zhou Dynasty Bronze Zun Ritual Wine Vessels (周代青銅尊)**, representing solemn oaths, ritual integrity, and hospitality."
    },
    {
        "character": "韩", "pinyin": "Hán", "meaning": "Ancient state of Han",
        "origin": "The Han surname originated from the ancient State of Han, one of the seven powerful states during the Warring States period. It represents resilience, engineering, and craftsmanship. Famous figures include Han Feizi, the legalist philosopher, and Han Xin, the brilliant military general who helped found the Han Dynasty. Its cultural artifact is the **Warring States Bronze Swords of Han (韓國青銅劍)**, showcasing high-level steel-making and military excellence."
    },
    {
        "character": "冯", "pinyin": "Féng", "meaning": "To gallop, high speed",
        "origin": "The Feng surname originated from the ancient fief of Feng, granted to royal descendants during the Zhou Dynasty. The character shows a horse galloping, representing rapid progress, ambition, and dynamic energy. Notable figures include Feng Menglong, the Ming Dynasty writer. Its cultural representation is the **Han Dynasty Tomb Bricks with Galloping Horse Relievo (東漢畫像磚奔馬)**, capturing the energy, freedom, and speed of the Feng clan."
    },
    {
        "character": "邓", "pinyin": "Dèng", "meaning": "Ancient state of Deng",
        "origin": "Tracing back to the ancient State of Deng during the Shang Dynasty (1600–1046 BC), Deng is one of the oldest surnames in China. Historically associated with Deng Xiaoping, who led China's economic reform and opening up. Its cultural artifact is the **Deng State Bronze Ritual Vessels (鄧國青銅器)**, displaying intricate animal mask patterns (Taotie) and representing the long-lasting bronze age lineage of the Deng clan."
    },
    {
        "character": "曹", "pinyin": "Cáo", "meaning": "A group, department, company",
        "origin": "The Cao surname originated from the State of Cao, founded by a brother of King Wu of Zhou. It is historically famous for Cao Cao, the warlord, strategist, and poet of the Three Kingdoms period, and Cao Xueqin, author of the masterpiece 'Dream of the Red Chamber.' Its cultural artifact is the **Three Kingdoms Period Jade and Stone Official Seals (三國玉印)**, representing state administration, literati culture, and strategic authority."
    },
    {
        "character": "彭", "pinyin": "Péng", "meaning": "Ancient state of Peng; longevity",
        "origin": "The Peng surname traces back to the legendary figure Peng Zu, who was granted the State of Peng during the Shang Dynasty and was said to have lived for over 800 years, symbolizing longevity and health. Its cultural artifact is the **Han Dynasty Tomb Murals Depicting the Queen Mother of the West and Peaches of Longevity (漢代王母西王母蟠桃壁畫)**, symbolizing longevity, health, and mythological vitality."
    },
    {
        "character": "曾", "pinyin": "Zēng", "meaning": "Once, formerly; ancestors",
        "origin": "The Zeng surname originated from the ancient State of Zeng, founded by royal descendants of the Xia Dynasty. It is closely associated with Zengzi (Master Zeng), a major disciple of Confucius who wrote the 'Classic of Filial Piety' and edited 'The Great Learning.' Its cultural artifact is the **Chime Bells of Marquis Yi of Zeng (曾侯乙編鐘)**, a monumental set of 65 bronze bells representing the pinnacle of ancient Chinese acoustics, ritual music, and foundry technology."
    },
    # 31 - 40
    {
        "character": "谢", "pinyin": "Xiè", "meaning": "To thank, gratitude",
        "origin": "The Xie surname originated from the ancient State of Xie during the Zhou Dynasty. It became highly prominent during the Eastern Jin Dynasty, associated with Xie An, the statesman who won the Battle of Fei River, and Xie Lingyun, the father of landscape poetry. It represents elegance, diplomacy, and gratefulness. Its cultural artifact is the **Eastern Jin Calligraphy Rubbings (東晉王謝墓誌拓片)**, commemorating the cultural sophistication of the Xie clan."
    },
    {
        "character": "萧", "pinyin": "Xiāo", "meaning": "Wormwood; tranquil, desolate",
        "origin": "The Xiao surname originated from the State of Xiao during the Spring and Autumn period, granted to a noble of the Song State for his loyalty. It became the royal family name of the Qi and Liang dynasties during the Southern and Northern Dynasties period, famous for imperial sponsorship of Buddhism and literature. Its cultural representation is the **Southern Dynasties Tomb Brick Murals (南朝畫像磚竹林七賢)**, representing the intellectual, tranquil, and Daoist spirit of the Xiao era."
    },
    {
        "character": "田", "pinyin": "Tián", "meaning": "Field, farmland",
        "origin": "The Tian surname originated from the noble family of Chen who fled to the State of Qi, later changing their surname to Tian to signify their governance over farming fields. It represents nature, growth, and agricultural abundance. Historically associated with Tian Dan, the military strategist who saved Qi. Its cultural artifact is the **Han Dynasty Glazed Terracotta Farmland Model (漢代綠釉陶水田池塘)**, depicting ancient irrigation systems and rural prosperity."
    },
    {
        "character": "董", "pinyin": "Dǒng", "meaning": "To direct, to supervise, supervisor",
        "origin": "Historically, the Dong surname originated from the official title of animal keepers and royal chroniclers in the Xia and Zhou Dynasties. Dong means to direct, supervise, or understand the deep roots of things. Associated with Dong Zhongshu, the Han philosopher who integrated Confucianism into imperial state theory. Its cultural artifact is the **Han Dynasty Jade Bi Disc with Dragon Inscriptions (漢代玉璧)**, representing cosmic order, supervision, and heaven-earth connection."
    },
    {
        "character": "袁", "pinyin": "Yuán", "meaning": "Long robe, robe ornament",
        "origin": "The Yuan surname originated from the noble clan of the State of Chen during the Spring and Autumn period. The character represents a dignified gentleman wearing a long flowing robe. Historically prominent during the Eastern Han and Tang Dynasties. Its cultural artifact is the **Tang Dynasty Silk Damask and Brocades (唐代絲绸織錦)** discovered along the Silk Road, representing the luxury, elegance, and flowing robes of ancient nobility."
    },
    {
        "character": "潘", "pinyin": "Pān", "meaning": "Water, swirling stream",
        "origin": "The Pan surname traces back to the royal family of the Zhou Dynasty, who granted a fief near the Pan River. The character depicts water, representing fluidity, clarity, and adaptation. Historically associated with Pan An, who was celebrated in Chinese folklore as the archetype of male physical beauty and literary charm. Its cultural artifact is the **Qing Dynasty White Jade Carved Water Dropper (白玉雕山水洗)**, representing clear water and scholarly refinement."
    },
    {
        "character": "于", "pinyin": "Yú", "meaning": "In, at, to go, peace",
        "origin": "The Yu surname originated from the royal Ji family of the Zhou Dynasty, when King Wu of Zhou granted a fief named Yu to his second son. It represents peace, spatial presence, and harmony. Historically associated with Yu Qian, the loyal Ming Dynasty minister who defended Beijing. Its cultural artifact is the **Zhou Dynasty Bronze Zun Vessel with Dragon-shaped Handles (周代青銅龍耳尊)**, representing royal trust and stability."
    },
    {
        "character": "蒋", "pinyin": "Jiǎng", "meaning": "Wild rice, reed",
        "origin": "The Jiang surname originated from the State of Jiang, a vassal state during the Zhou Dynasty located in central China. It represents nature, flexibility, and resilience. Historically associated with Jiang Wan, a prime minister of Shu Han during the Three Kingdoms period. Its cultural artifact is the **Chu State Lacquerware and Wood Carved Plates (楚國黑漆朱繪漆器)**, representing the artistic refinement of the ancient southern regions where Jiang originated."
    },
    {
        "character": "蔡", "pinyin": "Cài", "meaning": "Tortoise shell (for divination); wild grass",
        "origin": "The Cai surname originated from the State of Cai, granted to Ji Du, a brother of King Wu of Zhou. The name is historically associated with Cai Lun, the Han Dynasty court official who invented modern paper-making, revolutionizing global science and literature. Its cultural artifact is the **Eastern Han Dynasty Early Paper Sheets (東漢蔡侯紙)**, representing the invention of paper, communication, and intellectual recording."
    },
    {
        "character": "余", "pinyin": "Yú", "meaning": "I, me; surplus, abundance",
        "origin": "The Yu surname originated from You Yu, a famous prime minister of the State of Qin during the Spring and Autumn period. The character also homophonically represents 'surplus' or 'abundance' in Chinese culture, symbolizing wealth. Its cultural artifact is the **Han Dynasty Bronze Basin with Fish Inscriptions (雙魚紋青銅洗)**, representing fish (Yu) and the cultural wish for constant surplus and prosperity."
    },
    # 41 - 50
    {
        "character": "杜", "pinyin": "Dù", "meaning": "Pear tree; to prevent, to close",
        "origin": "The Du surname originated from the ancient State of Tangdu during the Zhou Dynasty. It is historically associated with Du Fu, widely regarded as one of China's greatest poets, whose realist verses captured the transition of the Tang Dynasty. Its cultural artifact is the **Tang Dynasty Inkstone and Ink-stick sets (唐代端硯)**, representing the scholarly dedication, poetry, and calligraphic excellence associated with the Du name."
    },
    {
        "character": "叶", "pinyin": "Yè", "meaning": "Leaf, page",
        "origin": "The Ye surname originated from Shen Zhiliang, a military commander of the State of Chu during the Spring and Autumn period, who was granted the fief of Ye (now in Henan). He was known as Duke of Ye. The character represents growth, natural beauty, and documentation. Its cultural artifact is the **Tang Dynasty Gilded Silver Tea Set (唐代法門寺茶具)**, representing leaf tea appreciation, Zen Buddhism, and tranquility."
    },
    {
        "character": "陆", "pinyin": "Lù", "meaning": "Land, continent; high, steep",
        "origin": "The Lu surname originated from the ancient territory of Lu during the Spring and Autumn period, granted to Qi descendants. Notable figures include Lu Yu, the 'Sage of Tea' who wrote the classic book 'The Classic of Tea' (Cha Jing). Its cultural artifact is the **Tang Dynasty Celadon Yue Ware Tea Bowls (越窯青瓷茶盞)**, mimicking green jade and showcasing the tranquil tea culture popularized by Lu Yu."
    },
    {
        "character": "魏", "pinyin": "Wèi", "meaning": "High, lofty, towering",
        "origin": "The Wei surname originated from the ancient State of Wei, one of the three states formed by the partition of Jin during the Warring States period, later becoming a major kingdom. The character signifies towering height, power, and majesty. Historically associated with Wei Zheng, the outspoken Tang advisor. Its cultural artifact is the **Northern Wei Dynasty Grotto Stone Sculptures (北魏石窟佛像)**, representing monumental art, towering scale, and deep spiritual heritage."
    },
    {
        "character": "苏", "pinyin": "Sū", "meaning": "Revive, wake up; perilla herb",
        "origin": "The Su surname originated from the ancient State of Su during the Zhou Dynasty. Historically associated with Su Shi (Su Dongpo), the Song Dynasty polymath, poet, calligrapher, and gastrologist, renowned for his optimistic philosophy. Its cultural artifact is the **Song Dynasty Handscrolls of Red Cliff (赤壁赋图卷)**, representing literary freedom, optimistic philosophy, and artistic mastery."
    },
    {
        "character": "贾", "pinyin": "Jiǎ", "meaning": "Merchant, trader; value",
        "origin": "The Jia surname originated from the ancient State of Jia, granted to a son of King Kang of Zhou. In ancient China, the character also refers to merchants and valued treasures. Historically associated with Jia Yi, the Han dynasty poet and political writer. Its cultural artifact is the **Han Dynasty Bronze Coin Molds and Ban Liang Coins (半兩錢銅範)**, representing early commerce, trade wealth, and national standard standardization."
    },
    {
        "character": "程", "pinyin": "Chéng", "meaning": "Journey, schedule; rule, standard",
        "origin": "The Cheng surname originated from the State of Cheng during the Zhou Dynasty, where ancestors were royal astronomers and timekeepers. Cheng represents journeys, standards, and rules. Historically associated with the Cheng brothers (Cheng Hao and Cheng Yi), founders of Song neo-Confucianism. Its cultural artifact is the **Song Dynasty Astronomical Clock Tower Drawings (水運儀象台圖)**, representing precision, cosmology, and timekeeping."
    },
    {
        "character": "沈", "pinyin": "Shěn", "meaning": "Deep, profound; sink",
        "origin": "The Shen surname originated from the ancient State of Shen, founded by a son of King Wen of Zhou. It represents depth, profound thoughts, and water flow. Historically associated with Shen Kuo, the Song Dynasty scientist who documented the magnetic compass and geology. Its cultural artifact is the **Song Dynasty Mariner's Compass (宋代羅盤)**, representing scientific discovery, exploration, and profound natural understanding."
    },
    {
        "character": "姜", "pinyin": "Jiāng", "meaning": "Ginger; Jiang River",
        "origin": "Jiang is one of the oldest maternal surnames in China, dating back to the legendary Shennong (the Divine Farmer), who lived near the Jiang River. Historically famous for Jiang Ziya, the military strategist who helped King Wu overthrow the Shang Dynasty. Its cultural artifact is the **Western Zhou Dynasty Bronze Ge Daggers (西周青銅戈)**, representing the military strategies and defensive actions that founded the Zhou Dynasty under Jiang Ziya's guidance."
    },
    {
        "character": "范", "pinyin": "Fàn", "meaning": "Pattern, model, limit",
        "origin": "The Fan surname originated from the fief of Fan during the Zhou Dynasty, granted to descendants of Emperor Yao. The character represents patterns, molds, or noble models. Historically associated with Fan Zhongyan, the Song dynasty statesman who coined the phrase: 'Be the first to worry about the affairs of the state, and the last to enjoy its comforts.' Its cultural artifact is the **Song Dynasty White Glazed Ceramics (宋代白瓷)**, representing purity and the moral model of the scholar-official."
    },
    # 51 - 60
    {
        "character": "谭", "pinyin": "Tán", "meaning": "To talk, to discuss, vast",
        "origin": "The Tan surname originated from the State of Tan, a vassal state during the Spring and Autumn period located in modern Shandong. The character represents communication, discussion, and open-mindedness. Historically associated with Tan Sitong, the Qing Dynasty reformer. Its cultural artifact is the **Han Dynasty Painted Pottery Figures of Storytellers (東漢說唱俑)**, representing oral history, performance art, and open discussion."
    },
    {
        "character": "廖", "pinyin": "Liào", "meaning": "Empty, silent, spacious",
        "origin": "The Liao surname originated from the State of Liao (also called Liu) during the Zhou Dynasty, located in central Henan. The character represents spaciousness, tranquility, and inner focus. Historically associated with Liao Hua, a loyal general of Shu Han during the Three Kingdoms period. Its cultural artifact is the **Chu State Silk Manuscripts with Painted Constellations (楚國帛書)**, representing the vast universe, stars, and early cosmological studies."
    },
    {
        "character": "石", "pinyin": "Shí", "meaning": "Stone, rock; firm",
        "origin": "The Shi surname originated from the State of Wey during the Spring and Autumn period, where a noble adopted the name to symbolize firmness and reliability. It represents strength, rock-solid determination, and earth. Historically associated with Shi Tao, the Ming-Qing monk painter. Its cultural artifact is the **Mogao Caves Stone Grotto Paintings (莫高窟石窟壁畫)**, representing rock art, spirituality, and geological durability."
    },
    {
        "character": "金", "pinyin": "Jīn", "meaning": "Gold, metal; money",
        "origin": "The Jin surname originated from the Shao Hao clan (legendary ancient king) and also from Jin Midi, a Xiongnu prince who was granted the surname Jin by Emperor Wu of Han due to his integrity. Gold represents wealth, incorruptibility, and light. Historically associated with Jin Shengtan, the literary critic. Its cultural artifact is the **Han Dynasty Gilded Bronze Horse (漢代鎏金銅馬)**, representing imperial wealth and the refined processing of metal art."
    },
    {
        "character": "韦", "pinyin": "Wéi", "meaning": "Soft leather; surrounding defense",
        "origin": "The Wei surname originated from the ancient State of Shiwei during the Xia Dynasty, whose members were master leatherworkers and defenders. The character depicts surrounding leather, representing protection, flexibility, and safety. Historically associated with Wei Sili, a Tang prime minister. Its cultural artifact is the **Tang Dynasty Painted Leather Shields and Saddles**, representing military defense, horse gear, and leather crafting."
    },
    {
        "character": "侯", "pinyin": "Hóu", "meaning": "Marquis, nobleman; target",
        "origin": "The Hou surname originated from the royal Ji family of the Zhou Dynasty, who adopted the noble title of 'Marquis' (Hou) as their surname. The character also anciently meant an archery target. It represents nobility, aim, and leadership. Its cultural artifact is the **Zhou Dynasty Marquis Bronze Wine Vessels (曾侯青銅器)**, representing noble feasts, ritual drinking, and elite court life."
    },
    {
        "character": "白", "pinyin": "Bái", "meaning": "White, pure, clear",
        "origin": "The Bai surname originated from Qin State aristocrats, descended from the legendary general Bai Qi. The character represents purity, light, and transparency. Historically associated with Bai Juyi, the Tang Dynasty poet whose simple, beautiful poems were understood by everyone. Its cultural artifact is the **Tang Dynasty Xing Ware White Porcelain Jugs (邢窯白瓷執壺)**, representing the pure white, jade-like clarity of early high-temperature porcelain."
    },
    {
        "character": "崔", "pinyin": "Cuī", "meaning": "Towering mountain, peak",
        "origin": "The Cui surname originated from the royal Jiang clan of the State of Qi, where a prince was granted the fief of Cui (towering mountain). The character depicts a bird on top of a mountain, representing perspective, heights, and stability. Historically associated with Cui Hao, the Tang poet who wrote the famous poem 'Yellow Crane Tower.' Its cultural artifact is the **Tang Dynasty Three-color Glazed Ceramic Mountains (三彩山子)**, representing majestic peaks and Daoist mountain spirituality."
    },
    {
        "character": "康", "pinyin": "Kāng", "meaning": "Health, peace, abundance",
        "origin": "The Kang surname originated from the royal Ji family of the Zhou Dynasty, granted to Kang Shu (Duke of Kang), who was praised for his peaceful governance. Kang represents health, prosperity, and peace. Historically associated with Kang Youwei, the Qing dynasty philosopher and political reformer. Its cultural artifact is the **Han Dynasty Bronze Mirrors with Inscriptions of Health and Peace (漢代五銖神獸鏡)**, representing the cultural desire for wellness."
    },
    {
        "character": "汪", "pinyin": "Wāng", "meaning": "Vast ocean, body of water",
        "origin": "The Wang (with water radical) surname originated from the State of Lu during the Spring and Autumn period, where a prince was granted a fief named Wang. The character represents a vast expanse of water, deep wisdom, and magnanimity. Historically associated with Wang Shiduo, a Qing dynasty scholar. Its cultural artifact is the **Southern Song Dynasty Jingdezhen Qingbai Water Vases (景德鎮青白瓷水注)**, representing watery purity and porcelain elegance."
    },
    # 61 - 70
    {
        "character": "孟", "pinyin": "Mèng", "meaning": "First, eldest; beginning",
        "origin": "The Meng surname originated from the State of Lu during the Zhou Dynasty. It represents the eldest child or new beginnings. Historically associated with Mencius (Meng Ke), the second most important Confucian philosopher who advocated that human nature is fundamentally good. Its cultural artifact is the **Rubbings of Mencius Temple Stone Steles (孟子廟碑拓片)**, representing the propagation of Confucian ethical philosophy and the goodness of humanity."
    },
    {
        "character": "龙", "pinyin": "Lóng", "meaning": "Dragon; imperial",
        "origin": "The Long surname originated from Huanlong, an ancient mythological figure who was said to train dragons for the emperor during the Xia Dynasty. The dragon is the ultimate symbol of strength, water, rain, and cosmic harmony in China. Its cultural artifact is the **Hongshan Culture Jade Dragon (紅山文化玉豬龍)**, dating back 5,000 years, representing the earliest origins of dragon worship and jade craftsmanship."
    },
    {
        "character": "秦", "pinyin": "Qín", "meaning": "Qin (dynasty name); harvest",
        "origin": "The Qin surname originates from the State of Qin, which unified China and founded the Qin Dynasty (221–206 BC) under Emperor Qin Shi Huang. It represents agricultural abundance (harvest) and imperial unity. Historically associated with Qin Liangyu, a female military general of the Ming Dynasty. Its cultural artifact is the **Terracotta Army Bronzes and Chariots (兵馬俑青銅兵器)**, representing military technology, discipline, and imperial organization."
    },
    {
        "character": "阎", "pinyin": "Yán", "meaning": "Gate of a village; street",
        "origin": "The Yan surname originated from the royal Ji family of the Zhou Dynasty, granted to a prince who ruled a fief near the village gate (Yan). The character represents communities, entryways, and local governance. Historically associated with Yan Liben, the master court painter of the Tang Dynasty. Its cultural artifact is the **Tang Dynasty Painting 'Emperor Taizong Receiving the Tibetan Envoy' (步辇图)**, created by Yan Liben, representing diplomacy and classical court painting."
    },
    {
        "character": "薛", "pinyin": "Xuē", "meaning": "Artemisia herb; ancient State of Xue",
        "origin": "The Xue surname originated from the ancient State of Xue, founded by Xi Zhong, a legendary minister during the Xia Dynasty who invented the horse carriage. It represents innovation, motion, and heritage. Historically associated with Xue Tao, a female poet of the Tang Dynasty. Its cultural artifact is the **Han Dynasty Stone Reliefs showing Horse Carriages (漢代畫像石車馬圖)**, honoring the invention of transport by the Xue ancestors."
    },
    {
        "character": "尹", "pinyin": "Yǐn", "meaning": "To rule, govern, administrator",
        "origin": "The Yin surname originated from the official title of prime ministers and administrative directors during the Shang and Zhou Dynasties. The character depicts a hand holding a scepter of authority, representing governance, justice, and order. Historically associated with Yin Jifu, a Zhou general. Its cultural artifact is the **Zhou Dynasty Bronze Ding Vessel with Administrative Inscriptions (西周大克鼎)**, representing the rule of law and court order."
    },
    {
        "character": "万", "pinyin": "Wàn", "meaning": "Ten thousand; infinity",
        "origin": "The Wan surname originated from the State of Jin during the Spring and Autumn period, where a noble adopted the surname after receiving a fief that supported ten thousand soldiers. It represents vast wealth, infinity, and scale. Historically associated with Wan Baochang, a Sui Dynasty musician. Its cultural artifact is the **Han Dynasty Gilded Bronze Lamp (長信宮燈)**, representing light, warmth, and the eternal continuity of life."
    },
    {
        "character": "段", "pinyin": "Duàn", "meaning": "Section, paragraph; to forge metal",
        "origin": "The Duan surname originated from the State of Zheng during the Spring and Autumn period, where Gongshu Duan (a prince) adopted it. In ancient times, the character also refers to forging metal. It represents structure, precision, and craftsmanship. Historically associated with the ruling family of the Dali Kingdom in Yunnan. Its cultural artifact is the **Dali Kingdom Gilded Bronze Guanyin Statues (大理國金銅觀音像)**, representing southern Buddhist art and metal casting."
    },
    {
        "character": "钱", "pinyin": "Qián", "meaning": "Money, coin; spade tool",
        "origin": "The Qian surname originated from Peng Zu's descendant Fu, who served as the royal treasurer (officially called Qian Fu) during the Zhou Dynasty. He adopted Qian as his surname. Historically associated with the ruling family of the Wuyue Kingdom (Song Dynasty era). Its cultural artifact is the **Han Dynasty Spade Coins and Bronze Coin Trees (漢代搖錢樹)**, representing financial prosperity, trade, and metal craftsmanship."
    },
    {
        "character": "汤", "pinyin": "Tāng", "meaning": "Soup, hot spring; Tang of Shang",
        "origin": "The Tang surname traces back to Cheng Tang (Tang the Completer), the virtuous founder of the Shang Dynasty (1600–1046 BC) who overthrew the corrupt Xia ruler. It represents purification, benevolence, and dynastic foundation. Its cultural artifact is the **Shang Dynasty Bronze Wine Vessel in the Shape of an Owl (婦好鴞尊)**, representing Shang Dynasty bronze casting peak, ritual feasts, and military power."
    },
    # 71 - 80
    {
        "character": "黎", "pinyin": "Lí", "meaning": "Dawn, black; many, numerous",
        "origin": "The Li surname originates from the ancient State of Li during the Shang Dynasty, and also from the Nine Li (Jiuli) tribes under Chiyou, a mythological leader. The character represents dawn, numerous people, and soil. Historically associated with Li Yuan-hung, a modern statesman. Its cultural artifact is the **Neolithic Jade Axe Heads (良渚文化玉鉞)**, representing early tribal unity, power, and dawn of Chinese history."
    },
    {
        "character": "易", "pinyin": "Yì", "meaning": "Easy; change, exchange; Book of Changes",
        "origin": "The Yi surname originated from the royal Ji family of the Zhou Dynasty, granted to a noble near the Yi River. The character is deeply linked to the 'I Ching' (Book of Changes), representing fluid change, adaptiveness, and cosmic wisdom. Historically associated with Yi Ya, the Spring and Autumn chef. Its cultural artifact is the **Zhou Dynasty Tortoise Shells for Divination (周代占卜甲骨)**, representing the search for cosmic balance and the philosophy of changes."
    },
    {
        "character": "常", "pinyin": "Cháng", "meaning": "Constant, permanent, ordinary",
        "origin": "The Chang surname originated from Chang Xian, a legendary minister under the Yellow Emperor who invented the flag and system of government banners. It represents constancy, permanence, and reliability. Historically associated with Chang Yuchun, a founding general of the Ming Dynasty. Its cultural artifact is the **Han Dynasty Bronze Banners and Flags (漢代羽人飛仙銅板)**, representing military signaling and permanent loyalty."
    },
    {
        "character": "武", "pinyin": "Wǔ", "meaning": "Military, martial; brave",
        "origin": "The Wu surname originated from the royal family of the Zhou Dynasty, specifically from King Ping of Zhou's son who displayed great martial arts. The character depicts stopping a weapon, representing defensive strength and peace. Historically associated with Wu Zetian, the only official female reigning Empress of China. Its cultural artifact is the **Tang Dynasty Qianling Stone Statues (乾陵石雕)**, representing the power, scale, and imperial legacy of Wu Zetian's reign."
    },
    {
        "character": "乔", "pinyin": "Qiáo", "meaning": "Tall, high; bridge",
        "origin": "The Qiao surname originated from Qiaoshan, the burial place of the Yellow Emperor, where descendants adopted Qiao to honor their ancestor's final resting place. The character represents heights, stability, and memory. Historically associated with Qiao Ji, the Yuan Dynasty playwright. Its cultural artifact is the **Han Dynasty Stone Reliefs of Yellow Emperor Worship (漢代畫像石黃帝升仙圖)**, representing ancestral memory."
    },
    {
        "character": "贺", "pinyin": "Hè", "meaning": "To congratulate, to celebrate",
        "origin": "The He surname originated from Qing State aristocracy, changed from Qing (慶) during the Han Dynasty due to imperial name taboos. He means to congratulate, bring gifts, and celebrate. Historically associated with He Zhizhang, the Tang Dynasty poet and calligrapher. Its cultural artifact is the **Tang Dynasty Gilded Silver Plate with Feasting Inscriptions (唐代鎏金雙獅紋銀盤)**, representing imperial banquets, music, and celebration."
    },
    {
        "character": "赖", "pinyin": "Lài", "meaning": "To rely on, depend; benefit",
        "origin": "The Lai surname originated from the State of Lai, a vassal state during the Spring and Autumn period, located in Henan. It represents dependence, community trust, and mutual benefit. Historically associated with Lai Kang, a philosopher. Its cultural artifact is the **Zhou Dynasty Bronze Cauldrons with Lineage Records (西周青銅鬲)**, representing family gatherings, cooking, and communal support."
    },
    {
        "character": "龚", "pinyin": "Gōng", "meaning": "To respect, polite; to provide",
        "origin": "The Gong surname originated from the ancient State of Gong during the Spring and Autumn period. The character represents respect, politeness, and providing support to ancestors. Historically associated with Gong Zizhen, the Qing Dynasty reform poet. Its cultural artifact is the **Song Dynasty Scholar Painting 'Literati Gathering' (宋代文會圖)**, representing respect, academic exchange, and polite scholarly rituals."
    },
    {
        "character": "文", "pinyin": "Wén", "meaning": "Culture, writing, literature; refined",
        "origin": "The Wen surname originated from descendants of King Wen of Zhou (Zhou Wen Wang), who laid the cultural and philosophical foundations of the Zhou Dynasty. The character represents literature, refined culture, and writing. Historically associated with Wen Tianxiang, the loyal Song Dynasty general who wrote 'Song of Righteousness.' Its cultural artifact is the **Song Dynasty Hand-carved Inkstones (宋代龍紋端硯)**, representing scholar culture and writing."
    },
    {
        "character": "庞", "pinyin": "Páng", "meaning": "Vast, huge, grand; face",
        "origin": "The Pang surname originated from the royal Ji family of the Zhou Dynasty, granted to a noble who ruled a fief with grand mountains. The character represents vastness, grand scale, and broad-mindedness. Historically associated with Pang Tong, a strategist during the Three Kingdoms period. Its cultural artifact is the **Han Dynasty Jade Burial Ornaments (漢代玉衣飾)**, representing the grand scale and luxury of the Han imperial family."
    },
    # 81 - 90
    {
        "character": "樊", "pinyin": "Fán", "meaning": "Fence, hedge; cage",
        "origin": "The Fan surname originated from the fief of Fan during the Zhou Dynasty, granted to Zhong Shanfu, a legendary minister. The character represents fences, protection, and agricultural boundaries. Historically associated with Fan Kuai, the general who saved Liu Bang during the Feast at Hong Gate. Its cultural artifact is the **Han Dynasty Bronze Wine Containers with Animal Designs (漢代銅鍪)**, representing loyalty and feasting."
    },
    {
        "character": "兰", "pinyin": "Lán", "meaning": "Orchid; elegant",
        "origin": "The Lan surname originated from the royal Ji family of the State of Zheng during the Spring and Autumn period, where a prince was named Lan (Orchid) due to a dream about orchids. The orchid represents elegance, purity, and scholar virtue. Historically associated with Lan Mao, a Ming dynasty botanist. Its cultural artifact is the **Song Dynasty Album Leaf Paintings of Orchids (宋代蘭花圖頁)**, representing the elegant, quiet beauty of the flower."
    },
    {
        "character": "殷", "pinyin": "Yīn", "meaning": "Yin (late Shang Dynasty); rich, abundant",
        "origin": "The Yin surname originates from the late Shang Dynasty, also known as the Yin Dynasty (located in Yin, near Anyang). It represents ancient history, rich culture, and abundance. Historically associated with Yin Wuji, a general. Its cultural artifact is the **Shang Dynasty Simuwu Ding (司母戊鼎)**, the heaviest bronze vessel ever found, representing the peak of the Yin-Shang bronze age civilization."
    },
    {
        "character": "施", "pinyin": "Shī", "meaning": "To execute, perform; bestow, give",
        "origin": "The Shi surname originated from the royal family of the State of Lu during the Spring and Autumn period. The character represents bestowing gifts, giving charity, and execution of duties. Historically associated with Shi Nai'an, author of the classic novel 'Water Margin.' Its cultural artifact is the **Song Dynasty Woodblock Prints of Classical Novels (宋代木刻版畫)**, representing the print dissemination of literature."
    },
    {
        "character": "陶", "pinyin": "Táo", "meaning": "Pottery, ceramics; joy",
        "origin": "The Tao surname originated from the ancient mythological ruler Emperor Yao, who was a master potter in his youth. It represents clay, pottery-making, and joy. Historically associated with Tao Yuanming, the Eastern Jin poet who wrote 'The Peach Blossom Spring' and pioneered pastoral poetry. Its cultural artifact is the **Tang Dynasty Celadon Water Dropper in the Shape of a Toad (唐代越窯蟾蜍青瓷水注)**, representing pottery and pastoral joy."
    },
    {
        "character": "洪", "pinyin": "Hóng", "meaning": "Flood, vast wave; grand",
        "origin": "The Hong surname originated from Gonggong, the mythological water god who controlled the floods. The character represents vast waves, grand scope, and strength. Historically associated with Hong Xiuquan, leader of the Taiping Rebellion. Its cultural artifact is the **Han Dynasty Bronze Mirror with Wave Motifs (漢代水波紋鏡)**, representing the powerful energy and light reflection of vast waters."
    },
    {
        "character": "翟", "pinyin": "Zhái", "meaning": "Pheasant bird; ancient State of Zhai",
        "origin": "The Zhai surname originated from the ancient State of Zhai during the Zhou Dynasty, whose people were famous for training exotic birds. The character depicts a long-tailed pheasant, representing feathers, speed, and nature. Historically associated with Zhai Xiang, a Ming prime minister. Its cultural artifact is the **Tang Dynasty Silk Embroideries of Phoenix and Pheasant (唐代雙雉花鳥綉品)**, representing bird patterns in imperial textiles."
    },
    {
        "character": "颜", "pinyin": "Yán", "meaning": "Face, color; Yan clan of Lu",
        "origin": "The Yan surname originated from the State of Lu, descended from Duke of Zhou's family. Historically associated with Yan Hui, Confucius' favorite disciple who lived in poverty but maintained joy in learning, and Yan Zhenqing, the Tang Dynasty calligraphy master whose handwriting represents righteousness. Its cultural artifact is the **Tang Dynasty Rubbings of Yan Zhenqing Calligraphy (顏真卿書祭姪文稿)**, representing high morality and calligraphy."
    },
    {
        "character": "莫", "pinyin": "Mò", "meaning": "No, not; dusk, sunset",
        "origin": "The Mo surname originated from the ancient State of Mo (also called Mumu) during the Zhou Dynasty. The character originally depicted the sun setting behind grass, representing dusk, tranquility, and twilight meditation. Historically associated with Mo Qi, a general. Its cultural artifact is the **Song Dynasty Silk Fan Paintings of Sunset Mountains (宋代落日山水紈扇)**, representing quiet dusk and landscape aesthetics."
    },
    {
        "character": "邢", "pinyin": "Xíng", "meaning": "Ancient state of Xing; shape",
        "origin": "The Xing surname originated from the State of Xing, granted to the fourth son of Duke of Zhou. It represents shape, structures, and order. Historically associated with Xing Bing, a Song Dynasty classicist. Its cultural artifact is the **Xing State Bronze Vessels with Fine Handles (邢國青銅器)** discovered in Hebei, representing the high casting quality of the early Xing vassal state."
    },
    # 91 - 100
    {
        "character": "邱", "pinyin": "Qiū", "meaning": "Hill, mound (honorific for Confucius)",
        "origin": "The Qiu surname was historically altered from Qiu (丘, meaning hill) during the Qing Dynasty to avoid using the personal name of Confucius (Kong Qiu), demonstrating supreme respect for the sage. It represents hills, nature, and educational heritage. Historically associated with Qiu Chuji, the Taoist master who met Genghis Khan. Its cultural artifact is the **Qing Dynasty Carved Jade Mountain of Sage Gatherings (清代雕玉山子)**."
    },
    {
        "character": "骆", "pinyin": "Luò", "meaning": "Camel; black horse with white mane",
        "origin": "The Luo surname originated from Jiang Ziya's descendant who adopted the name Luo, and also from Silk Road traders who managed camels. The character represents camels, caravans, and trade connections. Historically associated with Luo Binwang, one of the 'Four Greats of Early Tang' poetry. Its cultural artifact is the **Tang Dynasty Sancai Ceramic Camel with Musician Troupe (三彩載樂駱駝)**, representing Silk Road exchange."
    },
    {
        "character": "丁", "pinyin": "Dīng", "meaning": "Ding (heavenly stem); adult man; T-shaped",
        "origin": "The Ding surname originated from Duke Ding of Qi during the Zhou Dynasty. The character represents adult strength, structural balance, and integrity. Historically associated with Ding Jing, the Qing Dynasty seal carver who founded the Xiling Society. Its cultural artifact is the **Qing Dynasty Seal Stone Carvings (西泠印社篆刻印章)**, representing adult scholar identity, seal art, and literature."
    },
    {
        "character": "戴", "pinyin": "Dài", "meaning": "To wear on head, to respect, support",
        "origin": "The Dai surname originated from Duke Dai of Song (Zhou Dynasty), whose descendants adopted the title to honor his virtuous rule. The character represents support, respect, and crown ornaments. Historically associated with Dai Zhen, the Qing Dynasty philosopher and mathematician. Its cultural artifact is the **Han Dynasty Jade Crown Ornaments (漢代玉笄玉冠)**, representing royal respect, support, and crown decoration."
    },
    {
        "character": "夏", "pinyin": "Xià", "meaning": "Summer; Xia Dynasty (grand)",
        "origin": "The Xia surname originated from the Xia Dynasty (2070–1600 BC), the legendary first dynasty of China founded by Yu the Great, who controlled the floods. It represents summer warmth, agriculture, and dynastic foundation. Historically associated with Xia Gui, the Song landscape painter. Its cultural artifact is the **Erlitou Culture Turquoise-inlaid Bronze Dragon Plaques (二里頭綠松石龍形器)** from the Xia era."
    },
    {
        "character": "钟", "pinyin": "Zhōng", "meaning": "Bell, clock; concentration",
        "origin": "The Zhong surname originated from the official position of royal bell-ringers and musicians during the Zhou Dynasty. The character represents bronze bells, music, concentration, and focus. Historically associated with Zhong Ziqi, the legendary music listener who understood the soul of Bo Ya's guqin playing. Its cultural artifact is the **Zhou Dynasty Bronze Ritual Zong Bells (西周青銅鐘)**, representing ritual music and soul connection."
    },
    {
        "character": "卢", "pinyin": "Lú", "meaning": "Ancient state of Lu; black pot",
        "origin": "The Lu surname originated from the fief of Lu in Qi State during the Spring and Autumn period, granted to a noble of the Jiang clan. It represents ancient heritage, earth, and stability. Historically associated with Lu Zhi, a Han Dynasty scholar and general. Its cultural artifact is the **Han Dynasty Bronze Tripods with Inscribed Texts (漢代青銅鼎)**, representing the household cooking vessels and stability of the Lu family."
    },
    {
        "character": "郝", "pinyin": "Hǎo", "meaning": "Ancient fief of Hao; bright",
        "origin": "The Hao surname originated from the fief of Hao during the Shang Dynasty, granted to royal descendants. The character represents brightness, clean slate, and regional strength. Historically associated with Hao Chu, a Tang Dynasty general. Its cultural artifact is the **Shang Dynasty Bronze Wine Vessels with Leaf Designs (商代饕餮紋尊)**, representing Shang Dynasty royal banquets and bright metal casting."
    },
    {
        "character": "熊", "pinyin": "Xióng", "meaning": "Bear; brave, bright",
        "origin": "The Xiong surname originates from the royal ruling family of the State of Chu (Zhou Dynasty), whose ancestors claimed descent from the legendary fire god Zhurong and used the bear (symbol of strength) as their totem. It represents courage, fire, and southern power. Its cultural artifact is the **Chu State Painted Lacquerware Showing Tigers and Bears (楚國漆雙虎鼓架)**, representing Chu's distinct artistic shamanism."
    },
    {
        "character": "邵", "pinyin": "Shào", "meaning": "Ancient State of Shao; high status",
        "origin": "The Shao surname originated from Duke of Shao (Shao Gong Shi), a brother of King Wu of Zhou who established the State of Shao. He was famous for his benevolence. It represents high status, moral governance, and nobility. Historically associated with Shao Yong, the Song Dynasty cosmologist and philosopher. Its cultural artifact is the **Zhou Dynasty Bronze Vessels with Shao Inscriptions (召公青銅簋)**, representing early moral governance."
    }
]

# Write to file Chinesename/src/data/surnames.ts
output_path = "/Users/sunqiqi/Chinesename/src/data/surnames.ts"

content = """/**
 * 中文姓氏数据库 (Surnames Database)
 * 包含中国最常用的 100 个姓氏，按人口数量排序
 * 扩充了详尽的历史故事、传奇人物与代表性中华文物的关联。
 */

export interface Surname {
  /** 汉字 */
  character: string;
  /** 拼音（含声调标记） */
  pinyin: string;
  /** 英文含义 */
  meaning: string;
  /** 姓氏起源与文物历史故事（英文详细版） */
  origin: string;
}

export const SURNAMES: Surname[] = """

# Pretty format the list to JSON-like TS array
formatted_json = json.dumps(surnames_list, indent=2, ensure_ascii=False)
# Adjust python true/false to TS true/false if any, though not needed here
# Write to the file
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(content + formatted_json + ";\n")

print("Successfully written 100 surnames to src/data/surnames.ts")
