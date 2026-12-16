import type { Explanation } from "./table";

export const de: Explanation = {
    overview: {
        title: "Was eine UUID ist",
        intro: [
            "Eine UUID ist eine 128-Bit-Kennung (16 Byte), meist geschrieben als 32 Hexadezimalziffern in Gruppen zu 8-4-4-4-12. Sie ist so angelegt, dass unabhängig voneinander erzeugte Werte – ohne Rückfrage und ohne irgendwo registriert zu werden – nicht kollidieren. Deshalb wird sie für IDs verwendet, die an vielen Stellen zugleich entstehen: Datenbankschlüssel sowie IDs von Dateien, Nachrichten und Anfragen.",
            "Wie UUIDs erzeugt und gelesen werden, legt der Standard RFC 9562 fest. Eine GUID ist dasselbe. Dieses Tool erzeugt und liest jede Version des Standards.",
        ],
        anatomyTitle: "Wie sie aussieht",
        anatomyCaption:
            "Das v4-Beispiel des Standards (Anhang A). Die 13. Ziffer, 4, ist die Version; die ersten beiden Bits, 10, der 17. Ziffer, 9 (binär 1001), sind die Variante dieses Standards. Was die übrigen Ziffern enthalten, hängt von der Version ab – dazu eine Version aus der Liste wählen.",
        versionDigit: "Version",
        variantDigit: "Variante",
        glanceTitle: "Die Versionen auf einen Blick",
        glanceHead: {
            kind: "Version",
            made: "Erzeugt aus",
            sorted: "Sortiert in Erzeugungsreihenfolge",
            shows: "Was der Wert verrät",
        },
        glance: {
            v4: { made: "Zufallsbits", sorted: "Nein", shows: "Nichts" },
            v7: { made: "Unix-Zeit + Zufallsbits", sorted: "Ja", shows: "Wann sie erzeugt wurde" },
            v1: { made: "Zeit + Clock-Sequenz + Knoten", sorted: "Nein", shows: "Wann sie erzeugt wurde, den Knoten" },
            v6: {
                made: "Dasselbe wie v1 – Zeit vom oberen Ende her",
                sorted: "Ja",
                shows: "Wann sie erzeugt wurde, den Knoten",
            },
            v5: { made: "SHA-1 aus Namensraum und Name", sorted: "Nein", shows: "Nichts" },
            v3: { made: "MD5 aus Namensraum und Name", sorted: "Nein", shows: "Nichts" },
            v8: { made: "Was ihr Erzeuger wählt", sorted: "Hängt vom Aufbau ab", shows: "Hängt vom Aufbau ab" },
            nil: { made: "Alle Bits 0", sorted: "Die kleinste", shows: "—" },
            max: { made: "Alle Bits 1", sorted: "Die größte", shows: "—" },
        },
        adviceTitle: "Welche wählen",
        advice: {
            default: {
                title: "Ohne besonderen Grund",
                text: "v4 verwenden. Bei 122 Zufallsbits ist eine Kollision keine Sorge, und der Wert verrät nichts.",
            },
            sorted: {
                title: "Für Schlüssel, die sich ansammeln und sortiert werden",
                text: "v7 verwenden. Sie sortiert sich in Erzeugungsreihenfolge, neue Werte kommen also ans Ende eines Index. Dafür verrät sie, wann sie erzeugt wurde.",
            },
            named: {
                title: "Wenn derselbe Name immer dieselbe ID ergeben muss",
                text: "v5 verwenden. v3 ist der ältere Weg mit MD5, und der Standard empfiehlt v5 statt v3.",
            },
            legacy: {
                title: "Passend zu einem vorhandenen System",
                text: "v1 oder v6 nur verwenden, um zu einem System zu passen, das sie nutzt. Der Standard empfiehlt, wo möglich v7 zu verwenden.",
            },
        },
        cautionsTitle: "Vorsicht",
        cautions: [
            "Eine UUID ist kein Geheimnis und darf nicht als Passwort, Sitzungstoken oder Zugriffsschlüssel dienen – als nichts, was jedem Zutritt gewährt, der sie kennt. Der Standard (Abschnitt 8) sagt dasselbe.",
            "v1, v6 und v7 enthalten den Zeitpunkt ihrer Erzeugung, für jeden lesbar (im Tab „Lesen“). Wo dieser Zeitpunkt nicht sichtbar sein darf, v4 verwenden.",
            "Manche Programme schreiben die MAC-Adresse des Geräts in den Knoten von v1 und v6. Eine solche UUID kann das Gerät identifizieren, das sie erzeugt hat.",
            "v3 und v5 entstehen aus einem Namen. Wer den Namen erraten kann, kann die UUID ermitteln.",
        ],
    },
    labels: {
        list: "Seiten der Erklärungen",
        groups: {
            random: "Zufall",
            time: "Zeit",
            name: "Name",
            custom: "Benutzerdefiniert",
            special: "Sonderwerte",
        },
        facts: "Auf einen Blick",
        layout: "Was die Ziffern enthalten",
        layoutCaption: "Das Beispiel des Standards. Die Farbe unter jeder Ziffer ist ihr Feld in der Tabelle darunter.",
        head: { field: "Feld", bits: "Bits", value: "Wert", meaning: "Bedeutung" },
        bitsCount: "{bits} Bit",
        fields: {
            time_low: "Zeit, unterer Teil",
            time_mid: "Zeit, mittlerer Teil",
            time_high: "Zeit, oberer Teil",
            unix_ts_ms: "Unix-Zeit (Millisekunden)",
            ver: "Version",
            var: "Variante – 10: dieser Standard",
            clock_seq: "Clock-Sequenz",
            node: "Knoten",
            rand_a: "Zufällig – beim Erzeugen hier ein Zähler",
            rand_b: "Zufällig",
            random_a: "Zufällig",
            random_b: "Zufällig",
            random_c: "Zufällig",
            md5_high: "MD5-Hash",
            md5_mid: "MD5-Hash",
            md5_low: "MD5-Hash",
            sha1_high: "SHA-1-Hash",
            sha1_mid: "SHA-1-Hash",
            sha1_low: "SHA-1-Hash",
            custom_a: "Vom Erzeuger gewählt",
            custom_b: "Vom Erzeuger gewählt",
            custom_c: "Vom Erzeuger gewählt",
        },
        timeRead: "Eingetragene Zeit",
        nodeRandom: "Das Multicast-Bit des Knotens ist 1 – ein zufällig erzeugter Knoten.",
        nodeMac: "Das Multicast-Bit des Knotens ist 0 – es kann die MAC-Adresse eines Geräts sein.",
        how: "So wird sie erzeugt",
        when: "Wann verwenden",
        cautions: "Vorsicht",
        related: "Siehe auch",
        collision: {
            title: "Die Wahrscheinlichkeit einer Kollision",
            caption:
                "Wie viele v4-UUIDs, bis zwei davon gleich sind? Die Wahrscheinlichkeit, berechnet aus 122 Zufallsbits. Es braucht etwa 2,7×10¹⁸ – eine Milliarde pro Sekunde, etwa 86 Jahre lang –, um 50 % zu erreichen.",
            x: "Erzeugte UUIDs",
            y: "Wahrscheinlichkeit, dass zwei gleich sind",
            count: "Erzeugt",
            chance: "Wahrscheinlichkeit",
            half: "50 %",
        },
        sorting: {
            title: "Sortiert",
            caption:
                "32 v4- und 32 v7-UUIDs, eben auf diesem Gerät erzeugt und dann sortiert. Waagerecht: die Erzeugungsreihenfolge; senkrecht: der Platz nach dem Sortieren. v7 liegt auf der Diagonale – jeder neue Wert kommt ganz ans Ende. v4 ist verstreut – jeder neue Wert landet irgendwo.",
            made: "Erzeugungsreihenfolge",
            rank: "Platz nach dem Sortieren",
            again: "Neu erzeugen",
            appended: "Ans Ende gekommen: {appended}/{count}",
            point: "Als {made}. erzeugt → sortiert auf Platz {rank}",
        },
        reorder: {
            title: "v1 und v6",
            caption:
                "Die v1- und v6-Beispiele des Standards bestehen aus derselben Zeit, derselben Clock-Sequenz und demselben Knoten. v1 schreibt zuerst den unteren Teil der Zeit; v6 schreibt sie vom oberen Ende abwärts. Daher ist v6, als Text sortiert, in zeitlicher Reihenfolge, v1 dagegen nicht.",
            time: "Zeit (60 Bit)",
            high: "Oberer Teil",
            mid: "Mittlerer Teil",
            low: "Unterer Teil",
        },
        hash: {
            title: "Vom Namen zur UUID",
            caption:
                "Das Beispiel des Standards (Anhang A). Die zwei Ziffern, die sich ändern, sind Version und Variante.",
            namespace: "Namensraum (DNS)",
            name: "Name (UTF-8)",
            digest: "{algorithm}-Hash – {bits} Bit",
            dropped: "Die übrigen {bits} Bit werden verworfen",
            stamped: "Die UUID, mit eingetragener Version und Variante",
        },
        stamp: {
            title: "Version und Variante über die eigenen Ziffern schreiben",
            caption:
                "Das Beispiel des Standards in Anhang B.2 – die ersten 32 Ziffern des SHA-256 eines Namens. Die 13. Ziffer wird zu 8; die 17., 9 (1001), beginnt schon mit 10 und bleibt daher, wie sie ist.",
            input: "Eingabe: 32 Ziffern",
            output: "v8",
        },
        order: {
            title: "Sortiert",
            caption:
                "Die Beispiele dieser Seiten, die kleinste zuerst. Nil steht immer am Anfang und Max immer am Ende.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "Die zufällige UUID. Von ihren 128 Bits sind alle 122 außer Version (4 Bits) und Variante (2 Bits) zufällig.",
                "Der Wert bedeutet nichts: Er zeigt weder, wann, noch, wo er erzeugt wurde.",
            ],
            facts: [
                { label: "Erzeugt aus", value: "122 Zufallsbits" },
                { label: "Sortierung", value: "Sortiert sich nicht" },
                { label: "Verrät", value: "Nichts" },
                { label: "50 % Kollisionswahrscheinlichkeit", value: "Bei etwa 2,7×10¹⁸ erzeugten UUIDs" },
                { label: "Standard", value: "RFC 9562, Abschnitt 5.4" },
            ],
            how: [
                {
                    title: "Zufallsbits",
                    text: "128 Bit aus einer kryptografisch sicheren Zufallsquelle – hier crypto.getRandomValues des Browsers.",
                },
                { title: "Version", text: "Die 13. Ziffer wird auf 4 gesetzt." },
                {
                    title: "Variante",
                    text: "Die ersten beiden Bits der 17. Ziffer werden auf 10 gesetzt. Der Rest bleibt zufällig.",
                },
            ],
            when: "Ohne besonderen Grund – für die meisten Kennungen. Sie taugt als Datenbankschlüssel, aber jeder neue Wert landet irgendwo im Index; für sehr große Tabellen ist daher v7 besser (Standard, Abschnitt 2.1).",
            cautions: [
                "Zufällig heißt nicht geheim. Der Standard (Abschnitt 8) rät, nicht davon auszugehen, dass eine UUID schwer zu erraten ist.",
                "Die Wahrscheinlichkeit oben gilt für gleichmäßig zufällige Bits. Der Standard verlangt eine kryptografisch sichere Zufallsquelle (Abschnitt 6.9).",
            ],
        },
        v7: {
            summary: [
                "Die ersten 48 Bits enthalten die Unix-Zeit (Millisekunden seit 1970), der Rest Zufallsbits. Deshalb sortiert sie sich in Erzeugungsreihenfolge, und der Zeitpunkt der Erzeugung lässt sich aus ihr ablesen.",
                "Mehrere in derselben Millisekunde erzeugte UUIDs sind durch die Zeit allein nicht geordnet. Hier sind die 12 Bits direkt nach der Zeit (rand_a) ein Zähler, der die Erzeugungsreihenfolge auch innerhalb einer Millisekunde einhält (die erste Methode aus Abschnitt 6.2).",
            ],
            facts: [
                {
                    label: "Erzeugt aus",
                    value: "48 Bit Unix-Zeit + 12-Bit-Zähler + 62 Zufallsbits (so, wie hier erzeugt)",
                },
                { label: "Sortierung", value: "In Erzeugungsreihenfolge" },
                { label: "Verrät", value: "Wann sie erzeugt wurde (auf die Millisekunde genau)" },
                { label: "Zeitbereich", value: "1970 bis zum Jahr 10889" },
                { label: "Standard", value: "RFC 9562, Abschnitte 5.7 und 6.2" },
            ],
            how: [
                {
                    title: "Zeit",
                    text: "Die aktuelle Zeit in Millisekunden seit 1970-01-01 00:00 UTC kommt in die ersten 48 Bits.",
                },
                { title: "Version", text: "Die 13. Ziffer wird auf 7 gesetzt." },
                {
                    title: "Zähler",
                    text: "Der erste Wert in einer neuen Millisekunde setzt die 12 Bits zufällig (das oberste Bit auf 0, damit der Zähler nicht überläuft); jeder weitere in derselben Millisekunde zählt eins hoch. Eine zurückgehende Uhr erzeugt nie einen kleineren Wert als den vorigen.",
                },
                {
                    title: "Variante und Rest",
                    text: "Die Variante wird auf 10 gesetzt; die übrigen 62 Bits sind zufällig.",
                },
            ],
            when: "Datenbankschlüssel sowie Datensätze, Ereignisse und Logs, die sich in zeitlicher Reihenfolge ansammeln. Auch der Standard empfiehlt, wo möglich v7 statt v1 und v6 zu verwenden (Abschnitt 5.7).",
            cautions: [
                "Sie verrät auf die Millisekunde, wann sie erzeugt wurde. Wo das nicht bekannt werden darf, v4 verwenden.",
                "Geht die Uhr des Geräts falsch, ist auch die eingetragene Zeit falsch.",
            ],
        },
        v1: {
            summary: [
                "Besteht aus einer 60-Bit-Zeit (100-Nanosekunden-Intervalle seit dem 15. Oktober 1582), einer 14-Bit-Clock-Sequenz und einem 48-Bit-Knoten.",
                "Die Zeit wird mit dem unteren Teil zuerst geschrieben, daher bringt das Sortieren des Textes sie nicht in zeitliche Reihenfolge – siehe die Zeichnung unten.",
                "Der Knoten war als MAC-Adresse des Geräts gedacht; hier ist er zufällig (Standard, Abschnitt 6.10 – mit dem Multicast-Bit auf 1).",
            ],
            facts: [
                { label: "Erzeugt aus", value: "60 Bit Zeit + 14-Bit-Clock-Sequenz + 48-Bit-Knoten" },
                {
                    label: "Sortierung",
                    value: "Sortiert sich nicht – die 32 Bit Zeit vorne laufen etwa alle 7 Minuten (429 Sekunden) wieder von vorn",
                },
                { label: "Verrät", value: "Wann sie erzeugt wurde (auf 100 Nanosekunden genau), den Knoten" },
                { label: "Zeitbereich", value: "1582 bis zum Jahr 5236" },
                { label: "Standard", value: "RFC 9562, Abschnitt 5.1" },
            ],
            how: [
                {
                    title: "Zeit",
                    text: "Die aktuelle Zeit in 100-Nanosekunden-Intervallen seit 1582-10-15 00:00 UTC. Mehrere in derselben Millisekunde erzeugte UUIDs zählen jeweils eins hoch, sodass keine zwei gleich sind.",
                },
                {
                    title: "Aufteilung",
                    text: "Die 60 Bits werden in die unteren 32 (time_low), die mittleren 16 (time_mid) und die oberen 12 (time_high) aufgeteilt und in dieser Reihenfolge geschrieben, mit der Version 1 vor time_high.",
                },
                {
                    title: "Clock-Sequenz und Knoten",
                    text: "Einmal zufällig gewählt, solange diese Seite offen ist, und dann beibehalten. Das Multicast-Bit des Knotens wird auf 1 gesetzt.",
                },
            ],
            when: "Passend zu einem System, das v1 verwendet. Für Neues v7.",
            cautions: [
                "Sie verrät auf 100 Nanosekunden genau, wann sie erzeugt wurde.",
                "Eine von einem anderen Programm erzeugte v1 kann im Knoten die MAC-Adresse des Geräts enthalten, über die sich dieses Gerät identifizieren lässt. Der Standard rät, keine MAC-Adressen in UUIDs zu schreiben (Abschnitt 8).",
            ],
        },
        v6: {
            summary: [
                "Dieselbe Zeit, Clock-Sequenz und derselbe Knoten wie bei v1, nur wird die Zeit vom oberen Ende abwärts geschrieben. Deshalb sortiert sie sich in Erzeugungsreihenfolge.",
                "Hier erhält, wie vom Standard empfohlen, jede UUID eine neue zufällige Clock-Sequenz und einen neuen zufälligen Knoten (Abschnitt 5.6).",
            ],
            facts: [
                {
                    label: "Erzeugt aus",
                    value: "Dasselbe wie v1 – 60 Bit Zeit + 14-Bit-Clock-Sequenz + 48-Bit-Knoten",
                },
                { label: "Sortierung", value: "In Erzeugungsreihenfolge" },
                { label: "Verrät", value: "Wann sie erzeugt wurde (auf 100 Nanosekunden genau), den Knoten" },
                { label: "Zeitbereich", value: "1582 bis zum Jahr 5236" },
                { label: "Standard", value: "RFC 9562, Abschnitt 5.6" },
            ],
            how: [
                { title: "Zeit", text: "Wie bei v1 100-Nanosekunden-Intervalle seit 1582-10-15 00:00 UTC." },
                {
                    title: "Aufteilung",
                    text: "Die 60 Bits werden vom oberen Ende her geschrieben: 32 Bits, 16 Bits, die Version 6, dann die letzten 12 Bits.",
                },
                {
                    title: "Clock-Sequenz und Knoten",
                    text: "Für jede UUID zufällig gewählt. Das Multicast-Bit des Knotens wird auf 1 gesetzt.",
                },
            ],
            when: "Wenn ein System, das v1 verwendet, Sortierung braucht. Systeme, die v1 nicht verwenden, sollten laut Standard v7 nutzen (Abschnitt 5.6).",
            cautions: ["Wie v1 verrät sie auf 100 Nanosekunden genau, wann sie erzeugt wurde."],
        },
        v5: {
            summary: [
                "Entsteht, indem eine Namensraum-UUID und ein Name mit SHA-1 gehasht werden. Derselbe Namensraum und derselbe Name ergeben dieselbe UUID, egal wann und wo sie erzeugt wird.",
                "Der Standard nennt vier Namensräume – DNS (Domainnamen), URL, OID und X.500 DN –, und jede andere UUID kann ebenfalls als Namensraum dienen. Wie ein Name zu Bytes wird, sagt der Standard nicht; hier ist es UTF-8, Leerzeichen an beiden Enden eingeschlossen.",
            ],
            facts: [
                { label: "Erzeugt aus", value: "Namensraum-UUID + Name → die ersten 128 Bit von SHA-1 (160 Bit)" },
                { label: "Sortierung", value: "Sortiert sich nicht" },
                {
                    label: "Verrät",
                    value: "Nichts – aber wer den Namen errät, kann sie erneut erzeugen und vergleichen",
                },
                { label: "Gleiche Eingabe", value: "Immer dieselbe UUID" },
                { label: "Standard", value: "RFC 9562, Abschnitt 5.5" },
            ],
            how: [
                {
                    title: "Verbinden",
                    text: "Die Bytes des Namens kommen hinter die 16 Bytes der Namensraum-UUID.",
                },
                { title: "Hash", text: "SHA-1 liefert 160 Bit; nur die ersten 128 werden verwendet." },
                {
                    title: "Version und Variante",
                    text: "Die 13. Ziffer wird auf 5 gesetzt und die ersten beiden Bits der 17. auf 10.",
                },
            ],
            when: "Wenn ein Name immer dieselbe ID ergeben muss – etwa eine ID pro URL oder ein Schlüssel, der beim erneuten Erzeugen gleich ausfällt.",
            cautions: [
                "Wer den Namen erraten kann, kann die UUID ermitteln.",
                "SHA-1 wird nicht mehr für Sicherheitszwecke verwendet. v5 nicht als Geheimnis oder Signatur verwenden.",
            ],
        },
        v3: {
            summary: [
                "Wird wie v5 erzeugt, aber mit dem Hash MD5. MD5 liefert 128 Bit, die alle verwendet werden.",
                "Derselbe Namensraum und derselbe Name ergeben in v3 und in v5 unterschiedliche UUIDs.",
            ],
            facts: [
                { label: "Erzeugt aus", value: "Namensraum-UUID + Name → MD5 (128 Bit)" },
                { label: "Sortierung", value: "Sortiert sich nicht" },
                {
                    label: "Verrät",
                    value: "Nichts – aber wer den Namen errät, kann sie erneut erzeugen und vergleichen",
                },
                { label: "Gleiche Eingabe", value: "Immer dieselbe UUID" },
                { label: "Standard", value: "RFC 9562, Abschnitt 5.3" },
            ],
            how: [
                {
                    title: "Verbinden",
                    text: "Die Bytes des Namens kommen hinter die 16 Bytes der Namensraum-UUID.",
                },
                { title: "Hash", text: "MD5 liefert 128 Bit." },
                {
                    title: "Version und Variante",
                    text: "Die 13. Ziffer wird auf 3 gesetzt und die ersten beiden Bits der 17. auf 10.",
                },
            ],
            when: "Nur passend zu einem System, das v3 verwendet. Für Neues v5 – auch der Standard empfiehlt v5 statt v3.",
            cautions: [
                "Wer den Namen erraten kann, kann die UUID ermitteln.",
                "MD5 wird nicht mehr für Sicherheitszwecke verwendet. v3 nicht als Geheimnis oder Signatur verwenden.",
            ],
        },
        v8: {
            summary: [
                "Nur Version (8) und Variante sind festgelegt; über die übrigen 122 Bits bestimmt, wer sie erzeugt. Sie enthält, was ihr Erzeuger festlegt – einen Zeitaufbau, den keine andere Version hat, einen anderen Hash, die eigenen Nummern eines Systems.",
                "Auch eine namensbasierte UUID mit einem neueren Hash als SHA-1, etwa SHA-256, soll laut Standard eine v8 sein, keine v5 (Abschnitt 5.5) – die Zeichnung unten zeigt eine solche.",
                "Hier werden die Versions- und Variantenbits über die 32 eingegebenen Hexadezimalziffern geschrieben.",
            ],
            facts: [
                { label: "Erzeugt aus", value: "122 Bit, vom Erzeuger gewählt" },
                { label: "Sortierung", value: "Hängt vom Aufbau ab" },
                { label: "Verrät", value: "Hängt vom Aufbau ab" },
                { label: "Eindeutigkeit", value: "Nicht gesichert – Sache des Erzeugers" },
                { label: "Standard", value: "RFC 9562, Abschnitt 5.8; Beispiele in Anhang B" },
            ],
            layoutNote: "Das Beispiel aus Anhang B.1 (ein Aufbau mit einer Zeit). Was wo steht, weiß nur ihr Erzeuger.",
            how: [
                {
                    title: "Inhalt",
                    text: "Festlegen, was die 122 Bits enthalten – hier werden die 32 Ziffern eingegeben.",
                },
                { title: "Version", text: "Die 13. Ziffer wird auf 8 gesetzt." },
                {
                    title: "Variante",
                    text: "Die ersten beiden Bits der 17. Ziffer werden auf 10 gesetzt. Der Rest bleibt wie eingegeben.",
                },
            ],
            when: "Wenn ein System einen eigenen Aufbau braucht. Nichts sichert zu, dass andere ihn genauso lesen.",
            cautions: [
                "Der Standard rät, nicht davon auszugehen, dass eine v8 eindeutig ist (Abschnitt 5.8). Werte auseinanderzuhalten ist Sache ihres Erzeugers.",
                "Das Lesen einer v8 verrät nur Version und Variante – auch der Tab „Lesen“ zerlegt den Rest nicht.",
            ],
        },
        nil: {
            summary: [
                "Die UUID, deren 128 Bits alle 0 sind.",
                "Auch ihre Versions- und Variantenbits sind 0, daher ist sie nicht die Variante dieses Standards. Der Tab „Lesen“ zeigt sie als Nil, nicht als Version.",
            ],
            facts: [
                { label: "Wert", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Sortierung", value: "Die kleinste UUID" },
                { label: "Standard", value: "RFC 9562, Abschnitt 5.9" },
            ],
            layoutNote: "Keine Felder – alle 128 Bits sind 0.",
            how: [],
            when: "Um „kein Wert“ anzuzeigen, wo eine UUID hingehört.",
            cautions: ["Nil ist für alle gleich und taugt daher nicht als ID für irgendetwas."],
        },
        max: {
            summary: [
                "Die UUID, deren 128 Bits alle 1 sind.",
                "Ihre Variantenbits sind 111 und damit nicht die dieses Standards (sie sind für die Zukunft reserviert). Der Tab „Lesen“ zeigt sie als Max.",
            ],
            facts: [
                { label: "Wert", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Sortierung", value: "Die größte UUID" },
                { label: "Standard", value: "RFC 9562, Abschnitt 5.10" },
            ],
            layoutNote: "Keine Felder – alle 128 Bits sind 1.",
            how: [],
            when: "Um eine Stelle zu füllen, die den größten Wert braucht, etwa das Ende einer Liste.",
            cautions: ["Max ist für alle gleich und taugt daher nicht als ID für irgendetwas."],
        },
    },
    privacy: "Erzeugte UUIDs und eingefügter Text verlassen dieses Gerät nie.",
};
