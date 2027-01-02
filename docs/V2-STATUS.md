# v2 — Umsetzungsstand

**Branch:** `v2` · **Version:** 2.0.8 · **Stand:** 2026-12-31

Der Plan steht in [V2-PLAN.md](V2-PLAN.md). Diese Datei sagt, was davon **läuft** — mit dem Beleg
daneben. Nichts hier ist „fertig", wofür kein Kommando oder Messwert genannt ist.

**Zuletzt gefahren, 2026-08-15 — der Stand dieses Commits** (die Zeilen ohne eigenes Datum
stammen vom Lauf am 2026-08-15 und sind seither unverändert):

```
npm run verify        ✓ (rc=0)  type-check · lint (0 Warnungen) · 472 Tests in 65 Dateien ·
                    build · build-gate · i18n · privacy — gefahren am 2026-12-31 (2.0.8); 452/60 am 2026-10-28 (ein Lauf
                    davor am selben Tag rot: 37 Tests, 4 Zeitüberschreitungen, 60,9 s statt 1,5 s, Import 53 %;
                    drei Wiederholungen grün — Ursache ungemessen, wie am 2026-10-08), 420/53 am 2026-10-16 (vorher
                    416/52 am selben Tag, 397/49 am 2026-10-08, 360/45 am 2026-09-17). Am 2026-10-08 war ein
                    Lauf rot (7 Zeitüberschreitungen, 481 s Sammelzeit statt ~6 s),
                    fünf Wiederholungen grün — Ursache
                    ungemessen. Der Exit-Code ist
                    OHNE Pipe gemessen: `npm run verify | tail` meldete vorher rc=0, das war
                    der Code von `tail` — das Privacy-Gate war in Wahrheit rot (rc=1) mit vier
                    echten Adressen in neuen Kommentaren
npm run verify:release ✓ (rc=0)  9 von 9 am 2026-12-31 gegen die 2.0.8-Pakete aus 0a984f3; 9 von 9 am
                    2026-10-28 gegen 2.0.7; davor
                    9 von 9 am 2026-10-16 gegen die 2.0.4-Pakete aus 4156169;
                    Selbsttest 26/26. Am selben Tag eine Lücke des Tors geschlossen: ein
                    Electron-Sprung (devDependency) und das Lockfile zählten nicht als
                    Bau-Eingabe — das Tor nannte bebb192 statt 4156169 und hätte die
                    verworfenen 43.7.9-Pakete als aktuell durchgelassen. Davor seit
                    2026-10-15 rot (2 von 9, Pakete aus 1b7efab)
npx playwright test   ✓ 5 von 5 E2E im echten Fenster gegen ein aufgezeichnetes Gerät
                    (2026-10-16, vorher 2026-10-08); der fünfte fährt das Gerät OHNE Photos-Modul, der dritte
                    prüft seit heute die Foto-Kacheln auf dem Fotos-Bildschirm
i18n gate           clean — 298 Schlüssel in en_US, alle 28 Kataloge 100 % (2026-10-16; vorher
                    26 bei 293, die fünf `apps.window.*` fehlten). Seit 2026-10-16 FORDERT
                    das Tor Vollständigkeit: ein fehlender Schlüssel ist ein Fehler, nicht
                    mehr nur eine Zeile im Bericht
privacy gate        clean, 245 verfolgte + 0 neue Dateien (2026-10-16) (Bilder überspringt es — siehe unten).
                    Prüft seit 2026-10-16 auch neue, nicht ignorierte Dateien (`git ls-files
                    --others --exclude-standard`); vorher nur verfolgte — drei neue Testdateien
                    und am 2026-10-16 ein neuer Test mit dem Namen des Maintainers waren bis
                    zum `git add` unsichtbar. Ignorierte Dateien prüft es weiterhin nicht
Distro-Matrix       9 von 9 am AUSGELIEFERTEN 2.0.0-Paket, Sandkasten an, 2026-08-15
                    (`dist/matrix-v2.0.0/`); jede Zeile ok=true, 51 CSS-Regeln,
                    399 Zeichen sichtbarem Text, null rohe i18n-Schlüssel.
                    NEU seit heute: Ubuntu 26.04 LTS, Debian 13 (trixie), Fedora 44 —
                    die alten Zeilen hörten bei 24.04 / 12 / 41 auf und maßen damit
                    Distributionen, die niemand mehr neu installiert
Handlauf alpha.4    Zorin OS 18, vollständig: Start OHNE Sitzung und ohne eigenmächtigen
                    Zugriff; genau EIN Geräteeintrag; „Verbinden" stellte die Sitzung aus dem
                    gespeicherten Token her — ohne Passwortabfrage, mit wieder geöffnetem
                    ZeroTier-Weg —, 38 Gateway-Routen, neun Fähigkeiten `verfügbar`,
                    Dateien/Fotos/Apps benutzt
Fremdbericht        Fedora KDE Plasma Desktop, `.rpm`, echte Hardware, 2026-08-11: Start und
                    angemeldeter Gerätezugriff liefen (~15 min). KEINE Messung von mir, und ein
                    offener Punkt daraus: HTTP 400 im Fotos-Reiter — siehe unten
Pakete              deb · rpm · pacman · AppImage · tar.gz gebaut aus 0a984f3 (2.0.8), alle
                    fünf in einem Lauf am 2026-12-31, 09:49–09:51; aus dem ausgepackten deb:
                    Electron 43.10.1, Version 2.0.8, `zerotier-one -v` 1.16.2, Prüfsumme gleich
                    `bin/zerotier/SHA256SUMS`. `sha256sum -c SHA256SUMS-2.0.8.txt` → 5× OK.
                    Distro-Matrix 9/9 (9× version 2.0.8, Electron 43.10.1, ok=true, css 51, failures 0;
                    Reinstall 9×: getcap 1, chrome-sandbox 755, Launcher da), Berichte in `dist/matrix/`. AppImage-Start ok (Xvfb,
                    `--appimage-extract-and-run`).
                    2.0.7-Pakete: `dist/_stale-2026-12-31-pre-2.0.8/` (5× OK), 2.0.7-Matrix:
                    `dist/matrix-v2.0.7/`.
postinst            aus dem GEBAUTEN .deb gelesen: enthält die vollständige
                    electron-builder-Vorlage (update-alternatives, chmod 4755
                    chrome-sandbox, apparmor_parser) UND die setcap-Erteilung
Zweig               auf `origin/v2` hochgeladen, zuletzt 2026-10-17. Kein Hash hier: er veraltete
                    mit jedem Push — den Stand zeigt `git ls-remote origin refs/heads/v2`
Release             v2.0.8 — veröffentlicht 2026-12-31 (Tag auf 0a984f3, „Latest“). Von außen
                    gegengeprüft: sieben Dateien frisch geladen, `sha256sum -c` 5× OK, install.sh
                    gleich dem Repo, Notes zurückgelesen → `verify:notes --since v2.0.7 --until
                    v2.0.8` sauber.
                    Davor v2.0.7 — veröffentlicht 2026-10-28 (Tag auf fc2606c). Von außen
                    gegengeprüft: sieben Dateien frisch geladen, `sha256sum -c` 5× OK, install.sh
                    gleich dem Repo und englisch, jeder Datei-Link aus README/liesmich 200, Notes
                    zurückgelesen → `verify:notes --since v2.0.6 --until v2.0.7` sauber.
                    Davor v2.0.6 — veröffentlicht 2026-10-17 (Tag auf a72ce36, „Latest“). Von außen
                    gegengeprüft: sieben Dateien frisch geladen, `sha256sum -c` 5× OK, install.sh
                    gleich dem Repo und englisch (`--help`), jeder README-/liesmich-Link 200,
                    Notes zurückgelesen → `verify:notes --since v2.0.5 --until v2.0.6` sauber.
                    Davor v2.0.5 (Tag auf cf8b772, gleicher Tag): Remote-ID-Eingabe über den
                    Anmelde-Umweg; ebenso von außen geprüft.
                    Davor v2.0.4 — veröffentlicht 2026-10-17 (Tag auf 4156169). Von außen
                    gegengeprüft: alle sieben Dateien frisch heruntergeladen, `sha256sum -c`
                    ohne --ignore-missing → 5× OK, install.sh gleich dem Repo, jeder
                    Download-Link in README und liesmich antwortet 200. Inhalt: vollständige
                    Ordnerlisten (sort=modified → date, `all` statt `total`, Weitere laden),
                    Fotos-Ordnermodus auf 1.8.0 wieder benutzbar, 28 Sprachen vollständig,
                    Electron 43.8.0. Release-Notes am 2026-10-17 vor dem Veröffentlichen
                    gegen 2.0.3 geprüft: ein Abschnitt (Remote-ID-Karte) beschrieb einen Fehler,
                    der nie ausgeliefert war — gestrichen.
                    Davor v2.0.3 — veröffentlicht 2026-10-08 (Tag auf 1b7efab). Von außen
                    gegengeprüft: alle sieben Dateien frisch heruntergeladen, `sha256sum -c`
                    ohne --ignore-missing → 5× OK (erstmals inklusive AppImage), install.sh
                    gleich dem Repo, jeder Download-Link der README antwortet.
                    Inhalt: Anpassung an ZimaOS 1.8.0-beta2 (opaker Refresh-Token, neue
                    Photos-API, Vorschauen), Rückschreiben jeder Token-Erneuerung, App-Titel,
                    Electron 43.2.0 → 43.7.9 (vier High-Advisories der Laufzeit).
                    Davor v2.0.2 — zwei Fehler in den Paketskripten, beide auf dem Update-Pfad:
                    pacman ohne post_upgrade (Capability und SUID-Sandbox nach jedem
                    Reinstall weg), rpm mit einem after-remove, das beim Upgrade den
                    Launcher löschte. Beide vom neuen Reinstall-Schritt der Matrix gedeckt.
                    Davor v2.0.1 — der Fix für ZimaOS v1.7.1-beta1: gegen diese Firmware konnte
                    2.0.0 sich ÜBERHAUPT nicht verbinden. `/v1/gateway/routes` verlangt dort
                    ein Token (außer von 127.0.0.1) und war die Erreichbarkeitssonde — die
                    vor dem Login läuft und deshalb nie eins hat; und der Access-Aussteller
                    heißt `zimaos` statt `casaos`, was das (richtige) Pinnen von `iss` zur
                    Anmeldesperre machte. Belegt im laufenden Fenster: angemeldet, 38
                    Gateway-Routen, neun Fähigkeiten, Apps-Reiter mit echten Daten.
                    Die Meldung an IceWhale liegt in `docs/ICEWHALE-NOTE-2026-08-31.md`.

                    v2.0.0 — die erste Fassung dieser Linie, die KEIN Pre-Release ist.
                    Die vier `v2.0.0-alpha.*` bleiben als Pre-Releases stehen; alpha.2 trägt
                    oben einen Warnhinweis, weil es „({{paths}})" auf den Bildschirm schrieb.
                    Zur Nummer: „1.0" war gewünscht und wurde verworfen, weil
                    `dpkg --compare-versions` 1.0.0 KLEINER als 2.0.0~alpha.4 ordnet — die
                    Tester auf alpha.4 hätten das Update nie angeboten bekommen
```

Die Vorgängerbauten liegen unter `dist/_stale-2026-08-10-de27002/` und
`dist/_stale-2026-08-10-alpha2/` — beiseitegelegt, nicht gelöscht, damit im `dist/` nie wieder
Dateien aus zwei Läufen unter einer Versionsnummer stehen. Das Release-Gate war vor dem Neubau
schon einmal **rot** (`rc=1`, „no artefact predates the last build-input commit") und hat damit
genau die Lage gemeldet, für die es gebaut wurde.

🔴 **Was die openSUSE-Zeile jahrelang gemessen hat, als Merkposten:** Sie meldete `ok: true`
bei **leerem Bildschirm** (`visibleText: ""`, `navButtons: 8`, `failures: []`). Ursache, am
2026-08-10 gemessen: nach dem Installationsbefehl dieser Zeile lagen **0 Schriftdateien** im
Container, bei Fedora **17** — dessen `xorg-x11-server-Xvfb` zieht sie mit, openSUSEs
`xvfb-run` nicht. Der Screenshot zeigt es unmissverständlich: Layout, Farben und Symbole da,
jede Beschriftung leer. Die Zeile hat also ihren eigenen Container gemessen, nicht die
Anwendung — ein negativer Befund an einem Ort, wo die Sache gar nicht geladen war. Mit
`adwaita-fonts` in der Zeile: **399 Zeichen**, wie überall sonst.

Zwei Dinge sind daran wichtig: (1) Der neue Wächter hätte es gefangen, **hat es in diesem Lauf
aber nicht**, weil die Matrix das ausgelieferte alpha.4-Paket startet — gebaut aus `4fd04b3`,
also VOR dem Wächter-Commit `68c68dc`. Die Regel ist erst im nächsten Paket wirksam und bis
dahin nur durch Unit-Tests gedeckt. (2) Beim Suchen nach der Ursache haben mich meine eigenen
Prüfbefehle zweimal angelogen (Paketnamen, die es nicht gibt, mit still verschlucktem Fehler).
Tragend ist deshalb der **Screenshot** plus der Fedora-Vergleich, nicht die einzelne Zählung.

**Was alpha.3 noch nicht konnte, als Merkposten:** Der Client stellte gespeicherte Verbindungen
beim Start von selbst wieder her. Die Beschwerde galt dem **Ob**, ich hatte sie als Beschwerde
über das **Wie** gelesen und den Automatismus nur klüger gemacht — zwei Releases lang. Seit
`660c886` passiert beim Start nichts; der Knopf „Verbinden" ist die einzige Stelle, die noch nach
außen greift. Der tragende Test ist der negative
(`src/renderer/src/features/session/__tests__/useResume.test.tsx`).

**Was alpha.2 gekostet hat, als Merkposten:** Die Fassung ging mit einem ungefüllten Platzhalter
auf dem Bildschirm heraus (`… hat geantwortet ({{paths}})`). Drei Prüfungen waren grün und keine
davon konnte es sehen — das i18n-Gate zählt Schlüssel, der Rundgang sucht rohe Schlüssel, und die
Unit-Tests haben diesen Zweig nie **gerendert**. Der Wächter dagegen steht jetzt in
`src/renderer/src/shared/lib/__tests__/errorMessage.test.tsx` und misst am gerenderten Text.

Die Zeile `Pakete` nennt seit dem 2026-08-10 den **Commit**, aus dem gebaut wurde, und
`npm run verify:release` erzwingt das: eine Bau-Behauptung ohne Commit lässt das Gate rot
werden. Der Grund steht in `scripts/verify-release.mjs` — hier standen einen Tag lang fünf
Pakete aus **drei** Läufen unter der Überschrift „der Stand dieses Commits".

Die Exit-Codes stehen mit dabei, weil sie einzeln abgefragt wurden: `npm run verify | tail`
zeigt die Ausgabe des Gates und wirft seinen Rückgabewert weg.

Die Testzahlen weiter unten (21, 63) sind **Messwerte ihrer jeweiligen Phase** und bleiben so
stehen — sie sagen, was damals grün war, nicht was heute existiert.

## Phase 0 — Messen: abgeschlossen

| Frage | Ergebnis | Beleg |
| --- | --- | --- |
| Welche API-Fläche hat ZimaOS wirklich? | 35 bzw. 38 Gateway-Routen an zwei v1.7.0-Hosts; Files-, System- und Photos-Pfade aus dem ausgelieferten Web-Bundle abgelesen | `src/main/zima/endpoints.ts`, jede Konstante mit Verifikationsmarke; KB §41 |
| Wie findet man Geräte im LAN? | **`_zimaos._tcp`, Port 80, TXT `os=ZimaOS`** | avahi-Definition auf dem Host **und** PTR-Abfrage von der Netzseite; `npx vite-node -c vitest.config.ts scripts/smoke-discovery.ts` findet 2 Geräte |
| Ist Photos überall vorhanden? | **Nein** — auf einem der beiden Hosts fehlt `/v2/photos` samt Binary | `systemctl is-enabled zimaos-photos` → `not-found`; Fixtures in `src/main/zima/__tests__/fixtures/` |
| Startet Electron 43 überall? | **Nein** — Wayland + `vmwgfx` = SIGSEGV; behoben durch Relaunch auf X11 | Plan §4.3, Messtabelle mit sechs Startvarianten |
| Wie viele Sprachen? | 28 belegt (ZimaOS-UI v1.7.0). Die 29. des Mobile-Clients ist **unbelegt** | Plan §9, Plan §14 Punkt 1 |

## Phase 1 — Fundament: läuft

**Stack installiert und verifiziert:** Electron 43.2.0 · React 19.2.8 · Vite 7.3.6 ·
electron-vite 5.0.0 · Tailwind 4.3.3 · zod 4.4.3 · Vitest 3.2.7 · TypeScript 5.9.3.

> ⚠️ Korrektur zum Plan: **Vite 7, nicht 8.** electron-vite 5.0.0 deklariert
> `peerDependencies.vite = "^5.0.0 || ^6.0.0 || ^7.0.0"`. Im Plan standen zunächst zwei
> Höchstversionen nebeneinander, deren Verträglichkeit ich nicht geprüft hatte — `npm install`
> brach mit `ERESOLVE` ab. Zwei aktuelle Versionen sind kein verträgliches Paar.

### Was gebaut ist

* **Prozessarchitektur** mit strikter Grenze: Renderer `sandbox: true`, `contextIsolation: true`,
  `nodeIntegration: false`, CSP ohne `unsafe-eval`, jede Fensteröffnung explizit entschieden.
* **Typisierter IPC-Kontrakt** (`src/shared/contract.ts`) — ein zod-Schema je Kanal, Antworten
  immer als Hülle `{ok:true,value} | {ok:false,error}`. Kein generisches `invoke(channel)`.
* **`Result<T,E>` statt Ausnahmen** (`src/shared/result.ts`) mit unterschiedenen Fehlerarten:
  `refused` ≠ `timeout` ≠ `dns` ≠ `unexpected-status`.
* **mDNS-Discovery** ohne Fremdabhängigkeit, direkt am Drahtformat (`src/main/discovery/mdns.ts`).
* **Probe mit gemessener Latenz** und Prioritäts-Tiebreak (`src/main/transport/probe.ts`).
* **Capability-Erkennung** aus der Routentabelle (`src/main/zima/capabilities.ts`).
* **Keyring-Status laut gemacht** (`src/main/secrets/store.ts`): `getSelectedStorageBackend()`
  wird gelesen, und bei `basic_text` warnt das UI, **bevor** etwas gespeichert wird.
* **Plattform-Resilienz** (`src/main/app/resilientPlatform.ts`) — siehe Plan §4.3.
* **Design-System** aus den gemessenen ZimaOS-Tokens, hell **und** dunkel, Toggle gewinnt in
  beiden Richtungen (`src/renderer/src/styles/tokens.css`).
* **Navigation wie im Mobile-Client**: Pill mit Dateien/Fotos/Apps + abgesetzter „Z"-Knopf.
* **Startbeweis-Werkzeug** (`ZIMA_VERIFY_STARTUP=<report.json>`) — fragt die **laufende Engine**
  nach angewandten CSS-Regeln und berechneten Stilwerten, sucht sichtbare rohe i18n-Keys und legt
  Screenshot plus JSON-Report ab. Genau das braucht die Distro-Matrix aus Plan §11.5.

### Belege (alle am 2026-07-30 gefahren)

```
npm run type-check   ✓   (Positivkontrolle: absichtlicher Typfehler wird rot)
npm run lint         ✓   (Positivkontrolle: Renderer-Import von 'electron' wird abgelehnt)
npm test             ✓   21 Tests, 2 Dateien
npm run build        ✓   main 22.5 kB · preload 3.1 kB · renderer 757 kB + 18.2 kB CSS
npm run verify:privacy ✓ (Positivkontrolle: eingefügte RFC1918-Adresse wird gefunden)
Startbeweis          ✓   ok=true, 2 Kaltstarts ohne Flag, failures: []
```

Live gegen zwei echte Geräte:

```
mDNS _zimaos._tcp: 2 Antworten (Port 80, txt os=ZimaOS)
Gerät A: reachable=true  20 ms  routes=35  photoLibrary=false photoBrowse=true photoBackup=true
Gerät B: reachable=true   6 ms  routes=38  photoLibrary=true  photoBrowse=true photoBackup=true
Negativkontrolle nichts-lauscht  -> refused
Negativkontrolle nicht-geroutet  -> timeout
```

Damit ist die Zusage aus Plan §7.3.1 gemessen: **Fotos-Durchsehen und -Backup sind auf beiden
Geräten verfügbar**, auch auf dem ohne Photos-Modul.

## Phase 2 — Verbinden: läuft

### Am echten Gerät gemessener Login-Vertrag

Vor der ersten Zeile Code den Endpunkt befragt, damit keine Antwortform erfunden wird:

| Anfrage | HTTP | Hülle |
| --- | --- | --- |
| `POST /v1/users/login`, falsches Passwort | **400** | `{"success":10013,"message":"User does not exist or password is invalid"}` |
| `POST /v1/users/login`, leerer Body | 400 | `{"success":400,"message":"Parameters Error"}` |
| `POST /v1/users/refresh` ohne Token | 401 | `{"success":20006,"message":"Verification failure"}` |
| `GET /v1/users/status` | 200 | `{"success":200,"message":"ok","data":{…}}` |
| `GET /v2/zimaos/sys/hardware` ohne Token | 401 | `{"message":"invalid or expired jwt"}` — **keine** Hülle |
| `GET /v2_1/files/file` ohne Token | 401 | `{"message":"Unauthorized"}` — **keine** Hülle |

🔴 **Ein falsches Passwort ist HTTP 400, nicht 401** — und 400 heißt auf der Files-API „ungültiger
Pfad". Wer nur den Status liest, zeigt dem Nutzer bei falschem Passwort „Das Gerät lehnt diesen Pfad
ab". Deshalb entscheidet in `src/main/zima/envelope.ts` der **Anwendungscode**, und der HTTP-Status
ist nur der Rückfall. Nur gemessene Codes sind abgebildet; ein unbekannter fällt sichtbar durch.

### Was gebaut ist

* **`iss`-Pinning** (`src/main/zima/jwt.ts`): Access-Token trägt `iss:"casaos"` (~3 h),
  Refresh-Token `iss:"refresh"` (~7 Tage) — **mit demselben Schlüssel signiert**. Ein unbekannter
  Aussteller wird abgewiesen statt als Access-Token angenommen. Die Signatur wird bewusst **nicht**
  lokal geprüft: wir sind der Client, nicht die Ressourcenseite.
* **Single-Flight-Erneuerung** (`auth.ts`): drei gleichzeitige Anfragen lösen **eine** Erneuerung
  aus. ZimaOS rotiert den Refresh-Token, ein Rennen würde einen Aufrufer mit einem bereits
  ersetzten Token zurücklassen.
* **Credentials** (`secrets/credentials.ts`): nur der **Refresh-Token** wird gespeichert, nie das
  Passwort. Bei fehlendem Schlüsselbund verweigert der Hauptprozess das Schreiben und liefert
  `plaintext-risk`, bis der Nutzer im UI zugestimmt hat. Wechselt das Backend, ist das ein benannter
  Fehler und kein stilles „nie angemeldet".
* **Geräte-Registry** (`devices/`): Mehrere Geräte, mehrere Wege pro Gerät, Umschalten, Priorität
  hochstufen, Entfernen samt Sitzung. Reine Logik in `ordering.ts` — deshalb testbar ohne Electron.
* **Transport-Strategien** (`transport/strategy.ts`): LAN und Direct IP vollständig; **Remote-ID
  liefert einen benannten Grund** statt einer leeren Kandidatenliste, weil „leer" wie „kein Gerät
  gefunden" aussieht.
* **Oberfläche**: Anmeldeformular, Sitzungskarte im Layout des Mobile-Clients (Konto, Verbindungs-
  Pill, Restlaufzeit der Sitzung), Geräteliste mit Wechseln/Priorität/Entfernen, Keyring-Banner mit
  echter Rückfrage.

### 🔴 Der Fehler, den erst das Fenster gezeigt hat

Typprüfung, Lint, 63 Tests und Build waren grün — im Fenster meldete jede Anmeldung „Da ist etwas
schiefgegangen". Ursache: das **Preload-Skript wurde als ESM gebaut** (`index.mjs`), der Renderer
läuft aber in der Sandbox, und ein sandboxed Preload kann kein ESM laden. `window.zima` war
`undefined`, jeder Aufruf warf einen TypeError, und der generische Fallback ließ das wie einen
Gerätefehler aussehen. Behoben: Preload wird als **CJS** ausgegeben, die Kanalnamen liegen jetzt in
einem zod-freien Modul (`src/shared/channels.ts`) — das Preload schrumpfte von 6,2 kB auf 1,57 kB
und bringt keine Fremdabhängigkeit mehr an die privilegierteste Grenze der App.

Damit das nicht zurückkommt: **`npm run verify:build`** liest die **erzeugten Dateien** —
Preload ist CJS, enthält kein Top-Level-`import`, ruft `exposeInMainWorld`, bündelt kein zod; der
Hauptprozess verweist auf `.cjs`; Sandbox und Context-Isolation sind an; CSP ohne `unsafe-eval`;
CSS-Klammerbilanz und Dark-Variante vorhanden. *(Der CSP-Check schlug zuerst falsch an — er fand
`unsafe-eval` in meinem eigenen Kommentar. Er liest jetzt den Attributwert, nicht die Datei.)*

### Belege Phase 2

```
npm run verify   ✓   type-check · lint · 63 Tests · build · build-gate · privacy-gate
Startbeweis      ✓   ok=true, keine rohen i18n-Keys, Locale de
```

Szenario **im echten Fenster** gegen ein echtes Gerät (`ZIMA_VERIFY_SCENARIO=signin-wrong-password`):
Formular öffnen → ausfüllen → absenden → gerendert erscheint **„Benutzername oder Passwort ist
falsch."** mit der technischen Herkunft darunter (`path=/v1/users/login code=10013 status=400`).
Das prüft die ganze Kette: Formular → IPC → HTTP → Hüllen-Auswertung → Übersetzung → DOM.

Benutzt wurde ein **nicht existierender** Benutzername, damit kein echtes Konto Fehlversuche
sammelt. **Der Erfolgsfall ist damit nicht belegt** — dafür braucht es ein Testkonto (siehe unten).

## Phase 3 — Design-System: läuft

### Adaptives Layout

Eine Informationsarchitektur, zwei Layouts — **gemessen**, nicht behauptet:

| Fenster | Navigation | Beleg |
| --- | --- | --- |
| < 860 px | schwebende Pill (Dateien/Fotos/Apps) + abgesetzter „Z"-Knopf, wie im Mobile-Client | `layout=pill` bei `width=560` |
| ≥ 860 px | Seitenleiste mit denselben **vier** Zielen samt Beschriftung, Kopfzeile mit Sprache/Theme | `layout=sidebar` bei `width=1180` |

Der Umbruch ist kein CSS-Breakpoint, sondern zwei Komponentenbäume — die Pill und die
Seitenleiste sind verschieden aufgebaut, nicht dasselbe anders gestylt.

### Dark Mode, in beide Richtungen

Drei Zustände statt Umschalter: **System / Hell / Dunkel**. „Dem System folgen" ist ein eigener
Wunsch, den ein Zweizustands-Toggle nicht ausdrücken kann — einmal getippt käme man nie zurück.
Der Verifier liest das Ergebnis aus der **berechneten Hintergrundhelligkeit**, nicht aus dem
Attribut, das er selbst gesetzt hat.

### 28 Sprachen, vollständig

```
i18n gate: clean — 28 locales, 104 keys each
  ca_ES cs_CZ da_DK de_DE el_GR en_GB en_US es_ES fr_FR ga_IE hr_HR hu_HU it_IT ja_JP
  ko_KR ml_IN nb_NO nl_NL pl_PL pt_BR pt_PT ro_RO ru_RU sk_SK sv_SE tr_TR zh_CN zh_TW
```

Alle 28 bei **100 % Abdeckung** — Stand Phase 3, bei 104 Schlüsseln. Nachladen per Chunk
(`import.meta.glob`), damit nicht 28 Kataloge im Startbündel liegen; `en_US` ist fest
eingebaut, weil es der Rückfall für alle ist.

> ⚠️ **Zwischenstand, inzwischen aufgeholt.** Die Bildschirme der Phasen 3b–7 haben den Katalog
> auf **280** Schlüssel gebracht; eine Zeit lang waren nur `de_DE` und `en_US` gepflegt und die
> anderen 26 standen bei 111 von 280 (40 %). Das Gate erzwingt keine Vollständigkeit —
> Übersetzen ist laufende Arbeit —, aber seine **Kopfzeile** behauptete damals
> `28 locales, 253 keys each`, was für 26 Dateien falsch war. Sie nennt jetzt beide Zahlen:
> `28 locale(s) at 100%, 0 partial`. Eine Zusammenfassung darf nicht grüner sein als die
> Zeilen darunter. Der Nachzug ist unten beschrieben.

**Ehrliche Kennzeichnung:** nur `de_DE`, `en_US` und `en_GB` sind als **geprüft** markiert. Die
anderen 25 habe **ich** übersetzt, ohne muttersprachliche Kontrolle — sie stehen im Sprachmenü mit
dem Hinweis „ungeprüft" daneben. Maschinenausgabe als fertige Arbeit auszugeben wäre genau die
ungedeckte Zusicherung, die dieses Projekt vermeiden will.

**Das Gate prüft mehr als Vollständigkeit:** unbekannte Schlüssel, abweichende Platzhalter (ein
verlorenes `{{count}}` landet als Text beim Nutzer) und den Verdacht „diese Datei ist nur eine
englische Kopie" (> 90 % identisch zu `en_US` bei einer nicht-englischen Sprache). Gemessene
Identitätsquoten: 2 % (`zh_CN`) bis 11 % (`da_DK`) — der Rest sind Eigennamen wie „App Store",
„Remote ID" und `{{platzhalter}}`.

### Belege Phase 3 (2026-07-30)

```
npm run verify   ✓   type-check · lint · 63 Tests · build · build-gate · i18n-gate · privacy-gate
```

Vier Startbeweise aus dem **echten Build**, je mit Screenshot und JSON-Report:

```
wide-light    ok=True  width=1180  theme=light  lang=de-DE  layout=sidebar  keine rohen Keys
wide-dark     ok=True  width=1180  theme=dark   lang=de-DE  layout=sidebar  keine rohen Keys
narrow-light  ok=True  width=560   theme=light  lang=de-DE  layout=pill     keine rohen Keys
narrow-dark   ok=True  width=560   theme=dark   lang=de-DE  layout=pill     keine rohen Keys
```

Gegenprobe mit nicht-lateinischer Schrift: `ja_JP` → „デバイス", `ru_RU` → „Устройство",
beide ohne rohe i18n-Keys.

### Ein Bug, den der Linter gefunden hat — kein Stilproblem

`bg.match(/oklch\(([0-9.]+)/)` stand **innerhalb eines Template-Strings**, der in den Renderer
injiziert wird. Der String verschluckt den Backslash, und im Browser wäre `oklch(` als
**Gruppenanfang** angekommen statt als Klammer — die Prüfung hätte stillschweigend das Falsche
gemessen. `no-useless-escape` hat genau das gemeldet. Jetzt ohne Regex.

## Phasen 3b–7: gebaut — und was ein Rundgang durchs echte Fenster daran gefunden hat

Dateien, Fotos, Apps, ZeroTier, Power-Aktionen und der Alt-Import sind umgesetzt. Belegt wird
das nicht durch die Existenz der Dateien, sondern durch zwei Werkzeuge, die beide **an der
laufenden Anwendung** messen.

### Das Werkzeug, das gefehlt hat: die Leser gegen das echte Gerät

`verify:live` hat bis dahin gemessen, was das Gerät **sagt** — Methode, Status, Bytes, Form der
Antwort. Das ist Erreichbarkeit. Es ist nicht **Eignung**: eine Form kann sauber protokolliert
sein, während der eigene Parser sie ablehnt. Genau das war der Fall.

`src/main/app/parserProbes.ts` ruft jetzt dieselben Funktionen auf, die auch die IPC-Handler
benutzen, und meldet Zahlen statt „kein Fehler":

```
readers against the real device:
   ok   apps.listApps            18 app(s); 15 with a published port
   ok   system.readDeviceInfo    model=Default string
   ok   system.readUtilization   cpu=10% mem=35%
   ok   system.listVolumes       2 volume(s)
   ok   files.listDirectory      34 entr(ies) under /media/ZimaOS-HD
   ok   files.listTasks          0 task(s)
   ok   files.listTrash          117 entr(ies)
   ok   files.listPins           3 pin(s)
   ok   photos.galleryPage       24 asset(s) of 1098
   ok   photos.readProgress      status=idle 1076/1076 images
```

Beim **ersten** Lauf waren drei davon rot.

### 🔴 Drei Bildschirme, ein Fehler: die Hülle wurde am falschen Merkmal erkannt

`unwrap` packte `data` nur aus, wenn die Antwort ein numerisches `success`-Feld trug. Das haben
aber nur die **v1**-Endpunkte. Gemessen am laufenden v1.7.0-Host — es gibt **drei** Familien:

| Form | Endpunkte |
| --- | --- |
| `{success,message,data}` | `/v1/sys/utilization`, `/v1/users/current`, `/v1/sys/hardware` |
| `{data,message}` | `/v2_1/files/tasks`, `/v2/app_management/web/appgrid` |
| `{data}` | `/v2_1/files/trash`, `/v2_1/files/trash/stats`, `/v2/app_management/installed/list` |
| nackte Nutzlast | `/v2_1/files/file`, `/v2/photos/*`, `/v2/zimaos/device/info`, `/v2_1/files/pin` |

Jede v2-Liste kam damit **noch verpackt** beim Parser an: `expected array, received object` —
auf Apps, Papierkorb und Aufgabenliste. Im Fenster stand „Das Gerät hat in einer Form
geantwortet, die dieser Client nicht versteht." Dieselbe Fehlerfamilie wie beim
Refresh-Token: ein **ungemessener Nachbar** hat die Annahme des gemessenen geerbt.

Die neue Erkennung ist bewusst **eng**: `data` vorhanden **und** jeder Schlüssel aus
`{success, message, data}`. Ein bloßes `'data' in body` würde jede Nutzlast auspacken, die
zufällig ein `data`-Feld besitzt — eine Ausnahme so breit wie die Regel. Gegen alle 21
gemessenen 200-Antworten geprüft: keine nackte Nutzlast hat ein `data` auf oberster Ebene.

**Positivkontrolle gefahren:** den alten Ausdruck wieder eingesetzt → **3 Tests rot**, genau
die drei v2-Familien. Jede Familie hat ihr eigenes Fixture; ein gemeinsames hätte den
Unterschied wieder wegvereinfacht.

### Der Rundgang: alle vier Bildschirme, geklickt statt gesetzt

`ZIMA_VERIFY_SCENARIO=tour` klickt die echten Navigationsknöpfe, wartet auf Daten vom Gerät
und zählt, was gerendert wurde — pro Abschnitt ein Screenshot daneben.

```
ok = true   failures: []
device   cards=14 rows=16 images=0   broken=0  buttons=23
files    cards=3  rows=34 images=0   broken=0  buttons=57
photos   cards=3  rows=0  images=120 broken=0  buttons=132
apps     cards=18 rows=0  images=2   broken=0  buttons=56
```

Drei Befunde, die **nur** dieser Lauf gezeigt hat:

1. **Der Knopf „Gerät" war für nichts auffindbar, was auf gerendertem Text sucht.** Sein Icon
   ist der Buchstabe „Z", also lautet sein Textinhalt `ZGerät`. Die Sidebar-Knöpfe haben jetzt
   ein ausdrückliches `aria-label`. Daneben lag ein echter a11y-Fehler: das `<nav>` der
   Seitenleiste trug `aria-label={t('nav.device')}` — ein Screenreader kündigte die gesamte
   Navigation als „Gerät" an.
2. **Die Prüfung auf rohe i18n-Keys beschuldigte zwei echte Dateien.** Sie suchte nach
   `wort.wort` und zog danach eine handgepflegte Endungsliste ab — `location.sh` und
   `wechseln.sh` auf dem Gerät galten als unübersetzter Oberflächentext. Eine Endungsliste ist
   eine Vermutung über fremde Dateinamen. Gefragt wird jetzt gegen den **echten Katalog**
   (`src/main/app/catalogueKeys.ts`): ist das Token ein Schlüssel, den `en_US` definiert?
3. **Der Report schnitt den Bildschirm ab.** Zwei Schnitte hintereinander (400 und 1200
   Zeichen) endeten mitten in der Geräteliste — alles darunter fehlte im Report, während der
   Report vollständig aussah. Ein Verifikationsbericht, der still die untere Hälfte weglässt,
   ist ein Bericht über die obere Hälfte.

### Nachtrag: die App-Icons werden jetzt geladen

Auf Wunsch des Betreuers (2026-07-30) holt der Client **alle** Icons, die die App-Metadaten nennen —
auch von fremden Hosts (github, jsdelivr, imgur, `icon.casaos.io`). Vorher zeigten 16 von 18
Kacheln nur einen Buchstaben.

Die alte Beschränkung „nur was das Gerät selbst ausliefert" hat den Fall, nach dem sie benannt
war, gar nicht verhindert: das **Box.com-Logo auf der Immich-Kachel** stammte aus einem
falschen Store-Eintrag — sie ersetzte ein falsches Bild durch **kein** Bild und kostete jedes
richtige mit.

Der Abruf ist stattdessen gehärtet: aus dem **Hauptprozess** (der Renderer öffnet keine
Verbindung, die strenge `img-src`-CSP bleibt), `credentials: 'omit'` (kein Cookie, kein Token
an Dritte), nur `http`/`https`, die Antwort **muss** ein Bild sein, dazu Größen- und
Zeitschranke. Bleibt der ehrliche Preis: ein Icon-Abruf verrät die IP dieses Rechners an
dessen Hoster — genauso wie die Weboberfläche des Geräts.

**Zwei Dinge hat erst der Lauf gezeigt:**

* Die erste Größenschranke (256 KiB) war aus der Vorstellung abgeleitet, was ein Icon wiegen
  *sollte*. Der erste Lauf gegen die echte App-Liste verwarf ein legitimes Icon mit
  **1 499 594 Bytes**. Jetzt 4 MiB — die Schranke soll eine bösartige Antwort begrenzen, kein
  Urteil über Bildgrößen fällen.
* Zwei Icon-URLs antworten **404** (tote Links in den Metadaten). Die Kachel fällt auf den
  Buchstaben zurück, statt ein kaputtes Bild zu zeigen; der Grund steht im Log.

Dabei fiel auf, dass `notFound()` **stumm** war: drei Icons scheiterten, und im Log stand
nichts, weil nur die spezifischen Ablehnungen protokollierten und die allgemeinen Ausgänge
nicht. Der Text eines 404 geht an ein `<img>` und wird dort verworfen — er muss zusätzlich
ins Log.

```
apps: cards=18 rows=0 images=14 broken=0     (vorher: images=2)
```

### Ein Fehler von mir, der dabei entstanden ist

16 von 18 App-Kacheln zeigen einen Buchstaben statt ihres Icons. Ich habe gemessen, dass
`media.foreign-icon-blocked` **0-mal** im Log steht, und daraus geschlossen, der
`appicon`-Handler werde nie benutzt — dann funktionierenden Code umgebaut. Ergebnis: die
**zwei** Icons, die vorher liefen, waren danach kaputt (`broken=0` → `broken=2`).

Tatsächlich entscheidet `ipc/appsHandlers.ts` das bereits selbst und übergibt dem Renderer
eine fertige `zima-media://`-URL oder `null`. Meine Änderung kodierte sie ein zweites Mal.
Eine leere Zählung an der **zweiten** Verteidigungslinie belegt nicht „ungenutzt" — sie kann
belegen, dass die **erste** sauber arbeitet. Zurückgenommen; die entscheidende Stelle loggt
jetzt (`apps.icon-not-device-served`), damit „bewusster Platzhalter" und „kaputte Pipeline"
unterscheidbar sind. Gefunden hat es der Rundgang, nicht ich.

## `npm run dev` war kaputt — durch den X11-Relaunch

Gemeldet aus der Benutzung am 2026-07-30: `electron-vite dev` lief los, meldete
`platform.relaunch-on-x11` — und danach nichts mehr.

**Gemessen, statt vermutet:**

| Prüfpunkt | Befund |
| --- | --- |
| Elternprozess des Electron | `systemd --user` statt electron-vite → **abgekoppelt** |
| Vite-Dev-Server auf 5173 | **lief nicht mehr** |
| electron-vite-Prozesse | **keine** |

Ursache: `app.relaunch()` startet einen **losgelösten** Prozess und beendet den aktuellen.
electron-vite ist aber der Elternprozess — es sieht Electron enden, fährt den Dev-Server
herunter, und übrig bleibt ein Fenster, dessen Renderer-Quelle es nicht mehr gibt. Der
Mechanismus, der die App auf einer kaputten Grafik**stack** rettet, zerlegt die
Entwicklungsumgebung.

**Behoben:** Unter `electron-vite dev` (erkennbar an `ELECTRON_RENDERER_URL`, das
electron-vite selbst setzt) wird **nicht** relauncht. Stattdessen steht der Grund samt
Startkommando auf stderr und im Log — das Werkzeug bleibt heil, der Entwickler entscheidet.

### Zwei Sackgassen, beide gemessen statt geglaubt

* **`ELECTRON_OZONE_PLATFORM_HINT=x11` wirkt nicht.** Mit Hint und unterdrücktem Relaunch
  stirbt der Prozess weiterhin mit **SIGSEGV**. Ich hatte den Hint erst *eingebaut* und dann
  gemessen — in dieser Reihenfolge wäre er zur Falle geworden: Der Code hätte „schon auf
  X11" geglaubt und genau den Relaunch unterdrückt, der hilft. Die Messung hat es gefangen,
  die Reihenfolge war trotzdem falsch herum.
* **`ELECTRON_CLI_ARGS` von Hand zu setzen bringt nichts.** Die Variable existiert, aber
  `electron-vite/dist/cli.js:59` **überschreibt** sie mit dem, was nach `--` steht — sie ist
  ein Ausgang der CLI, kein Eingang.

**Was funktioniert:** `npm run dev:x11` = `electron-vite dev -- --ozone-platform=x11`. Nur
argv zählt, weil Ozone seine Plattform wählt, bevor irgendein JavaScript läuft.

```
Vite-Server auf 5173     läuft
electron-vite-Prozesse   3
Electron                 --ozone-platform=x11, Elternprozess = electron-vite
forcedX11                true, Fenster offen
```

## ZeroTier: der Client bringt sein eigenes Binary mit

Der Remote-ID-Weg scheiterte zunächst mit „Dieser Verbindungsweg ist in dieser Fassung noch
nicht verfügbar" — einem Textrest aus der Zeit, als er wirklich nicht gebaut war. Dahinter
lagen **drei** echte Fehler und ein Rechteproblem.

### Drei Fehler, die der Text verdeckte

1. **Der Daemon startete nie.** Der Aufruf war `['-p', '9997', …]`. ZeroTier erkennt
   `-p 9997` mit Leerzeichen nicht, druckt seine Usage-Meldung und beendet sich mit **Code
   0**. Richtig ist `-p9997` — der 0.9-Client hatte es so; es war ein Abschreibfehler.
2. **`stdio: 'ignore'` warf die Erklärung weg.** Der Daemon schrieb den Grund auf stderr,
   das Log sagte nur „exited, code 0". Ein Diagnosewert, verworfen im Moment seiner
   Entstehung.
3. **Die Detailzeile zeigte nur `kind=remote-id`.** `errorDetail` rendert ausschließlich den
   `context` und ließ `message` — also die eigentliche Ursache — auf dem letzten Schritt vor
   dem Bildschirm fallen.

### Das eigentliche Hindernis, gemessen

```
ERROR: unable to configure TUN/TAP device for TAP operation
```

Ein unprivilegierter `zerotier-one` darf kein virtuelles Netzwerkgerät anlegen — und
**akzeptiert den Beitritt trotzdem**, ohne je in das Netz zu kommen. Dieselbe Familie wie
„der Store nimmt die Anfrage an und führt sie nicht aus": die Zusage kommt von der Seite,
die entgegennimmt, nicht von der, die arbeitet.

| Binary | Capabilities |
| --- | --- |
| `~/.local/lib/…/zerotier-one` des 0.9-Clients | `cap_net_admin,cap_net_raw,cap_net_bind_service` |
| `/usr/sbin/zerotier-one` (Distribution) | **keine** — systemd startet es als root |

Den laufenden System-Daemon mitzubenutzen scheidet ebenfalls aus: sein API-Token ist
root-only — **gemessen**, auch als Mitglied der Gruppe `zerotier-one` nicht lesbar.

### Die Lösung: eigenes Binary, fremdes unangetastet

`src/main/zerotier/provision.ts` kopiert das mitgelieferte `zerotier-one` nach
`~/.local/lib/zima-linux-client/zerotier/`. Die Distribution besitzt ihr Binary; wir
befähigen unseres.

### 🔴 Und dann war der erste Entwurf davon zweimal falsch

Erteilt wurde die Capability zunächst per `pkexec setcap` aus der App heraus. Das scheiterte
mit `pkexec must be setuid root` — an einem `/usr/bin/pkexec`, das nachweislich
`-rwsr-xr-x root root` ist. Die Ursache stand nicht in der Meldung:

```
/proc/<electron-main>/status        NoNewPrivs: 1
unser Daemon (Kind von Electron)    CapEff: 0000000000000000   NoNewPrivs: 1
0.9-Daemon (Kind von systemd --user) CapEff: 0000000000003400   NoNewPrivs: 0
```

Der Electron-Hauptprozess läuft mit `no_new_privs`. Das Flag vererbt sich an jedes Kind, ist
nicht löschbar, und der Kernel ignoriert dann **setuid-Bit und Datei-Capabilities** beim
`execve`. Daraus zwei Fehler in einem:

1. `pkexec` konnte nie funktionieren. Das Bit war da; der Kernel hat es ignoriert.
2. Der teurere: **die Rechteerteilung hätte nichts genützt.** Ein aus unserem Prozessbaum
   gestarteter Daemon läuft mit `CapEff: 0`, egal was `getcap` über die Datei sagt. Der
   Nutzer hätte sein Passwort für eine folgenlose Änderung getippt.

Der Beleg, auf den ich mich gestützt hatte — „der 0.9-Client liefert sein eigenes Binary mit
`setcap` aus und funktioniert weiter" — war richtig gemessen und falsch verwendet: ich hatte
`getcap` auf die Datei geprüft, **nie wie sie gestartet wird**. Sie läuft über
`~/.config/systemd/user/zima-zerotier.service`, also durch `systemd --user`, in einem anderen
Prozessbaum. Ein funktionierendes Vorbild belegt seinen eigenen Aufbau, nicht meinen.

### Die Fassung, die trägt

**Der Start verlässt den Prozessbaum.** `src/main/zerotier/supervisor.ts` startet den Daemon
als transiente `systemd --user`-Unit. Positivkontrolle **aus dem eingeschränkten Kontext** —
aus einer sauberen Shell hätte sie nichts bewiesen:

```
$ setpriv --no-new-privs sh -c 'systemd-run --user --pipe --wait ... grep NoNewPrivs'
NoNewPrivs: 0
```

**`locateBinary` wählt nach der Eigenschaft, nicht nach dem Ort.** Die feste Reihenfolge war
an einem Tag in beide Richtungen falsch: erst das System-Binary (kann nie Capabilities
haben), dann unsere Kopie (die sie beim Kopieren *verliert* — `copyFileSync` überträgt keine
xattrs). Jetzt gewinnt der erste Kandidat mit `CAP_NET_ADMIN`; der Ort ist nur noch
Stichentscheid.

**Die Rechteerteilung macht die App nicht mehr selbst.** Zwei Gründe: sie kann es nicht
(siehe oben), und sie sollte es nicht — eine Anwendung, die ihren eigenen Passwortdialog
hochzieht, erzieht dazu, das Passwort bei allem einzutippen, was danach fragt.

* **`.deb`/`.rpm`:** `build/linux-after-install.sh` setzt die Capability im Post-Install, wo
  root ohnehin vorhanden ist. Niemand wird je gefragt. Das Ergebnis wird zurückgelesen — auf
  `nosuid`- oder xattr-losen Dateisystemen liefert `setcap` 0 und wirkt trotzdem nicht.
* **AppImage/Tarball:** die Oberfläche zeigt **den einen Befehl** zum Kopieren an, im
  Terminal des Nutzers, wo er ihn vorher lesen kann.

**Belegt am laufenden System (2026-07-30):**

```
unser Daemon über systemd --user       NoNewPrivs: 0   CapEff: 0000000000000000
  (0, weil die Datei das Recht noch nicht trägt)
Gegenprobe, gleiche Startroute,
ein Binary MIT dem Recht              NoNewPrivs: 0   CapEff: 0000000000003400
```

Die Kette ist damit vollständig gemessen: Startweg ✓, Rechtewirksamkeit ✓.

### 🔴 Und dann war „die Datei hat das Recht" wieder nicht die Frage

Nach dem ersten echten `setcap` kam nicht die Verbindung, sondern
`joined … but the daemon does not list it`. Gemessen:

```
getcap <binary>                       cap_net_admin,… =eip      (Datei: erteilt)
/proc/<laufender Daemon>/CapEff       0000000000000000          (Prozess: nichts)

Daemon gestartet   19:43:32
setcap (ctime)     19:44:56
```

Capabilities wirken beim `execve`. Ein **laufender** Prozess bekommt sie nie nachträglich —
der Daemon war 84 Sekunden vor der Erteilung gestartet. Zwei Stellen im Code lagen deshalb
falsch, beide mit derselben Verwechslung von Datei und Prozess:

* `ensureRunning()` kehrte bei jedem antwortenden Daemon sofort zurück. **Laufend ist nicht
  fähig.** Jetzt wird der laufende Prozess geprüft und **einmal** neu gestartet, wenn er das
  Recht nicht hat, das Binary es aber hergäbe. `null` („nicht feststellbar") ist ausdrücklich
  kein Grund zum Neustart — sonst würden laufende Netze grundlos abgeworfen.
* `joinBlockedReason()` fragte `getcap` auf der **Datei** — die sagte jetzt ja — und ließ die
  nichtssagende Meldung „does not list it" stehen. Jetzt wird `CapEff` aus
  `/proc/<pid>/status` gelesen, der PID über `systemctl --user show -p MainPID` **von systemd
  erfragt** statt per Namenssuche (auf dieser Maschine laufen drei ZeroTier-Daemons).

Zusätzlich: der Beitritt wird jetzt **gepollt** statt einmal gelesen — die Mitgliedschaft
erscheint erst kurz nach dem POST in `/network`, und ein Rennen als Diagnose auszugeben ist
schlimmer als gar keine.

**Belegt, Ende zu Ende, im echten Fenster (2026-07-30 19:48):**

```
zerotier.service-started  binary=~/.local/lib/zima-linux-client/zerotier/zerotier-one
/proc/<daemon>/CapEff     0000000000003400        ← das Recht wirkt jetzt
zerotier.joined           <remote-id>
remote-id.resolved        host=<zt-adresse>  latencyMs=28
session.signed-in         kind=remote-id  role=admin
```

Vom Nutzer bestätigt: „läuft — konnte mich einloggen."

**Nebenbefund am eigenen Prüfwerkzeug:** Das Szenario meldete bei genau diesem geglückten
Lauf `ok: false` — es verlangte ein Passwortfeld, die gespeicherte Sitzung lief aber direkt
bis zum angemeldeten Bildschirm durch. Ein Wächter, der beim guten Ausgang rot wird, wird
weggeschaut; die Bedingung akzeptiert jetzt beide Ausgänge.

**Noch offen:** die Erteilung über `.deb`/`.rpm` (`build/linux-after-install.sh`) ist gebaut,
aber nicht aus einem echten Paket heraus belegt — dafür muss erst ein Paket gebaut und
installiert werden.

## Nach dem Neustart: „Wird geladen" ohne Ende — und ein 400 bei jedem Besuch der Dateien

Zwei Meldungen aus dem Betrieb, mit unterschiedlichen Ursachen.

### Es gab kein Messgerät

Der erste Befund war, dass ich **keinen** hatte: kein Zeitprotokoll pro Anfrage. Die Strecke
zum Gerät lag bei 3–16 ms über den Tunnel und 1–2 ms über LAN, die Verzögerung war also
unsere — und nichts konnte sagen, *welche* Anfrage. `client.ts` protokolliert jetzt jede
Anfrage, die **langsam oder erfolglos** ist, mit Dauer, Status und Bytezahl; schnelle
Erfolge bleiben stumm, denn ein Protokoll, das alles aufschreibt, schreibt nichts auf.

Die erste Zeile daraus benannte die Ursache sofort:

```
zima.request-failed  path=/v1/users/refresh  ms=10001  reason="aborted"
```

### Die Ursache: der Tunnel wird abgebaut und nie wieder aufgebaut

Der ZeroTier-Daemon wird beim Schließen des Fensters gestoppt — bewusst, dieser Client hat
keinen Hintergrundbetrieb. Aber **nichts holte ihn zurück.** Die gespeicherte Adresse
`10.x.y.1` zeigte nach jedem Neustart in einen Tunnel, den es nicht mehr gab:

```
systemctl --user is-active zima-linux-client-zerotier   inactive
ping 10.x.y.1                                            3 Pakete, 100 % Verlust
POST /v1/users/refresh über 10.x.y.1                     keine Antwort, Abbruch nach 10 s
derselbe POST über die LAN-Adresse                       401 in 3 ms
```

Deshalb liefen `/v1/users/refresh` **und** `/v1/gateway/routes` in ihren vollen Timeout und
kamen als „Überhaupt keine Antwort — möglicherweise verwirft eine Firewall die Verbindung"
zurück. Der Satz ist als Erklärung nicht falsch, hier aber grundfalsch adressiert: es gab
keine Firewall, es gab keine Strecke.

**Behoben:** Eine `remote-id`-Adresse trägt jetzt ihre `networkId` mit sich
(`DeviceAddress.networkId`), und sowohl `resume` als auch `signIn` bauen den Tunnel wieder
auf, bevor die erste Anfrage rausgeht. Für Einträge aus der Zeit davor greift der gemessene
`capabilities.zerotier.networkId` als Rückfall. Zusätzlich behält „Verbinden" bei einem
gespeicherten Gerät die Art `remote-id`, statt sie auf `direct` herunterzustufen — dabei ging
genau die Angabe verloren, die den Wiederaufbau möglich macht.

**Belegt (2026-07-30 20:06):**

```
session.reopening-remote-road  host=<zt-adresse>
zerotier.service-started       binary=~/.local/lib/zima-linux-client/zerotier/zerotier-one
zerotier.joined                <remote-id>
session.zerotier-probed        state=online            ← 1,1 s nach app.ready
ping <zt-adresse>              2 von 2, 0 % Verlust, 2 ms
```

Kein `zima.request`-Eintrag mehr — nichts war langsam, nichts schlug fehl.

### ⚠️ Ein Zwischenbefund, der falsch war

Ich hatte unterwegs gemessen und berichtet: „GET geht über den Tunnel, POST hängt." Das war
**falsch** — die beiden Messungen stammten von **vor** und **nach** einem Neustart, also aus
zwei verschiedenen Welten: vorher lief der Tunnel, nachher nicht. Kurz darauf hing auch ein
GET. Der Zustand der Strecke muss im **selben Atemzug** festgestellt werden wie die Anfrage,
über die geurteilt wird; sonst vergleicht man zwei unzusammenhängende Augenblicke.

### Der 400: ein Pfad, den niemand genannt hat

`server rejected the path · /v2_1/files/file · status=400` bei **jedem** Besuch der Dateien.
`FilesScreen` fragte `useDirectory(root ?? '/')`, während die Datenträgerliste noch unterwegs
war — also eine Anfrage nach `/`, einer Wurzel, die das Gerät nicht listet (ZimaOS bedient
`/media/…` und `/DATA/…`). Der Kommentar direkt daneben sagte die Regel bereits („eine
geratene Wurzel sähe aus wie ein kaputter Client"), und der Rückfall drei Zeilen darüber
brach sie.

**Behoben in der Datenschicht, nicht im Bildschirm:** `useDirectory` nimmt jetzt
`string | null` und bleibt bei `null` untätig (`enabled`). Ein Aufrufer ohne Pfad *kann*
nicht mehr fragen — das ist der Unterschied zwischen einer Regel, die dasteht, und einer,
die gilt.

## Remote ID — der dritte Weg hinein, in der Form, die der Nutzer erwartet

Der Ablauf ist: **lokal scannen ODER eine Remote-ID eingeben → Benutzer und Passwort → drin.**
Der ZeroTier-Beitritt ist Mechanik, kein Schritt, den jemand von Hand ausführt.

Genau das war zuvor falsch gebaut: Es gab ein ZeroTier-Panel mit Netzwerk-ID-Feld,
„Beitreten" und „Verlassen" — eine Netzwerkverwaltung, wo ein Verbindungsweg hingehört.
Aus der Benutzung als verkehrt gemeldet, zu Recht.

### Was dafür gemessen wurde

| Frage | Antwort | Woran gemessen |
| --- | --- | --- |
| Was ist die Remote-ID? | die **ZeroTier-Netzwerk-ID** des Geräts (16 Hex) | das Gerät meldet sie selbst in `GET /v2/zimaos/zt/info` |
| Wo ist das Gerät in diesem Netz? | die erste Host-Adresse der Netz-Route (`<x.y>.0.0/16` → `<x.y>.0.1`) | das Gerät nennt in derselben Antwort genau diese `ip` |
| Stimmt das mit dem Alt-Client überein? | ja | `src/main/zerotier/manager.ts` im Tag `v0.9.23` (damals als `legacy-0.9/main/zerotier/manager.ts` im Baum) leitet unabhängig dieselbe Adresse ab |

Zwei unabhängige Quellen sagen dasselbe — und die Adresse bleibt trotzdem ein **Kandidat**:
Sie geht durch dieselbe Probe wie ein mDNS-Treffer oder eine getippte IP. Das Gerät kann man
nicht fragen, wo es ist, bevor man es erreicht; also wird abgeleitet und dann **gemessen**.

`connect:remote-id` erledigt in einem Schritt, was das Panel dem Nutzer aufbürdete: Daemon
starten, beitreten, Adresse ableiten, Erreichbarkeit belegen — und liefert eine Adresse ans
Anmeldeformular oder einen **benannten** Grund. `ACCESS_DENIED` wird dabei eigens genannt:
Das ist ein privates Netz ohne Freigabe, und da hilft kein Proben.

**Im Fenster belegt:** die drei Wege stehen gleichrangig nebeneinander —
„Lokales Netzwerk durchsuchen", „Über IP-Adresse verbinden", „Über Remote-ID verbinden".

**Nachtrag 2026-10-28:** Durchlauf bis zur Anmeldemaske auf ZimaOS 1.8.0 gemessen — und dabei der
Fehler beim ersten Beitritt gefunden, siehe Abschnitt „2026-10-28“ am Ende.

**Damals noch nicht belegt:** ein vollständiger Durchlauf über die Remote-ID bis zur angemeldeten
Sitzung. Der Beitritt startet den eigenen Daemon auf Port 9997; dass das auf dieser Maschine
klappt, ist wahrscheinlich (der 0.9-Client betreibt seit Monaten einen unprivilegierten
Daemon auf 9995), aber **nicht von mir gemessen** — und der Login braucht ein Passwort.

## Tailscale — erkannt, nie übernommen

Ein zweiter Weg neben ZeroTier, gemessen am 2026-07-30 (Tailscale 1.98.9):

```
tailscale status --json  als normaler Benutzer   exit 0 — KEIN root nötig
/var/run/tailscale/tailscaled.sock               srw-rw-rw- (0666)
BackendState                                     Running
```

**Warum nur Erkennung, kein Betrieb.** Für ZeroTier startet dieser Client einen eigenen
Daemon, weil der System-Daemon sein Token hinter root hält. Für Tailscale wäre dasselbe
falsch — und ein gemeldeter Nutzerbericht sagt genau warum: der offizielle Zima-Client
übernimmt ZeroTier für seinen Fernzugriff und verdrängt dabei das vom Nutzer eingerichtete
DNS; dessen AdGuard-Filterung hört auf zu wirken, und er muss sich zwischen Fernzugriff und
eigenem Resolver entscheiden. Wer den Tunnel an sich reißt, trifft diese Wahl für den Nutzer.

Deshalb: läuft ein Tunnel, wird er **benutzt**. Nichts wird gestartet, gestoppt, umkonfiguriert,
kein DNS angefasst. Der Kanal `tailscale:state` ist **nur lesend** — kein Join, kein Leave.

**Ein Peer namens „ZimaOS" ist kein Beleg für ein ZimaOS-Gerät.** Die Peers sind Kandidaten;
es entscheidet dieselbe Probe, die auch LAN- und IP-Adressen qualifiziert. Am echten Tailnet
gemessen:

```
probing each candidate (gateway route table, the same check as LAN):
  ZimaOS   100.64.0.3         82ms      (Peer heißt "ZimaBoard")
  ZimaOS   100.64.0.4         67ms
  no       100.64.0.5         refused   (Peer heißt "homeassistant")
  ZimaOS   100.64.0.6         36ms

3 of 4 peer(s) answer as ZimaOS over Tailscale
```

Ein Namensfilter hätte `ZimaBoard` übersehen und zwei ununterscheidbare „ZimaOS" behalten.
Genau das prüft eine Positivkontrolle im Test: `homeassistant` **muss** angeboten werden.

**Im Fenster belegt** (Rundgang, `de_DE`): Panel mit `Running`, Tailnet-Name und vier Peers,
jeder mit „Verwenden"; `ok=true`, keine rohen i18n-Keys. Fehlt Tailscale, zeichnet das Panel
**nichts** — auf den meisten Rechnern wäre es sonst nur Lärm, und „nicht installiert" ist kein
zu meldendes Problem.

**Noch offen:** ein Anmeldevorgang über eine Tailscale-Adresse von Anfang bis Ende (der
Verbindungsweg ist verdrahtet und typgeprüft, aber nicht durchgeklickt — dafür braucht es ein
Passwort), und die 26 unvollständigen Sprachdateien enthalten die fünf neuen
`tailscale.*`-Schlüssel noch nicht.

## 28 Sprachen vollständig — und der Wächter, der das gar nicht hätte sehen können

Am 2026-07-31 sind die fehlenden **169 Schlüssel × 26 Sprachen** nachgezogen. Das Gate:

```
i18n gate: clean — 28 locales, 280 keys in en_US; 28 locale(s) at 100%, 0 partial
höchste Identitätsquote zu en_US: 8 %   (zh_CN/zh_TW: 2 %)
```

Die Identitätsquote ist die Gegenprobe gegen „englische Kopie mit anderem Dateinamen": bliebe
eine Datei bei über 90 % identisch zu `en_US`, schlägt das Gate an. Der Rest sind Eigennamen
(`Tailscale`, `ZeroTier`, `Remote ID`, `W`) und Platzhalter.

Zusammengeführt wurde **additiv**: ein Schlüssel, der schon einen Wert hatte, wird nicht
überschrieben — sonst hätte der Nachzug die gepflegten 111 Zeilen jeder Datei stillschweigend
ersetzt.

### 🔴 Der Rundgang konnte in keiner anderen Sprache als Deutsch laufen

Beim Versuch, die neuen Zeichenketten **im Fenster** zu belegen, meldete
`ZIMA_VERIFY_LOCALE=ja_JP ZIMA_VERIFY_SCENARIO=tour`:

```
navigation button for "Gerät" not found
navigation button for "Dateien" not found
navigation button for "Fotos" not found
navigation button for "Apps" not found       ← ok=false, bei völlig heiler Navigation
```

Der Rundgang suchte seine Knöpfe am **gerenderten Text** — also am deutschen. Damit prüfte er
die Übersetzung statt die Navigation und konnte genau dort nichts belegen, wo er gebraucht
wurde: in den 27 anderen Sprachen. Jetzt tragen die Knöpfe `data-nav="<section>"`, und der
Rundgang klickt darauf; der Text darf sich ändern, ohne die Prüfung umzuwerfen.

**Zweiter Fund derselben Familie im selben Werkzeug:** die Liste verbotener Bildschirmtexte
(„Da ist etwas schiefgegangen", „lehnt diesen Pfad ab") ist **deutscher Fließtext**. In `ja_JP`
kann sie nicht auftauchen, auch wenn die App kaputt ist — die Prüfung wäre grün gewesen und
hätte nichts geprüft. Sie ist jetzt geteilt: sprachunabhängig (`NaN`, `undefined`,
`Not implemented yet`) gilt immer, die deutschen nur bei `lang=de*`, und der Report schreibt
mit, **welcher Satz in Kraft war** (`forbidden.scope`).

### Was damit belegt ist — und was nicht

```
Startbeweis in sechs Sprachen (frisches Profil):
  ja_JP ru_RU ml_IN ga_IE zh_TW tr_TR   ok=true, rawKeys=[], failures=[]
Rundgang ja_JP über alle vier Bildschirme:
  locale=ja-JP  device/files/photos/apps: click ok, keine rohen Keys, keine verbotenen Texte
```

**Ehrliche Grenze:** in diesem Lauf stand **keine** Sitzung, deshalb zeigten Dateien, Fotos und
Apps ihre Abmelde- bzw. Leerzustände (`サインインしてください。`). Belegt sind damit die
Navigation, das Geräte-Panel, das Tailscale-Panel und die Fehler-/Leertexte auf Japanisch —
**nicht** die Listentexte mit echten Daten. Dafür braucht es einen Rundgang mit angemeldeter
Sitzung in einer nicht-deutschen Sprache; der steht aus.

> **Stolperstein fürs nächste Mal:** `./node_modules/.bin/electron out/main/index.js` benutzt
> `~/.config/Electron` als Profil, **nicht** `~/.config/zima-linux-client`. Der erste Lauf sah
> deshalb „noch keine Geräte gespeichert" und das sah nach Datenverlust aus. Wer das echte
> Profil messen will, muss `--user-data-dir` mitgeben.

### 🔴 Und ein Fehler, den ich dabei selbst gebaut habe

`ZIMA_VERIFY_SCENARIO=tour` **ohne** `:pfad` ließ das Argument leer, `dirname('')` ergibt `.`,
und der Rundgang schrieb seine vier Screenshots ins **aktuelle Verzeichnis** — also in die
Wurzel des Repositorys. Von dort hat mein `git add -A` sie mitgenommen: Bilder eines echten
Tailnets samt Peer-Adressen in einem Commit. Bemerkt beim Durchsehen der Commit-Statistik,
zurückgenommen per `--amend` (nichts war gepusht, und `git rev-list --all --objects` findet die
Blobs nicht mehr); `tour-*.png` und die Report-Dateien stehen jetzt in `.gitignore`.

Der Rückfall auf das Arbeitsverzeichnis ist genau die Sorte Default, die einen Fehler
**unsichtbar** macht statt harmlos: ein vergessenes Argument wird zu Dateien, wo niemand sie
sucht. Jetzt fällt der Pfad auf `ZIMA_VERIFY_STARTUP` zurück und **scheitert laut**, wenn auch
das fehlt. Positivkontrolle gefahren — Rundgang ohne `:pfad`: 0 PNG im Repo, 5 neben dem
Report, `ok=true`.

> **Nebenbefund, inzwischen behoben:** die Testsuite schrieb in die **echte** Logdatei des
> Nutzers. Siehe [den eigenen Abschnitt weiter unten](#der-testlauf-schrieb-ins-log-des-nutzers--123-zeilen-pro-lauf).

## Was ausdrücklich noch nicht existiert

*(Stand Phase 3 — die Platzhalter sind inzwischen durch die echten Bildschirme ersetzt, siehe
oben. Was hier steht, gilt nur noch für die verbliebenen Lücken.)*

Es fehlen weiterhin:

* ~~**Playwright-E2E.**~~ **Erledigt 2026-08-09** (`66f2371`): Aufzeichnungs-Proxy, Scrubber und
  Replay-Server, vier Fälle, laufen ohne Gerät in CI.
* ~~**Anmeldung über eine Tailscale-Adresse**~~ **Erledigt 2026-08-09** (`66f2371`), durchgeklickt
  über den DERP-Relay, nicht über das LAN.
* ~~**Distro-Start-Matrix**~~ **Erledigt 2026-08-09**: sechs von sechs Zeilen grün, am
  ausgelieferten Paket, mit eingeschaltetem Sandkasten — siehe
  [Distro-Start-Matrix](#-distro-start-matrix-sechs-von-sechs-am-ausgelieferten-paket).
  Offen bleibt die **arm64**-Frage beim mitgelieferten ZeroTier-Binary.
* **Muttersprachliche Prüfung der Übersetzungen.** Alle 28 Kataloge sind seit 2026-07-31
  vollständig (280/280), aber 25 davon habe **ich** übersetzt — sie stehen weiterhin als
  `reviewed: false` im Sprachmenü. Vollständig ist nicht dasselbe wie richtig.
* ~~**Sub-Account-Rechte**~~ **Beantwortet 2026-08-09** — die Frage ist auf ZimaOS 1.7.0
  gegenstandslos, siehe den nächsten Abschnitt.

## Sub-Account-Rechte — die Frage hat auf ZimaOS 1.7.0 keinen Gegenstand

Plan § 14 Punkt 6 wollte wissen, welche Endpunkte ein **Nicht-Admin** benutzen darf. Die Antwort
ist nicht „diese hier" und auch nicht „unbekannt", sondern: **ein zweites Konto gibt es nicht.**
Gemessen 2026-08-09 gegen einen ZimaOS-**v1.7.0**-Host im LAN (`PRETTY_NAME` aus `/etc/os-release`
über SSH gelesen), mit einem gültigen Admin-Token, ohne irgendetwas auf dem Gerät zu verändern:

| Gemessen | Antwort | Was daraus folgt |
| --- | --- | --- |
| `GET /v1/users/name` | `200`, `data` = Liste mit **genau einem** Namen | Der Endpunkt ist die Kontoliste. Auf diesem Gerät steht ein Konto darin. |
| `GET /v1/users/current` | `200`, `id: 1`, `role: "admin"` | Das eine Konto ist das erste und ist Admin. |
| `GET /v1/users/list` | `500`, `{"success":10006,"message":"User does not exist"}` | Es gibt keine Auflistung mehrerer Konten — der Pfad existiert, der Dienst kennt kein zweites. |
| `GET /v2/users/*` | `404`, `{"message":"no matching operation was found"}` | `/v2/users` steht zwar in der Gateway-Routentabelle, hat aber **keine einzige** Operation. |
| `POST /v1/users/register` (leerer Body) | `400`, `{"success":10008,"message":"Key does not exist"}` | Registrierung verlangt einen Schlüssel … |
| `GET /v1/users/status` | `200`, `initialized: true`, `key: ""` | … und der ist nach der Ersteinrichtung **leer**. `register` ist der Einrichtungs-Endpunkt des ersten Starts, keine Benutzerverwaltung. |
| ZimaOS-Web-Bundle (`index-*.js`, `vendor-api-system-*.js`) | nur `getUserInfo`, `getUserName`, `getUserStatus`, `getUserAvatar`, `updateUserAvatar` | Auch die Oberfläche des Herstellers hat kein Anlegen, kein Löschen, keine Rollenvergabe. |

**Warum das hier steht und nicht als „ungeprüft" durchgeht:** die ursprüngliche Aufgabe lautete,
ein Testkonto anzulegen und wieder zu entfernen. Ein Entfernen-Endpunkt existiert nicht — ein
angelegtes Konto wäre also **nicht zurücknehmbar** gewesen, auf einem Gerät, das in Benutzung ist.
Deshalb ist der Befund ausschließlich aus lesenden Abrufen gebaut.

**Folge für den Client:** Er darf Mehrbenutzer-Fähigkeit nirgends behaupten, und die
Rollen-Anzeige der Sitzungskarte (`role` aus dem JWT) bleibt das, was sie ist — eine Anzeige des
gelesenen Feldes, keine Zusicherung, dass andere Rollen existieren oder funktionieren.

**Geltungsbereich:** gemessen an **einem** Gerät auf **v1.7.0**, an den oben genannten Endpunkten.
Wenn ZimaOS später Konten bekommt, ist das hier ein Datum, kein Naturgesetz.

## Erfolgspfad der Anmeldung — belegt, und zwar nicht von meinem eigenen Skript

Bis hierher war jeder Beleg von einem Skript erzeugt, das ich selbst geschrieben habe. Der
folgende stammt aus einer Sitzung, die ein Mensch an der gestarteten App durchgeklickt hat
(lokaler Scan → Gerät auswählen → anmelden), auf einem ZimaOS-1.7.0-Host im LAN:

| Behauptung | Gemessen woran |
| --- | --- |
| Der lokale Scan findet ein Gerät | Discovery-Treffer, Adresse ins Formular vorbelegt |
| Anmeldung gelingt, Rolle wird gelesen | Sitzungskarte zeigt Benutzer + Rolle `admin` |
| Zugriffs-Token läuft nach ~3 h ab | Anzeige „Sitzung noch **179 min** gültig" — deckt sich mit dem in Phase 2 gemessenen `casaos`-TTL |
| Capability-Erkennung liest die echte Routenliste | **38 Gateway-Routen**, daraus 9 Funktionen als `verfügbar` |
| Fotos sind auf diesem Host vollständig | „Fotos durchsehen", „Foto-Backup" **und** „Fotosuche & Facetten" alle verfügbar — dieser Host hat das Modul, der zweite nicht (siehe Plan § 7.3.1) |
| Gerät landet in der Registry | `devices.json`, Eintrag mit „Zuletzt gesehen" und Verbindungsweg `#0` |

### Was auf der Platte liegt — nachgesehen, nicht angenommen

`credentials.json`, Modus **600**, 491 Bytes. Inhalt geprüft **ohne** die Werte auszugeben:

- enthält genau drei Felder: `secret`, `backend`, `savedAt`
- die Zeichenketten `password`, `accessToken`, `access_token` kommen **nicht** vor — es wird
  nur der Refresh-Token gespeichert, wie vorgesehen
- `backend` = `gnome_libsecret`, also ein **echter** Schlüsselbund. Nicht der
  `basic_text`-Rückfall, bei dem Electron mit einem fest eingebauten Passwort „verschlüsselt"
- der Wert beginnt base64-dekodiert mit `v11\0` — der OSCrypt-AES-Kopf. Gegenprobe: der
  Klartext-JWT (`eyJ`) ist **nirgends** in der Datei zu finden. Damit ist „verschlüsselt" an der
  Sache gemessen und nicht am Rückgabewert des Verschlüsselers

### Der Punkt, der dabei auffiel — und warum die naheliegende Fassung nichts geändert hätte

`devices.json` hatte Modus **664**, lesbar für jeden lokalen Benutzer. Keine Geheimnisse, aber
Gerätenamen und LAN-Adressen, also Netz-Topologie. Jetzt **0600**, wie die Credentials.

Die offensichtliche Lösung wäre `writeFileSync(…, { mode: 0o600 })` gewesen — und die wirkt
**nur beim Anlegen**. Auf jeder Maschine, die schon einen älteren Build laufen hatte, existiert
die Datei, behält ihren alten Modus, und die Option meldet Erfolg, ohne etwas zu ändern: der
Rückgabewert des Setzers ist kein Zeuge. Deshalb steht `chmodSync` dahinter, in `registry.ts`
**und** in `credentials.ts`.

Geprüft mit drei Tests gegen das **echte** Registry-Modul (Electrons `app.getPath` gemockt, kein
Nachbau der Schreiblogik), darunter der Fall, der hier tatsächlich vorlag: eine bestehende Datei
mit 0664. **Positivkontrolle gefahren** — `chmodSync` wieder entfernt:

```
✓ creates the registry at 0600
× tightens a registry an older build left world-readable   expected '664' to be '600'
✓ keeps the stored device readable after the tightening
```

Genau der eine Test wird rot, und zwar mit `664` — die Zahl, die vorher auf der Platte stand.

### Dieselbe Klasse eine Ebene weiter: die Logdateien

Die Logs nennen Hosts, LAN- und ZeroTier-Adressen und Anfragepfade — dieselbe Topologie wie
`devices.json`, und sie standen auf **664** (`main.log`: 23 Treffer auf RFC1918-Adressen).
electron-log legt Dateien mit `0o666 & umask` an; die Voreinstellung ist world-readable.

Beide Hälften, weil die eine ohne die andere nichts ändert:

* `transports.file.writeOptions.mode = 0o600` — gilt für **neue** Dateien.
* `tightenLogFiles()` (`src/main/logging/permissions.ts`), einmal beim Start — für die, die
  schon da sind. Bewusst eng: nur `*.log` und rotierte `*.log.<n>` **direkt** in diesem einen
  Verzeichnis, keine Rekursion, kein anderes Suffix. Eine Rechte-Umstellung fasst Dateien an,
  die sie nicht geschrieben hat; die Grenze ist der Punkt.

**Am echten Build gemessen** (frisches `--user-data-dir`, `ZIMA_VERIFY_STARTUP`):

```
Lauf 1, leeres Profil     main.log neu angelegt → 600      (writeOptions wirkt)
Lauf 2, davor auf 664     main.log 664 → 600
                          zima-client-2025-11-22.log 664 → 600
                          logging.tightened {"count":2}    (im Log selbst)
ok=true  failures=[]
```

Dazu vier Tests mit **zwei** Positivkontrollen: Filter entfernt → der Wächter-Test wird rot
(`devices.json`, `README.md`, `main.logger` würden mitgefasst); `chmod` entfernt → der
Wirkungs-Test wird rot mit `expected '664' to be '600'`.

> ⚠️ **Maß halten bei der Einordnung:** `~/.config/zima-linux-client` selbst ist **700**. Kein
> anderer lokaler Benutzer kam also durch dieses Verzeichnis hindurch, gleich welchen Modus die
> Dateien darin trugen. Der Modus war trotzdem falsch — er trägt, wenn das Verzeichnis einmal
> nicht 700 ist (Sicherung, entpacktes Archiv, kopiertes Profil) —, aber „world-readable" war
> **wirksam** nicht der Fall. Gemessen, nicht angenommen.
>
> Nicht mitgefasst: die `.<hash>-audit.json` von `winston-daily-rotate-file` aus dem
> 0.9-Client. Sie stehen weiter auf 664 und enthalten Logdateipfade, keine Messwerte. Der
> Filter lässt sie bewusst liegen — sie stammen nicht von diesem Programm.

## Zwei echte Fehler, die erst der Neustart am laufenden Programm gezeigt hat

Beide wurden von **Handbenutzung** gefunden, nicht von Tests oder Gates — es lohnt sich, das
festzuhalten, weil beide Klassen für Prüfungen unsichtbar sind.

### 1. Die Erneuerung hat nie funktioniert — bei 63 grünen Tests

Symptom: Gerät nach dem Neustart gemerkt, Sitzung weg. Erst als der fehlende Aufruf eingebaut
war, wurde der Grund laut sichtbar: **„Das Gerät hat in einer Form geantwortet, die dieser
Client nicht versteht."**

Gemessen an einem echten Gerät — die beiden Auth-Endpunkte antworten **unterschiedlich**:

| Endpunkt | Antwort |
| --- | --- |
| `POST /v1/users/login` | `data.token.{access_token,refresh_token}` — **verschachtelt** |
| `POST /v1/users/refresh` | `data.{access_token,refresh_token,expires_at}` — **flach** |

Ich hatte `login` live gemessen und `refresh` nur aus dem Web-Bundle abgeleitet — der Vermerk am
Endpunkt sagte selbst `bundle` statt `live`. Dann liefen beide durch **einen** Parser. Zwei
Dinge haben das verborgen:

- Der Fehlerpfad wird im Alltag nie betreten: beim Entwickeln ist man frisch angemeldet.
- Das Test-Fixture baute die Antwort der *Erneuerung* mit der Form des *Logins*. Die Testwelt
  hatte genau den Unterschied wegvereinfacht, an dem der Code zerbrach — der Fehler *konnte*
  dort nicht auftreten.

Jetzt zwei getrennte Leser mit je ihrem Messdatum, und drei Tests, darunter eine
**Positivkontrolle**, die die *fremde* Form ausdrücklich ablehnt. Gegenprobe gefahren: den
Fehler kurz wieder eingebaut → **4 von 11 Tests rot**, darunter der Renewal-Test, der vorher
grün log. Ein Test, der nie rot war, ist kein Wächter.

**Beleg am laufenden Programm:** Der gespeicherte Refresh-Token ist beim Neustart **rotiert**
(SHA-256-Präfix `d860af1d` → `343cc23c`, `savedAt` auf die Sekunde des App-Starts), und die
Sitzungskarte zeigt wieder Konto, Rolle, Verbindungsweg und 180 Minuten — ohne Passwort. Der
Hash-Wechsel ist der Zeuge, dass der Token *ausgegeben* wurde; eine Erfolgsmeldung allein wäre
nur das Echo der eigenen Anfrage. Das nicht aktive Gerät blieb unangetastet.

### 2. Die Anmeldemaske blieb nach korrektem Passwort stehen

Der Erfolgs-Handler tat alles am **Modell** — Passwort verwerfen, Abfragen invalidieren — und
nichts am **Ansichtszustand**: der Bildschirm hielt weiter seinen Anmelde-Ziel-Zustand und
rendelte deshalb weiter das Formular. Wegklicken und Zurückkommen entlud die Komponente, und die
Übersicht erschien. Für den Nutzer las sich das als „Anmeldung tut nichts", obwohl die Sitzung
längst stand. Behoben über einen `onSignedIn`-Rückruf, der den Zustand dort zurücksetzt, wo er
liegt.

Keine Fehlermeldung, kein roter Test, kein Log-Eintrag — die Anmeldung war ja erfolgreich. Diese
Lücke sitzt ausschließlich zwischen „Daten sind neu" und „der Nutzer sieht das Neue".

**Beleg:** von der Person bestätigt, die den Fehler gemeldet hat — Abmelden, neu anmelden, die
Übersicht erscheint direkt. Diesen Beleg konnte ich nicht selbst führen: er braucht ein Passwort,
und das habe ich nicht. Genau deshalb steht hier, **wer** gemessen hat und nicht nur, dass
gemessen wurde.

## Nebenbefund, der Plan § 7.3.1 live bestätigt

Die Registry hält jetzt zwei Geräte. Das zweite meldet `photoLibrary: false`, aber
`photoBrowse: true` und `photoBackup: true` — genau die Aufteilung, mit der „Photos ist Pflicht"
auflösbar war: Durchsehen und Backup hängen an der Files-API und gehen auf **jedem** Gerät, nur
Suche und Facetten brauchen das Modul. Das war bisher aus der Routentabelle abgeleitet; jetzt
steht es als gespeicherte Fähigkeit eines echten Geräts da.

**Was für die restlichen Belege noch fehlt:** ein **Sub-Account mit wenig Rechten** für Plan
§ 14 Punkt 6 — welche Endpunkte ein Nicht-Admin überhaupt benutzen darf. Der Admin-Pfad allein
beantwortet das nicht. Und der Gerätewechsel zwischen den beiden gespeicherten Geräten ist
angelegt, aber noch nicht durchgeklickt.

## Phase 8 — Ausliefern: die ersten Pakete, und was sie über den laufenden Code verraten haben

Gebaut am 2026-07-31 auf Ubuntu 24.04 (x64). Drei Formate entstehen hier ohne Zusatzwerkzeug,
drei brauchen ein Programm, das auf dieser Maschine fehlt — und sagen das mit Namen:

| Ziel | Ergebnis | Größe |
| --- | --- | --- |
| **deb** | gebaut, Nutzlast gestartet | 101,3 MiB (`Installed-Size: 347142` ≈ 339 MiB) |
| **AppImage** | gebaut, gestartet | 130,0 MiB |
| **tar.gz** | gebaut, entpackt, gestartet | 123,1 MiB |
| **rpm** | *(zuerst: `Need executable 'rpmbuild'`)* — Werkzeug nachinstalliert, **gebaut, Nutzlast gestartet** | 89,4 MiB |
| **pacman** | *(zuerst: `bsdtar` fehlt, Exit 127)* — Werkzeug nachinstalliert, **gebaut, Nutzlast gestartet** | 91,7 MiB |
| flatpak | `flatpak-builder` liegt inzwischen vor, aber **keine Runtime installiert** (`flatpak list --runtime` ist leer) — ungebaut | — |

Nachgetragen am 2026-07-31 abends: `rpmbuild` und `bsdtar` sind auf dieser Maschine vorhanden,
damit fielen zwei der drei Lücken. Jeder Startbeleg wurde an der **entpackten Paketnutzlast**
geführt, aus einem Verzeichnis, dessen letzter Teil genau `ZimaOS Client` heißt:

```
rpm     ok=true  css=51  nav=4  locale=de-DE  1180 px  consoleErrors=[]  failures=[]
pacman  ok=true  css=51  nav=4  locale=de-DE  1180 px  consoleErrors=[]  failures=[]
```

Inhaltlich geprüft, nicht angenommen: beide tragen nur `resources/zerotier/x64/` (der arm64-Ballast
ist auch hier weg), beide installieren nach `/opt/ZimaOS Client/`, das `.desktop` trägt in beiden
`StartupWMClass=zima-linux-client`, und das Post-Install-Skript liegt in beiden mit demselben
`BIN`-Pfad und demselben `setcap`-Aufruf.

**Nicht gemessen:** eine Installation des `.rpm` bzw. `.pacman` auf einer echten RPM-/Arch-Distribution.
Belegt ist der Paketinhalt und der Start der Nutzlast, nicht der Installationsvorgang dort.

> ⚠️ **Ungleichheit, bewusst nicht geraten:** das `.deb` deklariert `Depends: libcap2-bin`, das
> `.rpm` deklariert **nichts**, was `setcap` mitbringt. Welches Paket das auf Fedora bzw. openSUSE
> ist, habe ich nicht gemessen, und ein falscher `Requires` würde die Installation ganz verhindern
> statt nur zu warnen. Das Skript fängt den Fall laut ab (`setcap not found … the Remote ID route
> will not work`, danach `exit 0`). **Prüfhandlung für die erste RPM-Maschine:**
> `rpm -q --whatprovides /usr/sbin/setcap` — der Name daraus kann dann als `rpm.depends` eingetragen
> werden.

### 🔴 Der Fehler, den erst das Paket gezeigt hat: die App startet nie, wo sie installiert wird

Der Reihe nach gemessen, jedes Mal am gepackten Artefakt mit `ZIMA_VERIFY_STARTUP`:

```
AppImage, wie ein Nutzer sie doppelklickt   kein Report, kein Prozess, kein Fenster
AppImage mit --ozone-platform=x11 in argv   ok=true, 51 CSS-Regeln, Layout sidebar
```

Dazwischen liegt der X11-Rückfall aus Phase 1. Er rettet die App auf dieser Grafik — und in
zwei ausgelieferten Formaten **verhinderte er den Start vollständig**. Das Protokoll endete bei
`platform.relaunch-on-x11`, danach kam nichts mehr: kein zweites `app.ready`, kein Prozess, und
weil der Rückfallpfad vor dem Sentinel zurückkehrt, nicht einmal eine Spur. Ein Doppelklick, bei
dem nichts passiert — die stummste Fehlerart, die dieses Projekt kennt.

**Zwei unabhängige Ursachen, beide gemessen, jede für sich tödlich:**

1. **In der AppImage zeigt `process.execPath` in die eigene Einhängung.**
   Von *innen* abgefragt (`ELECTRON_RUN_AS_NODE=1 ./ZimaOS*.AppImage -e '…'`):

   ```
   APPIMAGE  /home/…/dist/ZimaOS Client-2.0.0-alpha.1.AppImage
   APPDIR    /tmp/.mount_ZimaOSkCxb9M
   execPath  /tmp/.mount_ZimaOSkCxb9M/zima-linux-client
   ```

   Die Einhängung stirbt mit dem Prozess. `app.relaunch()` einen **stabilen** Pfad zu geben
   (`execPath: <die .AppImage-Datei>`) hat **nicht** gereicht — derselbe Lauf, dieselbe Stille,
   nur mit `via: "appimage"` im Log. Electrons Relaunch geht durch einen Helfer, der selbst aus
   dem eingehängten Binary startet; das Ziel, das man ihm nennt, ist dann schon egal.

2. **`app.relaunch()` verträgt kein Leerzeichen im Pfad.** Dieselbe Nutzlast, zwei Verzeichnisse:

   ```
   …/ZimaOS Client/zima-linux-client   kein zweites app.ready, nichts überlebt
   …/nospace/zima-linux-client         app.ready, ok=true
   ```

   Das ist kein Randfall: **`/opt/ZimaOS Client/` ist das Installationsverzeichnis** von deb, rpm
   und pacman (`sanitizedProductName`, am gebauten Paket abgelesen). Auf jeder Maschine, die
   diesen Rückfall braucht, hätte das installierte Paket **gar nichts** gestartet.

   Dass mir das so lange entgangen ist, hat einen Namen: mein „läuft doch"-Beleg kam aus
   `dist/linux-unpacked` — einem Pfad **ohne** Leerzeichen. Ein Vorbild belegt seinen eigenen
   Aufbau, nicht den ausgelieferten.

**Behoben** in `src/main/app/resilientPlatform.ts`: der Ersatzprozess wird selbst gestartet
(`spawn`, detached, Argumente als Array — nichts wird neu geparst), und `resolveRelaunchTarget()`
entscheidet vorher, **von wo**: die `.AppImage`-Datei aus `APPIMAGE`, sonst das eigene Binary. Gibt
es keinen Pfad, der diesen Prozess überlebt (entpacktes AppDir ohne `APPIMAGE`), wird **nicht**
gestartet, sondern `platform.relaunch-impossible` protokolliert und der Befehl genannt — ein
Fehlschlag mit Grund statt eines Doppelklicks ins Leere.

**Belege nach der Änderung** (je drei Kaltstarts, frisches `--user-data-dir`):

```
AppImage, ohne Flag         3× ok=true   via=appimage → app.ready forcedX11=true → startup.verified
deb-Nutzlast in "…/ZimaOS Client/"  3× ok=true   via=self
tar.gz, entpackt            ok=true   via=self
```

Sechs Tests decken `resolveRelaunchTarget` ab; **Positivkontrolle gefahren** — das alte Verhalten
wieder eingesetzt (immer `execPath`): **5 von 6 rot**, darunter ausdrücklich die Zusicherung „gibt
niemals einen Pfad aus der Einhängung zurück". Ein Test, der nur prüft, *dass* ein Pfad kommt, wäre
auf der kaputten Fassung grün geblieben.

### Drei Befunde aus der Paketprüfung selbst

* **Die amd64-Pakete trugen ein arm64-Binary mit.** `extraResources` kopierte `bin/zerotier`
  vollständig, also beide Architekturen — 14,9 MB, die auf einem x64-Rechner nie laufen können.
  Jetzt `bin/zerotier/${arch}` → `zerotier/${arch}`; die Laufzeitpfade
  (`resources/zerotier/<process.arch>/…`) bleiben unverändert, das `.deb` schrumpft von 106,1 MiB
  auf 101,3 MiB. Am Paketinhalt nachgesehen: nur noch `x64/` drin.
* **Das Fenster gehörte zu keinem Starter.** `StartupWMClass=ZimaOS Client` stand im `.desktop`,
  gemessen am laufenden Fenster war die Klasse aber `zima-linux-client`:

  ```
  $ xprop -id <window> WM_CLASS
  WM_CLASS(STRING) = "zima-linux-client", "zima-linux-client"
  ```

  Damit ordnet keine Desktop-Umgebung das laufende Fenster dem Starter zu (generisches Symbol im
  Dock, kein „angeheftet"). `desktopName` in package.json plus `linux.syncDesktopName` bringt beide
  auf denselben Wert; im neu gebauten Paket steht jetzt `StartupWMClass=zima-linux-client`.
* **Ein Makro im Post-Install-Skript stimmte nur zufällig.** Dort stand `/opt/${productFilename}`,
  während electron-builder nach `/opt/${sanitizedProductName}` installiert
  (`FpmTarget.js:215`). Beide ergeben heute „ZimaOS Client" — aber nur, solange
  `linux.executableName` ungesetzt ist (`appInfo.js:57`). Wer diese Option einmal setzt, verschiebt
  den Pfad, und die Rechteerteilung liefe ins Leere, während das Paket weiter Erfolg meldet.
  Korrigiert auf `sanitizedProductName`.
  *(Nebenbei gelernt: `${…}` wird in diesem Skript **auch in Kommentaren** ersetzt — ein erklärender
  Kommentar mit `${installPrefix}` hat den Paketbau mit „Macro installPrefix is not defined"
  abgebrochen.)*

### 🔴 Und das Skript, das die Rechte erteilt, lag gar nicht im Repository

`build/` steht in `.gitignore` — unter der Überschrift „Build outputs", geerbt aus der 0.9-Linie.
Bei electron-builder ist `build/` aber ein **Eingabe**-Verzeichnis (`buildResources`). Folge:
`build/linux-after-install.sh` existierte nur auf dieser einen Maschine, während dieses Dokument
es als „gebaut" führte. Ein frischer Klon hätte Pakete **ohne** die Rechteerteilung erzeugt — und
`git status` hätte nie etwas gemeldet, weil die Datei sauber ignoriert wurde.

Aufgefallen ist es nur, weil die Datei nach einer Änderung **nicht** in `git status` auftauchte.
Dieselbe Familie wie die zu breite Ausnahme im Privacy-Gate: eine Ignorier-Regel deckte genau das
ab, was sie hätte zeigen müssen. Jetzt ist `build/` verfolgt (177 statt 175 Dateien im
Privacy-Gate, weiterhin clean), und in `.gitignore` steht, warum es dort **nicht** hingehört.

> ⚠️ **Gleiche Klasse, nicht behoben:** `package-lock.json` steht ebenfalls in `.gitignore`. Für
> eine Anwendung, die als Paket ausgeliefert wird, heißt das: kein reproduzierbarer Build — zwei
> Klone können unterschiedliche Abhängigkeitsversionen bekommen. Das ist eine Entscheidung, keine
> Panne, deshalb hier nur benannt und nicht eigenmächtig geändert.

### 🔴 Danach hat das Messgerät selbst geschwiegen — und die Stille sah aus wie ein kaputtes Paket

Kaltstarts der gepackten Nutzlast schrieben **keinen Report**. Genau die Ausgabe, die im Abschnitt
oben „die App startet nicht" bedeutet hat — und diesmal war sie falsch: der Prozess lief, das
Fenster stand vollständig da. Stehengeblieben war das **Prüfwerkzeug**, das ohne jede Zeitgrenze
auf einen Schritt wartete, der nicht zurückkam.

**Erste Konsequenz — ein Lauf endet immer mit einem Urteil.** `armVerificationWatchdog()` wird
gescharft, **bevor** das Ladeereignis kommt (auch „`did-finish-load` kommt nie" ist eine der
Formen). Nach `ZIMA_VERIFY_TIMEOUT_MS` (Vorgabe 90 s) wird der Report **trotzdem** geschrieben:
`ok: false` und der Name des Schrittes, in dem der Lauf steckt. Ein falsches Urteil kann man
bestreiten; Stille schickt einen ins falsche Bauteil.

**Und dann hat der Wächter genau das getan.** Reproduziert am 2026-07-31 an der entpackten
`.deb`-Nutzlast, gestartet aus einem Verzeichnis, dessen letzter Teil genau `ZimaOS Client/`
heißt — der Name, den die Installation anlegt — mit frischem `--user-data-dir`:

```
[11:37:56.591] [warn]  platform.relaunch-on-x11 {"reason":"known-problematic drm driver: vmwgfx",…}
[11:37:56.920] [info]  app.ready {"electron":"43.2.0","forcedX11":true,…}
[11:39:26.989] [error] startup.verification-timeout {"step":"capturing the screenshot","limitMs":90000}
```

**`webContents.capturePage()` war nicht zurückgekommen.** Alles davor hatte funktioniert, und das
ist nicht erschlossen, sondern abgelesen: die Sentinel-Datei `startup-in-progress` war **weg** —
sie wird nur in `ready-to-show` gelöscht, das Fenster hat also gezeichnet — und der Schrittname
stand bereits hinter dem Probelauf, der Report konnte also gemessen werden. **Warum** die Aufnahme
hängt, ist **nicht** gemessen: einmal in zwölf Kaltstarts derselben Nutzlast. Eine naheliegende
Erklärung wurde geprüft und **fällt aus** — mit und ohne `--no-sandbox` je drei Läufe, alle grün.

**Zweite Konsequenz — der Screenshot ist Beleg, nicht Urteil.** Die Aufnahme bekommt eine eigene
Frist (`ZIMA_VERIFY_CAPTURE_MS`, sonst ein Sechstel des Gesamtbudgets, höchstens 15 s). Hängt sie,
soll das **das Bild** kosten und nicht den Lauf: alles, was vorher gemessen wurde, steht im Report,
und `failures` sagt, was fehlt.

> ⚠️ **Dieser Absatz beschreibt die Absicht, nicht das gemessene Verhalten.** Beim echten Hänger auf
> der AppImage ist diese Frist **nicht** gefeuert; der Lauf endete am Wächter, mit Nullen. Was die
> Messwerte tatsächlich rettet, steht zwei Abschnitte weiter unten (`record()`).

**Positivkontrolle am ausgelieferten Artefakt**, dieselbe `.deb`-Nutzlast, zwei Läufe:

| Lauf | Ergebnis |
| --- | --- |
| normal | `ok=true`, 51 CSS-Regeln, PNG geschrieben (96 545 Bytes) |
| `ZIMA_VERIFY_CAPTURE_MS=1` | `ok=false`, **51 CSS-Regeln, 4 Navigationsknöpfe, `de-DE`, 1180 px** — kein PNG, `failures: ["screenshot capture did not return within 1 ms — everything else in this report was measured before it"]` |

Die zweite Zeile ist der eigentliche Beleg: die Messwerte sind **da**. Ein Report voller Nullen
wäre der des Wächters gewesen, also der alte Totalausfall unter neuem Namen.

**Positivkontrolle im Test:** die alte, unbegrenzte Fassung (`await capturePage()`) wieder
eingesetzt → der neue Test wird rot, und zwar mit *`no report after 3 s`* — wortwörtlich das
Symptom aus der Produktion.

#### 🔴 Und dann hat die Absicherung selbst die Messung zerstört

Der erste Kaltstart der frisch gebauten **AppImage** lief in genau dieselbe Stelle — und der
Report war trotzdem der des Wächters, mit lauter Nullen:

```
[11:52:51.079] [info]  app.ready {…"forcedX11":true}
[11:53:36.357] [error] startup.verification-timeout {"step":"capturing the screenshot","limitMs":45000}
```

Die Frist für die Aufnahme lag bei 7,5 s und hat **nicht** gegriffen; der Wächter schlug erst nach
45 s an. Beide sind `setTimeout` auf derselben Schleife, also war die Schleife dazwischen
blockiert: der Hauptthread stand rund 43 Sekunden **in** der Aufnahme. Als er weiterlief, waren
beide Zeitgeber fällig, Node führte den früheren zuerst aus — und dieser Weg begann seinen Report
**asynchron** zu schreiben, während der Wächter mit `writeFileSync` schrieb und `app.exit` rief.
Das gemessene Urteil hat das Rennen gegen sein eigenes Sicherheitsnetz verloren.

**Behoben:** Report und Screenshot werden **synchron** geschrieben. Ein synchroner Schreibvorgang
kann von keinem Zeitgeber unterbrochen werden; wer zuerst dort ankommt, schreibt fertig, und der
Wächter wird unmittelbar danach abgeschaltet.

**Positivkontrolle:** der Test hält den Augenblick des `app.exit` fest — was in *dieser* Sekunde
auf der Platte lag — statt am Ende nachzusehen, wenn alle Zusagen längst eingelöst sind. Mit der
alten asynchronen Fassung wird er rot (`cssRuleCount: 0` statt 51), mit der neuen grün. Damit
waren es **fünf** Tests auf dem Wächter, 165 gesamt — der sechste kam eine halbe Stunde später
dazu, siehe unten.

> Die erste Fassung dieses Tests war grün — **auch mit dem alten Verhalten**. Sie wartete das Ende
> des Laufs ab und sah dann eine heile Datei; genau die Annahme („der Prozess wartet höflich"), die
> den Fehler überhaupt erst verdeckt hat. Ein Test, der beide Fassungen besteht, prüft nichts.

#### 🔴 Und die Frist für die Aufnahme hat in genau dem Lauf nicht gegriffen, für den sie gebaut war

Zwei Kaltstarts derselben frisch gebauten AppImage, drei Minuten auseinander:

| Uhrzeit | Ergebnis |
| --- | --- |
| 12:14 | Aufnahme hängt → Wächter-Report nach 90 s, **lauter Nullen** |
| 12:17 | `ok=true`, 51 CSS-Regeln, 4 Navigationsknöpfe, `de-DE`, 1180 px, PNG 89 031 Bytes |

Der zweite Lauf belegt, dass die AppImage startet und sauber verifiziert. Der erste widerlegt einen
Satz, der weiter oben in diesem Dokument stand: „Hängt sie, kostet das **das Bild** und nicht den
Lauf." Die Frist von 15 s hätte 75 Sekunden vor dem Wächter greifen müssen — sie hat es nicht.
`currentStep` stand auf `capturing the screenshot`, die Frist war also **scharf**. Warum ihr
Zeitgeber trotzdem nicht fällig wurde, ist **nicht gemessen** und wird hier nicht erklärt.

**Warum die alte Positivkontrolle das nicht sehen konnte.** `ZIMA_VERIFY_CAPTURE_MS=1` belegt, dass
der Rückfall*weg* funktioniert — bei 1 ms feuert die Frist, **bevor** die Aufnahme überhaupt
loslegt. Ein blockierter Hauptthread wurde damit nie nachgestellt. Die Prüfung war grün und prüfte
eine andere Eigenschaft als die behauptete.

**Behoben, ohne die Ursache zu behaupten:** der Lauf übergibt seine Messwerte an den Wächter
(`record()`), sobald die Untersuchung des Renderers durch ist — also **bevor** irgendetwas kommt,
das hängen kann. Wer danach gewinnt, ist gleichgültig: der Report trägt, was gemessen wurde. Ein
Wächter-Report aus Nullen war nicht nur wertlos, er war **falsch** — `cssRuleCount: 0` liest sich
als „das Stylesheet hat nie geladen" und beschuldigt ein Bauteil, das gearbeitet hat.

**Positivkontrolle im Test:** `record()` stillgelegt → der neue Test wird rot mit
`expected +0 to be 51`, wortwörtlich das Symptom aus dem 12:14-Lauf; die anderen fünf bleiben grün,
der Test deckt also genau diese Eigenschaft und nichts sonst.

**Positivkontrolle am ausgelieferten Artefakt** — der Wächter absichtlich gewinnen lassen, indem
die Gesamtfrist mitten in ein Szenario gelegt wird (also nach der Übergabe; Zieladresse `192.0.2.1`
aus dem Dokumentationsbereich RFC 5737, es wird kein echtes Gerät angefasst):

```
ZIMA_VERIFY_SCENARIO=signin-wrong-password:192.0.2.1 ZIMA_VERIFY_TIMEOUT_MS=3500
[error] startup.verification-timeout {"step":"running scenario signin-wrong-password","limitMs":3500,"cssRuleCount":51}
```

Der geschriebene Report ist der des Wächters — `ok:false`, `failures: ["verification timed out
after 3500 ms while: running scenario signin-wrong-password"]` — und trägt trotzdem
`cssRuleCount: 51`, `navButtons: 4`, `locale: de-DE`, `viewportWidth: 1180`. Die Protokollzeile
nennt die Zahl jetzt selbst mit, damit auf einen Blick zu sehen ist, ob ein Wächter-Report Messwerte
trägt oder wirklich leer ist.

**Sechs Tests** decken den Wächter ab, **166 gesamt**, `npm run verify` grün.

**Nebenbefund, gleicher Weg:** `index.ts` nimmt die Einzelinstanz-Sperre auf Modulebene, also
**bevor** über den X11-Rückfall entschieden wird. Der sterbende Elternprozess hielt sie damit noch,
während sein Nachfolger startete — und ein Nachfolger ohne Sperre ruft `app.quit()` und verschwindet
ohne Fenster. Das Fenster ist klein und war hier nicht die Ursache, aber ein Rennen, dessen einzige
sichtbare Form „es startet nichts" ist, bleibt nicht stehen: die Sperre wird jetzt vor dem `spawn`
zurückgegeben.

### 🟢 Nachgetragen: das installierte Paket, mit Rechten

Am 2026-07-31 mit `sudo` installiert (`dpkg -i`, Ubuntu 24.04) — damit fällt der Punkt, der Phase 3b
offen hielt.

| Geprüft | Ergebnis |
| --- | --- |
| Post-Install-Skript | `zima-linux-client: granted CAP_NET_ADMIN to /opt/ZimaOS Client/resources/zerotier/x64/zerotier-one` |
| Datei-Capability | `cap_net_bind_service,cap_net_admin,cap_net_raw=eip` (`getcap`) |
| Start aus dem Installationspfad | `ok=true`, 51 CSS-Regeln, 4 Navigationsknöpfe, `de-DE`, 1180 px, PNG 89 031 Bytes |
| X11-Rückfall im Paket | `platform.relaunch-on-x11 {"via":"self","execPath":"/opt/ZimaOS Client/zima-linux-client"}` — der Pfad mit Leerzeichen trägt |

**Und die Rechteerteilung wirkt auch wirklich** — `getcap` beschreibt nur die Datei, also wurde der
laufende Prozess befragt, mit exakt dem Aufruf des Clients (`-p<port> -U <home>`):

| Lauf | `NoNewPrivs` | `CapEff` |
| --- | --- | --- |
| A — aus dem Startweg der App | 0 | `0000000000003400` = cap_net_bind_service, cap_net_admin, cap_net_raw |
| B — identisch, unter `setpriv --no-new-privs` | 1 | `0000000000000000` |

Lauf B ist die Gegenprobe und zeigt die Bedingung: `no_new_privs` **des Aufrufers** entwertet die
Datei-Capability. Genau deshalb bevorzugt `daemon.ts` den Weg über `systemd --user`.

> ⚠️ **Korrektur einer zu breiten Aussage.** Im Code stand „der Electron-Hauptprozess läuft mit
> `NoNewPrivs: 1`" — gemessen am 2026-07-30, aber aus einem Editor-Terminal gestartet. Am
> installierten Paket ist es **0**, sowohl über den Desktop-Eintrag (`gio launch`, systemd-Scope
> `app-zima-linux-client-<pid>.scope`) als auch aus einer Shell. Das Flag ist eine Eigenschaft des
> **Aufrufers**, nicht der Anwendung. Der Rückfall „als Kindprozess starten" ist damit kein toter
> Code, und der `systemd --user`-Weg bleibt trotzdem erste Wahl, weil er nicht davon abhängt, wer
> uns gestartet hat.

**Nicht belegt:** dass der Remote-ID-Weg *fachlich* durchläuft (Netzwerk beitreten, Mitglied
werden). Gemessen ist, dass das Binary mit den nötigen Rechten hochkommt — nicht, was es danach
im Netz tut.

### Was an Phase 8 ausdrücklich offen ist

* ~~**rpm, pacman**~~ **gebaut und gestartet** (2026-07-31 abends, siehe Tabelle). **flatpak** ist
  seit 2026-08-09 **aus der Standard-Zielliste genommen** — es ist kein Remote eingerichtet, und
  electron-builder zielt auf die zurückgezogene Runtime `20.08`; solange es in der Liste stand,
  brach `package:linux` daran ab, **bevor** deb/rpm/pacman gebaut waren.
* **arm64** ist seit 2026-08-09 gebaut und installiert, das mitgelieferte ZeroTier läuft dort —
  **der App-Start bleibt unbelegt**, siehe
  [arm64](#-arm64-drei-viertel-belegt-und-das-letzte-viertel-braucht-hardware). Ausgeliefert wird
  arm64 deshalb nicht.
* ~~**Distro-Start-Matrix** (Plan § 11.5)~~ **Erledigt 2026-08-09**: sechs Distributionen, das
  installierte Paket im echten Pfad, Startbeleg je Zeile. Damit ist der frühere Vorbehalt
  („gemessen wurde auf **einer** Maschine") aufgehoben.
* **README und liesmich beschreiben weiterhin den 0.9-Client** (macOS-Abschnitt, alte Screenshots,
  alte Projektstruktur). Angeglichen wurden nur die Paketier-Befehle, weil die nachweislich falsch
  waren (`npm run package:mac` existiert in diesem Zweig nicht). Der Rest gehört zum Release.

## Der Testlauf schrieb ins Log des Nutzers — 123 Zeilen pro Lauf

Stand als „Nebenbefund, nicht behoben" in diesem Dokument. Zuerst gemessen statt geglaubt,
an der echten Datei, um einen Testlauf herum:

```
vor  npx vitest run    7007 Zeilen in ~/.config/zima-linux-client/logs/main.log
nach npx vitest run    7130 Zeilen        → 123 Zeilen aus dem Testlauf
```

Zwei Sorten, und die zweite ist die gefährliche:

* Stapelspuren `log.initialize({ preload }) already called` — jede Testdatei rief beim Import
  `log.initialize()` erneut auf.
* **Echter Programmtext aus einem Fixture:**
  `zima.request {"host":"device.local","path":"/v1/users/login","method":"POST","status":400}`.
  Nichts an dieser Zeile sagt, dass sie aus einem Test stammt. Genau so eine Zeile hatte mich
  schon einmal auf die falsche Fährte geführt.

Ein Log, das Testverkehr trägt, kann die Frage „was hat die Anwendung getan" nicht mehr
beantworten — und dieses Projekt stützt fast jede Aussage auf dieses Log.

### Die Sperre ist baulich, kein `if (process.env.VITEST)`

`logger.ts` setzt beim Import `log.transports.file.level = false` (die Vorgabe von
electron-log ist `'silly'`, also „alles auf die Platte"). Geschrieben wird erst, wenn
`enableFileLogging()` gerufen wird — und das tut **nur** der Hauptprozess, als erste Zeile
seines Rumpfes. Eine Umgebungsvariable abzufragen hieße raten, in welcher Welt man steckt;
so müsste ein Test das Schreiben **absichtlich** einschalten, um ins Benutzerverzeichnis zu
kommen.

Der Aufruf steht **vor** `decidePlatform()`, weil die X11-Entscheidung selbst Beweismaterial
ist. Das Rechte-Nachziehen alter Logdateien (`tightenLogFiles`) ist in denselben Aufruf
gewandert: es muss ohnehin laufen, bevor die erste Zeile dieses Laufs danebenliegt.

### Belege

Am gebauten Artefakt, Kaltstart mit frischem Profil und einer absichtlich world-readable
hinterlegten Altdatei — ohne X11-Flag, der Relaunch findet also statt:

```
[info] logging.tightened {"count":1}                     ← Sweep wirkt von der neuen Stelle
[warn] platform.risky-drm-driver {"driver":"vmwgfx",…}
[warn] platform.relaunch-on-x11 {…"via":"self"…}         ← die Entscheidung steht im File
[info] app.ready {…"forcedX11":true…}                    ← der Nachfolger schreibt weiter
[info] startup.verified {"ok":true,"cssRuleCount":51,…}

ls -l  main.log 600 · zima-client-2026-01-01.log 664 → 600
Report ok=true  css=51  nav=4  locale=de-DE  failures=[]
```

Und die Datei, um die es ging:

```
npm run verify (voller Durchlauf)   main.log 7133 → 7133 Zeilen
```

### Drei Positivkontrollen, drei gezielte Rotfärbungen

Drei Tests, und jeder wurde einzeln zum Anschlagen gebracht, indem die Stelle, die er deckt,
wieder kaputtgemacht wurde:

| Entfernt | Rot wird | Meldung |
| --- | --- | --- |
| `level = false` beim Import | „writes nothing to disk until it is switched on" | `expected [ 'console', 'file' ] to not include 'file'` — und `main.log` wuchs wieder |
| `level = 'info'` in `enableFileLogging` | „writes 0600 once enabled" | `expected '' to contain 'app.ready …'` |
| `writeOptions` (der 0600-Modus) | „gets 0600 from the write itself" | `expected '664' to be '600'` |

Die dritte Zeile ist nachgetragen, und zwar wegen eines Fehlversuchs: die erste Fassung des
0600-Tests blieb **grün**, als ich `writeOptions` entfernte. Gemessen statt weitergegangen —
`enableFileLogging()` legt die Datei über `logger.filePath()` an, und der Sweep direkt danach
chmod't alles, was `*.log` heißt. Die beiden Hälften überlappen sich also auf genau der
Hauptlogdatei, und eine von ihnen lief ungeprüft mit. Der dritte Test benutzt deshalb einen
Namen, den der Sweep nicht fasst — das ist kein Kunstgriff, sondern der Fall, der im Betrieb
zählt: eine Rotation **während** des Laufs erzeugt eine Datei, die kein Start-Sweep je sieht.

> **Nebenbefund am Werkzeug:** Der `ValidateAfterEdit`-Hook meldete für beide Dateien
> `bun build failed … cannot require "child_process"`. Er baut mit **Browser**-Target gegen
> Hauptprozess-Code. Gegenprobe gefahren, bevor ich etwas „repariert" habe: die unveränderte
> `HEAD`-Fassung derselben Datei scheitert identisch (`exit=1`). Ein Falsch-Positiv des
> Prüfwerkzeugs, kein Fehler im Code.

## 🔴 Mein Post-Install-Skript hat das Standardskript nicht ergänzt, sondern ersetzt

Aufgefallen bei einer Nebensache: im `postinst` des fertigen `.deb` stand **nur** unsere
ZeroTier-Rechteerteilung — keine Zeile von dem, was electron-builder sonst dort hinschreibt.

**Ursache, am Werkzeug abgelesen** (`app-builder-lib` 26.15.3, `targets/FpmTarget.js:68`):

```js
afterInstall: await writeConfigFile(…, getResource(this.options.afterInstall, "after-install.tpl"), …)
```

`getResource` liefert die eigene Datei **statt** der Vorlage. Ein `afterInstall` ergänzt nicht, es
verdrängt — und nichts im Bauvorgang sagt das. Am **installierten** Paket dieser Maschine
nachgesehen:

```
/usr/bin/zima-linux-client          fehlt   (die Vorlage legt ihn per update-alternatives an)
/etc/apparmor.d/zima-linux-client   fehlt   (Profil für Ubuntu 24+ nie installiert)
chrome-sandbox                      0755    (nie auf 4755 gehoben)
```

**Warum die letzte Zeile keine Kosmetik ist.** Steht der Namespace-Sandkasten nicht zur Verfügung,
fällt Chromium auf den SUID-Helfer zurück — und **bricht ab**, statt ungeschützt zu laufen.
Erzwungen am installierten Programm mit `--disable-namespace-sandbox`:

```
FATAL sandbox/linux/suid/client/setuid_sandbox_host.cc:166
  "The SUID sandbox helper binary was found, but is not configured correctly. Rather than run
   without sandboxing I'm aborting now. … chrome-sandbox is owned by root and has mode 4755."
→ kein Fenster, kein Report, Exit 133
```

**Warum es hier nie auffiel:** auf dieser Maschine funktionieren unprivilegierte User-Namespaces
(`unshare --user true` gelingt als normaler Nutzer, trotz
`kernel.apparmor_restrict_unprivileged_userns = 1`). Der Rückfallweg lief also nie an. Auf einer
Maschine, auf der sie abgeschaltet sind, ist das **jeder** Start — genau der Fall, der bei einem
fremden Tester eintritt und bei mir nicht. Dieselbe Familie wie „das Entwicklungs-Layout ist nicht
das ausgelieferte", eine Stufe weiter: **meine Maschine ist nicht die des Testers.**

**Behoben:** `build/linux-after-install.sh` enthält jetzt die Standardvorlage **wörtlich** und
danach unseren Block. Kein `set -e` mehr — die Vorlage läuft bewusst ohne, ein stolpernder
`apparmor_parser` darf keine Paketinstallation abbrechen; jeder Fehler wird stattdessen gemeldet,
und das Skript endet auf `exit 0`.

**Der Wächter vergleicht gegen das Original, nicht gegen eine abgeschriebene Liste.** Vier Tests
lesen `node_modules/app-builder-lib/templates/linux/after-install.tpl` zur Laufzeit und verlangen,
dass **jede** Anweisung daraus auch in unserem Skript steht — ändert electron-builder seine
Vorlage, wird das rot, statt dass wir stillschweigend weniger tun als das Standardpaket. Dazu eine
Absicherung gegen den leeren Fall: fehlt die Vorlage oder hat sie weniger als 15 Anweisungen,
scheitert der Test, statt inhaltslos grün zu sein.

**Positivkontrolle:** `chmod 4755` → `chmod 0755` gesetzt (und nachgesehen, dass die Änderung
ankam) → **3 von 4 Tests rot**, darunter wörtlich `stock template lines absent from
build/linux-after-install.sh`. Zurückgesetzt → wieder grün.

Im neu gebauten `.deb` **und** `.rpm` nachgelesen — nicht erschlossen:

```
update-alternatives --install '/usr/bin/zima-linux-client' … '/opt/ZimaOS Client/zima-linux-client'
chmod 4755 '/opt/ZimaOS Client/chrome-sandbox'      (im userns-losen Zweig)
APPARMOR_PROFILE_TARGET='/etc/apparmor.d/zima-linux-client'
setcap cap_net_admin,cap_net_raw,cap_net_bind_service+eip "$BIN"
```

### 🟢 Nachgetragen am selben Abend: das reparierte Paket ist installiert und gemessen

Das Paket wurde mit `sudo apt install ./…_amd64.deb` installiert (auf dieser Maschine gibt es kein
`sudo` ohne Passwort, ich konnte es nicht selbst). Danach nachgesehen — und zwar **welche** Fassung
dort liegt, nicht nur *dass* etwas liegt:

```
/opt/ZimaOS Client/resources/app.asar   65fc8a7f…3087   ← identisch mit dem neuen .deb
/usr/bin/zima-linux-client → /etc/alternatives/… → /opt/ZimaOS Client/zima-linux-client
/etc/apparmor.d/zima-linux-client       261 Bytes, root
/opt/ZimaOS Client/chrome-sandbox       0755
getcap …/zerotier/x64/zerotier-one      cap_net_bind_service,cap_net_admin,cap_net_raw=eip
Start über den bloßen Namen             ok=true  css=51  nav=4  de-DE  failures=[]
```

Damit sind alle drei Verluste zurück. `chrome-sandbox` bleibt bei `0755` — die Vorlage entscheidet
über `4755` anhand des **Installationsrechners**, und hier funktionieren unprivilegierte
Namespaces. Das ist das Verhalten von electron-builder, kein Rest dieses Fehlers.

**Nebenbefund aus demselben Lauf, harmlos aber erklärungsbedürftig:** apt meldet
`N: Der Download wird als root und nicht Sandbox-geschützt durchgeführt, da auf die Datei … durch
den Benutzer »_apt« nicht zugegriffen werden kann. - pkgAcquire::Run (13: Keine Berechtigung)`.
Gemessen: `/home/<benutzer>` steht auf `750`, `_apt` kommt also nicht bis zur Datei; apt lädt sie
dann selbst als root. Es ist eine **Notiz**, kein Abbruch — die Installation lief nachweislich
durch. Steht so in den Tester-Hinweisen (die nicht im Repository liegen), weil jeder
Ubuntu-24.04-Tester sie sehen wird.

**Weiterhin NICHT gemessen:** dasselbe auf einer RPM- oder Arch-Distribution.

## 🟢 Distro-Start-Matrix: sechs von sechs, am ausgelieferten Paket

`scripts/distro-matrix.sh`, gefahren 2026-08-09 gegen die an diesem Tag gebauten Pakete. Jede Zeile
installiert das **echte Artefakt** in einem frischen Container, in den echten Installationspfad
`/opt/ZimaOS Client/` (mit Leerzeichen), und startet es als **gewöhnlicher Benutzer** — mit
**eingeschaltetem** Sandkasten, denn genau den richtet das Post-Install ein. Der Container läuft
dafür mit `--security-opt seccomp=unconfined`; Dockers Standardprofil verbietet die
Namespace-Aufrufe, die Chromiums Sandkasten braucht. Ein `--no-sandbox` hätte jede Zeile grün
gemacht, auch mit kaputtem `chrome-sandbox` — deshalb steht es nur im Kontrolllauf, der greift,
wenn der echte Weg nichts geschrieben hat.

Beleg je Zeile ist der Startbericht der App selbst (`ZIMA_VERIFY_STARTUP`), der die **laufende
Engine** fragt, nicht die Dateien:

| Zeile | Paket | `ok` | CSS-Regeln | Fenster | rohe i18n-Schlüssel | Konsolenfehler |
| --- | --- | --- | --- | --- | --- | --- |
| `ubuntu:22.04` | deb | ✅ | 51 | 1180 px, Seitenleiste | 0 | 0 |
| `ubuntu:24.04` | deb | ✅ | 51 | 1180 px, Seitenleiste | 0 | 0 |
| `debian:12` | deb | ✅ | 51 | 1180 px, Seitenleiste | 0 | 0 |
| `fedora:41` | rpm | ✅ | 51 | 639 px, Pillenleiste | 0 | 0 |
| `archlinux` | pacman | ✅ | 51 | 639 px, Pillenleiste | 0 | 0 |
| `opensuse/tumbleweed` | rpm | ✅ | 51 | 614 px, Pillenleiste | 0 | 0 |

Nebenbei mitbelegt, ohne dass es geplant war: die **responsive Umschaltung**. Die Xvfb-Vorgabe ist
je Distribution verschieden, und beide Layouts sind darüber gelaufen — Seitenleiste mit 4
Navigationsknöpfen bei 1180 px, Pillenleiste mit 8 bei ~620 px. Das ist die Erklärung für die
unterschiedlichen `nav`-Zahlen und kein Befund.

**Der erste Lauf war 1 von 6.** Was dazwischen lag, steht in den drei Abschnitten hier drunter —
alle drei Fehler waren ausschließlich am **ausgelieferten** Paket sichtbar und für jeden Test,
jeden Build und jeden Start aus `dist/linux-unpacked` unsichtbar.

## 🟡 arm64: drei Viertel belegt, und das letzte Viertel braucht Hardware

Gemessen 2026-08-09 unter `qemu-user` (binfmt über `tonistiigi/binfmt --install arm64`), Paket
gebaut mit `electron-builder --linux deb --arm64 -c.directories.output=dist-arm64`.

| Frage | Antwort | Beleg |
| --- | --- | --- |
| Baut ein arm64-Paket? | ja | `zima-linux-client_2.0.0-alpha.1_arm64.deb`, `dpkg -f … Architecture` → `arm64` |
| Trägt es das richtige ZeroTier? | ja, **nur** das arm64 | `dpkg-deb -c` zeigt allein `resources/zerotier/arm64/` |
| Installiert es auf aarch64? | ja | `ldd` am installierten Binary: **0** fehlende Bibliotheken |
| Erteilt das Post-Install dort die Rechte? | ja | `getcap` → `cap_net_bind_service,cap_net_admin,cap_net_raw=eip` |
| Läuft das mitgelieferte `zerotier-one` auf arm64? | **ja, 1.14.2** | siehe unten |
| Startet die **App** auf arm64? | **unbelegt** | qemu-user scheitert an Chromiums `clone` |

### Zwei Fehlbilder, die beide keine waren

**`zerotier-one: Operation not permitted`** — dieselbe Datei hatte Minuten vorher aus dem
Repository `1.14.2` gemeldet. Unterschied: das `setcap` des Post-Installs. Der Kernel reicht
Datei-Capabilities **nicht** durch einen binfmt-Interpreter, und unter qemu ist genau das der
Ausführungsweg. Drei Läufe statt einer Vermutung:

| | Ergebnis |
| --- | --- |
| Original **mit** Capabilities | startet nicht, exit 126 |
| Kopie (Capabilities fallen beim Kopieren weg) | `1.14.2` |
| dasselbe Original nach `setcap -r` | `1.14.2` |

Das Binary ist also arm64-tauglich; die Meldung gehört dem Emulator. Auf echter Hardware gibt es
keinen Interpreter, dort stellt sich die Frage nicht.

**`failed to execvp: /opt/ZimaOS`** — der Pfad abgeschnitten am Leerzeichen, also exakt das Bild
des Relaunch-Fehlers, den dieses Projekt schon einmal hatte. Das wäre die teure Fehldiagnose
gewesen: eine Reparatur an Pfadbehandlung, die nachweislich funktioniert (sechs grüne Zeilen der
x86-Matrix aus genau diesem Pfad). Gegenprobe, dieselbe Nutzlast an zwei Orten im selben Lauf:

```
A) /opt/ZimaOS Client/…   failed to execvp: /opt/ZimaOS
                          FATAL zygote_host_impl_linux.cc:207   exit 133
B) /opt/nospace/…         clone: Invalid argument
                          FATAL zygote_host_impl_linux.cc:207   exit 133
```

Beide sterben an **derselben** Zeile, und B nennt die Ursache mit qemus eigener Fehlermeldung:
die `clone`-Flags von Chromiums Zygote sind unter `qemu-user` nicht nachbildbar. Das Leerzeichen
ist unschuldig.

### Was ausdrücklich NICHT gemessen ist

Ein Startbeweis auf arm64. Er ist über Emulation **nicht zu holen** — nicht „noch nicht", sondern
gar nicht, solange der Zygote am Emulator scheitert. Dafür braucht es eine echte arm64-Maschine.
Bis dahin sagen README und liesmich weiterhin „kein arm64", und es wird auch keines ausgeliefert:
ein Paket, dessen Start niemand gesehen hat, gehört nicht in eine Veröffentlichung.

*Ein weiterer Isolationslauf (`--no-sandbox`, `--no-zygote`) sollte den Zygote noch genauer
einkreisen und ist an einem Off-by-one in meinem eigenen Sondenskript gescheitert — Berichtspfad
und Flags um eine Stelle verschoben. Die drei Läufe sind ungültig und stehen hier nicht als Beleg;
der Schluss oben hängt allein an der A/B-Gegenprobe.*

## 🔴 Derselbe Anpassungspunkt-Fehler, ein Feld weiter: `depends` ersetzte die Standardliste

Gemessen 2026-08-09, erste Zeile der Distro-Matrix, `ubuntu:24.04`, gegen das an diesem Tag frisch
gebaute `.deb`. Die Installation gelang, und dann:

```
/usr/bin/zima-linux-client: error while loading shared libraries: libnspr4.so:
cannot open shared object file: No such file or directory        → app exited 127
```

Kein Fenster, kein Startbericht. Ursache im `package.json`:

```json
"deb": { "depends": ["libcap2-bin"] }
```

`build.<ziel>.depends` **ersetzt** die Standardliste von electron-builder, es ergänzt sie nicht —
dieselbe Familie wie beim `afterInstall` im Abschnitt darüber, ein Feld weiter. Das gebaute Paket
forderte genau eine Bibliothek an und **keine** der neun, die app-builder-lib per Default einträgt
(`out/targets/FpmTarget.js:315`). Am Paket abgelesen, nicht vermutet:

```
$ dpkg-deb -f dist/zima-linux-client_2.0.0-alpha.1_amd64.deb Depends
libcap2-bin
```

`libnspr4` kommt mit `libnss3` — der fehlenden Angabe. **Warum es so lange unsichtbar war:** jeder
Rechner, auf dem wir gebaut und gestartet haben, hatte GTK und NSS längst installiert. Die
fehlende Deklaration kostet dort nichts. Sie kostet auf einer schlanken Installation den Start —
und `apt` warnt nicht, denn das Paket sagt ja, es brauche nichts weiter.

**Behoben:** die Standardliste steht jetzt vollständig in `package.json`, für alle drei Formate,
plus je eine gemessene Ergänzung:

| Ziel | Ergänzung | Warum, gemessen 2026-08-09 |
| --- | --- | --- |
| deb | `libcap2-bin` | `setcap` fehlt auf `ubuntu:24.04`; das Post-Install braucht es |
| rpm | `/usr/sbin/setcap` | Datei-Abhängigkeit, weil das Paket je Distribution anders heißt: `fedora:41` löst sie auf `libcap` auf, `tumbleweed` auf `libcap-progs` — und dort fehlt `setcap` im Basis-Abbild tatsächlich |
| pacman | `libcap` | besitzt `/usr/bin/setcap` auf Arch (`pacman -Qo`) |

### Und dann war auch die Standardliste selbst nicht genug

Mit der wiederhergestellten Liste kam die App **immer noch** nicht hoch, nur mit einem anderen
Namen im Fehler. Statt Fehler für Fehler nachzuziehen, ist die vollständige Lücke gemessen worden:
Paket installieren, dann `ldd` auf das installierte Binary und **alle** `not found` einsammeln.

| Zeile | fehlt nach der Installation |
| --- | --- |
| `ubuntu:22.04` | `libasound.so.2`, `libgbm.so.1` |
| `ubuntu:24.04` | `libasound.so.2` |
| `debian:12` | `libasound.so.2` |
| `opensuse/tumbleweed` | `libasound.so.2`, `libgbm.so.1` |
| `fedora:41` | — (dort zieht `gtk3` beides transitiv nach; deshalb war diese Zeile schon grün) |

Electron 43 braucht beide, electron-builders Standardliste nennt keine von beiden. Nachgetragen:
`libasound2` und `libgbm1` für deb, und für rpm die **Soname-Fähigkeiten**
`libasound.so.2()(64bit)` / `libgbm.so.1()(64bit)` — weil eine einzige rpm-Liste zwei
Distributionen bedienen muss, die die Pakete verschieden nennen (`alsa-lib`/`mesa-libgbm` auf
Fedora, `libasound2`/`libgbm1` auf Tumbleweed). Beide Schreibweisen sind auf beiden Distributionen
als auflösbar gemessen.

### `http-parser` machte das `.pacman`-Paket unbenutzbar

Arch brach in der Matrix schon bei der Installation ab:

```
warning: cannot resolve "http-parser", a dependency of "zima-linux-client"
error: failed to prepare transaction (could not satisfy dependencies)
```

`http-parser` steht in electron-builders Standardliste für pacman und existiert in **keinem**
Arch-Repository mehr (`pacman -Si` und `pacman -Sp` scheitern beide). Das Paket war damit auf
aktuellem Arch schlicht nicht installierbar. Entfernt — und weil der Wächter oben eine Obermenge
verlangt, mit einer **namentlichen** Ausnahme samt Messprotokoll, nicht mit einem Schalter, der die
Regel abschaltet. Ein zweiter Test lässt diese Ausnahme rot werden, sobald electron-builder den
Namen selbst fallen lässt; sie soll ihren Grund nicht überleben. `libappindicator-gtk3` sah zuerst
genauso aus, löst aber über `libappindicator` auf — gegengeprüft und deshalb geblieben.

### 🔴 Der teuerste der drei: ein Paket, das sich sauber installiert und dann stirbt

Nach dem Nachtragen von `libasound2` startete die App auf 22.04, Debian 12, Fedora, Arch und
Tumbleweed — auf **Ubuntu 24.04** dagegen:

```
symbol lookup error: undefined symbol: snd_device_name_get_hint, version ALSA_0.9
→ app exited 127
```

Keine fehlende Bibliothek: die Datei war da, das Symbol nicht. Ursache ist der `time_t`-Übergang.
Auf 24.04 heißt die echte Bibliothek `libasound2t64`, und `libasound2` ist nur noch ein **Name**,
den außerdem `liboss4-salsa-asound2` liefert — eine OSS-Kompatibilitätsschicht. apt hat die
Schicht gewählt; `dpkg -l` nach der Installation zeigte sie, und kein `libasound2t64`. Die Schicht
trägt den Soname und einen Teil der Symbole, `snd_device_name_get_hint` gehört nicht dazu.

**Das ist die unangenehmere Hälfte dieses Fehlerbildes:** eine fehlende Bibliothek fällt bei der
Installation auf, ein falscher Anbieter erst beim Start. `apt` meldet Erfolg.

**Behoben** als Alternative mit der echten Bibliothek zuerst — die Schreibweise überlebt fpm und
steht so im Paket:

```
$ dpkg-deb -f dist/zima-linux-client_2.0.0-alpha.1_amd64.deb Depends
… libsecret-1-0, libasound2t64 | libasound2, libgbm1, libcap2-bin
```

Gemessen nach der Änderung, je Distribution installiert und nachgesehen, **welches** Paket
tatsächlich kam:

| Zeile | gezogen | fehlende Bibliotheken |
| --- | --- | --- |
| `ubuntu:22.04` | `libasound2 1.2.6.1` | 0 |
| `ubuntu:24.04` | `libasound2t64 1.2.11` | 0 |
| `debian:12` | `libasound2 1.2.8` | 0 |

Ein Test hält die Schreibweise **samt Reihenfolge** fest, damit sie niemand später zu `libasound2`
„vereinfacht" — das wäre auf 24.04 genau dieser Absturz.

🔴 **Dreimal an einem Nachmittag hat mein Messgerät „nein" gesagt, wo es die Frage nicht stellen
konnte:** `awk` fehlt im openSUSE-Basisabbild (die Messwerte wurden zu einer Fehlermeldung);
`apt-get install -s libasound2` scheitert auf 24.04, obwohl `libasound2t64` den Namen liefert und
`Depends: libasound2` sauber auflöst — die falsche Operation für die Frage; `dnf install
--assumeno` liefert **immer** einen Fehlercode, weil das Flag die Rückfrage verneint. Jedes Mal sah
es aus wie ein Befund über die Sache. Konsequenz: jede Prüfung, aus deren Fehlschlag etwas
geschlossen wird, läuft einmal gegen einen Fall, der anschlagen **muss**.

**Wächter:** `src/main/app/__tests__/packageDepends.test.ts` liest die Standardliste **zur
Laufzeit** aus `app-builder-lib` und verlangt, dass unsere eine Obermenge ist. Damit wird ein
electron-builder-Update rot, statt still weniger zu deklarieren — genau die Konsequenz, die beim
`afterInstall` schon gezogen wurde. **Positivkontrolle gefahren:** `libnss3` aus `package.json`
entfernt (Sabotage am Ziel geprüft, `grep -c '"libnss3"'` = 0), Test wird rot und **benennt den
fehlenden Namen**; nach Rücknahme wieder grün.

## 🔴 „Das Gerät hat nicht geantwortet" — während das Gerät in 3 ms antwortete

Gemeldet aus dem laufenden Fenster: *„Apps: Gespeicherte Liste · Stand 15:43 — das Gerät hat
gerade nicht geantwortet"*, um 20:06 Uhr.

Das Protokoll nennt den Vorgang genau:

```
20:06:02 … 20:06:44   apps.served-from-cache {"kind":"still-refreshing"}   (20×, alle 2,2 s)
20:06:09/18/27/36/45  zima.request-failed {"path":"/v2/app_management/installed/list",
                                           "ms":8001,"reason":"This operation was aborted"}
```

**Gegenprobe von diesem Rechner, zur selben Zeit, an dieselbe Adresse:**

```
GET /v1/sys/version                    HTTP 401   0,007 s
GET /v1/users/login                    HTTP 401   0,005 s
GET /v2/app_management/installed/list  HTTP 401   0,003 s
```

Das Gerät war also **erreichbar und schnell**. Die Oberfläche behauptete etwas über das Gerät, was
zeitgleich widerlegbar war — dieselbe Familie wie „ein generischer Fehler beschuldigt das fernste
Bauteil", nur diesmal in einem Satz, den ich selbst geschrieben habe.

**Das Verhalten war richtig, die Aussage falsch.** Die Schleife hat um 20:06:45 aufgehört: der
nächste Versuch kam durch, die Liste wurde aktuell, seither keine Zeile mehr. Nach 43 Sekunden
Stocken hat das Gerät geantwortet — dieselbe sporadische Verzögerung des *authentifizierten*
`installed/list`, die schon am Nachmittag gemessen und deren Ursache **nicht** identifiziert wurde.
Genau deshalb bleibt die Wiederholung ohne Obergrenze: eine Aufgabe-Schwelle hätte hier einen
Fehler angezeigt, wo die Anwendung sich gerade erholte. Am Verhalten wurde nichts geändert.

**Geändert wurde der Satz** — von einer Behauptung über das Gerät zu einer Aussage über die
eigene Anfrage: „Stand 15:43 — noch keine Antwort auf die Abfrage, wird weiter versucht."

### 🔴 Und dabei fiel auf: 26 von 28 Sprachen trugen die Hälfte des Satzes nie

`apps.cachedAt` lautete außerhalb von `de_DE` und `en_US` schlicht `Stand: {{time}}` — ohne
jeden Grund für das Datum. Das i18n-Gate meldet für **alle 28** Kataloge 100 % (280/280), weil es
**Schlüssel** zählt. Vollständigkeit ist nicht Gleichwertigkeit; eine Übersetzung kann komplett
sein und **weniger sagen** als die Quelle.

Zwei mechanische Prüfungen dagegen wurden gebaut und **beide wieder verworfen**, weil sie die
falsche Eigenschaft messen:

| Versuch | Ergebnis |
| --- | --- |
| „Quelle hat einen Gedankenstrich-Nebensatz → Übersetzung auch" | **39 Fehlalarme** — viele Sprachen setzen dort einen Doppelpunkt und tragen den Satz vollständig |
| „Übersetzung < 45 % der Quelllänge (CJK < 30 %)" | **62 Fehlalarme** — chinesische Übersetzungen sind legitim 20–30 % so lang |

Beide messen Zeichensetzung bzw. Länge statt Bedeutung. Ein lautes Gate, das man zu ignorieren
lernt, ist schlechter als keins — dieselbe Begründung steht schon im Kopf von `verify-i18n.mjs`
für einen früheren verworfenen Versuch. **Also kein neues Gate.** Die 28 Kataloge sind von Hand
angeglichen; die Lücke bleibt benannt und gehört zur ohnehin offenen muttersprachlichen Prüfung.
Eine *saubere* mechanische Lösung wäre eine Frische-Markierung nach gettext-Art (Quelltext-Hash je
Schlüssel und Katalog) — sie misst „die Quelle hat sich seit der Übersetzung geändert" und nicht
den Text selbst; nicht gebaut.

## 🔴 Die README-Screenshots — und was der erste Lauf beinahe veröffentlicht hätte

`npm run screenshots` (`scripts/screenshots.mjs`) nimmt sieben Bilder im echten Fenster auf,
gegen dasselbe aufgezeichnete Gerät, das auch die E2E-Suite abspielt. Sie liegen in `docs/img/`
und stehen mit Bildunterschriften in README und `liesmich.md`.

**Der Fehler:** Ich hatte geschlossen „läuft gegen ein gewaschenes Fixture, also kann nichts
Privates im Bild sein". Das **erste Bild** zeigte das echte Tailnet des Aufnahme-Rechners —
Name, drei Rechnernamen, drei Adressen. Die Tailscale-Kachel fragt nicht das Gerät, sie fragt den
**lokalen Daemon**. Zweiter Fund auf demselben Bildschirm: die Kachel „Vom alten Client
übernehmen" liest `~/.config` und zeigte drei echte Pfade **samt Benutzername** neben den zuletzt
benutzten Hosts; `--user-data-dir` verlegt Electrons Speicher, nicht das, was die Anwendung liest.

Eine Aufzeichnung belegt die Herkunft dessen, was sie **ersetzt** — nicht die von allem anderen,
das mit ihr auf demselben Bildschirm steht.

**Warum kein Tor es gesehen hat:** das Fixture *war* gewaschen, das Privacy-Gate meldete „clean"
(es überspringt `.png`, siehe `verify-privacy.mjs`, Zeile 94), und die Dateien waren noch nicht
committet. Gefunden hat es ein **Blick auf das Bild**.

**Was jetzt davorsteht — Technik, nicht Vorsatz:**

| Maßnahme | Beleg |
| --- | --- |
| Aufnahmelauf mit eigenem leerem `HOME` und `PATH` ohne `tailscale` | Lauf meldet „removed 2 director(y\|ies) holding a tailscale binary" |
| `scripts/screenshot-guard.mjs` prüft **vor jeder** Aufnahme | schlug beim zweiten Lauf sofort an: „2 address(es) not from the recording (10.x.x.x, 172.x.x.x)" |
| Als **positive** Eigenschaft formuliert (erlaubt ist nur die abgespielte Adresse) | eine Sperrliste privater Werte müsste sie enthalten, um zu wirken |
| Meldet maskiert (`100.x.x.x`, `/home/<user>`) | sonst schreibt der Wächter den Wert in das Protokoll, das er schützen soll |
| 8 Tests, Positivkontrolle gefahren | sabotiert werden 3 rot; die Sabotage war per `grep -c` nachweislich in der Datei |
| PNG-Metadaten von Hand geprüft (das Gate kann es nicht) | nur `IHDR/IDAT/IEND`, kein Textblock; 0 Treffer für `/home/`, Name, Domain, Adressen |

**Und ein zweiter eigener Fehler direkt danach:** ich hatte die geleakten Adressen wörtlich als
Testdaten in den neuen Test übernommen. Das Privacy-Gate hat sie gefangen — jetzt RFC 5737
(`203.0.113.x`, `192.0.2.x`).

**Bewusst im Bild geblieben,** weil es die Wahrheit über den Aufnahme-Rechner ist und in der README
als solche benannt wird: der rote Keyring-Kasten (kein Schlüsselbund; zwei Versuche mit
Wegwerf-Schlüsselbund in eigener D-Bus-Sitzung und `--password-store=gnome-libsecret` blieben bei
`basic_text`) und die flachen Farbkacheln der Fotogalerie (die Aufzeichnung liefert
Platzhalter-Bytes, weil echte Fotos echte wären).

## Fremdbericht Fedora KDE

🟡 alpha.4 als `.rpm` auf echter Hardware — was der Bericht belegt und was nicht.

Am **2026-08-11** hat ein Tester im ZimaSpace-Forum gemeldet, er habe alpha.4 aus dem `.rpm` auf
seiner **Fedora-KDE-Plasma-Desktop-Arbeitsstation** installiert und die App rund 15 Minuten
benutzt. Das ist der erste Bericht von **Fedora auf echter Hardware** — und er ist ein
Forenbeitrag, keine Messung von mir. Was folgt, ist deshalb zweigeteilt.

**Was der Bericht belegt** (aus dem Bildschirmtext, den er zitiert):

| Aussage | Woran sie hängt |
| --- | --- |
| Installation aus dem `.rpm` und Start auf Fedora KDE | er beschreibt 15 Minuten Benutzung; ein nicht startender Client hätte nichts anzuzeigen |
| Der Client war **angemeldet** und hat sein Gerät erreicht | die zweite Meldung ist `forbidden-path` aus `src/main/zima/client.ts:180-182` — sie entsteht nur bei HTTP **400**; ein abgelehnter Token wäre 401 `error.unauthorized` (Zeile 141-142), ein unerreichbares Gerät gar keine Antwort |
| Sein Gerät hat **kein** Photos-Modul, und der Client sagt das statt eine leere Galerie zu zeigen | `photos.libraryMissing` + `libraryMissingHint`, gesetzt aus `deriveCapabilities` (`src/main/zima/capabilities.ts`), wenn die Gateway-Routen keine `/v2/photos` führen — genau der in Plan § 7.3.1 vorgesehene Ordnermodus |

**Was er nicht belegt** und was auch ich nicht gemessen habe: Fedora-Fassung, Sitzungsart (Wayland
oder X11), SELinux-Modus, Schlüsselbund (KDE bringt KWallet, nicht GNOMEs), Verhalten nach einem
Neustart mit gespeicherter Sitzung, arm64. Nichts davon steht im Beitrag, und aus „lief 15
Minuten" folgt keines davon.

### 🔴 Die zweite Meldung ist nach Codelage KEIN erwartetes Verhalten

Im Forum ist sie als „vorbereitet für die kommende Foto-App" beantwortet worden. Für die **erste**
Meldung stimmt das. Für die zweite — `The device rejects this path (HTTP 400)` mit
`path=/v2_1/files/file` — stimmt es nach dem Code **nicht**:

- `capabilities.ts:23-26` sagt ausdrücklich, dass Blättern und Sicherung **nicht** vom
  Photos-Modul abhängen: beide laufen über die Dateien-API. Ein Gerät ohne Modul soll den
  Ordnermodus bekommen — und der ist genau das, was hier abgelehnt wurde.
- Damit sah der Tester im Ordnermodus **keine** Bilder. Das ist kein Vorgriff auf eine kommende
  App, sondern ein nicht funktionierender Reiter.

**Zwei Unterschiede zwischen den beiden Reitern, gemessen im Quelltext** — beide Bildschirme
nehmen denselben Wurzelpfad (`volumes[0].path`), aber:

| | Fotos (`PhotosScreen.tsx:48-53` → `photosHandlers.ts:62`) | Dateien (`FilesScreen.tsx:41-59`) |
| --- | --- | --- |
| `sort` / `direction` | `modified` / `desc` | `name` / `asc` |
| `size` | 300 | 500 |

Daraus folgt **keine** Ursache — es sind die Kandidaten, zwischen denen eine Messung entscheiden
müsste: (a) sein erster Datenträger ist ein Pfad, den `/v2_1/files/file` nicht listet (dann wäre
auch der Dateien-Reiter betroffen), (b) sein Gerät lehnt `sort=modified` oder `size=300` ab (dann
nur der Fotos-Reiter). Der geratene Wurzelpfad `'/'` scheidet aus: die Abfrage ist mit
`enabled: root !== null` gesperrt, das `?? '/'` in Zeile 51 ist toter Code.

**Warum das bis hierher niemandem auffallen konnte — der eigentliche Befund:** der Ordnermodus
ist auf **keinem** Weg gedeckt. Gemessen am 2026-08-11:

| Weg | Deckt er den Ordnermodus? | Beleg |
| --- | --- | --- |
| E2E-Suite und Screenshots | **nein** | das aufgezeichnete Gerät führt `/v2/photos` in seinen Gateway-Routen (`e2e/fixtures/zimaos-session.json`, Zeile 15) — also ist dort immer `hasLibrary === true`, und `grid` läuft mit `enabled: … (folder !== null \|\| !hasLibrary)` gar nicht an; kein Test klickt auf „Zu Ordnern wechseln" |
| Unit-Tests | **nein** | `grep -rln "photosFolderGrid\|PhotosScreen" src --include="*test*"` → 0 Treffer |
| Handlauf Zorin 18 | **nein** | dasselbe: mein Gerät hat das Modul, „Fotos benutzt" heißt dort Bibliotheksmodus |

Das ist die Familie „das Fixture baut eine einfachere Welt": die Testwelt kennt nur Geräte **mit**
Photos-Modul, und genau die andere Sorte hat der Tester. Der erste Mensch, der den Ordnermodus
überhaupt benutzt hat, ist er — und er hat HTTP 400 gesehen.

**Und ein eigener Befund daneben:** die Fehlerzeile nannte den abgelehnten Pfad gar nicht. Der
Kontext war `{ host, path, method }`, und `path` ist der **Endpunkt** (`/v2_1/files/file`), nicht
das angefragte Verzeichnis. Genau die Angabe, die diesen Fall aus der Ferne entscheidbar machen
würde, fehlte in der Meldung.

### 🟢 Zwei Maßnahmen daraus, beide mit Positivkontrolle

**1. Die Fehlermeldung nennt jetzt, worüber sie redet** (`client.ts`, `DIAGNOSTIC_QUERY`). Vier
Abfrageparameter wandern in den Kontext jedes Fehlers und jeder Logzeile: `path` → **`target`**
(umbenannt, weil `path` schon der Endpunkt ist), dazu `sort`, `direction`, `size`. Ausdrücklich
**nicht** die ganze Abfrage — eine Abfrage kann Nutzereingaben tragen, und diese Zeile wird in
Foren vorgelesen.

So sieht sie im **laufenden Fenster** aus, abgelesen am 2026-08-11 bei künstlich abgelehnter
Listung:

```
Das Gerät lehnt diesen Pfad ab (HTTP 400).
server rejected the path · host=127.0.0.1 · path=/v2_1/files/file · method=GET ·
target=/media/ZimaOS-HD · sort=modified · direction=desc · size=300 · status=400
```

Damit wäre der Bericht des Testers in einem Zug entscheidbar gewesen. Gedeckt von 5 Tests
(`src/main/zima/__tests__/client.test.ts`), darunter eine **Gegenkontrolle**: ein Abfrageschlüssel
außerhalb der Liste darf nicht in der Zeile landen — ohne sie wäre „der Kontext ist jetzt reicher"
auch für eine Fassung wahr, die die ganze Abfrage in einen öffentlich zitierten Text kippt.
Positivkontrolle: die Erweiterung entfernt → **4 von 5 rot**, die fünfte (`ohne Abfrage kommt
nichts dazu`) bleibt grün, wie sie soll.

**2. Die Testwelt kennt jetzt beide Gerätesorten.** `POST /__without` im Nachspieler
(`e2e/fake-zimaos.mjs`) hält Gateway-Routen zurück; `fake.without(['/v2/photos'])` liest die
Antwort **zurück**, statt sie anzunehmen, und der Nachspieler wirft, wenn in der Aufnahme gar
nichts zu entfernen war — sonst liefe der Test still gegen das volle Gerät und wäre aus dem
falschen Grund grün. Der neue E2E-Fall („a device without the photos module shows the folder grid,
not an error") prüft: benannter Hinweis **und** Kacheln (>20 von 38 aufgezeichneten Bild-/
Videodateien), keine Pfad-Ablehnung, kein rohes Schlüsselwort, kein kaputtes Bild — und aus dem
eigenen Abschnitt des Zugriffprotokolls: `GET /v2_1/files/file` ja, `/v2/photos` **nie**.

> ⚠️ Was dieser Test **nicht** ist: eine Reproduktion des Fedora-Fehlers. Dessen Ursache ist
> weiter ungemessen. Er sichert die Zusage aus `capabilities.ts` an der Gerätesorte, die in der
> Testwelt fehlte.

Positivkontrolle, gefahren am 2026-08-11: der Nachspieler antwortet auf `sort=modified` mit
HTTP 400 (also die Hypothese (b) von oben nachgestellt) → der neue Test wird **rot** mit
`Expected: > 20 / Received: 0` — genau das Bild, das der Tester beschrieben hat. Danach entfernt
(`grep -c SABOTAGE e2e/fake-zimaos.mjs` → 0) und die Suite wieder 5 von 5 grün.

## 🔴 Zweiter Fremdbericht (PikaOS): ein stummes weißes Fenster und ein „Lädt…", das nie endet

Ein Tester im ZimaSpace-Forum, `editon96`, PikaOS, `.deb`. Vier Punkte, alle vier nachgemessen —
zwei davon waren echte Fehler, und beide treffen **jeden** Nutzer, nicht nur ihn.

### Was er schrieb, und was davon zutrifft

| Sein Punkt | Befund | Beleg |
|---|---|---|
| „It also say I need the Photo mudoul but I dont need them" | Zutreffend, und es war **zweimal** dieselbe Aussage: eine Karte im Fotos-Reiter **und** ein gelber Warnkasten in der Fähigkeitenliste, unter einer Zeile, die dieselbe Tatsache schon nüchtern nennt | `PhotosScreen.tsx:119`, `CapabilityList.tsx:105` |
| „when I try to use an app here it often are only White and dont open the app" | Zutreffend, zwei unabhängige Ursachen — siehe unten | reproduziert, s. u. |
| Fotos-Reiter in „Daten" integrieren | Technisch gar nicht vorgesehen: `SECTIONS` ist eine Konstante, keine Einstellung blendet etwas aus (Grep negativ, Positivkontrolle über `zima.theme`/`zima.locale` positiv) | `app/sections.ts`, `app/App.tsx:24` |
| PikaOS, `.deb` | Kein Problem. PikaOS ist **Debian-SID**-basiert; die Matrix fährt Debian **12** als Neuestes | `debian:sid`-Lauf, exit 0, `libasound2t64` + `libgtk-3-0t64` — die richtigen Implementierungen, nicht die OSS-Attrappe |

### 1. Das App-Fenster hatte überhaupt keinen Fehlerpfad

`appWindow.ts` stand auf `void window.loadURL(url)`: das Promise verworfen, kein Zuhörer, kein
Log, keine Ladeanzeige. Reproduziert gegen das echte Gerät, im ausgelieferten Electron 43.2.0 im
Container, an einer Kachel mit Status `running` und veröffentlichtem Port:

```
3ms      did-start-loading
15ms     did-start-navigation
21111ms  did-fail-load code=-102 ERR_CONNECTION_REFUSED isMainFrame=true
21117ms  loadURL REJECTED  Error: ERR_CONNECTION_REFUSED (-102) loading '…:7860/'
90047ms  document.body.innerText = ""
```

Einundzwanzig Sekunden nichts, danach ein leeres Fenster für immer. Genau sein Wort: *only White*.

Der Umfang stimmt auch: von 16 App-Kacheln des Testgeräts antworten über LAN 14 mit HTTP 200,
eine läuft in den Timeout, eine antwortet 401 — bei 16 Kacheln reicht die eine für „often".

🔴 **Drei Messungen haben den Entwurf bestimmt, und alle drei widersprechen der naheliegenden
Annahme:**

1. **`loadURL` wirft.** Das `void` hat den Bericht weggeworfen, den es schon gab.
2. **`did-fail-load` feuert nicht immer.** `http://192.0.2.1:8080/` (nicht routbar) wurde nach
   16 ms mit `ERR_FAILED (-2)` abgelehnt und feuerte **kein einziges Ereignis**. Ein Zuhörer
   allein hätte diesen Fall für immer stumm gelassen — deshalb sind **beide** Wege verdrahtet
   und gegen Doppelmeldung abgesichert (im Refused-Fall feuern beide).
3. **`did-finish-load` feuert auch nach dem Fehlschlag.** Es taugt nicht als Erfolgssignal und
   wird nicht als eines benutzt.

Neu: eine Verbindungsseite **vor** dem eigentlichen Laden (in der 21-Sekunden-Lücke gibt es kein
Ereignis, an das man eine Anzeige hängen könnte — sie muss vorher da sein), beide Fehlerwege auf
eine Fehlerseite mit URL, Chromium-Grund und Rat, ein Log-Eintrag `app-window.load-failed`.
Bewusst **kein** Zeitgeber, der später eine „dauert zu lange"-Seite einblendet: das Navigieren
würde den laufenden Ladevorgang abbrechen und eine bloß langsame App genau durch das töten, was
sie erklären soll.

Die Texte kommen als Parameter aus dem Renderer, weil der Hauptprozess keine Kataloge hat — eine
fest verdrahtete englische Fehlerseite wäre der einzige Bildschirm dieses Clients, der die
Sprachwahl ignoriert.

**Beleg am Ende, echte Engine, echtes Gerät, deutsche Oberfläche:**

```
POSITIVKONTROLLE (Port 8717, App antwortet):
  [nach 1,5s] "ZimaOS MCP  Enter your API key to access the dashboard. …"   <- Fehlerseite bleibt weg

DER GEMELDETE FALL (Port 7860):
  [nach 1,5s] "Immich hat nicht geantwortet  Die Weboberfläche dieser App konnte nicht geladen
               werden.  http://<gerät>:7860/  Grund: ERR_CONNECTION_REFUSED (-102)  Die App ist
               möglicherweise gestoppt, oder ihr Port ist nicht erreichbar."
```

Vorher: `""` nach 90 Sekunden. Nachher: die vollständige Erklärung nach 1,5 Sekunden.

### 2. Der Leerzustand des Fotos-Reiters war unerreichbar

Genau eine der beiden Abfragen ist immer abgeschaltet: ohne Modul läuft die Bibliothek nie, im
Bibliotheks-Modus nie das Ordnerraster. Die Karte fragte `isPending` — und react-query 5.90, die
Version die dieser Client ausliefert, meldet das für eine **deaktivierte** Abfrage dauerhaft.
Gegen die echte Bibliothek gemessen:

```
DEAKTIVIERT -> status=pending isPending=true  isLoading=false fetchStatus=idle
AKTIV       -> status=success isPending=false isLoading=false      <- Positivkontrolle
```

Folge: „Lädt…" für immer, sobald das Ergebnis leer war, und `photos.noneHere` **in beiden Modi
unerreichbar**. Wer Immich benutzt und kein ZimaOS-Photos-Modul hat, traf eine Karte, die nie
fertig wurde — als weißer Fleck gemeldet. Jetzt `isLoading` (das ist `isPending && isFetching`),
`volumes` mit einbezogen, damit der Reiter nicht „leer" sagt, bevor er weiß, welcher Ordner
gemeint ist.

### 3. Die Modul-Hinweise sind weg — der Zustand bleibt sichtbar

Entschieden am 2026-08-15: **Karte weg, Reiter bleibt.** Das Foto-Backup lebt ausschließlich im
Fotos-Reiter (`BackupPanel`, gerendert aus `PhotosScreen`) und läuft über die Dateien-API, also
**ohne** Modul — den Reiter auszublenden hätte Nutzern ohne Modul ungefragt Backup und
Ordner-Modus genommen. Die Badge „Ordner" bleibt: ein Ordnerraster, das als Bibliothek daherkommt,
wäre der umgekehrte Fehler. Der gelbe Warnkasten in der Fähigkeitenliste fällt ebenfalls weg — die
Liste führt `photoLibrary` schon als Zeile mit „auf diesem Gerät nicht verfügbar"; einen Zustand
zu nennen ist die Aufgabe dieser Liste, ihn zu mahnen nicht.

### Gedeckt von

23 neue Zusicherungen in drei Dateien (`appWindowNotice.test.ts` 12, `appWindowWiring.test.ts` 7,
`PhotosScreen.test.tsx` 4). **Positivkontrolle über alle sieben Reparaturteile**: jede einzeln
zurückgedreht, jedes Mal vorher belegt dass die Sabotage in der Datei ankam — **7 von 7 werden
rot**, danach wiederhergestellt und wieder grün. Der E2E-Fall aus `2915601` wurde auf den neuen
Stand gezogen und selbst gegengeprüft (Zusicherung verfälscht → rot).

Gesamtkette: `npm run verify` exit 0 (Typen, Lint, **315** Tests, Build, i18n, Privacy),
`npx playwright test` 5 von 5.

> ⚠️ Was hier **nicht** belegt ist: dass `editon96` dieselbe Ursache hatte. Gemessen wurde über
> **LAN**; der Versuch über die Remote-Access-Adresse war ungültig, weil dort schon die
> Positivkontrolle (Port 80, die Geräte-UI selbst) in den Timeout lief — diese VM hat die Route
> nicht. Über Remote-Zugang ist damit **nichts** gemessen. Was unabhängig davon gilt: welche
> Ursache auch immer vorliegt, das Fenster sagt sie jetzt, statt weiß zu bleiben.

## 🟢 Neun statt sechs Distributionen — und das Release-Tor erstmals grün

Am 2026-08-15, nach dem PikaOS-Bericht. Die Frage war „welche Distro fehlt noch für ein Release?",
und die ehrliche Antwort lautete: **keine, die rot ist — aber die Zeilen messen den falschen
Jahrgang, und die Pakete sind älter als der Code.**

### Die Matrix hörte bei abgelösten Ausgaben auf

Bis heute fuhr `distro-matrix.sh` Ubuntu 22.04/24.04, Debian 12, Fedora 41, Arch und openSUSE
Tumbleweed. Ubuntu 24.04, Debian 12 und Fedora 41 sind **allesamt abgelöst**; die Matrix belegte
also Distributionen, die niemand mehr neu installiert. Genau in dieser Lücke saß der Fremdbericht:
PikaOS baut auf Debian **SID** auf, und der neueste Debian-Start, den dieses Projekt je gesehen
hatte, war Debian 12.

Neu je eine Zeile für die aktuellste Ausgabe der Familie — Identität nicht angenommen, sondern aus
dem Abbild gelesen:

```
ubuntu:26.04  PRETTY_NAME="Ubuntu 26.04 LTS"   VERSION="26.04 LTS (Resolute Raccoon)"
debian:13     PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
fedora:44     PRETTY_NAME="Fedora Linux 44 (Container Image)"
```

Eine Zeile **je Derivat** (Mint, Pop!_OS, Zorin, PikaOS) wäre der falsche Zuschnitt: sie erben ihre
Bibliotheken von einer Basis. Abgedeckt werden sie, indem die **Basis**-Zeilen aktuell bleiben.

### Das Ergebnis, am neu gebauten Paket

| Zeile | ok | CSS-Regeln | sichtbarer Text | rohe Schlüssel |
| --- | --- | --- | --- | --- |
| ubuntu2204 · ubuntu2404 · **ubuntu2604** | true | 51 | 399 Zeichen | 0 |
| debian12 · **debian13** | true | 51 | 399 Zeichen | 0 |
| fedora41 · **fedora44** | true | 51 | 399 Zeichen | 0 |
| archlinux · opensuse | true | 51 | 399 Zeichen | 0 |

**9 von 9**, Sandkasten an, das installierte Paket im echten Pfad, als gewöhnlicher Benutzer.
`ok=true` allein wäre kein Beleg — genau diese Ampel stand am 2026-08-09 auf einer openSUSE-Zeile
mit **leerem** Bildschirm grün, weil dem Container jede Schriftart fehlte. Deshalb steht die
Spalte „sichtbarer Text" daneben, und deshalb ist der Wortlaut der drei neuen Zeilen nachgesehen
worden statt nur ihre Ampel:

```
ubuntu2604: 'ZIMAOS\nFiles\nPhotos\nApps\nZ\nDevice\n🌐\nEnglish (US)…'
debian13:   'ZIMAOS\nFiles\nPhotos\nApps\nZ\nDevice\n🌐\nEnglish (US)…'
fedora44:   'Passwords cannot be stored securely\n\nThis system provides no keyring…'
```

Was das für die `Depends` heißt: `libasound2` zog auf Ubuntu 24.04 einmal eine OSS-Attrappe statt
der echten Bibliothek — sauber installiert, beim Start tot. Auf Ubuntu 26.04 und Debian 13, den
Basen jenseits des `time_t`-Übergangs, **startet die App**. Das ist die Eigenschaft, um die es
ging; „installiert sich" hätte sie nicht belegt.

> ⚠️ Was hier **nicht** belegt ist: Debian SID selbst. Dort wurde nur die **Installation**
> gemessen (`apt-get install -y /pkg.deb` → exit 0, `dpkg -l` zeigt `libasound2t64` und
> `libgtk-3-0t64`), **kein Start**. PikaOS liegt jenseits von trixie; der Abstand ist jetzt eine
> Ausgabe statt zweier, aufgehoben ist er nicht.

### Das Release-Tor: erstmals 8 von 8

Vorher stand hier monatelang „2 von 8 rot", und zwar zu Recht: die Pakete waren älter als der
Code, den sie enthalten sollten.

```
release gate — 2.0.0-alpha.4, build inputs last changed in 5206d46
  ok  every configured target produced a file (5 files)
  ok  no artefact predates the last build-input commit (all newer than 5206d46)
  ok  artefacts come from one run (spread 6.5 min)
  ok  no uncommitted build input is newer than the packages
  ok  checksum file is present and correct (5 entries verified)
  ok  no document carries a checksum of a file that is not shipped
  ok  build claims name their commit (matches 5206d46)
  ok  filenames carry the package.json version (2.0.0-alpha.4)
release gate: clean
```

`scripts/` zählt nicht als Build-Eingabe, die Erweiterung der Matrix entwertet den Bau also nicht.

### arm64 ist entschieden, nicht offen

Festgelegt am 2026-08-15: arm64 bleibt unveröffentlicht, und es arbeitet auch niemand darauf hin.
Drei der vier Fragen sind beantwortet (baut, installiert, ZeroTier läuft mit seinen Rechten); der
App-Start ist unter `qemu-user` grundsätzlich nicht zu zeigen und bräuchte echte Hardware. In
README und `liesmich.md` steht das jetzt als Entscheidung statt als „bis dahin" — eine offene
Aufgabe, an der niemand arbeitet, liest sich sonst wie ein Rückstand.

### Zwei Messfehler an mir selbst, beide vor dem Ergebnis bemerkt

**1. Ein Glob wurde zum Ziel.** `mv dist/*.deb … dist/*SHA256* 2>/dev/null` — **ohne**
Zielverzeichnis. Bei `mv` ist das letzte Argument das Ziel, also wurde die Prüfsummendatei zum
Ziel, und `2>/dev/null` verschluckte die Verweigerung: der Befehl sah aus, als hätte er
gearbeitet. Passiert ist nichts (`mv` bricht bei mehreren Quellen vor jeder Änderung ab, danach
`sha256sum -c` → 5× OK), bei **einer** Quelle wäre es eine stille Umbenennung gewesen. Konsequenz:
Ziel benennen statt positionieren (`mv -t`), und `2>/dev/null` gehört nie an einen verändernden
Befehl.

**2. Ein Dateiname ist kein fertiger Inhalt.** Die Wartebedingung „fünf Artefakte existieren"
feuerte, während `fpm` den pacman noch schrieb: 8,9 MB statt 96 MB. Wäre die Matrix so gestartet,
hätten neun Zeilen ein abgeschnittenes Archiv vermessen — und der Fehler hätte wie ein
Distro-Problem ausgesehen. Beleg für das Gegenteil: `pgrep` zeigte fpm laufend, `stat` die Datei
wachsend (17 563 648 → 20 267 008). Gewartet wird jetzt auf den **Prozess** und seinen Exit-Code.

## Dritter Fremdbericht (Ubuntu, Client 2.0.1): WebUI-Port 443 ohne HTTPS — der Port ist eine Adresse, kein Protokoll

Ein Tester im Discord, Ubuntu, 2.0.1 (Log: `app.ready {"version":"2.0.1"}`, 106 Zeilen vom
10.–17.09.). Zwei Bilder: die LAN-Kachel `…:443 · os=ZimaOS` mit „The device answered with an
unexpected status", und Remote ID mit „refused · no candidate answered · candidates=1".

**Was das Log sagt, in Reihenfolge:** am 10.09. 17:27–18:45 lief 2.0.1 bei ihm über LAN
(`session.signed-in kind=lan`, Dateien, Apps, Downloads). Um 22:15 meldet die gespeicherte
Adresse (Port 80) `refused`; danach findet der Scan das Gerät wieder, aber `/v1/users/status`
endet mit `fetch failed`; Remote ID tritt bei (`zerotier.joined`) und sondiert die aus der Netzroute
abgeleitete `.1`-Adresse → `fetch failed`. Seine Auskunft: **WebUI-Port auf 443 gestellt, HTTPS aus.**

**Gemessen auf nas-main (v1.7.1), KB §56.7:** ZimaOS hat die Einstellung „WebUI Port", und
`/usr/bin/zimaos` schreibt sie in `/etc/avahi/services/zimaos.service`
(`route/core.updateAvahiServiceFile`). HTTPS-Einschalten dagegen ändert mDNS **nicht** (bleibt
80) und lässt 80 offen. Klartext an einen TLS-Port antwortet der Gateway mit
`400 Client sent an HTTP request to an HTTPS server.` Der Client machte aus `:443` `https://`
(`client.ts:39`) und sprach TLS gegen Klartext (`ERR_SSL_PACKET_LENGTH_TOO_LONG`, lokal
gemessen); der Remote-ID-Weg sondierte fest Port 80.

**Erste Erklärung war falsch — und gemessen:** „HTTPS an" erklärte die Symptome nicht (mDNS
bleibt 80, 80 bleibt offen); der Tester widersprach, die Messung auf nas-main bestätigte ihn.
Memory `feedback-a-port-number-is-not-a-scheme`.

**Entscheidung des Maintainers:** ein geänderter Standardport ist kein Client-Fehler — trotzdem
robust gemacht:

- `tls` / `not-tls` als eigene Fehlerarten (`result.ts`, `probe.ts`), Texte in 28 Locales;
  vorher fielen alle TLS-Codes in `default → internal → "unexpected status"`.
- Das Schema kommt vom Gerät, nicht vom Port (`client.ts`): jeder Port beginnt als HTTP; nur
  Go's 400-Antwort schaltet `host:port` auf HTTPS um, einmal wiederholt, prozessweit gemerkt.
- Remote-ID-Formular mit Feld „WebUI port" (Standard 80) — Vertrag, Handler, Strategie.
- `zima.request-failed` loggt `kind` und den Code statt nur „fetch failed" (14 solcher Zeilen
  in seinem Log, keine sagte, welcher Fehler).

**Belege:** `scheme.test.ts` 8 (Sabotage „443 ⇒ https": 2 rot), `probeTls.test.ts` 3,
`remoteIdPort.test.ts` 8, `remoteIdHandler.test.ts` 1 (Sabotage Handler ohne Port: 1 rot),
`result.test.ts` +6 (Sabotage: 5 rot); Formular in der gebauten App per Playwright bedient
(443 ⇒ Connect aktiv, 70000 ⇒ gesperrt). Nicht end-to-end gegen sein Gerät gemessen.

**Nebenbefunde aus seinem Log, offen:** `/v2_1/files/file … sort=modified size=300 → 400`
(15×) — zweiter Zeuge für Hypothese (b) des Fedora-Berichts; `POST …/unapp/stop → 400` (7×,
158 Bytes) — ungeklärt, braucht ZimaOS-Version und Antwort-Body.

**CI — zum ersten Mal grün (Lauf 35211306023, 2026-09-17, Commit b4ad8e9).** Sie war seit dem
14.08. in sechs Läufen rot, jeder nach 10–15 s, und niemand hatte hineingesehen: `package-lock.json`
lag seit dem 0.9-Erstcommit in `.gitignore`, `setup-node` mit `cache: npm` bricht ohne sie ab.
Dahinter lagen drei weitere Wände, jede erst sichtbar, als die vorige fiel: (1) npm 11.19
(Runner) verweigerte die von npm 11.6 geschriebene Lock — reproduziert mit `npx npm@11.19.0 ci`
in einem leeren Verzeichnis, Lock neu geschrieben, beide Versionen installieren daraus;
(2) `persistence.test.ts` legte die Ausgangsdatei mit `mode: 0o664` an, die umask 022 des
Runners machte 644 daraus — jetzt `chmodSync`; (3) die E2E-Spec las deutsche Sätze und nahm die
Sprache vom Host — der Launch-Helfer setzt sie jetzt selbst (lokal `LANG=C`: 5/5, ohne die
Zeile 3/5). Beide Tests waren einen Monat grün, weil sie auf einer Maschine liefen. Die
Identitätsregel des Privacy-Gates läuft in CI mit „SKIPPED", bis das Secret
`ZIMA_PRIVACY_IDENTITY` gesetzt ist.

**Beim Push gefunden, mitbehoben:** das maschinenweite Publication-Gate sperrte mit 63 BLOCK —
Beispieladressen aus dem LAN-Bereich des Maintainers in 37 Dateien (jetzt aus `192.168.0.0/24`,
das niemandem hier gehört), erfundene Heimatpfade in Tests (pfadgebunden in `.public-data-allow`), und
der Login-Name als Suchmuster **im Privacy-Gate selbst** — der Regeltext verstieß gegen seine
Regel. Die Identitätsmuster liegen jetzt außerhalb des Repos (`scripts/privacy-identity.local`,
git-ignoriert, oder `ZIMA_PRIVACY_IDENTITY`; CI bekommt sie als Secret, ein Fork setzt `none`).
Fehlen sie, ist das Gate **rot** mit Ansage; bei Opt-out steht „SKIPPED" auf der Clean-Zeile.
Kontrollen: Genitivform in getrackter Datei ⇒ 1 finding; ohne Datei ⇒ rc=1; `none` ⇒ WARNING.

## Der Keyring-Balken blieb nach der Antwort stehen — beide Knöpfe ohne sichtbare Wirkung

**Gefunden 2026-09-17 beim Erneuern der README-Screenshots**, nicht durch einen Test. Die sieben
Bilder vom 2026-08-09 trugen alle den roten Balken „Passwords cannot be stored securely" — obwohl
`scripts/screenshots.mjs` vor dem ersten Bild ausdrücklich „Ask every time" klickt. Der Klick war
ein Echo: `readStatus()` (`src/main/secrets/store.ts`) berechnete `plaintextRisk` allein aus dem
Backend, und `KeyringBanner.tsx` blendete allein nach `plaintextRisk`. „Store anyway" schrieb die
Einwilligungsdatei, „Ask every time" löschte sie — am Bild änderte keines von beiden etwas, auf
jedem Rechner ohne Schlüsselbund, dauerhaft. Die README hatte den Balken seit August als „wahr"
begründet, statt zu fragen, warum er nach der Antwort noch da ist.

**Behoben, additiv im Vertrag:** `SecretStoreStatus` trägt jetzt `plaintextConsent` (die Datei,
die „Store anyway" hinterlässt; Lesen wandert nach `store.ts`, weil `credentials.ts` `store.ts`
schon importiert). Der Balken geht bei `plaintextConsent === true` (kommt über den Refetch nach
der Mutation zurück) und nach „Ask every time" für dieses Fenster — beim nächsten Start wird
wieder gefragt, genau was der Knopf verspricht.

**Belegt:** `src/renderer/src/features/settings/__tests__/KeyringBanner.test.tsx`, vier Fälle —
erscheint bei Risiko; bleibt weg bei früherer Einwilligung; geht nach „Store anyway"; geht nach
„Ask every time" bei **unverändertem** Status (der Fall, der die Sitzungs-Erinnerung trägt).
Sabotage (Ausblendezeile entfernt): 3 von 4 rot. Beim ersten Durchgang blieb der Fall „bleibt
weg bei früherer Einwilligung" unter Sabotage **grün** — die Zusicherung lief zwischen Aufruf und
Render; jetzt wartet er auf `getQueryState(...).status === 'success'`. Danach
`npm run build && npm run screenshots`: sieben Bilder ohne Balken, jedes angesehen, Wächter
still (PATH ohne Tailscale, leeres HOME). `npm run verify` rc=0, 360 Tests in 45 Dateien.

**README und liesmich neu geschrieben** (2026-09-17): Release-Verweis auf v2.0.1 und dessen
Asset-Namen (`gh release view v2.0.1`), Testzahl 360/45, i18n 295 Schlüssel (`verify:i18n`),
Remote-ID-Port-Feld und „Ist das dein Gerät?" erwähnt, Distro-Matrix mit Datum und Version
(2.0.0, 2026-08-15) statt als Gegenwart, Screenshots vom selben Tag. 400 → 290 Zeilen; alles,
was nur Erzählung war, steht weiter hier im Statusbericht.

## Vierter Fremdbericht (CachyOS, Client 2.0.1): pacman vergisst beim Upgrade, was es beim Installieren tat

**2026-09-18.** Ein Tester auf CachyOS meldete zweierlei: `sudo pacman -U zima-linux-client-2.0.1.pacman`
„doesn't find packages", und nach gelungener Installation scheiterte Remote ID mit dem Hinweis, die
eigene ZeroTier-Kopie unter `~/.local/lib/…` brauche `CAP_NET_ADMIN`.

**Erster Teil, gemessen am Release-Artefakt** (`gh release download v2.0.1`, `sha256sum -c` OK):
alle 14 `depend`-Einträge lösen auf Arch **und** auf `cachyos/cachyos:latest` auf (`pacman -Sp` je
einzeln; Negativkontrolle `gibtesnicht-xyz` → `target not found`), `pacman -U` rc=0, 0 Fehlerzeilen,
`/usr/bin/zima-linux-client` gesetzt, `chrome-sandbox` 4755, `ldd` ohne „not found". Die einzige
pacman-Ausgabe, die zur Meldung passt, ist `could not find or read package` — die Datei liegt nicht
im Verzeichnis, aus dem das Kommando läuft (reproduziert mit `cd / && pacman -U <dateiname>`).

**Zweiter Teil — ein echter Fehler im Paket, nicht in seiner Maschine.** Das `.INSTALL` des
pacman-Pakets trug `post_install` und `post_remove`, **kein `post_upgrade`**: fpm schreibt die
Funktion nur, wenn es `--after-upgrade` bekommt, und electron-builder reicht nur `--after-install`
und `--after-remove` durch (`FpmTarget.js:152–154`). Ein zweites `pacman -U` über die bestehende
Installation — Reinstall oder das nächste Update — packt `zerotier-one` neu aus (Capabilities sind
nicht Teil des Pakets) und läuft danach **nichts**:

```
1. Install:   getcap …/zerotier/x64/zerotier-one → cap_net_bind_service,cap_net_admin,cap_net_raw=eip   chrome-sandbox 4755
2. pacman -U: getcap → 0 Zeilen                                                                         chrome-sandbox 755
```

Die erste Zeile kostet die Remote-ID-Route, die zweite auf Rechnern ohne unprivilegierte
User-Namespaces **jeden Start** (Chromium bricht ab, Exit 133). Ob der Tester genau das getan hat,
ist nicht messbar — vom Ergebnis hätte es jeder pacman-Nutzer beim Update 2.0.1 → 2.0.2 getroffen.
deb (Ubuntu 24.04, `apt-get install --reinstall`) und rpm (Fedora, `dnf reinstall`) haben die Lücke
nicht: beide führen ihren Post-Install auch beim Reinstall aus, `granted CAP_NET_ADMIN` je einmal im
Log, 4755 bleibt.

**Behoben:** `build/pacman-after-upgrade.sh` mit genau einer Anweisung, `post_install "$@"` — fpm
fügt sie in dieselbe `.INSTALL` ein, in der das makro-substituierte `post_install` steht, die Pfade
bleiben an einer Stelle. Verdrahtet über `build.pacman.fpm: ["--after-upgrade=…"]`. Test in
`afterInstallScript.test.ts` (Sabotage: fpm-Zeile entfernt → rot). Am neu gebauten Paket auf
CachyOS gemessen: Release 2.0.1 → neues Paket (Upgrade-Pfad) und neues → neues (Reinstall) —
jeweils `granted CAP_NET_ADMIN` im Log, `getcap` 1 Zeile, 4755, Symlink da; `pacman -R` räumt
sauber ab. Ausgeliefert wird das erst mit dem nächsten Release; bis dahin hilft dem Tester der in
der App vorgesehene Weg (Knopf „Prepare set-up", dann die angezeigte `sudo setcap`-Zeile).

### Zweiter Fund derselben Familie, gefunden vom neuen Matrix-Schritt: rpm verliert beim Upgrade den Launcher

Die Distro-Matrix installiert seit heute jedes Paket ein zweites Mal (je Zeile mit eigenem
Reinstall-Kommando — `apt-get install` und `dnf install` fassen eine schon installierte Version
sonst gar nicht an, und eine Ablesung danach hätte die Erstinstallation gemessen). Erster Lauf am
2.0.2-Bau: fünf deb-Zeilen und Arch grün; **Fedora 41, Fedora 44 und openSUSE** nach dem Reinstall
ohne Startbeleg. Im Log: `/usr/bin/zima-linux-client: No such file or directory`, mit und ohne
Sandbox — vor dem Reinstall zeigte der Link auf `/etc/alternatives/zima-linux-client`.

Ursache im Scriptlet lesbar (`rpm -qp --scripts`, `postuninstall` Zeile 174–175): die
electron-builder-Vorlage `after-remove.tpl` ruft `update-alternatives --remove` ohne Blick auf
`$1`. rpm führt beim Upgrade das `%post` des **neuen** Pakets vor dem `%postun` des **alten** aus
und übergibt diesem `$1=1` („eine Instanz bleibt"); der Aufruf lief also zuletzt und nahm den
Launcher mit. Bei dpkg ist die Reihenfolge umgekehrt (altes postrm, dann neues postinst), deshalb
dort grün; pacman ruft `post_remove` beim Upgrade gar nicht. Unbemerkt geblieben, weil der
`.desktop`-Eintrag direkt auf `/opt` zeigt — das Menü ging weiter, nur der Name auf PATH fehlte.

**Behoben:** `build/linux-after-remove.sh` — die Vorlage wörtlich, davor ein Wächter: `upgrade`
(dpkg) oder eine ganze Zahl ≥ 1 (rpm) ⇒ `exit 0`; leer, `0`, `remove`, `purge` und pacmans
Versionsstring (`2.0.2-1`, auch `21.0-1`) laufen durch — alle neun Formen von Hand gefahren.
Verdrahtet als `afterRemove` für deb, rpm, pacman; Test verlangt Verdrahtung, jede Zeile der
Vorlage und den Wächter **vor** dem `--remove` (gemessen auf Anweisungszeilen — der erste
Entwurf des Tests fand die Erwähnung im Kopfkommentar). Sabotage (Wächter raus): rot.
Die Matrix liest jetzt auch den Launcher nach dem Reinstall ab.

## Alt-Stand

Der 0.9.23-Code liegt im Tag `v0.9.23` (Commit `ebc7110`). Der Zweig `main` wurde am 2027-01-02
gelöscht, `v2` ist seitdem der Hauptzweig.
Auf `v2` lag bis 2026-10-15 eine Kopie unter `legacy-0.9/` (64 Dateien, per `git mv`). Sie wurde
von keinem Build, Test oder Paket gelesen und ist am 2026-10-15 entfernt worden, zusammen mit
`zima-zerotier.service` und `com.zimaos.zerotier.policy` aus dem Wurzelverzeichnis sowie
`resources/postinst.sh`, `resources/debian-postinst.sh` und `resources/zima-zerotier.service`.
Diese fünf benutzte nur der 0.9-Code; die v2-Pakete nehmen `build/linux-after-install.sh`,
und `extraResources` packt nur `icon.png` und `bin/zerotier/` ein. Vorher geprüft: `git ls-remote origin` zeigt Tag `v0.9.23` = `22ddb3c`
und `main` = `3608a14`.

## Lint: drei `max-lines`-Warnungen aufgelöst (2026-10-16)

`npm run lint` meldete seit Wochen 3 Warnungen (Regel `max-lines`, 300 Zeilen ohne Leer- und
Kommentarzeilen). Jede Datei hatte eine Naht; verschoben ist nur, nichts umgeschrieben:

| vorher | jetzt |
| --- | --- |
| `scripts/verify-release.mjs` (563) | `release-checks.mjs` (9 Prüfungen + Helfer), `release-selftest.mjs`, `verify-release.mjs` (Kontext, Tracker, Hauptlauf) |
| `src/main/app/startupVerification.ts` (327) | `startupProbe.ts` (`PROBE`, `ProbeResult`, `probeFailures`) — reine Logik, ohne Electron |
| `src/renderer/src/features/devices/DeviceScreen.tsx` (326) | `RemoteIdCard.tsx` mit eigenem Zustand, `signInTarget.ts` |

Belege: `npx eslint .` 0 `max-lines`-Treffer; `npm run verify` rc=0 (416 Tests). Selbsttest des
Release-Tors vorher/nachher per `diff` byte-gleich, Sabotage einer ausgelagerten Prüfung → rot.
Neu `RemoteIdCard.test.tsx` (5 Tests) — vorher renderte kein Test diese Karte; zwei Sabotagen
(Kleinschreibung der ID, `kind`-Prüfung) jeweils rot; die zweite blieb zuerst grün, weil der
Gegenfall eine andere Meldung hatte, jetzt gleiche Meldung mit anderem `kind`. Startprüfung im
echten Fenster (`ZIMA_VERIFY_STARTUP`): `ok: true`, 51 CSS-Regeln, Gerätemaske mit „Über
Remote-ID verbinden“ im Screenshot. Nicht gefahren: das `remote-id`-Szenario (braucht eine
echte Remote-ID und tritt einem Netz bei).

Eine Verhaltensänderung: Schließen der Remote-ID-Karte leerte ID und Port, weil die Karte
beim Zuklappen ausgehängt wurde; vorher blieb die Eingabe bis zum nächsten Aufklappen stehen.
**Am selben Tag zurückgenommen** (Entscheidung: das alte Verhalten behalten) — siehe den letzten Abschnitt.

## 🔴 ZimaOS 1.8.0-beta2: Anmeldung tot, Fotos leer — vier Anpassungen (2026-10-08)

Gemessen gegen nas-main (`/etc/os-release`: `ZimaOS v1.8.0-beta2`) über Tailscale, im echten Fenster
(`ZIMA_VERIFY_SCENARIO=tailscale-signin:<adresse>`) und mit `npm run verify:live`. Das
ZimaOS-Wissen dazu steht in `~/dev/ZIMAOS-KNOWLEDGE.md` §74.

| Befund vor der Änderung | Ursache (gemessen) | Änderung |
|---|---|---|
| Anmeldung scheitert nach 30 s mit „Anmeldung erforderlich oder Sitzung abgelaufen.“, kein Request im Log | `refresh_token` ist kein JWT mehr, sondern opak (43 Zeichen base64url, 1 Segment); `decodeClaims` verlangt 3 Segmente | `readRefreshToken` (`src/main/zima/jwt.ts`): JWT mit `iss: refresh` **oder** opak; Access-JWT an Refresh-Stelle bleibt abgelehnt; Ablauf eines opaken Tokens `null` — das Gerät entscheidet |
| Fotos: „0 von 0 indexiert“, Galerie leer bei `total: 106`, Suche gesperrt „nicht verfügbar“ | Stream-Einträge flach mit quellen-relativem Pfad; `/progress` als Aufgabenbaum; Suche antwortet ohne VLM | `galleryPage` liest beide Formen, löst Pfade über `/v2/photos/sources` auf, **meldet unlesbare Einträge laut** statt still 0; `photoTasks.ts` liest den Baum, Suche bereit = `stage:nn` abgeschlossen |
| Vorschauen der Bibliothek und der Suche | `/v2/photos/thumbnail` → 404 | neue Medienart `zima-media://preview/<id:pfad>`: `/v2/photos/preview/<id>_320.webp`, Rückfall alter Thumbnail → Dateien-Thumbnail; ein Host, der sich als alt erweist, wird nicht wieder nach Vorschauen gefragt |
| App-Kachel ohne Namen (`newt`), `Open WebUI` als `open-webui-ollama` | `title.custom = ""` lief durch `??`; der Renderer hatte eine **eigene Kopie** der Titelwahl ohne Rückfall auf `en_US` | `src/shared/appTitle.ts`, von Haupt- und Renderer-Prozess benutzt; `installation.status: completed` gilt wie `finished` |

**Belege nach der Änderung (2026-10-08):**

```
Anmeldung im echten Fenster   ok, 500 ms, gespeichert als <tailnet-adresse>|80|tailscale
Rundgang                      Gerät 15 Karten · Dateien 91 Zeilen, 36 Bilder · Fotos 106 Bilder,
                              0 kaputt · Apps 20 Karten, 15 Icons · 0 Konsolenfehler
Fotosuche „person“            25 Treffer in 9 ms, 25 Vorschauen, 0 kaputt (ZIMA_VERIFY_PHOTO_QUERY)
App-Kacheln ohne Titel        vorher 1, nachher 0
npm run verify:live           31 Proben, 0 nicht sendbar, 0 unerwartete Status
npm test                      393 von 394 — rot nur probeFailures.test.ts (behoben im Nachgang, siehe unten)
type-check · lint · build · build-gate · i18n · privacy   grün (lint: 3 alte max-lines-Warnungen)
npx playwright test           5 von 5 gegen das aufgezeichnete 1.7-Gerät — der Altweg geht weiter
```

Gegenproben: die neuen Tests gegen den alten Code gefahren — Auth 2 rot, Fotos 6 von 9 rot (die drei
grünen prüfen den Altbestand), Titel 3 von 4 rot.

**Nachgang am selben Tag — die drei offenen Punkte untersucht:**

1. **Refresh-Token, der „nach der Rotation gültig blieb“ — mein erster Befund war falsch.** Mit eigener
   Testsitzung gemessen: Ein zweiter Refresh mit dem alten Token liefert bis 25 s **denselben** Nachfolger
   (idempotent), ab 35 s 401 — und danach ist auch der Nachfolger tot (Kontrolle ohne Replay: 200). ZimaOS
   widerruft bei Wiederverwendung die ganze Familie. Daraus ein **echter Client-Fehler**: Die stille
   Erneuerung mitten in der Sitzung (alle ~3 h, `TokenHolder.renewOnce`) behielt den neuen Token nur im
   Speicher; im Schlüsselbund blieb der verbrauchte. Nächster Start → 401, eine zweite laufende Instanz
   verlöre ihre Sitzung mit. Bei der Wiederaufnahme wurde zudem erst nach Identitäts- und ZeroTier-Abfrage
   gespeichert. Behoben: `TokenHolder` meldet jede Erneuerung (`onRenewed`), `session.ts` speichert sofort
   (`persistRefreshToken`, `holderFor`). Test `src/main/__tests__/refreshPersistence.test.ts` — gegen den
   alten Stand 2 von 3 rot. Live: zwei Wiederaufnahmen im Abstand von 50 s, beide 31/31 Proben ok.
2. **`probeFailures.test.ts` rot seit 2026-09-18:** Der Test las `dist/matrix/opensuse.json`, ein
   gitignortes Bauartefakt. Der leere Bericht vom 2026-08-09 existiert nirgends mehr (alle vier Kopien in
   `dist/matrix*` tragen 399 Zeichen Text). Jetzt mit den im Testkopf wörtlich festgehaltenen Werten als
   eingechecktem Fixture; Gegenprobe (Leer-Prüfung im Startwächter abgeschaltet) → 4 rot.
3. **Vorschau-Rückfall bei älterer Firmware:** Kein Gerät unter 1.8 erreichbar (`nas-old` „No route to host“,
   `nas-main`/`nas-test` beta2). Belegt über die 1.7-Aufzeichnung der E2E-Suite: Der Test prüft jetzt kaputte Bilder
   **auf dem Fotos-Bildschirm** (vorher erst auf Apps, wo die Kacheln nicht mehr im DOM sind) und über das
   Serverprotokoll, dass `/v2/photos/thumbnail` bedient wurde (>10 Abrufe). Gegenprobe Altweg sabotiert → 0,
   rot. Nicht gemessen: was ein echtes 1.7-Gerät auf `/v2/photos/preview/…` antwortet — die Kette fällt bei
   jedem Nicht-2xx zurück. Aus dem Code abgeleitet, nicht gemessen: Auf alter Firmware kostet die erste Seite
   bis zu einen Fehlversuch je Kachel, weil die Kacheln parallel laden, bevor der Host als alt vermerkt ist.

```
npm run verify   ✓ rc=0 am Stück — 397 Tests in 49 Dateien, build, build-gate, i18n, privacy
npx playwright test   ✓ 5 von 5
```

## 2026-10-15 — Ordnermodus und Dateilisten: Ursache der Tester-400 gemessen, Paging repariert (ZimaOS v1.8.0 auf Gerät A)

**Hypothese (b) des Fedora-Berichts ist bestätigt.** Der Validator der Datei-API lehnt `sort=modified` ab — gemessen auf Gerät A (v1.8.0)
und Gerät B, jeder Pfad, jede Seitengröße:
`400 {"message":"parameter \"sort\" in query has an error: value is not one of the allowed values [\"date\",\"name\",\"size\",\"format\"]"}`.
Der Fotos-Ordnermodus schickte immer `modified` und scheiterte darum bei jedem Besuch; der Dateien-Reiter nur bei Sortierung „geändert“.
`files.ts` übersetzt jetzt `modified → date` (`API_SORT`). Ob ältere Firmware `modified` annahm, ist unbekannt.

**Die Meldung „Das Gerät lehnt diesen Pfad ab“ war falsch adressiert.** Eine 400 des Validators (`parameter "…" in … has an error`) wird jetzt als
`parameters` gemeldet, mit dem Satz des Geräts als Detail; ein nacktes `invalid path` bleibt `forbidden-path` (Gegenfall-Test).

**`total` ist nicht die Ordnergröße.** Gemessen: `total` = Länge der gelieferten Seite, `all` = Einträge im Ordner (107er-Ordner, Seiten à 40:
total 40/40/27, all 107). Jeder Aufrufer las `total`. Folgen bis heute: Fotos-Ordnermodus max. 300, Dateien-Reiter max. 500, Suche max. 500 je Ordner,
Backup-Abgleich max. 1 000 Dateien im Ziel — der Rest fehlte still, und die Zählzeile sagte „40 von 40“. Jetzt: `DirectoryPage.total = all`,
`listEveryEntry` liest alle Seiten (Backup, Suche), Fotos und Dateien laden per „Weitere laden“ nach; Fotos-Bibliothek ebenso über `next_cursor`.

**Belege:** `npm run verify` 411/411, Build-/i18n-/Privacy-Tor sauber; 9 neue Tests am alten Code rot (Gegenfälle grün). Live im Dev-Client gegen Gerät A:
Bibliothek mit Seitengröße 50 → 50/100/106 von 106, Knopf verschwindet; Ordnermodus `/media/ZimaOS-HD` mit Seitengröße 40 → 3/36/41 von 96, 41 Bilder
am Gerät mit derselben Endungsliste gezählt (Testgrößen danach auf 120/300 zurückgestellt). Dateien-Reiter `/DATA`: „96 von 96“. Nicht live geklickt:
Sortierung „geändert“ im Dateien-Reiter, Backup und Suche (nur Unit-Tests).

**Offen (erledigt 2026-10-16, siehe letzter Abschnitt):** Die Fotos-Ordner-Zählzeile zählt Bilder gegen alle Einträge (Ordner, Nicht-Bilder): „41 von 96“. Ohne Verbindung zeigt Fotos „In diesem
Ordner liegen keine Bilder oder Videos“ statt eines Hinweises auf die fehlende Verbindung — das bleibt so (Entscheidung 2026-10-16).

**Start auf dieser Maschine:** aus einer `systemd-run --user`-Unit bricht Electron ab (`FATAL setuid_sandbox_host`; Kernel: `profile="unprivileged_userns"
… capname="sys_admin"` DENIED). Aus dem VS-Code-Terminal läuft es, weil dort das Profil `snap.code.code` gilt (`ALLOWED`). Der Satz oben „funktioniert
auf dieser Maschine“ gilt also nur für Starts aus diesem Terminal.

## 2026-10-16 — Remote-ID-Karte behält die Eingabe, Fotos-Ordner zählt in einer Einheit

**Remote-ID-Karte.** Seit `5dd8198` wurde die Karte beim Zuklappen ausgehängt und verlor ID und Port. Jetzt bleibt sie
eingehängt und wird mit `hidden` verborgen (`DeviceScreen.tsx`); das Leeren nach erfolgreichem Verbinden bleibt.
Test `DeviceScreenRemoteToggle.test.tsx`: am alten Code rot (`expected '' to be '0123456789abcdef'`), Sabotage
(`hidden` entfernt) macht beide Fälle rot. jsdom prüft nur das Attribut, deshalb im echten Fenster per CDP:
zugeklappt `display: none`, `checkVisibility() = false`, Höhe 0; aufgeklappt Höhe 42; ID und Port nach
Zu-/Aufklappen unverändert.

**Fotos-Ordner-Zählzeile.** Zähler und Nenner hatten verschiedene Einheiten: `shown` = Bilder, `total` = `all` des
Verzeichnisses (Ordner und Nicht-Bilder eingeschlossen). Neuer Schlüssel `photos.folderCountSummary` nennt beide
Größen getrennt — „Bilder und Videos: 41 · 97 von 97 Einträgen gelesen“ — in allen 28 Katalogen (25 davon
`reviewed: false` wie der Rest). Dazu: Enthält die erste Seite keine Bilder, aber es folgen weitere Einträge, steht
nicht mehr „keine Bilder“, sondern die Zählzeile mit „Weitere laden“. Zwei neue Tests, am alten Code rot. Live im
Dev-Client gegen Gerät A (über Tailscale, gespeichertes Token): Ordnermodus `/media/ZimaOS-HD` →
„Bilder und Videos: 41 · 97 von 97 Einträgen gelesen“, kein „keine Bilder“; Bibliothek unverändert
„106 von 106 angezeigt“. Nicht live: der Fall „gelesen < gesamt“ (Ordner mit über 300 Einträgen) — nur Unit-Test.
Ohne Verbindung bleibt „keine Bilder“ (Entscheidung).

**Testerunterlagen.** Die acht Dateien (`TESTER*.md`, `TESTPROTOKOLL.*`, `TEST-PROTOCOL-EN.*`, `START-HIER/HERE.txt`)
stehen auf `2.0.0-alpha.1` und tragen jetzt einen Hinweis „historisch, Stand 2026-08-01“. Sie sind per
`.gitignore` nicht im Repository; die Änderung liegt nur auf der Arbeitsmaschine.

**Pakete:** nicht neu gebaut. `package.json` steht auf 2.0.3; ein Neubau unter dieser Nummer erzeugte Dateien mit
den Namen des veröffentlichten 2.0.3 und anderem Inhalt. Neubau zusammen mit der nächsten Versionsnummer.

**Belege:** `npm run verify` rc=0, 420 Tests in 53 Dateien; `npx eslint .` rc=0.

**Nachtrag, selber Tag — zwei Tore geschärft.**
- *i18n:* Die fünf `apps.window.*`-Texte (Fenster einer App, die nicht antwortet) fehlten in 26 Katalogen und
  erschienen dort auf Englisch; jetzt in allen 28 (25 davon `reviewed: false` wie der Rest). Das Tor meldete das als
  „clean“, weil es Abdeckung nur berichtete. Jetzt ist ein fehlender Schlüssel ein Fehler. Dabei ein zweiter Fehler:
  die Zeile rundete (297/298 → „100%“), und die Kopfzeile zählte „100%“-Zeilen — mit einem fehlenden Schlüssel stand
  dort „28 locale(s) at 100%“. Jetzt abgerundet und aus den Zahlen gezählt. Beleg: Kopie von `fr_FR` ohne
  `apps.window.hint` → altes Tor rc=0 „28 at 100%“; neues Tor rc=1 `FAIL fr_FR: key "apps.window.hint" is missing`,
  Zeile „99%“; zurückgesetzt rc=0. Nicht im Fenster angesehen: die neuen Übersetzungen selbst (das Fenster erscheint
  nur, wenn eine App nicht antwortet).
- *Privacy:* prüft jetzt auch neue, nicht ignorierte Dateien. Beleg: nicht verfolgte Probedatei mit einer
  RFC1918-Adresse → altes Tor rc=0 „clean (245 tracked files checked)“, neues rc=1 mit dem Fund; Datei gelöscht → rc=0.
- `npm run verify` rc=0 (420 Tests), `npx eslint .` rc=0.

## 2026-10-16 — 2.0.4 gebaut: Electron 43.8.0, und das Release-Tor sah Electron nicht

**Version 2.0.4** (`bebb192`), Inhalt seit 2.0.3: vollständige Ordnerlisten (`6dddb1d`), Fotos-Zählzeile und
Remote-ID-Karte (`b5aeca7`), 28 Sprachen vollständig (`1d0a29e`). Noch nicht veröffentlicht.

**Electron 43.7.9 → 43.8.0** (`4156169`). Für 43.7.9 ist keine Electron-Meldung offen: alle 69 Meldungen per
`gh api repos/electron/electron/security-advisories` gelesen, 13 mit einer 43er-Korrektur, keine nach 43.7.9.
43.7.11 und 43.8.0 übernehmen aber „Backported fixes from upstream ANGLE, Chromium, PDFium and V8“ (#54899,
#55032) — Chromium-Lücken erscheinen nicht als Electron-Meldung, die Abwesenheit einer Meldung belegt dort nichts.
Ein erster 2.0.4-Bau mit 43.7.9 ist deshalb verworfen (Ablage siehe Statustabelle).

**`npm audit`:** `--omit=dev` meldet 0 — misst aber Electron nicht, weil Electron eine devDependency ist; eine Zahl,
die die ausgelieferte Laufzeit nicht enthält. Voll: 12 Funde, nach `npm audit fix` ohne Versionssprung 11
(brace-expansion „high“ behoben); alle in Test- und Bauwerkzeugen (vitest/tinypool, sprintf-js über
electron-builder). Am Artefakt geprüft: `asar list` des gebauten Pakets enthält keins der Audit-Pakete
(Positivkontrolle: `i18next`, `electron-updater` sind gelistet). Am 2026-10-17 mit Vitest 5 auf 8 moderate
gesunken (siehe unten); sprintf-js hat keinen Fix außer einem Rückschritt von electron-builder.

**🔴 Release-Tor: Electron war keine Bau-Eingabe.** Gezählt wurden aus `package.json` nur `version`, `main`,
`dependencies`, `build`; `package-lock.json` gar nicht. Der Electron-Sprung galt als „baut nichts neu“ — gemessen:
das Tor nannte `bebb192` als letzte Bau-Eingabe, nicht `4156169`. Jetzt zählen zusätzlich `electron` und
`electron-builder` aus den devDependencies und im Lockfile die Versionen aller ausgelieferten Pakete plus dieser
beiden; Testwerkzeuge weiterhin nicht. Neun neue Selbsttest-Fälle (Electron, electron-builder, Laufzeit-Abhängigkeit
zählen; vitest, `scripts`, verschachteltes Dev-Paket nicht); Sabotage „electron aus der Liste“ → 2 rot, Sabotage
„dev-Kennzeichen ignoriert“ → 1 rot. Danach am echten Repo: `build inputs last changed in 4156169`, 9/9.

## 2026-10-17 — Vitest 5, Matrix behält ihr Log

**Vitest 3.2.4 → 5.0.5.** Der volle `npm audit` sinkt von 11 Funden (2 critical, 9 moderate) auf 8 moderate:
tinypool (critical, Prototype Pollution → RCE) und `@vitest/mocker` sind weg. Übrig ist nur `sprintf-js` in der Kette
electron-builder → app-builder-lib → `@electron/get` → global-agent → roarr — ein Bauwerkzeug, nicht im Paket. Der
einzige angebotene „Fix“ (`--force`) setzt electron-builder von 26.17.0 auf 26.5.0 zurück; nicht genommen.
Unter Vitest 5: `npm run verify` rc=0, 420 Tests in 53 Dateien (wie unter 3.2.4), keine Deprecation-Zeile; die
Konfiguration brauchte keine Änderung. Gegenprobe mit dem neuen Runner: `hidden` aus `DeviceScreen` entfernt →
beide Toggle-Tests rot, zurück → grün.
Release-Tor danach unverändert 9/9 mit `4156169`: Vitest ändert `package.json` und das Lockfile nur in
Testwerkzeugen — der erste echte Gegenfall für die Bau-Eingabe-Regel vom Vortag, und er verlangte korrekt keinen
Neubau.

**Matrix-Log.** `distro-matrix.sh` schreibt jetzt je Zeile `<name>.log` (die volle Ausgabe, weiter auch aufs
Terminal) und `packages.sha256` mit den getesteten Paketen. Probelauf openSUSE in ein Testverzeichnis: 68 Zeilen,
byte-gleich mit der Konsole, 24× „GLX is not present“, ok=true. Damit beantwortet: dieselbe Zeile mit dem
2.0.3-rpm (Electron 43.7.9) zeigt ebenfalls 24 — die Meldungen kommen vom Container, nicht von 2.0.4.

## 2026-10-17 — Release-Notes-Tor: „behoben“ nur für Fehler, die das letzte Release hatte

**Anlass:** Der erste Entwurf der 2.0.4-Notes hatte einen Abschnitt „Remote ID card keeps what you typed“ — ein
Fix (`b5aeca7`) für einen Fehler, den `5dd8198` nach v2.0.3 eingeführt hatte. Kein Release trug ihn; von Hand
gefunden und gestrichen.

**Zwei Mechanismen, die es nicht tun — beide am Anlassfall gemessen:**
- „Ist der Fix-Commit neuer als der letzte Tag?“ — das ist jeder Fix.
- `git blame` auf die Zeilen, die der Fix ersetzt: `b5aeca7` ersetzt `{remoteOpen && (` und `)}`, die wortgleich in
  v2.0.3 standen. Ergebnis „2 of 2 replaced lines were in v2.0.3“ für einen Fehler, den kein Release hatte — der
  Fehler lag nicht in diesen Zeilen, sondern im Verschieben des Zustands in eine aushängende Komponente.

**Was es tut:** `scripts/verify-release-notes.mjs` (`npm run verify:notes -- <notes.md> [--since <tag>] [--until <ref>]`).
Jeder `###`-Abschnitt nennt seine Commits in einem HTML-Kommentar (`fixes:`/`new:`/`none`, optional Pfadpräfixe,
`checked: <wie>` für einen Handbeleg, der wörtlich ausgegeben wird). Für `fixes:` laufen die Tests, die der Fix
hinzufügt, in einem Worktree auf dem letzten Tag. **Alle** grün ⇒ abgelehnt („users never had this fault“); einer
genügt nicht, weil Gegenfall-Tests auf altem Code absichtlich grün sind (gemessen: `6dddb1d` bringt
„passes name and size through unchanged“ mit — die erste Fassung lehnte deshalb einen ausgelieferten Fix ab).
Mindestens ein roter ⇒ „nicht widerlegt“. Nicht ladbar ⇒ unklar, abgelehnt. Kein Test ⇒ abgelehnt. Dazu: Commit
schon im letzten Tag ⇒ abgelehnt; Commit nicht im beschriebenen Release (`--until`) ⇒ abgelehnt.

**Belege:** Selbsttest 18/18, davon drei Endfälle gegen die echte Historie: `b5aeca7` mit Präfix `devices/` wird
abgelehnt (beide Tests auf v2.0.3 grün), `6dddb1d` geht durch (6 von 8 Tests rot), ein Präfix ohne Test lässt den
Fix ohne Regressionstest. Sabotagen: „alle grün = ok“ → 2 rot inkl. Endfall; „jede Herkunft gilt als
ausgeliefert“ (blame-Fassung) → rot. Die veröffentlichten 2.0.4-Notes, nachträglich ausgezeichnet: mit
`--since v2.0.3` sauber; der erste Entwurf → genau der Remote-ID-Abschnitt abgelehnt.

**🔴 Befund an den veröffentlichten 2.0.4-Notes:** mit `--until v2.0.4` zwei Fehler — unter „What else changed“
stehen die Korrektur des Release-Tors (`6f31c85`) und Vitest 5/Matrix-Log (`0dc8f4d`); beide liegen nach dem Tag
(`4156169`), der Release-Quellstand enthält sie nicht. Die Pakete betrifft das nicht (nur Bau-/Prüfwerkzeuge).
Am 2026-10-17 korrigiert (Freigabe 2026-10-17): die drei Punkte stehen jetzt im Abschnitt „On the branch after this
tag“ mit Hinweis „Corrected on 2026-10-17“; der Audit-Satz im Release nennt den Stand des Tags (12 → 11,
brace-expansion 5.0.8 → 5.0.12, aus `4156169` gemessen). Alle Abschnitte tragen jetzt die Commit-Angaben;
der von GitHub zurückgelesene Text besteht `verify:notes --since v2.0.3 --until v2.0.4`.

**Grenze:** Wird neues Verhalten fälschlich als `fixes:` ausgezeichnet, sind seine Tests auf dem alten Tag ebenfalls
rot, und das Tor lässt es durch. Es fängt die Richtung „behoben, aber nie ausgeliefert“, nicht die umgekehrte.

## 2026-10-17 — Offene Messpunkte abgearbeitet: 29. Sprache, Dark Mode Mobile, `npm audit` 0

**29. Sprache (Plan § 14.1).** Gemessen an der Android-App aus `IceWhaleTech/ZimaClient` v2.3.2 (`net.icewhale.zima`
1.6.4, gelesen mit androguard 4.1.4 in einer eigenen venv, die APK nie ausgeführt): 28 Ressourcen-Locales mit
App-Übersetzungen, keine Sprache außerhalb der 28 dieses Clients. Die Rohzahl hätte getäuscht: `sr` hat 944 Strings,
aber 0 App-Schlüssel — gezählt gegen `af`, das nur Bibliotheksstrings trägt. Der Desktop-Client 2.3.2.59 kennt nur
`en_US`/`zh_CN`. Die Herkunft der „29“ bleibt unbelegt; zu übernehmen gibt es nichts. Details in V2-PLAN § 14.1.

**Dark Mode des Mobile-Clients (Plan § 14.4).** Vorhanden: `Theme.Zima` mit `night`-Konfiguration und die Einstellung
„Appearance: Light / Dark / Follow system“. Das einzige `-night`-Verzeichnis der APK (`color-night-v8`) gehört
dem Material-Zeitwähler — ohne die zwei Belege oben hätte das wie „kein Dark Mode“ ausgesehen.

**`npm audit`: 0.** Die letzten 8 moderaten Funde (`sprintf-js`, keine korrigierte Version: `<= 1.1.3`,
`patched=none`) kamen über electron-builder → `@electron/get` 3.1.0 → `global-agent` 3 → `roarr`. `global-agent`
4.1.3 braucht `roarr` nicht mehr; `overrides: { "global-agent": "^4.1.3" }`. `@electron/get` ruft nur
`bootstrap()` auf und nur bei `ELECTRON_GET_USE_PROXY=true`, in `try/catch` — ein Bruch wäre still. Darum die Wirkung
gemessen: `initializeProxy()` mit Proxy auf einem toten Port → HTTPS-Anfrage `ECONNREFUSED 127.0.0.1:9`; ohne
Proxy direkt 200. Release-Tor unverändert 9/9 (`4156169`), `npm run verify` 420 Tests.

**Nicht messbar am 2026-10-17:** Photos auf 1.7.0 und der Vorschau-Rückfall gegen Firmware < 1.8 — erreichbar waren
nur nas-main und nas-test (beide 1.8.0). arm64: keine arm64-Hardware in der Wissensbasis verzeichnet.

## 2026-10-17 — 2.0.5: die Remote-ID-Eingabe überlebt den Umweg über das Anmeldeformular

In 2.0.4 ausgeliefert, gefunden beim Neuaufnehmen des YouTube-Videos: Remote ID eintippen, „Connect via IP
address“, zurück — Feld leer. `DeviceScreen` gibt während einer Anmeldung nur `<SignInForm>` zurück; die seit
`5dd8198` ausgelagerte Karte wurde ausgehängt. `hidden` (`b5aeca7`) deckte nur das Zuklappen. Fix `3b8203c`:
ID und Port wieder in `DeviceScreen`, die Karte bekommt sie als Props. Test „detour through the IP sign-in form“:
rot auf 2.0.4, grün auf v2.0.3 (Worktree) und mit dem Fix; Leeren nach Erfolg neu zugesichert (ohne rot).
Echtes Fenster (Video-Aufnahme gegen das Demo-Gerät): ID nach dem Umweg da. Release-Notes vorab durch
`verify:notes --since v2.0.4`: Fix-Abschnitt „1 of 1 added test(s) red on v2.0.4 — the fault was there“.

## 2026-10-17 — 2.0.6: die drei offenen Produktbefunde vom 08.10. behoben

Nach dem 2.0.5-Release gemessen (Anstoß: „ob sie behoben sind, hat seitdem niemand geprüft“): alle drei Befunde der
Video-Faktenprüfung vom 08.10. standen in 2.0.5 noch. Jetzt:
- **Backup-Fortschritt** (`bac19b8`): `startPhotoBackup` kehrt erst nach dem Lauf zurück, die Statusabfrage pollte nur
  bei bekanntem `scanning/uploading`. Jetzt auch solange der Start läuft. Test rot vorher; echtes Fenster 6 s nach
  Start: „Uploading… 8 of 32“, Balken, Cancel (in 2.0.5: nichts).
- **install.sh englisch** (`6db8bcf`), deutsch bei deutscher Locale (LC_ALL > LC_MESSAGES > LANG). Erster Test des
  Installers (8 Fälle über `ZIMA_TEST_ROOT`), rot vorher. Ungemessen: ob `sudo` auf jeder Distribution `LANG`
  durchreicht — sonst Englisch.
- **README-Matrix-Zeile** auf 2.0.6 / 2026-10-17; dazu zwei README-Sätze, die dem Code widersprachen („side by side“,
  Token „im Schlüsselbund“) (`83d146c`), gefunden von der zweiten Video-Faktenprüfung.
- **electron-updater entfernt** (`cca6e9b`): mitgeliefert, nie geladen. Test rot vorher; im 2.0.6-deb 0 Dateien.
- Weiter offen aus derselben Liste: Backup legt Unterordner flach ab (`backupQueue.ts`, `basename`); Remote ID auf 1.8
  Ende-zu-Ende ungemessen.

**🔴 Zwischenfall beim Bau:** „Version setzen + Altpakete wegräumen“ und der Bau liefen als zwei parallele Aufrufe;
das Pipe-Tor sperrte den ersten, der Bau lief trotzdem als 2.0.5 an und überschrieb in `dist/` das veröffentlichte
2.0.5-AppImage, entfernte deb und tar.gz. Nach ~2 min abgebrochen; aus der zuvor geprüften Release-Kopie
wiederhergestellt (5× OK, Prüfsummendatei gleich der veröffentlichten). Das Release auf GitHub war nie betroffen.

## 2026-10-28 — Remote ID auf ZimaOS 1.8.0 Ende zu Ende: beim ersten Mal scheiterte sie

Gemessen gegen nas-test (ZimaOS v1.8.0; `zerotier-one` und `znet` dort beide `active`, Zima Net synchronisiert
laut `journalctl -u znet` dieselbe ZeroTier-Netz-ID), Szenario `ZIMA_VERIFY_SCENARIO=remote-id:<id>`, jedes Mal
mit frischem `--user-data-dir` (= frische ZeroTier-Identität):

- **2.0.6 (installiertes deb):** rot. `zerotier.joined`, danach im Fenster „network … is REQUESTING_CONFIGURATION
  and announces no route“ — nach ~1 s. Derselbe Klick eine Minute später (Identität bekannt): grün, Anmeldemaske
  nach 1 s, `remote-id.resolved latencyMs=37`. Jede Neuinstallation scheiterte also beim ERSTEN Remote-ID-Versuch.
- **Ursache, gemessen:** frischer Daemon, Beitritt per API, Status alle 0,5 s gelesen: `REQUESTING_CONFIGURATION`
  bis 5,2 s, dann `OK`. `joinNetwork` wartete nur, bis das Netz in der Liste stand, nicht bis der Controller
  antwortet.
- **Fix:** `zerotier/joinWait.ts` — nach dem Erscheinen weiter warten, solange `REQUESTING_CONFIGURATION`
  (höchstens 30 s); jeder andere Status beendet sofort. Test `joinWait.test.ts` (5 Fälle), rot mit dem alten
  Verhalten (3 von 5), grün danach; `npm run verify` grün (436 Tests).
- **Im echten Fenster, abwechselnd, je frische Identität, dieselbe Binärdatei:** neu grün (resolved nach 5,0 s) ·
  2.0.6 rot (40 s Frist) · neu grün (5,3 s). Anmeldemaske erreicht; angemeldet habe ich mich nicht (Passwort).
- **Weg belegt:** die Schnittstelle `zt…` gehört laut `/network` (`portDeviceName`) dem Client-Daemon,
  `ip route get <zt-adresse>` läuft über sie.
- **Beenden:** Fenster per `window.close()` geschlossen → `zima-linux-client-zerotier` von `active` auf `inactive`.
  Nur der Prüfpfad (`ZIMA_VERIFY_STARTUP`, endet mit `app.exit`) lässt den Daemon laufen — `app.exit` löst
  `will-quit` nicht aus.
- Nebenbefund: im Dev-Lauf nimmt der Client `~/.local/lib/zima-linux-client/zerotier/zerotier-one`; der fehlte
  CAP_NET_ADMIN (`getcap` leer), die App sagte das korrekt. Lokal per `setcap` nachgezogen.
- Nicht veröffentlicht: kein Release, kein Push.

**Nachtrag 2026-10-28 (zweite Runde):**
- **Prüfpfade stoppen ZeroTier:** jedes `app.exit` (Startprüfung 2×, Live-Prüfung 4×) ruft vorher `stopDaemonSync()`
  — `app.exit` überspringt `will-quit`, nach jedem Prüflauf war die Unit noch `active`. Quelltext-Test
  `exitStopsZerotier.test.ts` (rot: nannte die 4 Stellen in `liveVerification.ts`), Watchdog-Test für die Reihenfolge
  Stopp → Exit (rot: nur `exit`). Ausnahme genau eine Zeile: X11-Neustart in `resilientPlatform.ts`, vor `whenReady`.
  Erst blockierend gebaut: Stopp dauerte im App-Fall 4,6 s (von Hand 0,4 s; Grund nicht gemessen) und lief in die
  5-s-Frist. Jetzt `systemctl --user --no-block stop`: Rückgabe 9 ms, Status 0, Unit 2 s nach Exit `inactive`.
- **Wartetext beim Beitritt:** „Trete dem Netz des Geräts bei. Beim ersten Mal auf diesem Rechner kann das einige
  Sekunden dauern.“ — in allen 28 Katalogen, nur solange der Beitritt läuft; scrollt sich ins Bild (bei 1180×783 lag
  er erst unter dem Rand). Im echten Fenster (de-DE, frische Identität): sichtbar nach 0,5 s, im Bild, weg mit der
  Anmeldemaske nach 5,5 s.

**Nachtrag 2026-10-28 (dritte Runde) — die Remote ID verlässt den Client nicht mehr:**
- **Log:** `logger.ts` ersetzt jeden genau 16-stelligen Hex-Wert durch `<remote-id:sha256[:8]>` — Felder und
  Fehlertexte, an der letzten Stelle vor jedem Transport. Längere Hex-Werte (Prüfsummen) bleiben. Test rot vorher
  (2 von 3). Echter Lauf mit der ID von nas-test: 0 Treffer in `main.log`, Konsole und `report.json`. In den alten Dateien unter
  `~/.config/zima-linux-client/logs/` standen 73 16-Hex-Werte aus früheren Läufen (korrigiert in Runde 4: nicht
  „73 Zeilen in main.log“, sondern 26 in `main.log` + 47 in den v1-Logs von 2025, je Datei ein einziger Wert).
- **Szenario `remote-id`:** maskiert Feld (`-webkit-text-security`) und Text („network <remote-id> is …“) vor der
  ersten Aufnahme, `observed.screen` zusätzlich auf dieser Seite. 🔴 `capturePage` liefert den LETZTEN fertigen Frame:
  erste Aufnahme nach der Maske zeigte die ID weiter (OCR), die zweite nicht; ohne Aufnahme kam in 10 s kein Frame,
  `invalidate()` half nicht. Daher eine Wegwerf-Aufnahme im Speicher (nie auf Platte) vor der echten.
  OCR-Beleg per CDP an der Platzhalter-ID: Fehlerzeile vorher „network@123456789abcdef…“, nachher
  „network<remote-id>is…“; Feld vorher „0123456789abcdeF“, nachher leer. Prüfläufe: Fehlschlag und Erfolg (echte
  ID), je `remote-id.png` und `report.png` 0 Treffer.

**Nachtrag 2026-10-28 (vierte Runde) — alte Logs einmalig maskiert:**
- `redactLogFiles.ts`: beim Start, VOR der ersten geschriebenen Zeile, dieselbe Maske (`redact.ts`, gemeinsam mit dem
  Logger) über `*.log`/`*.log.<n>` des Log-Ordners — Ersatz per Rename aus einer 0600-Temp-Datei; danach Marker
  `.remote-id-redacted`, bei jedem Fehler kein Marker (nächster Start versucht erneut). Einmalig, weil der Scan hier
  126 MB in 0,8 s las. Tests rot vorher (4 von 6 gegen eine Attrappe; Schutztests per Sabotage rot: ohne `mode` 0664,
  ohne Dateifilter `devices.json` angefasst; Verdrahtung in `enableFileLogging` per Sabotage rot).
- Echter Lauf auf dem Entwicklungsrechner (Dev-Client neu gestartet): `logging.redacted {"count":4}`, danach 0
  16-Hex-Werte in 21 Log-Dateien; jede Datei byte-gleich `redact(Sicherung)` (main.log plus Zeilen des neuen Laufs),
  Modus 600. Sicherung danach gelöscht (enthielt die ID).
- Nicht abgedeckt: Zeilen, die ein ÄLTERER Build nach dem Marker schreibt (Downgrade).

## 2026-10-28 — 2.0.7 veröffentlicht

Inhalt: Remote ID beim ersten Mal (`b175eb2`), Wartetext (`cb47175`), Remote ID nicht mehr im Log (`a5ed5f4`) und
einmalig aus alten Logs entfernt (`5c19196`), Prüfläufe stoppen ZeroTier (`6af7554`), Electron 43.8.4 + zod 4.6.7
(`ffb9225`; `npm audit` vorher 5, davon 4 high, u. a. GHSA-jr5w-w6x2-84p9 an Electron 43.8.0 — nachher 0).
Belege oben in „Pakete“ und „Release“. Notes-Tor: der Remote-ID-Abschnitt steht mit Handbeleg (`checked:`), weil
`joinWait.test.ts` auf v2.0.6 nicht lädt.
- Befund unterwegs: das Release-Tor listete PR #18 („Minor changes“, 2026-10-17) als unbeantwortet — nicht beurteilt.
- Offen aus den Produktbefunden: Backup legt Unterordner flach ab (`backupQueue.ts:220`, `basename`), unverändert.
- Nicht gemessen: Remote-ID-Erstbeitritt mit dem fertigen 2.0.7-Paket (gemessen am Fix-Build `b175eb2`).

## 2026-10-28 — nach 2.0.7: Backup behält die Ordnerstruktur (nicht veröffentlicht)

- **Fehler (offen seit der Video-Faktenprüfung 08.10.):** `scan()` berechnete den Pfad relativ zum gewählten Ordner,
  `start()` nahm nur `basename` — alle Unterordner landeten flach im Ziel; `cam-a/IMG_0001.jpg` und
  `cam-b/IMG_0001.jpg` gleicher Größe: die zweite „schon auf dem Gerät“, obwohl nur die erste es war.
- **Jetzt** (`backupFolders.ts`): Ziel = `<Ziel>/<Unterordner>`; Duplikatabgleich je Zielordner (eine Auflistung je
  Ordner, alle Seiten); fehlende Ordner Ebene für Ebene per `createFolder` ab dem nächsten vorhandenen; scheitert das,
  ist die Datei `failed` mit Ordner im Grund — nie flach hochgeladen. Dateien direkt im gewählten Ordner gehen wie
  bisher ins Ziel selbst (vorhandene Backups bleiben als Duplikate erkannt). Hinweise nennen die Datei mit Unterordner.
- Tests rot vorher (3 von 3, Meldungen zeigen das flache Ziel); Sabotage `targetFolder` → flach: 3 rot; ohne
  Elternkette: 1 rot. `existingIndex` entfernt (kein Aufrufer mehr), sein Seiten-Test (1 200 Einträge, 3 Seiten)
  läuft jetzt gegen `folderIndex`.
- **Am Gerät gemessen (28.10., 21:02, Produktionsbau `2f851de`, echtes Fenster, leeres Profil, nas-test per LAN-IP):**
  Quelle `zima-backup-probe-<zeit>/{top.jpg, cam-a/IMG_0001.jpg, cam-b/IMG_0001.jpg, cam-b/2026/IMG_0001.jpg}`, alle
  777 Byte, Inhalte verschieden. Lauf 1: „4 of 4 · 0 skipped · 0 failed“; Lauf 2: „0 of 4 · 4 skipped“, jeder Hinweis
  mit seinem eigenen Zielordner. Auf der Box (`find` + `sha256sum` per ssh): Ordner `cam-a`, `cam-b`, `cam-b/2026`
  angelegt, alle 4 Prüfsummen gleich den lokalen. Ziel war die Fotobibliothek `/media/ZimaOS-HD`; Testordner danach
  entfernt (0 übrig). Nicht am Gerät gefahren: der alte Bau als Gegenprobe (die Sabotagen oben decken das ab).
- **Roter Testlauf vom Vormittag nachgestellt:** kalter vite-Cache (`node_modules/.vite` entfernt) → grün 1,64 s
  (warm 1,54 s) — nicht die Ursache. Bekannt: Start 15:44:55, 12 s nach `npm install` (Neuschreiben von
  `node_modules`); Ursache weiter ungemessen.
- **ZeroTier-Testmitglieder auf nas-test:** nach dem Zurücksetzen der Remote ID (Rückmeldung 28.10.) hat der Controller nur noch ein Netz
  (angelegt 16:57) mit der Box als einzigem Mitglied — die Testidentitäten sind mit dem alten Netz weg.

## 2026-12-31 — nach 2.0.7: ZeroTier 1.16.2 selbst gebaut, Pakete angehoben (nicht veröffentlicht)

**Anlass:** Rückmeldung eines Nutzers: Verbinden per Remote ID geht vom Mac, nicht vom Linux-Client.

- **Symptom nachgestellt** (ausgeliefertes 2.0.7, Gerät mit ZimaOS v1.8.1, dort `zerotier-one` aus und `znet` an): nach
  32 s „is REQUESTING_CONFIGURATION and announces no route“. Gegenprobe an einem zweiten Gerät (v1.8.1, ZeroTier an):
  Anmeldeformular nach 6,4 s. Ob das Gerät des Nutzers in diesem Zustand ist, ist nicht bekannt.
- Der Linux-Client kann nur ZeroTier. Zima Net ist auf v1.8.1 per `80-znet.preset` ab Werk an; für `zerotier-one` gibt
  es kein Preset, die Unit liegt unter `/usr/local/systemd/system` und wird zur Laufzeit verlinkt.
- **Meldung:** bleibt das Netz bei `REQUESTING_CONFIGURATION`, nennt der Grund jetzt Gerät, ZeroTier und die fehlende
  Zima-Net-Unterstützung (`strategy.ts`, Test vorher rot). Beide geprüften Geräte sind Controller ihres eigenen Netzes
  (Netz-ID beginnt mit ihrer ZeroTier-Adresse).
- **Remote ID stand im Klartext in der Fehlerzeile des Fensters** (auch in 2.0.7; maskiert waren nur die Logs) — genau die
  Zeile, die ein Nutzer in eine Fehlermeldung kopiert. Keine Meldung nennt sie mehr, auch nicht vertippt und nicht im
  API-Pfad (`remoteIdNoAnswer.test.ts` vorher 6 rot, `errorMask.test.ts` 2 rot).
- **ZeroTier 1.14.2 → 1.16.2 plus `CVE-2026-155976.patch`** (`scripts/zerotier/`): der Teilnehmer-Dienst schrieb bei mehr
  als 128 Capabilities/Tags in der Netz-Konfiguration über das Feld hinaus; betroffen 1.6.2 bis 1.16.2, kein Release
  mit Fix. Der Bau verlangt den Grenztest ungepatcht rot (200 von 200) und gepatcht grün (128), je Architektur.
  Patch entfernen, sobald ein Upstream-Release die Prüfung enthält.
- `bin/zerotier/SHA256SUMS` + `bundledBinaries.test.ts`: das ausgelieferte Programm ist das getestete. Zwei getrennte
  Bauten (8 und 20 Jobs) waren je Architektur byte-gleich.
- **Alte Kopie gewann nach einem Update:** `~/.local/lib/zima-linux-client/zerotier/zerotier-one` mit Capability hatte
  Vorrang vor dem Programm im Paket, 1.14.2 wäre also weitergelaufen. `locateBinary` nimmt sie nur noch, wenn sie
  inhaltsgleich mit dem Paket ist (`staleBinary.test.ts`, vorher 2 von 4 rot).
- **Fertiges Paket gemessen** (`.deb`, frischer `ubuntu:24.04`-Container, leeres Profil, Remote ID): Capability gesetzt,
  Formular nach 6,4 s, Anmeldung, Gerät/Dateien/Fotos/Apps ohne Fehlerhinweis.
- **Startfehler im Quellbaum nach dem Anheben der Pakete:** Electron 43.10 lädt sein Programm nicht mehr bei `npm ci`;
  `electron-vite` brach mit „Electron uninstall“ ab. `electron:ensure` läuft jetzt vor `dev`, `start` und `test`.
  Ausgelieferte Pakete betraf das nicht.

## 2026-12-31 — 2.0.8 veröffentlicht

Inhalt: ZeroTier 1.16.2 mit Patch (`2612f73`), Remote ID nicht mehr in Fehlermeldungen (`d91309e`), Meldung nennt ZeroTier
(`b570c85`), Backup mit Unterordnern (`bfcf362`), Electron 43.10.1 (`f9a268c`). Belege oben in „Pakete“ und „Release“.
- `npm audit`: 1 mittel (i18next, GHSA-6jcc-5g8w-32mx, Fix nur mit Hauptversion 27). `addResourceBundle` bekommt nur die
  mitgelieferten Kataloge.
- **CI rot auf `3f03714`, zweiter Lauf auf demselben Commit grün:** Der E2E-Test zählte ein fehlgeschlagenes App-Icon, bevor
  `onError` es durch den Anfangsbuchstaben ersetzt hatte. Lokal 1 von 30 rot; mit Abwarten 60 von 60 grün, ein dauerhaft
  kaputtes Bild macht ihn weiter rot.
- Der Remote-ID-Beitritt ist am Bau mit derselben ZeroTier-Datei gemessen, nicht noch einmal am fertigen 2.0.8-Paket.
- Als Nächstes entschieden: Zima Net im Client, als eigenes Release.
