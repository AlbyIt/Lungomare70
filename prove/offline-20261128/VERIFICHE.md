# Prova offline separata – 28 novembre 2026

Stato: implementazione sperimentale, nessuna sostituzione della guida corrente. Collaudo reale iPhone/Android/browser interni e approvazione di Alberto ancora necessari.

## Architettura e preservazione

Percorso `prove/offline-20261128/`, scope del Service Worker limitato a questo percorso. Copia completa e autonoma dei CSS/JS originali e degli assets; originali confrontati byte per byte. HTML identico salvo caricamento dei tre moduli offline, metadati Home e destinazione locale del marchio. Nessun nuovo pulsante permanente. Le prove Home precedenti restano intatte.

`offline-core.js`: date italiane, validazione e rimozione codici.
`offline-boot.js`: ripristino sincrono dei dati prima del parser originale, record distinti per `guida`, nessun ripiego sull'ultimo ospite, nuova identità in caso di collisione.
`offline.js`: registrazione worker, controllo effettivo del salvataggio dei file e del record personale, avviso temporaneo in dodici lingue, aggiornamenti e gestione collegamenti online.
`sw.js`: installazione completa con SHA-256 di ogni risorsa, aggiornamento atomico, controllo readiness, navigazione offline e cache delle sole risorse pubbliche. Nessun dato personale nella Cache API o nel repository. Immagini di terzi precaricate a parte quando possibile; non fanno parte della conferma dei contenuti essenziali.
`scripts/build-offline.cjs`: rigenera manifesto e versione dopo ogni cambiamento. Non modificare file della prova senza rigenerarlo. I file incompleti o diversi dagli hash fanno fallire l'installazione; una versione precedente valida resta disponibile. L'aggiornamento verifica tutto il nuovo pacchetto prima dell'attivazione; se un dialogo è aperto l'attivazione e ricarica attendono la chiusura, per non interrompere la lettura. Il ritorno online e il rientro nella pagina cercano aggiornamenti. Dati del soggiorno nel vecchio link non possono aggiornarsi dal server: richiedono un link nuovo, fino al sistema token.

## Verifiche automatiche eseguite

`node tests/offline.test.cjs`: persistenza separata, riapertura senza frammento con ID, collisioni, nessun ripiego su altri ospiti, scadenza con ora italiana e ora legale, rimozione di cancello e tutte le casseforti; equivalenza HTML e di ogni CSS/JS originale; presenza dei tre nuovi messaggi in tutte le dodici lingue; installazione worker simulata completa, rifiuto di pacchetti corrotti, readiness negativa quando manca la foto del tastierino, navigazione dalla cache, query di versione e scope estraneo.
`node tests/daily-alerts.test.cjs`: confini 13:00, 22:00, mezzanotte italiana, ora legale, date invalide, pulizie e check-out; codice di base identico nella prova.
Questi test usano Node e un ambiente worker simulato: non dimostrano la riapertura di Safari dopo la chiusura del processo, né la persistenza garantita su iOS. Equivalenza linguistica dei nuovi testi verificata nel sorgente; revisione madrelingua non eseguita.

## Verifiche nel browser effettivamente eseguite

Chrome remoto: prima apertura del link di prova, comparsa del messaggio dopo salvataggio verificato; quattro immagini del pannello di ingresso caricate (tre fotografie più targhetta); ingresso aperto in tutte le dodici lingue con codici invariati; check-out e nota bagagli; ricarica e ripristino da URL con solo ID; due guide contemporanee senza scambio di nome/lingua; guida scaduta con solo ringraziamento e rimozione dei codici dall’URL. Il browser remoto non consente la disattivazione della rete tramite i suoi strumenti: il test reale senza rete, la chiusura completa del processo e l’installazione Home non sono stati eseguiti. Anche l’aggiornamento end-to-end su telefono resta da collaudare.

## Collaudo reale da eseguire da Alberto

1. Aprire il link personalizzato in Safari con connessione e attendere il messaggio «La tua guida è disponibile anche senza connessione». Se non compare, non considerare completato il salvataggio.
2. Prima della modalità aereo verificare Come entrare (prima dell'arrivo/giorno arrivo fino alle 22) e Entrare e uscire (nelle fasi successive), comprese foto ingrandite. Controllare camera, codici, Wi-Fi, pulizie, parcheggio, colazione, dotazioni e check-out.
3. Attivare modalità aereo e disattivare anche il Wi-Fi. Ricaricare lo stesso link, aprire tutte le sezioni, chiudere completamente Safari e riaprirlo dallo stesso collegamento o dai preferiti. Verificare ancora nome e codici.
4. Tornare online, aggiungere la pagina alla schermata Home, aprire l'icona mentre c'è connessione e attendere il messaggio anche lì. Safari e web app possono usare archivi diversi. Ripetere modalità aereo e chiusura/riapertura dall'icona. Non serve installare per usare la pagina offline in Safari.
5. Aprire una seconda guida di prova con un ID e un nome diversi; verificare che tornare alla prima non mostri i dati della seconda. Nessun contenuto personale viene caricato se si apre la pagina senza ID né frammento.
6. Verificare cambio lingua, passaggi naturali alle 13 e alle 22 e oltre la mezzanotte del check-out. Per simulazioni con orologio fisso creare una prova ulteriore isolata: non modificare la guida reale né l'orologio per aggirare controlli di sicurezza.
7. Riattivare Internet e controllare la nuova versione dopo un aggiornamento di prova. Annotare dispositivo, sistema, canale Safari/Home/WhatsApp/Booking, prima apertura, presenza messaggio ed esito. Android e browser interni restano da collaudare realmente.

## Limiti e dati personali

- iOS può eliminare cache, Service Worker e dati per spazio, inattività, navigazione privata o cancellazione manuale. La richiesta automatica di persistenza non è una garanzia. Un'icona non rende i dati permanenti.
- I browser interni WhatsApp/Booking possono non supportare registrazione worker o conservare dati separati/temporanei. Se il messaggio non compare, aprire il link in Safari o Chrome e attendere il salvataggio. Il comportamento effettivo richiede test sulle app reali.
- Manifest personale generato in memoria, ID e start_url distinti; frammento mantenuto per avviare la guida anche in un nuovo archivio Home. L'ID è una chiave di separazione locale, NON un token di autenticazione. Chi possiede il collegamento può leggere i dati, come nella baseline. Il manifest blob e la selezione del giusto start_url richiedono collaudo su iOS/Android; nessuna promessa di trasferimento automatico della cache Safari/Home.
- Codici rimossi dal record locale, URL corrente, manifest rigenerato e oggetto ospite alla prima esecuzione/rientro dopo la mezzanotte successiva al check-out, e con controllo ogni 30 secondi a pagina attiva. Scrub di tutti i record al successivo avvio. Il browser non esegue necessariamente codice quando è chiuso: impossibile garantire cancellazione fisica all'istante della scadenza.
- La cronologia, i link originali, gli appunti, screenshot, copie e URL d'avvio già conservati dal sistema non sono cancellabili con certezza. La revoca reale del codice cancello deve avvenire nel sistema di accesso; offline non è possibile ricevere revoche immediate. Un orologio del dispositivo errato/manomesso può alterare le fasi e i controlli locali.
- Mappe dinamiche, percorsi live, telefonate/email e siti esterni richiedono i relativi servizi. Le fotografie statiche locali del parcheggio restano memorizzate. Gli eventi salvati sono una selezione, non un programma aggiornato in tempo reale; offline compare una nota. Le foto remote dipendono anche dai server di terzi e dal successo del precaricamento opzionale.

Fonti tecniche: https://webkit.org/blog/14403/updates-to-storage-policy/ e https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers

## Futuro dominio e token

Il record locale `{hash,version}` e le funzioni `valid/expired/scrub` separano personalizzazione e cache pubblica. Un futuro adattatore potrà recuperare il soggiorno da un endpoint autenticato con token e salvarlo sotto un identificatore opaco distinto, applicando scadenza e versione server. Non inserire dati ospiti in file statici pubblici o nei nomi cache. Il nuovo dominio avrà un'origine diversa: cache e localStorage non si trasferiscono automaticamente; sarà necessaria una prima apertura con Internet. Una revoca offline immediata rimarrà impossibile anche con token.
