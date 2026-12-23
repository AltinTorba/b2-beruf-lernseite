# Handbuch: B2 Beruf – Lernseite

## 1. Überblick

Das Projekt besteht aus fünf Teilen, die zusammenarbeiten:

1. **Claude-Projekt „B2 für Beruf“** mit der **Anweisung** (siehe `INSTRUKTION.md`).
2. **Artefakt „Wortschatz B2 Beruf“** in Claude. Das ist die Lernseite, die Claude bei jeder Übung aktualisiert.
3. **HTML-Datei** `wortschatz-b2-beruf.html`. Das ist dieselbe Seite als Datei für dein Handy, auch ohne Internet.
4. **Projektgedächtnis** (`memory/GEDAECHTNIS.md`). Claude merkt sich dort dauerhafte Dinge: Ziel, Sprache, Wörter, Fehlerthemen.
5. **GitHub-Repository und GitHub Pages.** Die Seite ist zusätzlich öffentlich als Webseite erreichbar und hat einen Verlauf.

## 2. Einrichtung in Claude

1. Neues Projekt anlegen, zum Beispiel „B2 für Beruf“.
2. Die Anweisung aus `docs/INSTRUKTION.md` in die Projekt-Anweisung einfügen. Link zum Artefakt anpassen.
3. Das Artefakt einmal erstellen lassen (Claude baut es beim ersten Wunsch nach einer Lernseite).
4. Optional die HTML-Datei als Projektdatei hinzufügen. Dann sieht Claude sie in jedem Chat im Projekt.
5. In einem neuen Chat im Projekt sagt Claude dir die Routine und beginnt mit der ersten Übung.

## 3. Tägliche Routine (30 bis 45 Minuten)

1. **Schreiben:** formelle E-Mail oder Beschwerde. Claude korrigiert, erklärt kurz und gibt einen besseren Satz.
2. **Sprechen:** Rollenspiel (Telefonat, Meeting, Präsentation).
3. **Wortschatz:** 10 neue Redemittel pro Tag. Am nächsten Tag macht Claude einen Test.
4. **Grammatik:** Konnektoren, Passiv, Konjunktiv II, Nominalisierung, Relativsätze.
5. **Einmal pro Woche:** Prüfungssimulation unter Zeitdruck.

Nach jeder Übung trägt Claude **neue Wörter, Redemittel und deine Fehler mit Korrektur** in das Artefakt ein und stellt die HTML-Datei bereit.

## 4. Wie neue Wörter in die Seite kommen

1. Du übst im Chat und schreibst auf Deutsch (oder diktierst).
2. Claude korrigiert deine Sätze und nennt neue Wörter.
3. Claude ändert das Artefakt mit kleinen Änderungen (nicht neu bauen).
4. Claude stellt die aktualisierte Datei `wortschatz-b2-beruf.html` bereit.
5. Du ersetzt die alte Datei auf dem Handy. Im Artefakt lädst du die Seite neu.
6. Optional: Du kopierst die Datei als `index.html` ins GitHub-Repository und pushst (siehe Abschnitt 8).

Claude kann nicht von selbst handeln, wenn ein Chat endet. Darum geschieht das Eintragen **nach jeder Übung**.

## 5. Die Lernseite

### Tabs

| Tab | Was du dort machst |
|---|---|
| **Karten** | Wort ansehen, Beispielsatz zeigen, Satz nachsprechen, dich bewerten (Gewusst / Noch nicht). Dazu Erklärung „Im Satz (B2)“, einfache Erklärung (B1), B2-Hinweis und Merkhilfe. |
| **Hören** | Satz anhören, das fehlende Wort schreiben, prüfen, Erklärung anhören. |
| **Lücke** | Lückensatz ausfüllen, in der richtigen Form. |
| **Erklärung** | Erklärung lesen und das Wort finden. Der Anfangsbuchstabe hilft. |
| **Fehler** | Deine falschen Sätze. Die Lösung ist zuerst verdeckt (Lösung zeigen). |
| **Zonen** | Übersicht der fünf Zonen mit Statistik (Wörter und Korrekturen). Tippe auf eine Zone, um nur ihre Einträge zu sehen und zu hören. |
| **Hörliste** | Alles vorlesen lassen. Die wichtigste Ansicht. |
| **B2-Redemittel** | Ausdrücke nach Thema und Unterthema (auf der öffentlichen Seite heißt der Tab noch „B2-Redewendungen“). Die private Seite kann hier mehr, siehe unten. |
| **B2-Mündliche Themen** | Acht Themen mit Fragen, Redemitteln, Notizfeld und Häkchen „Vorbereitet“. |

### Hörliste

Feste Leiste oben (bleibt beim Scrollen sichtbar):

- **▶ Alles** liest die sichtbare Gruppe vor. Sobald du Einträge ankreuzt, heißt der Knopf **▶ Auswahl (n)**. Nach jedem fertig gelesenen Eintrag verschwindet das Häkchen, und die Zahl sinkt.
- **II** Pause (leuchtet blau, nochmal tippen = weiter). **■** Stopp (danach beginnt alles von vorn).
- **↻ 1x** Wiederholungen pro Eintrag (1x bis 10x).
- Schalter **Wort&Satz | Korrektur** mit Zahlen, die beim Lesen herunterzählen.

Darunter: **Erkl.** (Erklärung mitlesen), **✓ Alle** und **✕ Keine**, der Bereich **Wort&Satz&Korrektur-Zonen**, Filter (Alle, Neu, rot, orange, grün) und die Liste.
Beim Vorlesen wird **jedes Wort einzeln farbig markiert**, und die Liste scrollt zum nächsten Eintrag.

### Private Seite: B2-Redemittel

Die Datei `privat/b2-beruf-privat.html` enthält alles aus der öffentlichen Seite und zusätzlich 723 Redemittel mit albanischer Übersetzung, geordnet nach Prüfungsteilen.

**Heute: 10**

1. Prüfungsteil wählen oder **Automatisch** lassen (jeden Tag ein anderer Teil).
2. Jedes Redemittel in drei Schritten üben: **Sprechen** (Albanisch lesen, Deutsch sagen), **Lücke** (fehlendes Wort schreiben), **Eigener Satz**.
3. Am Ende **Sätze für Claude kopieren** und im Chat korrigieren lassen.
4. Am nächsten Übungstag kommt zuerst der **Test**. Falsche Redemittel gehen automatisch in die Zone **Schwer**. Ein Fehler in der Lücke setzt die Ampel auf **Mittel**.

**Alle Redemittel**

- Teil öffnen, dann Unterthema. **▶** liest den Beispielsatz, **Shqip zeigen** zeigt die Übersetzung.
- Suchfeld (Deutsch und Albanisch) und Filter nach Ampel.
- Die Ampel funktioniert wie bei den Wörtern. Im Tab **Zonen** gibt es eine eigene Gruppe **Redemittel**.

**Mündliche Themen:** die acht Themen aus dem telc-Übungstest „Deutsch-Test für den Beruf B2“, jeweils mit Plan, Redemitteln, Beispieltext zum Mitlesen, Nachfragen, eigenem Text und Zwei-Minuten-Uhr. Die früheren Themen mit Notizen stehen ganz unten.

**Schreiben:** Antwort auf eine Beschwerde und Forumsbeitrag. Aufgabe wählen, Bauplan öffnen, 20 Minuten schreiben, mit **Für Claude kopieren** korrigieren lassen.

**Grammatik:** 16 B2-Themen mit Erklärung auf Albanisch und Deutsch, Beispielen, Übungen und passenden Videos. Unter **Alle Videos** stehen 126 Lektionen von A1 bis B1.

### Ampel und Zonen

Jeder Eintrag hat eine kleine **Ampel**. Tippe darauf und wähle:

| Knopf | Bedeutung | Verhalten |
|---|---|---|
| **Schwer** (rot) | Zone Schwer | bleibt in der Liste, roter Rahmen |
| **Mittel** (orange) | Zone Mittel | bleibt in der Liste, oranger Rahmen |
| **Leicht** (grün) | Zone Grün | bleibt in der Liste, grüner Rahmen |
| **Aus** | keine Zone | Eintrag ist wieder neu |

Jede Änderung verlangt eine Bestätigung: Auf dem Knopf steht **Sicher?**, ein zweiter Tipp führt es aus. Tippst du den Knopf der aktuellen Zone an, steht kurz **Du bist hier!** darauf.

In einer **Zone-Ansicht** gibt es zusätzlich **✓ Gelernt** und **★ Beherrscht**. Diese Einträge verschwinden aus der normalen Liste. In der Zone **Beherrscht** gibt es außerdem **Entfernen** (mit **Sicher?**). Danach ist der Eintrag in der Seite weg.

**Mehrere Einträge auf einmal verschieben:** Kreuze Einträge an. Unter der Leiste erscheint **Auswahl (n) verschieben** mit den Zonen. Ein Tipp zeigt **Sicher? (n)**, der zweite verschiebt alle. Danach erscheint kurz **Rückgängig**.

### Stimme

Menü **Stimme: Tempo und Sprecher** ganz oben: **Langsamer**, **Schneller**, Stimmenliste, **Stimme testen**, **Liste aktualisieren**, **Alle Stimmen zeigen**.
Die Stimmen kommen vom Handy. Bessere deutsche Stimmen installierst du unter **Einstellungen, Bedienungshilfen, Gesprochene Inhalte, Stimmen, Deutsch**. Wenn eine Stimme in der Liste fehlt, gibt iOS sie nicht an Webseiten weiter.

### Weitere Funktionen

- **i-Knöpfe:** öffnen einen Hinweis direkt am Knopf (Überschrift „Information“, Knopfnamen als Kästchen). Erneutes Tippen oder Tippen außerhalb schließt ihn.
- **🎤 Spracheingabe** bei den Eingabefeldern. Sie funktioniert nicht in jeder App. Dann hilft das Mikrofon der iPhone-Tastatur.
- **Eigenes Wort hinzufügen** (unten auf der Seite).
- **Gelernt-Status und Ampel** werden im Browser gespeichert.

## 6. Gedächtnis

Claude legt Notizen im Projekt an, zum Beispiel:

- Ziel und Kurs (telc B2 Beruf, Kurs ab Mitte Januar).
- Sprachregel (immer Deutsch).
- Neue Wörter und wiederkehrende Fehlerthemen (Artikel, Kasus, Wortwahl).
- Technische Hinweise (iPhone, bevorzugte Erklärungsstufe).

Der Export steht in `memory/GEDAECHTNIS.md`. Die vollständigen Listen stehen in `daten/WORTSCHATZ.md` und `daten/FEHLER.md`.

## 7. Daten und Speicherung

Die Seite speichert im Browser (`localStorage`):

| Schlüssel | Inhalt |
|---|---|
| `wb2k` | gewusst / noch nicht (Karten) |
| `wb2c` | eigene Wörter |
| `wb2d` | Zonen und Status (r, o, g, l, b, x) |
| `wb2r`, `wb2v` | Tempo und gewählte Stimme |
| `wb2red` | eigene Redemittel |
| `wb2mt` | Notizen und Häkchen der früheren mündlichen Themen |
| `wb2mt2` | Notizen und Häkchen der acht telc-Themen (private Seite) |
| `wb2wr` | Texte aus dem Tab Schreiben (private Seite) |
| `wb2gr` | gelöste Übungen und gesehene Videos (private Seite) |
| `wb2heute` | Tagesübung, Tests und eigene Sätze (private Seite) |

Der Fortschritt ist **pro Gerät, pro Browser und pro Seitenadresse** getrennt. Artefakt, HTML-Datei und GitHub-Seite teilen ihn nicht.

## 8. GitHub und GitHub Pages

1. Repository anlegen und pushen: siehe `docs/GITHUB-PROMPT.md` (fertiger Prompt für Claude Code und alle Befehle).
2. GitHub Pages aktivieren: **Settings, Pages, Deploy from a branch, Branch `main`, Ordner `/ (root)`**.
3. Die Seite liegt dann unter `https://<NAME>.github.io/<REPO>/`.
4. **Update:** neue `index.html` kopieren, `node scripts/generate-md.mjs` ausführen, committen und pushen.

**Nicht auf GitHub:** `privat/`, `memory/`, `rezerv/`, `docs/CHAT-VERLAUF.md` und `docs/PROMPTS.md` stehen in `.gitignore`. Die private Seite nie als `index.html` kopieren.

Claude in der Chat-Oberfläche kann nicht selbst nach GitHub pushen, weil es dort keinen Zugang zu deinem Konto hat. Dafür brauchst du Claude Code oder das Terminal.

## 9. Bekannte Grenzen

- Stimmen und Mikrofon hängen vom Gerät und von der App ab.
- Das Mitlesen ist nur so genau, wie die Stimme Wortgrenzen meldet. Sonst schätzt die Seite.
- Der Fortschritt wird nicht synchronisiert (siehe Abschnitt 7).
- **Entfernen** nimmt einen Eintrag aus der Seite. Er bleibt in der Datei und kann wiederhergestellt werden.

## 10. Fehlerbehebung

| Problem | Lösung |
|---|---|
| Seite zeigt alte Version | Datei ersetzen, Seite im Artefakt neu laden, Safari schließen und neu öffnen |
| Keine neue Stimme in der Liste | Safari komplett schließen, **Liste aktualisieren**, **Alle Stimmen zeigen** |
| Zone zeigt nichts | Die andere Gruppe (Wort&Satz / Korrektur) antippen |
| Link in der Anweisung fehlt | Zeilen kurz halten, Link in eigene Zeile, nach dem Einfügen prüfen |
| Gelöschte Einträge zurückholen | Zone öffnen und **Zurückholen** tippen. Bei **Entfernen** Claude bitten. |
