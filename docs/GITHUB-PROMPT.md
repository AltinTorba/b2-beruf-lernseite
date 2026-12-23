# Projekt auf GitHub bringen

Claude im Chat kann nicht selbst nach GitHub pushen. Nutze dafür **Claude Code** oder das Terminal.

## Voraussetzungen

- Git ist installiert: `git --version`
- GitHub CLI ist installiert und angemeldet: `gh auth login`
- Node.js (nur für `scripts/generate-md.mjs`)
- Du bist im Projektordner (dort liegen `README.md` und `index.html`).

## Prompt für Claude Code (zum Kopieren)

```
Im aktuellen Ordner liegt mein Projekt „B2 Beruf – Lernseite“
(README.md, index.html, docs/, daten/, memory/, scripts/).

Mach bitte Folgendes:
1. Initialisiere ein Git-Repository mit dem Branch main,
   falls noch keins existiert.
2. Führe node scripts/generate-md.mjs aus,
   damit daten/ aktuell ist.
3. Erstelle mit der GitHub CLI ein öffentliches Repository
   namens b2-beruf-lernseite und verbinde es als origin:
   gh repo create b2-beruf-lernseite --public --source=. --remote=origin
4. Committe alles mit der Nachricht
   „Erste Version der B2-Beruf-Lernseite“
   und pushe nach origin main.
5. Aktiviere GitHub Pages für Branch main, Ordner /
   (gh api -X POST repos/OWNER/b2-beruf-lernseite/pages
   -f "source[branch]=main" -f "source[path]=/").
   Ersetze OWNER durch meinen GitHub-Namen
   (gh api user -q .login).
6. Gib mir die Adresse der Seite aus und erkläre in fünf Zeilen,
   wie ich künftig Updates pushe.

Frage mich vor jedem Schritt, der etwas löscht oder überschreibt.
Sprich nur Deutsch mit mir.
```

## Update-Prompt (jedes Mal, wenn neue Wörter dazukommen)

```
Ich habe eine neue Version meiner Lernseite heruntergeladen:
wortschatz-b2-beruf.html (im Ordner Downloads).
Ersetze damit index.html im Projekt,
führe node scripts/generate-md.mjs aus,
zeige mir mit git diff --stat, was sich geändert hat,
und committe mit „Update: neue Wörter und Korrekturen“.
Pushe danach nach origin main.
Frage mich, bevor du etwas überschreibst.
```

## Dieselben Schritte von Hand

```bash
cd b2-beruf-lernseite
git init -b main
node scripts/generate-md.mjs
git add -A
git commit -m "Erste Version der B2-Beruf-Lernseite"
gh repo create b2-beruf-lernseite --public --source=. --remote=origin --push
OWNER=$(gh api user -q .login)
gh api -X POST repos/$OWNER/b2-beruf-lernseite/pages \
  -f "source[branch]=main" -f "source[path]=/"
echo "https://$OWNER.github.io/b2-beruf-lernseite/"
```

Update später:

```bash
cp ~/Downloads/wortschatz-b2-beruf.html index.html
node scripts/generate-md.mjs
git add -A
git commit -m "Update: neue Wörter und Korrekturen"
git push
```

## Hinweise

- Die erste Veröffentlichung dauert ein bis zwei Minuten. Danach aktualisiert sich die Seite nach jedem Push.
- Wenn du lieber ohne `gh` arbeitest: Repository auf github.com anlegen, `git remote add origin <URL>`, `git push -u origin main`, dann unter **Settings, Pages** Branch `main` und Ordner `/ (root)` wählen.
- `.nojekyll` im Hauptordner verhindert, dass GitHub die Dateien mit Jekyll verarbeitet.
