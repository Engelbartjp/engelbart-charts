# engelbart-charts

Chart der Woche für https://engelbart.digital.

- `manifest.json`: Liste der Charts mit `publish`-Zeitpunkt (Dienstag 07:00 Europe/Berlin). Der jüngste Eintrag, dessen Zeitpunkt erreicht ist, wird auf der Seite gezeigt; ältere landen im Archiv.
- `charts/<JJJJ-wKW>.html`: statisches HTML-Fragment (`<article class="cw">`), ohne Script.
- Ausgeliefert über den Cloudflare Worker `engelbart-daten` (data.engelbart.digital/cotw.json).
