#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
为 11 种语言的 messages 文件追加 blog 节点。

每种语言提供本地化的:
- blog.title / subtitle / metaTag / backToList / readMore / cta.*
- blog.posts.how-chinese-names-work.{title,excerpt,date,readTime,category,content}

content 用 \n\n 分段,前端按双换行拆段渲染。
"""

import json
from pathlib import Path

# 11 种语言的 blog 内容
BLOG_CONTENT = {
    "en": {
        "title": "Blog — The Culture of Chinese Names",
        "subtitle": "Explore the traditions, philosophy, and meaning behind Chinese names.",
        "metaTag": "Blog · 文化志",
        "backToList": "Back to Blog",
        "readMore": "Read article",
        "cta": {
            "title": "Ready to Find Your Chinese Name?",
            "description": "Apply what you've learned — generate an authentic Chinese name tailored to your personality, birthday, and zodiac.",
            "button": "Get Your Chinese Name"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "How Chinese Names Work: A Complete Guide",
                "excerpt": "A Chinese name is far more than an identifier. It is a blessing, a philosophy, and a 5,000-year tradition compressed into a few carefully chosen characters.",
                "date": "July 2026",
                "readTime": "8 min read",
                "category": "Naming Culture",
                "content": "A Chinese name is never just a label. It is a carefully composed gift, carrying within its few characters a world of meaning refined over thousands of years.\n\nThe tradition begins with order itself: the family name always comes first. This simple rule reflects a foundational belief — we are born into a family before we stand as individuals. The earliest family names date back to ancient matriarchal clans, with characters like Jiang (姜) and Yao (姚) still carrying the \"woman\" radical (女) as a quiet reminder of that distant past. Over centuries, surnames began to trace lineage through fiefdoms, official titles, and ancestral homelands, weaving a vast tapestry of shared origins.\n\nGiven names are where the art truly unfolds. Every character is chosen with intention — for its sound, its shape, and the story it tells. Parents may draw from the virtues of Confucian thought, the imagery of classical poetry, or the elemental forces of nature. A name like Song (松, pine) is not simply a tree; it is a wish for resilience in hardship. A name like Hai (海, sea) is a blessing for a heart vast enough to embrace the world.\n\nBeneath the poetry lies a deeper philosophical structure. Chinese naming is often guided by the ancient principles of Yin-Yang and the Five Elements (Wu Xing, 五行). A name is crafted not only to sound beautiful, but to bring the individual into harmony with the rhythms of the cosmos. Balance between light and dark, soft and strong, is sought through the very strokes of the characters.\n\nThe Five Elements — Wood (木), Fire (火), Earth (土), Metal (金), and Water (水) — are woven in through radicals and tones. A child whose birth chart lacks Water may receive a name containing water-related characters like Hai (海) or Jiang (江), restoring elemental balance. This is not superstition but a poetic cosmology, a way of placing each life within the larger order of nature.\n\nThe structure of a Chinese name is also highly standardized. A full name typically consists of one surname (usually one character) followed by a given name of one or two characters. Three-character names are most common, though two-character names (single-character given name) are also widespread. Surnames are remarkably concentrated: the top 100 surnames cover roughly 85% of the Chinese population, with Wang (王), Li (李), Zhang (张), Liu (刘), and Chen (陈) leading the list.\n\nWhen foreigners receive a Chinese name, the process is both an art and a science. The name should sound somewhat like the original, carry positive meaning, respect gender conventions, and ideally reflect the person's character or aspirations. A direct phonetic transliteration (like 约翰 for John) is the simplest approach, but a thoughtfully chosen name — one that captures the spirit of the original while honoring Chinese tradition — is a far more meaningful gift.\n\nIn the end, a Chinese name is a tiny universe in equilibrium. It carries the weight of family, the hope of parents, the wisdom of philosophy, and the beauty of a language refined over millennia. To receive one is to be invited into a tradition that has been whispering blessings for five thousand years."
            }
        }
    },
    "es": {
        "title": "Blog — La Cultura de los Nombres Chinos",
        "subtitle": "Explora las tradiciones, la filosofía y el significado detrás de los nombres chinos.",
        "metaTag": "Blog · 文化志",
        "backToList": "Volver al Blog",
        "readMore": "Leer artículo",
        "cta": {
            "title": "¿Listo para encontrar tu nombre chino?",
            "description": "Aplica lo que has aprendido — genera un nombre chino auténtico adaptado a tu personalidad, cumpleaños y zodíaco.",
            "button": "Obtén tu nombre chino"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "Cómo funcionan los nombres chinos: Una guía completa",
                "excerpt": "Un nombre chino es mucho más que un identificador. Es una bendición, una filosofía y una tradición de 5.000 años comprimida en unos pocos caracteres cuidadosamente elegidos.",
                "date": "Julio 2026",
                "readTime": "8 min de lectura",
                "category": "Cultura de Nombres",
                "content": "Un nombre chino nunca es solo una etiqueta. Es un regalo cuidadosamente compuesto, que lleva en sus pocos caracteres un mundo de significado refinado a lo largo de miles de años.\n\nLa tradición comienza con el orden mismo: el apellido siempre va primero. Esta simple regla refleja una creencia fundamental: nacemos en una familia antes de erguirnos como individuos. Los apellidos más antiguos se remontan a clanes matriarcales, con caracteres como Jiang (姜) y Yao (姚) que aún llevan el radical de \"mujer\" (女) como un recordatorio silencioso de ese pasado lejano.\n\nLos nombres son donde el arte se despliega realmente. Cada carácter se elige con intención —por su sonido, su forma y la historia que cuenta. Los padres pueden inspirarse en las virtudes del pensamiento confuciano, la imaginería de la poesía clásica o las fuerzas elementales de la naturaleza. Un nombre como Song (松, pino) no es simplemente un árbol; es un deseo de resiliencia en la adversidad.\n\nDebajo de la poesía hay una estructura filosófica más profunda. La nomenclatura china a menudo se guía por los principios antiguos del Yin-Yang y los Cinco Elementos (Wu Xing, 五行). Un nombre se crea no solo para sonar bello, sino para armonizar al individuo con los ritmos del cosmos.\n\nLos Cinco Elementos —Madera (木), Fuego (火), Tierra (土), Metal (金) y Agua (水)— se entretejen a través de radicales y tonos. Un niño cuya carta natal carece de Agua puede recibir un nombre con caracteres relacionados con el agua como Hai (海), restaurando el equilibrio elemental.\n\nLa estructura de un nombre chino también está muy estandarizada. Un nombre completo suele constar de un apellido seguido de un nombre de uno o dos caracteres. Los apellidos están notablemente concentrados: los 100 principales cubren aproximadamente el 85% de la población china.\n\nCuando los extranjeros reciben un nombre chino, el proceso es tanto arte como ciencia. El nombre debe sonar parecido al original, tener un significado positivo y respetar las convenciones de género. Una transliteración fonética directa es lo más simple, pero un nombre cuidadosamente elegido es un regalo mucho más significativo.\n\nAl final, un nombre chino es un pequeño universo en equilibrio. Lleva el peso de la familia, la esperanza de los padres, la sabiduría de la filosofía y la belleza de un lenguaje refinado durante milenios."
            }
        }
    },
    "pt-BR": {
        "title": "Blog — A Cultura dos Nomes Chineses",
        "subtitle": "Explore as tradições, filosofia e significado por trás dos nomes chineses.",
        "metaTag": "Blog · 文化志",
        "backToList": "Voltar ao Blog",
        "readMore": "Ler artigo",
        "cta": {
            "title": "Pronto para encontrar seu nome chinês?",
            "description": "Aplique o que você aprendeu — gere um nome chinês autêntico adaptado à sua personalidade, aniversário e zodíaco.",
            "button": "Obtenha seu nome chinês"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "Como funcionam os nomes chineses: Um guia completo",
                "excerpt": "Um nome chinês é muito mais do que um identificador. É uma bênção, uma filosofia e uma tradição de 5.000 anos comprimida em poucos caracteres cuidadosamente escolhidos.",
                "date": "Julho 2026",
                "readTime": "8 min de leitura",
                "category": "Cultura de Nomes",
                "content": "Um nome chinês nunca é apenas um rótulo. É um presente cuidadosamente composto, carregando em seus poucos caracteres um mundo de significado refinado ao longo de milhares de anos.\n\nA tradição começa com a ordem em si: o sobrenome sempre vem primeiro. Esta regra simples reflete uma crença fundamental — nascemos em uma família antes de nos erguermos como indivíduos. Os sobrenomes mais antigos remontam a clãs matriarcais, com caracteres como Jiang (姜) e Yao (姚) ainda carregando o radical de \"mulher\" (女).\n\nOs nomes são onde a arte verdadeiramente se desdobra. Cada caractere é escolhido com intenção — por seu som, sua forma e a história que conta. Um nome como Song (松, pinheiro) não é simplesmente uma árvore; é um desejo de resiliência na adversidade. Um nome como Hai (海, mar) é uma bênção para um coração vasto o suficiente para abraçar o mundo.\n\nSob a poesia há uma estrutura filosófica mais profunda. A nomenclatura chinesa é frequentemente guiada pelos princípios antigos de Yin-Yang e dos Cinco Elementos (Wu Xing, 五行). Um nome é criado não apenas para soar belo, mas para trazer o indivíduo à harmonia com os ritmos do cosmos.\n\nOs Cinco Elementos —Madeira (木), Fogo (火), Terra (土), Metal (金) e Água (水)— são tecidos através de radicais e tons. Uma criança cuja carta natal carece de Água pode receber um nome com caracteres relacionados à água como Hai (海), restaurando o equilíbrio elemental.\n\nA estrutura de um nome chinês também é altamente padronizada. Um nome completo geralmente consiste em um sobrenome seguido por um nome de um ou dois caracteres. Os sobrenomes são notavelmente concentrados: os 100 principais cobrem aproximadamente 85% da população chinesa.\n\nQuando estrangeiros recebem um nome chinês, o processo é tanto arte quanto ciência. O nome deve soar parecido com o original, ter significado positivo e respeitar as convenções de gênero. Uma transliteração fonética direta é a abordagem mais simples, mas um nome cuidadosamente escolhido é um presente muito mais significativo.\n\nNo final, um nome chinês é um pequeno universo em equilíbrio. Carrega o peso da família, a esperança dos pais, a sabedoria da filosofia e a beleza de uma língua refinada ao longo de milênios."
            }
        }
    },
    "de": {
        "title": "Blog — Die Kultur chinesischer Namen",
        "subtitle": "Entdecken Sie Traditionen, Philosophie und Bedeutung hinter chinesischen Namen.",
        "metaTag": "Blog · 文化志",
        "backToList": "Zurück zum Blog",
        "readMore": "Artikel lesen",
        "cta": {
            "title": "Bereit, Ihren chinesischen Namen zu finden?",
            "description": "Wenden Sie an, was Sie gelernt haben — generieren Sie einen authentischen chinesischen Namen, der zu Ihrer Persönlichkeit, Ihrem Geburtstag und Ihrem Tierkreiszeichen passt.",
            "button": "Ihren chinesischen Namen erhalten"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "Wie chinesische Namen funktionieren: Ein vollständiger Leitfaden",
                "excerpt": "Ein chinesischer Name ist weit mehr als eine Identifikation. Er ist ein Segen, eine Philosophie und eine 5.000-jährige Tradition, komprimiert in wenige sorgfältig gewählte Zeichen.",
                "date": "Juli 2026",
                "readTime": "8 Min. Lesezeit",
                "category": "Namenskultur",
                "content": "Ein chinesischer Name ist nie nur ein Etikett. Er ist ein sorgfältig komponiertes Geschenk, das in seinen wenigen Zeichen eine Welt der Bedeutung trägt, die über Jahrtausende verfeinert wurde.\n\nDie Tradition beginnt mit der Reihenfolge selbst: Der Familienname steht immer zuerst. Diese einfache Regel spiegelt einen grundlegenden Glauben wider — wir werden in eine Familie hineingeboren, bevor wir als Individuen stehen. Die ältesten Familiennamen gehen auf alte matriarchalische Clans zurück, wobei Zeichen wie Jiang (姜) und Yao (姚) noch das „Frau\"-Radikal (女) tragen.\n\nDie Vornamen sind where die Kunst sich entfaltet. Jedes Zeichen wird mit Intention gewählt — für seinen Klang, seine Form und die Geschichte, die es erzählt. Ein Name wie Song (松, Kiefer) ist nicht einfach ein Baum; er ist ein Wunsch nach Widerstandsfähigkeit in der Not.\n\nUnter der Poesie liegt eine tiefere philosophische Struktur. Die chinesische Namensgebung wird oft von den alten Prinzipien von Yin-Yang und den Fünf Elementen (Wu Xing, 五行) geleitet. Ein Name wird nicht nur gestaltet, um schön zu klingen, sondern um den Einzelnen in Einklang mit den Rhythmen des Kosmos zu bringen.\n\nDie Fünf Elemente —Holz (木), Feuer (火), Erde (土), Metall (金) und Wasser (水)— werden durch Radikale und Töne eingewoben. Ein Kind, dessen Geburtskarte Wasser mangelt, kann einen Namen mit wasserbezogenen Zeichen wie Hai (海) erhalten, um elementare Balance wiederherzustellen.\n\nDie Struktur eines chinesischen Namens ist ebenfalls hoch standardisiert. Ein vollständiger Name besteht typischerweise aus einem Nachnamen gefolgt von einem Vornamen mit ein oder zwei Zeichen. Nachnamen sind bemerkenswert konzentriert: die top 100 Nachnamen decken etwa 85% der chinesischen Bevölkerung ab.\n\nWenn Ausländer einen chinesischen Namen erhalten, ist der Prozess sowohl Kunst als auch Wissenschaft. Der Name sollte ähnlich klingen wie das Original, positive Bedeutung tragen und Geschlechterkonventionen respektieren. Eine direkte phonetische Transliteration ist der einfachste Ansatz, aber ein sorgfältig gewählter Name ist ein weit bedeutungsvolleres Geschenk.\n\nAm Ende ist ein chinesischer Name ein kleines Universum im Gleichgewicht. Er trägt das Gewicht der Familie, die Hoffnung der Eltern, die Weisheit der Philosophie und die Schönheit einer über Jahrtausende verfeinerten Sprache."
            }
        }
    },
    "fr": {
        "title": "Blog — La Culture des Noms Chinois",
        "subtitle": "Explorez les traditions, la philosophie et la signification derrière les noms chinois.",
        "metaTag": "Blog · 文化志",
        "backToList": "Retour au Blog",
        "readMore": "Lire l'article",
        "cta": {
            "title": "Prêt à trouver votre nom chinois ?",
            "description": "Appliquez ce que vous avez appris — générez un nom chinois authentique adapté à votre personnalité, votre anniversaire et votre zodiaque.",
            "button": "Obtenez votre nom chinois"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "Comment fonctionnent les noms chinois : Un guide complet",
                "excerpt": "Un nom chinois est bien plus qu'un identifiant. C'est une bénédiction, une philosophie et une tradition de 5 000 ans compressée en quelques caractères soigneusement choisis.",
                "date": "Juillet 2026",
                "readTime": "8 min de lecture",
                "category": "Culture des Noms",
                "content": "Un nom chinois n'est jamais juste une étiquette. C'est un don soigneusement composé, portant en ses quelques caractères un monde de sens affiné sur des milliers d'années.\n\nLa tradition commence par l'ordre lui-même : le nom de famille vient toujours en premier. Cette règle simple reflète une croyance fondamentale — nous naissons dans une famille avant de nous tenir comme individus. Les noms de famille les plus anciens remontent aux clans matriarcaux, avec des caractères comme Jiang (姜) et Yao (姚) portant encore le radical « femme » (女).\n\nLes prénoms sont là où l'art se déploie véritablement. Chaque caractère est choisi avec intention — pour son son, sa forme et l'histoire qu'il raconte. Un nom comme Song (松, pin) n'est pas simplement un arbre ; c'est un vœu de résilience face à l'adversité.\n\nSous la poésie se cache une structure philosophique plus profonde. La nomination chinoise est souvent guidée par les principes anciens du Yin-Yang et des Cinq Éléments (Wu Xing, 五行). Un nom est conçu non seulement pour sonner beau, mais pour harmoniser l'individu avec les rythmes du cosmos.\n\nLes Cinq Éléments —Bois (木), Feu (火), Terre (土), Métal (金) et Eau (水)— sont tissés à travers les radicaux et les tons. Un enfant dont le thème natal manque d'Eau peut recevoir un nom contenant des caractères liés à l'eau comme Hai (海), restaurant l'équilibre élémentaire.\n\nLa structure d'un nom chinois est également très standardisée. Un nom complet se compose typiquement d'un nom de famille suivi d'un prénom d'un ou deux caractères. Les noms de famille sont remarquablement concentrés : les 100 premiers noms couvrent environ 85% de la population chinoise.\n\nQuand les étrangers reçoivent un nom chinois, le processus est à la fois un art et une science. Le nom doit sonner comme l'original, porter un sens positif et respecter les conventions de genre. Une translittération phonétique directe est l'approche la plus simple, mais un nom soigneusement choisi est un cadeau bien plus significatif.\n\nAu final, un nom chinois est un petit univers en équilibre. Il porte le poids de la famille, l'espoir des parents, la sagesse de la philosophie et la beauté d'une langue affinée pendant des millénaires."
            }
        }
    },
    "ru": {
        "title": "Блог — Культура китайских имён",
        "subtitle": "Исследуйте традиции, философию и значение китайских имён.",
        "metaTag": "Blog · 文化志",
        "backToList": "Назад к блогу",
        "readMore": "Читать статью",
        "cta": {
            "title": "Готовы найти своё китайское имя?",
            "description": "Примените то, что узнали — сгенерируйте аутентичное китайское имя, подобранное под ваш характер, день рождения и зодиак.",
            "button": "Получить китайское имя"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "Как работают китайские имена: Полное руководство",
                "excerpt": "Китайское имя — это больше, чем идентификатор. Это благословение, философия и 5000-летняя традиция, сжатая в несколько тщательно выбранных иероглифов.",
                "date": "Июль 2026",
                "readTime": "8 мин чтения",
                "category": "Культура имён",
                "content": "Китайское имя никогда не является просто ярлыком. Это тщательно составленный дар, несущий в нескольких иероглифах целый мир значений, оттачиваемый на протяжении тысячелетий.\n\nТрадиция начинается с самого порядка: фамилия всегда идёт первой. Это простое правило отражает фундаментальную веру — мы рождаемся в семье, прежде чем стать личностями. Древнейшие фамилии восходят к матриархальным кланам, причём иероглифы вроде Jiang (姜) и Yao (姚) до сих пор несут ключ «женщина» (女).\n\nИмена — это где искусство раскрывается по-настоящему. Каждый иероглиф выбирается с намерением — за его звучание, форму и историю, которую он рассказывает. Имя вроде Song (松, сосна) — это не просто дерево; это пожелание стойкости в трудностях.\n\nПод поэзией кроется более глубокая философская структура. Китайское именование часто руководствуется древними принципами Инь-Ян и Пяти Элементов (У-Син, 五行). Имя создаётся не только для красоты звучания, но и для гармонии человека с ритмами космоса.\n\nПять Элементов — Дерево (木), Огонь (火), Земля (土), Металл (金) и Вода (水) — вплетаются через ключи и тоны. Ребёнку, в карте рождения которого не хватает Воды, могут дать имя с водой, например Hai (海), восстанавливая стихийный баланс.\n\nСтруктура китайского имени также строго стандартизирована. Полное имя обычно состоит из фамилии и имени из одного-двух иероглифов. Фамилии примечательно концентрированы: топ-100 фамилий охватывают около 85% населения Китая.\n\nКогда иностранцы получают китайское имя, процесс является одновременно и искусством, и наукой. Имя должно звучать похоже на оригинал, нести положительный смысл и уважать гендерные конвенции. Прямая фонетическая транслитерация — простейший подход, но тщательно подобранное имя — гораздо более значимый подарок.\n\nВ конечном счёте, китайское имя — это маленькая вселенная в равновесии. Оно несёт вес семьи, надежду родителей, мудрость философии и красоту языка, оттачиваемого тысячелетиями."
            }
        }
    },
    "ko": {
        "title": "블로그 — 중국 이름의 문화",
        "subtitle": "중국 이름 전통의 철학과 의미를 탐구하세요.",
        "metaTag": "Blog · 文化志",
        "backToList": "블로그로 돌아가기",
        "readMore": "기사 읽기",
        "cta": {
            "title": "중국 이름을 찾을 준비가 되셨나요?",
            "description": "배운 것을 적용해 보세요 — 성격, 생일, 띠에 맞춘 정통 중국 이름을 생성하세요.",
            "button": "중국 이름 받기"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "중국 이름의 원리: 완전 가이드",
                "excerpt": "중국 이름은 단순한 식별자가 아닙니다. 축복이자 철학이며, 신중하게 선택된 몇 글자에 압축된 5,000년 전통입니다.",
                "date": "2026년 7월",
                "readTime": "8분 분량",
                "category": "이름 문화",
                "content": "중국 이름은 결코 단순한 꼬리표가 아닙니다. 몇 글자 안에 수천 년에 걸쳐 다듬어진 의미의 세계를 담은 정성스럽게 구성된 선물입니다.\n\n전통은 순서 자체에서 시작됩니다: 성은 항상 먼저 옵니다. 이 간단한 규칙은 근본적인 신념을 반영합니다 — 우리는 개인으로 서기 전에 가족 안에서 태어납니다. 가장 오래된 성들은 모계 씨족으로 거슬러 올라가며, Jiang (姜)과 Yao (姚) 같은 글자는 여전히 \"여자\" 부수(女)를 지니고 있습니다.\n\n이름은 예술이 진정으로 펼쳐지는 곳입니다. 모든 글자는 소리, 형태, 그리고 들려주는 이야기를 위해 의도적으로 선택됩니다. Song (松, 소나무) 같은 이름은 단순한 나무가 아니라 역경 속에서의 회복력을 기원하는 것입니다.\n\n시 아래에는 더 깊은 철학적 구조가 있습니다. 중국 작명은 음양과 오행(五行)의 고대 원리에 따라 안내됩니다. 이름은 아름답게 들리도록 만들어질 뿐 아니라 개인을 우주의 리듬과 조화시키도록 만들어집니다.\n\n오행 — 목(木), 화(火), 토(土), 금(金), 수(水) — 은 부수와 성조를 통해 엮입니다. 생년 사주에 수가 부족한 아이에게 Hai (海) 같은 물 관련 글자가 포함된 이름을 주어 오행의 균형을 회복할 수 있습니다.\n\n중국 이름의 구조도 고도로 표준화되어 있습니다. 전체 이름은 일반적으로 성과 1~2 글자의 이름으로 구성됩니다. 성은 현저하게 집중되어 있습니다: 상위 100개 성이 중국 인구의 약 85%를 차지합니다.\n\n외국인이 중국 이름을 받을 때, 과정은 예술이자 과학입니다. 이름은 원래 이름과 비슷하게 들리고, 긍정적 의미를 지니며, 성별 관례를 존중해야 합니다. 직접적인 음역이 가장 단순한 접근이지만, 신중하게 선택된 이름은 훨씬 더 의미 있는 선물입니다.\n\n결국 중국 이름은 균형 잡힌 작은 우주입니다. 가족의 무게, 부모의 희망, 철학의 지혜, 그리고 수천 년에 걸쳐 다듬어진 언어의 아름다움을 담고 있습니다."
            }
        }
    },
    "ja": {
        "title": "ブログ — 中国名の文化",
        "subtitle": "中国名の伝統、哲学、意味を探求しましょう。",
        "metaTag": "Blog · 文化志",
        "backToList": "ブログに戻る",
        "readMore": "記事を読む",
        "cta": {
            "title": "あなたの中国名を見つける準備はできましたか?",
            "description": "学んだことを活かして — あなたの性格、誕生日、干支に合わせた本格的な中国名を生成しましょう。",
            "button": "中国名を取得"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "中国名の仕組み：完全ガイド",
                "excerpt": "中国名は単なる識別子ではありません。祝福であり、哲学であり、慎重に選ばれたいくつかの文字に圧縮された5,000年の伝統です。",
                "date": "2026年7月",
                "readTime": "8分で読了",
                "category": "名前の文化",
                "content": "中国名は決して単なるラベルではありません。少数の文字の中に数千年にわたって洗練された意味の世界を宿した、丁寧に構成された贈り物です。\n\n伝統は順序そのものから始まります：姓が常に先に来ます。この単純な規則は根本的な信念を反映しています — 私たちが個人として立つ前に、家族の中に生まれるということです。最も古い姓は古代の母系氏族に遡り、Jiang (姜) や Yao (姚) のような文字は今も「女」偏を持ち続けています。\n\n名は芸術が真に展開する場所です。すべての文字は音、形、そして語る物語のために意図的に選ばれます。Song (松、松) のような名前は単なる木ではなく、逆境における回復力への願いです。\n\n詩の下にはより深い哲学的構造があります。中国の名付けは陰陽と五行 (五行) の古代の原則に導かれます。名は美しく響くだけでなく、個人を宇宙のリズムと調和させるために作られます。\n\n五行 — 木 (木)、火 (火)、土 (土)、金 (金)、水 (水) — は部首と声調を通じて織り込まれます。生まれの図に水が欠けている子供は、Hai (海) のような水に関連する文字を含む名前を受け取り、五行のバランスを回復できます。\n\n中国名の構造も高度に標準化されています。完全な名前は通常、姓と1〜2文字の名で構成されます。姓は顕著に集中しており：上位100の姓が中国人口の約85%をカバーします。\n\n外国人が中国名を受け取る時、プロセスは芸術であり科学でもあります。名前は元の名前に似て響き、肯定的な意味を持ち、性別の慣習を尊重すべきです。直接的な音訳は最も単純なアプローチですが、慎重に選ばれた名前ははるかに意味のある贈り物です。\n\n結局のところ、中国名は均衡の中の小さな宇宙です。家族の重み、両親の希望、哲学の知恵、そして数千年にわたって洗練された言語の美しさを担っています。"
            }
        }
    },
    "lo": {
        "title": "ບລັອກ — ວັດທະນະທຳຊື່ຈີນ",
        "subtitle": "ສຳຫຼວດປະເພນີ, ປັດຊະຍະ ແລະ ຄວາມໝາຍທີ່ຢູ່ເບື້ອງຫຼັງຊື່ຈີນ.",
        "metaTag": "Blog · 文化志",
        "backToList": "ກັບໄປບລັອກ",
        "readMore": "ອ່ານບົດຄວາມ",
        "cta": {
            "title": "ພ້ອມຊອກຫາຊື່ຈີນຂອງທ່ານແລ້ວບໍ?",
            "description": "ນຳໃຊ້ສິ່ງທີ່ຮຽນ — ສ້າງຊື່ຈີນແທ້ຈິງຕາມບຸກຄະລິກກະພາບ, ວັນເກີດ ແລະ ລາສີຂອງທ່ານ.",
            "button": "ຮັບຊື່ຈີນຂອງທ່ານ"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "ຊື່ຈີນເຮັດວຽກແນວໃດ: ຄູ່ມືຄົບຖ້ວນ",
                "excerpt": "ຊື່ຈີນແມ່ນຫຼາຍກວ່າຕົວລະບຸ. ມັນແມ່ນຄຳອວຍພອນ, ປັດຊະຍະ ແລະ ປະເພນີ 5,000 ປີ ບີບອັດໃສ່ໃນໂຕອັກສອນຈັກສອນທີ່ຄັດເລືອກຢ່າງລະມັດລະວັງ.",
                "date": "ກໍລະກົດ 2026",
                "readTime": "ອ່ານ 8 ນາທີ",
                "category": "ວັດທະນະທຳຊື່",
                "content": "ຊື່ຈີນບໍ່ແມ່ນພຽງແຕ່ປ້າຍຊື່. ມັນແມ່ນຂອງຂວັນທີ່ປະກອບຢ່າງລະມັດລະວັງ, ບັນຈຸໂລກແຫ່ງຄວາມໝາຍທີ່ປັບປຸງມາຫຼາຍພັນປີໃນໂຕອັກສອນຈັກສອນ.\n\nປະເພນີເລີ່ມຈາກລຳດັບ: ນາມສະກຸນແມ່ນມາກ່ອນເສມີຍ. ກົດລະບຽບງ່າຍໆນີ້ສະທ້ອນຄວາມເຊື່ອພື້ນຖານ — ເຮົາເກີດໃນຄອບຄົວກ່ອນຈະຢືນເປັນບຸກຄົນ. ນາມສະກຸນເກົ່າແກ່ສຸດເລື້ອນກັບໄປເຖິງຕົ້ນກູນມາຕາ, ບ່ອນທີ່ອັກສອນເຊັ່ນ Jiang (姜) ແລະ Yao (姚) ຍັງມີຕົວປະກອບ \"ໜາວິຍົນ\" (女).\n\nຊື່ແມ່ນບ່ອນທີ່ສິລະປະເປີດເຜີຍ. ແຕ່ລະຕົວອັກສອນຖືກເລືອກດ້ວຍຈຸດປະສົງ — ສຳລັບສຽງ, ຮູບຮ່າງ ແລະ ເລື່ອງທີ່ມັນເລົ່າ. ຊື່ເຊັ່ນ Song (松, ໄມ້ສົນ) ບໍ່ແມ່ນພຽງແຕ່ຕົ້ນໄມ້; ມັນແມ່ນຄວາມໝັ້ນໃຈໃນຄວາມທົນທານ.\n\nພາຍໃຕ້ບົດກະວີມີໂຄງສ້າງປັດຊະຍະເລິກກວ່າ. ການຕັ້ງຊື່ຈີນມັກໄດ້ຮັບການຊີ້ນຳດ້ວຍຫຼັກການ Yin-Yang ແລະ ຫ້າທາດ (Wu Xing, 五行). ຊື່ຖືກສ້າງບໍ່ພຽງແຕ່ເພື່ອສຽງສວຍ, ແຕ່ເພື່ອນຳບຸກຄົນເຂົ້າສູ່ຄວາມສົມດຸນກັບຈັງຫວະຂອງຈັກວານ.\n\nຫ້າທາດ — ໄມ້ (木), ຟ້າ (火), ດິນ (土), ໂລຫະ (金) ແລະ ນໍ້າ (水) — ຖືກຮັບປະສົມຜ່ານຕົວປະກອບແລະສຽງ. ເດັກທີ່ຂາດນໍ້າໃນແຜນເກີດອາດໄດ້ຮັບຊື່ທີ່ມີຕົວອັກສອນກ່ຽວກັບນໍ້າເຊັ່ນ Hai (海).\n\nໂຄງສ້າງຂອງຊື່ຈີນກໍ່ມີມາດຕະຖານສູງ. ຊື່ເຕັມປະກອບດ້ວຍນາມສະກຸນ ແລະ ຊື່ແບບ 1-2 ຕົວອັກສອນ. ນາມສະກຸນມີການລວມຕົວສູງ: 100 ນາມສະກຸນຍອດຄອບຄຸມ 85% ຂອງປະຊາກອນຈີນ.\n\nເມື່ອຄົນຕ່າງຊາດໄດ້ຮັບຊື່ຈີນ, ຂະບວນການແມ່ນທັງສິລະປະແລະວິທະຍາສາດ. ຊື່ຄວນສຽງຄ້າຍຄືຕົ້ນສະບັບ, ມີຄວາມໝາຍດີ ແລະ ເຄົາລະນີກົດລະບຽບເພດ. ການຖອດສຽງໂດຍກົງແມ່ນວິທີງ່າຍສຸດ, ແຕ່ຊື່ທີ່ເລືອກຢ່າງລະມັດລະວັງແມ່ນຂອງຂວັນທີ່ມີຄວາມໝາຍຫຼາຍກວ່າ.\n\nໃນທີ່ສຸດ, ຊື່ຈີນແມ່ນຈັກວານນ້ອຍໆໃນຄວາມສົມດຸນ. ມັນບັນຈຸນໍ້າໜັກຂອງຄອບຄົວ, ຄວາມຫວັງຂອງພໍ່ແມ່, ປັດຊະຍະ ແລະ ຄວາມສວຍງາມຂອງພາສາທີ່ປັບປຸງມາຫຼາຍພັນປີ."
            }
        }
    },
    "th": {
        "title": "บล็อก — วัฒนธรรมชื่อจีน",
        "subtitle": "สำรวจประเพณี ปรัชญา และความหมายเบื้องหลังชื่อจีน",
        "metaTag": "Blog · 文化志",
        "backToList": "กลับไปยังบล็อก",
        "readMore": "อ่านบทความ",
        "cta": {
            "title": "พร้อมค้นหาชื่อจีนของคุณหรือยัง?",
            "description": "นำสิ่งที่คุณเรียนรู้ไปใช้ — สร้างชื่อจีนแท้จริงตามบุคลิก วันเกิด และนักษัตรของคุณ",
            "button": "รับชื่อจีนของคุณ"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "ชื่อจีนทำงานอย่างไร: คู่มือฉบับสมบูรณ์",
                "excerpt": "ชื่อจีนเป็นมากกว่าตัวระบุ มันเป็นพร ปรัชญา และประเพณี 5,000 ปี ที่บีบอัดในอักขระไม่กี่ตัวที่คัดเลือกอย่างรอบคอบ",
                "date": "กรกฎาคม 2026",
                "readTime": "8 นาที",
                "category": "วัฒนธรรมการตั้งชื่อ",
                "content": "ชื่อจีนไม่เคยเป็นเพียงป้ายชื่อ มันเป็นของขวัญที่ประกอบอย่างรอบคอบ บรรจุโลกแห่งความหมายที่ขัดเกลามานานหลายพันปีในอักขระไม่กี่ตัว\n\nประเพณีเริ่มจากลำดับ: นามสกุลมาก่อนเสมอ กฎง่ายๆ นี้สะท้อนความเชื่อพื้นฐาน — เราเกิดในครอบครัวก่อนยืนเป็นปัจเจก นามสกุลที่เก่าแก่ที่สุดย้อนกลับไปถึงตระกูลมารดา โดยอักขระเช่น Jiang (姜) และ Yao (姚) ยังคงมีตัวประกอบ \"ผู้หญิง\" (女)\n\nชื่อเป็นที่ที่ศิลปะเปิดเผยอย่างแท้จริง อักขระแต่ละตัวถูกเลือกด้วยเจตนา — เพื่อเสียง รูปร่าง และเรื่องราวที่มันเล่า ชื่อเช่น Song (松, สน) ไม่ใช่แค่ต้นไม้; มันเป็นความปรารถนาในความอดทนต่ออุปสรรค\n\nใต้บทกวีมีโครงสร้างปรัชญาที่ลึกซึ้งกว่า การตั้งชื่อจีนมักได้รับการชี้นำโดยหลักการโบราณของหยิน-หยางและธาตุทั้งห้า (Wu Xing, 五行) ชื่อถูกสร้างไม่เพียงเพื่อให้เสียงไพเราะ แต่เพื่อนำบุคคลเข้าสู่ความกลมกลืนกับจังหวะของจักรวาล\n\nธาตุทั้งห้า — ไม้ (木), ไฟ (火), ดิน (土), โลหะ (金) และน้ำ (水) — ถูกถักทอผ่านตัวประกอบและเสียงวรรณยุกต์ เด็กที่แผนภูมิเกิดขาดน้ำอาจได้รับชื่อที่มีอักขระเกี่ยวกับน้ำเช่น Hai (海) เพื่อฟื้นฟูสมดุลธาตุ\n\nโครงสร้างของชื่อจีนมีมาตรฐานสูง ชื่อเต็มประกอบด้วยนามสกุลและชื่อ 1-2 ตัว นามสกุลมีการรวมตัวอย่างเด่น: 100 นามสกุลแรกครอบคลุมประมาณ 85% ของประชากรจีน\n\nเมื่อชาวต่างชาติได้รับชื่อจีน กระบวนการเป็นทั้งศิลปะและวิทยาศาสตร์ ชื่อควรมีเสียงคล้ายต้นฉบับ มีความหมายเชิงบวก และเคารพธรรมเนียมเพศ การทับศัพท์เสียงโดยตรงเป็นวิธีที่ง่ายที่สุด แต่ชื่อที่เลือกอย่างรอบคอบเป็นของขวัญที่มีความหมายมากกว่า\n\nในที่สุด ชื่อจีนคือจักรวาลเล็กๆ ในสมดุล มันบรรจุน้ำหนักของครอบครัว ความหวังของพ่อแม่ ปัญญาของปรัชญา และความงามของภาษาที่ขัดเกลามานานหลายพันปี"
            }
        }
    },
    "ms": {
        "title": "Blog — Budaya Nama Cina",
        "subtitle": "Terokai tradisi, falsafah dan makna di sebalik nama Cina.",
        "metaTag": "Blog · 文化志",
        "backToList": "Kembali ke Blog",
        "readMore": "Baca artikel",
        "cta": {
            "title": "Bersedia untuk mencari nama Cina anda?",
            "description": "Aplikasikan apa yang anda pelajari — jana nama Cina autentik yang disesuaikan dengan personaliti, hari jadi dan zodiak anda.",
            "button": "Dapatkan nama Cina anda"
        },
        "posts": {
            "how-chinese-names-work": {
                "title": "Cara Nama Cina Berfungsi: Panduan Lengkap",
                "excerpt": "Nama Cina bukan sekadar pengenalan. Ia adalah doa, falsafah, dan tradisi 5,000 tahun yang dimampatkan dalam beberapa aksara yang dipilih dengan teliti.",
                "date": "Julai 2026",
                "readTime": "8 minit bacaan",
                "category": "Budaya Penamaan",
                "content": "Nama Cina tidak pernah sekadar label. Ia adalah hadiah yang digubah dengan teliti, membawa dalam beberapa aksaranya dunia makna yang diperhalus selama ribuan tahun.\n\nTradisi bermula dengan susunan itu sendiri: nama keluarga sentiasa di hadapan. Peraturan mudah ini mencerminkan kepercayaan asas — kita dilahirkan dalam keluarga sebelum berdiri sebagai individu. Nama keluarga tertua bermula dari klan matriarki, dengan aksara seperti Jiang (姜) dan Yao (姚) masih membawa radikal \"wanita\" (女).\n\nNama diberi adalah tempat seni benar-benar berkembang. Setiap aksara dipilih dengan niat — untuk bunyi, bentuk dan cerita yang diceritakannya. Nama seperti Song (松, pain) bukan sekadar pokok; ia adalah doa untuk ketabahan dalam kesusahan.\n\nDi bawah puisi terletak struktur falsafah yang lebih mendalam. Penamaan Cina sering dipandu oleh prinsip kuno Yin-Yang dan Lima Unsur (Wu Xing, 五行). Nama dicipta bukan hanya untuk kedengaran indah, tetapi untuk membawa individu keharmonian dengan rentak kosmos.\n\nLima Unsur — Kayu (木), Api (火), Bumi (土), Logam (金) dan Air (水) — ditenun melalui radikal dan nada. Kanak-kanak yang carta kelahirannya kekurangan Air mungkin menerima nama dengan aksara berkaitan air seperti Hai (海), memulihkan keseimbangan unsur.\n\nStruktur nama Cina juga sangat standard. Nama penuh biasanya terdiri daripada nama keluarga diikuti nama satu atau dua aksara. Nama keluarga sangat tertumpu: 100 nama keluarga teratas meliputi kira-kira 85% penduduk Cina.\n\nApabila orang asing menerima nama Cina, prosesnya adalah seni dan sains. Nama harus kedengaran seperti asal, membawa makna positif dan menghormati konvensyen jantina. Transliterasi fonetik langsung adalah pendekatan paling mudah, tetapi nama yang dipilih dengan teliti adalah hadiah yang lebih bermakna.\n\nPada akhirnya, nama Cina adalah alam semesta kecil dalam keseimbangan. Ia membawa berat keluarga, harapan ibu bapa, kebijaksanaan falsafah dan keindahan bahasa yang diperhalus selama beribu-ribu tahun."
            }
        }
    }
}

def main():
    msgs_dir = Path("messages")
    for locale, blog_data in BLOG_CONTENT.items():
        path = msgs_dir / f"{locale}.json"
        with open(path, "r", encoding="utf-8") as fp:
            data = json.load(fp)
        data["blog"] = blog_data
        with open(path, "w", encoding="utf-8") as fp:
            json.dump(data, fp, ensure_ascii=False, indent=2)
            fp.write("\n")
        print(f"✓ Added blog to {locale}.json")
    print("\nAll 11 locales updated.")

if __name__ == "__main__":
    main()
