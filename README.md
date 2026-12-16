# engelbart-charts

Chart der Woche für https://engelbart.digital.

- `manifest.json`: Liste der Charts mit `publish`-Zeitpunkt (Dienstag 07:00 Europe/Berlin). Der jüngste Eintrag, dessen Zeitpunkt erreicht ist, wird auf der Seite gezeigt; ältere landen im Archiv.
- `charts/<JJJJ-wKW>.html`: statisches HTML-Fragment (`<article class="cw">`), ohne Script.
- Ausgeliefert über den Cloudflare Worker `engelbart-daten` (data.engelbart.digital/cotw.json).

## gesetze-ja.json

Japanische Übersetzungen der Gesetzestitel aus dem Bundestag (DIP), Schlüssel = DIP-Vorgangs-ID.
Der Daten-Worker (data.engelbart.digital/charts.json) ergänzt daraus `titel_ja`. Fehlt ein Eintrag,
zeigt die Seite nur den deutschen Titel. Neue Titel werden bei der Sonntags-Vorbereitung ergänzt.
