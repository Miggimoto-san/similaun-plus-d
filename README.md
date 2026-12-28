# Similaun+D

**The next step of Similaun+. Your own AI assistant for writing, translating and pictures, on your computer. Fast. Clear. Local.**

![Similaun+D](docs/social-preview.png)

Similaun+D grew out of the first weeks with Similaun+: what people tried, what they asked about, the feedback I received, and then two weeks of intensive work on speed and quality. It keeps everything that worked (local models, no account, offline after installation, a question before anything goes online) and gives it a quieter, more grown-up look: anthracite, black and gold, panes of glass, and a friendlier clown.

It is free, open source (MIT) and needs no account or subscription. **It installs next to Similaun+**: own program folder, own shortcut, own model, and it reuses the models that are already on your computer.

## ⬇️ Download
**[Download Similaun-Plus-D-Setup.exe](https://github.com/Miggimoto-san/similaun-plus-d/releases/latest/download/Similaun-Plus-D-Setup.exe)** (Windows 10/11, 64 bit, about 0.9 MB; the models are fetched during setup) · checksum: [download/SHA256.txt](download/SHA256.txt) · all files: [latest release](../../releases/latest)

The first version, Similaun+ eternal-0.9, stays available in its own repository [similaun-plus](https://github.com/Miggimoto-san/similaun-plus): [Similaun-Plus-Setup.exe](https://github.com/Miggimoto-san/similaun-plus/raw/main/download/Similaun-Plus-Setup.exe).

[Deutsch](#deutsch) · [Italiano](#italiano) · [Installation guide](INSTALL.md) · [Patch notes (EN/DE/IT)](PATCHNOTES.md) · [Changelog](CHANGELOG.md)

## What's new in D
![Similaun+D: one chat is working, two are waiting, and you go on writing](docs/screenshot.png)

- **Faster, more reliable answers**: before every answer Similaun+D checks how much graphics memory is really free and uses only what fits. A game or video running at the same time no longer slows the model to a crawl. Long texts are read sooner, still below the 80 % limit.
- **Clearer answers**: straight to the point, the length matched to the question, and open about it when the model is not sure.
- **A calmer Setup**: dark anthracite and black, gold accents and glass instead of a rainbow. It should feel reliable and safe, because it is.
- **A friendlier clown**: softer colours, a warm smile, the same high fives.
- **Twelve logo designs**: the logo still turns to jelly when you click it. At every start, and at every third click, it changes its colours: the original rainbow, gold and anthracite, two colours, four colours, greyscale, ice, alpenglow and more.
- **A new logo show**: hold the logo for three seconds and it jumps through its twelve designs like comic dimensions, with a quiet lo-fi beat made on the spot (M mutes it).
- **A cleaner, calmer interface**: rebuilt from scratch with calm surfaces, one gold accent and clear groups. "New chat" at the top, a chat search (Ctrl+K) and chats grouped by day. Four labelled buttons at the bottom: About me, Google, Internet and Settings. Settings is grouped like a phone's settings app. The first page greets you and offers six start cards. Ctrl+N starts a new chat.
- **Buttons under every message**: copy it, change your own message and send it again, or let Similaun+D answer once more. Nothing is lost: the arrows under the last answer lead back to up to five earlier versions of the chat. "Start new chat here" opens a new chat that takes only this one message along.
- **Name your chats**: click the name of the open chat in the list on the left, or the small pen next to any chat, and type a short name of your own. Enter saves it, Esc keeps the old one.
- **Several chats at once**: switch between chats and write in several of them while Similaun+D is working. The requests are answered one after another in the background. The list shows which chat is working, which are waiting and which have a new answer. Drag a waiting chat up or down to change the order. Every chat keeps its own unsent text.
- **Similaun+D Beat, rebuilt**: a short game with the look of a big one. A live-drawn dusk over the mountains with a searchlight, fog and drifting ash, metal-and-glass tiles that glow in six colours and six symbols, sparks and shockwaves on every hit, a grade from S to D at the end. The sound is a retro-futurist analog synth, made on the spot: a low drone and wind, wide detuned pads, a resonant bass, metallic bells, tape echo and a big dark room, and the clown cheers "jippieh!" with his own voice. Play with the mouse, the keys 1 to 6 or Q W E A S D. From combo ×3 the combo display catches fire, and the flame grows with every level up to ×8; each level earns its own Japanese cheer from the clown, from "waai!" to "banzai!". In the last ten seconds a bright bell counts down every second. At most two signals a second and no red light, so it stays safe for people who react to flashing. Music and effects each have their own switch (M switches the music), and Settings › Sounds switches every sound in the app off.
- **The way to SouthRush**: Settings › Fun and Similaun+D Beat now point to [SouthRush](https://github.com/Miggimoto-san/southrush), the free rhythm game from the same maker, and to its [trailers](https://www.youtube.com/@SouthRushGame). The link opens in your normal browser, and Similaun+D asks first, as always.
- **Pictures on every computer that can make them**: if another Similaun+ version already has its picture maker on this computer, Similaun+D finds and uses it, wherever it was installed (also in a folder you chose yourself). Nothing is downloaded twice (about 8 GB saved). If it is moved later, Similaun+D looks again by itself.
- **It repairs itself**: if the text model of Similaun+D is missing in Ollama, the app makes it again in about a second instead of showing an error. A picture maker found in another Similaun+ folder also gets a place in the own folder without using extra disk space, so pictures keep working when the other version is moved or removed (on the same drive). If graphics memory is short, a picture is tried again in smaller portions and, as a last resort, without the graphics card.
- **Settings that fit on smaller screens**: on lower or narrower windows the settings show in two columns and with shorter rows, so every entry is visible without scrolling. "About the author" now sits at the very top, like the account card on a phone, with links to LinkedIn, GitHub, Reddit and YouTube.
- **About me in your language**: the example text comes in the language chosen in Setup, and the About me window now has a small EN · DE · IT choice. It swaps only an untouched example; your own notes are never replaced.
- **Side by side**: Similaun+ and Similaun+D can be installed at the same time. Nothing is downloaded twice.

## Features
- **Write and translate** with DeepSeek-R1, running in Ollama. Long texts are processed in parts; numbers and dates in translations are cross-checked.
- **Files**: reads Word, Excel, PowerPoint, PDF, scans and text files. Exports to Word, PDF, HTML and PowerPoint.
- **Pictures**: describes them (Qwen3-VL), creates and edits them (FLUX.2 klein).
- **Web search** with sources, only after your OK.
- **Google Drive, Gmail drafts and Photos** (optional, with your own Google Cloud project). Similaun+D has no function to send mail.
- **Privacy by design**: local server with a new key at every start, a window without internet access, a permission question and an internet log.
- **System Dashy**: CPU, GPU, memory and temperature at a glance, with a configurable load limit.

The interface is in English; the models answer in the language you write in.

## Requirements
| | Minimum (text only) | Recommended (everything) |
|---|---|---|
| System | Windows 10/11, 64 bit | Windows 11 |
| Memory | 8 GB (small model) | 16–32 GB |
| Graphics | none (slow) | NVIDIA, 8 GB VRAM |
| Download | about 3 GB | about 22 GB (much less if Similaun+ is already installed) |

Developed on one computer (RTX 4070 Laptop 8 GB, Ryzen 9, 32 GB RAM) and tested on a few other Windows PCs. Reports from other hardware are welcome.

## Install in 7 steps
**About 15 to 35 minutes, depending on your internet connection. No account.** The models (3–22 GB) are downloaded once; models that Similaun+ already fetched are reused.

![Install Similaun+D in 7 steps](docs/install-guide-en.png)

1. **Download** [`Similaun-Plus-D-Setup.exe`](https://github.com/Miggimoto-san/similaun-plus-d/releases/latest/download/Similaun-Plus-D-Setup.exe) (from the [latest release](../../releases/latest); a copy is in the folder [download](download/)).
2. **Open** it with a double-click. The file is not signed: if Windows warns, click **More info → Run anyway**. No admin rights needed.
3. **Pick your language:** English, Deutsch or Italiano. Setup tells you right away how long it takes.
4. **Performance:** Setup recognises your computer and preselects the right template. Just click Next.
5. **Parts:** switch on what you need. Web and Google stay off until you allow them.
6. **Install:** accept the licences, click Install. Two progress bars and the time left keep you posted. While you wait, click the clown for high fives.
7. **Start:** Similaun+D opens with a short tour. The first answer takes up to a minute while the model loads. After that you can switch the internet off.

Details: [INSTALL.md](INSTALL.md).

## Build it yourself
`powershell -ExecutionPolicy Bypass -File installer\build-setup.ps1` creates the Setup with the C# compiler that comes with Windows.

## Pitch deck
What Similaun+D is, how to install it and how it works, in 4 slides: [English (PDF)](pitch-deck/Similaun-Plus-D-Pitch-EN.pdf) · [Deutsch (PDF)](pitch-deck/Similaun-Plus-D-Pitch-DE.pdf)

## Films, pictures and icons
Videos in three languages, pictures, banner and the icon, free to use when you talk about the app: [media folder](media/README.md)

## About
A side project from South Tyrol, built together with an AI coding assistant (Claude). Similaun+ was a little winter gift; Similaun+D is what came out of the first experiences and the feedback on it.

**Follow along and send feedback:** [GitHub](https://github.com/Miggimoto-san) · [YouTube](https://www.youtube.com/@SimilaunPlus) · [Reddit](https://www.reddit.com/user/New-Advisor-8001/)

**From the same maker: SouthRush**, a free rhythm run through South Tyrol. [Play in the browser or on your phone](https://miggimoto-san.github.io/southrush/) · [Download for Windows, macOS and Linux](https://github.com/Miggimoto-san/southrush/releases/latest) · [Trailers on YouTube](https://www.youtube.com/@SouthRushGame)

**A spare-time project.** Similaun+D is and will stay a spare-time project. I don't offer active support, but I'm always happy to get feedback for future updates: open an [issue](../../issues).

Licences of downloaded parts: [THIRD-PARTY.md](THIRD-PARTY.md). Provided as is, without warranty. Check important translations and facts yourself.

## Deutsch
Similaun+D ist der nächste Schritt von Similaun+, entstanden aus den ersten Erfahrungen, dem Feedback und zwei Wochen intensiver Arbeit an Tempo und Qualität: eine kleine Windows-App zum Schreiben, Übersetzen und für Bilder, mit lokalen KI-Modellen. Neu sind schnellere, verlässlichere und klarere Antworten (auch wenn nebenher ein Spiel oder Video läuft), ein ruhiges Setup in Anthrazit, Schwarz und Gold mit Glasflächen, ein freundlicherer Clown und ein Logo mit zwölf Farbdesigns. Du kannst in mehreren Chats gleichzeitig schreiben: Die Anfragen werden im Hintergrund der Reihe nach beantwortet, und wartende Chats lassen sich per Ziehen umsortieren. Chats kannst du umbenennen, und unter jeder Nachricht gibt es Knöpfe zum Kopieren, Ändern und erneuten Antworten. Similaun+D wird neben Similaun+ installiert und nutzt vorhandene Modelle mit. Kostenlos, Open Source, nach der Installation ohne Internet nutzbar. Online geht die App nur mit deinem OK. Die Installation dauert je nach Internetverbindung etwa 15 bis 35 Minuten. [Anleitung](INSTALL.md#deutsch) · [7 Schritte als Bild](docs/install-guide-de.png)

Similaun+D ist und bleibt ein Freizeitprojekt. Aktiven Support biete ich nicht an, über Feedback für künftige Updates freue ich mich aber jederzeit.

## Italiano
Similaun+D è il passo successivo di Similaun+, nato dalle prime esperienze, dai feedback e da due settimane di lavoro intenso su velocità e qualità: una piccola app per Windows per scrivere, tradurre e creare immagini con modelli di IA locali. Novità: risposte più rapide, affidabili e chiare (anche con un gioco o un video in contemporanea), un Setup sobrio in antracite, nero e oro con superfici di vetro, un clown più cordiale e un logo con dodici combinazioni di colori. Puoi scrivere in più chat insieme: le richieste ricevono risposta una dopo l'altra in background e le chat in attesa si riordinano trascinandole. Le chat si possono rinominare, e sotto ogni messaggio ci sono i pulsanti per copiarlo, modificarlo o chiedere una nuova risposta. Similaun+D si installa accanto a Similaun+ e riutilizza i modelli già presenti. Gratuita, open source, dopo l'installazione funziona senza internet. Va online solo con il tuo OK. L'installazione dura circa da 15 a 35 minuti, a seconda della connessione. [Guida](INSTALL.md#italiano) · [7 passi in un'immagine](docs/install-guide-it.png)

Similaun+D è e resterà un progetto del tempo libero. Non offro supporto attivo, ma ogni feedback per i prossimi aggiornamenti è sempre benvenuto.

## The name

The Similaun is a peak on the border between South Tyrol and Austria. Near it the Iceman, Oetzi, was found with all his gear: everything he needed, he carried with him. That is the idea behind Similaun+. The D stands for the next step on the same path.
