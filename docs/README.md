# Sito web Futura Sub Dive Team

Sito statico multipagina (HTML, CSS e JavaScript, senza framework) pronto per GitHub Pages.

## Struttura

```
index.html                 Home
chi-siamo.html             Storia, valori, FIAS
eventi.html                Calendario, filtri, archivio storico
evento-ghiacci-2027.html   Pagina dell'evento sotto i ghiacci
corsi.html                 Corsi (letti da data/corsi.json)
piscina.html               Orari piscina e Aquagym (data/orari.json)
gite.html                  Gite e viaggi (eventi con categoria Gita o Viaggio)
foto-video.html            Galleria con lightbox (data/galleria.json)
servizi-soci.html          Area servizi soci
contatti.html              Recapiti e modulo contatti
diventa-socio.html         Modulo di adesione
privacy.html, cookie.html  Testi legali (da verificare)
404.html                   Pagina di errore
assets/css/style.css       Stile e colori
assets/js/main.js          Menu, header/footer, calendario, galleria, moduli
assets/img/                Logo, locandina, foto principale
assets/img/gallery/        Foto della galleria
data/*.json                Contenuti modificabili
```

Header e footer sono scritti una sola volta in `assets/js/main.js` e compaiono in tutte le pagine.

## Pubblicare su GitHub Pages

1. Crea un account su https://github.com (gratuito) e accedi.
2. Clicca **New repository**, nome per esempio `futurasub`, visibilità **Public**, poi **Create repository**.
3. Nella pagina del repository clicca **uploading an existing file** e trascina **il contenuto** della cartella del sito (non la cartella stessa: `index.html` deve stare in primo piano). Clicca **Commit changes**.
4. Vai in **Settings → Pages**. In *Build and deployment* scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, poi **Save**.
5. Dopo un paio di minuti il sito è online su `https://TUONOME.github.io/futurasub/`.

### Usare il dominio futurasub.it

1. In **Settings → Pages → Custom domain** scrivi `www.futurasub.it` e salva (GitHub crea il file `CNAME`).
2. Dal pannello di chi gestisce il dominio (oggi è collegato a Blogger) crea un record **CNAME** `www` → `TUONOME.github.io`.
3. Per il dominio senza `www` aggiungi i quattro record **A** indicati nella guida GitHub "Managing a custom domain".
4. Quando il certificato è pronto, spunta **Enforce HTTPS**.

> Prima di spostare il dominio salva una copia del vecchio blog (Blogger → Impostazioni → Backup contenuti): gli articoli dal 2006 sono lì.

### Provare il sito sul computer

I contenuti sono caricati dai file JSON, che il browser non legge aprendo `index.html` con doppio clic. Per provarlo in locale apri un terminale nella cartella e lancia `python3 -m http.server`, poi visita http://localhost:8000. Su GitHub Pages funziona senza fare nulla.

## Aggiornare i contenuti (senza programmare)

Puoi modificare i file direttamente su GitHub: apri il file, clicca la matita ✏️, modifica e premi **Commit changes**. Il sito si aggiorna in 1-2 minuti.

Regole per i file `.json`: il testo va tra virgolette `"..."`, gli elementi di una lista sono separati da virgole, e **dopo l'ultimo elemento non va la virgola**. Se qualcosa non compare, incolla il file su https://jsonlint.com per trovare l'errore.

### Aggiungere un evento — `data/eventi.json`

Copia un blocco esistente e cambia i valori:

```json
{
  "id": "gita-elba-2027",
  "titolo": "Weekend all'Isola d'Elba",
  "categoria": "Gita",
  "inizio": "2027-06-12",
  "fine": "2027-06-13",
  "luogo": "Isola d'Elba",
  "immagine": "assets/img/gallery/elba.jpg",
  "sommario": "Due giorni di immersioni con il gruppo.",
  "prenota": true
}
```

- `id`: parola unica senza spazi.
- `categoria`: `Evento`, `Gita`, `Viaggio`, `Vita del circolo` o una nuova (compare da sola nei filtri). `Gita` e `Viaggio` appaiono anche nella pagina Gite.
- `inizio` / `fine`: formato **AAAA-MM-GG**. Il sito sposta da solo l'evento in archivio quando è passato.
- Facoltativi: `orario`, `dataTesto` (per date vaghe tipo "Luglio 2027"), `daConfermare: true`, `prenota: true` (bottone WhatsApp), `pagina` (pagina dedicata), `album` (link a un album di foto), `inEvidenza: true`.

### Cambiare gli orari — `data/orari.json`

Oggi c'è solo l'Aquagym del venerdì. Per aggiungere un'attività copia la riga e cambia i valori.

Ogni riga ha `giorno` (Lunedì… Domenica, con l'accento), `inizio`, `fine` (anche vuota), `attivita`, `dettaglio` e `tipo` (`nuoto` o `aquagym`, cambia solo il colore).

### Corsi — `data/corsi.json`

Campi: `titolo`, `livello`, `tipo`, `descrizione`, `requisiti` (lista), `durata`, `periodo`, `link` facoltativo. Con `"daCompletare": true` compare la nota "Programma e costi in aggiornamento".

### Fotografie — `data/galleria.json`

1. Riduci la foto a circa **1600 pixel** di lato lungo in formato **JPG** (per esempio con https://squoosh.app).
2. Caricala nella cartella `assets/img/gallery/` (su GitHub: apri la cartella → **Add file → Upload files**).
3. Aggiungi in `galleria.json`:

```json
{ "file": "assets/img/gallery/nome-foto.jpg", "titolo": "Descrizione", "album": "Immersioni in mare", "anno": 2027, "luogo": "Portofino" }
```

Gli album esistenti sono: Immersioni in mare, Sotto i ghiacci, Gite e viaggi, Corsi e allenamenti, Eventi e gruppo. Un nome nuovo crea un nuovo filtro.

### Foto della copertina in home — `data/copertina.json`

Le foto grandi in cima alla home si alternano ogni 4,5 secondi. Per aggiungerne una, caricala in `assets/img/gallery/` e aggiungi una riga con `file`, `posizione` (quale parte della foto tenere al centro, per esempio `"50% 40%"`) e `descrizione`. L'ordine della lista è l'ordine delle foto.

### Contatti, social e moduli — `data/site.json`

Qui ci sono email, telefono, numero WhatsApp del referente generale (Marco, `referente`) e della referente gite (Susanna, `referenteGite`, usata dai pulsanti «Prenota» degli eventi con categoria Gita o Viaggio; gli altri eventi, compresa l'immersione sotto i ghiacci, vanno a Marco), sede e link social. I numeri WhatsApp vanno in formato internazionale senza `+`, per esempio `393459769014`. Per mostrare Instagram basta inserire l'indirizzo in `"instagram"`.

## Moduli e area soci

Senza un servizio esterno il sito **non invia dati**: dopo la validazione prepara il messaggio e lo fa inviare via email o WhatsApp, oppure lo fa copiare. Per attivare l'invio vero:

- **Formspree** (gratuito fino a 50 invii al mese): crea un form, copia l'indirizzo `https://formspree.io/f/xxxx` e incollalo in `site.json` → `moduli.adesione` e/o `moduli.contatti`. Da quel momento i moduli inviano i dati.
- **Google Forms**: crea il modulo e inserisci il suo link come bottone, oppure usa un servizio ponte come Formspree.
- **Gestionale / area riservata**: in `moduli.areaRiservata` inserisci l'indirizzo dell'area soci (per esempio il portale Bolle o un gestionale). Il servizio "Modulistica e documenti" diventa un link attivo. Se compili `moduli.iscrizioneEventi`, il servizio «Iscrizione agli eventi» apre quell'indirizzo invece della chat WhatsApp con Marco.

Un accesso con password vero richiede un servizio esterno (GitHub Pages ospita solo pagine statiche): il sito è predisposto per linkarlo.

## Colori

In cima a `assets/css/style.css`: `--rosso` (istituzionale), `--arancio` (cavalluccio), `--antracite` (testi e footer), `--petrolio` (fascia sotto la foto principale).
