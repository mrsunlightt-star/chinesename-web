/**
 * 首页真实示例：由现有 /api/generate 使用真实数据与规则生成的结果摘录。
 * 仅保留展示所需字段；释义以 messages 的 givenNames / surnames 译文为准，
 * 英文 meaning 作为译文缺失时的兜底。
 */
export type HomeExampleScenario = 'business' | 'baby' | 'art' | 'student';

export interface HomeExampleChar {
  character: string;
  pinyin: string;
  meaning: string;
}

export interface HomeExample {
  key: string;
  /** 用户输入的英文名（示例标注来源） */
  sourceName: string;
  scenario: HomeExampleScenario;
  fullName: string;
  pinyin: string;
  surname: HomeExampleChar;
  givenName: HomeExampleChar[];
}

export const HOME_EXAMPLES: HomeExample[] = [
  {
    key: "daniel",
    sourceName: "Daniel",
    scenario: "business",
    fullName: "汪威光",
    pinyin: "Wāng Wēiguāng",
    surname: { character: "汪", pinyin: "Wāng", meaning: "Vast ocean, body of water" },
    givenName: [
      { character: "威", pinyin: "wēi", meaning: "Might, power, prestige" },
      { character: "光", pinyin: "guāng", meaning: "Light, ray, glory" },
    ],
  },
  {
    key: "emma",
    sourceName: "Emma",
    scenario: "baby",
    fullName: "冯珠忻",
    pinyin: "Féng Zhūxīn",
    surname: { character: "冯", pinyin: "Féng", meaning: "To gallop, high speed" },
    givenName: [
      { character: "珠", pinyin: "zhū", meaning: "Pearl, precious" },
      { character: "忻", pinyin: "xīn", meaning: "Joyful, delighted" },
    ],
  },
  {
    key: "maya",
    sourceName: "Maya",
    scenario: "art",
    fullName: "范宝艺",
    pinyin: "Fàn Bǎoyì",
    surname: { character: "范", pinyin: "Fàn", meaning: "Pattern, model, limit" },
    givenName: [
      { character: "宝", pinyin: "bǎo", meaning: "Treasure, precious" },
      { character: "艺", pinyin: "yì", meaning: "Art, skill, craft" },
    ],
  },
  {
    key: "liam",
    sourceName: "Liam",
    scenario: "student",
    fullName: "许学旭",
    pinyin: "Xǔ Xuéxù",
    surname: { character: "许", pinyin: "Xǔ", meaning: "To promise, to allow, integrity" },
    givenName: [
      { character: "学", pinyin: "xué", meaning: "Learning, scholarship" },
      { character: "旭", pinyin: "xù", meaning: "Rising sun, radiant dawn" },
    ],
  },
];
