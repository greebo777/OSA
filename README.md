# OSA – OnlineSportApp

OSA ist eine installierbare Progressive Web App (PWA) für Sport- und Intervall-Timer. Sie läuft ohne Framework und ohne Build-Schritt direkt im Browser.

## Funktionen

- Eigenständige Übungen wie „Plank“ oder „Sit-ups“ mit optionalem Bild und Beschreibung
- Eigene Reiter auf der Startseite für **Übungen** und **Module**
- Module für Timer oder Wiederholungen; beide können mehrere bereits erstellte Übungen enthalten
- Timer-Module mit manueller Übungsreihenfolge, individuellen Übungs- und Pausenzeiten sowie Satzzahl; Wiederholungs-Module mit Wiederholungszahl
- Optionale Pause ohne Zeitlimit: „bis Start drücken“ beendet die Pause und geht zur nächsten Phase; individuell konfigurierte Module enthalten auch eine Pause nach der letzten Übung
- Workouts mit beliebig vielen Modulen und Satzverfolgung
- Timer mit Start, Pause, Fortsetzen, Stopp, Reset und Zurückspringen; Phasen sind auch direkt anklickbar
- Zwischen allen automatisch folgenden Phasen liegt ein 1-Sekunden-Übergang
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

Übungen, Module und Workouts werden im Browser unter `osa-app` in `localStorage` gespeichert. Das Datenmodell verwendet die Hierarchie **Workout → Modul → Übungen**. Timer-Module speichern die manuelle Reihenfolge in `exerciseIds`; optionale individuelle Werte liegen in `config.exerciseSettings` (`duration`, `pauseAfter`, `pauseMode`). Module ohne diese optionalen Felder verwenden weiterhin die gemeinsamen Standardzeiten. Ältere Stände mit Übungsmodulen werden beim Laden automatisch migriert; Workout-Fortschritt und Einstellungen bleiben erhalten. Theme und Lautstärke liegen unter `osa-settings`; ältere Einstellungen in `osa-app` werden beim ersten Laden übernommen. **Menü → Download JSON** exportiert Übungen, Module, Workouts, Theme und Lautstärke. **Upload JSON** akzeptiert neue und alte Backups, prüft Struktur und IDs vor dem Import und übernimmt Daten nur nach erfolgreicher Prüfung. Timer-Zeiten sind auf maximal 86400 Sekunden und Satzzahlen beziehungsweise Wiederholungen auf maximal 1000 begrenzt.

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
