import type { Explanation } from "./table";

export const it: Explanation = {
    overview: {
        title: "Che cos'è un UUID",
        intro: [
            "Un UUID è un identificatore di 128 bit (16 byte), di solito scritto come 32 cifre esadecimali in gruppi 8-4-4-4-12. È fatto in modo che valori creati separatamente, senza chiedere né registrare nulla da nessuna parte, non collidano: per questo si usa per gli ID creati in tanti punti contemporaneamente, come le chiavi di database e gli ID di file, messaggi e richieste.",
            "Come si generano e si leggono gli UUID lo stabilisce lo standard RFC 9562. Un GUID è la stessa cosa. Questo strumento genera e legge tutte le versioni dello standard.",
        ],
        anatomyTitle: "Com'è fatto",
        anatomyCaption:
            "L'esempio v4 dello standard (appendice A). La 13ª cifra, 4, è la versione; i primi due bit, 10, della 17ª cifra, 9 (1001 in binario), sono la variante di questo standard. Cosa contengono le altre cifre dipende dalla versione: scegline una dall'elenco.",
        versionDigit: "Versione",
        variantDigit: "Variante",
        glanceTitle: "Le versioni in breve",
        glanceHead: {
            kind: "Versione",
            made: "Generato da",
            sorted: "Si ordina in ordine di generazione",
            shows: "Cosa rivela il valore",
        },
        glance: {
            v4: { made: "Bit casuali", sorted: "No", shows: "Niente" },
            v7: { made: "Tempo Unix + bit casuali", sorted: "Sì", shows: "Quando è stato generato" },
            v1: {
                made: "Tempo + sequenza di clock + nodo",
                sorted: "No",
                shows: "Quando è stato generato, il nodo",
            },
            v6: {
                made: "Come v1, ma con il tempo dalla parte alta",
                sorted: "Sì",
                shows: "Quando è stato generato, il nodo",
            },
            v5: { made: "SHA-1 di uno spazio dei nomi e di un nome", sorted: "No", shows: "Niente" },
            v3: { made: "MD5 di uno spazio dei nomi e di un nome", sorted: "No", shows: "Niente" },
            v8: {
                made: "Ciò che sceglie chi lo genera",
                sorted: "Dipende dalla struttura",
                shows: "Dipende dalla struttura",
            },
            nil: { made: "Tutti i bit a 0", sorted: "Il più piccolo", shows: "—" },
            max: { made: "Tutti i bit a 1", sorted: "Il più grande", shows: "—" },
        },
        adviceTitle: "Quale scegliere",
        advice: {
            default: {
                title: "Senza un motivo particolare",
                text: "Usa v4. Con 122 bit casuali non c'è da temere collisioni, e il valore non rivela nulla.",
            },
            sorted: {
                title: "Per chiavi che si accumulano e vengono ordinate",
                text: "Usa v7. Si ordina in ordine di generazione, quindi i nuovi valori finiscono in fondo a un indice. In compenso rivela quando è stato generato.",
            },
            named: {
                title: "Quando lo stesso nome deve dare sempre lo stesso ID",
                text: "Usa v5. v3 è il metodo più vecchio, con MD5, e lo standard consiglia v5 al suo posto.",
            },
            legacy: {
                title: "Per adattarti a un sistema già in uso",
                text: "Usa v1 o v6 solo per adattarti a un sistema che li usa. Lo standard dice di usare v7 dove possibile.",
            },
        },
        cautionsTitle: "Attenzione",
        cautions: [
            "Un UUID non è un segreto. Non usarlo come password, token di sessione o chiave di accesso, né per nient'altro che faccia entrare chiunque lo conosca. Lo standard (sezione 8) dice lo stesso.",
            "v1, v6 e v7 contengono il momento in cui sono stati generati, leggibile da chiunque (scheda Leggi). Dove quel momento non deve vedersi, usa v4.",
            "Alcuni programmi mettono l'indirizzo MAC del dispositivo nel nodo di v1 e v6. Un UUID così può identificare il dispositivo che l'ha generato.",
            "v3 e v5 derivano da un nome. Chi riesce a indovinare il nome può ricavare l'UUID.",
        ],
    },
    labels: {
        list: "Pagine della guida",
        groups: {
            random: "Casuale",
            time: "Tempo",
            name: "Nome",
            custom: "Personalizzato",
            special: "Valori speciali",
        },
        facts: "In breve",
        layout: "Cosa contengono le cifre",
        layoutCaption: "L'esempio dello standard. Il colore sotto ogni cifra è il suo campo nella tabella qui sotto.",
        head: { field: "Campo", bits: "Bit", value: "Valore", meaning: "Significato" },
        bitsCount: "{bits} bit",
        fields: {
            time_low: "Tempo, parte bassa",
            time_mid: "Tempo, parte centrale",
            time_high: "Tempo, parte alta",
            unix_ts_ms: "Tempo Unix (millisecondi)",
            ver: "Versione",
            var: "Variante — 10: questo standard",
            clock_seq: "Sequenza di clock",
            node: "Nodo",
            rand_a: "Casuale — un contatore quando è generato qui",
            rand_b: "Casuale",
            random_a: "Casuale",
            random_b: "Casuale",
            random_c: "Casuale",
            md5_high: "Hash MD5",
            md5_mid: "Hash MD5",
            md5_low: "Hash MD5",
            sha1_high: "Hash SHA-1",
            sha1_mid: "Hash SHA-1",
            sha1_low: "Hash SHA-1",
            custom_a: "Scelto da chi lo genera",
            custom_b: "Scelto da chi lo genera",
            custom_c: "Scelto da chi lo genera",
        },
        timeRead: "Data e ora registrate",
        nodeRandom: "Il bit multicast del nodo è 1: un nodo generato in modo casuale.",
        nodeMac: "Il bit multicast del nodo è 0: potrebbe essere l'indirizzo MAC di un dispositivo.",
        how: "Come si genera",
        when: "Quando usarlo",
        cautions: "Attenzione",
        related: "Vedi anche",
        collision: {
            title: "La probabilità di una collisione",
            caption:
                "Quanti UUID v4 servono perché due siano uguali? La probabilità, calcolata da 122 bit casuali. Ne servono circa 2,7×10¹⁸ (un miliardo al secondo per circa 86 anni) per arrivare al 50%.",
            x: "UUID generati",
            y: "Probabilità che due siano uguali",
            count: "Generati",
            chance: "Probabilità",
            half: "50%",
        },
        sorting: {
            title: "Ordinati",
            caption:
                "32 UUID v4 e 32 v7 generati poco fa su questo dispositivo, poi ordinati. In orizzontale: l'ordine di generazione; in verticale: la posizione dopo l'ordinamento. v7 sta sulla diagonale: ogni nuovo valore va in fondo. v4 è sparso: ogni nuovo valore finisce in un punto qualsiasi.",
            made: "Ordine di generazione",
            rank: "Posizione dopo l'ordinamento",
            again: "Genera di nuovo",
            appended: "Finiti in fondo: {appended}/{count}",
            point: "Generato per {made}º → {rank}º dopo l'ordinamento",
        },
        reorder: {
            title: "v1 e v6",
            caption:
                "Gli esempi v1 e v6 dello standard sono fatti dello stesso tempo, della stessa sequenza di clock e dello stesso nodo. v1 scrive prima la parte bassa del tempo; v6 lo scrive partendo dalla parte alta. Così v6, ordinato come testo, è in ordine di tempo, e v1 no.",
            time: "Tempo (60 bit)",
            high: "Parte alta",
            mid: "Parte centrale",
            low: "Parte bassa",
        },
        hash: {
            title: "Da un nome a un UUID",
            caption:
                "L'esempio dello standard (appendice A). Le due cifre che cambiano sono la versione e la variante.",
            namespace: "Spazio dei nomi (DNS)",
            name: "Nome (UTF-8)",
            digest: "Hash {algorithm} — {bits} bit",
            dropped: "I {bits} bit in più vengono scartati",
            stamped: "L'UUID, con la versione e la variante scritte sopra",
        },
        stamp: {
            title: "Scrivere la versione e la variante sulle tue cifre",
            caption:
                "L'esempio dello standard nell'appendice B.2: le prime 32 cifre dello SHA-256 di un nome. La 13ª cifra diventa 8; la 17ª, 9 (1001), inizia già con 10, quindi resta com'è.",
            input: "32 cifre in ingresso",
            output: "v8",
        },
        order: {
            title: "Ordinati",
            caption: "Gli esempi di queste pagine, dal più piccolo. Nil è sempre il primo e Max sempre l'ultimo.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "L'UUID casuale. Dei suoi 128 bit, tutti i 122 tranne la versione (4 bit) e la variante (2 bit) sono casuali.",
                "Il valore non significa nulla: non mostra né quando né dove è stato generato.",
            ],
            facts: [
                { label: "Generato da", value: "122 bit casuali" },
                { label: "Ordinamento", value: "Non si ordina" },
                { label: "Rivela", value: "Niente" },
                { label: "50% di probabilità di collisione", value: "Con circa 2,7×10¹⁸ UUID generati" },
                { label: "Standard", value: "RFC 9562, sezione 5.4" },
            ],
            how: [
                {
                    title: "Bit casuali",
                    text: "128 bit da una sorgente casuale crittograficamente sicura: qui, crypto.getRandomValues del browser.",
                },
                { title: "Versione", text: "La 13ª cifra viene impostata a 4." },
                {
                    title: "Variante",
                    text: "I primi due bit della 17ª cifra vengono impostati a 10. Il resto rimane casuale.",
                },
            ],
            when: "Senza un motivo particolare: la maggior parte degli identificatori. Funziona come chiave di database, ma ogni nuovo valore finisce in un punto qualsiasi dell'indice, quindi per tabelle molto grandi è meglio v7 (standard, sezione 2.1).",
            cautions: [
                "Casuale non vuol dire segreto. Lo standard (sezione 8) dice di non dare per scontato che un UUID sia difficile da indovinare.",
                "La probabilità qui sopra vale per bit uniformemente casuali. Lo standard dice di usare una sorgente casuale crittograficamente sicura (sezione 6.9).",
            ],
        },
        v7: {
            summary: [
                "I primi 48 bit contengono il tempo Unix (millisecondi dal 1970); il resto, bit casuali. Così si ordina in ordine di generazione, e da esso si può leggere quando è stato generato.",
                "Più UUID generati nello stesso millisecondo non sono ordinati dal solo tempo. Qui i 12 bit subito dopo il tempo (rand_a) sono un contatore, che mantiene l'ordine di generazione anche dentro un millisecondo (il primo metodo della sezione 6.2).",
            ],
            facts: [
                {
                    label: "Generato da",
                    value: "48 bit di tempo Unix + un contatore di 12 bit + 62 bit casuali (come generato qui)",
                },
                { label: "Ordinamento", value: "Nell'ordine di generazione" },
                { label: "Rivela", value: "Quando è stato generato (al millisecondo)" },
                { label: "Intervallo di tempo", value: "Dal 1970 all'anno 10889" },
                { label: "Standard", value: "RFC 9562, sezioni 5.7 e 6.2" },
            ],
            how: [
                {
                    title: "Tempo",
                    text: "L'ora attuale, in millisecondi dal 1970-01-01 00:00 UTC, va nei primi 48 bit.",
                },
                { title: "Versione", text: "La 13ª cifra viene impostata a 7." },
                {
                    title: "Contatore",
                    text: "Il primo valore in un nuovo millisecondo imposta i 12 bit a caso (con il bit più alto a 0, così il contatore non trabocca); ogni valore successivo nello stesso millisecondo aggiunge uno. Un orologio che torna indietro non genera mai un valore più piccolo del precedente.",
                },
                {
                    title: "Variante e resto",
                    text: "La variante viene impostata a 10; i restanti 62 bit sono casuali.",
                },
            ],
            when: "Chiavi di database, e record, eventi e log che si accumulano in ordine di tempo. Anche lo standard dice di usare v7 al posto di v1 e v6 dove possibile (sezione 5.7).",
            cautions: [
                "Rivela quando è stato generato, al millisecondo. Dove questo non deve sapersi, usa v4.",
                "Se l'orologio del dispositivo è sbagliato, lo è anche l'ora registrata.",
            ],
        },
        v1: {
            summary: [
                "Composto da un tempo di 60 bit (intervalli di 100 nanosecondi dal 15 ottobre 1582), una sequenza di clock di 14 bit e un nodo di 48 bit.",
                "Il tempo è scritto con la parte bassa per prima, quindi ordinare il testo non lo mette in ordine di tempo: vedi lo schema qui sotto.",
                "Il nodo doveva essere l'indirizzo MAC del dispositivo; qui è casuale (standard, sezione 6.10, con il bit multicast impostato a 1).",
            ],
            facts: [
                { label: "Generato da", value: "60 bit di tempo + sequenza di clock di 14 bit + nodo di 48 bit" },
                {
                    label: "Ordinamento",
                    value: "Non si ordina: i 32 bit di tempo in testa ricominciano da capo circa ogni 7 minuti (429 secondi)",
                },
                { label: "Rivela", value: "Quando è stato generato (a 100 nanosecondi), il nodo" },
                { label: "Intervallo di tempo", value: "Dal 1582 all'anno 5236" },
                { label: "Standard", value: "RFC 9562, sezione 5.1" },
            ],
            how: [
                {
                    title: "Tempo",
                    text: "L'ora attuale, in intervalli di 100 nanosecondi dal 1582-10-15 00:00 UTC. Più UUID generati nello stesso millisecondo aggiungono uno ciascuno, così nessuno è uguale.",
                },
                {
                    title: "Suddivisione",
                    text: "I 60 bit sono divisi nei 32 bassi (time_low), nei 16 centrali (time_mid) e nei 12 alti (time_high), scritti in quest'ordine, con la versione 1 prima di time_high.",
                },
                {
                    title: "Sequenza di clock e nodo",
                    text: "Scelti a caso una volta finché questa pagina è aperta, poi mantenuti. Il bit multicast del nodo viene impostato a 1.",
                },
            ],
            when: "Per adattarti a un sistema che usa v1. Per qualcosa di nuovo, v7.",
            cautions: [
                "Rivela quando è stato generato, a 100 nanosecondi.",
                "Un v1 generato da un altro programma può contenere nel nodo l'indirizzo MAC del dispositivo, che permette di identificarlo. Lo standard dice di non mettere indirizzi MAC negli UUID (sezione 8).",
            ],
        },
        v6: {
            summary: [
                "Lo stesso tempo, la stessa sequenza di clock e lo stesso nodo di v1, ma con il tempo scritto partendo dalla parte alta. Così si ordina in ordine di generazione.",
                "Qui, come consiglia lo standard, ogni UUID riceve una nuova sequenza di clock e un nuovo nodo casuali (sezione 5.6).",
            ],
            facts: [
                {
                    label: "Generato da",
                    value: "Come v1: 60 bit di tempo + sequenza di clock di 14 bit + nodo di 48 bit",
                },
                { label: "Ordinamento", value: "Nell'ordine di generazione" },
                { label: "Rivela", value: "Quando è stato generato (a 100 nanosecondi), il nodo" },
                { label: "Intervallo di tempo", value: "Dal 1582 all'anno 5236" },
                { label: "Standard", value: "RFC 9562, sezione 5.6" },
            ],
            how: [
                {
                    title: "Tempo",
                    text: "Come per v1, intervalli di 100 nanosecondi dal 1582-10-15 00:00 UTC.",
                },
                {
                    title: "Suddivisione",
                    text: "I 60 bit sono scritti partendo dalla parte alta: 32 bit, 16 bit, la versione 6, poi gli ultimi 12 bit.",
                },
                {
                    title: "Sequenza di clock e nodo",
                    text: "Scelti a caso per ogni UUID. Il bit multicast del nodo viene impostato a 1.",
                },
            ],
            when: "Quando un sistema che usa v1 ha bisogno dell'ordinamento. I sistemi che non usano v1 dovrebbero usare v7, dice lo standard (sezione 5.6).",
            cautions: ["Come v1, rivela quando è stato generato, a 100 nanosecondi."],
        },
        v5: {
            summary: [
                "Generato calcolando con SHA-1 l'hash di un UUID dello spazio dei nomi e di un nome. Lo stesso spazio dei nomi e lo stesso nome danno lo stesso UUID, ovunque e in qualunque momento venga generato.",
                "Lo standard indica quattro spazi dei nomi (DNS per i nomi di dominio, URL, OID e X.500 DN), e qualsiasi altro UUID può fare da spazio dei nomi. Lo standard non dice come un nome diventa byte; qui è UTF-8, spazi iniziali e finali compresi.",
            ],
            facts: [
                {
                    label: "Generato da",
                    value: "UUID dello spazio dei nomi + nome → i primi 128 bit di SHA-1 (160 bit)",
                },
                { label: "Ordinamento", value: "Non si ordina" },
                { label: "Rivela", value: "Niente, ma chi indovina il nome può rigenerarlo e confrontarlo" },
                { label: "Stesso input", value: "Sempre lo stesso UUID" },
                { label: "Standard", value: "RFC 9562, sezione 5.5" },
            ],
            how: [
                {
                    title: "Unione",
                    text: "I byte del nome vanno dopo i 16 byte dell'UUID dello spazio dei nomi.",
                },
                { title: "Hash", text: "SHA-1 dà 160 bit; si usano solo i primi 128." },
                {
                    title: "Versione e variante",
                    text: "La 13ª cifra viene impostata a 5, e i primi due bit della 17ª a 10.",
                },
            ],
            when: "Quando un nome deve dare sempre lo stesso ID: per esempio un ID per ogni URL, o una chiave che risulta uguale quando la si rigenera.",
            cautions: [
                "Chi riesce a indovinare il nome può ricavare l'UUID.",
                "SHA-1 non si usa più per la sicurezza. Non usare v5 come segreto o come firma.",
            ],
        },
        v3: {
            summary: [
                "Generato come v5, ma con l'hash MD5. MD5 dà 128 bit, tutti usati.",
                "Lo stesso spazio dei nomi e lo stesso nome danno un UUID diverso in v3 e in v5.",
            ],
            facts: [
                { label: "Generato da", value: "UUID dello spazio dei nomi + nome → MD5 (128 bit)" },
                { label: "Ordinamento", value: "Non si ordina" },
                { label: "Rivela", value: "Niente, ma chi indovina il nome può rigenerarlo e confrontarlo" },
                { label: "Stesso input", value: "Sempre lo stesso UUID" },
                { label: "Standard", value: "RFC 9562, sezione 5.3" },
            ],
            how: [
                {
                    title: "Unione",
                    text: "I byte del nome vanno dopo i 16 byte dell'UUID dello spazio dei nomi.",
                },
                { title: "Hash", text: "MD5 dà 128 bit." },
                {
                    title: "Versione e variante",
                    text: "La 13ª cifra viene impostata a 3, e i primi due bit della 17ª a 10.",
                },
            ],
            when: "Solo per adattarti a un sistema che usa v3. Per qualcosa di nuovo, v5: anche lo standard consiglia v5 al posto di v3.",
            cautions: [
                "Chi riesce a indovinare il nome può ricavare l'UUID.",
                "MD5 non si usa più per la sicurezza. Non usare v3 come segreto o come firma.",
            ],
        },
        v8: {
            summary: [
                "Sono impostate solo la versione (8) e la variante; gli altri 122 bit li decide chi lo genera. Contiene ciò che decide chi lo genera: una struttura del tempo che nessun'altra versione ha, un altro hash, i numeri propri di un sistema.",
                "Anche un UUID basato su un nome e generato con un hash più recente di SHA-1, come SHA-256, deve essere v8 e non v5, dice lo standard (sezione 5.5): lo schema qui sotto ne è un esempio.",
                "Qui i bit di versione e di variante vengono scritti sopra le 32 cifre esadecimali che inserisci.",
            ],
            facts: [
                { label: "Generato da", value: "122 bit scelti da chi lo genera" },
                { label: "Ordinamento", value: "Dipende dalla struttura" },
                { label: "Rivela", value: "Dipende dalla struttura" },
                { label: "Unicità", value: "Non garantita: dipende da chi lo genera" },
                { label: "Standard", value: "RFC 9562, sezione 5.8; esempi nell'appendice B" },
            ],
            layoutNote:
                "L'esempio dell'appendice B.1 (una struttura che contiene un tempo). Solo chi lo genera sa cosa c'è e dove.",
            how: [
                {
                    title: "Contenuto",
                    text: "Decidere cosa contengono i 122 bit: qui sei tu a scrivere le 32 cifre.",
                },
                { title: "Versione", text: "La 13ª cifra viene impostata a 8." },
                {
                    title: "Variante",
                    text: "I primi due bit della 17ª cifra vengono impostati a 10. Il resto rimane come inserito.",
                },
            ],
            when: "Quando un sistema ha bisogno di una struttura propria. Nulla garantisce che altri la leggano allo stesso modo.",
            cautions: [
                "Lo standard dice di non dare per scontato che un v8 sia unico (sezione 5.8). Tenere distinti i valori spetta a chi li genera.",
                "Leggere un v8 non dice altro che la versione e la variante: neanche la scheda Leggi scompone il resto.",
            ],
        },
        nil: {
            summary: [
                "L'UUID con tutti i 128 bit a 0.",
                "Anche i suoi bit di versione e di variante sono 0, quindi non è la variante di questo standard. La scheda Leggi lo mostra come Nil, non come una versione.",
            ],
            facts: [
                { label: "Valore", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Ordinamento", value: "Il più piccolo UUID" },
                { label: "Standard", value: "RFC 9562, sezione 5.9" },
            ],
            layoutNote: "Nessun campo: tutti i 128 bit sono 0.",
            how: [],
            when: "Per indicare «nessun valore» dove va un UUID.",
            cautions: ["Nil è uguale per tutti. Non usarlo come ID di nulla."],
        },
        max: {
            summary: [
                "L'UUID con tutti i 128 bit a 1.",
                "I suoi bit di variante sono 111, che non sono quelli di questo standard (sono riservati per il futuro). La scheda Leggi lo mostra come Max.",
            ],
            facts: [
                { label: "Valore", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Ordinamento", value: "Il più grande UUID" },
                { label: "Standard", value: "RFC 9562, sezione 5.10" },
            ],
            layoutNote: "Nessun campo: tutti i 128 bit sono 1.",
            how: [],
            when: "Per occupare un posto che richiede il valore più grande, come la fine di un elenco.",
            cautions: ["Max è uguale per tutti. Non usarlo come ID di nulla."],
        },
    },
    privacy: "Gli UUID generati e il testo incollato non lasciano mai questo dispositivo.",
};
