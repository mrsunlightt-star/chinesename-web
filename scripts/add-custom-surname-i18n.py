#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
为 11 种语言文件注入 customSurname 相关 i18n 文案。
- generator.form.customSurnameLabel / Placeholder / Invalid / Hint
- result.surnameGenericOrigin
- pricing.dayPass.features 和 pricing.premium.features 各追加一项

注意: 项目实际使用 `generator` 命名空间(见 src/app/[locale]/generate/page.tsx
中 `useTranslations('generator')`),而非 brief 中所写的 `generate`。
本脚本据此修正为 `generator.form`。
"""

import json
from pathlib import Path

# 11 种语言的文案
I18N_CONTENT = {
    "en": {
        "form": {
            "customSurnameLabel": "Custom Surname (Optional)",
            "customSurnamePlaceholder": "e.g. 王",
            "customSurnameInvalid": "Please enter a common Chinese surname",
            "customSurnameHint": "Enter a single Chinese character as the surname"
        },
        "surnameGenericOrigin": "This is a valid Chinese surname. Detailed origin story is not yet available.",
        "pricingFeature": "Custom surname input — generate names sharing your family's surname"
    },
    "es": {
        "form": {
            "customSurnameLabel": "Apellido personalizado (Opcional)",
            "customSurnamePlaceholder": "ej. 王",
            "customSurnameInvalid": "Por favor, introduce un apellido chino común",
            "customSurnameHint": "Introduce un solo carácter chino como apellido"
        },
        "surnameGenericOrigin": "Este es un apellido chino válido. La historia de origen detallada aún no está disponible.",
        "pricingFeature": "Entrada de apellido personalizado — genera nombres que comparten el apellido de tu familia"
    },
    "pt-BR": {
        "form": {
            "customSurnameLabel": "Sobrenome personalizado (Opcional)",
            "customSurnamePlaceholder": "ex. 王",
            "customSurnameInvalid": "Por favor, insira um sobrenome chinês comum",
            "customSurnameHint": "Insira um único caractere chinês como sobrenome"
        },
        "surnameGenericOrigin": "Este é um sobrenome chinês válido. A história de origem detalhada ainda não está disponível.",
        "pricingFeature": "Entrada de sobrenome personalizado — gere nomes compartilhando o sobrenome da sua família"
    },
    "de": {
        "form": {
            "customSurnameLabel": "Benutzerdefinierter Nachname (Optional)",
            "customSurnamePlaceholder": "z.B. 王",
            "customSurnameInvalid": "Bitte geben Sie einen häufigen chinesischen Nachnamen ein",
            "customSurnameHint": "Geben Sie ein einzelnes chinesisches Zeichen als Nachnamen ein"
        },
        "surnameGenericOrigin": "Dies ist ein gültiger chinesischer Nachname. Die detaillierte Ursprungsgeschichte ist noch nicht verfügbar.",
        "pricingFeature": "Benutzerdefinierte Nachnameneingabe — generieren Sie Namen, die den Nachnamen Ihrer Familie teilen"
    },
    "fr": {
        "form": {
            "customSurnameLabel": "Nom de famille personnalisé (Optionnel)",
            "customSurnamePlaceholder": "ex. 王",
            "customSurnameInvalid": "Veuillez entrer un nom de famille chinois courant",
            "customSurnameHint": "Entrez un seul caractère chinois comme nom de famille"
        },
        "surnameGenericOrigin": "Ceci est un nom de famille chinois valide. L'histoire d'origine détaillée n'est pas encore disponible.",
        "pricingFeature": "Saisie de nom de famille personnalisé — générez des noms partageant le nom de famille de votre famille"
    },
    "ru": {
        "form": {
            "customSurnameLabel": "Пользовательская фамилия (Опционально)",
            "customSurnamePlaceholder": "напр. 王",
            "customSurnameInvalid": "Пожалуйста, введите распространённую китайскую фамилию",
            "customSurnameHint": "Введите один китайский иероглиф в качестве фамилии"
        },
        "surnameGenericOrigin": "Это действительная китайская фамилия. Подробная история происхождения пока недоступна.",
        "pricingFeature": "Ввод пользовательской фамилии — создавайте имена с общей фамилией вашей семьи"
    },
    "ko": {
        "form": {
            "customSurnameLabel": "사용자 지정 성씨 (선택)",
            "customSurnamePlaceholder": "예: 王",
            "customSurnameInvalid": "중국의 일반적인 성씨를 입력해 주세요",
            "customSurnameHint": "성씨로 사용할 중국어 한 글자를 입력하세요"
        },
        "surnameGenericOrigin": "이것은 유효한 중국 성씨입니다. 상세한 기원 이야기는 아직 제공되지 않습니다.",
        "pricingFeature": "사용자 지정 성씨 입력 — 가족의 성씨를 공유하는 이름 생성"
    },
    "ja": {
        "form": {
            "customSurnameLabel": "カスタム姓（任意）",
            "customSurnamePlaceholder": "例: 王",
            "customSurnameInvalid": "中国の一般的な姓を入力してください",
            "customSurnameHint": "姓として1つの漢字を入力してください"
        },
        "surnameGenericOrigin": "これは有効な中国の姓です。詳細な由来はまだありません。",
        "pricingFeature": "カスタム姓入力 — 家族の姓を共有する名前を生成"
    },
    "lo": {
        "form": {
            "customSurnameLabel": "ນາມສະກຸນແບບກຳນົດເອງ (ບໍ່ບັງຄັບ)",
            "customSurnamePlaceholder": "ຕ.ສ. 王",
            "customSurnameInvalid": "ກະລຸນາໃສ່ນາມສະກຸນຈີນທີ່ທົ່ວໄປ",
            "customSurnameHint": "ໃສ່ຕົວອັກສອນຈີນໜຶ່ງຕົວເປັນນາມສະກຸນ"
        },
        "surnameGenericOrigin": "ນີ້ແມ່ນນາມສະກຸນຈີນທີ່ຖືກຕ້ອງ. ເລື່ອງຕົ້ນກຳເນີດລາຍລະອຽດຍັງບໍ່ມີ.",
        "pricingFeature": "ການໃສ່ນາມສະກຸນແບບກຳນົດເອງ — ສ້າງຊື່ທີ່ແບ່ງປັນນາມສະກຸນຂອງຄອບຄົວ"
    },
    "th": {
        "form": {
            "customSurnameLabel": "นามสกุลกำหนดเอง (ไม่บังคับ)",
            "customSurnamePlaceholder": "เช่น 王",
            "customSurnameInvalid": "กรุณาใส่นามสกุลจีนที่ใช้กันทั่วไป",
            "customSurnameHint": "ใส่ตัวอักษรจีนหนึ่งตัวเป็นนามสกุล"
        },
        "surnameGenericOrigin": "นี่คือนามสกุลจีนที่ถูกต้อง เรื่องราวที่มาโดยละเอียดยังไม่พร้อมใช้งาน",
        "pricingFeature": "การป้อนนามสกุลกำหนดเอง — สร้างชื่อที่แบ่งปันนามสกุลของครอบครัวคุณ"
    },
    "ms": {
        "form": {
            "customSurnameLabel": "Nama keluarga tersuai (Pilihan)",
            "customSurnamePlaceholder": "cth. 王",
            "customSurnameInvalid": "Sila masukkan nama keluarga Cina yang biasa",
            "customSurnameHint": "Masukkan satu aksara Cina sebagai nama keluarga"
        },
        "surnameGenericOrigin": "Ini adalah nama keluarga Cina yang sah. Kisah asal-usul terperinci belum tersedia.",
        "pricingFeature": "Input nama keluarga tersuai — jana nama yang berkongsi nama keluarga keluarga anda"
    }
}


def main():
    msgs_dir = Path("messages")
    for locale, data in I18N_CONTENT.items():
        path = msgs_dir / f"{locale}.json"
        if not path.exists():
            print(f"✗ {locale}: 文件不存在 {path}")
            continue

        with open(path, "r", encoding="utf-8") as fp:
            messages = json.load(fp)

        # 1. generator.form 节点注入 customSurname 文案
        # (项目使用 `generator` 命名空间,与 generate/page.tsx 的 useTranslations('generator') 一致)
        if "generator" not in messages or "form" not in messages["generator"]:
            print(f"✗ {locale}: 缺少 generator.form 节点")
            continue
        form = messages["generator"]["form"]
        form["customSurnameLabel"] = data["form"]["customSurnameLabel"]
        form["customSurnamePlaceholder"] = data["form"]["customSurnamePlaceholder"]
        form["customSurnameInvalid"] = data["form"]["customSurnameInvalid"]
        form["customSurnameHint"] = data["form"]["customSurnameHint"]

        # 2. result 节点注入 surnameGenericOrigin
        if "result" not in messages:
            messages["result"] = {}
        messages["result"]["surnameGenericOrigin"] = data["surnameGenericOrigin"]

        # 3. pricing 权益文案追加(避免重复)
        # 使用精确字符串匹配做 dedup: brief 原本的 `any("surname" in f.lower() or "姓" in f)`
        # 会误伤已存在的 "Access all 100+ surname origin stories" 等合法项,导致 en premium 漏加。
        # 精确匹配既保证幂等(重跑不重复),又不与现有 feature 冲突。
        for tier in ["dayPass", "premium"]:
            if tier not in messages.get("pricing", {}):
                continue
            features = messages["pricing"][tier].get("features", [])
            if data["pricingFeature"] not in features:
                features.append(data["pricingFeature"])
                messages["pricing"][tier]["features"] = features

        with open(path, "w", encoding="utf-8") as fp:
            json.dump(messages, fp, ensure_ascii=False, indent=2)
            fp.write("\n")

        print(f"✓ {locale}: customSurname i18n 注入完成")


if __name__ == "__main__":
    main()
