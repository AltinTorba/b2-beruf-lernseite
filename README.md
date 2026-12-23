# B2 Beruf – Lernseite für telc Deutsch B2·Beruf

Eine kleine Lernseite (eine einzige HTML-Datei) zur Vorbereitung auf **telc Deutsch B2·Beruf**.
Sie ist im Gespräch mit Claude entstanden und wächst bei jeder Übung weiter.

**Live-Seite (GitHub Pages):** `https://<DEIN-NAME>.github.io/<REPO-NAME>/`

## Was die Seite kann

- **Karten, Hören, Lücke, Erklärung:** vier Übungsarten für Wörter und Redemittel.
- **Fehler:** deine eigenen Fehler mit Lösung (zuerst verdeckt) und Grund.
- **Hörliste:** alles vorlesen lassen, mit Pause, Stopp, Wiederholungen, farbigem Mitlesen und Erklärung.
- **Ampel und Zonen:** Schwer (rot), Mittel (orange), Leicht (grün), Gelernt, Beherrscht, mit Rahmen in der Zonenfarbe.
- **Stimme:** Tempo und Stimme wählbar (die Stimmen kommen vom Handy).
- **i-Hinweise** zu jedem Bereich und **Spracheingabe** (🎤) bei den Eingabefeldern.
- **B2-Redemittel:** 37 Ausdrücke nach Thema und Unterthema, dazu eigene (der Tab heißt auf dieser Seite noch „B2-Redewendungen“).
- **B2-Mündliche Themen:** acht Themen mit Fragen, Redemitteln und Notizfeld.
- Läuft **offline** und speichert den Fortschritt im Browser (`localStorage`).

## Dateien

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | die Lernseite (wird von GitHub Pages angezeigt) |
| `docs/HANDBUCH.md` | Bedienungsanleitung und Funktionsweise |
| `docs/INSTRUKTION.md` | die Projekt-Anweisung für Claude zum Kopieren |
| `docs/PROMPTS.md` | alle wichtigen Prompts (**nur lokal**, nicht auf GitHub) |
| `docs/CHAT-VERLAUF.md` | Zusammenfassung des ganzen Chats (**nur lokal**) |
| `docs/GITHUB-PROMPT.md` | Prompt und Befehle, um das Projekt auf GitHub zu bringen |
| `memory/GEDAECHTNIS.md` | Export des Projektgedächtnisses von Claude (**nur lokal**) |
| `privat/b2-beruf-privat.html` | private Lernseite mit der ganzen Redemittel-Liste (**nur lokal**) |
| `.gitignore` | legt fest, was nicht auf GitHub kommt |
| `daten/WORTSCHATZ.md` | alle Wörter mit Erklärungen (automatisch erzeugt) |
| `daten/FEHLER.md` | alle Fehler und Korrekturen (automatisch erzeugt) |
| `scripts/generate-md.mjs` | erzeugt die beiden Dateien in `daten/` aus `index.html` |

## Schnellstart

1. Seite öffnen (Link oben) oder `index.html` lokal im Browser öffnen.
2. Auf dem iPhone in **Safari** öffnen und optional zum Home-Bildschirm hinzufügen.
3. Stimme einstellen: **Stimme: Tempo und Sprecher**.

## Aktualisieren, wenn neue Wörter dazukommen

1. In Claude üben. Claude trägt neue Wörter und Fehler in das Artefakt ein und stellt `wortschatz-b2-beruf.html` bereit.
2. Die Datei herunterladen und als `index.html` in diesen Ordner kopieren (alte Datei ersetzen).
3. `node scripts/generate-md.mjs` ausführen (aktualisiert `daten/`).
4. `git add -A && git commit -m "Update: neue Wörter" && git push`
5. GitHub Pages zeigt die neue Version nach ein bis zwei Minuten.

Mehr dazu in [docs/HANDBUCH.md](docs/HANDBUCH.md).

## Was nicht auf GitHub kommt

Die Datei `.gitignore` schließt private Dateien aus: `privat/`, `memory/`, `rezerv/`, `docs/CHAT-VERLAUF.md` und `docs/PROMPTS.md`. Sie bleiben auf dem Computer.
Wichtig: Die private Seite nicht als `index.html` kopieren, sonst wird die Redemittel-Liste veröffentlicht.

## Hinweis

Der Lernfortschritt (Ampel, Zonen, eigene Wörter) liegt im Browser des jeweiligen Geräts und der jeweiligen Version der Seite. Er wird nicht zwischen Artefakt, Datei und GitHub-Seite synchronisiert.
