# OSA – OnlineSportApp

OSA ist eine installierbare Progressive Web App (PWA) für Sport- und Intervall-Timer. Sie läuft ohne Framework und ohne Build-Schritt direkt im Browser.

## Funktionen

- Timer-Module mit Übungszeit, Pausenzeit und Satzzahl
- Übungsmodule mit optionalem Bild und Beschreibung
- Workouts mit beliebig vielen Übungen und Sätzen
- Satzverfolgung und Fortschritt
- Timer mit Start, Pause, Fortsetzen, Stopp und Reset
- Start-, Signal- und Endtöne mit einstellbarer Lautstärke
- Hell- und Dunkelmodus; Theme und Lautstärke werden gespeichert
- JSON-Import und -Export für Backups
- Offline-Cache und Wake-Lock-Unterstützung, soweit vom Browser angeboten

## Lokal starten

Im Projektordner:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Dann `http://127.0.0.1:8000` im Browser öffnen. Für Service Worker und PWA-Funktionen sollte die App über HTTP statt über `file://` geöffnet werden.

## Daten speichern

Module und Workouts werden im Browser unter `osa-app` in `localStorage` gespeichert. Theme und Lautstärke liegen unter `osa-settings`; ältere Einstellungen in `osa-app` werden beim ersten Laden übernommen. **Menü → Download JSON** exportiert Module, Workouts, Theme und Lautstärke. **Upload JSON** prüft Struktur und IDs vor dem Import und übernimmt Daten nur nach erfolgreicher Prüfung. Timer-Zeiten sind auf maximal 86400 Sekunden und Satzzahlen auf maximal 1000 begrenzt.

## GitHub Pages

1. In den Repository-Einstellungen **Pages** öffnen.
2. Bei **Build and deployment** **Deploy from a branch** wählen.
3. Branch `main` und Ordner `/ (root)` auswählen und speichern.

Die App ist dann unter `https://greebo777.github.io/OSA/` erreichbar. Die Projektdateien müssen im Repository-Root liegen; ein separater Build ist nicht nötig.

## Dateien

- `index.html`: Oberfläche, Styles und gesamte App-Logik
- `manifest.json`: PWA-Manifest
- `service-worker.js`: Offline-Cache und Update-Logik
- `start-sound.mp3`, `signal-sound.mp3`, `end-sound.mp3`: Töne
- `icon-192.png`, `icon-512.png`: App-Symbole
