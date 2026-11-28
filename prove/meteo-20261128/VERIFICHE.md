# Meteo e mare nella sezione Spiaggia – prova del 28 novembre 2026

Aggiunta autorizzata da Alberto: dati sintetici, senza webcam e senza nuovi pulsanti nel menu. Percorso di prova separato `prove/meteo-20261128/`, basato sulla prova offline; guida corrente e prova offline precedente preservate.

## Risultato

Piccolo tasto Meteo e mare in fondo a Spiaggia. All’apertura mostra una finestra separata, chiara avorio/blu, con: temperature, probabilità di pioggia, vento in km/h con provenienza e altezza significativa prevista delle onde in metri. Tre orari: prima ora intera successiva, +3 e +6 ore. Date e orari Europe/Rome, comprese mezzanotte e ora legale; dati richiesti con timestamp UTC per non disallineare meteo e mare. Tutti i testi in dodici lingue, numeri localizzati. Simboli decorativi, tabella accessibile, niente animazioni o grafici pesanti.

## Fonte e licenza

Open-Meteo, modelli DWD ICON Seamless (meteo) e DWD EWAM (onde, griglia circa 5 km). Coordinate della località Marzocca 43.67546,13.28702, verificate tramite il geocodificatore Open-Meteo; selezione automatica di una cella in mare per le onde. Sono previsioni della zona costiera, non misure a 30 metri dal B&B. L’API ha restituito griglia meteo 43.670242,13.291661 e mare 43.7,13.300001 nel controllo di sviluppo. Non si forniscono giudizi di balneazione sicura.

I dati vengono scaricati soltanto aprendo Spiaggia, con timeout, controlli su unità e struttura, richieste meteo/mare indipendenti e conservazione pubblica locale distinta dai record ospiti. Nessun nome, codice, token personale, URL ospite o posizione dell’utente è trasmesso al fornitore; richieste con credenziali omesse e referrer disattivato. L’ora indicata è quella di download, non l’ora di emissione del modello. Valori nulli/mancanti sono trattini, mai zeri inventati.

Aggiornamento dopo 30 minuti a sezione aperta o riaperta e al ritorno online. In caso di rete assente o errore si mostra una nota esplicita con le ultime previsioni salvate (massimo sei ore); dati più vecchi non vengono mostrati. Le API restano online: il Service Worker salva il codice del riquadro, non spaccia i dati meteo per aggiornati offline.

**Questa è una prova di valutazione, non il servizio commerciale per gli ospiti.** Il fornitore consente il piano gratuito per valutazione/prototipazione, mentre l’uso commerciale continuativo richiede un piano adatto. Nessun abbonamento attivato, nessuna chiave pubblicata. Prima dell’integrazione per gli ospiti occorre scegliere e configurare una fonte con diritto d’uso commerciale; se si sceglie Open-Meteo, la chiave deve stare in un servizio server, non in GitHub Pages. Non attivare un abbonamento senza autorizzazione specifica di Alberto.

Fonti verificate:
- https://open-meteo.com/en/pricing
- https://open-meteo.com/en/terms
- https://open-meteo.com/en/docs
- https://open-meteo.com/en/docs/marine-weather-api
- https://www.dwd.de/EN/ourservices/nwp_forecast_data/nwp_forecast_data.html

## Verifiche

- Risposte vere delle due API: coordinate, unità, timestamp, temperatura, probabilità pioggia, vento, onde; caricamento effettivo nel browser dalla prova mobile larga 390 px.
- `node tests/beach-weather.test.cjs`: dodici lingue e medesimi campi, abbreviazioni accessibili, zero/null distinti, punti cardinali, timestamp ora legale, scadenza/futuro dei salvataggi, unità API, orari mancanti, HTML originale salvo inclusione del modulo, tutti gli script e CSS della Baseline identici, storage/worker separati, manifesto SHA-256 completo.
- `node tests/offline.test.cjs` e `node tests/daily-alerts.test.cjs`: mantenuti e superati per la prova offline precedente e le regole temporali.
- Nessuna modifica a codici ospiti, menu, foto, testi precedenti, tasti, layout globale o cinque fasi. Il riquadro esiste solo dentro Spiaggia e non modifica la pagina principale.
- Da verificare realmente sul telefono: rete assente e ripristino, installazione/riapertura Home della nuova prova. I test di rendering non certificano accuratezza delle previsioni o disponibilità continua del fornitore.

Rigenerare il pacchetto dopo ogni modifica: `node scripts/build-offline.cjs prove/meteo-20261128`.

Controllo browser finale: aperta Spiaggia in tutte le dodici lingue dentro un viewport largo 390 px. Quattro righe di dati presenti, titoli tradotti, numeri coerenti e nessuno scorrimento orizzontale del riquadro. Temperatura abbreviata solo visivamente, con etichetta completa accessibile. Nessuna revisione madrelingua esterna eseguita.

## Correzione richiesta da Alberto: solo tasto in fondo

Il riquadro inline è stato rifiutato perché troppo invasivo. L'ultima versione lascia Spiaggia identica, aggiungendo soltanto il piccolo tasto Meteo e mare in fondo. Il tasto apre un dialogo separato, con chiusura accessibile e ritorno alla Spiaggia sottostante nella posizione conservata. Nessuna richiesta API all'apertura di Spiaggia: il caricamento inizia soltanto aprendo la finestra meteo. La chiusura della Spiaggia o la fase post-soggiorno chiudono anche il meteo. Tutte le lingue usano lo stesso comportamento. La disponibilità di una fonte gratuita definitiva adatta al B&B è ancora da risolvere; il provider attuale resta una prova, nessun abbonamento autorizzato.

Verifica browser dopo la correzione: nessun riquadro meteo fra i contenuti di Spiaggia, due fotografie originali conservate, tasto come ultimo elemento. Apertura al clic e da tastiera, chiusura con Spiaggia ancora aperta e posizione di scorrimento conservata. Finestra verificata nelle dodici lingue a larghezza mobile senza overflow orizzontale.
