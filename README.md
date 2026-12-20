# Zen Idle – Gravity Garden (Version 1.2)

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
- Acht Upgrade-Linien mit Einzel-, Zehner- und MAX-Kauf.
- Vier freischaltbare Gravitationskammern mit eigenen Peg-Mustern und Auszahlungen.
- Glückskugeln, Doppelimpuls, Gravitationsfeld und den seltenen Echo-Tipper (verdoppelt jeden Abwurf).
- Forschungsstufen, sechs Meilensteine und Prestige mit dauerhaftem Bonus.
- Automatisches Speichern, manueller Export/Import und Offline-Einnahmen mit sichtbarer Rückkehr-Zusammenfassung.
- PWA-Manifest und Service Worker für Installation und Offline-Caching auf HTTPS-Hosting.

## Spielstand

Der Spielstand wird lokal im Browser (`localStorage`) gespeichert. Exportiere ihn über die Einstellungen oder die Fußzeile, bevor du Browserdaten löschst oder das Gerät wechselst.

## Technische Hinweise

- Reines HTML, CSS und JavaScript; keine externen Abhängigkeiten.
- Zielplattformen: aktuelle mobile und Desktop-Browser.
- Offline-Einnahmen werden beim nächsten Öffnen anhand der gespeicherten Zeit und der zuletzt gespeicherten Produktionsrate berechnet. Standardmäßig werden bis zu 8 Stunden angerechnet; das Zeitlimit steigt mit den Traumfluss-Stufen auf 8, 12, 16, 20, 24 und maximal 26 Stunden. Die Offline-Effizienz startet bei 50 % und steigt in 10-Prozentpunkten pro Stufe bis auf 100 % auf Stufe 5 (Stufen 0–5: 50 %, 60 %, 70 %, 80 %, 90 %, 100 %). Das Spiel simuliert nicht permanent im Hintergrund. Der Echo-Tipper ist ein sehr teures Endgame-Upgrade (10.000.000 ◈), das erst nach Freischaltung aller vier Kammern gekauft werden kann. Er verdoppelt jeden Abwurf und bleibt auch nach Prestige aktiv.
