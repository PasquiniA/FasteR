FasteR - come metterla online con GitHub Pages
================================================
1. Su github.com: "+" in alto a destra > New repository. Nome: faster. Pubblico. Crea.
2. Nel repository: "uploading an existing file". Trascina TUTTI i file di questa cartella
   (index.html, sw.js, manifest.webmanifest, jszip.min.js, le icone icon-*.png). Non il file .zip. Poi "Commit changes".
3. Settings > Pages > Source: "Deploy from a branch" > Branch: main, cartella / (root) > Save.
4. Dopo circa un minuto l'indirizzo e': https://TUOUTENTE.github.io/faster/
5. Da Chrome su Android apri l'indirizzo, menu (tre puntini) > "Installa app".
   Da Safari su iPhone: Condividi > "Aggiungi alla schermata Home".
6. Per la chat con Claude: nell'app tocca "Collega Claude" e incolla la tua chiave API Anthropic.
   La chiave resta nel telefono. Mai caricarla su GitHub. Senza chiave la chat usa il motore locale.

Aggiornamenti: sostituisci i file su GitHub e in sw.js cambia "faster-v1" in "faster-v2" (e cosi' via),
altrimenti i telefoni continuano a usare la copia salvata.

Versione 2: motore locale (versione free) molto piu' capace. Se avevi gia' caricato la v1,
sostituisci i file su GitHub: in sw.js la versione e' gia' "faster-v2", quindi i telefoni si aggiornano da soli
(al primo avvio dopo l'aggiornamento puo' servire chiudere e riaprire l'app).

Versione 3: riconoscimento di marce, cambi e giri motore dai CSV. sw.js e' a "faster-v3": sostituisci i file su GitHub e i telefoni si aggiornano.

Versione 4: tabella "Analisi per tratto" con riferimento esplicito nell intestazione e osservazioni coerenti col tempo (sw.js: faster-v4).

Versione 5: scheda "Traiettoria per curva" (geometria, indicazioni generali, confronto linea). sw.js: faster-v5.

Versione 6: mappa con colore per settore e confini (vista Dettaglio disponibile). sw.js: faster-v6.

Versione 7: tolti i trattini di confine dalla mappa. sw.js: faster-v7.
