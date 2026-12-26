# Installation of Similaun+D

[English](#english) · [Deutsch](#deutsch) · [Italiano](#italiano)

## English
1. Plug in the power if it is a laptop, update the NVIDIA driver, keep about 25 GB free for the full installation.
2. Run `Similaun-Plus-D-Setup.exe`. The file is not code-signed, so Windows SmartScreen may warn: **More info → Run anyway**. Do this only if you got the file from this repository (folder `download/` or the release page); compare the SHA-256 in `download/SHA256.txt` with `Get-FileHash .\Similaun-Plus-D-Setup.exe`.
3. Choose the language, pick the template for your computer (the recommended one is preselected: NVIDIA 12 GB+, 8 GB, 4–6 GB, 2 GB or no graphics card), pick the parts, accept the licences, press **Install**. **The installation takes about 15 to 35 minutes, depending on your internet connection.** Two bars show the overall progress and the current step, together with the time left; you can keep using your computer. Ollama is installed silently in the background, without an account or sign-in. If Chrome has to be installed, Windows may ask for permission once.
4. Start Similaun+D from the desktop. A short welcome tour shows the most important places. From now on no internet is needed. The first answer after each start takes up to a minute while the model loads. Under **About me** you will find an example text to fill in. (Chrome and Ollama may still look for their own updates.) You can change the template later in Similaun+D: **Settings → Performance**.

If something stops, run Setup again: finished downloads are kept. Log: `%TEMP%\SimilaunPlusDSetup.log`.
**Uninstall:** Windows Settings → Apps → Similaun+D. Models stay in Ollama. Remove the own model of Similaun+D with `ollama rm similaun-d`. Remove the base models (`ollama rm deepseek-r1:8b qwen3-vl:8b-instruct`) only if Similaun+ is not installed any more, because both versions share them.

**Next to Similaun+:** Similaun+D has its own folder (`SimilaunPlusD`), its own shortcut (Similaun+D), its own entry under Apps and its own model (`similaun-d`). Both can be open at the same time; they share the base models in Ollama, so nothing is downloaded twice.

### Fine-tuning and switches
| Wizard | Switch | Meaning |
|---|---|---|
| Template | `/template=gpu12` `gpu8` `gpu4` `gpu2` `cpu` | Sets the numbers below to fit the graphics card |
| Install folder | `/dir=PATH` | Default `%LOCALAPPDATA%\Programs\SimilaunPlusD` |
| Model size | `/model=1.5b` `8b` `14b` | Larger is better and slower |
| Layers on GPU | `/layers=34` | Lower it if the graphics memory is full |
| Threads | `/threads=8` | Processor threads |
| Load limit | `/limit=80` | 50–100 % |
| Context | `/context=12288` | 8192–16384 tokens |
| Parts | `/noseeing` `/nopictures` `/nodesktop` | Leave parts out |
| Silent | `/quiet` `/lang=de` | No window; you accept the licences by using it |

### Installing on a computer without internet (advanced, less tested)
Put a folder `offline` next to the Setup with: `OllamaSetup.exe`, `chrome_installer.exe` (Google's offline installer under this name), the folder `ollama-models` (a copy of `%USERPROFILE%\.ollama\models` from a computer that has the models), the two `.zip` files and the three model files of the picture program.

### Google (optional)
In Similaun+D press **Google** and follow the steps. You create your own project at Google once; nothing is shared with the author.

## Deutsch
1. Laptops ans Netzteil, NVIDIA-Treiber aktualisieren, für die Vollinstallation etwa 25 GB frei halten.
2. `Similaun-Plus-D-Setup.exe` starten. Die Datei ist nicht signiert, Windows SmartScreen kann warnen: **Weitere Informationen → Trotzdem ausführen**. Nur tun, wenn die Datei aus diesem Repository stammt (Ordner `download/` oder Release-Seite); die Prüfsumme in `download/SHA256.txt` mit `Get-FileHash .\Similaun-Plus-D-Setup.exe` vergleichen.
3. Sprache wählen, die Vorlage für deinen Computer wählen (die empfohlene ist vorausgewählt: NVIDIA 12 GB+, 8 GB, 4–6 GB, 2 GB oder ohne Grafikkarte), Bausteine wählen, Lizenzen akzeptieren, **Installieren**. **Je nach Internetverbindung dauert die Installation etwa 15 bis 35 Minuten.** Zwei Balken zeigen den Gesamtfortschritt und den aktuellen Schritt, dazu die Restzeit; du kannst den Computer weiter benutzen. Ollama wird still im Hintergrund installiert, ohne Konto und ohne Anmeldung. Muss Chrome installiert werden, fragt Windows eventuell einmal um Erlaubnis.
4. Similaun+D vom Desktop starten. Eine kurze Begrüßungstour zeigt die wichtigsten Stellen. Ab jetzt ist kein Internet nötig. Die erste Antwort nach jedem Start dauert bis zu einer Minute, weil das Modell lädt. Unter **About me** steht ein Beispieltext zum Ausfüllen. Die Vorlage lässt sich später in Similaun+D ändern: **Settings → Performance**.

Bricht etwas ab, Setup erneut starten: fertige Downloads bleiben. Protokoll: `%TEMP%\SimilaunPlusDSetup.log`.
**Deinstallieren:** Windows-Einstellungen → Apps → Similaun+D. Das eigene Modell entfernst du mit `ollama rm similaun-d`; die Basismodelle nur, wenn Similaun+ nicht mehr installiert ist, denn beide Versionen teilen sie.

**Neben Similaun+:** Similaun+D hat einen eigenen Ordner, eine eigene Verknüpfung, einen eigenen Eintrag unter Apps und ein eigenes Modell. Beide Versionen können gleichzeitig installiert sein und teilen die Basismodelle, es wird also nichts doppelt heruntergeladen.

## Italiano
1. Se è un portatile, collegalo alla corrente, aggiorna il driver NVIDIA, lascia liberi circa 25 GB per l'installazione completa.
2. Avvia `Similaun-Plus-D-Setup.exe`. Il file non è firmato, quindi SmartScreen può avvisare: **Ulteriori informazioni → Esegui comunque**. Fallo solo se il file viene da questo repository (cartella `download/` o pagina delle release); confronta l'impronta SHA-256 in `download/SHA256.txt` con `Get-FileHash .\Similaun-Plus-D-Setup.exe`.
3. Scegli la lingua, il modello adatto al tuo computer (quello consigliato è già selezionato: NVIDIA 12 GB+, 8 GB, 4–6 GB, 2 GB o senza scheda grafica), seleziona i componenti, accetta le licenze, premi **Installa**. **A seconda della connessione internet, l'installazione dura circa da 15 a 35 minuti.** Due barre mostrano l'avanzamento totale e il passo attuale, con il tempo rimanente; puoi continuare a usare il computer. Ollama si installa in silenzio, senza account né accesso. Se va installato Chrome, Windows può chiedere una volta il permesso.
4. Avvia Similaun+D dal desktop. Un breve tour di benvenuto mostra i punti principali. Da ora non serve internet. La prima risposta dopo ogni avvio richiede fino a un minuto, perché il modello si carica. In **About me** trovi un testo di esempio da compilare. Il modello si può cambiare più tardi in Similaun+D: **Settings → Performance**.

Se qualcosa si interrompe, riavvia il Setup: i download completati restano. Registro: `%TEMP%\SimilaunPlusDSetup.log`.
**Disinstallazione:** Impostazioni di Windows → App → Similaun+D. Il modello proprio si rimuove con `ollama rm similaun-d`; i modelli di base solo se Similaun+ non è più installato, perché le due versioni li condividono.

**Accanto a Similaun+:** Similaun+D ha una cartella, un collegamento, una voce in App e un modello propri. Le due versioni possono essere installate insieme e condividono i modelli di base: niente viene scaricato due volte.
