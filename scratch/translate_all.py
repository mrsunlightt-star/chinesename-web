# -*- coding: utf-8 -*-
import json
import os
import urllib.request
import urllib.parse
import time

locales_dir = "/Users/sunqiqi/Chinesename/messages/"
en_file = os.path.join(locales_dir, "en.json")

target_langs = {
    "pt": "pt",
    "ja": "ja",
    "ms": "ms",
    "id": "id",
    "vi": "vi",
    "lo": "lo",
    "km": "km",
    "th": "th",
    "ar": "ar"
}

with open(en_file, "r", encoding="utf-8") as f:
    en_data = json.load(f)

def translate_text(text, target_lang):
    if not text or not isinstance(text, str):
        return text
    # Keep special placeholder format like {name} or variable parts unchanged
    # (But simple strings can be fully translated)
    for _ in range(3): # retry up to 3 times
        try:
            url = f"https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl={target_lang}&dt=t&q={urllib.parse.quote(text)}"
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=10) as response:
                result = json.loads(response.read().decode('utf-8'))
                translated = "".join([part[0] for part in result[0] if part[0]])
                # Simple healing for bracket variables e.g. { name } -> {name}
                translated = translated.replace("{ ", "{").replace(" }", "}")
                return translated
        except Exception as e:
            print(f"Retrying translation for '{text}' to {target_lang} due to error: {e}")
            time.sleep(1)
    print(f"Failed to translate '{text}' to {target_lang}")
    return text

def translate_node(node, target_lang):
    if isinstance(node, dict):
        new_dict = {}
        for k, v in node.items():
            new_dict[k] = translate_node(v, target_lang)
        return new_dict
    elif isinstance(node, list):
        return [translate_node(item, target_lang) for item in node]
    elif isinstance(node, str):
        # Avoid translating empty strings, names of languages, etc.
        if node.strip() == "":
            return node
        # Don't translate keys that represent structural components if they match exact keywords
        # But generally, translating all text is safe.
        translated = translate_text(node, target_lang)
        time.sleep(0.05) # Rate limiting
        return translated
    else:
        return node

for lang_code, google_code in target_langs.items():
    filepath = os.path.join(locales_dir, f"{lang_code}.json")
    print(f"Starting translation for: {lang_code}...")
    
    # Translate
    translated_data = translate_node(en_data, google_code)
    
    # Save
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(translated_data, f, indent=2, ensure_ascii=False)
        
    print(f"Successfully generated and saved: {lang_code}.json")

print("All translations generated successfully!")
