# ROAM --- DOCUMENTO MASTER DEL PROGETTO

**Versione:** 1.0\
**Data aggiornamento:** 8 dicembre 2026\
**Repository:** https://github.com/valerioz1992/roam\
**Applicazione pubblicata:** https://valerioz1992.github.io/roam/

## 1. Visione del progetto

ROAM è un'applicazione digitale dedicata alla pianificazione dei viaggi.
L'obiettivo è permettere di scoprire destinazioni, confrontare Paesi e
periodi di viaggio, organizzare itinerari personalizzati, ottimizzare
gli spostamenti e costruire programmi dettagliati giorno per giorno.

Principi: applicazione gratuita, utilizzabile da computer e smartphone,
installabile come PWA, intuitiva, responsive e basata su informazioni
affidabili e verificabili.

## 2. Repository e pubblicazione

-   Repository: https://github.com/valerioz1992/roam
-   GitHub Pages: https://valerioz1992.github.io/roam/
-   Elementi già introdotti secondo la cronologia del progetto:
    pubblicazione tramite GitHub Pages, condivisione da dispositivi
    mobili, gestione della cache identificata come `roam-v6`, fotografie
    locali e database dei Paesi.

Nota: lo stack tecnico completo, la struttura dei file e le dipendenze
devono essere verificati direttamente sul repository prima di modifiche
strutturali.

## 3. Funzionalità già sviluppate

### Esplorazione delle destinazioni

-   Ricerca dei Paesi.
-   Filtri combinabili.
-   Schede informative dei Paesi.
-   Filtri relativi ai periodi consigliati.
-   Informazioni sui visti.
-   Tipologie di viaggio.

### Preferiti e confronti

-   Salvataggio locale dei Paesi preferiti.
-   Confronto simultaneo fino a tre destinazioni.

### Database geografico

-   Database iniziale di 182 Paesi.
-   Periodo consigliato per viaggiare.
-   Informazioni sui visti.
-   Tipologie di esperienza e viaggio.

I dati devono essere popolati concretamente e verificati. I 12 mesi non
devono essere mostrati nelle schede delle destinazioni, ma devono
rimanere disponibili nei filtri.

## 4. Pianificatore di viaggio

Percorso nell'applicazione: **Costruiamo il tuo viaggio → Ottimizza il
mio viaggio**.

Il sistema deve consentire di generare itinerari in base alla
destinazione e alla durata, trasformando una selezione di Paesi in un
viaggio concretamente organizzato.

## 5. Progetto pilota: Cina

La Cina è il primo Paese sul quale è stato sviluppato un programma
turistico dettagliato, con durate previste di 14, 21 e 28 giorni.

### Programma giorno per giorno

È stata integrata una scheda per ciascuna giornata con: - Città di
riferimento. - Attività suggerite. - Attrazioni turistiche. - Campi
modificabili. - Personalizzazione delle attività. - Salvataggio
automatico delle modifiche sul dispositivo.

### Principali attrazioni previste

-   Pechino e Città Proibita.
-   Grande Muraglia Cinese.
-   Xi'an ed Esercito di Terracotta.
-   Chengdu e centro di conservazione dei panda.
-   Zhangjiajie e il suo parco naturale.

### Stato della pubblicazione

Secondo l'ultimo aggiornamento del progetto: - Modulo Cina integrato. -
Build GitHub Pages completata con successo. - Sintassi JavaScript
verificata. - Versione pubblicata disponibile online.

Le attività sono suggerimenti turistici: non devono essere presentate
come disponibilità, orari di apertura o prenotazioni verificate in tempo
reale.

## 6. Test ancora da completare

  Test                               Stato
  ---------------------------------- ------------
  Generazione itinerario 21 giorni   Da testare
  Generazione itinerario 14 giorni   Da testare
  Generazione itinerario 28 giorni   Da testare
  Modifica delle attività            Da testare
  Salvataggio automatico             Da testare
  Persistenza dopo refresh           Da testare
  Visualizzazione smartphone         Da testare
  Navigazione tra le giornate        Da testare

La verifica più importante è accertare che le modifiche apportate
dall'utente rimangano disponibili dopo aver ricaricato la pagina.

## 7. Roadmap di sviluppo

### Fase 1 --- Consolidamento Cina

-   Testare tutte le durate.
-   Verificare il salvataggio.
-   Migliorare la modifica delle attività.
-   Rendere più intuitiva la navigazione.
-   Controllare la versione mobile.

### Fase 2 --- Trasporti

Integrare treni, voli, autobus, tempi di percorrenza, distanze e
collegamenti tra destinazioni. Distinguere sempre i tempi indicativi
dalle informazioni aggiornate e verificate.

### Fase 3 --- Schede delle attrazioni

Per ogni attrazione prevedere descrizione, durata consigliata della
visita, costi indicativi, posizione geografica, collegamento al sito
ufficiale e informazioni pratiche.

### Fase 4 --- Espansione internazionale

Dopo aver completato e testato la Cina, estendere progressivamente il
sistema agli altri Paesi. Ogni destinazione dovrà avere contenuti
specifici, controllati e affidabili.

## 8. Regole di sviluppo

1.  Non compromettere le funzionalità già esistenti.
2.  Non eliminare funzionalità senza una decisione esplicita.
3.  Controllare gli effetti delle modifiche sulle altre sezioni.
4.  Verificare la sintassi JavaScript.
5.  Eseguire i test di build prima della pubblicazione.
6.  Controllare GitHub Pages dopo ogni aggiornamento.
7.  Verificare la compatibilità mobile.
8.  Evitare informazioni turistiche non verificate.
9.  Non presentare dati indicativi come dati in tempo reale.
10. Aggiornare questo documento quando cambiano le funzionalità
    principali.

## 9. Prossimo obiettivo operativo

Completare il test della Cina direttamente sul sito pubblicato. Dopo la
verifica: correggere eventuali problemi, migliorare la
personalizzazione, integrare i trasporti, completare le informazioni
sulle attrazioni e preparare il modello per la successiva destinazione.

## 10. Stato generale del progetto

ROAM è online e in fase di sviluppo evolutivo. La struttura iniziale di
esplorazione delle destinazioni è stata realizzata. Il pianificatore sta
diventando una componente centrale dell'applicazione.

La Cina rappresenta il primo caso di sviluppo approfondito e sarà il
riferimento per l'espansione internazionale.

**Priorità assoluta: qualità e affidabilità prima della quantità di
destinazioni.**

------------------------------------------------------------------------

*Questo documento è il riferimento operativo del progetto ROAM. Deve
essere aggiornato periodicamente e utilizzato per riprendere il lavoro
nelle nuove conversazioni, insieme al codice effettivamente presente nel
repository GitHub.*
