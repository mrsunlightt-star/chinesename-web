# -*- coding: utf-8 -*-
"""
更新 11 种语言的 customSurnameHint 文案。

旧文案: "Optional — enter a surname if you want a specific one, or skip to use a random surname"
新文案: "Optional — enter a surname if you want a specific one, or skip"

用户反馈: 后半句 "use a random surname" 的 "random" 给人敷衍感,显得不尊重用户。
改为只提示"可跳过",不描述系统行为,既简洁又避免选词风险。
"""
import json
from pathlib import Path

# 11 种语言的新 hint 文案(只保留"可选 + 可跳过",不提系统行为)
NEW_HINTS = {
    "en": "Optional — enter a surname if you want a specific one, or skip",
    "es": "Opcional — ingresa un apellido si deseas uno específico, o omítelo",
    "pt-BR": "Opcional — insira um sobrenome se desejar um específico, ou pule",
    "de": "Optional — gib einen Nachnamen ein, wenn du einen bestimmten möchtest, oder überspringe",
    "fr": "Facultatif — entrez un nom de famille si vous en voulez un spécifique, ou ignorez",
    "ru": "Необязательно — введите фамилию, если хотите конкретную, или пропустите",
    "ko": "선택 사항 — 특정 성씨를 원하면 입력하고, 원하지 않으면 건너뛰세요",
    "ja": "任意 — 特定の姓を入力するか、スキップできます",
    "lo": "ອັບຊົນ — ປ້ອນນາມສະກຸນແລ້ວໃສ່ສະເພາະໃດໜຶ່ງ, ຫຼື ຂ້າມໄດ້",
    "th": "ไม่บังคับ — ป้อนนามสกุลหากต้องการเฉพาะเจาะจง หรือข้ามได้",
    "ms": "Pilihan — masukkan nama keluarga jika mahu yang khusus, atau langkau",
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
