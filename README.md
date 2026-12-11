# The Creative Quest — Leonie

Ein interaktives Pixel-/Arcade-Portfolio für Bewerbungen im Bereich Mediendesign und Kommunikationsdesign.

## Enthalten

- statische Website mit HTML, CSS und JavaScript
- interaktive Pilot- und Raumschiffauswahl
- persistente Auswahl per `localStorage`
- scrollgesteuerte Weltraum-Roadmap
- klickbare Planetensprites mit Detail-Logs
- finales Nebula-Planetenkapitel mit entschlüsselbarem, lokal gespeichertem Rätsel (Lösung: MUT)
- interaktive Sterne mit Pixel-Explosion und Score-System
- Portfolio-Missionen, Filter, Skills und Geheimobjekte
- responsive Desktop- und Mobile-Darstellung
- alle verwendeten Charakter-, Planeten- und Raumschiff-Assets

## Lokal starten

Im Projektordner einen einfachen Webserver starten:

```bash
python3 -m http.server 3000
```

Danach im Browser öffnen:

```text
http://localhost:3000
```

Alternativ kann die Website über GitHub Pages veröffentlicht werden. Da es sich um eine statische Website handelt, ist kein Build-Schritt und kein Node.js erforderlich.

## Auf GitHub hochladen

1. Auf GitHub ein neues Repository erstellen.
2. Den Inhalt dieses Ordners in das Repository kopieren.
3. Die Dateien committen und pushen:

```bash
git init
git add .
git commit -m "Initial Creative Quest portfolio"
git branch -M main
git remote add origin https://github.com/DEIN-NAME/DEIN-REPOSITORY.git
git push -u origin main
```

Für GitHub Pages: Im Repository unter **Settings → Pages** den Branch `main` und den Ordner `/ (root)` auswählen.

## Vor der Bewerbung anpassen

- In `index.html` die E-Mail-Adresse `DEINE-EMAIL@BEISPIEL.DE` ersetzen.
- In `projects.js` die Projekttexte, Rollen, Tools und Bildpfade prüfen.
- Den Lebenslauf-Link `assets/lebenslauf.pdf` durch deine echte PDF-Datei ersetzen oder den Link entfernen.
- Eigene Projektbilder in `assets/` ablegen und in `projects.js` eintragen.
- Texte in `index.html` auf deine endgültigen Bewerbungsdaten abstimmen.

## Projektdateien

- `index.html` — Seitenstruktur und Inhalte
- `style.css` — Pixel-/Neon-Design und responsive Layouts
- `script.js` — Auswahl, Dialoge, Score, Geheimobjekte und Interaktionen
- `projects.js` — Portfolio-Projektdaten
- `assets/images/characters/` — freigestellte Charakter-Sprites
- `assets/images/ships/` — freigestellte Raumschiff-Sprites
- `assets/images/planets/` — freigestellte Planetensprites
- `assets/source/` — ursprüngliche Sprite-Vorlagen
