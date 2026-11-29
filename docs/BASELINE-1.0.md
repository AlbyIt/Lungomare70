# Lungomare 70 – Baseline 1.0

Riferimento approvato: 28 novembre 2026. Commit `d84693ccf325f50823d3bf943df008585d8c6962`, tag `baseline-1.0`, branch di sicurezza `backup/baseline-1.0-20261128`.
Release: https://github.com/AlbyIt/Lungomare70/releases/tag/baseline-1.0

## Identificazione e recupero verificato

La pagina pubblicata `prova-ingresso-20261125.html` è stata scaricata da GitHub Pages e confrontata byte per byte con il commit. SHA-256: `b23eec2bc998a7587a3b6fe61019977d9a31a93bbdf71495f255d0b45aa816b4`.
Scaricato anche lo ZIP del tag: tutti i 124 file tracciati estratti sono identici agli originali (18.671.762 byte di archivio). `baseline-1.0-sha256.json` registra i digest di ciascun file. I collegamenti esterni non sono inclusi: mappe e siti di terzi non sono parte del repository recuperabile.

Recupero senza modificare produzione:

```sh
git clone --branch baseline-1.0 https://github.com/AlbyIt/Lungomare70.git recupero-baseline
cd recupero-baseline
git rev-parse HEAD
```

In alternativa scaricare Source code ZIP dalla release ed estrarlo. Verificare i file usando il manifesto SHA-256. Per ripristinare la produzione predisporre un nuovo commit con i file del tag, verificare le regressioni, ottenere l'autorizzazione specifica di Alberto e soltanto allora pubblicare. Non riscrivere la cronologia e non spostare il tag.

## Struttura effettiva

`index.html` e vecchie prove rimandano alla pagina corrente conservando query e frammento. La pagina corrente contiene le fotografie originali anche incorporate. Gli stili caricati, nell'ordine del documento, sono style, warm-coastal, warm-coastal-v2, font-preview, marine-theme, stay-events, breakfast-section, prova-legno e prova-ingresso. `assets/` contiene loghi, fotografie, targhe camere, caratteri e immagini eventi.

Script attivi: `content.js` (contenuti e immagini), `personal-cleaning-section-fixed-20261123.js` (dati ospite, pulizie e personalizzazione), `local-guide-color-icons-20261123.js` (guida locale), `restaurant-photos-20261123.js`, `romanian.js`, `czech.js`, `hungarian-bulgarian.js`, `japanese.js`, `stay-events.js`, `app.js` (menu e dialoghi), `prova-legno-20261125.js`, `prova-ingresso-20261125.js` (regole estetiche, accesso e fasi). Conservare ordine di caricamento e sovrascritture deliberate.

Dodici lingue effettive: cs, de, en, es, fr, it, hu, nl, pl, ro, bg, ja. Selettore con nomi originali. Ogni nuova modifica va applicata a tutte, comprese singolare/plurale e camera/camere.

Menu: ingresso, parcheggio, camera/camere, Wi-Fi, colazione, pulizie e biancheria, spiaggia, beach tennis, dove mangiare, servizi utili, da visitare, eventi e spettacoli, regole della casa, check-out, contatti (l'ordine esatto e il numero risultano dal codice e cambiano per fase). Contatti centrato se il totale visibile è dispari. Tasti e titoli in legno, sfondo pesci/conchiglie, foto reale, logo e caratteri locali approvati. Dettagli apribili in dialoghi, foto ingrandibili, camere multiple e dotazioni USB/luci/water-bidet.

## Personalizzazione

Dati nel frammento URL, non trasmesso nelle richieste HTTP: nome, camera, camere, lingua/nazionalità, persone/ospiti o adulti+bambini, genere, arrivo, partenza, cancello, cassaforte e casseforti aggiuntive, pulizie e prova. Il parser valida nome, camere e formati dei codici. Numero ospiti non dedotto da nome o capienza: singolare solo se verificato. Le manovre fisiche rimangono al singolare. Mai inserire codici di ospiti nei file pubblici.

## Cinque fasi (Europe/Rome)

| Fase | Comportamento vincolante |
| --- | --- |
| Prima dell'arrivo | Saluto secondo l'ora italiana; slogan approvato; firma Vi/Ti aspettiamo; istruzioni di ingresso complete; programma pulizie completo; check-out con data e nota bagagli. |
| Giorno arrivo | Benvenuto individuale; disponibilità dalle 15; tasto Come entrare con solo contorno rosso fino alle 21:59:59. Alle 22 appare la targhetta Entrare e uscire nella foto, senza spazi vuoti nel menu. |
| Soggiorno | Accesso compatto con cancello, mini-telecomando e uscita; firma Felici di accogliervi/accoglierti; pulizie future e odierne solo fino alle 12:59:59. Dalle 13 l'intervento odierno e il bollino Oggi scompaiono. |
| Check-out | Guida interamente attiva per tutta la giornata; Arrivederci individuale, promemoria uscita entro le 10; tasto check-out rosso e Oggi; testo amichevole e bagagli; buon rientro. |
| Giorni successivi | Dalla mezzanotte italiana menu e contenuti operativi disattivati, dialogo chiuso. Solo ringraziamento personalizzato permanente, invito a tornare e contatti diretti. |

Ricalcolo ogni 30 secondi, al ritorno nella pagina e al cambio lingua. Date mancanti o invalide non autorizzano a inventare fasi. Gli orari dipendono dall'orologio del dispositivo. La scomparsa di una pulizia non ne certifica l'esecuzione.

## Accesso, eventi, Home

Ingresso completo: indirizzo e mappa compatta; tastierino e codice; cassaforte a destra della vetrata, codice e rotazione di 90 gradi; targhe delle camere; mini-telecomando; richiusura cassaforte fuori riquadro; piano superiore; pulsante uscita con contesto fotografico; assistenza telefonica Alberto. Nella versione compatta solo tastierino e uscita con le relative istruzioni.
Eventi: catalogo locale verificato manualmente, filtri per date effettive e lingua; spettacoli che richiedono italiano esclusi dalle altre lingue. Non è un feed aggiornato automaticamente.
Home: esperimenti isolati in `prove/home-20261127/`, manifest e istruzioni per piattaforma; non promettere riconoscimento incrociato Safari/Home/browser interni. La pagina corrente non carica home.js: preservare anche le prove storiche senza dichiararle funzionalità già integrate nella produzione.

## Controlli obbligatori

Confrontare digest degli originali, script e CSS; verificare tutte le fasi, confini 13:00 e 22:00, mezzanotte e ora legale, una/più persone e camere, lingue e sezioni, foto complete/compatte, pulizie, check-out e Home. Eseguire `node tests/daily-alerts.test.cjs` e i test pertinenti. Nessuna pubblicazione definitiva offline prima di collaudo reale e approvazione di Alberto. Migliorare senza alterare ciò che è già stato approvato.


## Estensioni definitive autorizzate il 29 novembre 2026

La Baseline 1.0 storica resta immutata e recuperabile. Nella guida corrente sono approvati come nuova base vincolante: miniature operative senza apertura al tocco; water-bidet e USB/luci entrambi espandibili dentro la camera; consultazione offline nella pagina comune con conferma soltanto dopo il salvataggio completo. Sono modifiche generali per tutte le lingue e per i collegamenti personali esistenti. Nessuna ulteriore modifica senza richiesta esplicita di Alberto.

Questa autorizzazione sostituisce il precedente vincolo che confinava l’offline alla sola prova. La pagina deve essere aperta una prima volta con connessione e completare il salvataggio sul dispositivo; mappe, collegamenti esterni e nuovi dati richiedono la rete. Conservare i controlli delle fasi, la disattivazione dopo il check-out e l’isolamento dei dati tra guide personali. Rigenerare il pacchetto con `node scripts/build-offline.cjs .` dopo ogni aggiornamento dei file comuni.

Aggiunta approvata nella stessa conversazione: Camera si apre con la fotografia principale dell’interno come primo contenuto scorrevole sotto il titolo fisso. Seguono targhetta, numero/nome e dotazioni; nessuna fotografia aggiuntiva del balcone in questa sezione. Per più camere una foto principale per ciascuna.


## Approvazioni definitive del 29 novembre 2026 — meteo e camere

Alberto ha approvato il piccolo tasto Meteo e mare in fondo a Spiaggia e la finestra separata come parte della guida comune, non più soltanto della prova. Portare il modulo approvato nelle dodici lingue senza sostituire la guida corrente con la vecchia prova. La selezione di una fonte gratuita definitiva è rimandata: la fonte esistente resta provvisoria, nessun abbonamento è autorizzato. Questa autorizzazione supera il precedente rinvio dell’integrazione del tasto.

Confermati anche il tasto Galleria piccolo e trasparente all’85% sulla foto di Perla e, per tutte le camere, numero/nome a sinistra con targhetta in legno all’estrema destra della stessa riga. Conservare le parti già approvate; intervenire soltanto sulle modifiche richieste. Quando Alberto approva l’applicazione di una modifica, integrarla nella guida comune e registrarne l’approvazione, preservando il recupero delle versioni precedenti.


## Spiaggia: fotografie prima delle descrizioni — approvato il 29 novembre 2026

In tutte le lingue mantenere i testi approvati: titolo Spiaggia libera, foto pertinente senza didascalia, descrizione; titolo Stabilimento balneare vicino, foto pertinente senza didascalia, descrizione Euro Beach; infine Ombrellone e lettini organizzati da noi e relativa descrizione. Conservare introduzione, immagini originali e dimensioni, collegamenti e tasto Meteo e mare in fondo.


## Tasto Galleria per tutte le camere — approvato il 29 novembre 2026

Estendere il tasto Galleria semitrasparente approvato a tutte e quattro le camere, nella stessa posizione in basso a destra sulla foto principale, senza cambiare lo stile. Ogni tasto apre la galleria della rispettiva camera, anche nelle guide con più camere. Per Stella, Duna e Onda la finestra resta per ora senza foto: Alberto le sceglierà in seguito. Conservare soltanto le due foto già autorizzate per Perla; non inventare né riutilizzare altre immagini. Stesso comportamento nelle dodici lingue e nei link esistenti.
