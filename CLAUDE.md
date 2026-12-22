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
- Schritt 4 zeigt nur: das Ergebnis mit Rechenweg (`#s4res`), die verwendeten Verkäufe und die Recherche.
  Der Makler muss **keinen** Preis je m² eintragen: Die Felder `m_qm` und `m_stpw` liegen eingeklappt in
  `<details id="s4own">` „Preis je m² selbst festlegen (nur wenn nötig)“; ist `m_qm` gefüllt, klappt es auf und `#s4res`
  zeigt „Eigener Preis je m² aktiv“ mit Knopf zum Löschen (`data-clr-mqm`).
  Der alte Bereich „Rechenwege & Feinjustierung“ (`#f-detail`) ist ausgeblendet, seine Felder bleiben
  im Dokument, weil `calc()` sie nutzt. Die Tabelle „Vergleichsobjekte“, `vglman` und `vglbog` zählen
  nicht mehr. Standardwerte: Wertspanne ±5 %, Verhandlungsspielraum 5 %, Rundung 1.000 €.
- „Eigene Verkäufe“ ist eine eigene Seite (`#vdbwrap`), geöffnet über den Knopf oben bzw. `data-go="vdb"`.
- Alle Eingabefelder haben `data-k`. `getState()` liest sie aus, `setState()` schreibt sie zurück,
  `calc()` rechnet alles neu. Neue Felder immer mit `data-k` anlegen, sonst werden sie nicht gespeichert.

## claude.ai und eigenständige Version (STANDALONE)

Die gleiche Datei läuft auch als Artifact auf claude.ai. Dort gibt es
`window.claude.use('sample' | 'downloads' | 'db')`. Diese Stellen **nicht entfernen**.
Auf claude.ai bleibt der Knopf „Marktwert mit Claude ermitteln“ als Zusatz erhalten (nach einer Recherche heißt er
„Recherche mit Claude neu starten“, `kiLabel()`).

**Recherche zum Objekt auf claude.ai** (`runKi()`, Artifact-Freigabe `sample:{webSearch:true}`):
1. Internet-Recherche (`kiWebPrompt()`, `webSearch:true`, nur wenn `sample.limits().webSearch`): aktuelle Angebote
   vergleichbarer Objekte und Preisatlanten, Angebotspreise auf Kaufpreise umgerechnet → Referenzobjekt mit `basis_qm`,
   Bodenrichtwert, Stellplatzwert, Quellen. In diese Anfrage **nur** Lage ohne Hausnummer (`adrOhneNr()`) und allgemeine
   Merkmale (`kiWebObj()`), **keine** Miete, Kaufpreise, Freitexte oder Namen – Suchbegriffe können an Suchanbieter gehen.
2. Anpassung an das Objekt (`kiPrompt(rech)`, ohne Websuche, alle Angaben): 3 Durchläufe, der mittlere zählt;
   `basis_qm` und Referenzobjekt werden aus der Recherche übernommen. Ohne Websuche wie früher aus Marktkenntnis.
- Ergebnis in `ki_txt` (`web`, `recherche`, `quellen`, `fp`, `fpR`, `datum`). Claude trägt **kein** `m_qm` mehr ein:
  `kiRef()` liefert den Wert, `calc()` verrechnet ihn wie einen weiteren Verkauf mit Gewicht `MARKT_KI_K` = 1 neben den
  eigenen Verkäufen; er ersetzt dort die allgemeinen Durchschnittspreise (`marktRef()`, als Vergleich weiter angezeigt).
  Alte Bewertungen, deren `m_qm` gleich Claudes Wert ist, werden über `migrate()` (`vdb_v` 4) geleert.
- Quellen: nur echte Fundstellen der Websuche (`kiQuellen()`), nur https-Links, Text immer escapen.
- Beim Öffnen von Schritt 4 (`kiAutoRun()`): keine Recherche → starten; Objektangaben geändert (`kiFp()` über alle
  `q_`/`b_`-Felder) → neu rechnen; bei gleichen Grunddaten (`fpR`) wird die Internet-Recherche bis 30 Tage weiterverwendet.
- PDF/Bericht: „aktuelle Marktrecherche zu diesem Objekt … Quellen u. a. …“, **nie** „Claude“.

Die GitHub-Version (`STANDALONE === true`) zeigt **kein Claude**: keine Claude-Knöpfe, keine
Claude-Hinweise. Dort gilt:
- Der Preis je m² kommt **automatisch aus den eigenen Verkäufen** (`vdbMatch()`: gleiche Objektart,
  Fläche ± `vdb_fl` %, nicht älter als `vdb_jahre` (Standard 3 Jahre; alte Bewertungen mit 5 werden über
  `migrate()` und `vdb_v` auf 3 gesetzt), gleiche PLZ bzw. gleicher Ort – ohne Treffer automatisch die
  Umgebung), zeitlich auf heute angepasst. Oder der Makler trägt den Preis je m² selbst ein.
- **Marktlage / Preisentwicklung:** Feld `vdb_idx` leer (Standard) = automatisch aus den eigenen Verkäufen
  (`vdbTrend()`): je Gruppe (Wohnungen / Häuser / Mehrfamilien- und Geschäftshäuser, `TGRP`) eine Regression
  log(€/m²) ~ Zeit + Ort + Neubau + Größe + Baujahr (+ Haustyp) über die letzten `vdb_jahre` Jahre. So zählt
  nur die echte Marktbewegung (z. B. Wirkung der Bauzinsen), nicht ein zufällig höherer Neubau- oder Lageanteil.
  Unsichere Werte werden Richtung 0 gezogen (tau = 4 %/Jahr), Grenze ±10 %/Jahr, mindestens 12 Verkäufe über
  1½ Jahre, sonst keine Anpassung. Trägt der Makler einen Wert ein, gilt dieser. Gewerbe wird nicht angepasst.
  Alte Bewertungen mit dem früheren Standard 2 % werden über `migrate()` (`vdb_v` 3) auf automatisch gestellt.
- **Gewichtung** (`vdb_gew`, Standard ja; `vdbWeight()`, `wStats()`): Jeder passende Verkauf bekommt ein Gewicht aus
  Wohnfläche, Baujahr und Alter des Verkaufs; jeder Teil halbiert sich bei 20 % Flächenunterschied, 20 Jahren Baujahr-Unterschied
  bzw. 2 Jahren Alter (fehlt das Baujahr beim Verkauf: halb). Mittelwert, Median und Streuung sind gewichtet; bei „nein“
  rechnet die App genau wie vorher ungewichtet. Schritt 4 zeigt den Anteil jedes Verkaufs am Ergebnis, der Bericht einen Satz dazu.
- Rangfolge für den Vergleichsfaktor: Feld „Preis je m²“ (`m_qm`) > automatisch aus eigenen Verkäufen plus Marktrecherche > nur Marktrecherche.
  Auf claude.ai ist „Marktrecherche“ die Recherche zu genau diesem Objekt (`kiRef()`), sonst die Tabelle `MARKT`.
- **Marktrecherche** (`MARKT`, `MQ`, `MSTAND`, `marktRef()`, Einstellung `vdb_mr`, Standard ja): öffentliche Durchschnittspreise
  je m² für Wohnungen und Häuser je Ort in der Region (PLZ 88…) aus immowelt, ImmoScout24 und Engel & Völkers; Wert für den Ort =
  Mittel der Quellen. Steht der Ort nicht in der Liste (oder fehlt er), gilt der Durchschnitt Landkreis Ravensburg (`_kreis`),
  so rechnet die App immer selbst. Mehrfamilien- und Wohn-/Geschäftshäuser: Wohnungspreis × `MMFH` (0,8), grober Richtwert.
  Nur Gewerbe hat keine Recherche. Bei Neubau (Baujahr ab heute − 2) Zuschlag `MNEU` (Wohnung +45 %, Haus/MFH +35 %). Ab 8 eigenen Verkäufen in Orten
  mit Recherche wird das Niveau an den echten Kaufpreisen abgeglichen (`marktKal()`: Median Kaufpreis/Recherche, höchstens ±15 %,
  läuft nur im Browser). Die Recherche zählt in `calc()` wie ein weiterer Verkauf mit Gewicht `MARKT_K` = 0,5 neben den gewichteten
  eigenen Verkäufen; ohne passende eigene Verkäufe ist sie allein die Grundlage (Hinweis in der Seitenleiste). Schritt 4 zeigt Quellen,
  Zuschlag, Abgleich, Anteil und „Eure Verkäufe allein“; der Bericht nennt Quellen und Anteil. Bei „nein“ nur Vergleich plus Knopf
  „Diesen Preis je m² übernehmen“. Nur öffentliche Marktzahlen ins Repository, keine eigenen Verkaufsdaten. Werte ab und zu aktualisieren.
- PDF per Blob-Download (`savePdf()`).
- Eigene Verkäufe in `localStorage` mit Export/Import (`localDb()`).
- `askPaste()`/`runKi()` bleiben im Code, die Knöpfe (`.kib`) sind in dieser Version ausgeblendet.

**Beide Wege müssen weiter funktionieren.**

## Datenschutz

- Das Repository und die GitHub-Pages-Seite sind **öffentlich**.
- Verkaufsdaten, Kundendaten oder Kaufpreise **nie** in das Repository oder in `index.html` schreiben.
  Verkaufslisten des Maklers werden nur als Importdatei (JSON) übergeben und bleiben auf seinen Geräten.
- Import unter „Eigene Verkäufe“: Excel (.xlsx, eigener Leser `readXlsx()` ohne Bibliothek),
  CSV (`readCsv()`, Trennzeichen ; , oder Tab) oder Export-Datei (.json). Spalten werden über die
  Überschrift erkannt (`VCOL`), Objektart/Datum/Zustand über `vArt()`, `vDate()`, `vZust()`.
  Ungültige Zeilen werden mit Grund gemeldet (gruppiert mit Zeilennummern), doppelte übersprungen.
- Auch die Vertragsliste des Maklers (Titelzeilen, „OBJEKT Straße, PLZ, Ort“, Namen, Provisionen) wird gelesen:
  Namen/Provisionen werden ignoriert, Vermietungen, Erbpacht, Grundstücke, Garagen und Bewertungen werden
  nur gezählt (`VNO`), Summen- und Zusatzzeilen still übersprungen. Fehlt das Datum, zählt die nächste Datumsspalte.
  Ohne Spalte „Wohnfläche“ bricht der Import mit klarer Meldung ab (ohne Fläche kein Preis je m²).
- Fehlt die PLZ, wird der Ort verglichen (`ortOf()`, Kürzel wie RV, WGT, FN werden ausgeschrieben).
- Format der Export-/Importdatei (.json): Array mit Objekten
  `{adr, plz, ort, art, wfl, kp, dat: "JJJJ-MM", bj, zustand, notiz}`; `art` ist einer der Schlüssel aus `MEN`
  (etw, efh, zfh, bung, rh, rmh, mfh, wgh, gew), `kp` ohne Stellplatz.

## Genauigkeit

- **Treffsicherheit:** Jeder Verkauf kann `est` haben (Einschätzung der App damals, Feld „Unsere Einschätzung damals“,
  beim Import Spalte „Einschätzung“). `computeKal()` bildet den Median von Kaufpreis/Einschätzung − 1, je Objektart
  (ab 3 Verkäufen) sonst über alle (ab 3), begrenzt auf ±15 %. `calc()` multipliziert den Marktwert damit (`mwRoh` = vorher),
  abschaltbar über `kal_on`. „Aktuelles Objekt übernehmen“ trägt `mwRoh` als Einschätzung ein (ohne Korrektur, sonst Rückkopplung).
- **Claude auf claude.ai:** `runKi()` fragt 3-mal parallel, nimmt den mittleren Durchlauf (Median nach €/m²) und speichert
  die Spanne in `ki_txt.laeufe`; über 8 % Abweichung erscheint ein Warnhinweis.

## Eigentumswohnung: MEA und Erhaltungsrücklage

- Feld `q_mea` (Miteigentumsanteil) mit Bezug `q_mea_n` (1.000 / 10.000 / 100.000, Standard 1.000) unter „Unterlagen & Kosten“.
- `rlAnteil(S)`: Anteil der Wohnung an der Rücklage = `q_rl_ant`, sonst `q_rl_ges` × MEA / Bezug. `#c-rl` zeigt Anteil und €/m²
  Wohnfläche; unter 10 €/m² bei Gebäuden älter als 15 Jahre Hinweis in der Seitenleiste. Bericht/PDF über `etwInfo()`.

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
