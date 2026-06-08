# -*- coding: utf-8 -*-
import sys

# Append paths to load data
sys.path.append("/Users/sunqiqi/Chinesename")

# Since we cannot easily import TypeScript files directly in standard python without parsing, 
# let's write a simple script to parse the TS files using string matching.

surnames_path = "/Users/sunqiqi/Chinesename/src/data/surnames.ts"
figures_path = "/Users/sunqiqi/Chinesename/src/data/historical-figures.ts"

# Parse surnames
surnames = []
with open(surnames_path, 'r', encoding='utf-8') as f:
    for line in f:
        if '"character":' in line:
            char = line.split('"character":')[1].split(',')[0].strip().replace('"', '').replace("'", "")
            surnames.append(char)

# Parse historical figures
figures = []
with open(figures_path, 'r', encoding='utf-8') as f:
    current_fig = None
    for line in f:
        if 'name:' in line:
            name = line.split('name:')[1].split(',')[0].strip().replace('"', '').replace("'", "")
            current_fig = {"name": name}
            figures.append(current_fig)

print(f"Total Surnames in DB: {len(surnames)}")
print(f"Total Historical Figures in DB: {len(figures)}")

# Check matching
matched_surnames = set()
for fig in figures:
    fig_name = fig["name"]
    # Check if figure name starts with any of our surnames
    for s in surnames:
        if fig_name.startswith(s):
            matched_surnames.add(s)
            break

print("\n--- Surnames with matching Historical Figures ---")
print(", ".join(sorted(list(matched_surnames))))
print(f"Count: {len(matched_surnames)} out of {len(surnames)}")

missing = [s for s in surnames if s not in matched_surnames]
print("\n--- Top 30 missing surnames that do NOT have a historical figure yet ---")
print(", ".join(missing[:30]))
print(f"Total missing: {len(missing)}")
