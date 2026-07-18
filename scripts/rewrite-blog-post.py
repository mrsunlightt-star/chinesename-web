#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
重写 Blog 文章:
- 旧 slug: how-chinese-names-work (与 About 页面重复)
- 新 slug: how-to-choose-a-chinese-name (实用指南,与 About 错开)

操作:
1. 删除 messages.*.blog.posts.how-chinese-names-work
2. 添加 messages.*.blog.posts.how-to-choose-a-chinese-name
3. 更新 blog.title/subtitle/metaTag 等
"""

import json
from pathlib import Path

# 11 种语言的新文章内容(精简版,实用指南)
NEW_CONTENT = {
    "en": {
        "blog_meta": {
            "title": "Blog — Chinese Name Guides",
            "subtitle": "Practical guides for choosing, pronouncing, and writing your Chinese name.",
            "metaTag": "Blog · 实用指南",
            "backToList": "Back to Blog",
            "readMore": "Read article",
            "cta": {
                "title": "Ready to Find Your Chinese Name?",
                "description": "Apply what you've learned — generate an authentic Chinese name tailored to your personality and background.",
                "button": "Get Your Chinese Name"
            }
        },
        "post": {
            "title": "How to Choose a Chinese Name: A Practical Guide for Foreigners",
            "excerpt": "Three approaches, five common mistakes, and everything you need to know to pick a Chinese name that actually fits you — not just a phonetic copy of your English one.",
            "date": "July 2026",
            "readTime": "9 min read",
            "category": "Practical Guide",
            "content": "If you are reading this, you have probably decided it is time to get a Chinese name. Maybe you are studying the language, doing business in China, marrying into a Chinese family, or simply curious. This guide will walk you through the practical decisions ahead — and help you avoid the mistakes that turn a meaningful name into an awkward one.\n\nThe first thing to understand is that a Chinese name is not a transliteration. Many foreigners assume their Chinese name is simply their English name pronounced with Chinese sounds. John becomes Yuehan (约翰), Mary becomes Mali (玛丽). These transliterations work in news broadcasts, but they are not real names — they are labels. A Chinese person hearing \"Yuehan\" knows immediately this is a foreigner's name rendered in Chinese sounds, not a name any parent would give their child.\n\nSo how do you get a real Chinese name? There are three main approaches.\n\nThe first is the phonetic bridge. You keep the sound of your English name but choose Chinese characters that carry pleasant meanings while approximating that sound. \"Anna\" might become 安娜 (Ānà) — 安 means \"peace,\" 娜 means \"graceful.\" The sound is preserved, but the characters are real Chinese name characters. This is the most popular approach for foreigners because it honors both identities.\n\nThe second is the meaning translation. Instead of preserving sound, you preserve meaning. If your name is Joy, you might choose 乐 (Lè). If your name is River, you might become 江 (Jiāng). This produces more authentic names, but requires letting go of your original sound — and some names do not translate cleanly.\n\nThe third, and the one we recommend, is cultural consultation. Rather than forcing your English name into Chinese, you work with someone who understands both languages and lets your personality and background guide the choice. A good consultant will ask about your birth date, interests, and the impression you want to make. This is the approach our generator follows.\n\nWhichever approach you choose, there are five common mistakes you must avoid.\n\nThe first is awkward homophones. Chinese has a small number of syllables, and many words sound identical. A character that looks beautiful in a dictionary might sound exactly like a word for something embarrassing or vulgar. The character 诗 (shī, poetry) is elegant on paper but can sound like 尸 (shī, corpse) or 屎 (shǐ, excrement) when combined carelessly. This is why machine translation is dangerous for naming.\n\nThe second is gender mismatch. In Chinese, the gender line is sharper than in English. 刚 (gāng, strong), 伟 (wěi, great), and 龙 (lóng, dragon) are unmistakably masculine. 婷 (tíng, graceful), 娟 (juān, beautiful), and 兰 (lán, orchid) are unmistakably feminine. Some characters, like 明 (míng, bright) or 安 (ān, peace), are neutral. Choosing from the wrong side will confuse everyone you meet.\n\nThe third is taboo or unlucky characters. Some characters carry heavy historical or political weight. Others are associated with death or misfortune. A foreigner would have no way of knowing that certain characters were used exclusively for emperors, or that a particular combination sounds like a funeral phrase. These are not in dictionaries — they live in cultural memory.\n\nThe fourth is overly common names. The most popular given names — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — are shared by millions. A foreigner choosing one is like a Chinese person choosing \"John Smith.\" It works, but carries a faint whiff of being random.\n\nThe fifth is ignoring tones. Chinese is a tonal language, and the same syllable can mean four completely different things. A name that looks perfect on paper can become a tongue-twister when spoken. Always hear your name spoken by a native speaker before committing.\n\nOnce you have your name, learn to pronounce it correctly. Most foreigners pronounce their own Chinese name with English intonation, making it almost unrecognizable. Spend an afternoon learning the four tones of Mandarin. You will be amazed at how differently people respond when they hear their language spoken with care.\n\nFinally, learn to write your name. Not just type it — write it, by hand, in the correct stroke order. Learning to write your name properly takes an hour or two, and it transforms your name from a label into something you have truly earned.\n\nA Chinese name is a gift — but a gift that comes with responsibility. Choose it with care, pronounce it with respect, write it with attention, and it will open doors you did not know existed. The names generated on this site are designed to give you a culturally sound starting point. Take one of them, or use them as inspiration. Either way, welcome to the tradition. Your name is waiting."
        }
    },
    "es": {
        "blog_meta": {
            "title": "Blog — Guías de Nombres Chinos",
            "subtitle": "Guías prácticas para elegir, pronunciar y escribir tu nombre chino.",
            "metaTag": "Blog · 实用指南",
            "backToList": "Volver al Blog",
            "readMore": "Leer artículo",
            "cta": {
                "title": "¿Listo para encontrar tu nombre chino?",
                "description": "Aplica lo que has aprendido — genera un nombre chino auténtico adaptado a tu personalidad y antecedentes.",
                "button": "Obtén tu nombre chino"
            }
        },
        "post": {
            "title": "Cómo elegir un nombre chino: Una guía práctica para extranjeros",
            "excerpt": "Tres enfoques, cinco errores comunes y todo lo que necesitas saber para elegir un nombre chino que realmente te quede bien — no solo una copia fonética de tu nombre en inglés.",
            "date": "Julio 2026",
            "readTime": "9 min de lectura",
            "category": "Guía Práctica",
            "content": "Si estás leyendo esto, probablemente has decidido que es hora de tener un nombre chino. Quizás estás estudiando el idioma, haciendo negocios en China, casándote con una familia china, o simplemente curioso. Esta guía te acompañará a través de las decisiones prácticas — y te ayudará a evitar los errores que convierten un nombre significativo en uno incómodo.\n\nLo primero que debes entender es que un nombre chino no es una transliteración. Muchos extranjeros asumen que su nombre chino es simplemente su nombre en inglés pronunciado con sonidos chinos. Juan se convierte en Yuehan (约翰), María en Mali (玛丽). Estas transliteraciones funcionan en informativos, pero no son nombres reales — son etiquetas. Un chino que escucha \"Yuehan\" sabe inmediatamente que es el nombre de un extranjero, no un nombre que cualquier padre daría a su hijo.\n\n¿Entonces cómo consigues un nombre chino real? Hay tres enfoques principales.\n\nEl primero es el puente fonético. Mantienes el sonido de tu nombre en inglés pero eliges caracteres chinos con significados agradables que se aproximen a ese sonido. \"Anna\" podría ser 安娜 (Ānà) — 安 significa \"paz,\" 娜 significa \"grácil.\" El sonido se preserva, pero los caracteres son reales. Es el enfoque más popular para extranjeros porque honra ambas identidades.\n\nEl segundo es la traducción del significado. En lugar de preservar el sonido, preservas el significado. Si tu nombre es Joy, podrías elegir 乐 (Lè). Si tu nombre es River, podrías ser 江 (Jiāng). Produce nombres más auténticos, pero requiere dejar ir tu sonido original — y algunos nombres no se traducen limpiamente.\n\nEl tercero, y el que recomendamos, es la consulta cultural. En lugar de forzar tu nombre en inglés al chino, trabajas con alguien que entiende ambos idiomas y deja que tu personalidad y antecedentes guíen la elección. Un buen consultor preguntará sobre tu fecha de nacimiento, intereses y la impresión que quieres causar. Este es el enfoque que sigue nuestro generador.\n\nSea cual sea el enfoque, hay cinco errores comunes que debes evitar.\n\nEl primero es la homofonía incómoda. El chino tiene pocas sílabas, y muchas palabras suenan idénticas. Un carácter hermoso en un diccionario podría sonar como algo embarazoso o vulgar. El carácter 诗 (shī, poesía) es elegante en papel pero puede sonar como 尸 (shī, cadáver) o 屎 (shǐ, excremento) combinado descuidadamente. Por esto la traducción automática es peligrosa para nombrar.\n\nEl segundo es la discordancia de género. En chino, la línea de género es más marcada que en inglés. 刚 (gāng, fuerte), 伟 (wěi, grande) y 龙 (lóng, dragón) son masculinos. 婷 (tíng, grácil), 娟 (juān, hermosa) y 兰 (lán, orquídea) son femeninos. Algunos, como 明 (míng, brillante) o 安 (ān, paz), son neutros. Elegir del lado equivocado confundirá a todos.\n\nEl tercero son caracteres tabú o desafortunados. Algunos llevan peso histórico o político. Otros se asocian con muerte o desgracia. Un extranjero no sabría que ciertos caracteres eran solo para emperadores, o que una combinación suena como frase funeraria. No están en diccionarios — viven en memoria cultural.\n\nEl cuarto son nombres demasiado comunes. Los más populares — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — los comparten millones. Un extranjero que elige uno es como un chino que elige \"John Smith.\" Funciona, pero huele a aleatorio.\n\nEl quinto es ignorar los tonos. El chino es tonal, y la misma sílaba puede significar cuatro cosas diferentes. Un nombre perfecto en papel puede ser un trabalenguas al hablarlo. Siempre escucha tu nombre por un hablante nativo antes de comprometerte.\n\nUna vez que tengas tu nombre, aprende a pronunciarlo correctamente. La mayoría de extranjeros lo pronuncian con entonación inglesa, haciéndolo casi irreconocible. Pasa una tarde aprendiendo los cuatro tonos del mandarín. Te sorprenderá cómo la gente responde diferente al oír su idioma hablado con cuidado.\n\nFinalmente, aprende a escribir tu nombre. No solo escribirlo a máquina — escríbelo, a mano, en el orden de trazos correcto. Aprender a escribir tu nombre toma una o dos horas, y lo transforma de etiqueta en algo que realmente has ganado.\n\nUn nombre chino es un regalo — pero con responsabilidad. Elígelo con cuidado, pronúncialo con respeto, escríbelo con atención, y abrirá puertas que no sabías que existían. Los nombres generados en este sitio están diseñados para darte un punto de partida culturalmente sólido. Toma uno, o úsalos como inspiración. Bienvenido a la tradición. Tu nombre te espera."
        }
    },
    "pt-BR": {
        "blog_meta": {
            "title": "Blog — Guias de Nomes Chineses",
            "subtitle": "Guias práticos para escolher, pronunciar e escrever seu nome chinês.",
            "metaTag": "Blog · 实用指南",
            "backToList": "Voltar ao Blog",
            "readMore": "Ler artigo",
            "cta": {
                "title": "Pronto para encontrar seu nome chinês?",
                "description": "Aplique o que você aprendeu — gere um nome chinês autêntico adaptado à sua personalidade e histórico.",
                "button": "Obtenha seu nome chinês"
            }
        },
        "post": {
            "title": "Como escolher um nome chinês: Um guia prático para estrangeiros",
            "excerpt": "Três abordagens, cinco erros comuns e tudo o que você precisa saber para escolher um nome chinês que realmente se encaixe com você — não apenas uma cópia fonética do seu nome em inglês.",
            "date": "Julho 2026",
            "readTime": "9 min de leitura",
            "category": "Guia Prático",
            "content": "Se você está lendo isto, provavelmente decidiu que é hora de ter um nome chinês. Talvez esteja estudando o idioma, fazendo negócios na China, casando-se com uma família chinesa, ou simplesmente curioso. Este guia o acompanhará pelas decisões práticas — e o ajudará a evitar os erros que transformam um nome significativo em constrangedor.\n\nA primeira coisa a entender é que um nome chinês não é uma transliteração. Muitos estrangeiros assumem que seu nome chinês é simplesmente seu nome em inglês pronunciado com sons chineses. João se torna Yuehan (约翰), Maria se torna Mali (玛丽). Essas transliterações funcionam em noticiários, mas não são nomes reais — são etiquetas. Um chinês ouvindo \"Yuehan\" sabe imediatamente que é o nome de um estrangeiro, não um nome que qualquer pai daria a seu filho.\n\nEntão como você consegue um nome chinês real? Existem três abordagens principais.\n\nA primeira é a ponte fonética. Você mantém o som do seu nome em inglês, mas escolhe caracteres chineses com significados agradáveis que se aproximem desse som. \"Anna\" pode ser 安娜 (Ānà) — 安 significa \"paz,\" 娜 significa \"graciosa.\" O som é preservado, mas os caracteres são reais. É a abordagem mais popular para estrangeiros porque honra ambas as identidades.\n\nA segunda é a tradução do significado. Em vez de preservar o som, você preserva o significado. Se seu nome é Joy, pode escolher 乐 (Lè). Se seu nome é River, pode se tornar 江 (Jiāng). Produz nomes mais autênticos, mas requer deixar ir seu som original — e alguns nomes não traduzem limpiamente.\n\nA terceira, e a que recomendamos, é a consulta cultural. Em vez de forçar seu nome em inglês para o chinês, você trabalha com alguém que entende ambos os idiomas e deixa sua personalidade e histórico guiar a escolha. Um bom consultor perguntará sobre sua data de nascimento, interesses e a impressão que quer causar. Essa é a abordagem que nosso gerador segue.\n\nSeja qual for a abordagem, há cinco erros comuns que você deve evitar.\n\nO primeiro é a homofonia constrangedora. O chinês tem poucas sílabas, e muitas palavras soam idênticas. Um caractere bonito no dicionário pode soar como algo constrangedor ou vulgar. O caractere 诗 (shī, poesia) é elegante no papel mas pode soar como 尸 (shī, cadáver) ou 屎 (shǐ, fezes) combinado descuidadamente. Por isso tradução automática é perigosa para nomear.\n\nO segundo é a incompatibilidade de gênero. Em chinês, a linha de gênero é mais nítida que em inglês. 刚 (gāng, forte), 伟 (wěi, grande) e 龙 (lóng, dragão) são masculinos. 婷 (tíng, graciosa), 娟 (juān, bela) e 兰 (lán, orquídea) são femininos. Alguns, como 明 (míng, brilhante) ou 安 (ān, paz), são neutros. Escolher do lado errado confundirá todos.\n\nO terceiro é caracteres tabu ou azarados. Alguns carregam peso histórico ou político. Outros se associam à morte ou infortúnio. Um estrangeiro não saberia que certos caracteres eram só para imperadores, ou que uma combinação soa como frase fúnebre. Não estão em dicionários — vivem na memória cultural.\n\nO quarto é nomes muito comuns. Os mais populares — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — são compartilhados por milhões. Um estrangeiro escolhendo um é como um chinês escolhendo \"John Smith.\" Funciona, mas cheira a aleatório.\n\nO quinto é ignorar os tons. O chinês é tonal, e a mesma sílaba pode significar quatro coisas diferentes. Um nome perfeito no papel pode ser um trava-língua ao falar. Sempre ouça seu nome por um falante nativo antes de se comprometer.\n\nDepois de ter seu nome, aprenda a pronunciá-lo corretamente. A maioria dos estrangeiros o pronuncia com entonação inglesa, tornando-o quase irreconhecível. Passe uma tarde aprendendo os quatro tons do mandarim. Você ficará surpreso com como as pessoas respondem diferente ao ouvir seu idioma falado com cuidado.\n\nFinalmente, aprenda a escrever seu nome. Não apenas digite — escreva, à mão, na ordem correta de traços. Aprender a escrever seu nome leva uma ou duas horas, e o transforma de etiqueta em algo que você realmente ganhou.\n\nUm nome chinês é um presente — mas com responsabilidade. Escolha-o com cuidado, pronuncie-o com respeito, escreva-o com atenção, e ele abrirá portas que você não sabia que existiam. Os nomes gerados neste site são projetados para dar a você um ponto de partida culturalmente sólido. Pegue um, ou use-os como inspiração. Bem-vindo à tradição. Seu nome o espera."
        }
    },
    "de": {
        "blog_meta": {
            "title": "Blog — Chinesische Namensratgeber",
            "subtitle": "Praktische Ratgeber zum Wählen, Aussprechen und Schreiben Ihres chinesischen Namens.",
            "metaTag": "Blog · 实用指南",
            "backToList": "Zurück zum Blog",
            "readMore": "Artikel lesen",
            "cta": {
                "title": "Bereit, Ihren chinesischen Namen zu finden?",
                "description": "Wenden Sie an, was Sie gelernt haben — generieren Sie einen authentischen chinesischen Namen, der zu Ihrer Persönlichkeit und Herkunft passt.",
                "button": "Ihren chinesischen Namen erhalten"
            }
        },
        "post": {
            "title": "Einen chinesischen Namen wählen: Ein praktischer Leitfaden für Ausländer",
            "excerpt": "Drei Ansätze, fünf häufige Fehler und alles, was Sie wissen müssen, um einen chinesischen Namen zu wählen, der wirklich zu Ihnen passt — nicht nur eine phonetische Kopie Ihres englischen Namens.",
            "date": "Juli 2026",
            "readTime": "9 Min. Lesezeit",
            "category": "Praktischer Leitfaden",
            "content": "Wenn Sie dies lesen, haben Sie wahrscheinlich beschlossen, dass es an der Zeit ist, einen chinesischen Namen zu bekommen. Vielleicht studieren Sie die Sprache, treiben Geschäfte in China, heiraten in eine chinesische Familie ein oder sind einfach neugierig. Dieser Leitfaden wird Sie durch die praktischen Entscheidungen begleiten — und Ihnen helfen, die Fehler zu vermeiden, die einen bedeutungsvollen Namen in einen unangenehmen verwandeln.\n\nDas Erste, was man verstehen muss: Ein chinesischer Name ist keine Transliteration. Viele Ausländer gehen davon aus, dass ihr chinesischer Name einfach ihr englischer Name ist, ausgesprochen mit chinesischen Lauten. Hans wird zu Yuehan (约翰), Maria zu Mali (玛丽). Diese Transliterationen funktionieren in Nachrichtensendungen, aber es sind keine echten Namen — es sind Etiketten. Ein Chinese, der „Yuehan\" hört, weiß sofort, dass dies der Name eines Ausländers ist, nicht ein Name, den Eltern ihrem Kind geben würden.\n\nWie bekommen Sie also einen echten chinesischen Namen? Es gibt drei Hauptansätze.\n\nDer erste ist die phonetische Brücke. Sie behalten den Klang Ihres englischen Namens, wählen aber chinesische Zeichen mit angenehmen Bedeutungen, die diesen Klang annähern. „Anna\" könnte 安娜 (Ānà) werden — 安 bedeutet „Frieden,\" 娜 bedeutet „anmutig.\" Der Klang bleibt erhalten, aber die Zeichen sind echt. Dies ist der beliebteste Ansatz für Ausländer, weil er beide Identitäten ehrt.\n\nDer zweite ist die Bedeutungsübersetzung. Statt den Klang zu bewahren, bewahren Sie die Bedeutung. Wenn Ihr Name Joy ist, könnten Sie 乐 (Lè) wählen. Wenn Ihr Name River ist, könnten Sie 江 (Jiāng) werden. Erzeugt authentischere Namen, erfordert aber, Ihren ursprünglichen Klang loszulassen — und einige Namen übersetzen sich nicht sauber.\n\nDer dritte, und den wir empfehlen, ist die kulturelle Beratung. Statt Ihren englischen Namen ins Chinesische zu zwingen, arbeiten Sie mit jemandem, der beide Sprachen versteht, und lassen Ihre Persönlichkeit und Herkunft die Wahl leiten. Ein guter Berater fragt nach Geburtsdatum, Interessen und dem Eindruck, den Sie machen möchten. Dies ist der Ansatz unseres Generators.\n\nWelchen Ansatz Sie auch wählen, es gibt fünf häufige Fehler, die Sie vermeiden müssen.\n\nDer erste sind unangenehme Homophone. Chinesisch hat wenige Silben, und viele Wörter klingen identisch. Ein Zeichen, das im Wörterbuch schön aussieht, könnte wie etwas Peinliches oder Vulgäres klingen. Das Zeichen 诗 (shī, Poesie) ist auf dem Papier elegant, kann aber wie 尸 (shī, Leichnam) oder 屎 (shǐ, Kot) klingen, wenn es unachtsam kombiniert wird. Deshalb ist maschinelle Übersetzung für Namensgebung gefährlich.\n\nDer zweite ist Geschlechtsfehlanpassung. Im Chinesischen ist die Geschlechtsgrenze schärfer als im Englischen. 刚 (gāng, stark), 伟 (wěi, groß) und 龙 (lóng, Drache) sind männlich. 婷 (tíng, anmutig), 娟 (juān, schön) und 兰 (lán, Orchidee) sind weiblich. Einige, wie 明 (míng, hell) oder 安 (ān, Frieden), sind neutral. Die Wahl von der falschen Seite verwirrt alle.\n\nDer dritte sind tabuisierte oder unglückliche Zeichen. Einige tragen schweres historisches oder politisches Gewicht. Andere sind mit Tod oder Unglück verbunden. Ein Ausländer wüsste nicht, dass bestimmte Zeichen nur Kaisern vorbehalten waren, oder dass eine Kombination wie eine Beerdigungsphrase klingt. Sie stehen nicht in Wörterbüchern — sie leben im kulturellen Gedächtnis.\n\nDer vierte sind zu häufige Namen. Die beliebtesten — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — teilen sich Millionen. Ein Ausländer, der einen wählt, ist wie ein Chinese, der „John Smith\" wählt. Funktioniert, aber riecht nach Zufall.\n\nDer fünfte ist das Ignorieren von Tönen. Chinesisch ist tonal, und dieselbe Silbe kann vier verschiedene Dinge bedeuten. Ein auf dem Papier perfekter Name kann beim Sprechen zum Zungenbrecher werden. Hören Sie Ihren Namen immer von einem Muttersprachler, bevor Sie sich festlegen.\n\nSobald Sie Ihren Namen haben, lernen Sie ihn richtig auszusprechen. Die meisten Ausländer sprechen ihren chinesischen Namen mit englischer Intonation, was ihn fast unkenntlich macht. Verbringen Sie einen Nachmittag mit dem Lernen der vier Mandarin-Töne. Sie werden erstaunt sein, wie anders Menschen reagieren, wenn sie ihre Sprache sorgfältig gesprochen hören.\n\nSchließlich lernen Sie, Ihren Namen zu schreiben. Nicht nur tippen — schreiben Sie ihn, von Hand, in der richtigen Strichreihenfolge. Das Schreiben Ihres Namens zu lernen dauert ein oder zwei Stunden und verwandelt ihn von einem Etikett in etwas, das Sie wirklich erworben haben.\n\nEin chinesischer Name ist ein Geschenk — aber mit Verantwortung. Wählen Sie ihn mit Sorgfalt, sprechen Sie ihn mit Respekt aus, schreiben Sie ihn mit Aufmerksamkeit, und er wird Türen öffnen, von denen Sie nicht wussten, dass sie existierten. Die auf dieser Seite generierten Namen sollen Ihnen einen kulturell fundierten Ausgangspunkt geben. Nehmen Sie einen, oder nutzen Sie sie als Inspiration. Willkommen in der Tradition. Ihr Name wartet auf Sie."
        }
    },
    "fr": {
        "blog_meta": {
            "title": "Blog — Guides des Noms Chinois",
            "subtitle": "Guides pratiques pour choisir, prononcer et écrire votre nom chinois.",
            "metaTag": "Blog · 实用指南",
            "backToList": "Retour au Blog",
            "readMore": "Lire l'article",
            "cta": {
                "title": "Prêt à trouver votre nom chinois ?",
                "description": "Appliquez ce que vous avez appris — générez un nom chinois authentique adapté à votre personnalité et à votre parcours.",
                "button": "Obtenez votre nom chinois"
            }
        },
        "post": {
            "title": "Comment choisir un nom chinois : Un guide pratique pour les étrangers",
            "excerpt": "Trois approches, cinq erreurs courantes et tout ce que vous devez savoir pour choisir un nom chinois qui vous correspond vraiment — pas simplement une copie phonétique de votre nom anglais.",
            "date": "Juillet 2026",
            "readTime": "9 min de lecture",
            "category": "Guide Pratique",
            "content": "Si vous lisez ceci, vous avez probablement décidé qu'il est temps d'avoir un nom chinois. Peut-être étudiez-vous la langue, faites-vous des affaires en Chine, mariez-vous dans une famille chinoise, ou êtes-vous simplement curieux. Ce guide vous accompagnera à travers les décisions pratiques — et vous aidera à éviter les erreurs qui transforment un nom significatif en nom gênant.\n\nLa première chose à comprendre est qu'un nom chinois n'est pas une translittération. Beaucoup d'étrangers supposent que leur nom chinois est simplement leur nom anglais prononcé avec des sons chinois. Jean devient Yuehan (约翰), Marie devient Mali (玛丽). Ces translittérations fonctionnent dans les journaux, mais ce ne sont pas de vrais noms — ce sont des étiquettes. Un Chinois qui entend « Yuehan » sait immédiatement que c'est le nom d'un étranger, pas un nom que des parents donneraient à leur enfant.\n\nAlors, comment obtenir un vrai nom chinois ? Il y a trois approches principales.\n\nLa première est le pont phonétique. Vous gardez le son de votre nom anglais mais choisissez des caractères chinois aux significations agréables qui se rapprochent de ce son. « Anna » pourrait devenir 安娜 (Ānà) — 安 signifie « paix, » 娜 signifie « gracieuse. » Le son est préservé, mais les caractères sont réels. C'est l'approche la plus populaire pour les étrangers car elle honore les deux identités.\n\nLa deuxième est la traduction du sens. Au lieu de préserver le son, vous préservez le sens. Si votre nom est Joy, vous pourriez choisir 乐 (Lè). Si votre nom est River, vous pourriez devenir 江 (Jiāng). Produit des noms plus authentiques, mais exige de laisser aller votre son original — et certains noms ne se traduisent pas proprement.\n\nLa troisième, et celle que nous recommandons, est la consultation culturelle. Plutôt que de forcer votre nom anglais en chinois, vous travaillez avec quelqu'un qui comprend les deux langues et laisse votre personnalité et votre parcours guider le choix. Un bon consultant demandera votre date de naissance, vos intérêts et l'impression que vous voulez donner. C'est l'approche que suit notre générateur.\n\nQuelle que soit l'approche, il y a cinq erreurs courantes à éviter.\n\nLa première est l'homophonie gênante. Le chinois a peu de syllabes, et beaucoup de mots sonnent identiques. Un caractère beau dans un dictionnaire pourrait sonner comme quelque chose de gênant ou de vulgaire. Le caractère 诗 (shī, poésie) est élégant sur papier mais peut sonner comme 尸 (shī, cadavre) ou 屎 (shǐ, excrément) combiné négligemment. C'est pourquoi la traduction automatique est dangereuse pour nommer.\n\nLa deuxième est l'inadéquation de genre. En chinois, la ligne de genre est plus marquée qu'en anglais. 刚 (gāng, fort), 伟 (wěi, grand) et 龙 (lóng, dragon) sont masculins. 婷 (tíng, gracieuse), 娟 (juān, belle) et 兰 (lán, orchidée) sont féminins. Certains, comme 明 (míng, brillant) ou 安 (ān, paix), sont neutres. Choisir du mauvais côté confondra tout le monde.\n\nLa troisième est les caractères tabous ou malchanceux. Certains portent un poids historique ou politique lourd. D'autres sont associés à la mort ou au malheur. Un étranger ne saurait pas que certains caractères étaient réservés aux empereurs, ou qu'une combinaison sonne comme une phrase funéraire. Ils ne sont pas dans les dictionnaires — ils vivent dans la mémoire culturelle.\n\nLa quatrième est les noms trop courants. Les plus populaires — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — sont partagés par des millions. Un étranger qui en choisit un est comme un Chinois qui choisit « John Smith. » Ça fonctionne, mais ça sent l'aléatoire.\n\nLa cinquième est l'ignorance des tons. Le chinois est tonal, et la même syllabe peut signifier quatre choses différentes. Un nom parfait sur papier peut devenir un virelangue parlé. Entendez toujours votre nom par un locuteur natif avant de vous engager.\n\nUne fois que vous avez votre nom, apprenez à le prononcer correctement. La plupart des étrangers le prononcent avec l'intonation anglaise, le rendant presque méconnaissable. Passez un après-midi à apprendre les quatre tons du mandarin. Vous serez étonné de la façon dont les gens réagissent différemment quand ils entendent leur langue parlée avec soin.\n\nEnfin, apprenez à écrire votre nom. Pas seulement le taper — écrivez-le, à la main, dans le bon ordre des traits. Apprendre à écrire votre nom prend une ou deux heures, et le transforme d'étiquette en quelque chose que vous avez véritablement gagné.\n\nUn nom chinois est un cadeau — mais avec responsabilité. Choisissez-le avec soin, prononcez-le avec respect, écrivez-le avec attention, et il ouvrira des portes dont vous ne saviez pas l'existence. Les noms générés sur ce site sont conçus pour vous donner un point de départ culturellement solide. Prenez-en un, ou utilisez-les comme inspiration. Bienvenue dans la tradition. Votre nom vous attend."
        }
    },
    "ru": {
        "blog_meta": {
            "title": "Блог — Руководства по китайским именам",
            "subtitle": "Практические руководства по выбору, произношению и написанию вашего китайского имени.",
            "metaTag": "Blog · 实用指南",
            "backToList": "Назад к блогу",
            "readMore": "Читать статью",
            "cta": {
                "title": "Готовы найти своё китайское имя?",
                "description": "Примените то, что узнали — сгенерируйте аутентичное китайское имя, подобранное под ваш характер и биографию.",
                "button": "Получить китайское имя"
            }
        },
        "post": {
            "title": "Как выбрать китайское имя: Практическое руководство для иностранцев",
            "excerpt": "Три подхода, пять частых ошибок и всё, что нужно знать, чтобы выбрать китайское имя, которое действительно вам подходит — а не просто фонетическую копию вашего английского имени.",
            "date": "Июль 2026",
            "readTime": "9 мин чтения",
            "category": "Практическое руководство",
            "content": "Если вы читаете это, вы, вероятно, решили, что пора получить китайское имя. Возможно, вы изучаете язык, ведёте бизнес в Китае, вступаете в брак с китайской семьёй или просто любопытны. Это руководство проведёт вас через практические решения — и поможет избежать ошибок, превращающих значимое имя в неловкое.\n\nПервое, что нужно понять: китайское имя — это не транслитерация. Многие иностранцы предполагают, что их китайское имя — это просто английское имя, произнесённое китайскими звуками. Иван становится Юэханем (约翰), Мария — Мали (玛丽). Эти транслитерации работают в новостях, но это не настоящие имена — это ярлыки. Китаец, слыша «Юэхань», сразу понимает, что это имя иностранца, а не имя, которое родители дали бы ребёнку.\n\nТак как же получить настоящее китайское имя? Есть три основных подхода.\n\nПервый — фонетический мост. Вы сохраняете звучание английского имени, но выбираете иероглифы с приятными значениями, приближающими это звучание. «Anna» может стать 安娜 (Ānà) — 安 означает «мир,» 娜 — «грация.» Звук сохранён, но иероглифы настоящие. Это самый популярный подход для иностранцев, поскольку чтит обе идентичности.\n\nВторой — перевод по смыслу. Вместо сохранения звука вы сохраняете значение. Если ваше имя Joy, можно выбрать 乐 (Lè). Если ваше имя River, можно стать 江 (Jiāng). Создаёт более аутентичные имена, но требует отпустить оригинальное звучание — а некоторые имена не переводятся чисто.\n\nТретий, и рекомендуемый нами, — культурная консультация. Вместо того чтобы втискивать английское имя в китайский, вы работаете с тем, кто понимает оба языка, и позволяете вашей личности и биографии направлять выбор. Хороший консультант спросит о дате рождения, интересах и впечатлении, которое вы хотите произвести. Это подход нашего генератора.\n\nКакой бы подход вы ни выбрали, есть пять частых ошибок, которых следует избегать.\n\nПервая — неловкая омонимия. В китайском мало слогов, и многие слова звучат идентично. Иероглиф, красивый в словаре, может звучать как что-то неловкое или вульгарное. Иероглиф 诗 (shī, поэзия) элегантен на бумаге, но может звучать как 尸 (shī, труп) или 屎 (shǐ, испражнения) при небрежном сочетании. Поэтому машинный перевод опасен для имянаречения.\n\nВторая — несоответствие полу. В китайском граница пола более чёткая, чем в английском. 刚 (gāng, сильный), 伟 (wěi, великий) и 龙 (lóng, дракон) — мужские. 婷 (tíng, грация), 娟 (juān, красивая) и 兰 (lán, орхидея) — женские. Некоторые, как 明 (míng, яркий) или 安 (ān, мир), нейтральны. Выбор не с той стороны запутает всех.\n\nТретья — табуированные или несчастливые иероглифы. Некоторые несут тяжёлый исторический или политический вес. Другие связаны со смертью или несчастьем. Иностранец не знал бы, что определённые иероглифы были только для императоров, или что комбинация звучит как похоронная фраза. Их нет в словарях — они живут в культурной памяти.\n\nЧетвёртая — слишком распространённые имена. Самые популярные — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — разделяют миллионы. Иностранец, выбирающий один, подобен китайцу, выбирающему «Джон Смит.» Работает, но пахнет случайностью.\n\nПятая — игнорирование тонов. Китайский — тоновый язык, и один слог может означать четыре разные вещи. Имя, идеальное на бумаге, может стать скороговоркой в речи. Всегда услышьте своё имя от носителя, прежде чем утвердить.\n\nПолучив имя, научитесь правильно его произносить. Большинство иностранцев произносят своё китайское имя с английской интонацией, делая его почти неузнаваемым. Потратьте вечер на изучение четырёх тонов мандарина. Вы поразитесь, насколько по-разному люди реагируют, слыша свой язык, произнесённый с заботой.\n\nНаконец, научитесь писать своё имя. Не просто набирать — писать, от руки, в правильном порядке черт. Научиться писать имя занимает час-два, и превращает его из ярлыка во что-то, что вы по-настоящему заслужили.\n\nКитайское имя — это подарок, но с ответственностью. Выбирайте с заботой, произносите с уважением, пишите с вниманием, и оно откроет двери, о которых вы не знали. Имена, создаваемые на этом сайте, разработаны, чтобы дать вам культурно обоснованную отправную точку. Возьмите одно или используйте как вдохновение. Добро пожаловать в традицию. Ваше имя ждёт."
        }
    },
    "ko": {
        "blog_meta": {
            "title": "블로그 — 중국 이름 가이드",
            "subtitle": "중국 이름을 선택, 발음, 쓰는 방법에 대한 실용 가이드.",
            "metaTag": "Blog · 实用指南",
            "backToList": "블로그로 돌아가기",
            "readMore": "기사 읽기",
            "cta": {
                "title": "중국 이름을 찾을 준비가 되셨나요?",
                "description": "배운 것을 적용하세요 — 성격과 배경에 맞춘 정통 중국 이름을 생성하세요.",
                "button": "중국 이름 받기"
            }
        },
        "post": {
            "title": "중국 이름을 선택하는 방법: 외국인을 위한 실용 가이드",
            "excerpt": "세 가지 접근법, 다섯 가지 흔한 실수, 그리고 영어 이름의 단순한 음차 복사가 아닌 진짜로 당신에게 맞는 중국 이름을 선택하기 위해 알아야 할 모든 것.",
            "date": "2026년 7월",
            "readTime": "9분 분량",
            "category": "실용 가이드",
            "content": "이 글을 읽고 있다면, 아마 중국 이름을 가질 때가 왔다고 결정했을 것입니다. 어쩌면 언어를 공부하고 있거나, 중국에서 비즈니스를 하거나, 중국 가족과 결혼하거나, 단순히 궁금할 수 있습니다. 이 가이드는 앞으로의 실용적 결정을 안내하고 — 의미 있는 이름을 어색한 이름으로 바꾸는 실수를 피하도록 도울 것입니다.\n\n먼저 이해해야 할 것은 중국 이름은 음차가 아니라는 점입니다. 많은 외국인은 자신의 중국 이름이 영어 이름을 중국 소리로 발음한 것이라고 가정합니다. John은 Yuehan(约翰)이 되고, Mary는 Mali(玛丽)가 됩니다. 이 음차는 뉴스에서 작동하지만, 진짜 이름이 아닙니다 — 꼬리표입니다. \"Yuehan\"을 듣는 중국인은 즉시 이것이 외국인의 이름이라는 것을 압니다, 부모가 자녀에게 줄 이름이 아니라.\n\n그렇다면 진짜 중국 이름을 어떻게 얻을까요? 세 가지 주요 접근법이 있습니다.\n\n첫째는 음성 다리입니다. 영어 이름의 소리는 유지하되, 그 소리에 가까우면서 즐거운 의미를 담은 중국 글자를 선택합니다. \"Anna\"는 安娜(Ānà)가 될 수 있습니다 — 安은 \"평화\", 娜는 \"우아함\"을 뜻합니다. 소리는 보존되지만 글자는 진짜입니다. 두 정체성을 모두 존중하기 때문에 외국인에게 가장 인기 있습니다.\n\n둘째는 의미 번역입니다. 소리 대신 의미를 보존합니다. 이름이 Joy라면 乐(Lè)을 선택할 수 있습니다. 이름이 River라면 江(Jiāng)이 될 수 있습니다. 더 정통적인 이름을 만들지만, 원래 소리를 놓아야 합니다 — 그리고 어떤 이름은 깔끔하게 번역되지 않습니다.\n\n셋째, 그리고 우리가 추천하는 것은 문화 상담입니다. 영어 이름을 중국어에 억지로 끼워 넣는 대신, 두 언어 모두 이해하는 사람과 협력하여 성격과 배경이 선택을 이끌도록 합니다. 좋은 컨설턴트는 생년월일, 관심사, 주고 싶은 인상을 물을 것입니다. 이것이 우리 생성기의 접근법입니다.\n\n어떤 접근법을 선택하든, 피해야 할 다섯 가지 흔한 실수가 있습니다.\n\n첫째는 어색한 동음이의어입니다. 중국어는 적은 수의 음절을 가지며, 많은 단어가 동일하게 들립니다. 사전에서 아름다운 글자가尶尬하거나 저속한 것과 같게 들릴 수 있습니다. 诗(shī, 시) 글자는 글에서 우아하지만, 부주의하게 조합하면 尸(shī, 시체)나 屎(shǐ, 대변)처럼 들릴 수 있습니다. 그래서 기계 번역은 이름 짓기에 위험합니다.\n\n둘째는 성별 불일치입니다. 중국어에서 성별 경계는 영어보다 명확합니다. 刚(gāng, 강함), 伟(wěi, 위대함), 龙(lóng, 용)은 남성적입니다. 婷(tíng, 우아함), 娟(juān, 아름다움), 兰(lán, 난초)은 여성적입니다. 明(míng, 밝음)이나 安(ān, 평화) 같은 일부는 중성적입니다. 잘못된 쪽에서 선택하면 모든 사람을 혼란스럽게 합니다.\n\n셋째는 금기 또는 불운한 글자입니다. 어떤 글자는 무거운 역사적 또는 정치적 무게를 지닙니다. 다른 것들은 죽음이나 불운과 연관됩니다. 외국인은 특정 글자가 황제 전용이었는지, 또는 조합이 장례 문구처럼 들리는지 알 수 없습니다. 사전에 없습니다 — 문화적 기억에 살고 있습니다.\n\n넷째는 지나치게 흔한 이름입니다. 가장 인기 있는 — 伟(Wěi), 芳(Fāng), 敏(Mǐn) — 은 수백만 명이 공유합니다. 하나를 선택하는 외국인은 \"John Smith\"를 선택하는 중국인과 같습니다. 작동하지만 무작위성의 냄새가 납니다.\n\n다섯째는 성조 무시입니다. 중국어는 성조 언어이며, 같은 음절이 네 가지 다른 것을 의미할 수 있습니다. 글에서 완벽한 이름이 말해질 때 혀 꼬임이 될 수 있습니다. 확정하기 전에 항상 원어민이 말하는 것을 들으세요.\n\n이름을 얻은 후, 올바르게 발음하는 법을 배우세요. 대부분의 외국인은 영어 억양으로 발음하여 거의 알아듣지 못하게 만듭니다. 오후를 내어 북경어의 네 성조를 배우세요. 자신의 언어가 주의 깊게 말해지는 것을 들을 때 사람들이 얼마나 다르게 반응하는지 놀랄 것입니다.\n\n마지막으로, 이름 쓰는 법을 배우세요. 그냥 타이핑만이 아니라 — 손으로, 올바른 획순으로 쓰세요. 이름 쓰는 법을 배우는 데 한두 시간이 걸리며, 이름을 꼬리표에서 진정으로 얻은 것으로 변화시킵니다.\n\n중국 이름은 선물입니다 — 하지만 책임을 동반합니다. 신중하게 선택하고, 존중하여 발음하고, 주의하여 쓰면, 존재를 몰랐던 문을 열어줄 것입니다. 이 사이트에서 생성된 이름은 이미 문화적으로 건전한 출발점을 제공하도록 설계되었습니다. 하나를 취하거나 영감으로 사용하세요. 전통에 오신 것을 환영합니다. 당신의 이름이 기다리고 있습니다."
        }
    },
    "ja": {
        "blog_meta": {
            "title": "ブログ — 中国名ガイド",
            "subtitle": "中国名の選び方、発音、書き方の実践ガイド。",
            "metaTag": "Blog · 实用指南",
            "backToList": "ブログに戻る",
            "readMore": "記事を読む",
            "cta": {
                "title": "中国名を見つける準備はできましたか?",
                "description": "学んだことを活かして — あなたの性格と背景に合わせた本格的な中国名を生成しましょう。",
                "button": "中国名を取得"
            }
        },
        "post": {
            "title": "中国名の選び方: 外国人のための実践ガイド",
            "excerpt": "3つのアプローチ、5つのよくある間違い、そして英語名の単なる音写コピーではなく、本当にあなたに合った中国名を選ぶために知っておくべきすべて。",
            "date": "2026年7月",
            "readTime": "9分で読了",
            "category": "実践ガイド",
            "content": "これを読んでいるなら、おそらく中国名を持つ時が来たと決めたのでしょう。言葉を学んでいる、中国でビジネスをしている、中国人家族に嫁いだ、あるいは単に好奇心があるのかもしれません。このガイドはこれからの実践的な決定を案内し — 意味のある名前を気まずい名前に変える間違いを避ける助けになります。\n\nまず理解すべきは、中国名は音写ではないということです。多くの外国人は、自分の中国名が英語名を中国語の音で発音したものだと仮定しています。JohnはYuehan(约翰)になり、MaryはMali(玛丽)になります。これらの音写はニュースで機能しますが、本物の名前ではありません — ラベルです。「Yuehan」と聞いた中国人はすぐにこれが外国人の名前だとわかります、親が子供に与えるような名前ではなく。\n\nでは、本物の中国名をどうやって手に入れるのでしょう? 主なアプローチが3つあります。\n\n第一は音の架け橋です。英語名の音を保ちつつ、その音に近づきながら快い意味を持つ漢字を選びます。「Anna」は安娜(Ānà)になるかもしれません — 安は「平和」、娜は「優雅」を意味します。音は保たれますが漢字は本物です。両方のアイデンティティを尊重するため外国人に最も人気があります。\n\n第二は意味翻訳です。音ではなく意味を保ちます。名前がJoyなら、喜びを意味する乐(Lè)を選べます。名前がRiverなら、江(Jiāng)になれます。より本格的な名前を生み出しますが、元の音を手放す必要があります — そして一部の名前は綺麗に翻訳できません。\n\n第三、そして私たちが推奨するのは文化相談です。英語名を中国語に無理やり当てはめるのではなく、両方の言葉を理解する人と協力し、あなたの性格と背景に選択を導かせます。良いコンサルタントは生年月日、興味、与えたい印象を尋ねるでしょう。これが私たちの生成器のアプローチです。\n\nどのアプローチを選んでも、避けるべき5つのよくある間違いがあります。\n\n第一は気まずい同音異義語です。中国語は少数の音節しかなく、多くの言葉が同じに聞こえます。辞書で美しい漢字が、気まずいや俗悪なものと同じに聞こえる可能性があります。诗(shī、詩)の漢字は紙の上では優雅ですが、不注意に組み合わせると尸(shī、死体)や屎(shǐ、排泄物)のように聞こえることがあります。だから機械翻訳は名付けに危険です。\n\n第二は性別の不一致です。中国語では性別の境界は英語より鋭いです。刚(gāng、強い)、伟(wěi、偉大)、龙(lóng、龍)は男性的です。婷(tíng、優雅)、娟(juān、美しい)、兰(lán、蘭)は女性的です。明(míng、明るい)や安(ān、平和)のような一部は中性です。間違った側から選ぶと皆を混乱させます。\n\n第三はタブーまたは不運な漢字です。一部は重い歴史的または政治的重みを持ちます。他は死や不運と関連します。外国人は特定の漢字が皇帝専用だったことや、組み合わせが葬式の言葉のように聞こえることを知る術がありません。辞書にはありません — 文化的記憶に生きています。\n\n第四はあまりに一般的な名前です。最も人気のある — 伟(Wěi)、芳(Fāng)、敏(Mǐn) — は何百万人もが共有します。一つを選ぶ外国人は「John Smith」を選ぶ中国人のようです。機能しますが無作為さの匂いがします。\n\n第五は声調の無視です。中国語は声調言語であり、同じ音節が4つの異なることを意味できます。紙の上で完璧な名前が話される時、早口言葉になることがあります。コミットする前に、常に母語話者が言うのを聞きましょう。\n\n名前を得たら、正しく発音することを学びましょう。ほとんどの外国人は英語のイントネーションで発音し、ほとんど認識できないものにします。午後を費やして北京語の4つの声調を学びましょう。自分の言葉が注意深く話されるのを聞くとき、人々がどれほど違って反応するか驚くでしょう。\n\n最後に、名前を書くことを学びましょう。ただタイプするだけでなく — 手で、正しい筆順で書きましょう。名前を書くことを学ぶには1〜2時間かかり、名前をラベルから本当に獲得したものに変えます。\n\n中国名は贈り物です — しかし責任を伴います。注意して選び、敬意を持って発音し、注意を払って書けば、存在を知らなかった扉を開くでしょう。このサイトで生成された名前は、文化的に健全な出発点を与えるよう設計されています。一つを取るか、インスピレーションとして使いましょう。伝統へようこそ。あなたの名前が待っています。"
        }
    },
    "lo": {
        "blog_meta": {
            "title": "ບລັອກ — ຄູ່ມືຊື່ຈີນ",
            "subtitle": "ຄູ່ມີປະຕິບັດສຳລັບການເລືອກ, ອອກສຽງ ແລະ ຂຽນຊື່ຈີນຂອງທ່ານ.",
            "metaTag": "Blog · 实用指南",
            "backToList": "ກັບໄປບລັອກ",
            "readMore": "ອ່ານບົດຄວາມ",
            "cta": {
                "title": "ພ້ອມຊອກຫາຊື່ຈີນຂອງທ່ານແລ້ວບໍ?",
                "description": "ນຳໃຊ້ສິ່ງທີ່ຮຽນ — ສ້າງຊື່ຈີນແທ້ຈິງຕາມບຸກຄະລິກກະພາບ ແລະ ພື້ນຖານຂອງທ່ານ.",
                "button": "ຮັບຊື່ຈີນຂອງທ່ານ"
            }
        },
        "post": {
            "title": "ວິທີເລືອກຊື່ຈີນ: ຄູ່ມືປະຕິບັດສຳລັບຄົນຕ່າງປະເທດ",
            "excerpt": "ສາມແນວທາງ, ຫ້າຄວາມຜິດພາດທົ່ວໄປ ແລະ ທຸກຢ່າງທີ່ທ່ານຕ້ອງຮູ້ເພື່ອເລືອກຊື່ຈີນທີ່ແທ້ຈິງເໝາະກັບທ່ານ — ບໍ່ແມ່ນພຽງສຳເນົາສຽງຂອງຊື່ອັງກິດ.",
            "date": "ກໍລະກົດ 2026",
            "readTime": "ອ່ານ 9 ນາທີ",
            "category": "ຄູ່ມືປະຕິບັດ",
            "content": "ຖ້າທ່ານກຳລັງອ່ານນີ້, ທ່ານອາດໄດ້ຕັດສິນແລ້ວວ່າເຖິງເວລາທີ່ຈະມີຊື່ຈີນ. ບາງທີທ່ານກຳລັງຮຽນພາສາ, ດຳເນີນທຸລະກິດໃນຈີນ, ແຕ່ງງານກັບຄອບຄົວຈີນ, ຫຼືພຽງແຕ່ສົງໄສ. ຄູ່ມືນີ້ຈະນຳທ່ານຜ່ານການຕັດສິນໃຈປະຕິບັດ — ແລະຊ່ວຍໃຫ້ທ່ານຫຼີກເວັ້ນຄວາມຜິດພາດທີ່ປ່ຽນຊື່ທີ່ມີຄວາມໝາຍໃຫ້ກາຍເປັນຊື່ທີ່ລະຄອຍ.\n\nສິ່ງທຳອິດທີ່ຕ້ອງເຂົ້າໃຈແມ່ນຊື່ຈີນບໍ່ແມ່ນການຖອດສຽງ. ຄົນຕ່າງປະເທດຫຼາຍຄົນສົມມຸດວ່າຊື່ຈີນຂອງຕົນແມ່ນພຽງຊື່ອັງກິດທີ່ອອກສຽງດ້ວຍສຽງຈີນ. John ກາຍເປັນ Yuehan (约翰), Mary ກາຍເປັນ Mali (玛丽). ການຖອດສຽງເຫຼົ່ານີ້ເຮັດວຽກໃນຂ່າວ, ແຕ່ບໍ່ແມ່ນຊື່ແທ້ — ແມ່ນປ້າຍຊື່. ຄົນຈີນທີ່ຍິນ \"Yuehan\" ຮູ້ທັນທີວ່ານີ້ແມ່ນຊື່ຄົນຕ່າງປະເທດ, ບໍ່ແມ່ນຊື່ທີ່ພໍ່ແມ່ຈະໃຫ້ລູກ.\n\nດັ່ງນັ້ນທ່ານຈະໄດ້ຊື່ຈີນແທ້ແນວໃດ? ມີສາມແນວທາງຫຼັກ.\n\nທຳອິດແມ່ນຂົວສຽງ. ທ່ານຮັກສາສຽງຊື່ອັງກິດແຕ່ເລືອກຕົວອັກສອນຈີນທີ່ມີຄວາມໝາຍດີໃນຂະນະທີ່ໃກ້ຄຽງສຽງນັ້ນ. \"Anna\" ອາດເປັນ 安娜 (Ānà) — 安 ໝາຍເຖິງ \"ສັນຕິພາບ,\" 娜 ໝາຍເຖິງ \"ງາມງາມ.\" ສຽງຖືກຮັກສາແຕ່ຕົວອັກສອນແມ່ນແທ້. ເປັນແນວທາງທີ່ນິຍົມທີ່ສຸດສຳລັບຄົນຕ່າງປະເທດເພາະເຄົາລະນີທັງສອງຕົວຕົນ.\n\nທີສອງແມ່ນການແປຄວາມໝາຍ. ແທນທີ່ຈະຮັກສາສຽງ, ທ່ານຮັກສາຄວາມໝາຍ. ຖ້າຊື່ແມ່ນ Joy, ທ່ານອາດເລືອກ 乐 (Lè). ຖ້າຊື່ແມ່ນ River, ທ່ານອາດກາຍເປັນ 江 (Jiāng). ຜະລິດຊື່ແທ້ກວ່າ, ແຕ່ຕ້ອງປ່ອຍສຽງເດີມ — ແລະບາງຊື່ບໍ່ສາມາດແປຢ່າງສະອາດ.\n\nທີສາມ, ແລະ ທີ່ພວກເຮົາແນະນຳ, ແມ່ນການປຶກສາຫາລືວັດທະນະທຳ. ແທນທີ່ຈະບັງຄັບຊື່ອັງກິດເຂົ້າໃນຈີນ, ທ່ານເຮັດວຽກກັບຜູ້ທີ່ເຂົ້າໃຈທັງສອງພາສາ ແລະ ໃຫ້ບຸກຄະລິກກະພາບ ແລະ ພື້ນຖານຂອງທ່ານນຳທາງ. ທີ່ປຶກສາທີ່ດີຈະຖາມກ່ຽວກັບວັນເກີດ, ຄວາມສົນໃຈ ແລະ ຄວາມປະທັບໃຈທີ່ຕ້ອງການ. ນີ້ແມ່ນແນວທາງຂອງຕົວສ້າງຂອງພວກເຮົາ.\n\nບໍ່ວ່າແນວທາງໃດ, ມີຫ້າຄວາມຜິດພາດທົ່ວໄປທີ່ຕ້ອງຫຼີກເວັ້ນ.\n\nທຳອິດແມ່ນຄຳຄ້າຍສຽງອັບອັບ. ຈີນມີຈຳນວນຄຳສຽງຫນ້ອຍ, ແລະ ຄຳສັບຫຼາຍຄຳມີສຽງຄືກັນ. ຕົວອັກສອນທີ່ເບິ່ງສວຍງາມໃນວັດສະດຸອາດມີສຽງຄືຄຳທີ່ອັບອັບ ຫຼື ຫຍາບຄາຍ. ຕົວອັກສອນ 诗 (shī, ກະວີ) ງາມງາມໃນໜ້າວັດສະດຸແຕ່ສາມາດມີສຽງຄື 尸 (shī, ຊາກສົບ) ຫຼື 屎 (shǐ, ອາຈົມ) ເມື່ອປະສົມຢ່າງບໍ່ລະມັດລະວັງ. ນີ້ແມ່ນເຫດຜົນທີ່ການແປດ້ວຍເຄື່ອງເປັນອັນຕະລາຍສຳລັບການຕັ້ງຊື່.\n\nທີສອງແມ່ນຄວາມບໍ່ກົງກັບເພດ. ໃນຈີນ, ເສັ້ນແບ່ງເພດຊັດເຈນກວ່າໃນອັງກິດ. 刚 (gāng, ເຂັ້ມແຂງ), 伟 (wěi, ຍິ່ງໃຫຍ່), 龙 (lóng, ມັງກອນ) ແມ່ນຊາຍ. 婷 (tíng, ງາມງາມ), 娟 (juān, ສວຍງາມ), 兰 (lán, ກລັນ) ແມ່ນຍິງ. ບາງຕົວ, ເຊັ່ນ 明 (míng, ແຈ້ງ) ຫຼື 安 (ān, ສັນຕິພາບ), ເປັນກາງ. ການເລືອກຈາກຝັ່ງຜິດຈະສັບສົນທຸກຄົນ.\n\nທີສາມແມ່ນຕົວອັກສອນຕິດຫ້າມ ຫຼື ບໍ່ໂຊກ. ບາງຕົວມີນໍ້າໜັກປະຫວັດສາດ ຫຼື ການເມືອງໜັກ. ອື່ນໆຜູກກັບກັບຄວາມຕາຍ ຫຼື ຄວາມບໍ່ໂຊກ. ຄົນຕ່າງປະເທດບໍ່ມີວິທີຮູ້ວ່າຕົວອັກສອນບາງຕົວໃຊ້ສະເພາະກັບຈັກກະພັດ, ຫຼື ວ່າການປະສົມມີສຽງຄືວະລີງານສົບ. ບໍ່ມີໃນວັດສະດຸ — ມັນຢູ່ໃນຄວາມຊົງຈຳວັດທະນະທຳ.\n\nທີສີ່ແມ່ນຊື່ທີ່ທົ່ວໄປເກີນໄປ. ຊື່ຍິງນິຍົມທີ່ສຸດ — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — ຖືກແບ່ງປັນດ້ວຍຄົນລ້ານໆ. ຄົນຕ່າງປະເທດທີ່ເລືອກໜຶ່ງແມ່ນຄືຄົນຈີນທີ່ເລືອກ \"John Smith.\" ໃຊ້ໄດ້, ແຕ່ມີກິ່ນຂອງຄວາມບັນເລງ.\n\nທີຫ້າແມ່ນການປ່ະຕິຫຼາຍວັດສະນະສຽງ. ຈີນແມ່ນພາສາທີ່ມີວັດສະນະສຽງ, ແລະ ຄຳສຽງດຽວສາມາດໝາຍເຖິງສີ່ສິ່ງທີ່ແຕກຕ່າງກັນ. ຊື່ທີ່ເບິ່ງສົມບູນໃນໜ້າວັດສະດຸສາມາດກາຍເປັນການຫຍໍ້າລີ້ນເມື່ອເວົ້າ. ກ່ອນຕັດສິນ, ໃຫ້ຍິນຊື່ຂອງທ່ານຖືກເວົ້າດັງໂດຍຄົນທ້ອງຖິ່ນ.\n\nເມື່ອມີຊື່ແລ້ວ, ຮຽນອອກສຽງໃຫ້ຖືກຕ້ອງ. ຄົນຕ່າງປະເທດສ່ວນໃຫຍ່ອອກສຽງຊື່ຈີນຂອງຕົນດ້ວຍສຽງອັງກິດ, ເຮັດໃຫ້ແທບບໍ່ຮູ້ແຈ້ງ. ໃຊ້ເວລາຕອນແລງຮຽນສີ່ສຽງຂອງແມນດາລິນ. ທ່ານຈະປະຫລາດໃຈວ່າຄົນຕອບສະໜອງແຕກຕ່າງກັນເມື່ອໄດ້ຍິນພາສາຂອງຕົນຖືກເວົ້າດ້ວຍຄວາມລະມັດລະວັງ.\n\nສຸດທ້າຍ, ຮຽນຂຽນຊື່. ບໍ່ພຽງພິມ — ຂຽນດ້ວຍມື, ໃນລຳດັບເສັ້ນທີ່ຖືກຕ້ອງ. ການຮຽນຂຽນຊື່ໃຊ້ເວລາໜຶ່ງຫາສອງຊົ່ວໂມງ, ແລະ ປ່ຽນຊື່ຈາກປ້າຍເປັນສິ່ງທີ່ທ່ານໄດ້ຮັບແທ້.\n\nຊື່ຈີນແມ່ນຂອງຂວັນ — ແຕ່ມາພ້ອມຄວາມຮັບຜິດຊອບ. ເລືອກດ້ວຍຄວາມລະມັດລະວັງ, ອອກສຽງດ້ວຍຄວາມເຄົາລະນີ, ຂຽນດ້ວຍຄວາມໃສ່ໃຈ, ແລະ ມັນຈະເປີດປະຕູທີ່ທ່ານບໍ່ຮູ້ວ່າມີຢູ່. ຊື່ທີ່ສ້າງໃນເວັບໄຊນີ້ຖືກອອກແບບເພື່ອໃຫ້ຈຸດເລີ່ມຕົ້ນທີ່ສົມເຫດສົມຜົນທາງວັດທະນະທຳ. ເອົາໜຶ່ງ ຫຼື ໃຊ້ເປັນແຮງບັນດາລະໃຈ. ຍິນດີຕ້ອນຮັບສູ່ປະເພນີ. ຊື່ຂອງທ່ານກຳລັງລໍຖ້າ."
        }
    },
    "th": {
        "blog_meta": {
            "title": "บล็อก — คู่มือชื่อจีน",
            "subtitle": "คู่มือปฏิบัติสำหรับการเลือก ออกเสียง และเขียนชื่อจีนของคุณ",
            "metaTag": "Blog · 实用指南",
            "backToList": "กลับไปยังบล็อก",
            "readMore": "อ่านบทความ",
            "cta": {
                "title": "พร้อมค้นหาชื่อจีนของคุณหรือยัง?",
                "description": "นำสิ่งที่คุณเรียนรู้ไปใช้ — สร้างชื่อจีนแท้จริงตามบุคลิกและพื้นฐานของคุณ",
                "button": "รับชื่อจีนของคุณ"
            }
        },
        "post": {
            "title": "วิธีเลือกชื่อจีน: คู่มือปฏิบัติสำหรับชาวต่างชาติ",
            "excerpt": "สามวิธี ห้าข้อผิดพลาดทั่วไป และทุกสิ่งที่คุณต้องรู้เพื่อเลือกชื่อจีนที่เหมาะกับคุณจริงๆ — ไม่ใช่แค่สำเนาเสียงของชื่อภาษาอังกฤษ",
            "date": "กรกฎาคม 2026",
            "readTime": "9 นาที",
            "category": "คู่มือปฏิบัติ",
            "content": "หากคุณกำลังอ่านบทความนี้ คุณอาจตัดสินใจแล้วว่าถึงเวลาที่จะมีชื่อจีน บางทีคุณอาจกำลังเรียนภาษา ทำธุรกิจในจีน แต่งงานเข้าตระกูลจีน หรือเพียงสงสัย คู่มือนี้จะพาคุณผ่านการตัดสินใจที่เป็นปฏิบัติ — และช่วยให้คุณหลีกเลี่ยงข้อผิดพลาดที่เปลี่ยนชื่อที่มีความหมายให้กลายเป็นชื่อที่อืดอาด\n\nสิ่งแรกที่ต้องเข้าใจคือชื่อจีนไม่ใช่การทับศัพท์ ชาวต่างชาติหลายคนสันนิษฐานว่าชื่อจีนของตนคือชื่อภาษาอังกฤษที่ออกเสียงด้วยเสียงจีน John กลายเป็น Yuehan (约翰) Mary กลายเป็น Mali (玛丽) การทับศัพท์เหล่านี้ทำงานในข่าว แต่ไม่ใช่ชื่อจริง — เป็นป้ายชื่อ ชาวจีนที่ได้ยิน \"Yuehan\" รู้ทันทีว่านี่คือชื่อชาวต่างชาติ ไม่ใช่ชื่อที่พ่อแม่จะตั้งให้ลูก\n\nดังนั้นคุณจะได้ชื่อจีนจริงๆ ได้อย่างไร? มีสามวิธีหลัก\n\nวิธีแรกคือสะพานเสียง คุณรักษาเสียงชื่อภาษาอังกฤษ แต่เลือกอักษรจีนที่มีความหมายดีในขณะที่ใกล้เคียงเสียงนั้น \"Anna\" อาจกลายเป็น 安娜 (Ānà) — 安 หมายถึง \"สันติ\" 娜 หมายถึง \"งดงาม\" เสียงถูกรักษาไว้ แต่อักษรเป็นของจริง นี่คือวิธีที่ได้รับความนิยมมากที่สุดสำหรับชาวต่างชาติเพราะเคารพทั้งสองอัตลักษณ์\n\nวิธีที่สองคือการแปลความหมาย แทนที่จะรักษาเสียง คุณรักษาความหมาย หากชื่อของคุณคือ Joy คุณอาจเลือก 乐 (Lè) หากชื่อของคุณคือ River คุณอาจกลายเป็น 江 (Jiāng) ผลิตชื่อที่แท้จริงมากกว่า แต่ต้องปล่อยเสียงเดิมไป — และชื่อบางชื่อแปลได้ไม่สะอาด\n\nวิธีที่สาม และวิธีที่เราแนะนำ คือการปรึกษาวัฒนธรรม แทนที่จะบังคับชื่อภาษาอังกฤษเข้าจีน คุณทำงานกับผู้ที่เข้าใจทั้งสองภาษาและให้บุคลิกและพื้นฐานของคุณเป็นแนวทาง ที่ปรึกษาที่ดีจะถามเกี่ยวกับวันเกิด ความสนใจ และความประทับใจที่ต้องการ นี่คือวิธีที่เครื่องสร้างของเราปฏิบัติ\n\nไม่ว่าคุณจะเลือกวิธีใด มีห้าข้อผิดพลาดทั่วไปที่ต้องหลีกเลี่ยง\n\nข้อแรกคือคำพ้องเสียงที่อืดอาด ภาษาจีนมีจำนวนพยางค์น้อย และคำหลายคำเสียงเหมือนกัน อักษรที่ดูสวยในพจนานุกรมอาจเสียงเหมือนคำที่น่าอายหรือหยาบคาย อักษร 诗 (shī, กวีนิพนธ์) สง่างามบนกระดาษ แต่เมื่อผสมอย่างไม่ระมัดระวังอาจเสียงเหมือน 尸 (shī, ศพ) หรือ 屎 (shǐ, อุจจาระ) นี่คือเหตุผลที่การแปลด้วยเครื่องเป็นอันตรายสำหรับการตั้งชื่อ\n\nข้อที่สองคือความไม่ตรงเพศ ในจีน เส้นแบ่งเพศชัดเจนกว่าในอังกฤษ 刚 (gāng, แข็งแกร่ง), 伟 (wěi, ยิ่งใหญ่), 龙 (lóng, มังกร) เป็นชาย 婷 (tíng, งดงาม), 娟 (juān, สวย), 兰 (lán, กล้วยไม้) เป็นหญิง บางตัว เช่น 明 (míng, สว่าง) หรือ 安 (ān, สันติ) เป็นกลาง การเลือกจากด้านผิดจะสับสนทุกคน\n\nข้อที่สามคืออักษรต้องห้ามหรือไม่โชคดี บางตัวมีน้ำหนักทางประวัติศาสตร์หรือการเมืองหนัก อื่นๆ เกี่ยวข้องกับความตายหรือความโชคร้าย ชาวต่างชาติจะไม่มีทางรู้ว่าอักษรบางตัวใช้เฉพาะจักรพรรดิ หรือว่าการผสมบางอย่างเสียงเหมือนวลีงานศพ ไม่มีในพจนานุกรม — อยู่ในความทรงจำวัฒนธรรม\n\nข้อที่สี่คือชื่อที่พบเห็นทั่วไปเกินไป ชื่อที่นิยมที่สุด — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — ถูกแบ่งปันโดยหลายล้านคน ชาวต่างชาติที่เลือกหนึ่งเปรียบเหมือนชาวจีนที่เลือก \"John Smith\" ใช้ได้ แต่มีกลิ่นของความสุ่ม\n\nข้อที่ห้าคือการละเลยวรรณยุกต์ จีนเป็นภาษามีวรรณยุกต์ และพยางค์เดียวกันสามารถหมายถึงสี่สิ่งที่แตกต่างกัน ชื่อที่สมบูรณ์แบบบนกระดาษอาจกลายเป็นลิ้นพันเมื่อพูด ควรฟังชื่อของคุณจากเจ้าของภาษาเสมอก่อนตัดสินใจ\n\nเมื่อมีชื่อแล้ว เรียนรู้การออกเสียงให้ถูกต้อง ชาวต่างชาติส่วนใหญ่ออกเสียงชื่อจีนของตนด้วย intonation ภาษาอังกฤษ ทำให้แทบจำไม่ได้ ใช้เวลาบ่ายหนึ่งเรียนรู้วรรณยุกต์ทั้งสี่ของแมนดาริน คุณจะประหลาดใจที่คนตอบสนองต่างกันเมื่อได้ยินภาษาของตนพูดด้วยความเอาใจใส่\n\nสุดท้าย เรียนรู้การเขียนชื่อของคุณ ไม่เพียงพิมพ์ — เขียนด้วยมือ ตามลำดับเส้นที่ถูกต้อง การเรียนเขียนชื่อใช้เวลาหนึ่งถึงสองชั่วโมง และเปลี่ยนชื่อจากป้ายให้เป็นสิ่งที่คุณได้รับมาอย่างแท้จริง\n\nชื่อจีนเป็นของขวัญ — แต่มาพร้อมความรับผิดชอบ เลือกด้วยความเอาใจใส่ ออกเสียงด้วยความเคารพ เขียนด้วยความตั้งใจ แล้วมันจะเปิดประตูที่คุณไม่รู้ว่ามีอยู่ ชื่อที่สร้างบนไซต์นี้ออกแบบมาเพื่อให้จุดเริ่มต้นที่ถูกต้องทางวัฒนธรรม นำหนึ่งไปใช้ หรือใช้เป็นแรงบันดาลใจ ยินดีต้อนรับสู่ประเพณี ชื่อของคุณกำลังรอคุณ"
        }
    },
    "ms": {
        "blog_meta": {
            "title": "Blog — Panduan Nama Cina",
            "subtitle": "Panduan praktikal untuk memilih, menyebut, dan menulis nama Cina anda.",
            "metaTag": "Blog · 实用指南",
            "backToList": "Kembali ke Blog",
            "readMore": "Baca artikel",
            "cta": {
                "title": "Bersedia untuk mencari nama Cina anda?",
                "description": "Aplikasikan apa yang anda pelajari — jana nama Cina autentik yang disesuaikan dengan personaliti dan latar belakang anda.",
                "button": "Dapatkan nama Cina anda"
            }
        },
        "post": {
            "title": "Cara Memilih Nama Cina: Panduan Praktikal untuk Orang Asing",
            "excerpt": "Tiga pendekatan, lima kesilapan biasa, dan semua yang anda perlu tahu untuk memilih nama Cina yang benar-benar sesuai dengan anda — bukan sekadar salinan fonetik nama Inggeris anda.",
            "date": "Julai 2026",
            "readTime": "9 minit bacaan",
            "category": "Panduan Praktikal",
            "content": "Jika anda membaca ini, anda mungkin telah memutuskan bahawa masanya untuk mendapatkan nama Cina. Mungkin anda sedang belajar bahasa, berurus niaga di China, berkahwin dengan keluarga Cina, atau sekadar ingin tahu. Panduan ini akan membimbing anda melalui keputusan praktikal — dan membantu anda mengelakkan kesilapan yang menukar nama yang bermakna menjadi nama yang janggal.\n\nPerkara pertama yang perlu difahami ialah nama Cina bukan transliterasi. Ramai orang asing menganggap nama Cina mereka hanyalah nama Inggeris mereka yang disebut dengan bunyi Cina. John menjadi Yuehan (约翰), Mary menjadi Mali (玛丽). Transliterasi ini berfungsi dalam berita, tetapi ia bukan nama sebenar — ia adalah label. Orang Cina yang mendengar \"Yuehan\" terus tahu ini nama orang asing, bukan nama yang mana-mana ibu bapa akan berikan kepada anak mereka.\n\nJadi bagaimana anda mendapatkan nama Cina sebenar? Terdapat tiga pendekatan utama.\n\nPertama ialah jambatan fonetik. Anda mengekalkan bunyi nama Inggeris anda tetapi memilih aksara Cina yang membawa makna menyenangkan sambil menghampiri bunyi itu. \"Anna\" boleh menjadi 安娜 (Ānà) — 安 bermaksud \"aman,\" 娜 bermaksud \"anggun.\" Bunyi dipelihara, tetapi aksara adalah sebenar. Ini pendekatan paling popular untuk orang asing kerana ia menghormati kedua-dua identiti.\n\nKedua ialah terjemahan makna. Daripada memelihara bunyi, anda memelihara makna. Jika nama anda Joy, anda boleh memilih 乐 (Lè). Jika nama anda River, anda boleh menjadi 江 (Jiāng). Menghasilkan nama lebih autentik, tetapi memerlukan melepaskan bunyi asal — dan sesetengah nama tidak diterjemahkan dengan bersih.\n\nKetiga, dan yang kami syorkan, ialah perundingan budaya. Daripada memaksa nama Inggeris anda ke Cina, anda bekerja dengan seseorang yang memahami kedua-dua bahasa dan membiarkan personaliti serta latar belakang anda memandu pilihan. Perunding budaya yang baik akan bertanya tentang tarikh lahir, minat, dan kesan yang anda ingin beri. Ini pendekatan yang diikuti penjana kami.\n\nMana-mana pendekatan yang anda pilih, terdapat lima kesilapan biasa yang anda perlu elak.\n\nPertama ialah homofon yang janggal. Cina mempunyai bilangan suku kata yang kecil, dan banyak perkataan berbunyi sama. Aksara yang kelihatan cantik dalam kamus mungkin berbunyi sama seperti perkataan untuk sesuatu yang memalukan atau vulgar. Aksara 诗 (shī, puisi) elegan di atas kertas tetapi boleh berbunyi seperti 尸 (shī, mayat) atau 屎 (shǐ, najis) apabila digabungkan secara cuai. Inilah sebab terjemahan mesin berbahaya untuk penamaan.\n\nKedua ialah ketidaksesuaian jantina. Dalam Cina, garis jantina lebih tajam daripada Inggeris. 刚 (gāng, kuat), 伟 (wěi, hebat), dan 龙 (lóng, naga) jelas maskulin. 婷 (tíng, anggun), 娟 (juān, cantik), dan 兰 (lán, orkid) jelas feminin. Sesetengah, seperti 明 (míng, cerah) atau 安 (ān, aman), neutral. Memilih dari pihak yang salah akan mengelirukan semua orang.\n\nKetiga ialah aksara tabu atau malang. Sesetengah membawa berat sejarah atau politik yang berat. Lain dikaitkan dengan kematian atau kemalangan. Orang asing tidak akan tahu bahawa aksara tertentu hanya untuk maharaja, atau bahawa gabungan tertentu berbunyi seperti frasa pengebumian. Mereka tidak dalam kamus — mereka hidup dalam ingatan budaya.\n\nKeempat ialah nama terlalu biasa. Nama yang paling popular — 伟 (Wěi), 芳 (Fāng), 敏 (Mǐn) — dikongsi oleh berjuta-juta. Orang asing yang memilih satu adalah seperti orang Cina memilih \"John Smith.\" Berfungsi, tetapi berbau rawak.\n\nKelima ialah mengabaikan nada. Cina adalah bahasa bernada, dan suku kata yang sama boleh bermaksud empat perkara yang berbeza. Nama yang sempurna di atas kertas boleh menjadi penyebab lidah tersimpul apabila dituturkan. Sentiasa dengar nama anda disebut oleh penutur asli sebelum komited.\n\nSetelah anda mempunyai nama, belajar untuk menyebutnya dengan betul. Kebanyakan orang asing menyebut nama Cina mereka dengan intonasi Inggeris, menjadikannya hampir tidak dikenali. Luangkan satu petang mempelajari empat nada Mandarin. Anda akan terkejut betapa berbezaanya orang bertindak balas apabila mereka mendengar bahasa mereka dituturkan dengan hati-hati.\n\nAkhirnya, belajar menulis nama anda. Bukan sekadar menaip — tulis, dengan tangan, dalam susunan strok yang betul. Mempelajari menulis nama anda mengambil masa satu atau dua jam, dan menukar nama anda dari label kepada sesuatu yang anda benar-benar perolehi.\n\nNama Cina adalah hadiah — tetapi hadiah yang disertai tanggungjawab. Pilih dengan hati-hati, sebut dengan hormat, tulis dengan perhatian, dan ia akan membuka pintu yang anda tidak tahu wujud. Nama yang dijana di tapak ini direka untuk memberi anda titik permulaan yang kukuh secara budaya. Ambil satu, atau gunakannya sebagai ilham. Either way, selamat datang ke tradisi. Nama anda menanti."
        }
    }
}


def main():
    msgs_dir = Path("messages")
    for locale, data in NEW_CONTENT.items():
        path = msgs_dir / f"{locale}.json"
        with open(path, "r", encoding="utf-8") as fp:
            messages = json.load(fp)

        # 1. 更新 blog 元信息
        messages["blog"] = {
            **data["blog_meta"],
            "posts": {
                # 2. 添加新 slug
                "how-to-choose-a-chinese-name": data["post"]
            }
        }
        # 注意: 旧的 how-chinese-names-work key 被自动移除(因为我们替换了整个 blog 对象)

        with open(path, "w", encoding="utf-8") as fp:
            json.dump(messages, fp, ensure_ascii=False, indent=2)
            fp.write("\n")
        print(f"✓ {locale}: blog 重写完成")
    print("\n所有 11 种语言的 blog 文章已重写。")


if __name__ == "__main__":
    main()
