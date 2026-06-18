export interface GivenNameChar {
  character: string;
  pinyin: string;
  meaning: string;
  element: 'wood' | 'fire' | 'earth' | 'metal' | 'water';
  categories: string[];
  gender: 'male' | 'female' | 'neutral';
  meanings?: Record<string, string>;
}

export const GIVEN_NAME_CHARS: GivenNameChar[] = [
  {
    "character": "睿",
    "pinyin": "ruì",
    "meaning": "Wise, sagacious, astute",
    "categories": [
      "wisdom"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Sabio, sagaz, astuto.",
      "pt-BR": "Sábio, sagaz, astuto",
      "de": "Klug, scharfsinnig, scharfsinnig",
      "fr": "Sage, sagace, astucieux",
      "ru": "Мудрый, проницательный, проницательный",
      "ko": "현명한, 총명한, 기민한",
      "ja": "賢明、賢明、洞察力がある",
      "lo": "ສະຫລາດ, ສະຫລາດ, ສະຫລາດ",
      "th": "มีปัญญา มีไหวพริบ มีไหวพริบ",
      "ms": "Bijaksana, bijak, cerdik"
    }
  },
  {
    "character": "智",
    "pinyin": "zhì",
    "meaning": "Wisdom, intelligence, wit",
    "categories": [
      "wisdom"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Sabiduría, inteligencia, ingenio.",
      "pt-BR": "Sabedoria, inteligência, sagacidade",
      "de": "Weisheit, Intelligenz, Witz",
      "fr": "Sagesse, intelligence, esprit",
      "ru": "Мудрость, интеллект, остроумие",
      "ko": "지혜, 지성, 재치",
      "ja": "知恵、知性、機知",
      "lo": "ປັນຍາ, ປັນຍາ, ປັນຍາ",
      "th": "ปัญญา สติปัญญา ปัญญา",
      "ms": "Kebijaksanaan, kecerdasan, kecerdasan"
    }
  },
  {
    "character": "慧",
    "pinyin": "huì",
    "meaning": "Intelligent, bright, clever",
    "categories": [
      "wisdom",
      "beauty"
    ],
    "gender": "female",
    "element": "water",
    "meanings": {
      "es": "Inteligente, brillante, inteligente",
      "pt-BR": "Inteligente, brilhante, inteligente",
      "de": "Intelligent, klug, klug",
      "fr": "Intelligent, brillant, intelligent",
      "ru": "Умный, яркий, хитрый",
      "ko": "지적이고, 밝고, 영리하다",
      "ja": "知的、明るく、賢い",
      "lo": "ສະຫຼາດ, ສົດໃສ, ສະຫລາດ",
      "th": "ฉลาดเฉลียวฉลาด",
      "ms": "Pintar, terang, pandai"
    }
  },
  {
    "character": "哲",
    "pinyin": "zhé",
    "meaning": "Philosopher, wise person",
    "categories": [
      "wisdom"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Filósofo, sabio",
      "pt-BR": "Filósofo, sábio",
      "de": "Philosoph, weiser Mensch",
      "fr": "Philosophe, sage",
      "ru": "Философ, мудрый человек",
      "ko": "철학자, 현명한 사람",
      "ja": "哲学者、賢い人",
      "lo": "ນັກປັດຊະຍາ, ຄົນສະຫລາດ",
      "th": "นักปรัชญาคนฉลาด",
      "ms": "Ahli falsafah, orang yang bijak"
    }
  },
  {
    "character": "聪",
    "pinyin": "cōng",
    "meaning": "Clever, quick-witted",
    "categories": [
      "wisdom"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Inteligente, ingenioso",
      "pt-BR": "Inteligente, perspicaz",
      "de": "Clever, schlagfertig",
      "fr": "Intelligent, vif d'esprit",
      "ru": "Умный, сообразительный",
      "ko": "영리하고, 눈치가 빠르다",
      "ja": "賢くて頭の回転が速い",
      "lo": "ສະຫລາດ, ສະຫລາດໄວ",
      "th": "ฉลาดเฉลียวฉลาด",
      "ms": "Pandai, cepat cerdik"
    }
  },
  {
    "character": "思",
    "pinyin": "sī",
    "meaning": "To think, to contemplate",
    "categories": [
      "wisdom",
      "elegance"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Pensar, contemplar",
      "pt-BR": "Para pensar, para contemplar",
      "de": "Zum Nachdenken, zum Nachdenken",
      "fr": "Penser, contempler",
      "ru": "Думать, созерцать",
      "ko": "생각하다, 숙고하다",
      "ja": "考えること、熟考すること",
      "lo": "ຄິດ, ໄຕ່ຕອງ",
      "th": "ให้คิดให้ใคร่ครวญ",
      "ms": "Untuk berfikir, untuk merenung"
    }
  },
  {
    "character": "敏",
    "pinyin": "mǐn",
    "meaning": "Quick, nimble, agile",
    "categories": [
      "wisdom"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Rápido, ágil, ágil",
      "pt-BR": "Rápido, ágil, ágil",
      "de": "Schnell, flink, agil",
      "fr": "Rapide, agile, agile",
      "ru": "Быстрый, ловкий, маневренный",
      "ko": "빠르고, 민첩하고, 민첩하다",
      "ja": "素早く、機敏に、機敏に",
      "lo": "ວ່ອງໄວ, ວ່ອງໄວ, ວ່ອງໄວ",
      "th": "รวดเร็วว่องไวว่องไว",
      "ms": "Cepat, lincah, tangkas"
    }
  },
  {
    "character": "博",
    "pinyin": "bó",
    "meaning": "Extensive, broad, learned",
    "categories": [
      "wisdom",
      "art"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Extenso, amplio, erudito.",
      "pt-BR": "Extenso, amplo, aprendido",
      "de": "Umfangreich, breit, gelehrt",
      "fr": "Vaste, large, appris",
      "ru": "Обширный, широкий, изученный",
      "ko": "광범위한, 광범위한, 배운",
      "ja": "幅広く、幅広く、学んだ",
      "lo": "ກວ້າງຂວາງ, ກວ້າງຂວາງ, ໄດ້ຮຽນຮູ້",
      "th": "กว้างขวาง กว้างขวาง เรียนรู้",
      "ms": "Luas, luas, dipelajari"
    }
  },
  {
    "character": "颖",
    "pinyin": "yǐng",
    "meaning": "Clever, outstanding, talented",
    "categories": [
      "wisdom",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Inteligente, sobresaliente, talentoso.",
      "pt-BR": "Inteligente, excelente, talentoso",
      "de": "Clever, herausragend, talentiert",
      "fr": "Intelligent, exceptionnel, talentueux",
      "ru": "Умный, выдающийся, талантливый",
      "ko": "똑똑하다, 뛰어나다, 재능이 있다",
      "ja": "賢い、傑出した、才能のある",
      "lo": "ສະຫລາດ, ໂດດເດັ່ນ, ມີພອນສະຫວັນ",
      "th": "ฉลาด โดดเด่น มีความสามารถ",
      "ms": "Pandai, cemerlang, berbakat"
    }
  },
  {
    "character": "明",
    "pinyin": "míng",
    "meaning": "Bright, clear, enlightened",
    "categories": [
      "wisdom",
      "nature"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Brillante, claro, iluminado",
      "pt-BR": "Brilhante, claro, iluminado",
      "de": "Hell, klar, erleuchtet",
      "fr": "Lumineux, clair, éclairé",
      "ru": "Яркий, ясный, просветленный",
      "ko": "밝고, 맑고, 깨달은",
      "ja": "明るく、明晰で、啓発的",
      "lo": "ແຈ້ງ, ແຈ້ງ, ແຈ້ງ",
      "th": "สว่าง ชัดเจน ตรัสรู้",
      "ms": "Terang, jelas, terang"
    }
  },
  {
    "character": "学",
    "pinyin": "xué",
    "meaning": "Learning, scholarship",
    "categories": [
      "wisdom",
      "art"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Aprendizaje, beca",
      "pt-BR": "Aprendizagem, bolsa de estudos",
      "de": "Lernen, Wissenschaft",
      "fr": "Apprentissage, bourse",
      "ru": "Обучение, стипендия",
      "ko": "학습, 장학금",
      "ja": "学習・奨学金",
      "lo": "ການຮຽນຮູ້, ທຶນການສຶກສາ",
      "th": "การเรียนรู้ทุนการศึกษา",
      "ms": "Pembelajaran, biasiswa"
    }
  },
  {
    "character": "知",
    "pinyin": "zhī",
    "meaning": "To know, knowledge",
    "categories": [
      "wisdom"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Saber, conocimiento.",
      "pt-BR": "Saber, conhecimento",
      "de": "Wissen, Wissen",
      "fr": "Savoir, savoir",
      "ru": "Знать, знание",
      "ko": "아는 것, 지식",
      "ja": "知ること、知識",
      "lo": "ຮູ້, ຄວາມຮູ້",
      "th": "หากต้องการทราบความรู้",
      "ms": "Untuk mengetahui, pengetahuan"
    }
  },
  {
    "character": "悟",
    "pinyin": "wù",
    "meaning": "To comprehend, to realize",
    "categories": [
      "wisdom",
      "virtue"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Comprender, darse cuenta",
      "pt-BR": "Para compreender, para perceber",
      "de": "Begreifen, erkennen",
      "fr": "Comprendre, réaliser",
      "ru": "Понять, осознать",
      "ko": "이해하다, 깨닫다",
      "ja": "理解すること、認識すること",
      "lo": "ເພື່ອເຂົ້າໃຈ, ຮັບຮູ້",
      "th": "เพื่อเข้าใจเพื่อตระหนัก",
      "ms": "Untuk memahami, untuk menyedari"
    }
  },
  {
    "character": "达",
    "pinyin": "dá",
    "meaning": "To reach, to achieve; open-minded",
    "categories": [
      "wisdom",
      "fortune"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Alcanzar, lograr; de mente abierta",
      "pt-BR": "Alcançar, alcançar; mente aberta",
      "de": "Erreichen, erreichen; aufgeschlossen",
      "fr": "Atteindre, réaliser; ouvert d'esprit",
      "ru": "Достичь, добиться; открытый",
      "ko": "도달하다, 달성하다; 개방적인",
      "ja": "到達する、達成する。考え方が柔軟な",
      "lo": "ບັນລຸ, ບັນລຸ; ເປີດໃຈ",
      "th": "ไปให้ถึงเพื่อให้บรรลุ; เปิดใจกว้าง",
      "ms": "Untuk mencapai, untuk mencapai; berfikiran terbuka"
    }
  },
  {
    "character": "文",
    "pinyin": "wén",
    "meaning": "Literature, culture, refined",
    "categories": [
      "wisdom",
      "art",
      "elegance"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Literatura, cultura, refinada.",
      "pt-BR": "Literatura, cultura, refinada",
      "de": "Literatur, Kultur, verfeinert",
      "fr": "Littérature, culture, raffinée",
      "ru": "Литература, культура, изысканная",
      "ko": "문학, 문화, 세련된",
      "ja": "文学、文化、洗練された",
      "lo": "ວັນນະຄະດີ, ວັດທະນະທຳ, ປັບປຸງ",
      "th": "วรรณกรรม วัฒนธรรม กลั่นกรอง",
      "ms": "Sastera, budaya, halus"
    }
  },
  {
    "character": "识",
    "pinyin": "shí",
    "meaning": "Knowledge, to recognize",
    "categories": [
      "wisdom"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Conocimiento, reconocer",
      "pt-BR": "Conhecimento, para reconhecer",
      "de": "Wissen, erkennen",
      "fr": "La connaissance, pour reconnaître",
      "ru": "Знания, чтобы признать",
      "ko": "지식, 인식하다",
      "ja": "知識、認識すること",
      "lo": "ຄວາມຮູ້, ການຮັບຮູ້",
      "th": "ความรู้ที่จะรับรู้",
      "ms": "Pengetahuan, untuk mengenali"
    }
  },
  {
    "character": "灵",
    "pinyin": "líng",
    "meaning": "Clever, spiritual, nimble",
    "categories": [
      "wisdom",
      "nature"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Inteligente, espiritual, ágil",
      "pt-BR": "Inteligente, espiritual, ágil",
      "de": "Clever, spirituell, flink",
      "fr": "Intelligent, spirituel, agile",
      "ru": "Умный, духовный, шустрый",
      "ko": "영리하고, 영적이며, 민첩하다",
      "ja": "賢く、精神的に、機敏に",
      "lo": "ສະຫລາດ, ທາງວິນຍານ, ຄ່ອງແຄ້ວ",
      "th": "ฉลาดมีจิตวิญญาณว่องไว",
      "ms": "Pandai, rohani, lincah"
    }
  },
  {
    "character": "启",
    "pinyin": "qǐ",
    "meaning": "To enlighten, to inspire",
    "categories": [
      "wisdom"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Para iluminar, para inspirar",
      "pt-BR": "Para iluminar, para inspirar",
      "de": "Aufklären, inspirieren",
      "fr": "Éclairer, inspirer",
      "ru": "Просветлять, вдохновлять",
      "ko": "계몽하다, 영감을 주다",
      "ja": "啓蒙すること、インスピレーションを与えること",
      "lo": "To enlighten , ການ​ດົນ​ໃຈ​",
      "th": "เพื่อให้ความกระจ่างเพื่อสร้างแรงบันดาลใจ",
      "ms": "Untuk mencerahkan, untuk memberi inspirasi"
    }
  },
  {
    "character": "彦",
    "pinyin": "yàn",
    "meaning": "Accomplished, talented person",
    "categories": [
      "wisdom",
      "elegance"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Persona consumada y talentosa.",
      "pt-BR": "Pessoa realizada e talentosa",
      "de": "Versierte, talentierte Person",
      "fr": "Personne accomplie et talentueuse",
      "ru": "Состоявшийся, талантливый человек",
      "ko": "성취하는 인재, 인재",
      "ja": "実績のある、才能のある人",
      "lo": "ສໍາເລັດ, ຜູ້ທີ່ມີພອນສະຫວັນ",
      "th": "เป็นคนเก่ง สำเร็จ",
      "ms": "Orang yang berjaya, berbakat"
    }
  },
  {
    "character": "辰",
    "pinyin": "chén",
    "meaning": "Morning, celestial body; time",
    "categories": [
      "wisdom",
      "nature"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Mañana, cuerpo celeste; tiempo",
      "pt-BR": "Bom dia, corpo celeste; tempo",
      "de": "Morgen, Himmelskörper; Zeit",
      "fr": "Matin, corps céleste ; temps",
      "ru": "Утро, небесное тело; время",
      "ko": "아침, 천체; 시간",
      "ja": "おはよう、天体。時間",
      "lo": "ຕອນເຊົ້າ, ຮ່າງກາຍຊັ້ນສູງ; ເວລາ",
      "th": "ยามเช้า เทห์ฟากฟ้า; เวลา",
      "ms": "Pagi, badan angkasa; masa"
    }
  },
  {
    "character": "勇",
    "pinyin": "yǒng",
    "meaning": "Brave, courageous, bold",
    "categories": [
      "courage",
      "strength"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Valiente, valiente, audaz",
      "pt-BR": "Corajoso, corajoso, ousado",
      "de": "Mutig, mutig, mutig",
      "fr": "Courageux, courageux, audacieux",
      "ru": "Храбрый, отважный, смелый",
      "ko": "용감한, 용감한, 대담한",
      "ja": "勇敢、勇敢、大胆",
      "lo": "ກ້າຫານ, ກ້າຫານ, ກ້າຫານ",
      "th": "กล้าหาญกล้าหาญกล้าหาญ",
      "ms": "Berani, berani, berani"
    }
  },
  {
    "character": "毅",
    "pinyin": "yì",
    "meaning": "Resolute, determined, persevering",
    "categories": [
      "courage",
      "strength"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Resuelto, decidido, perseverante",
      "pt-BR": "Resoluto, determinado, perseverante",
      "de": "Entschlossen, zielstrebig, ausdauernd",
      "fr": "Résolu, déterminé, persévérant",
      "ru": "Решительный, решительный, настойчивый",
      "ko": "단호한, 단호한, 인내하는",
      "ja": "毅然とした、決断力のある、粘り強い",
      "lo": "ເດັດດ່ຽວ, ຕັ້ງໃຈ, ອົດທົນ",
      "th": "มีความมุ่งมั่น ตั้งใจ อดทน",
      "ms": "Tekad, tekad, tabah"
    }
  },
  {
    "character": "刚",
    "pinyin": "gāng",
    "meaning": "Strong, firm, unyielding",
    "categories": [
      "courage",
      "strength"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Fuerte, firme, inquebrantable",
      "pt-BR": "Forte, firme, inflexível",
      "de": "Stark, fest, unnachgiebig",
      "fr": "Fort, ferme, inflexible",
      "ru": "Сильный, твердый, непреклонный",
      "ko": "강하다, 확고하다, 굽히지 않는다",
      "ja": "強く、しっかりし、屈しない",
      "lo": "ແຂງແຮງ, ໜັກແໜ້ນ, ບໍ່ຍອມແພ້",
      "th": "แข็งแกร่งมั่นคงไม่ยอมแพ้",
      "ms": "Kuat, tegas, pantang menyerah"
    }
  },
  {
    "character": "威",
    "pinyin": "wēi",
    "meaning": "Might, power, prestige",
    "categories": [
      "courage",
      "strength"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Fuerza, poder, prestigio",
      "pt-BR": "Poder, poder, prestígio",
      "de": "Macht, Macht, Prestige",
      "fr": "Pouvoir, pouvoir, prestige",
      "ru": "Могущество, власть, престиж",
      "ko": "힘, 권력, 명성",
      "ja": "力、権力、名声",
      "lo": "ອາດ, ອຳນາດ, ກຽດສັກສີ",
      "th": "อำนาจ อำนาจ บารมี",
      "ms": "Kekuatan, kuasa, prestij"
    }
  },
  {
    "character": "豪",
    "pinyin": "háo",
    "meaning": "Heroic, bold, outstanding",
    "categories": [
      "courage",
      "strength"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Heroico, audaz, sobresaliente.",
      "pt-BR": "Heroico, ousado, excelente",
      "de": "Heroisch, mutig, herausragend",
      "fr": "Héroïque, audacieux, exceptionnel",
      "ru": "Героический, смелый, выдающийся",
      "ko": "영웅적이고 대담하며 뛰어난",
      "ja": "英雄的、大胆、傑出した",
      "lo": "ວິລະຊົນ, ກ້າຫານ, ໂດດເດັ່ນ",
      "th": "กล้าหาญกล้าหาญโดดเด่น",
      "ms": "Wira, berani, cemerlang"
    }
  },
  {
    "character": "凯",
    "pinyin": "kǎi",
    "meaning": "Triumphant, victorious",
    "categories": [
      "courage",
      "fortune"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Triunfante, victorioso",
      "pt-BR": "Triunfante, vitorioso",
      "de": "Triumphierend, siegreich",
      "fr": "Triomphant, victorieux",
      "ru": "Триумфальный, победоносный",
      "ko": "승리하다, 승리하다",
      "ja": "勝利した、勝利した",
      "lo": "ໄຊຊະນະ, ໄຊຊະນະ",
      "th": "มีชัย, ชัยชนะ",
      "ms": "Berjaya, menang"
    }
  },
  {
    "character": "骏",
    "pinyin": "jùn",
    "meaning": "Fine horse, outstanding, handsome",
    "categories": [
      "courage",
      "strength"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Buen caballo, sobresaliente, guapo.",
      "pt-BR": "Belo cavalo, excelente, bonito",
      "de": "Feines Pferd, hervorragend, gutaussehend",
      "fr": "Beau cheval, remarquable, beau",
      "ru": "Прекрасный конь, выдающийся, красивый",
      "ko": "좋은 말, 뛰어난, 잘 생긴",
      "ja": "素晴らしい馬、傑出した、ハンサムな",
      "lo": "ມ້າງາມ, ໂດດເດັ່ນ, ງາມ",
      "th": "ม้าดี โดดเด่น หล่อมาก",
      "ms": "Kuda yang baik, cemerlang, kacak"
    }
  },
  {
    "character": "锐",
    "pinyin": "ruì",
    "meaning": "Sharp, keen, spirited",
    "categories": [
      "courage",
      "wisdom"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Agudo, entusiasta, enérgico",
      "pt-BR": "Afiado, perspicaz, espirituoso",
      "de": "Scharfsinnig, scharfsinnig, temperamentvoll",
      "fr": "Vif, vif, fougueux",
      "ru": "Острый, острый, энергичный",
      "ko": "날카로운, 예리한, 활기찬",
      "ja": "鋭く、鋭敏で、元気いっぱい",
      "lo": "ແຫຼມ, ກະຕືລືລົ້ນ, ມີຈິດໃຈ",
      "th": "เฉียบคม กระตือรือร้น มีชีวิตชีวา",
      "ms": "Tajam, tajam, bersemangat"
    }
  },
  {
    "character": "杰",
    "pinyin": "jié",
    "meaning": "Outstanding, heroic, remarkable",
    "categories": [
      "courage",
      "wisdom"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Sobresaliente, heroico, notable.",
      "pt-BR": "Excelente, heróico, notável",
      "de": "Herausragend, heroisch, bemerkenswert",
      "fr": "Exceptionnel, héroïque, remarquable",
      "ru": "Выдающийся, героический, замечательный",
      "ko": "뛰어난, 영웅적인, 주목할 만한",
      "ja": "傑出した、英雄的な、注目に値する",
      "lo": "ໂດດເດັ່ນ, ກ້າຫານ, ໂດດເດັ່ນ",
      "th": "โดดเด่น กล้าหาญ โดดเด่น",
      "ms": "Cemerlang, heroik, luar biasa"
    }
  },
  {
    "character": "雄",
    "pinyin": "xióng",
    "meaning": "Heroic, mighty, grand",
    "categories": [
      "courage",
      "strength"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Heroico, poderoso, grandioso",
      "pt-BR": "Heróico, poderoso, grandioso",
      "de": "Heroisch, mächtig, großartig",
      "fr": "Héroïque, puissant, grandiose",
      "ru": "Героический, могучий, великий",
      "ko": "영웅적이고, 강력하고, 웅장합니다.",
      "ja": "英雄的、強力、壮大",
      "lo": "ວິລະຊົນ, ຍິ່ງໃຫຍ່, ຍິ່ງໃຫຍ່",
      "th": "วีรชน, ยิ่งใหญ่, ยิ่งใหญ่",
      "ms": "Wira, perkasa, agung"
    }
  },
  {
    "character": "志",
    "pinyin": "zhì",
    "meaning": "Ambition, aspiration, will",
    "categories": [
      "courage",
      "virtue"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Ambición, aspiración, voluntad.",
      "pt-BR": "Ambição, aspiração, vontade",
      "de": "Ehrgeiz, Anspruch, Wille",
      "fr": "Ambition, aspiration, volonté",
      "ru": "Амбиции, стремление, воля",
      "ko": "야망, 열망, 의지",
      "ja": "野心、願望、意志",
      "lo": "ທະເຍີທະຍານ, ຄວາມປາຖະຫນາ, ຈະ",
      "th": "ความทะเยอทะยาน ความทะเยอทะยาน ความตั้งใจ",
      "ms": "Cita-cita, aspirasi, kehendak"
    }
  },
  {
    "character": "虎",
    "pinyin": "hǔ",
    "meaning": "Tiger; brave and fierce",
    "categories": [
      "courage",
      "nature"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Tigre; valiente y feroz",
      "pt-BR": "Tigre; corajoso e feroz",
      "de": "Tiger; mutig und wild",
      "fr": "Tigre; courageux et féroce",
      "ru": "Тигр; храбрый и жестокий",
      "ko": "호랑이; 용감하고 맹렬한",
      "ja": "虎;勇敢で激しい",
      "lo": "ເສືອ; ກ້າຫານ ແລະ ໂຫດຮ້າຍ",
      "th": "เสือ; กล้าหาญและดุร้าย",
      "ms": "Harimau; berani dan garang"
    }
  },
  {
    "character": "龙",
    "pinyin": "lóng",
    "meaning": "Dragon; imperial, powerful",
    "categories": [
      "courage",
      "nature",
      "fortune"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Dragón; imperial, poderoso",
      "pt-BR": "Dragão; imperial, poderoso",
      "de": "Drachen; imperial, mächtig",
      "fr": "Dragon; impérial, puissant",
      "ru": "Дракон; имперский, могущественный",
      "ko": "용; 제국의, 강력한",
      "ja": "ドラゴン;帝国的な、強力な",
      "lo": "ມັງກອນ; imperial, ມີອໍານາດ",
      "th": "มังกร; จักรวรรดิทรงพลัง",
      "ms": "Naga; empayar, berkuasa"
    }
  },
  {
    "character": "美",
    "pinyin": "měi",
    "meaning": "Beautiful, fine, good",
    "categories": [
      "beauty"
    ],
    "gender": "female",
    "element": "water",
    "meanings": {
      "es": "Hermoso, bien, bueno",
      "pt-BR": "Lindo, bom, bom",
      "de": "Schön, gut, gut",
      "fr": "Beau, bien, bien",
      "ru": "Красиво, хорошо, хорошо",
      "ko": "예쁘다, 좋아, 좋아",
      "ja": "美しい、素晴らしい、良い",
      "lo": "ງາມ, ດີ, ດີ",
      "th": "สวย ดี ดี",
      "ms": "Cantik, baik, baik"
    }
  },
  {
    "character": "丽",
    "pinyin": "lì",
    "meaning": "Beautiful, gorgeous, elegant",
    "categories": [
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Hermosa, hermosa, elegante",
      "pt-BR": "Lindo, lindo, elegante",
      "de": "Schön, wunderschön, elegant",
      "fr": "Beau, magnifique, élégant",
      "ru": "Красиво, великолепно, элегантно",
      "ko": "아름답고, 화려하고, 우아한",
      "ja": "美しい、ゴージャス、エレガント",
      "lo": "ສວຍງາມ, ສະຫງ່າງາມ, ສະຫງ່າງາມ",
      "th": "สวย งดงาม หรูหรา",
      "ms": "Cantik, cantik, anggun"
    }
  },
  {
    "character": "婷",
    "pinyin": "tíng",
    "meaning": "Graceful, slender, elegant",
    "categories": [
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Agraciado, esbelto, elegante.",
      "pt-BR": "Gracioso, esguio, elegante",
      "de": "Anmutig, schlank, elegant",
      "fr": "Gracieux, mince, élégant",
      "ru": "Грациозная, стройная, элегантная",
      "ko": "우아함, 날씬함, 우아함",
      "ja": "優雅、スレンダー、エレガント",
      "lo": "ສະຫງ່າງາມ, ຮຽວ, ສະຫງ່າງາມ",
      "th": "สง่างามเพรียวบางสง่างาม",
      "ms": "Anggun, langsing, elegan"
    }
  },
  {
    "character": "娜",
    "pinyin": "nà",
    "meaning": "Graceful, delicate",
    "categories": [
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Agraciado, delicado",
      "pt-BR": "Gracioso, delicado",
      "de": "Anmutig, zart",
      "fr": "Gracieux, délicat",
      "ru": "Изящный, нежный",
      "ko": "우아함, 섬세함",
      "ja": "優雅、繊細",
      "lo": "ອ່ອນໂຍນ, ອ່ອນໂຍນ",
      "th": "สง่างามละเอียดอ่อน",
      "ms": "Anggun, halus"
    }
  },
  {
    "character": "倩",
    "pinyin": "qiàn",
    "meaning": "Pretty, attractive, winsome",
    "categories": [
      "beauty"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Bonita, atractiva, simpática.",
      "pt-BR": "Bonito, atraente, cativante",
      "de": "Hübsch, attraktiv, gewinnend",
      "fr": "Jolie, attirante, séduisante",
      "ru": "Красивая, привлекательная, обаятельная",
      "ko": "예쁘다, 매력적이다, 애교스럽다",
      "ja": "かわいい、魅力的、魅力的",
      "lo": "ງາມ, ດຶງດູດ, winsome",
      "th": "สวย มีเสน่ห์ มีเสน่ห์",
      "ms": "Cantik, menarik, menarik"
    }
  },
  {
    "character": "媛",
    "pinyin": "yuàn",
    "meaning": "Beautiful woman, graceful lady",
    "categories": [
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Mujer hermosa, dama elegante",
      "pt-BR": "Mulher bonita, senhora graciosa",
      "de": "Schöne Frau, anmutige Dame",
      "fr": "Belle femme, dame gracieuse",
      "ru": "Красивая женщина, изящная леди",
      "ko": "아름다운 여인, 우아한 여인",
      "ja": "美しい女性、優雅な女性",
      "lo": "ແມ່​ຍິງ​ທີ່​ສວຍ​ງາມ​, ງາມ​",
      "th": "ผู้หญิงสวยผู้หญิงที่สง่างาม",
      "ms": "Wanita cantik, wanita anggun"
    }
  },
  {
    "character": "瑶",
    "pinyin": "yáo",
    "meaning": "Precious jade, beautiful gem",
    "categories": [
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Precioso jade, hermosa gema",
      "pt-BR": "Jade precioso, linda joia",
      "de": "Kostbare Jade, wunderschöner Edelstein",
      "fr": "Jade précieux, belle pierre précieuse",
      "ru": "Драгоценный нефрит, красивый драгоценный камень",
      "ko": "귀한 옥, 아름다운 보석",
      "ja": "貴重な翡翠、美しい宝石",
      "lo": "ແກ້ວປະເສີດ, ແກ້ວປະເສີດທີ່ສວຍງາມ",
      "th": "หยกล้ำค่า อัญมณีที่สวยงาม",
      "ms": "Jed yang berharga, permata yang indah"
    }
  },
  {
    "character": "妍",
    "pinyin": "yán",
    "meaning": "Beautiful, gorgeous",
    "categories": [
      "beauty"
    ],
    "gender": "female",
    "element": "water",
    "meanings": {
      "es": "Hermosa, hermosa",
      "pt-BR": "Lindo, lindo",
      "de": "Wunderschön, herrlich",
      "fr": "Magnifique, magnifique",
      "ru": "Красивый, великолепный",
      "ko": "아름답고 화려하다",
      "ja": "美しい、ゴージャスな",
      "lo": "ງາມ, ງາມ",
      "th": "สวย งดงาม",
      "ms": "Cantik, cantik"
    }
  },
  {
    "character": "姿",
    "pinyin": "zī",
    "meaning": "Appearance, posture, charm",
    "categories": [
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Apariencia, postura, encanto.",
      "pt-BR": "Aparência, postura, charme",
      "de": "Aussehen, Haltung, Charme",
      "fr": "Apparence, posture, charme",
      "ru": "Внешний вид, осанка, обаяние",
      "ko": "외모, 자세, 매력",
      "ja": "容姿、姿勢、魅力",
      "lo": "ລັກສະນະ, ທ່າທາງ, ສະເໜ່",
      "th": "รูปร่างหน้าตา ท่าทาง เสน่ห์",
      "ms": "Penampilan, postur, daya tarikan"
    }
  },
  {
    "character": "秀",
    "pinyin": "xiù",
    "meaning": "Elegant, beautiful, excellent",
    "categories": [
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Elegante, hermosa, excelente.",
      "pt-BR": "Elegante, lindo, excelente",
      "de": "Elegant, schön, ausgezeichnet",
      "fr": "Élégant, beau, excellent",
      "ru": "Элегантный, красивый, отличный",
      "ko": "우아하고, 아름답고, 훌륭해요",
      "ja": "エレガント、美しい、素晴らしい",
      "lo": "Elegant, ງາມ, ທີ່ດີເລີດ",
      "th": "เรียบหรู สวยงาม สุดยอดครับ",
      "ms": "Elegan, cantik, cemerlang"
    }
  },
  {
    "character": "彤",
    "pinyin": "tóng",
    "meaning": "Red, vermilion; radiant",
    "categories": [
      "beauty",
      "nature"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Rojo, bermellón; radiante",
      "pt-BR": "Vermelho, vermelhão; radiante",
      "de": "Rot, Zinnoberrot; strahlend",
      "fr": "Rouge, vermillon ; radiant",
      "ru": "Красный, киноварь; сияющий",
      "ko": "빨간색, 주홍색; 광점",
      "ja": "赤、朱色。輝く",
      "lo": "ສີແດງ, vermilion; ສະຫວ່າງ",
      "th": "สีแดงชาด; เปล่งปลั่ง",
      "ms": "Merah, vermilion; berseri-seri"
    }
  },
  {
    "character": "嫣",
    "pinyin": "yān",
    "meaning": "Captivating, gorgeous, charming",
    "categories": [
      "beauty"
    ],
    "gender": "female",
    "element": "earth",
    "meanings": {
      "es": "Cautivadora, preciosa, encantadora.",
      "pt-BR": "Cativante, lindo, charmoso",
      "de": "Fesselnd, wunderschön, charmant",
      "fr": "Captivant, magnifique, charmant",
      "ru": "Захватывающий, великолепный, очаровательный",
      "ko": "매혹적이다, 화려하다, 매력적이다",
      "ja": "魅惑的、ゴージャス、魅力的",
      "lo": "ເປັນຕາຈັບໃຈ, ງົດງາມ, ມີສະເໜ່",
      "th": "มีเสน่ห์ งดงาม มีเสน่ห์",
      "ms": "Menawan, cantik, menawan"
    }
  },
  {
    "character": "璇",
    "pinyin": "xuán",
    "meaning": "Beautiful jade, constellation",
    "categories": [
      "beauty",
      "nature"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Hermoso jade, constelación.",
      "pt-BR": "Linda jade, constelação",
      "de": "Wunderschöne Jade, Sternbild",
      "fr": "Beau jade, constellation",
      "ru": "Красивый нефрит, созвездие",
      "ko": "아름다운 옥, 별자리",
      "ja": "美しい翡翠、星座",
      "lo": "ງາມ jade, constellation",
      "th": "หยกสวยๆ นักษัตร",
      "ms": "Jed yang cantik, buruj"
    }
  },
  {
    "character": "海",
    "pinyin": "hǎi",
    "meaning": "Sea, ocean, vast",
    "categories": [
      "nature",
      "strength"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Mar, océano, vasto",
      "pt-BR": "Mar, oceano, vasto",
      "de": "Meer, Ozean, riesig",
      "fr": "Mer, océan, vaste",
      "ru": "Море, океан, огромный",
      "ko": "바다, 바다, 광대한",
      "ja": "海、海、広大な",
      "lo": "ທະເລ, ມະຫາສະຫມຸດ, ກວ້າງໃຫຍ່",
      "th": "ทะเล มหาสมุทร อันกว้างใหญ่",
      "ms": "Laut, lautan, luas"
    }
  },
  {
    "character": "山",
    "pinyin": "shān",
    "meaning": "Mountain, hill",
    "categories": [
      "nature",
      "strength"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "montaña, colina",
      "pt-BR": "Montanha, colina",
      "de": "Berg, Hügel",
      "fr": "Montagne, colline",
      "ru": "Гора, холм",
      "ko": "산, 언덕",
      "ja": "山、丘",
      "lo": "ພູ, ພູ",
      "th": "ภูเขาเนินเขา",
      "ms": "Gunung, bukit"
    }
  },
  {
    "character": "林",
    "pinyin": "lín",
    "meaning": "Forest, woods",
    "categories": [
      "nature"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "bosque, bosques",
      "pt-BR": "Floresta, bosque",
      "de": "Wald, Wald",
      "fr": "Forêt, bois",
      "ru": "Лес, леса",
      "ko": "숲, 숲",
      "ja": "森、森",
      "lo": "ປ່າໄມ້, ໄມ້",
      "th": "ป่าป่า",
      "ms": "Hutan, hutan"
    }
  },
  {
    "character": "云",
    "pinyin": "yún",
    "meaning": "Cloud, lofty",
    "categories": [
      "nature",
      "elegance"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Nube, elevada",
      "pt-BR": "Nuvem, elevada",
      "de": "Wolke, hoch",
      "fr": "Nuage, élevé",
      "ru": "Облако, высокое",
      "ko": "구름아, 고상하다",
      "ja": "雲、高尚",
      "lo": "ເມກ, ສູງ",
      "th": "เมฆสูงส่ง",
      "ms": "Awan, tinggi"
    }
  },
  {
    "character": "风",
    "pinyin": "fēng",
    "meaning": "Wind, style, manner",
    "categories": [
      "nature",
      "elegance"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Viento, estilo, modales.",
      "pt-BR": "Vento, estilo, maneira",
      "de": "Wind, Stil, Manieren",
      "fr": "Vent, style, manière",
      "ru": "Ветер, стиль, манера",
      "ko": "바람, 스타일, 매너",
      "ja": "風、スタイル、マナー",
      "lo": "ລົມ, ແບບ, ລັກສະນະ",
      "th": "ลม สไตล์ ท่าทาง",
      "ms": "Angin, gaya, cara"
    }
  },
  {
    "character": "雪",
    "pinyin": "xuě",
    "meaning": "Snow, pure white",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "female",
    "element": "water",
    "meanings": {
      "es": "Nieve, blanco puro",
      "pt-BR": "Neve, branco puro",
      "de": "Schnee, reines Weiß",
      "fr": "Neige, blanc pur",
      "ru": "Снег, чистый белый",
      "ko": "눈, 새하얀",
      "ja": "雪、真っ白",
      "lo": "ຫິມະ, ສີຂາວບໍລິສຸດ",
      "th": "หิมะสีขาวบริสุทธิ์",
      "ms": "Salji, putih bersih"
    }
  },
  {
    "character": "霜",
    "pinyin": "shuāng",
    "meaning": "Frost; pure, clear",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "female",
    "element": "water",
    "meanings": {
      "es": "Helada; puro, claro",
      "pt-BR": "Geada; puro, claro",
      "de": "Frost; rein, klar",
      "fr": "Gel; pur, clair",
      "ru": "Мороз; чистый, ясный",
      "ko": "서리; 순수하다, 맑다",
      "ja": "霜;純粋な、透明な",
      "lo": "ອາກາດຫນາວ; ບໍລິສຸດ, ຈະແຈ້ງ",
      "th": "น้ำค้างแข็ง; บริสุทธิ์ชัดเจน",
      "ms": "Frost; tulen, jelas"
    }
  },
  {
    "character": "月",
    "pinyin": "yuè",
    "meaning": "Moon, month",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "luna, mes",
      "pt-BR": "Lua, mês",
      "de": "Mond, Monat",
      "fr": "Lune, mois",
      "ru": "Луна, месяц",
      "ko": "달, 달",
      "ja": "月、月",
      "lo": "ເດືອນ, ເດືອນ",
      "th": "พระจันทร์, เดือน",
      "ms": "Bulan, bulan"
    }
  },
  {
    "character": "星",
    "pinyin": "xīng",
    "meaning": "Star, celestial body",
    "categories": [
      "nature"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Estrella, cuerpo celeste",
      "pt-BR": "Estrela, corpo celeste",
      "de": "Stern, Himmelskörper",
      "fr": "Étoile, corps céleste",
      "ru": "Звезда, небесное тело",
      "ko": "별, 천체",
      "ja": "星、天体",
      "lo": "ດາວ, ຮ່າງກາຍຊັ້ນສູງ",
      "th": "ดาว, เทห์ฟากฟ้า",
      "ms": "Bintang, badan angkasa"
    }
  },
  {
    "character": "阳",
    "pinyin": "yáng",
    "meaning": "Sun, positive, bright",
    "categories": [
      "nature",
      "strength"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Sol, positivo, brillante.",
      "pt-BR": "Sol, positivo, brilhante",
      "de": "Sonne, positiv, hell",
      "fr": "Soleil, positif, lumineux",
      "ru": "Солнечное, позитивное, яркое",
      "ko": "태양, 긍정적, 밝음",
      "ja": "太陽、ポジティブ、明るい",
      "lo": "ຕາເວັນ, ບວກ, ສົດໃສ",
      "th": "ดวงอาทิตย์คิดบวกสดใส",
      "ms": "Matahari, positif, terang"
    }
  },
  {
    "character": "泽",
    "pinyin": "zé",
    "meaning": "Marsh, grace, luster",
    "categories": [
      "nature",
      "fortune"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Marsh, gracia, brillo",
      "pt-BR": "Pântano, graça, brilho",
      "de": "Sumpf, Anmut, Glanz",
      "fr": "Marais, grâce, éclat",
      "ru": "Марш, грация, блеск",
      "ko": "습지, 은혜, 광택",
      "ja": "マーシュ、優美、光沢",
      "lo": "Marsh, ພຣະຄຸນ, luster",
      "th": "บึง ความสง่างาม ความแวววาว",
      "ms": "Paya, rahmat, kilauan"
    }
  },
  {
    "character": "川",
    "pinyin": "chuān",
    "meaning": "River, stream, plain",
    "categories": [
      "nature"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Río, arroyo, llanura",
      "pt-BR": "Rio, riacho, planície",
      "de": "Fluss, Bach, Ebene",
      "fr": "Rivière, ruisseau, plaine",
      "ru": "Река, ручей, равнина",
      "ko": "강, 시내, 평야",
      "ja": "川、小川、平野",
      "lo": "ແມ່ນ້ໍາ, ນ້ໍາ, ທົ່ງພຽງ",
      "th": "แม่น้ำ ลำธาร ที่ราบ",
      "ms": "Sungai, sungai, dataran"
    }
  },
  {
    "character": "岩",
    "pinyin": "yán",
    "meaning": "Rock, cliff, crag",
    "categories": [
      "nature",
      "strength"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Roca, acantilado, peñasco",
      "pt-BR": "Rocha, penhasco, penhasco",
      "de": "Fels, Klippe, Klippe",
      "fr": "Rocher, falaise, rocher",
      "ru": "Скала, скала, утес",
      "ko": "바위, 절벽, 바위",
      "ja": "岩、崖、岩山",
      "lo": "Rock, cliff, crag",
      "th": "หิน หน้าผา ผาหิน",
      "ms": "Batu, tebing, tebing"
    }
  },
  {
    "character": "松",
    "pinyin": "sōng",
    "meaning": "Pine tree; enduring",
    "categories": [
      "nature",
      "strength"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Pino; duradero",
      "pt-BR": "Pinheiro; duradouro",
      "de": "Kiefer; ausdauernd",
      "fr": "Pin; durable",
      "ru": "Сосна; прочный",
      "ko": "소나무; 참을 수 있는",
      "ja": "松;耐える",
      "lo": "ຕົ້ນແປກ; ອົດທົນ",
      "th": "ต้นสน; ที่ยั่งยืน",
      "ms": "Pokok pain; berkekalan"
    }
  },
  {
    "character": "竹",
    "pinyin": "zhú",
    "meaning": "Bamboo; upright, humble",
    "categories": [
      "nature",
      "virtue"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "Bambú; íntegro, humilde",
      "pt-BR": "Bambu; reto, humilde",
      "de": "Bambus; aufrecht, bescheiden",
      "fr": "Bambou; droit, humble",
      "ru": "Бамбук; прямой, скромный",
      "ko": "대나무; 정직한, 겸손한",
      "ja": "竹;まっすぐな、謙虚な",
      "lo": "ໄມ້ໄຜ່; ຕັ້ງຊື່, ຖ່ອມຕົວ",
      "th": "ไม้ไผ่; ตรงไปตรงมา ถ่อมตัว",
      "ms": "Buluh; tegak, rendah hati"
    }
  },
  {
    "character": "兰",
    "pinyin": "lán",
    "meaning": "Orchid; refined, noble",
    "categories": [
      "nature",
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Orquídea; refinado, noble",
      "pt-BR": "Orquídea; refinado, nobre",
      "de": "Orchidee; raffiniert, edel",
      "fr": "Orchidée; raffiné, noble",
      "ru": "Орхидея; изысканный, благородный",
      "ko": "난초; 세련된, 고상한",
      "ja": "蘭;洗練された、高貴な",
      "lo": "ດອກກ້ວຍໄມ້; ທີ່ຫລອມໂລຫະ, ສູງສົ່ງ",
      "th": "กล้วยไม้; ประณีตมีเกียรติ",
      "ms": "Orkid; halus, mulia"
    }
  },
  {
    "character": "荷",
    "pinyin": "hé",
    "meaning": "Lotus; pure, unsullied",
    "categories": [
      "nature",
      "beauty",
      "virtue"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Loto; puro, inmaculado",
      "pt-BR": "Lótus; puro, imaculado",
      "de": "Lotus; rein, unbefleckt",
      "fr": "Lotus; pur, sans tache",
      "ru": "Лотос; чистый, незапятнанный",
      "ko": "로터스; 순수한, 때묻지 않은",
      "ja": "蓮;純粋な、汚れのない",
      "lo": "Lotus; ບໍ​ລິ​ສຸດ, unsullied",
      "th": "โลตัส; บริสุทธิ์ไร้มลทิน",
      "ms": "Teratai; suci, tidak ternoda"
    }
  },
  {
    "character": "梅",
    "pinyin": "méi",
    "meaning": "Plum blossom; resilient beauty",
    "categories": [
      "nature",
      "beauty",
      "strength"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Flor de ciruelo; belleza resistente",
      "pt-BR": "Flor de ameixa; beleza resiliente",
      "de": "Pflaumenblüte; belastbare Schönheit",
      "fr": "Fleur de prunier ; beauté résiliente",
      "ru": "Цветение сливы; устойчивая красота",
      "ko": "매화; 탄력있는 아름다움",
      "ja": "梅の花。弾力のある美しさ",
      "lo": "ດອກຈຳປາ; ຄວາມງາມທົນທານ",
      "th": "ดอกพลัม; ความงามที่ยืดหยุ่น",
      "ms": "Bunga plum; kecantikan yang berdaya tahan"
    }
  },
  {
    "character": "菊",
    "pinyin": "jú",
    "meaning": "Chrysanthemum; noble recluse",
    "categories": [
      "nature",
      "elegance"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Crisantemo; noble recluso",
      "pt-BR": "Crisântemo; nobre recluso",
      "de": "Chrysantheme; edler Einsiedler",
      "fr": "Chrysanthème; noble reclus",
      "ru": "Хризантема; благородный отшельник",
      "ko": "국화; 고귀한 은둔자",
      "ja": "菊;高貴な隠遁者",
      "lo": "Chrysanthemum; reclise noble",
      "th": "ดอกเบญจมาศ; สันโดษอันสูงส่ง",
      "ms": "kekwa; bertapa mulia"
    }
  },
  {
    "character": "桐",
    "pinyin": "tóng",
    "meaning": "Paulownia tree; auspicious",
    "categories": [
      "nature",
      "fortune"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "árbol de paulownia; propicio",
      "pt-BR": "Árvore Paulownia; auspicioso",
      "de": "Paulownia-Baum; glückverheißend",
      "fr": "Arbre Paulownia; propice",
      "ru": "дерево павловния; благоприятный",
      "ko": "오동나무; 상서로운",
      "ja": "桐の木。縁起の良い",
      "lo": "ຕົ້ນໄມ້ Paulownia; ໂຊກ​ດີ",
      "th": "ต้นเพาโลเนีย; เป็นมงคล",
      "ms": "pokok Paulownia; bertuah"
    }
  },
  {
    "character": "萱",
    "pinyin": "xuān",
    "meaning": "Day lily; carefree, joyful",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "lirio de día; despreocupado, alegre",
      "pt-BR": "Lírio diurno; despreocupado, alegre",
      "de": "Taglilie; unbeschwert, fröhlich",
      "fr": "Hémérocalle; insouciant, joyeux",
      "ru": "Лилия дневная; беззаботный, радостный",
      "ko": "원추리; 평온한, 즐거운",
      "ja": "ニッコウキスゲ。のんきな、楽しい",
      "lo": "ວັນ lily; ບໍ່ເປັນຫ່ວງ, ມີຄວາມສຸກ",
      "th": "เดย์ลิลลี่; ไร้กังวลสนุกสนาน",
      "ms": "Lily hari; riang, gembira"
    }
  },
  {
    "character": "露",
    "pinyin": "lù",
    "meaning": "Dew; pure, fresh",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "female",
    "element": "water",
    "meanings": {
      "es": "Rocío; puro, fresco",
      "pt-BR": "Orvalho; puro, fresco",
      "de": "Tau; rein, frisch",
      "fr": "Rosée; pur, frais",
      "ru": "Роса; чистый, свежий",
      "ko": "이슬; 순수하다, 신선하다",
      "ja": "露;純粋な、新鮮な",
      "lo": "ນ້ຳຕົກ; ສົດ, ບໍລິສຸດ",
      "th": "น้ำค้าง; บริสุทธิ์สด",
      "ms": "embun; tulen, segar"
    }
  },
  {
    "character": "春",
    "pinyin": "chūn",
    "meaning": "Spring; vitality, youth",
    "categories": [
      "nature"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "Primavera; vitalidad, juventud",
      "pt-BR": "Primavera; vitalidade, juventude",
      "de": "Frühling; Vitalität, Jugend",
      "fr": "Printemps; vitalité, jeunesse",
      "ru": "Весна; жизненная сила, молодость",
      "ko": "봄; 활력, 젊음",
      "ja": "春;活力、若さ",
      "lo": "ພາກຮຽນ spring; ຄວາມແຂງແຮງ, ໄວຫນຸ່ມ",
      "th": "ฤดูใบไม้ผลิ; ความมีชีวิตชีวา ความเยาว์วัย",
      "ms": "Musim bunga; kecergasan, belia"
    }
  },
  {
    "character": "晨",
    "pinyin": "chén",
    "meaning": "Morning, dawn",
    "categories": [
      "nature"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "mañana, amanecer",
      "pt-BR": "Manhã, amanhecer",
      "de": "Morgen, Morgendämmerung",
      "fr": "Matin, aube",
      "ru": "Утро, рассвет",
      "ko": "아침, 새벽",
      "ja": "朝、夜明け",
      "lo": "ເຊົ້າ, ອາລຸນ",
      "th": "เช้ารุ่งอรุณ",
      "ms": "Pagi, subuh"
    }
  },
  {
    "character": "旭",
    "pinyin": "xù",
    "meaning": "Rising sun, radiant dawn",
    "categories": [
      "nature",
      "strength"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Sol naciente, amanecer radiante",
      "pt-BR": "Sol nascente, amanhecer radiante",
      "de": "Aufgehende Sonne, strahlende Morgendämmerung",
      "fr": "Soleil levant, aube radieuse",
      "ru": "Восходящее солнце, лучистый рассвет",
      "ko": "떠오르는 태양, 빛나는 새벽",
      "ja": "昇る太陽、輝く夜明け",
      "lo": "ແສງ​ຕາ​ເວັນ​ຂຶ້ນ​, ອາ​ລຸນ radiant​",
      "th": "พระอาทิตย์ขึ้นรุ่งอรุณที่สดใส",
      "ms": "Matahari terbit, fajar yang bercahaya"
    }
  },
  {
    "character": "福",
    "pinyin": "fú",
    "meaning": "Blessing, fortune, happiness",
    "categories": [
      "fortune"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Bendición, fortuna, felicidad.",
      "pt-BR": "Bênção, fortuna, felicidade",
      "de": "Segen, Glück, Glück",
      "fr": "Bénédiction, fortune, bonheur",
      "ru": "Благословение, удача, счастье",
      "ko": "축복, 행운, 행복",
      "ja": "祝福、幸運、幸福",
      "lo": "ພອນ, ໂຊກ, ຄວາມສຸກ",
      "th": "อวยพร โชคลาภ ความสุข",
      "ms": "Keberkatan, rezeki, kebahagiaan"
    }
  },
  {
    "character": "瑞",
    "pinyin": "ruì",
    "meaning": "Auspicious, lucky omen",
    "categories": [
      "fortune"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Presagio auspicioso y afortunado",
      "pt-BR": "Presságio auspicioso e de sorte",
      "de": "Ein glückverheißendes, glückliches Omen",
      "fr": "Présage de bon augure et chanceux",
      "ru": "Благоприятное, счастливое предзнаменование",
      "ko": "길조, 행운의 징조",
      "ja": "縁起の良い、幸運の前兆",
      "lo": "ໂຊກ​ດີ, ໂຊກ​ດີ",
      "th": "ฤกษ์งามยามดี",
      "ms": "Bertuah, petanda bertuah"
    }
  },
  {
    "character": "祥",
    "pinyin": "xiáng",
    "meaning": "Auspicious, propitious",
    "categories": [
      "fortune",
      "harmony"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Auspicioso, propicio",
      "pt-BR": "Auspicioso, propício",
      "de": "Verheißungsvoll, günstig",
      "fr": "De bon augure, propice",
      "ru": "Благоприятный, благоприятный",
      "ko": "상서로운, 길한",
      "ja": "縁起の良い、縁起の良い",
      "lo": "ເປັນກຽດ, ມີກຽດ",
      "th": "เป็นมงคล เป็นสิริมงคล",
      "ms": "Bertuah, menguntungkan"
    }
  },
  {
    "character": "庆",
    "pinyin": "qìng",
    "meaning": "Celebration, felicity",
    "categories": [
      "fortune"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Celebración, felicidad",
      "pt-BR": "Celebração, felicidade",
      "de": "Feier, Glückseligkeit",
      "fr": "Fête, félicité",
      "ru": "Праздник, счастье",
      "ko": "축하, 행복",
      "ja": "お祝い、幸福",
      "lo": "ສະເຫຼີມສະຫຼອງ, felicity",
      "th": "การเฉลิมฉลองความสุข",
      "ms": "Perayaan, kegembiraan"
    }
  },
  {
    "character": "安",
    "pinyin": "ān",
    "meaning": "Peaceful, safe, tranquil",
    "categories": [
      "fortune",
      "harmony"
    ],
    "gender": "neutral",
    "element": "earth",
    "meanings": {
      "es": "Pacífico, seguro, tranquilo",
      "pt-BR": "Pacífico, seguro, tranquilo",
      "de": "Friedlich, sicher, ruhig",
      "fr": "Paisible, sûr, tranquille",
      "ru": "Мирный, безопасный, спокойный",
      "ko": "평화롭고, 안전하고, 고요한",
      "ja": "平和、安全、静か",
      "lo": "ສະຫງົບ, ປອດໄພ, ສະຫງົບ",
      "th": "สงบ ปลอดภัย เงียบสงบ",
      "ms": "Aman, aman, tenang"
    }
  },
  {
    "character": "康",
    "pinyin": "kāng",
    "meaning": "Healthy, abundant, prosperous",
    "categories": [
      "fortune",
      "strength"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Saludable, abundante, próspero",
      "pt-BR": "Saudável, abundante, próspero",
      "de": "Gesund, reichlich, wohlhabend",
      "fr": "Sain, abondant, prospère",
      "ru": "Здоровый, богатый, процветающий",
      "ko": "건강하고, 풍요롭고, 번영하는",
      "ja": "健康、豊か、豊か",
      "lo": "ສຸຂະພາບແຂງແຮງ, ອຸດົມສົມບູນ, ຮັ່ງມີ",
      "th": "สุขภาพแข็งแรง อุดมสมบูรณ์ เจริญรุ่งเรือง",
      "ms": "Sihat, melimpah ruah, sejahtera"
    }
  },
  {
    "character": "宁",
    "pinyin": "níng",
    "meaning": "Peaceful, serene, calm",
    "categories": [
      "fortune",
      "harmony"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Pacífico, sereno, tranquilo",
      "pt-BR": "Pacífica, serena, calma",
      "de": "Friedlich, gelassen, ruhig",
      "fr": "Paisible, serein, calme",
      "ru": "Мирный, безмятежный, спокойный",
      "ko": "평화로운, 고요한, 차분한",
      "ja": "平和、穏やか、穏やか",
      "lo": "ສະຫງົບ, ສະຫງົບ, ສະຫງົບ",
      "th": "สงบ ร่มเย็น สงบ",
      "ms": "Damai, tenang, tenang"
    }
  },
  {
    "character": "禄",
    "pinyin": "lù",
    "meaning": "Official salary; prosperity",
    "categories": [
      "fortune"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Salario oficial; prosperidad",
      "pt-BR": "Salário oficial; prosperidade",
      "de": "Offizielles Gehalt; Wohlstand",
      "fr": "Salaire officiel ; prospérité",
      "ru": "Официальная зарплата; процветание",
      "ko": "공식 급여; 번영",
      "ja": "公的な給与;繁栄",
      "lo": "ເງິນເດືອນທາງການ; ຄວາມຈະເລີນຮຸ່ງເຮືອງ",
      "th": "เงินเดือนอย่างเป็นทางการ ความเจริญรุ่งเรือง",
      "ms": "Gaji rasmi; kemakmuran"
    }
  },
  {
    "character": "寿",
    "pinyin": "shòu",
    "meaning": "Longevity, long life",
    "categories": [
      "fortune"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Longevidad, larga vida",
      "pt-BR": "Longevidade, longa vida",
      "de": "Langlebigkeit, langes Leben",
      "fr": "Longévité, longue vie",
      "ru": "Долголетие, долгая жизнь",
      "ko": "장수, 장수",
      "ja": "長寿、長寿",
      "lo": "ອາຍຸຍືນ, ອາຍຸຍືນ",
      "th": "อายุยืนยาวอายุยืนยาว",
      "ms": "Panjang umur, panjang umur"
    }
  },
  {
    "character": "嘉",
    "pinyin": "jiā",
    "meaning": "Excellent, auspicious, fine",
    "categories": [
      "fortune",
      "virtue"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "Excelente, auspicioso, bien.",
      "pt-BR": "Excelente, auspicioso, ótimo",
      "de": "Ausgezeichnet, verheißungsvoll, gut",
      "fr": "Excellent, de bon augure, bien",
      "ru": "Отлично, благоприятно, прекрасно",
      "ko": "훌륭하다, 상서롭다, 훌륭하다",
      "ja": "素晴らしい、縁起の良い、素晴らしい",
      "lo": "ດີເລີດ, ໂຊກດີ, ດີ",
      "th": "สุดยอด ฤกษ์งามยามดี",
      "ms": "Cemerlang, bertuah, baik"
    }
  },
  {
    "character": "盛",
    "pinyin": "shèng",
    "meaning": "Flourishing, abundant, grand",
    "categories": [
      "fortune",
      "strength"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Floreciente, abundante, grandiosa.",
      "pt-BR": "Florescente, abundante, grandioso",
      "de": "Blühend, üppig, großartig",
      "fr": "Florissant, abondant, grandiose",
      "ru": "Цветущий, обильный, грандиозный",
      "ko": "번성하는, 풍요로운, 웅장한",
      "ja": "繁栄、豊か、壮大",
      "lo": "ຈະເລີນຮຸ່ງເຮືອງ, ອຸດົມສົມບູນ, ຍິ່ງໃຫຍ່",
      "th": "เจริญรุ่งเรือง, อุดมสมบูรณ์, ใหญ่โต",
      "ms": "Berkembang, melimpah, megah"
    }
  },
  {
    "character": "昌",
    "pinyin": "chāng",
    "meaning": "Prosperous, flourishing",
    "categories": [
      "fortune"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Próspero, floreciente",
      "pt-BR": "Próspero, florescente",
      "de": "Wohlhabend, blühend",
      "fr": "Prospère, florissant",
      "ru": "Процветающий, процветающий",
      "ko": "번영하다, 번성하다",
      "ja": "繁栄、繁栄",
      "lo": "ຈະເລີນຮຸ່ງເຮືອງ, ຈະເລີນຮຸ່ງເຮືອງ",
      "th": "รุ่งเรืองเฟื่องฟู",
      "ms": "Sejahtera, berkembang"
    }
  },
  {
    "character": "裕",
    "pinyin": "yù",
    "meaning": "Abundant, wealthy, ample",
    "categories": [
      "fortune"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Abundante, rico, amplio",
      "pt-BR": "Abundante, rico, amplo",
      "de": "Reichlich, wohlhabend, reichlich",
      "fr": "Abondant, riche, ample",
      "ru": "Обильный, богатый, обильный",
      "ko": "풍부하다, 풍부하다, 넉넉하다",
      "ja": "豊かな、裕福な、豊かな",
      "lo": "ອຸດົມສົມບູນ, ຮັ່ງມີ, ອຸດົມສົມບູນ",
      "th": "อุดมสมบูรณ์ มั่งคั่ง เหลือเฟือ",
      "ms": "Melimpah ruah, kaya, melimpah ruah"
    }
  },
  {
    "character": "恩",
    "pinyin": "ēn",
    "meaning": "Grace, kindness, favor",
    "categories": [
      "fortune",
      "virtue"
    ],
    "gender": "neutral",
    "element": "earth",
    "meanings": {
      "es": "Gracia, bondad, favor.",
      "pt-BR": "Graça, bondade, favor",
      "de": "Gnade, Freundlichkeit, Gunst",
      "fr": "Grâce, gentillesse, faveur",
      "ru": "Милость, доброта, благосклонность",
      "ko": "은혜, 친절, 호의",
      "ja": "恵み、優しさ、恩恵",
      "lo": "ພຣະຄຸນ, ຄວາມເມດຕາ, ຄວາມໂປດປານ",
      "th": "พระคุณ ความกรุณา ความโปรดปราน",
      "ms": "Rahmat, kebaikan, nikmat"
    }
  },
  {
    "character": "熙",
    "pinyin": "xī",
    "meaning": "Prosperous, splendid, radiant",
    "categories": [
      "fortune",
      "beauty"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Próspero, espléndido, radiante",
      "pt-BR": "Próspero, esplêndido, radiante",
      "de": "Wohlhabend, prächtig, strahlend",
      "fr": "Prospère, splendide, radieux",
      "ru": "Процветающий, великолепный, сияющий",
      "ko": "번영하는, 찬란한, 빛나는",
      "ja": "繁栄、華麗、輝かしい",
      "lo": "ຈະເລີນຮຸ່ງເຮືອງ, ສະຫງ່າງາມ, ຮຸ່ງເຮືອງ",
      "th": "รุ่งเรือง รุ่งเรือง รุ่งโรจน์",
      "ms": "Sejahtera, indah, berseri-seri"
    }
  },
  {
    "character": "强",
    "pinyin": "qiáng",
    "meaning": "Strong, powerful, forceful",
    "categories": [
      "strength"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Fuerte, poderoso, contundente",
      "pt-BR": "Forte, poderoso, vigoroso",
      "de": "Stark, kraftvoll, kraftvoll",
      "fr": "Fort, puissant, énergique",
      "ru": "Сильный, мощный, мощный",
      "ko": "강하다, 힘이 세다, 힘이 세다",
      "ja": "強い、力強い、力強い",
      "lo": "ແຂງແຮງ, ແຮງ, ແຮງ",
      "th": "แข็งแกร่งทรงพลังมีพลัง",
      "ms": "Kuat, kuat, kuat"
    }
  },
  {
    "character": "坚",
    "pinyin": "jiān",
    "meaning": "Firm, solid, steadfast",
    "categories": [
      "strength",
      "virtue"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Firme, sólido, firme",
      "pt-BR": "Firme, sólido, constante",
      "de": "Fest, solide, standhaft",
      "fr": "Ferme, solide, inébranlable",
      "ru": "Твёрдый, твёрдый, стойкий",
      "ko": "굳건하다, 견고하다, 확고하다",
      "ja": "しっかりした、しっかりした、しっかりした",
      "lo": "ແຂງ, ແຂງ, ໝັ້ນທ່ຽງ",
      "th": "มั่นคง มั่นคง มั่นคง",
      "ms": "Teguh, kukuh, tabah"
    }
  },
  {
    "character": "磊",
    "pinyin": "lěi",
    "meaning": "Stacked rocks; open and upright",
    "categories": [
      "strength",
      "virtue"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Rocas apiladas; abierto y erguido",
      "pt-BR": "Pedras empilhadas; aberto e vertical",
      "de": "Gestapelte Steine; offen und aufrecht",
      "fr": "Roches empilées ; ouvert et droit",
      "ru": "Сложенные камни; открытый и вертикальный",
      "ko": "쌓인 암석; 개방적이고 똑바로",
      "ja": "積み重なった岩。開いていて直立している",
      "lo": "ຫີນຊ້ອນກັນ; ເປີດແລະຕັ້ງ",
      "th": "หินซ้อน; เปิดและตั้งตรง",
      "ms": "Batu bertindan; terbuka dan tegak"
    }
  },
  {
    "character": "峰",
    "pinyin": "fēng",
    "meaning": "Peak, summit, pinnacle",
    "categories": [
      "strength",
      "nature"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Pico, cumbre, pináculo",
      "pt-BR": "Pico, cume, pináculo",
      "de": "Gipfel, Gipfel, Gipfel",
      "fr": "Sommet, sommet, sommet",
      "ru": "Пик, вершина, вершина",
      "ko": "봉우리, 정상, 정점",
      "ja": "頂上、頂上、頂点",
      "lo": "ສູງສຸດ, ສຸດຍອດ, ຈຸດສູງສຸດ",
      "th": "จุดสูงสุด, จุดสูงสุด, จุดสุดยอด",
      "ms": "Puncak, puncak, puncak"
    }
  },
  {
    "character": "伟",
    "pinyin": "wěi",
    "meaning": "Great, mighty, remarkable",
    "categories": [
      "strength"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Grande, poderoso, notable",
      "pt-BR": "Grande, poderoso, notável",
      "de": "Großartig, mächtig, bemerkenswert",
      "fr": "Grand, puissant, remarquable",
      "ru": "Великий, могучий, замечательный",
      "ko": "위대하다, 위대하다, 놀랍다",
      "ja": "偉大な、強力な、注目に値する",
      "lo": "ຍິ່ງໃຫຍ່, ຍິ່ງໃຫຍ່, ໂດດເດັ່ນ",
      "th": "ยิ่งใหญ่ ยิ่งใหญ่ น่าทึ่ง",
      "ms": "Hebat, hebat, luar biasa"
    }
  },
  {
    "character": "鹏",
    "pinyin": "péng",
    "meaning": "Mythical giant bird (roc); grand ambition",
    "categories": [
      "strength",
      "nature",
      "courage"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Pájaro gigante mítico (roc); gran ambición",
      "pt-BR": "Pássaro gigante mítico (roc); grande ambição",
      "de": "Mythischer Riesenvogel (Roc); großer Ehrgeiz",
      "fr": "Oiseau géant mythique (roc) ; grande ambition",
      "ru": "Мифическая гигантская птица (Рух); грандиозные амбиции",
      "ko": "신화 속의 거대 새(roc); 원대한 야망",
      "ja": "神話上の巨大な鳥 (ロック)。壮大な野望",
      "lo": "ນົກຍັກ mythical (roc); ຄວາມທະເຍີທະຍານທີ່ຍິ່ງໃຫຍ່",
      "th": "นกยักษ์ในตำนาน (ร็อค); ความทะเยอทะยานอันยิ่งใหญ่",
      "ms": "Burung gergasi mitos (roc); cita-cita besar"
    }
  },
  {
    "character": "铭",
    "pinyin": "míng",
    "meaning": "Inscription; to engrave, to remember",
    "categories": [
      "strength",
      "art"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Inscripción; grabar, recordar",
      "pt-BR": "Inscrição; gravar, lembrar",
      "de": "Inschrift; eingravieren, sich erinnern",
      "fr": "Inscription; graver, se souvenir",
      "ru": "Надпись; выгравировать, запомнить",
      "ko": "명; 새기다, 기억하다",
      "ja": "碑文;刻む、思い出す",
      "lo": "ຈາລຶກ; ເພື່ອ engraving, ຈື່",
      "th": "จารึก; เพื่อแกะสลักเพื่อจดจำ",
      "ms": "Prasasti; untuk mengukir, untuk mengingati"
    }
  },
  {
    "character": "钢",
    "pinyin": "gāng",
    "meaning": "Steel; unyielding",
    "categories": [
      "strength"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Acero; inflexible",
      "pt-BR": "Aço; inflexível",
      "de": "Stahl; unnachgiebig",
      "fr": "Acier; inflexible",
      "ru": "Сталь; непреклонный",
      "ko": "강철; 완고한",
      "ja": "鋼鉄;不屈の",
      "lo": "ເຫຼັກກ້າ; ບໍ່ຍອມ",
      "th": "เหล็ก; ไม่ยอม",
      "ms": "Keluli; tidak mengalah"
    }
  },
  {
    "character": "鑫",
    "pinyin": "xīn",
    "meaning": "Prosperous (triple gold); abundance",
    "categories": [
      "strength",
      "fortune"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Próspero (triple oro); abundancia",
      "pt-BR": "Próspero (triplo ouro); abundância",
      "de": "Wohlhabend (dreifaches Gold); Fülle",
      "fr": "Prospère (triple or); abondance",
      "ru": "Процветающий (тройное золото); избыток",
      "ko": "번영 (삼중 금); 풍부",
      "ja": "繁栄（トリプルゴールド）。豊富",
      "lo": "ຈະເລີນຮຸ່ງເຮືອງ (ສາມຄຳ); ຄວາມອຸດົມສົມບູນ",
      "th": "เจริญรุ่งเรือง (ทองคำสามเท่า); ความอุดมสมบูรณ์",
      "ms": "Sejahtera (emas tiga kali ganda); kelimpahan"
    }
  },
  {
    "character": "昊",
    "pinyin": "hào",
    "meaning": "Vast sky, immense heaven",
    "categories": [
      "strength",
      "nature"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Cielo vasto, cielo inmenso",
      "pt-BR": "Vasto céu, imenso céu",
      "de": "Riesiger Himmel, riesiger Himmel",
      "fr": "Vaste ciel, ciel immense",
      "ru": "Огромное небо, огромный рай",
      "ko": "광대한 하늘, 광대한 천국",
      "ja": "広大な空、広大な天国",
      "lo": "ທ້ອງຟ້າອັນກວ້າງໃຫຍ່, ສະຫວັນອັນມະຫາສານ",
      "th": "ท้องฟ้าอันกว้างใหญ่ สวรรค์อันกว้างใหญ่",
      "ms": "Langit yang luas, syurga yang luas"
    }
  },
  {
    "character": "宇",
    "pinyin": "yǔ",
    "meaning": "Universe, cosmos, space",
    "categories": [
      "strength",
      "nature"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Universo, cosmos, espacio.",
      "pt-BR": "Universo, cosmos, espaço",
      "de": "Universum, Kosmos, Weltraum",
      "fr": "Univers, cosmos, espace",
      "ru": "Вселенная, космос, космос",
      "ko": "우주, 우주, 우주",
      "ja": "宇宙、宇宙、宇宙",
      "lo": "ຈັກກະວານ, cosmos, ຊ່ອງ",
      "th": "จักรวาล จักรวาล อวกาศ",
      "ms": "Alam semesta, kosmos, angkasa"
    }
  },
  {
    "character": "翔",
    "pinyin": "xiáng",
    "meaning": "To soar, to fly high",
    "categories": [
      "strength",
      "nature"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Elevarse, volar alto",
      "pt-BR": "Para subir, para voar alto",
      "de": "Aufsteigen, hoch fliegen",
      "fr": "S'envoler, voler haut",
      "ru": "Взлетать, летать высоко",
      "ko": "솟아오르다, 높이 날아오르다",
      "ja": "舞い上がる、高く飛ぶ",
      "lo": "ບິນຂຶ້ນສູງ",
      "th": "ที่จะทะยานบินให้สูง",
      "ms": "Untuk melambung, untuk terbang tinggi"
    }
  },
  {
    "character": "和",
    "pinyin": "hé",
    "meaning": "Harmony, peace, gentle",
    "categories": [
      "harmony"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Armonía, paz, gentil.",
      "pt-BR": "Harmonia, paz, gentil",
      "de": "Harmonie, Frieden, sanft",
      "fr": "Harmonie, paix, douceur",
      "ru": "Гармония, мир, нежность",
      "ko": "조화, 평화, 온화함",
      "ja": "調和、平和、優しい",
      "lo": "ຄວາມສາມັກຄີ, ຄວາມສະຫງົບ, ອ່ອນໂຍນ",
      "th": "ความสามัคคีความสงบอ่อนโยน",
      "ms": "Harmoni, damai, lembut"
    }
  },
  {
    "character": "平",
    "pinyin": "píng",
    "meaning": "Flat, level, peaceful",
    "categories": [
      "harmony"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Plano, nivelado, tranquilo",
      "pt-BR": "Plano, nivelado, pacífico",
      "de": "Flach, eben, friedlich",
      "fr": "Plat, de plain-pied, au calme",
      "ru": "Ровный, ровный, тихий",
      "ko": "평평하고, 수평이고, 평화로운",
      "ja": "平坦、水平、平和",
      "lo": "ຮາບພຽງ, ລະດັບ, ສະຫງົບ",
      "th": "เรียบระดับเงียบสงบ",
      "ms": "Rata, rata, damai"
    }
  },
  {
    "character": "静",
    "pinyin": "jìng",
    "meaning": "Quiet, still, tranquil",
    "categories": [
      "harmony",
      "elegance"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Tranquilo, quieto, tranquilo",
      "pt-BR": "Calmo, quieto, tranquilo",
      "de": "Ruhig, ruhig, ruhig",
      "fr": "Calme, tranquille, tranquille",
      "ru": "Тихо, спокойно, спокойно",
      "ko": "조용하다, 고요하다, 조용하다",
      "ja": "静か、静か、平穏",
      "lo": "ງຽບ, ຍັງ, ງຽບ",
      "th": "เงียบสงบ เงียบสงบ",
      "ms": "Tenang, tenang, tenang"
    }
  },
  {
    "character": "怡",
    "pinyin": "yí",
    "meaning": "Joy, happiness, contentment",
    "categories": [
      "harmony",
      "beauty"
    ],
    "gender": "female",
    "element": "earth",
    "meanings": {
      "es": "Alegría, felicidad, satisfacción.",
      "pt-BR": "Alegria, felicidade, contentamento",
      "de": "Freude, Glück, Zufriedenheit",
      "fr": "Joie, bonheur, contentement",
      "ru": "Радость, счастье, удовлетворение",
      "ko": "기쁨, 행복, 만족",
      "ja": "喜び、幸福、満足感",
      "lo": "ຄວາມສຸກ, ຄວາມສຸກ, ຄວາມພໍໃຈ",
      "th": "ความยินดี ความสุข ความพอใจ",
      "ms": "Kegembiraan, kebahagiaan, kepuasan"
    }
  },
  {
    "character": "悦",
    "pinyin": "yuè",
    "meaning": "Pleased, delighted, joyful",
    "categories": [
      "harmony",
      "beauty"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Complacido, encantado, alegre",
      "pt-BR": "Satisfeito, encantado, alegre",
      "de": "Zufrieden, erfreut, freudig",
      "fr": "Heureux, ravi, joyeux",
      "ru": "Довольный, восторженный, радостный",
      "ko": "기쁘다, 기쁘다, 즐겁다",
      "ja": "嬉しい、嬉しい、嬉しい",
      "lo": "ຍິນດີ, ມີຄວາມສຸກ, ມີຄວາມສຸກ",
      "th": "พอใจ สุขใจ เบิกบานใจ",
      "ms": "Gembira, gembira, gembira"
    }
  },
  {
    "character": "融",
    "pinyin": "róng",
    "meaning": "To blend, to harmonize",
    "categories": [
      "harmony"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Mezclar, armonizar",
      "pt-BR": "Para misturar, para harmonizar",
      "de": "Zum Verschmelzen, zum Harmonisieren",
      "fr": "Mélanger, harmoniser",
      "ru": "Смешать, гармонизировать",
      "ko": "조화시키다, 조화시키다",
      "ja": "ブレンドする、調和させる",
      "lo": "ເພື່ອປະສົມ, ປະສົມກົມກຽວ",
      "th": "ผสมผสาน, ให้เข้ากัน",
      "ms": "Untuk menggabungkan, untuk mengharmonikan"
    }
  },
  {
    "character": "睦",
    "pinyin": "mù",
    "meaning": "Harmonious, friendly, amicable",
    "categories": [
      "harmony",
      "virtue"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Armonioso, amigable, amigable.",
      "pt-BR": "Harmonioso, amigável, amigável",
      "de": "Harmonisch, freundlich, freundschaftlich",
      "fr": "Harmonieux, amical, amical",
      "ru": "Гармоничный, дружелюбный, дружный",
      "ko": "조화로운, 우호적인, 우호적인",
      "ja": "調和のとれた、友好的、友好的",
      "lo": "ສາມັກຄີ, ເປັນມິດ, ມິດຕະພາບ",
      "th": "มีความสามัคคี เป็นกันเอง เป็นกันเอง",
      "ms": "Harmoni, mesra, mesra"
    }
  },
  {
    "character": "顺",
    "pinyin": "shùn",
    "meaning": "Smooth, favorable, obedient",
    "categories": [
      "harmony",
      "fortune"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Suave, favorable, obediente.",
      "pt-BR": "Suave, favorável, obediente",
      "de": "Geschmeidig, wohlwollend, gehorsam",
      "fr": "Doux, favorable, obéissant",
      "ru": "Ровный, приятный, послушный",
      "ko": "부드럽고 호의적이며 순종적입니다.",
      "ja": "スムーズ、好意的、従順",
      "lo": "ກ້ຽງ, ເອື້ອອໍານວຍ, ເຊື່ອຟັງ",
      "th": "ราบรื่นเป็นที่ชื่นชอบเชื่อฟัง",
      "ms": "Lancar, baik, patuh"
    }
  },
  {
    "character": "雅",
    "pinyin": "yǎ",
    "meaning": "Graceful, refined, elegant",
    "categories": [
      "harmony",
      "elegance",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Agraciado, refinado, elegante",
      "pt-BR": "Gracioso, refinado, elegante",
      "de": "Anmutig, raffiniert, elegant",
      "fr": "Gracieux, raffiné, élégant",
      "ru": "Изящный, изысканный, элегантный",
      "ko": "우아함, 세련됨, 우아함",
      "ja": "優雅、洗練、エレガント",
      "lo": "ສະຫງ່າງາມ, ຫລອມໂລຫະ, ສະຫງ່າງາມ",
      "th": "สง่างามประณีตหรูหรา",
      "ms": "Anggun, halus, elegan"
    }
  },
  {
    "character": "淑",
    "pinyin": "shū",
    "meaning": "Virtuous, gentle, kind",
    "categories": [
      "harmony",
      "virtue",
      "beauty"
    ],
    "gender": "female",
    "element": "water",
    "meanings": {
      "es": "Virtuoso, gentil, amable.",
      "pt-BR": "Virtuoso, gentil, gentil",
      "de": "Tugendhaft, sanft, freundlich",
      "fr": "Vertueux, doux, gentil",
      "ru": "Добродетельный, нежный, добрый",
      "ko": "고결한, 온유한, 친절한",
      "ja": "高潔、優しい、優しい",
      "lo": "ມີຄຸນງາມຄວາມດີ, ອ່ອນໂຍນ, ໃຈດີ",
      "th": "มีคุณธรรม อ่อนโยน ใจดี",
      "ms": "Soleh, lemah lembut, baik hati"
    }
  },
  {
    "character": "温",
    "pinyin": "wēn",
    "meaning": "Warm, gentle, mild",
    "categories": [
      "harmony",
      "virtue"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Cálido, gentil, suave",
      "pt-BR": "Quente, gentil, suave",
      "de": "Warm, sanft, mild",
      "fr": "Chaud, doux, doux",
      "ru": "Теплый, нежный, мягкий",
      "ko": "따뜻하다, 온화하다, 온화하다",
      "ja": "温かい、優しい、優しい",
      "lo": "ອົບອຸ່ນ, ອ່ອນໂຍນ, ອ່ອນໂຍນ",
      "th": "อบอุ่น อ่อนโยน อ่อนโยน",
      "ms": "Hangat, lembut, lembut"
    }
  },
  {
    "character": "雅",
    "pinyin": "yǎ",
    "meaning": "Elegant, refined, proper",
    "categories": [
      "elegance",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Elegante, refinado, adecuado.",
      "pt-BR": "Elegante, refinado, adequado",
      "de": "Elegant, raffiniert, ordentlich",
      "fr": "Élégant, raffiné, convenable",
      "ru": "Элегантный, изысканный, правильный",
      "ko": "우아하다, 세련되다, 적절하다",
      "ja": "エレガント、洗練された、きちんとした",
      "lo": "elegant, refined, ເຫມາະສົມ",
      "th": "สง่างาม ประณีต เหมาะสม",
      "ms": "Elegan, halus, sesuai"
    }
  },
  {
    "character": "韵",
    "pinyin": "yùn",
    "meaning": "Rhyme, charm, grace",
    "categories": [
      "elegance",
      "art"
    ],
    "gender": "female",
    "element": "earth",
    "meanings": {
      "es": "Rima, encanto, gracia.",
      "pt-BR": "Rima, charme, graça",
      "de": "Reim, Charme, Anmut",
      "fr": "Rime, charme, grâce",
      "ru": "Рифма, обаяние, грация",
      "ko": "운율, 매력, 우아함",
      "ja": "韻、魅力、優雅さ",
      "lo": "Rhyme, charm, ພຣະຄຸນ",
      "th": "สัมผัส เสน่ห์ ความสง่างาม",
      "ms": "Rima, pesona, rahmat"
    }
  },
  {
    "character": "璐",
    "pinyin": "lù",
    "meaning": "Beautiful jade, precious stone",
    "categories": [
      "elegance",
      "beauty"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Hermoso jade, piedra preciosa.",
      "pt-BR": "Belo jade, pedra preciosa",
      "de": "Wunderschöne Jade, Edelstein",
      "fr": "Beau jade, pierre précieuse",
      "ru": "Красивый нефрит, драгоценный камень",
      "ko": "아름다운 옥, 보석",
      "ja": "美しい翡翠、貴重な石",
      "lo": "jade ງາມ, ແກ້ວປະເສີດ",
      "th": "หยกสวยหินล้ำค่า",
      "ms": "Jed yang cantik, batu permata"
    }
  },
  {
    "character": "琪",
    "pinyin": "qí",
    "meaning": "Fine jade, exquisite",
    "categories": [
      "elegance",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Jade fino, exquisito.",
      "pt-BR": "Jade fino, requintado",
      "de": "Feine Jade, exquisit",
      "fr": "Jade fin, exquis",
      "ru": "Тонкий нефрит, изысканный",
      "ko": "좋은 옥, 절묘한",
      "ja": "上質な翡翠、絶妙な",
      "lo": "jade ອັນ​ດີ​ງາມ​, exquisite​",
      "th": "หยกชั้นดีประณีต",
      "ms": "Jed halus, indah"
    }
  },
  {
    "character": "珊",
    "pinyin": "shān",
    "meaning": "Coral; elegant, graceful",
    "categories": [
      "elegance",
      "nature"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Coral; elegante, gracioso",
      "pt-BR": "Coral; elegante, gracioso",
      "de": "Koralle; elegant, anmutig",
      "fr": "Corail; élégant, gracieux",
      "ru": "Коралл; элегантный, изящный",
      "ko": "산호; 우아한, 우아한",
      "ja": "コーラル;エレガントな、優雅な",
      "lo": "ປະກາລັງ; elegant, graceful",
      "th": "ปะการัง; สง่างามสง่างาม",
      "ms": "Karang; elegan, anggun"
    }
  },
  {
    "character": "琳",
    "pinyin": "lín",
    "meaning": "Beautiful jade, tinkling of jade",
    "categories": [
      "elegance",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Hermoso jade, tintineo de jade.",
      "pt-BR": "Linda jade, tilintando de jade",
      "de": "Wunderschöne Jade, das Klingen von Jade",
      "fr": "Beau jade, tintement de jade",
      "ru": "Прекрасный нефрит, звон нефрита",
      "ko": "아름다운 옥, 반짝이는 옥",
      "ja": "美しい翡翠、翡翠の音色",
      "lo": "jade ງາມ, tinkling ຂອງ jade",
      "th": "หยกสวยๆ หยกส่งเสียงกรุ๊งกริ๊ง",
      "ms": "Jed yang cantik, dentingan jed"
    }
  },
  {
    "character": "瑾",
    "pinyin": "jǐn",
    "meaning": "Fine jade; beauty of character",
    "categories": [
      "elegance",
      "virtue"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Jade fino; belleza de carácter",
      "pt-BR": "Jade fino; beleza de personagem",
      "de": "Feine Jade; Schönheit des Charakters",
      "fr": "Jade fin; beauté du caractère",
      "ru": "Прекрасный нефрит; красота характера",
      "ko": "고급 옥; 성격의 아름다움",
      "ja": "上質な翡翠。性格の美しさ",
      "lo": "ຫຸຍດີ; ຄວາມງາມຂອງລັກສະນະ",
      "th": "หยกเนื้อดี ความงามของตัวละคร",
      "ms": "jed halus; keindahan watak"
    }
  },
  {
    "character": "瑜",
    "pinyin": "yú",
    "meaning": "Fine jade; virtue, excellence",
    "categories": [
      "elegance",
      "virtue"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Jade fino; virtud, excelencia",
      "pt-BR": "Jade fino; virtude, excelência",
      "de": "Feine Jade; Tugend, Exzellenz",
      "fr": "Jade fin; vertu, excellence",
      "ru": "Прекрасный нефрит; добродетель, превосходство",
      "ko": "고급 옥; 미덕, 우수성",
      "ja": "上質な翡翠。美徳、卓越性",
      "lo": "ຫຸຍດີ; ຄຸນງາມຄວາມດີ, ເລີດ",
      "th": "หยกเนื้อดี คุณธรรมความเป็นเลิศ",
      "ms": "jed halus; kebajikan, kecemerlangan"
    }
  },
  {
    "character": "轩",
    "pinyin": "xuān",
    "meaning": "High, lofty; elegant carriage",
    "categories": [
      "elegance",
      "strength"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Alto, elevado; carro elegante",
      "pt-BR": "Alto, elevado; carruagem elegante",
      "de": "Hoch, erhaben; elegante Kutsche",
      "fr": "Haut, élevé ; voiture élégante",
      "ru": "Высокий, возвышенный; элегантная карета",
      "ko": "높고, 고상하다. 우아한 마차",
      "ja": "高く、高尚な。エレガントな馬車",
      "lo": "ສູງ, ສູງ; carriage elegant",
      "th": "สูงตระหง่าน; รถม้าที่หรูหรา",
      "ms": "Tinggi, tinggi; gerabak yang elegan"
    }
  },
  {
    "character": "逸",
    "pinyin": "yì",
    "meaning": "Carefree, leisurely, outstanding",
    "categories": [
      "elegance"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Despreocupado, pausado, excepcional.",
      "pt-BR": "Despreocupado, descontraído, excelente",
      "de": "Unbeschwert, gemächlich, hervorragend",
      "fr": "Insouciant, tranquille, exceptionnel",
      "ru": "Беззаботный, неторопливый, выдающийся",
      "ko": "여유로운, 여유로운, 뛰어난",
      "ja": "のびのび、のんびり、抜群",
      "lo": "Carefree, leisurely, ໂດດເດັ່ນ",
      "th": "ไร้กังวล สบายๆ โดดเด่น",
      "ms": "Riang, santai, cemerlang"
    }
  },
  {
    "character": "涵",
    "pinyin": "hán",
    "meaning": "To contain, inclusive, cultured",
    "categories": [
      "elegance",
      "wisdom"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Contener, inclusivo, culto.",
      "pt-BR": "Para conter, inclusivo, culto",
      "de": "Eindämmen, inklusiv, kultiviert",
      "fr": "Contenir, inclusif, cultivé",
      "ru": "Содержать инклюзивные, культурные",
      "ko": "포함하다, 포용하다, 교양하다",
      "ja": "包含し、包括的で、文化的であること",
      "lo": "ເພື່ອບັນຈຸ, ລວມທັງ, ວັດທະນະທໍາ",
      "th": "เพื่อบรรจุรวมเพาะเลี้ยง",
      "ms": "Untuk mengandungi, inklusif, berbudaya"
    }
  },
  {
    "character": "玥",
    "pinyin": "yuè",
    "meaning": "Mythical pearl held by the moon",
    "categories": [
      "elegance",
      "beauty"
    ],
    "gender": "female",
    "element": "earth",
    "meanings": {
      "es": "Perla mítica sostenida por la luna",
      "pt-BR": "Pérola mítica segurada pela lua",
      "de": "Mythische Perle, die vom Mond gehalten wird",
      "fr": "Perle mythique tenue par la lune",
      "ru": "Мифическая жемчужина, которую держит луна",
      "ko": "달이 품고 있는 신화의 진주",
      "ja": "月が抱く幻の真珠",
      "lo": "pearl mythical ຖືໂດຍວົງເດືອນ",
      "th": "ไข่มุกในตำนานที่ถือโดยดวงจันทร์",
      "ms": "Mutiara mitos yang dipegang oleh bulan"
    }
  },
  {
    "character": "珩",
    "pinyin": "héng",
    "meaning": "Top jade of a ceremonial pendant",
    "categories": [
      "elegance"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Jade superior de un colgante ceremonial",
      "pt-BR": "Jade superior de pingente cerimonial",
      "de": "Top-Jade eines zeremoniellen Anhängers",
      "fr": "Top jade d'un pendentif de cérémonie",
      "ru": "Верх нефрита церемониального кулона",
      "ko": "의례용 펜던트의 윗옥",
      "ja": "儀式用ペンダントの上部の翡翠",
      "lo": "ເຄື່ອງປະດັບຍອດຮິດຂອງພິທີການ",
      "th": "หยกชั้นนำของจี้พระราชพิธี",
      "ms": "Jed atas loket upacara"
    }
  },
  {
    "character": "瀚",
    "pinyin": "hàn",
    "meaning": "Vast, boundless (like desert or sea)",
    "categories": [
      "elegance",
      "nature"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Vasto, ilimitado (como el desierto o el mar)",
      "pt-BR": "Vasto, ilimitado (como deserto ou mar)",
      "de": "Riesig, grenzenlos (wie Wüste oder Meer)",
      "fr": "Vaste, sans limites (comme le désert ou la mer)",
      "ru": "Огромный, безграничный (как пустыня или море)",
      "ko": "광활하고 무한하다(사막이나 바다처럼)",
      "ja": "広大で無限（砂漠や海のように）",
      "lo": "ກວ້າງໃຫຍ່, ບໍ່ມີຂອບເຂດ (ເຊັ່ນທະເລຊາຍ ຫຼືທະເລ)",
      "th": "กว้างใหญ่ไร้ขอบเขต (เช่น ทะเลทรายหรือทะเล)",
      "ms": "Luas, tidak terbatas (seperti padang pasir atau laut)"
    }
  },
  {
    "character": "德",
    "pinyin": "dé",
    "meaning": "Virtue, morality, ethics",
    "categories": [
      "virtue"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Virtud, moralidad, ética.",
      "pt-BR": "Virtude, moralidade, ética",
      "de": "Tugend, Moral, Ethik",
      "fr": "Vertu, moralité, éthique",
      "ru": "Добродетель, мораль, этика",
      "ko": "미덕, 도덕, 윤리",
      "ja": "徳、道徳、倫理",
      "lo": "ຄຸນງາມຄວາມດີ, ສົມບັດສິນ, ຈັນຍາບັນ",
      "th": "คุณธรรม ศีลธรรม จริยธรรม",
      "ms": "Kebajikan, akhlak, etika"
    }
  },
  {
    "character": "仁",
    "pinyin": "rén",
    "meaning": "Benevolence, kindness, humanity",
    "categories": [
      "virtue"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Benevolencia, bondad, humanidad.",
      "pt-BR": "Benevolência, bondade, humanidade",
      "de": "Wohlwollen, Freundlichkeit, Menschlichkeit",
      "fr": "Bienveillance, gentillesse, humanité",
      "ru": "Доброжелательность, доброта, человечность",
      "ko": "자비, 친절, 인류애",
      "ja": "慈悲、優しさ、人間性",
      "lo": "ຄວາມເມດຕາ, ຄວາມເມດຕາ, ມະນຸດ",
      "th": "ความเมตตากรุณาความเมตตามนุษยชาติ",
      "ms": "Kebajikan, kebaikan, kemanusiaan"
    }
  },
  {
    "character": "义",
    "pinyin": "yì",
    "meaning": "Righteousness, justice, loyalty",
    "categories": [
      "virtue",
      "courage"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Rectitud, justicia, lealtad.",
      "pt-BR": "Retidão, justiça, lealdade",
      "de": "Gerechtigkeit, Gerechtigkeit, Loyalität",
      "fr": "Droiture, justice, loyauté",
      "ru": "Праведность, справедливость, верность",
      "ko": "정의, 정의, 충성",
      "ja": "義、正義、忠誠",
      "lo": "ຄວາມຊອບທໍາ, ຄວາມຍຸດຕິທໍາ, ຄວາມສັດຊື່",
      "th": "ความชอบธรรม ความยุติธรรม ความภักดี",
      "ms": "Kebenaran, keadilan, kesetiaan"
    }
  },
  {
    "character": "礼",
    "pinyin": "lǐ",
    "meaning": "Propriety, rites, manners",
    "categories": [
      "virtue"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Propiedad, ritos, modales.",
      "pt-BR": "Propriedade, ritos, maneiras",
      "de": "Anstand, Riten, Manieren",
      "fr": "Bien-fondé, rites, manières",
      "ru": "Приличия, обряды, манеры",
      "ko": "예의, 의례, 매너",
      "ja": "礼儀・礼儀・作法",
      "lo": "ກຽດຕິຍົດ, ພິທີການ, ລັກສະນະ",
      "th": "ความเหมาะสม พิธีกรรม มารยาท",
      "ms": "Kewajaran, upacara, adab"
    }
  },
  {
    "character": "信",
    "pinyin": "xìn",
    "meaning": "Trust, faith, sincerity",
    "categories": [
      "virtue"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Confianza, fe, sinceridad.",
      "pt-BR": "Confiança, fé, sinceridade",
      "de": "Vertrauen, Glaube, Aufrichtigkeit",
      "fr": "Confiance, foi, sincérité",
      "ru": "Доверие, вера, искренность",
      "ko": "신뢰, 믿음, 성실",
      "ja": "信頼、信念、誠実さ",
      "lo": "ຄວາມໄວ້ວາງໃຈ, ສັດທາ, ຄວາມຈິງໃຈ",
      "th": "ความไว้วางใจ ความศรัทธา ความจริงใจ",
      "ms": "Amanah, keimanan, keikhlasan"
    }
  },
  {
    "character": "诚",
    "pinyin": "chéng",
    "meaning": "Sincere, honest, truthful",
    "categories": [
      "virtue"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Sincero, honesto, veraz",
      "pt-BR": "Sincero, honesto, verdadeiro",
      "de": "Aufrichtig, ehrlich, wahrhaftig",
      "fr": "Sincère, honnête, véridique",
      "ru": "Искренне, честно, правдиво",
      "ko": "성실하다, 정직하다, 진실하다",
      "ja": "誠実、正直、誠実",
      "lo": "ຈິງໃຈ, ຊື່ສັດ, ຈິງໃຈ",
      "th": "จริงใจ ซื่อสัตย์ จริงใจ",
      "ms": "Ikhlas, jujur, jujur"
    }
  },
  {
    "character": "孝",
    "pinyin": "xiào",
    "meaning": "Filial piety, devotion to parents",
    "categories": [
      "virtue"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Piedad filial, devoción a los padres.",
      "pt-BR": "Piedade filial, devoção aos pais",
      "de": "Kindliche Frömmigkeit, Hingabe an die Eltern",
      "fr": "Piété filiale, dévotion aux parents",
      "ru": "Сыновняя почтительность, преданность родителям.",
      "ko": "효도, 부모에 대한 헌신",
      "ja": "親孝行、親への献身",
      "lo": "ການ​ອຸທິດ​ຕົນ​ໃຫ້​ແກ່​ພໍ່​ແມ່",
      "th": "กตัญญูกตเวที ความกตัญญูกตเวทีต่อพ่อแม่",
      "ms": "Kebaktian anak, berbakti kepada ibu bapa"
    }
  },
  {
    "character": "忠",
    "pinyin": "zhōng",
    "meaning": "Loyal, faithful, devoted",
    "categories": [
      "virtue",
      "courage"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Leal, fiel, devoto",
      "pt-BR": "Leal, fiel, dedicado",
      "de": "Loyal, treu, hingebungsvoll",
      "fr": "Loyal, fidèle, dévoué",
      "ru": "Верный, верный, преданный",
      "ko": "충실한, 신실한, 헌신적인",
      "ja": "忠実、忠実、献身的",
      "lo": "ຊື່ສັດ, ຊື່ສັດ, ອຸທິດຕົນ",
      "th": "ซื่อสัตย์ซื่อสัตย์ทุ่มเท",
      "ms": "Setia, setia, berbakti"
    }
  },
  {
    "character": "善",
    "pinyin": "shàn",
    "meaning": "Good, kind, virtuous",
    "categories": [
      "virtue"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Bueno, amable, virtuoso.",
      "pt-BR": "Bom, gentil, virtuoso",
      "de": "Gut, freundlich, tugendhaft",
      "fr": "Bon, gentil, vertueux",
      "ru": "Хороший, добрый, добродетельный",
      "ko": "착하다, 친절하다, 유덕하다",
      "ja": "善良、親切、高潔",
      "lo": "ດີ, ໃຈດີ, ມີຄຸນນະທໍາ",
      "th": "ดีมีน้ำใจมีคุณธรรม",
      "ms": "Baik, baik, berakhlak mulia"
    }
  },
  {
    "character": "贤",
    "pinyin": "xián",
    "meaning": "Worthy, virtuous, talented",
    "categories": [
      "virtue",
      "wisdom"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "Digno, virtuoso, talentoso.",
      "pt-BR": "Digno, virtuoso, talentoso",
      "de": "Würdig, tugendhaft, talentiert",
      "fr": "Digne, vertueux, talentueux",
      "ru": "Достойный, добродетельный, талантливый",
      "ko": "합당한, 고결한, 재능 있는",
      "ja": "価値があり、高潔で、才能がある",
      "lo": "ມີຄ່າຄວນ, ມີຄຸນນະທໍາ, ມີພອນສະຫວັນ",
      "th": "มีคุณค่า มีคุณธรรม มีความสามารถ",
      "ms": "Layak, berakhlak mulia, berbakat"
    }
  },
  {
    "character": "廉",
    "pinyin": "lián",
    "meaning": "Honest, incorruptible, clean",
    "categories": [
      "virtue"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Honesto, incorruptible, limpio.",
      "pt-BR": "Honesto, incorruptível, limpo",
      "de": "Ehrlich, unbestechlich, sauber",
      "fr": "Honnête, incorruptible, propre",
      "ru": "Честный, неподкупный, чистый",
      "ko": "정직하고, 부패하지 않으며, 깨끗하다",
      "ja": "正直、汚れのない、清らかな",
      "lo": "ຊື່ສັດ, ຂາດເຂີນ, ສະອາດ",
      "th": "ซื่อสัตย์ ไม่เสื่อมคลาย สะอาด",
      "ms": "Jujur, tidak rosak, bersih"
    }
  },
  {
    "character": "谦",
    "pinyin": "qiān",
    "meaning": "Humble, modest, unassuming",
    "categories": [
      "virtue",
      "harmony"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "Humilde, modesto, sin pretensiones",
      "pt-BR": "Humilde, modesto, modesto",
      "de": "Bescheiden, bescheiden, bescheiden",
      "fr": "Humble, modeste, sans prétention",
      "ru": "Скромный, скромный, непритязательный",
      "ko": "겸손하다, 겸손하다, 겸손하다",
      "ja": "謙虚、謙虚、控えめ",
      "lo": "ຖ່ອມຕົວ, ຖ່ອມຕົວ, ບໍ່ສົມກຽດ",
      "th": "ถ่อมตัว, เจียมเนื้อเจียมตัว, ไม่อวดดี",
      "ms": "Rendah hati, sederhana, bersahaja"
    }
  },
  {
    "character": "慈",
    "pinyin": "cí",
    "meaning": "Kind, compassionate, loving",
    "categories": [
      "virtue"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Amable, compasivo, cariñoso",
      "pt-BR": "Gentil, compassivo, amoroso",
      "de": "Freundlich, mitfühlend, liebevoll",
      "fr": "Gentil, compatissant, aimant",
      "ru": "Добрый, сострадательный, любящий",
      "ko": "친절하고, 동정심 많고, 사랑이 많은",
      "ja": "親切、思いやり、愛情深い",
      "lo": "ເມດຕາ, ເມດຕາ, ຮັກແພງ",
      "th": "ใจดี,เห็นอกเห็นใจ,รัก",
      "ms": "Baik hati, penyayang, penyayang"
    }
  },
  {
    "character": "洁",
    "pinyin": "jié",
    "meaning": "Clean, pure, spotless",
    "categories": [
      "virtue",
      "beauty"
    ],
    "gender": "female",
    "element": "water",
    "meanings": {
      "es": "Limpio, puro, impecable",
      "pt-BR": "Limpo, puro, impecável",
      "de": "Sauber, rein, makellos",
      "fr": "Propre, pur, impeccable",
      "ru": "Чистый, чистый, безупречный",
      "ko": "깨끗하고, 순수하고, 흠집 하나 없이",
      "ja": "清潔、純粋、汚れひとつない",
      "lo": "ສະອາດ, ບໍລິສຸດ, ບໍ່ມີຈຸດດ່າງດຳ",
      "th": "สะอาด บริสุทธิ์ ไร้ที่ติ",
      "ms": "Bersih, suci, bersih"
    }
  },
  {
    "character": "琴",
    "pinyin": "qín",
    "meaning": "Zither, stringed instrument",
    "categories": [
      "art",
      "elegance"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Cítara, instrumento de cuerda",
      "pt-BR": "Cítara, instrumento de cordas",
      "de": "Zither, Saiteninstrument",
      "fr": "Cithare, instrument à cordes",
      "ru": "Цитра, струнный инструмент",
      "ko": "치터, 현악기",
      "ja": "ツィター、弦楽器",
      "lo": "Zither, ເຄື່ອງດົນຕີສາຍ",
      "th": "จะเข้, เครื่องสาย",
      "ms": "Sitar, alat muzik bertali"
    }
  },
  {
    "character": "书",
    "pinyin": "shū",
    "meaning": "Book, calligraphy, writing",
    "categories": [
      "art",
      "wisdom"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Libro, caligrafía, escritura.",
      "pt-BR": "Livro, caligrafia, escrita",
      "de": "Buch, Kalligraphie, Schreiben",
      "fr": "Livre, calligraphie, écriture",
      "ru": "Книга, каллиграфия, письмо",
      "ko": "책, 서예, 글쓰기",
      "ja": "本、書道、執筆",
      "lo": "ປື້ມ​ບັນ​ທຶກ​, calligraphy​, ການ​ຂຽນ​",
      "th": "หนังสือ การประดิษฐ์ตัวอักษร การเขียน",
      "ms": "Buku, kaligrafi, tulisan"
    }
  },
  {
    "character": "画",
    "pinyin": "huà",
    "meaning": "Painting, drawing, picture",
    "categories": [
      "art"
    ],
    "gender": "neutral",
    "element": "earth",
    "meanings": {
      "es": "Pintura, dibujo, imagen.",
      "pt-BR": "Pintura, desenho, imagem",
      "de": "Malen, Zeichnen, Bild",
      "fr": "Peinture, dessin, image",
      "ru": "Живопись, рисунок, картина",
      "ko": "그림, 그림, 그림",
      "ja": "絵を描く、絵を描く、絵を描く",
      "lo": "ການແຕ້ມຮູບ, ຮູບແຕ້ມ, ຮູບ",
      "th": "จิตรกรรม การวาดภาพ รูปภาพ",
      "ms": "Lukisan, lukisan, gambar"
    }
  },
  {
    "character": "诗",
    "pinyin": "shī",
    "meaning": "Poetry, verse, poem",
    "categories": [
      "art",
      "elegance"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Poesía, verso, poema.",
      "pt-BR": "Poesia, verso, poema",
      "de": "Poesie, Vers, Gedicht",
      "fr": "Poésie, vers, poème",
      "ru": "Поэзия, стих, поэма",
      "ko": "시, 운문, 시",
      "ja": "詩、詩、詩",
      "lo": "ບົດກະວີ, ບົດ, ບົດກະວີ",
      "th": "กวีนิพนธ์ กลอน บทกวี",
      "ms": "Puisi, pantun, pantun"
    }
  },
  {
    "character": "墨",
    "pinyin": "mò",
    "meaning": "Ink; learning, literature",
    "categories": [
      "art",
      "wisdom"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Tinta; aprendizaje, literatura",
      "pt-BR": "Tinta; aprendizagem, literatura",
      "de": "Tinte; Lernen, Literatur",
      "fr": "Encre; apprentissage, littérature",
      "ru": "Чернила; учеба, литература",
      "ko": "잉크; 학습, 문학",
      "ja": "インク;学習、文学",
      "lo": "ຫມຶກ; ການຮຽນຮູ້, ວັນນະຄະດີ",
      "th": "หมึก; การเรียนรู้วรรณกรรม",
      "ms": "Dakwat; pembelajaran, sastera"
    }
  },
  {
    "character": "歌",
    "pinyin": "gē",
    "meaning": "Song, singing, chant",
    "categories": [
      "art"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Canción, canto, canto.",
      "pt-BR": "Cantar, cantar, cantar",
      "de": "Lied, Gesang, Gesang",
      "fr": "Chanson, chant, chant",
      "ru": "Песня, пение, пение",
      "ko": "노래, 노래, 성가",
      "ja": "歌、歌、詠唱",
      "lo": "ເພງ, ຮ້ອງ, ຮ້ອງ",
      "th": "ร้องเพลง, ร้องเพลง",
      "ms": "Lagu, nyanyian, nyanyian"
    }
  },
  {
    "character": "舞",
    "pinyin": "wǔ",
    "meaning": "Dance, dancing",
    "categories": [
      "art",
      "beauty"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "bailar, bailar",
      "pt-BR": "Dançar, dançar",
      "de": "Tanzen, tanzen",
      "fr": "Danser, danser",
      "ru": "Танец, танцы",
      "ko": "춤을 춰, 춤을 춰",
      "ja": "ダンス、ダンス",
      "lo": "ເຕັ້ນ, ເຕັ້ນລໍາ",
      "th": "เต้นรำเต้นรำ",
      "ms": "Menari, menari"
    }
  },
  {
    "character": "翰",
    "pinyin": "hàn",
    "meaning": "Writing brush; literary talent",
    "categories": [
      "art",
      "wisdom"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Pincel de escritura; talento literario",
      "pt-BR": "Pincel para escrever; talento literário",
      "de": "Schreibpinsel; literarisches Talent",
      "fr": "Pinceau d'écriture ; talent littéraire",
      "ru": "Кисть для письма; литературный талант",
      "ko": "붓; 문학적 재능",
      "ja": "筆;文才",
      "lo": "ແປງຂຽນ; ພອນສະຫວັນທາງດ້ານວັນນະຄະດີ",
      "th": "แปรงเขียน; ความสามารถทางวรรณกรรม",
      "ms": "Berus menulis; bakat sastera"
    }
  },
  {
    "character": "章",
    "pinyin": "zhāng",
    "meaning": "Chapter, composition, pattern",
    "categories": [
      "art"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Capítulo, composición, patrón.",
      "pt-BR": "Capítulo, composição, padrão",
      "de": "Kapitel, Komposition, Muster",
      "fr": "Chapitre, composition, motif",
      "ru": "Глава, композиция, узор",
      "ko": "장, 구성, 패턴",
      "ja": "章、構成、絵柄",
      "lo": "ບົດ, ອົງປະກອບ, ຮູບແບບ",
      "th": "บท องค์ประกอบ รูปแบบ",
      "ms": "Bab, gubahan, corak"
    }
  },
  {
    "character": "才",
    "pinyin": "cái",
    "meaning": "Talent, ability, just now",
    "categories": [
      "art",
      "wisdom"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Talento, habilidad, justo ahora.",
      "pt-BR": "Talento, habilidade, agora mesmo",
      "de": "Talent, Können, gerade jetzt",
      "fr": "Talent, capacité, tout à l'heure",
      "ru": "Талант, способности, только что",
      "ko": "재능, 능력, 지금 당장",
      "ja": "才能、能力、今だけ",
      "lo": "ພອນສະຫວັນ, ຄວາມສາມາດ, ພຽງແຕ່ໃນປັດຈຸບັນ",
      "th": "พรสวรรค์ ความสามารถ แค่ตอนนี้",
      "ms": "Bakat, kebolehan, tadi"
    }
  },
  {
    "character": "艺",
    "pinyin": "yì",
    "meaning": "Art, skill, craft",
    "categories": [
      "art"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "Arte, habilidad, artesanía.",
      "pt-BR": "Arte, habilidade, artesanato",
      "de": "Kunst, Können, Handwerk",
      "fr": "Art, compétence, artisanat",
      "ru": "Искусство, мастерство, ремесло",
      "ko": "예술, 기술, 공예",
      "ja": "芸術、技能、工芸",
      "lo": "ສິລະປະ, ທັກສະ, ຫັດຖະກໍາ",
      "th": "ศิลปะ ทักษะ งานฝีมือ",
      "ms": "Seni, kemahiran, kraf"
    }
  },
  {
    "character": "典",
    "pinyin": "diǎn",
    "meaning": "Classic, canon, ceremony",
    "categories": [
      "art",
      "wisdom"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Clásico, canon, ceremonia.",
      "pt-BR": "Clássico, cânone, cerimônia",
      "de": "Klassisch, Kanon, Zeremonie",
      "fr": "Classique, canon, cérémonie",
      "ru": "Классика, канон, церемония",
      "ko": "클래식, 캐논, 세레모니",
      "ja": "クラシック、カノン、セレモニー",
      "lo": "ຄລາສສິກ, canon, ພິທີ",
      "th": "คลาสสิค แคนนอน พิธีการ",
      "ms": "Klasik, kanun, majlis"
    }
  },
  {
    "character": "浩",
    "pinyin": "hào",
    "meaning": "Vast, grand, mighty",
    "categories": [
      "strength",
      "nature"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Vasto, grandioso, poderoso",
      "pt-BR": "Vasto, grandioso, poderoso",
      "de": "Riesig, großartig, mächtig",
      "fr": "Vaste, grand, puissant",
      "ru": "Огромный, великий, могучий",
      "ko": "광대하고, 웅장하고, 강력하다",
      "ja": "広大な、壮大な、強力な",
      "lo": "ກວ້າງໃຫຍ່, ຍິ່ງໃຫຍ່, ຍິ່ງໃຫຍ່",
      "th": "ว. ยิ่งใหญ่, ยิ่งใหญ่",
      "ms": "Luas, agung, perkasa"
    }
  },
  {
    "character": "天",
    "pinyin": "tiān",
    "meaning": "Heaven, sky, day",
    "categories": [
      "nature",
      "strength"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Cielo, cielo, día",
      "pt-BR": "Céu, céu, dia",
      "de": "Himmel, Himmel, Tag",
      "fr": "Ciel, ciel, jour",
      "ru": "Небеса, небо, день",
      "ko": "천국, 하늘, 낮",
      "ja": "天国、空、日",
      "lo": "ຟ້າ, ຟ້າ, ວັນ",
      "th": "สวรรค์ ท้องฟ้า วัน",
      "ms": "Syurga, langit, hari"
    }
  },
  {
    "character": "子",
    "pinyin": "zǐ",
    "meaning": "Child, seed; a title of respect",
    "categories": [
      "wisdom",
      "elegance"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Niño, semilla; un título de respeto",
      "pt-BR": "Criança, semente; um título de respeito",
      "de": "Kind, Samen; ein Titel des Respekts",
      "fr": "Enfant, graine ; un titre de respect",
      "ru": "Ребенок, семя; почетное звание",
      "ko": "아이, 씨앗; 존경의 제목",
      "ja": "子供、種子。尊敬の称号",
      "lo": "ເດັກ, ແກ່ນ; ຊື່​ຂອງ​ຄວາມ​ເຄົາ​ລົບ",
      "th": "เด็ก เมล็ดพันธุ์; ชื่อแห่งความเคารพ",
      "ms": "Anak, benih; gelaran penghormatan"
    }
  },
  {
    "character": "一",
    "pinyin": "yī",
    "meaning": "One, first, unity",
    "categories": [
      "harmony",
      "elegance"
    ],
    "gender": "neutral",
    "element": "earth",
    "meanings": {
      "es": "Uno, primero, unidad.",
      "pt-BR": "Um, primeiro, unidade",
      "de": "Eins, zuerst, Einheit",
      "fr": "Un, d'abord, l'unité",
      "ru": "Одно, первое, единство",
      "ko": "하나, 첫째, 화합",
      "ja": "一つ、まず、団結",
      "lo": "ຫນຶ່ງ, ທໍາອິດ, ຄວາມສາມັກຄີ",
      "th": "หนึ่ง ประการแรก ความสามัคคี",
      "ms": "Satu, pertama, perpaduan"
    }
  },
  {
    "character": "梓",
    "pinyin": "zǐ",
    "meaning": "Catalpa tree; homeland",
    "categories": [
      "nature",
      "elegance"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "árbol de catalpa; patria",
      "pt-BR": "Árvore Catalpa; pátria",
      "de": "Catalpa-Baum; Heimat",
      "fr": "Arbre Catalpa; patrie",
      "ru": "Катальпа дерево; родина",
      "ko": "카탈파나무; 고국",
      "ja": "カタルパの木。祖国",
      "lo": "ຕົ້ນໄມ້ Catalpa; ບ້ານເກີດເມືອງນອນ",
      "th": "ต้นคาตัลปา; บ้านเกิด",
      "ms": "Pokok Catalpa; tanah air"
    }
  },
  {
    "character": "若",
    "pinyin": "ruò",
    "meaning": "Like, as if; gentle",
    "categories": [
      "elegance",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Como, como si; amable",
      "pt-BR": "Tipo, como se; gentil",
      "de": "Als ob; sanft",
      "fr": "Comme, comme si ; doux",
      "ru": "Мол, как бы; нежный",
      "ko": "마치 마치 마치; 온화한",
      "ja": "まるで、まるで;優しい",
      "lo": "ເຊັ່ນດຽວກັບ; ອ່ອນໂຍນ",
      "th": "ชอบราวกับว่า; อ่อนโยน",
      "ms": "Seperti, seolah-olah; lemah lembut"
    }
  },
  {
    "character": "欣",
    "pinyin": "xīn",
    "meaning": "Happy, joyful, thriving",
    "categories": [
      "harmony",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Feliz, alegre, próspera",
      "pt-BR": "Feliz, alegre, próspero",
      "de": "Glücklich, fröhlich, erfolgreich",
      "fr": "Heureux, joyeux, prospère",
      "ru": "Счастливая, радостная, процветающая",
      "ko": "행복하고, 즐겁고, 번창하세요",
      "ja": "幸せ、楽しい、繁栄",
      "lo": "ມີຄວາມສຸກ, ມີຄວາມສຸກ, ຈະເລີນຮຸ່ງເຮືອງ",
      "th": "มีความสุข สนุกสนาน เจริญรุ่งเรือง",
      "ms": "Gembira, gembira, berkembang maju"
    }
  },
  {
    "character": "然",
    "pinyin": "rán",
    "meaning": "So, thus; natural",
    "categories": [
      "harmony",
      "nature"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Entonces, así; natural",
      "pt-BR": "Então, assim; natural",
      "de": "Also, so; natürlich",
      "fr": "Alors, donc ; naturel",
      "ru": "Итак, таким образом; естественный",
      "ko": "그래서; 자연스러운",
      "ja": "それで、このように;自然",
      "lo": "ດັ່ງນັ້ນ, ດັ່ງນັ້ນ; ທໍາມະຊາດ",
      "th": "ดังนั้น ดังนั้น; เป็นธรรมชาติ",
      "ms": "Jadi, dengan demikian; semula jadi"
    }
  },
  {
    "character": "辉",
    "pinyin": "huī",
    "meaning": "Splendor, radiance, brilliance",
    "categories": [
      "fortune",
      "strength"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Esplendor, resplandor, brillo.",
      "pt-BR": "Esplendor, esplendor, brilho",
      "de": "Pracht, Strahlkraft, Brillanz",
      "fr": "Splendeur, éclat, éclat",
      "ru": "Великолепие, сияние, блеск",
      "ko": "화려함, 광채, 광채",
      "ja": "素晴らしさ、輝き、輝き",
      "lo": "ຄວາມສະຫງ່າງາມ, ຄວາມສະຫວ່າງ, ຄວາມສະຫວ່າງ",
      "th": "ความรุ่งโรจน์ ความแวววาว ความแวววาว",
      "ms": "Kemegahan, kecemerlangan, kecemerlangan"
    }
  },
  {
    "character": "华",
    "pinyin": "huá",
    "meaning": "Magnificent, splendid; China",
    "categories": [
      "fortune",
      "elegance"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Magnífico, espléndido; Porcelana",
      "pt-BR": "Magnífico, esplêndido; China",
      "de": "Großartig, großartig; China",
      "fr": "Magnifique, splendide ; Chine",
      "ru": "Великолепный, великолепный; Китай",
      "ko": "웅장하고 훌륭합니다. 중국",
      "ja": "壮大、素晴らしい。中国",
      "lo": "ສະຫງ່າງາມ, ສະຫງ່າງາມ; ຈີນ",
      "th": "งดงาม, งดงาม; จีน",
      "ms": "Megah, indah; China"
    }
  },
  {
    "character": "国",
    "pinyin": "guó",
    "meaning": "Country, nation, state",
    "categories": [
      "strength",
      "virtue"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "País, nación, estado",
      "pt-BR": "País, nação, estado",
      "de": "Land, Nation, Staat",
      "fr": "Pays, nation, état",
      "ru": "Страна, нация, штат",
      "ko": "나라, 민족, 주",
      "ja": "国、国家、州",
      "lo": "ປະເທດ, ປະເທດ, ລັດ",
      "th": "ประเทศชาติรัฐ",
      "ms": "Negara, bangsa, negeri"
    }
  },
  {
    "character": "新",
    "pinyin": "xīn",
    "meaning": "New, fresh, modern",
    "categories": [
      "fortune"
    ],
    "gender": "neutral",
    "element": "metal",
    "meanings": {
      "es": "Nuevo, fresco, moderno",
      "pt-BR": "Novo, fresco, moderno",
      "de": "Neu, frisch, modern",
      "fr": "Nouveau, frais, moderne",
      "ru": "Новый, свежий, современный",
      "ko": "새롭고 신선하며 현대적입니다.",
      "ja": "新しい、新鮮、モダンな",
      "lo": "ໃຫມ່, ສົດ, ທັນສະໄຫມ",
      "th": "ใหม่สดทันสมัย",
      "ms": "Baru, segar, moden"
    }
  },
  {
    "character": "建",
    "pinyin": "jiàn",
    "meaning": "To build, to establish",
    "categories": [
      "strength",
      "fortune"
    ],
    "gender": "male",
    "element": "wood",
    "meanings": {
      "es": "Construir, establecer",
      "pt-BR": "Para construir, para estabelecer",
      "de": "Bauen, etablieren",
      "fr": "Construire, établir",
      "ru": "Построить, основать",
      "ko": "구축하다, 확립하다",
      "ja": "構築する、確立する",
      "lo": "ກໍ່ສ້າງ, ສ້າງຕັ້ງ",
      "th": "เพื่อสร้าง, ก่อตั้ง",
      "ms": "Untuk membina, untuk menubuhkan"
    }
  },
  {
    "character": "成",
    "pinyin": "chéng",
    "meaning": "To accomplish, to succeed",
    "categories": [
      "fortune",
      "strength"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Para lograr, para tener éxito",
      "pt-BR": "Para realizar, para ter sucesso",
      "de": "Etwas erreichen, erfolgreich sein",
      "fr": "Accomplir, réussir",
      "ru": "Чтобы добиться успеха, добиться успеха",
      "ko": "성취하다, 성공하다",
      "ja": "達成すること、成功すること",
      "lo": "ເພື່ອບັນລຸ, ສໍາເລັດ",
      "th": "เพื่อให้บรรลุผลสำเร็จ",
      "ms": "Untuk mencapai, untuk berjaya"
    }
  },
  {
    "character": "光",
    "pinyin": "guāng",
    "meaning": "Light, ray, glory",
    "categories": [
      "nature",
      "fortune"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Luz, rayo, gloria.",
      "pt-BR": "Luz, raio, glória",
      "de": "Licht, Strahl, Herrlichkeit",
      "fr": "Lumière, rayon, gloire",
      "ru": "Свет, луч, слава",
      "ko": "빛, 광선, 영광",
      "ja": "光、光線、栄光",
      "lo": "ແສງສະຫວ່າງ, ray, ລັດສະຫມີພາບ",
      "th": "แสงสว่าง รัศมี สง่าราศี",
      "ms": "Cahaya, sinar, kemuliaan"
    }
  },
  {
    "character": "永",
    "pinyin": "yǒng",
    "meaning": "Eternal, everlasting, forever",
    "categories": [
      "fortune",
      "strength"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Eterno, eterno, para siempre",
      "pt-BR": "Eterno, eterno, para sempre",
      "de": "Ewig, ewig, für immer",
      "fr": "Éternel, éternel, pour toujours",
      "ru": "Вечный, вечный, навсегда",
      "ko": "영원하다, 영원하다, 영원히",
      "ja": "永遠、永遠、永遠",
      "lo": "ນິລັນດອນ, ນິລັນດອນ, ຕະຫຼອດໄປ",
      "th": "ชั่วนิรันดร์ ชั่วนิรันดร์ ตลอดไป",
      "ms": "Kekal, kekal, selamanya"
    }
  },
  {
    "character": "正",
    "pinyin": "zhèng",
    "meaning": "Upright, correct, just",
    "categories": [
      "virtue",
      "strength"
    ],
    "gender": "male",
    "element": "metal",
    "meanings": {
      "es": "Vertical, correcto, justo.",
      "pt-BR": "Vertical, correto, apenas",
      "de": "Aufrecht, richtig, gerecht",
      "fr": "Droit, correct, juste",
      "ru": "Прямо, правильно, просто",
      "ko": "똑바로, 올바르게, 그냥",
      "ja": "正しく、正しく、正しく",
      "lo": "ຖືກຕ້ອງ, ຖືກຕ້ອງ, ພຽງແຕ່",
      "th": "ตรง, ถูกต้อง, เพียง",
      "ms": "Tegak, betul, adil"
    }
  },
  {
    "character": "清",
    "pinyin": "qīng",
    "meaning": "Clear, pure, clean",
    "categories": [
      "nature",
      "virtue",
      "beauty"
    ],
    "gender": "neutral",
    "element": "water",
    "meanings": {
      "es": "Claro, puro, limpio",
      "pt-BR": "Claro, puro, limpo",
      "de": "Klar, rein, sauber",
      "fr": "Clair, pur, propre",
      "ru": "Ясный, чистый, чистый",
      "ko": "맑고, 순수하고, 깨끗하다",
      "ja": "クリア、ピュア、クリーン",
      "lo": "ສະອາດ, ບໍລິສຸດ, ສະອາດ",
      "th": "ชัดเจนบริสุทธิ์สะอาด",
      "ms": "Jelas, suci, bersih"
    }
  },
  {
    "character": "玉",
    "pinyin": "yù",
    "meaning": "Jade; precious, beautiful",
    "categories": [
      "beauty",
      "elegance"
    ],
    "gender": "female",
    "element": "earth",
    "meanings": {
      "es": "Jade; precioso, hermoso",
      "pt-BR": "Jade; precioso, lindo",
      "de": "Jade; kostbar, schön",
      "fr": "Jade; précieux, beau",
      "ru": "Джейд; драгоценный, красивый",
      "ko": "옥; 소중한, 아름다운",
      "ja": "ジェイド;貴重な、美しい",
      "lo": "ຈາດ; ມີຄ່າ, ງາມ",
      "th": "หยก; ล้ำค่าสวยงาม",
      "ms": "Jade; berharga, cantik"
    }
  },
  {
    "character": "蕊",
    "pinyin": "ruǐ",
    "meaning": "Flower pistil; delicate beauty",
    "categories": [
      "beauty",
      "nature"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Pistilo de flores; delicada belleza",
      "pt-BR": "Pistilo de flor; beleza delicada",
      "de": "Blumenstempel; zarte Schönheit",
      "fr": "Pistil de fleur ; beauté délicate",
      "ru": "Цветочный пестик; нежная красота",
      "ko": "꽃술; 섬세한 아름다움",
      "ja": "花のめしべ。繊細な美しさ",
      "lo": "ດອກກຸຫຼາບ; ຄວາມງາມທີ່ລະອຽດອ່ອນ",
      "th": "ดอกเกสรตัวเมีย; ความงามที่ละเอียดอ่อน",
      "ms": "Putik bunga; kecantikan yang halus"
    }
  },
  {
    "character": "馨",
    "pinyin": "xīn",
    "meaning": "Fragrant, sweet-smelling; virtuous",
    "categories": [
      "beauty",
      "virtue"
    ],
    "gender": "female",
    "element": "metal",
    "meanings": {
      "es": "Fragante, de olor dulce; virtuoso",
      "pt-BR": "Perfumado, cheiroso; virtuoso",
      "de": "Duftend, süßlich riechend; tugendhaft",
      "fr": "Parfumé, odorant ; vertueux",
      "ru": "Ароматный, сладко пахнущий; добродетельный",
      "ko": "향기롭고 달콤한 냄새가 난다. 덕 있는",
      "ja": "香りがよく、甘い香りがします。高潔な",
      "lo": "ມີກິ່ນຫອມ, ມີກິ່ນຫອມ; ມີຄຸນນະທໍາ",
      "th": "กลิ่นหอมหวาน; มีคุณธรรม",
      "ms": "Wangi, berbau harum; berakhlak mulia"
    }
  },
  {
    "character": "芷",
    "pinyin": "zhǐ",
    "meaning": "Angelica; fragrant herb, pure",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Angélica; hierba aromática, pura",
      "pt-BR": "Angélica; erva perfumada, pura",
      "de": "Engelwurz; duftendes Kraut, rein",
      "fr": "Angélique; herbe parfumée, pure",
      "ru": "Анжелика; ароматная трава, чистая",
      "ko": "안젤리카; 향기로운 허브, 순수",
      "ja": "アンジェリカ。香りの良いハーブ、純粋な",
      "lo": "ເທວະດາ; ພືດສະຫມຸນໄພທີ່ມີກິ່ນຫອມ, ບໍລິສຸດ",
      "th": "แองเจลิกา; สมุนไพรหอมบริสุทธิ์",
      "ms": "Angelica; herba wangi, suci"
    }
  },
  {
    "character": "柔",
    "pinyin": "róu",
    "meaning": "Soft, gentle, tender",
    "categories": [
      "beauty",
      "harmony"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Suave, gentil, tierno",
      "pt-BR": "Suave, gentil, terno",
      "de": "Sanft, sanft, zart",
      "fr": "Doux, doux, tendre",
      "ru": "Мягкий, нежный, нежный",
      "ko": "부드러움, 온화함, 부드러움",
      "ja": "柔らかい、優しい、優しい",
      "lo": "ອ່ອນໂຍນ, ອ່ອນໂຍນ, ອ່ອນໂຍນ",
      "th": "นุ่มนวลอ่อนโยนอ่อนโยน",
      "ms": "Lembut, lembut, lembut"
    }
  },
  {
    "character": "岚",
    "pinyin": "lán",
    "meaning": "Mountain mist; ethereal beauty",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "female",
    "element": "earth",
    "meanings": {
      "es": "Niebla de montaña; belleza etérea",
      "pt-BR": "Névoa da montanha; beleza etérea",
      "de": "Bergnebel; ätherische Schönheit",
      "fr": "Brume de montagne ; beauté éthérée",
      "ru": "Горный туман; неземная красота",
      "ko": "산안개; 천상의 아름다움",
      "ja": "山霧。幽玄な美しさ",
      "lo": "ພູເຂົາໝອກ; ຄວາມງາມ ethereal",
      "th": "หมอกภูเขา; ความงามอันไม่มีตัวตน",
      "ms": "Kabus gunung; kecantikan halus"
    }
  },
  {
    "character": "晗",
    "pinyin": "hán",
    "meaning": "Pre-dawn light; hopeful",
    "categories": [
      "nature",
      "fortune"
    ],
    "gender": "neutral",
    "element": "fire",
    "meanings": {
      "es": "Luz antes del amanecer; esperanzado",
      "pt-BR": "Luz antes do amanhecer; esperançoso",
      "de": "Licht vor der Morgendämmerung; hoffnungsvoll",
      "fr": "Lumière avant l'aube ; optimiste",
      "ru": "Предрассветный свет; обнадеживающий",
      "ko": "새벽 빛; 유망한",
      "ja": "夜明け前の光。希望に満ちた",
      "lo": "ແສງກ່ອນອາລຸນ; ມີຄວາມຫວັງ",
      "th": "แสงก่อนรุ่งสาง; มีความหวัง",
      "ms": "Cahaya sebelum fajar; penuh harapan"
    }
  },
  {
    "character": "皓",
    "pinyin": "hào",
    "meaning": "Bright, white, luminous",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Brillante, blanco, luminoso",
      "pt-BR": "Brilhante, branco, luminoso",
      "de": "Hell, weiß, leuchtend",
      "fr": "Lumineux, blanc, lumineux",
      "ru": "Яркий, белый, светящийся",
      "ko": "밝고 흰색이며 빛나는",
      "ja": "明るい、白い、明るい",
      "lo": "ສົດໃສ, ສີຂາວ, ສະຫວ່າງ",
      "th": "สว่าง ขาว สว่าง",
      "ms": "Cerah, putih, bercahaya"
    }
  },
  {
    "character": "煜",
    "pinyin": "yù",
    "meaning": "Shining, brilliant, glowing",
    "categories": [
      "nature",
      "strength"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Brillante, brillante, resplandeciente",
      "pt-BR": "Brilhante, brilhante, brilhante",
      "de": "Strahlend, brillant, leuchtend",
      "fr": "Brillant, brillant, éclatant",
      "ru": "Сияющий, блестящий, светящийся",
      "ko": "빛나는, 찬란한, 빛나는",
      "ja": "輝いて、輝いて、輝いて",
      "lo": "ເຫລື້ອມ, ຮຸ່ງເຮືອງ, ສະຫວ່າງ",
      "th": "แวววาว แวววาว แวววาว",
      "ms": "Bersinar, cemerlang, bercahaya"
    }
  },
  {
    "character": "奕",
    "pinyin": "yì",
    "meaning": "Great, abundant; radiant",
    "categories": [
      "elegance",
      "strength"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "Genial, abundante; radiante",
      "pt-BR": "Ótimo, abundante; radiante",
      "de": "Großartig, reichlich vorhanden; strahlend",
      "fr": "Grand, abondant ; radiant",
      "ru": "Великий, обильный; сияющий",
      "ko": "훌륭하고 풍부합니다. 광점",
      "ja": "素晴らしい、豊富な。輝く",
      "lo": "ຍິ່ງໃຫຍ່, ອຸດົມສົມບູນ; ສະຫວ່າງ",
      "th": "ยิ่งใหญ่, อุดมสมบูรณ์; เปล่งปลั่ง",
      "ms": "Hebat, banyak; berseri-seri"
    }
  },
  {
    "character": "悠",
    "pinyin": "yōu",
    "meaning": "Distant, long, leisurely",
    "categories": [
      "harmony",
      "elegance"
    ],
    "gender": "female",
    "element": "earth",
    "meanings": {
      "es": "Distante, largo, pausado",
      "pt-BR": "Distante, longo, vagaroso",
      "de": "Fern, lang, gemächlich",
      "fr": "Lointain, long, tranquille",
      "ru": "Далеко, долго, неторопливо",
      "ko": "멀다, 길다, 여유롭다",
      "ja": "遠く、長く、のんびり",
      "lo": "ຫ່າງ​ໄກ​, ຍາວ​, leisurely​",
      "th": "ห่างไกล ยาว สบาย",
      "ms": "Jauh, panjang, santai"
    }
  },
  {
    "character": "恒",
    "pinyin": "héng",
    "meaning": "Constant, persistent, eternal",
    "categories": [
      "strength",
      "virtue"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Constante, persistente, eterna",
      "pt-BR": "Constante, persistente, eterno",
      "de": "Konstant, beharrlich, ewig",
      "fr": "Constant, persistant, éternel",
      "ru": "Постоянный, настойчивый, вечный",
      "ko": "끊임없는, 지속적인, 영원한",
      "ja": "一定、永続的、永遠",
      "lo": "ຄົງທີ່, ຄົງທີ່, ນິລັນດອນ",
      "th": "สม่ำเสมอ ถาวร ชั่วนิรันดร์",
      "ms": "Malar, berterusan, kekal"
    }
  },
  {
    "character": "航",
    "pinyin": "háng",
    "meaning": "To sail, to navigate",
    "categories": [
      "courage",
      "strength"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Navegar, navegar",
      "pt-BR": "Navegar, navegar",
      "de": "Segeln, navigieren",
      "fr": "Naviguer, naviguer",
      "ru": "Плыть, ориентироваться",
      "ko": "항해하다, 항해하다",
      "ja": "航海する、航海する",
      "lo": "ເພື່ອ sail, ການນໍາທາງ",
      "th": "เพื่อแล่นเรือเพื่อนำทาง",
      "ms": "Untuk belayar, untuk mengemudi"
    }
  },
  {
    "character": "远",
    "pinyin": "yuǎn",
    "meaning": "Far, distant; ambitious",
    "categories": [
      "wisdom",
      "courage"
    ],
    "gender": "male",
    "element": "earth",
    "meanings": {
      "es": "Lejos, distante; ambicioso",
      "pt-BR": "Longe, distante; ambicioso",
      "de": "Weit, fern; ehrgeizig",
      "fr": "Loin, lointain ; ambitieux",
      "ru": "Далеко, далеко; амбициозный",
      "ko": "멀고 먼; 거창한",
      "ja": "遠く、遠く。野心的な",
      "lo": "ໄກ, ໄກ; ທະເຍີທະຍານ",
      "th": "ไกล, ห่างไกล; ทะเยอทะยาน",
      "ms": "Jauh, jauh; bercita-cita tinggi"
    }
  },
  {
    "character": "晴",
    "pinyin": "qíng",
    "meaning": "Sunny, clear weather",
    "categories": [
      "nature",
      "beauty"
    ],
    "gender": "female",
    "element": "fire",
    "meanings": {
      "es": "Tiempo soleado y despejado",
      "pt-BR": "Tempo ensolarado e claro",
      "de": "Sonniges, klares Wetter",
      "fr": "Temps ensoleillé et clair",
      "ru": "Солнечная, ясная погода",
      "ko": "화창하고 맑은 날씨",
      "ja": "晴れ、晴れた天気",
      "lo": "ບ່ອນມີແດດ, ອາກາດຈະແຈ້ງ",
      "th": "แดดจัด อากาศแจ่มใส",
      "ms": "Cuaca cerah dan cerah"
    }
  },
  {
    "character": "梦",
    "pinyin": "mèng",
    "meaning": "Dream, aspiration",
    "categories": [
      "beauty",
      "art"
    ],
    "gender": "female",
    "element": "wood",
    "meanings": {
      "es": "Sueño, aspiración",
      "pt-BR": "Sonho, aspiração",
      "de": "Traum, Wunsch",
      "fr": "Rêve, aspiration",
      "ru": "Мечта, стремление",
      "ko": "꿈, 열망",
      "ja": "夢、願望",
      "lo": "ຄວາມຝັນ, ຄວາມປາຖະຫນາ",
      "th": "ความฝัน ความทะเยอทะยาน",
      "ms": "Impian, cita-cita"
    }
  },
  {
    "character": "禾",
    "pinyin": "hé",
    "meaning": "Grain, rice plant; harvest",
    "categories": [
      "nature",
      "fortune"
    ],
    "gender": "neutral",
    "element": "wood",
    "meanings": {
      "es": "Grano, planta de arroz; cosecha",
      "pt-BR": "Grãos, arroz; colheita",
      "de": "Getreide, Reispflanze; Ernte",
      "fr": "Grains, plants de riz; récolte",
      "ru": "Зерновые, рисовые растения; урожай",
      "ko": "곡물, 벼 식물; 수확하다",
      "ja": "穀物、イネ。収穫",
      "lo": "ເມັດພືດ, ເຂົ້າ; ການເກັບກ່ຽວ",
      "th": "เมล็ดข้าว ต้นข้าว; เก็บเกี่ยว",
      "ms": "Bijirin, pokok padi; menuai"
    }
  },
  {
    "character": "晖",
    "pinyin": "huī",
    "meaning": "Sunshine, splendor",
    "categories": [
      "nature",
      "fortune"
    ],
    "gender": "male",
    "element": "fire",
    "meanings": {
      "es": "Sol, esplendor",
      "pt-BR": "Luz do sol, esplendor",
      "de": "Sonnenschein, Pracht",
      "fr": "Soleil, splendeur",
      "ru": "Солнце, великолепие",
      "ko": "햇빛, 화려함",
      "ja": "太陽の光、素晴らしさ",
      "lo": "ແສງແດດ, ຄວາມສະຫງ່າງາມ",
      "th": "แสงแดดความงดงาม",
      "ms": "Cahaya matahari, kemegahan"
    }
  },
  {
    "character": "弘",
    "pinyin": "hóng",
    "meaning": "Grand, vast, liberal",
    "categories": [
      "strength",
      "virtue"
    ],
    "gender": "male",
    "element": "water",
    "meanings": {
      "es": "Grandioso, vasto, liberal",
      "pt-BR": "Grande, vasto, liberal",
      "de": "Großartig, weitläufig, liberal",
      "fr": "Grand, vaste, libéral",
      "ru": "Великий, обширный, либеральный",
      "ko": "웅장하고 광대하며 자유주의적인",
      "ja": "壮大な、広大な、自由な",
      "lo": "ໃຫຍ່, ກວ້າງຂວາງ, ເສລີ",
      "th": "ยิ่งใหญ่, กว้างใหญ่, เสรีนิยม",
      "ms": "Besar, luas, liberal"
    }
  }
];
