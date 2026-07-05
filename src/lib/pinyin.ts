/**
 * 拼音工具函数
 * 提供汉字到拼音的转换功能，使用内置映射表
 * 覆盖所有取名常用字，不依赖外部库
 */

/**
 * 汉字拼音映射表（含声调标记）
 * 覆盖所有取名常用字和姓氏用字
 */
const PINYIN_MAP: Record<string, string> = {
  // ===== 姓氏用字 =====
  '王': 'wáng',
  '李': 'lǐ',
  '张': 'zhāng',
  '刘': 'liú',
  '陈': 'chén',
  '杨': 'yáng',
  '赵': 'zhào',
  '黄': 'huáng',
  '周': 'zhōu',
  '吴': 'wú',
  '徐': 'xú',
  '孙': 'sūn',
  '胡': 'hú',
  '朱': 'zhū',
  '高': 'gāo',
  '何': 'hé',
  '郭': 'guō',
  '马': 'mǎ',
  '罗': 'luó',
  '梁': 'liáng',
  '宋': 'sòng',
  '唐': 'táng',
  '许': 'xǔ',
  '韩': 'hán',
  '冯': 'féng',
  '邓': 'dèng',
  '曹': 'cáo',
  '彭': 'péng',
  '曾': 'zēng',
  '谢': 'xiè',
  '萧': 'xiāo',
  '袁': 'yuán',
  '田': 'tián',
  '董': 'dǒng',
  '潘': 'pān',
  '于': 'yú',
  '蒋': 'jiǎng',
  '蔡': 'cài',
  '余': 'yú',
  '叶': 'yè',
  '陆': 'lù',
  '魏': 'wèi',
  '贾': 'jiǎ',
  '程': 'chéng',
  '沈': 'shěn',
  '姜': 'jiāng',
  '范': 'fàn',
  '谭': 'tán',
  '廖': 'liào',
  '石': 'shí',
  '韦': 'wéi',
  '侯': 'hóu',
  '崔': 'cuī',
  '汪': 'wāng',
  '孟': 'mèng',
  '阎': 'yán',
  '薛': 'xuē',
  '尹': 'yǐn',
  '万': 'wàn',
  '段': 'duàn',
  '汤': 'tāng',
  '黎': 'lí',
  '易': 'yì',
  '常': 'cháng',
  '乔': 'qiáo',
  '贺': 'hè',
  '赖': 'lài',
  '龚': 'gōng',
  '庞': 'páng',
  '樊': 'fán',
  '殷': 'yīn',
  '施': 'shī',
  '陶': 'táo',
  '洪': 'hóng',
  '翟': 'zhái',
  '颜': 'yán',
  '莫': 'mò',
  '邢': 'xíng',
  '邱': 'qiū',
  '骆': 'luò',
  '丁': 'dīng',
  '戴': 'dài',
  '夏': 'xià',
  '钟': 'zhōng',
  '卢': 'lú',
  '郝': 'hǎo',
  '熊': 'xióng',
  '邵': 'shào',

  // ===== 智慧类 =====
  '睿': 'ruì',
  '智': 'zhì',
  '慧': 'huì',
  '哲': 'zhé',
  '聪': 'cōng',
  '思': 'sī',
  '敏': 'mǐn',
  '博': 'bó',
  '颖': 'yǐng',
  '明': 'míng',
  '学': 'xué',
  '知': 'zhī',
  '悟': 'wù',
  '达': 'dá',
  '文': 'wén',
  '识': 'shí',
  '灵': 'líng',
  '启': 'qǐ',
  '彦': 'yàn',
  '辰': 'chén',

  // ===== 勇气类 =====
  '勇': 'yǒng',
  '毅': 'yì',
  '刚': 'gāng',
  '威': 'wēi',
  '豪': 'háo',
  '凯': 'kǎi',
  '骏': 'jùn',
  '锐': 'ruì',
  '杰': 'jié',
  '雄': 'xióng',
  '志': 'zhì',
  '虎': 'hǔ',
  '龙': 'lóng',

  // ===== 美丽类 =====
  '美': 'měi',
  '丽': 'lì',
  '婷': 'tíng',
  '娜': 'nà',
  '倩': 'qiàn',
  '媛': 'yuàn',
  '瑶': 'yáo',
  '妍': 'yán',
  '姿': 'zī',
  '秀': 'xiù',
  '彤': 'tóng',
  '嫣': 'yān',
  '璇': 'xuán',

  // ===== 自然类 =====
  '海': 'hǎi',
  '山': 'shān',
  '林': 'lín',
  '云': 'yún',
  '风': 'fēng',
  '雪': 'xuě',
  '霜': 'shuāng',
  '月': 'yuè',
  '星': 'xīng',
  '阳': 'yáng',
  '泽': 'zé',
  '川': 'chuān',
  '岩': 'yán',
  '松': 'sōng',
  '竹': 'zhú',
  '兰': 'lán',
  '荷': 'hé',
  '梅': 'méi',
  '菊': 'jú',
  '桐': 'tóng',
  '萱': 'xuān',
  '露': 'lù',
  '春': 'chūn',
  '晨': 'chén',
  '旭': 'xù',

  // ===== 福运类 =====
  '福': 'fú',
  '瑞': 'ruì',
  '祥': 'xiáng',
  '庆': 'qìng',
  '安': 'ān',
  '康': 'kāng',
  '宁': 'níng',
  '禄': 'lù',
  '寿': 'shòu',
  '嘉': 'jiā',
  '盛': 'shèng',
  '昌': 'chāng',
  '裕': 'yù',
  '恩': 'ēn',
  '熙': 'xī',

  // ===== 力量类 =====
  '强': 'qiáng',
  '坚': 'jiān',
  '磊': 'lěi',
  '峰': 'fēng',
  '伟': 'wěi',
  '鹏': 'péng',
  '铭': 'míng',
  '钢': 'gāng',
  '鑫': 'xīn',
  '昊': 'hào',
  '宇': 'yǔ',
  '翔': 'xiáng',

  // ===== 和谐类 =====
  '和': 'hé',
  '平': 'píng',
  '静': 'jìng',
  '怡': 'yí',
  '悦': 'yuè',
  '融': 'róng',
  '睦': 'mù',
  '顺': 'shùn',
  '雅': 'yǎ',
  '淑': 'shū',
  '温': 'wēn',

  // ===== 高雅类 =====
  '韵': 'yùn',
  '璐': 'lù',
  '琪': 'qí',
  '珊': 'shān',
  '琳': 'lín',
  '瑾': 'jǐn',
  '瑜': 'yú',
  '轩': 'xuān',
  '逸': 'yì',
  '涵': 'hán',
  '玥': 'yuè',
  '珩': 'héng',
  '瀚': 'hàn',

  // ===== 美德类 =====
  '德': 'dé',
  '仁': 'rén',
  '义': 'yì',
  '礼': 'lǐ',
  '信': 'xìn',
  '诚': 'chéng',
  '孝': 'xiào',
  '忠': 'zhōng',
  '善': 'shàn',
  '贤': 'xián',
  '廉': 'lián',
  '谦': 'qiān',
  '慈': 'cí',
  '洁': 'jié',

  // ===== 艺术类 =====
  '琴': 'qín',
  '书': 'shū',
  '画': 'huà',
  '诗': 'shī',
  '墨': 'mò',
  '歌': 'gē',
  '舞': 'wǔ',
  '翰': 'hàn',
  '章': 'zhāng',
  '才': 'cái',
  '艺': 'yì',
  '典': 'diǎn',

  // ===== 补充高频字 =====
  '浩': 'hào',
  '天': 'tiān',
  '子': 'zǐ',
  '一': 'yī',
  '梓': 'zǐ',
  '若': 'ruò',
  '欣': 'xīn',
  '然': 'rán',
  '辉': 'huī',
  '华': 'huá',
  '国': 'guó',
  '新': 'xīn',
  '建': 'jiàn',
  '成': 'chéng',
  '光': 'guāng',
  '永': 'yǒng',
  '正': 'zhèng',
  '清': 'qīng',
  '玉': 'yù',
  '蕊': 'ruǐ',
  '馨': 'xīn',
  '芷': 'zhǐ',
  '柔': 'róu',
  '岚': 'lán',
  '晗': 'hán',
  '皓': 'hào',
  '煜': 'yù',
  '奕': 'yì',
  '悠': 'yōu',
  '恒': 'héng',
  '航': 'háng',
  '远': 'yuǎn',
  '晴': 'qíng',
  '梦': 'mèng',
  '禾': 'hé',
  '晖': 'huī',
  '弘': 'hóng',

  // ===== 历史人物专用字 =====
  '孔': 'kǒng',
  '老': 'lǎo',
  '屈': 'qū',
  '原': 'yuán',
  '秦': 'qín',
  '始': 'shǐ',
  '皇': 'huáng',
  '司': 'sī',
  '迁': 'qiān',
  '衡': 'héng',
  '诸': 'zhū',
  '葛': 'gě',
  '亮': 'liàng',
  '操': 'cāo',
  '羲': 'xī',
  '之': 'zhī',
  '白': 'bái',
  '杜': 'dù',
  '甫': 'fǔ',
  '玄': 'xuán',
  '奘': 'zàng',
  '武': 'wǔ',
  '则': 'zé',
  '苏': 'sū',
  '轼': 'shì',
  '岳': 'yuè',
  '飞': 'fēi',
  '熹': 'xī',
  '郑': 'zhèng',
  '时': 'shí',
  '珍': 'zhēn',
  '芹': 'qín',
  '鲁': 'lǔ',
  '迅': 'xùn',
  '钱': 'qián',
  '森': 'sēn',
  '稼': 'jià',
  '先': 'xiān',
  '庚': 'gēng',
  '屠': 'tú',
  '呦': 'yōu',
  '中': 'zhōng',
  '民': 'mín',

  // ===== 其他常用字补充 =====
  '大': 'dà',
  '小': 'xiǎo',
  '上': 'shàng',
  '下': 'xià',
  '人': 'rén',
  '生': 'shēng',
  '年': 'nián',
  '日': 'rì',
  '家': 'jiā',
  '水': 'shuǐ',
  '火': 'huǒ',
  '土': 'tǔ',
  '金': 'jīn',
  '木': 'mù',
  '来': 'lái',
  '东': 'dōng',
  '西': 'xī',
  '南': 'nán',
  '北': 'běi',
  '道': 'dào',
  '理': 'lǐ',
  '谋': 'móu',
  '亦': 'yì',
  '晓': 'xiǎo',
  '钰': 'yù',
  '瑗': 'yuàn',
  '珏': 'jué',
  '琰': 'yǎn',
};

/**
 * 声调标记到无声调映射
 * 用于去除拼音中的声调标记
 */
const TONE_MAP: Record<string, string> = {
  'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
  'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
  'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
  'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
  'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
  'ǖ': 'ü', 'ǘ': 'ü', 'ǚ': 'ü', 'ǜ': 'ü',
};

/**
 * 获取单个汉字的拼音（含声调标记）
 * @param char - 单个汉字
 * @returns 含声调的拼音，如 "zhōng"；未找到时返回原字符
 */
export function getPinyinWithTone(char: string): string {
  if (char.length !== 1) {
    // 如果传入多个字符，只取第一个
    char = char[0];
  }
  return PINYIN_MAP[char] ?? char;
}

/**
 * 去除拼音中的声调标记
 * @param pinyinWithTone - 含声调的拼音字符串
 * @returns 无声调的拼音字符串
 */
function removeTone(pinyinWithTone: string): string {
  let result = '';
  for (const ch of pinyinWithTone) {
    result += TONE_MAP[ch] ?? ch;
  }
  return result;
}

/**
 * 获取单个汉字的无声调拼音
 * @param char - 单个汉字
 * @returns 无声调的拼音，如 "zhong"；未找到时返回原字符
 */
export function getPinyinWithoutTone(char: string): string {
  const toned = getPinyinWithTone(char);
  return removeTone(toned);
}

/**
 * 获取完整名字的拼音（含声调）
 * 姓和名之间用空格分隔，姓首字母大写
 * @param name - 完整中文名字，如 "王明哲"
 * @param surnamePinyin - 可选的姓氏拼音，如 "Wáng"
 * @returns 带声调的拼音字符串，如 "Wáng Míngzhé"
 */
export function getFullPinyin(name: string, surnamePinyin?: string): string {
  if (!name || name.length === 0) return '';

  const chars = [...name];

  // 优先使用传入的姓氏拼音，否则根据第一个字查询拼音库
  const resolvedSurnamePinyin = surnamePinyin || getPinyinWithTone(chars[0]);
  // 姓氏首字母大写
  const capitalizedSurname =
    resolvedSurnamePinyin.charAt(0).toUpperCase() + resolvedSurnamePinyin.slice(1);

  if (chars.length === 1) {
    return capitalizedSurname;
  }

  // 名字部分拼接（名字中各字拼音直接相连）
  const givenParts = chars.slice(1).map((ch) => getPinyinWithTone(ch));
  // 名字首字母大写
  const givenPinyin =
    givenParts[0].charAt(0).toUpperCase() +
    givenParts[0].slice(1) +
    givenParts.slice(1).join('');

  return `${capitalizedSurname} ${givenPinyin}`;
}

/**
 * 获取完整名字的无声调拼音
 * @param name - 完整中文名字
 * @param surnamePinyin - 可选的姓氏拼音
 * @returns 无声调的拼音字符串，如 "Wang Mingzhe"
 */
export function getFullPinyinWithoutTone(name: string, surnamePinyin?: string): string {
  return removeTone(getFullPinyin(name, surnamePinyin));
}

/**
 * 获取内置拼音映射表（供外部使用或扩展）
 */
export function getPinyinMap(): Record<string, string> {
  return { ...PINYIN_MAP };
}
