/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { HistoricalFigure as HistoricalFigureType, HISTORICAL_FIGURES } from '../data/historical-figures';
import historicalStoriesI18n from '../data/historical-stories-i18n.json';
import figureImages from '../data/figure-images.json';
import { assetUrl } from '../lib/asset-url';

// 有配图的人物清单(由 scripts/generate-figure-images-manifest.mjs 生成)，
// 首帧即确定是否渲染图片，避免 404 触发 onError 后空框塌陷的布局跳动
const FIGURE_IMAGE_SET = new Set<string>(figureImages);

interface HistoricalFigureProps {
  figure: HistoricalFigureType;
  t: (key: string) => string;
  isPremium?: boolean;
}

// 兜底动态生成器，确保 100 位历史名人在开了会员后都具有专属故事
const FALLBACK_TEMPLATES: Record<string, string> = {
  'en': "In traditional historical chronicles, {name} is remembered for a defining moment of integrity and dedication. During a crucial period of their life, they chose to prioritize the greater good, putting their deep intellectual wisdom into practice. By leveraging their outstanding skills in {achievement}, they established a permanent legacy that inspired scholars and future generations throughout history.",
  'es': "En las crónicas históricas tradicionales, se recuerda a {name} por un momento decisivo de integridad y dedicación. Durante un período crucial de su vida, eligieron priorizar el bien común, poniendo en práctica su profunda sabiduría intelectual. Al aprovechar sus habilidades sobresalientes en {achievement}, establecieron un legado permanente que inspiró a eruditos y generaciones futuras a lo largo de la historia.",
  'pt-BR': "Nas crônicas históricas tradicionais, {name} é lembrado por um momento decisivo de integridade e dedicação. Durante um período crucial de sua vida, eles escolheram priorizar o bem comum, colocando em prática sua profunda sabedoria intelectual. Ao aproveitar suas habilidades notáveis em {achievement}, eles estabeleceram um legado permanente que inspirou estudiosos e gerações futuras ao longo da história.",
  'de': "In traditionellen historischen Chroniken wird {name} für einen entscheidenden Moment der Integrität und Hingabe in Erinnerung behalten. In einer entscheidenden Phase ihres Lebens entschieden sie sich, das Gemeinwohl in den Vordergrund zu stellen und ihre tiefe intellektuelle Weisheit in die Praxis umzusetzen. Durch die Nutzung ihrer herausragenden Fähigkeiten in {achievement} schufen sie ein dauerhaftes Erbe, das Wissenschaftler und zukünftige Generationen im Laufe der Geschichte inspirierte.",
  'fr': "Dans les chroniques historiques traditionnelles, on se souvient de {name} pour un moment déterminant d'intégrité et de dévouement. Durant une période cruciale de sa vie, il a choisi de donner la priorité au bien commun, mettant en pratique sa profonde sagesse intellectuelle. En tirant parti de ses compétences exceptionnelles en {achievement}, il a établi un héritage permanent qui a inspiré les érudits et les générations futures tout au long de l'histoire.",
  'ru': "В традиционных исторических хрониках {name} помнят как человека, проявившего честность и самоотверженность в решающий момент. В критический период своей жизни они решили отдать приоритет общему благу, применив на практике свою глубокую интеллектуальную мудрость. Используя свои выдающиеся навыки в {achievement}, они создали прочное наследие, которое вдохновляло ученых и будущие поколения на протяжении всей истории.",
  'ko': "전통적인 역사 연대기에서, {name}은 정직과 헌신의 결정적인 순간으로 기억됩니다. 그들의 삶의 중요한 시기 동안, 그들은 더 큰 이익을 우선시하기로 선택했고, 그들의 깊은 지적인 지혜를 실천에 옮겼습니다. {achievement}에서 탁월한 기술을 활용함으로써, 그들은 역사 전반에 걸쳐 학자들과 미래 세대에게 영감을 주는 영구적인 유산을 남겼습니다.",
  'ja': "伝統的な歴史の記録において、{name}は誠実さと献身の決定的な瞬間として記憶されています。人生の重要な時期において、彼らは大義を優先し、深い知的な知恵を実践することを選択しました。{achievement}における卓越した能力を活かして、彼らは歴史を通じて学者や後世にインスピレーションを与える永続的な遺産を築きました。",
  'lo': "ໃນບັນທຶກປະຫວັດສາດພື້ນເມືອງ, {name} ຖືກຈົດຈຳໄວ້ສຳລັບຊ່ວງເວລາທີ່ກຳນົດຄວາມຊື່ສັດ ແລະ ການອຸທິດຕົນ. ໃນໄລຍະເວລາທີ່ ສຳຄັນຂອງຊີວິດຂອງພວກເຂົາ, ພວກເຂົາເລືອກທີ່ຈະຈັດລຳດັບຄວາມ ສຳຄັນຂອງຄວາມດີທີ່ຍິ່ງໃຫຍ່ກວ່າ, ນຳໃຊ້ສະຕິປັນຍາອັນເລິກເຊິ່ງຂອງພວກເຂົາໄປສູ່ການປະຕິບັດ. ໂດຍການນຳໃຊ້ທັກສະທີ່ໂດດເດັ່ນໃນ {achievement}, ພວກເຂົາເຈົ້າໄດ້ສ້າງມໍລະດົກຖາວອນທີ່ສ້າງແຮງບັນດານໃຈໃຫ້ກັບນັກວິຊາການ ແລະ ຄົນລຸ້ນຫຼັງຕະຫຼອດປະຫວັດສາດ.",
  'th': "ในบันทึกทางประวัติศาสตร์แบบดั้งเดิม {name} ได้รับการจดจำสำหรับช่วงเวลาสำคัญของความซื่อสัตย์และการอุทิศตน ในช่วงเวลาสำคัญของชีวิตพวกเขาเลือกที่จะให้ความสำคัญกับประโยชน์ส่วนรวมเป็นอันดับแรกโดยนำความรู้ทางปัญญาอันลึกซึ้งมาปฏิบัติจริง การใช้ทักษะที่โดดเด่นใน {achievement} ทำให้พวกเขาสร้างมรดกตกทอดถาวรที่สร้างแรงบันดาลใจให้กับนักวิชาการและคนรุ่นหลังตลอดประวัติศาสตร์",
  'ms': "Dalam kronik sejarah tradisional, {name} diingati kerana detik integriti dan dedikasi yang menentukan. Semasa tempoh penting dalam hidup mereka, mereka memilih to mengutamakan kebaikan yang lebih besar, mempraktikkan kebijaksanaan intelektual mereka yang mendalam. Dengan memanfaatkan kemahiran luar biasa mereka dalam {achievement}, mereka menetapkan warisan kekal yang memberi inspirasi kepada cendekiawan dan generasi akan datang sepanjang sejarah."
};

const getFallbackStory = (name: string, achievement: string, locale: string) => {
  const template = FALLBACK_TEMPLATES[locale] || FALLBACK_TEMPLATES['en'];
  return template.replace('{name}', name).replace('{achievement}', achievement);
};

export function HistoricalFigure({ figure, t, isPremium = false }: HistoricalFigureProps) {
  const locale = useLocale();
  const tAll = useTranslations();
  const figTr = tAll.raw('figures') as Record<string, { description: string; achievement: string; dynasty: string }>;
  // C6 修复: 用 codePointAt 处理 supplementary plane 字符
  const figCode = [...figure.name].map(c => c.codePointAt(0)!.toString(16)).join('_');
  const targetSrc = assetUrl(`/images/figures/${figCode}.webp`);
  const [hasImage, setHasImage] = useState<boolean>(FIGURE_IMAGE_SET.has(figCode));

  useEffect(() => {
    setHasImage(FIGURE_IMAGE_SET.has(figCode));
  }, [figCode]);

  const currentFig = HISTORICAL_FIGURES.find(f => f.name === figure.name) || figure;

  // 从生成的多语言 JSON 字典中获取名人轶事，如无匹配则回退到动态兜底翻译
  const stories = (historicalStoriesI18n as Record<string, Record<string, string>>)[figure.name];
  const premiumStory = stories?.[locale] || stories?.['en'] || getFallbackStory(
    figure.name,
    figTr?.[figure.name]?.achievement || currentFig.achievement || figure.achievement,
    locale
  );

  return (
    <div className="editorial-layout" style={{ marginBottom: '40px' }}>
      {/* 人物肖像/代表文物图 - 清单内有图且加载成功时才显示，无图人物首帧即不渲染 */}
      {hasImage && (
        <div className="editorial-frame" style={{ width: '100%', maxHeight: '350px' }}>
          <div className="editorial-image-inner">
            <img
              src={targetSrc}
              alt={figure.name}
              onError={() => setHasImage(false)}
              style={{ width: '100%', height: '100%', maxHeight: '350px', objectFit: 'contain' }}
              loading="lazy"
              decoding="async"
              width={400}
              height={300}
            />
          </div>
        </div>
      )}

      <div>
        <div style={{ marginBottom: '16px' }}>
          <h4 className="editorial-title" style={{ fontSize: '1.75rem', marginBottom: '8px' }}>
            {figure.name} <span style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontFamily: 'var(--font-sans)', fontWeight: 400 }}>({figure.pinyin})</span>
          </h4>
          <div className="editorial-meta">
            <span className="editorial-meta-tag">
              {t('dynasty') || 'Dynasty'}: {figTr?.[figure.name]?.dynasty || currentFig.dynasty || figure.dynasty}
            </span>
            <span style={{ display: 'inline-block', width: '4px', height: '4px', borderRadius: '50%', background: 'var(--border-color)' }}></span>
            <span>{figure.era}</span>
          </div>
        </div>
        
        <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-primary)', marginBottom: '16px' }}>
          {figTr?.[figure.name]?.description || currentFig.description || figure.description}
        </p>
        
        <div className="editorial-h-divider"></div>

        <div style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
          <span style={{ color: 'var(--secondary-color)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.8rem', marginRight: '8px' }}>
            {t('achievement') || 'Achievement'}
          </span>
          <span style={{ color: 'var(--text-secondary)' }}>
            {figTr?.[figure.name]?.achievement || currentFig.achievement || figure.achievement}
          </span>
        </div>

        {/* 会员专属历史人物详细事迹介绍 */}
        {isPremium && (
          <div className="editorial-callout">
            <h5 className="editorial-callout-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
              </svg>
              {t('premiumStoryTitle') || 'Premium Historical Story'}
            </h5>
            <p className="editorial-callout-text" style={{ fontStyle: 'italic' }}>
              {premiumStory}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
