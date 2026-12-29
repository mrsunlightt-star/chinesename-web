// 谐音黑名单（v1）：全名无声调拼音拼成一串，命中即重抽。
// 种子来自站内博客《谐音避坑》举过的例子，以及汉语母语者最常提醒的几组。
// 这份名单只会「避免」明显尴尬的读音，不声称穷尽所有谐音；遇到新例子直接往这里加。
export const HOMOPHONE_BLACKLIST: ReadonlySet<string> = new Set([
  'duziteng', // 杜子腾 ≈ 肚子疼
  'shizhenxiang', // 史珍香 ≈ 屎真香
  'weishengjin', // 魏生津 ≈ 卫生巾
  'fuyanjie', // 傅岩杰 ≈ 妇炎洁
  'yangwei', // 杨伟 ≈ 阳痿
  'fantong', // 范统 ≈ 饭桶
  'zhuyiqun', // 朱逸群 ≈ 猪一群
  'qinshousheng', // 秦寿生 ≈ 禽兽生
  'shenjingbing', // 沈京兵 ≈ 神经病
  'xiajianren', // 夏建仁 ≈ 下贱人
  'pangguang', // 庞光 ≈ 膀胱
  'duqi', // 杜琪 ≈ 肚脐
]);
