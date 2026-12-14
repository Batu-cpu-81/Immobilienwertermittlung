# Immobilienwertermittlung – Projektregeln

Web-App von Immobilien Sterk (Ravensburg) zur Markteinschätzung von Immobilien.
Live: https://batu-cpu-81.github.io/Immobilienwertermittlung/ (GitHub Pages, Branch `main`, Ordner `/`).

## Aufbau der Dateien

- Die App ist bewusst **eine Datei**: `index.html` mit HTML, CSS und JS zusammen.
  Kein Build-Schritt, keine Frameworks, keine externen Bibliotheken.
- Dazu kommen nur: `manifest.json`, `sw.js` (Offline-Cache), `icon-192.png`, `icon-512.png`,
  damit man die App aufs Handy installieren kann.
- `.nojekyll` (leer) sorgt dafür, dass GitHub Pages die Dateien unverändert ausliefert. Nicht löschen.
- Wird eine neue Datei gebraucht, die offline verfügbar sein soll, muss sie in `sw.js` in `FILES`
  stehen; bei solchen Änderungen den Cache-Namen `C` hochzählen (z. B. `wertermittlung-v2`).

## Oberfläche

- Sprache: **Deutsch**, einfache Wörter. Zielgruppe: Makler beim Termin vor Ort (oft am Handy).
- Bewertung **nur im Vergleichswertverfahren** (ImmoWertV 2021).
  **Kein** Ertragswert und **kein** Sachwert anzeigen (die Abschnitte `#t-ertrag` und `#t-sach` bleiben ausgeblendet).
- 5 Schritte: **Objekt, Zustand, Lage & Extras, Marktwert, Bericht** (Array `STEPS`, aufgebaut in `buildWizard()`).
- Auswahlfelder als Tasten: `<select class="pills">` (Tasten erzeugt `initPills()`).
  Mehrfachauswahl über `.chkgrp` (`initChk()`), der Wert steht kommagetrennt im zugehörigen Feld.
- Alle Eingabefelder haben `data-k`. `getState()` liest sie aus, `setState()` schreibt sie zurück,
  `calc()` rechnet alles neu. Neue Felder immer mit `data-k` anlegen, sonst werden sie nicht gespeichert.

## claude.ai und eigenständige Version (STANDALONE)

Die gleiche Datei läuft auch als Artifact auf claude.ai. Dort gibt es
`window.claude.use('sample' | 'downloads' | 'db')`. Diese Stellen **nicht entfernen**.

Ohne claude.ai (`STANDALONE === true`) greifen Ersatzlösungen:
- Claude-Vergleich per Kopieren & Einfügen (`askPaste()`),
- PDF per Blob-Download (`savePdf()`),
- eigene Verkäufe in `localStorage` mit Export/Import (`localDb()`).

**Beide Wege müssen weiter funktionieren.**

## PDF-Bericht

- Wird mit eigenem JS erzeugt (`buildPdf()`, Inhalt aus `reportModel()`), ohne Bibliothek.
- Im PDF darf **nicht** stehen, dass Werte von Claude stammen.
- Der Stichtag ist **immer das Tagesdatum**.

## Bauteile (Modernisierung)

- Je Bauteil: saniert / original / sanierungsbedürftig plus Jahr.
- Alter der Sanierung: **bis 10 Jahre zählt das Bauteil voll, 11–20 Jahre halb, älter gar nicht.**

## Arbeitsablauf nach jeder Änderung

1. JS-Syntax prüfen (Skript aus `index.html` herausziehen und `node --check` darauf; ebenso `sw.js`).
2. Seite im Browser testen, z. B. mit Playwright über einen lokalen Server (`python3 -m http.server`):
   alle 5 Schritte durchklicken, PDF erzeugen, es dürfen keine Konsolenfehler auftreten.
3. Committen und pushen. **Commit-Nachrichten auf Deutsch.**
4. Dem Nutzer am Ende jeder Aufgabe kurz und ohne Fachchinesisch erklären, was geändert wurde.
