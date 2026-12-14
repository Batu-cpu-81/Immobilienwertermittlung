# Immobilienwertermittlung

Markteinschätzung im Vergleichswertverfahren (ImmoWertV 2021) in 5 Schritten.
Eine einzige Datei (`index.html`) und läuft im Browser, auf dem Handy auch als App mit eigenem Icon und offline.

## Auf GitHub veröffentlichen (einmalig, ca. 5 Minuten)

1. Auf github.com einloggen, oben rechts **+** → **New repository**.
2. Name z. B. `wertermittlung`. Sichtbarkeit: **Public** (GitHub Pages ist im kostenlosen Konto nur für öffentliche Repositories möglich).
   Hinweis: Im Code stehen keine Kundendaten. Eingaben bleiben immer nur im Browser des jeweiligen Geräts.
3. **Create repository** → auf der nächsten Seite **uploading an existing file** anklicken.
4. Alle Dateien aus diesem Ordner hineinziehen: `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `.nojekyll`, `README.md` → **Commit changes**.
5. Im Repository **Settings** → **Pages** → bei *Branch* `main` und `/ (root)` wählen → **Save**.
6. Nach 1–2 Minuten ist die App erreichbar unter
   `https://DEIN-GITHUB-NAME.github.io/wertermittlung/`

## Als App installieren

- **iPhone:** Link in Safari öffnen → Teilen → **Zum Home-Bildschirm**.
- **Android:** Link in Chrome öffnen → Menü ⋮ → **App installieren**.
- **PC (Chrome/Edge):** In der Adressleiste auf das Installieren-Symbol klicken.

## Unterschiede zur Version auf claude.ai

| Funktion | claude.ai | GitHub-Version |
|---|---|---|
| Vergleich von Claude | automatisch per Knopf | Anfrage kopieren → in claude.ai einfügen → Antwort zurückkopieren |
| PDF-Bericht | ✓ | ✓ |
| Eigene Verkäufe | online, auf allen Geräten | nur im jeweiligen Browser, Export/Import als Datei |
| Gespeicherte Bewertungen | im Browser | im Browser |
| Offline nutzbar | – | ✓ |

## Aktualisieren

Neue `index.html` im Repository hochladen (gleicher Dateiname) → **Commit changes**. Die App lädt die neue Version beim nächsten Öffnen mit Internet.
