import urllib.request
import urllib.parse
import json

def translate_text(text, target_lang):
    try:
        url = f"https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl={target_lang}&dt=t&q={urllib.parse.quote(text)}"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            result = json.loads(response.read().decode('utf-8'))
            return "".join([part[0] for part in result[0] if part[0]])
    except Exception as e:
        print(f"Error translating '{text}' to {target_lang}: {e}")
        return text

print("Test Translation (en -> ja):", translate_text("Choose Your Plan", "ja"))
print("Test Translation (en -> th):", translate_text("Choose Your Plan", "th"))
