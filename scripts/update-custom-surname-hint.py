# -*- coding: utf-8 -*-
"""
更新 11 种语言的 customSurnameHint 文案。

旧文案: "Enter a single Chinese character as the surname"(描述格式)
新文案: "Optional — enter a surname if you want a specific one, or skip to use a random surname"(可选性说明)

用户反馈: 希望明确提示"可选可跳过",避免误以为必填。
"""
import json
from pathlib import Path

# 11 种语言的新 hint 文案
NEW_HINTS = {
    "en": "Optional — enter a surname if you want a specific one, or skip to use a random surname",
    "es": "Opcional — ingresa un apellido si deseas uno específico, o omítelo para usar uno aleatorio",
    "pt-BR": "Opcional — insira um sobrenome se desejar um específico, ou pule para usar um aleatório",
    "de": "Optional — gib einen Nachnamen ein, wenn du einen bestimmten möchtest, oder überspringe für einen zufälligen",
    "fr": "Facultatif — entrez un nom de famille si vous en voulez un spécifique, ou ignorez pour un nom aléatoire",
    "ru": "Необязательно — введите фамилию, если хотите конкретную, или пропустите для случайной",
    "ko": "선택 사항 — 특정 성씨를 원하면 입력하고, 건너뛰면 임의의 성씨가 사용됩니다",
    "ja": "任意 — 特定の姓を入力するか、スキップしてランダムな姓を使用できます",
    "lo": "ອັບຊົນ — ປ້ອນນາມສະກຸນແລ້ວໃສ່ສະເພາະໃດໜຶ່ງ, ຫຼື ຂ້າມໄປໃຊ້ແບບສຸ່ມ",
    "th": "ไม่บังคับ — ป้อนนามสกุลหากต้องการเฉพาะเจาะจง หรือข้ามเพื่อใช้แบบสุ่ม",
    "ms": "Pilihan — masukkan nama keluarga jika mahu yang khusus, atau langkau untuk gunakan secara rawak",
}


def main():
    msgs_dir = Path("messages")
    for locale, hint in NEW_HINTS.items():
        path = msgs_dir / f"{locale}.json"
        with open(path, "r", encoding="utf-8") as fp:
            messages = json.load(fp)

        # 定位到 generator.form.customSurnameHint
        form = messages.get("generator", {}).get("form", {})
        if not form:
            print(f"✗ {locale}: 缺少 generator.form 节点")
            continue

        old_hint = form.get("customSurnameHint", "")
        form["customSurnameHint"] = hint
        messages["generator"]["form"] = form

        with open(path, "w", encoding="utf-8") as fp:
            json.dump(messages, fp, ensure_ascii=False, indent=2)
            fp.write("\n")

        print(f"✓ {locale}: customSurnameHint 已更新")
        print(f"    旧: {old_hint}")
        print(f"    新: {hint}")


if __name__ == "__main__":
    main()
