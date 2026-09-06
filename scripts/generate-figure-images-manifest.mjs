/**
 * 人物配图 manifest 生成脚本
 *
 * 扫描 public/images/figures/ 下已有的 .webp 文件，生成有图人物清单
 * src/data/figure-images.json，供 HistoricalFigure 组件在首帧判断
 * 是否渲染图片（避免 404 后才知道无图导致的空框闪烁）。
 *
 * 新增/删除人物图片后需重新运行：node scripts/generate-figure-images-manifest.mjs
 */
import fs from 'fs';
import path from 'path';

const FIG_DIR = path.join(process.cwd(), 'public/images/figures');
const OUT = path.join(process.cwd(), 'src/data/figure-images.json');

const codes = fs.readdirSync(FIG_DIR)
  .filter(f => f.endsWith('.webp'))
  .map(f => f.replace('.webp', ''))
  .sort();

fs.writeFileSync(OUT, JSON.stringify(codes, null, 2) + '\n');
console.log(`已生成 ${OUT}：${codes.length} 个人物配图`);
