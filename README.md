# engelbart-charts

Chart der Woche für https://engelbart.digital, auf Japanisch und Englisch, jeweils auch als PDF.

- `manifest.json`: Liste der Charts mit `publish`-Zeitpunkt (Dienstag 07:00 Europe/Berlin). Der jüngste Eintrag, dessen Zeitpunkt erreicht ist, wird auf der Seite gezeigt; ältere landen im Archiv. `week` und `title` sind Japanisch, `week_en` und `title_en` Englisch. Ohne `title_en` erscheint ein Chart nicht auf der englischen Seite.
- `charts/<JJJJ-wKW>.html`: statisches HTML-Fragment auf Japanisch (`<article class="cw">`), ohne Script.
- `charts/<JJJJ-wKW>.en.html`: dasselbe Fragment auf Englisch, gleiche Zahlen und gleicher Aufbau, ohne japanische Zeichen.
- `pdf/<JJJJ-wKW>-ja.pdf` und `pdf/<JJJJ-wKW>-en.pdf`: je eine Seite A4, erzeugt mit `python3 tools/pdf.py <JJJJ-wKW>`.
- Ausgeliefert werden die japanischen Fragmente über den Cloudflare Worker `engelbart-daten` (data.engelbart.digital/cotw.json), die englischen Fragmente und die PDFs über engelbart.digital/cotw/.

## Neuer Chart in dieser Reihenfolge

1. `charts/<ID>.html` und `charts/<ID>.en.html` schreiben. Englisch: gleiche Zahlen, natürliches britisches Englisch, „つまり“ heißt „In short“, Eigennamen in der offiziellen lateinischen Schreibweise nachschlagen. In beiden Fassungen keine Gedankenstriche, für Zeiträume im Japanischen 〜, im Englischen „to“. Wochenlabel im Englischen: „December 2026, week 4“.
2. `python3 tools/pdf.py <ID>` ausführen und beide PDFs ansehen. Voraussetzung: `pip install playwright pypdf`, Google Chrome oder Chromium, Schriften Inter und Noto Sans CJK JP. Das Skript bricht ab, wenn ein PDF mehr als eine Seite hat.
3. Zuletzt `manifest.json` ergänzen (mit `week_en` und `title_en`) und alles zusammen committen. Lässt sich das PDF nicht erzeugen, den Chart trotzdem veröffentlichen; die Seite blendet den PDF-Link dann aus.

## gesetze-ja.json

Japanische Übersetzungen der Gesetzestitel aus dem Bundestag (DIP), Schlüssel = DIP-Vorgangs-ID.
Der Daten-Worker (data.engelbart.digital/charts.json) ergänzt daraus `titel_ja`. Fehlt ein Eintrag,
zeigt die Seite nur den deutschen Titel. Neue Titel (Japanisch und Englisch) werden bei der Sonntags-Vorbereitung und am Montag ergänzt.

## gesetze-en.json

Englische Titel für die englische Seite, gleicher Schlüssel. Je Eintrag `en` (Titel), `art` (Herkunft) und `quelle` (Link, außer bei `eigen`).
DIP führt nur deutsche Titel. Deshalb gilt diese Reihenfolge, die erste passende Quelle gewinnt:

1. `tris`: Das Gesetz wurde der EU gemeldet. Dann den englischen Titel aus der EU-Datenbank TRIS wörtlich übernehmen (technical-regulation-information-system.ec.europa.eu).
2. `bund`: Bundesregierung oder Ministerium nutzt auf einer eigenen Seite einen englischen Namen. Diesen Namen verwenden, den Rest sachlich ergänzen.
3. `eu`: Das Gesetz setzt einen EU-Rechtsakt um. Nummer, Name und Begriffe des EU-Rechtsakts wörtlich aus der englischen Fassung in EUR-Lex übernehmen (zum Beispiel „European Digital Identity Wallet“), nie selbst übersetzen.
4. `eigen`: sachliche eigene Übersetzung. Namen bestehender deutscher Gesetze wie unter gesetze-im-internet.de (Translations).

Die Seite zeigt bei `tris` den Hinweis „EU database title“, bei allen anderen „unofficial translation“. Titel aus Kanzleien oder Presse sind nur Orientierung und zählen als `eigen`. EU-Begriffe gelten auch bei 1, 2 und 4 wie in EUR-Lex.
