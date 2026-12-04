import os
import json
from pdf2image import convert_from_path
from paths import PDF_DIR, JSON_OUT,JS_OUT, POPPLER_PATH, years


dokumente = []


for year in years:
    year_pdf_dir = os.path.join(PDF_DIR, year)
    year_thumb_dir = os.path.join(year_pdf_dir, "thumbs")
    # Ordner erstellen falls nicht vorhanden
    os.makedirs(year_thumb_dir, exist_ok=True)
    for file in os.listdir(year_pdf_dir):
        if file.lower().endswith(".pdf"):
            pdf_path = os.path.join(year_pdf_dir, file)
            thumb_name = os.path.splitext(file)[0] + ".png"
            thumb_path = os.path.join(year_thumb_dir, thumb_name)

            # 1. Mini-PNG erstellen (falls noch nicht vorhanden)
            if not os.path.exists(thumb_path):
                print(f"Generiere Vorschau für {file}...")
                images = convert_from_path(pdf_path, first_page=1, last_page=1, dpi=72, poppler_path=POPPLER_PATH)
                if images:
                    # Bild verkleinern für schnelle Ladezeiten
                    images[0].thumbnail((300, 400))
                    images[0].save(thumb_path, "PNG")

            # 2. Metadaten für JSON erfassen
            dokumente.append({
                "titel": os.path.splitext(file)[0].replace("_", " "),
                "pfad": pdf_path,
                "thumb": thumb_path,
                "year": year,
                "date": "year month dd",
                "Kategorie": "Kategorie"
            })

# 3. JSON-Datei erstellen
with open(JSON_OUT, "w", encoding="utf-8") as f:
    json.dump(dokumente, f, ensure_ascii=False, indent=2)

# JS-Datei erstellen
js_content = f"const MEINE_BRIEFE = {json.dumps(dokumente, ensure_ascii=False, indent=2)};"

# Als "daten.js" speichern
with open(JS_OUT, "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Fertig! {len(dokumente)} Dokumente indiziert.")