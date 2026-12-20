# Zen Idle – Gravity Garden (Version 1.0)

Ein eigenständiges, browserbasiertes Gravity-Idle-Spiel. Die Spielmechanik nutzt fallende Kugeln, Kollisionen mit Hindernissen, Auszahlungskammern, Upgrades und Offline-Fortschritt.

## Starten

- `index.html` in einem aktuellen Browser öffnen.
- Für PWA-/Offline-Funktionen über HTTPS oder einen lokalen Webserver starten.
- Das Spiel benötigt keine externen Bibliotheken und keine Build-Schritte.

## Auf GitHub Pages veröffentlichen

1. Neues öffentliches oder privates Repository erstellen, z. B. `zen-idle`.
2. Alle Dateien aus diesem Ordner in das Repository hochladen (`index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `README.md`).
3. Unter **Settings → Pages** als Quelle `Deploy from a branch` wählen.
4. Branch `main`, Ordner `/ (root)` auswählen und speichern.
5. Nach dem GitHub-Pages-Deployment ist das Spiel unter der angezeigten Pages-Adresse erreichbar.

## Funktionen

- Physikbasierte Kugeln mit Schwerkraft, Kollisionen, Trails und Auszahlungszonen.
- Sieben Upgrade-Linien mit Einzel-, Zehner- und MAX-Kauf.
- Vier freischaltbare Gravitationskammern mit eigenen Peg-Mustern und Auszahlungen.
- Glückskugeln, Doppelimpuls und Gravitationsfeld.
- Forschungsstufen, sechs Meilensteine und Prestige mit dauerhaftem Bonus.
- Automatisches Speichern, manueller Export/Import und Offline-Einnahmen.
- PWA-Manifest und Service Worker für Installation und Offline-Caching auf HTTPS-Hosting.

## Spielstand

Der Spielstand wird lokal im Browser (`localStorage`) gespeichert. Exportiere ihn über die Einstellungen oder die Fußzeile, bevor du Browserdaten löschst oder das Gerät wechselst.

## Technische Hinweise

- Reines HTML, CSS und JavaScript; keine externen Abhängigkeiten.
- Zielplattformen: aktuelle mobile und Desktop-Browser.
- Offline-Einnahmen werden beim nächsten Öffnen anhand der gespeicherten Zeit berechnet; das Spiel simuliert nicht permanent im Hintergrund.
