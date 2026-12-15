FasteR - installazione completa (GitHub Pages + Supabase)
==========================================================

PARTE A - Supabase (login e classifica)
1. Su supabase.com crea un account e un nuovo progetto (il piano gratuito basta per iniziare).
2. SQL Editor > New query: incolla tutto il contenuto di schema.sql e premi Run (una volta sola).
3. Authentication > Providers: lascia attivo "Email". In Authentication > Sign In / Providers (o Settings)
   decidi se richiedere la conferma dell'email: se e' attiva, chi si registra deve prima cliccare il link ricevuto.
4. Authentication > URL Configuration: come "Site URL" metti l'indirizzo GitHub Pages dell'app
   (es. https://TUOUTENTE.github.io/faster/) e aggiungilo anche nei "Redirect URLs".
5. Project Settings > API: copia "Project URL" e la chiave "anon public".
6. Apri config.js e incolla i due valori tra le virgolette. USA SOLO la chiave anon, mai la service_role.
   La chiave anon e' pensata per stare nel browser: i dati sono protetti dalle regole del database (schema.sql).

PARTE B - GitHub Pages
1. Carica nel repository TUTTI i file della cartella (index.html, config.js, supabase.js, sw.js, manifest.webmanifest,
   jszip.min.js, schema.sql [opzionale], le icone icon-*.png). Non il file .zip.
2. Settings > Pages > Deploy from a branch > main / root > Save.
3. Indirizzo: https://TUOUTENTE.github.io/faster/  (se avevi la versione precedente, i telefoni si aggiornano da soli).
4. Android/Chrome: menu > "Installa app". iPhone/Safari: Condividi > "Aggiungi alla schermata Home".

SENZA config.js compilato l'app parte in MODALITA' DEMO: login finto e classifica di prova, dati non salvati.

Come funziona
- Pagina di login e pagina di registrazione separate. Registrazione: nome pilota (visibile in classifica), email, password ripetuta e consenso alla visibilita'; l'email non e' mai pubblica.
- Scheda Analisi: scegli un giro e premi "Pubblica giro N": circuito (precompilato dai dati Alfano, da correggere se generico),
  tipo moto (Minigp, PitBike, Moto stradale), tempo (non modificabile), STOCK/PREPARATO e cilindrata.
- Scheda Classifica: filtri per circuito, moto e preparazione; posizione e distacco per circuito; ognuno puo' eliminare solo i propri tempi.
- I tempi sono dichiarati dal pilota e NON verificati (vedi note nel messaggio).

Aggiornamenti: sostituisci i file su GitHub e in sw.js cambia "faster-v9" in "faster-v10" ecc., altrimenti i telefoni usano la copia salvata
(config.js e' escluso: si aggiorna sempre).
