import type { Explanation } from "./table";

export const es419: Explanation = {
    overview: {
        title: "Qué es un UUID",
        intro: [
            "Un UUID es un identificador de 128 bits (16 bytes) que suele escribirse como 32 dígitos hexadecimales en grupos de 8-4-4-4-12. Está pensado para que los valores creados por separado, sin consultar ni registrar nada en ningún lugar, no coincidan, y por eso se usa para los ID que se crean en muchos lugares a la vez: claves de bases de datos e ID de archivos, mensajes y solicitudes.",
            "Cómo se generan y se leen los UUID lo define el estándar RFC 9562. Un GUID es lo mismo. Esta herramienta genera y lee todas las versiones del estándar.",
        ],
        anatomyTitle: "Cómo es",
        anatomyCaption:
            "El ejemplo de v4 del estándar (apéndice A). El dígito 13, 4, es la versión; los dos primeros bits, 10, del dígito 17, 9 (1001 en binario), son la variante de este estándar. Lo que contienen los demás dígitos depende de la versión: elige una en la lista.",
        versionDigit: "Versión",
        variantDigit: "Variante",
        glanceTitle: "Las versiones de un vistazo",
        glanceHead: {
            kind: "Versión",
            made: "Se genera con",
            sorted: "Mantiene el orden de generación",
            shows: "Qué revela el valor",
        },
        glance: {
            v4: { made: "Bits aleatorios", sorted: "No", shows: "Nada" },
            v7: { made: "Tiempo Unix + bits aleatorios", sorted: "Sí", shows: "Cuándo se generó" },
            v1: { made: "Tiempo + secuencia de reloj + nodo", sorted: "No", shows: "Cuándo se generó, el nodo" },
            v6: {
                made: "Lo mismo que v1, con el tiempo desde su parte alta",
                sorted: "Sí",
                shows: "Cuándo se generó, el nodo",
            },
            v5: { made: "SHA-1 de un espacio de nombres y un nombre", sorted: "No", shows: "Nada" },
            v3: { made: "MD5 de un espacio de nombres y un nombre", sorted: "No", shows: "Nada" },
            v8: {
                made: "Lo que decida quien lo genera",
                sorted: "Depende de la estructura",
                shows: "Depende de la estructura",
            },
            nil: { made: "Todos los bits en 0", sorted: "El menor", shows: "—" },
            max: { made: "Todos los bits en 1", sorted: "El mayor", shows: "—" },
        },
        adviceTitle: "Cuál elegir",
        advice: {
            default: {
                title: "Si no hay un motivo concreto",
                text: "Usa v4. Con sus 122 bits aleatorios no hay que preocuparse por las colisiones, y el valor no revela nada.",
            },
            sorted: {
                title: "Para claves que se acumulan y se ordenan",
                text: "Usa v7. Mantiene el orden de generación, así que los valores nuevos van al final del índice. Eso sí, revela cuándo se generó.",
            },
            named: {
                title: "Cuando el mismo nombre debe dar siempre el mismo ID",
                text: "Usa v5. v3 es la forma antigua, con MD5, y el estándar recomienda v5 en su lugar.",
            },
            legacy: {
                title: "Para ser compatible con un sistema que ya está en uso",
                text: "Usa v1 o v6 solo para ser compatible con un sistema que los usa. El estándar recomienda usar v7 siempre que sea posible.",
            },
        },
        cautionsTitle: "Precauciones",
        cautions: [
            "Un UUID no es un secreto. No lo uses como contraseña, token de sesión o clave de acceso, ni para nada que deje entrar a quien lo conozca. El estándar (sección 8) dice lo mismo.",
            "v1, v6 y v7 llevan el momento en que se generaron, y cualquiera puede leerlo (pestaña Leer). Si ese momento no debe verse, usa v4.",
            "Algunos programas ponen la dirección MAC del dispositivo en el nodo de v1 y v6. Un UUID así puede identificar el dispositivo que lo generó.",
            "v3 y v5 salen de un nombre. Quien pueda adivinar el nombre puede averiguar el UUID.",
        ],
    },
    labels: {
        list: "Páginas de la guía",
        groups: {
            random: "Aleatorio",
            time: "Tiempo",
            name: "Nombre",
            custom: "Personalizado",
            special: "Valores especiales",
        },
        facts: "Resumen",
        layout: "Qué contiene cada dígito",
        layoutCaption: "El ejemplo del estándar. El color bajo cada dígito indica su campo en la tabla de abajo.",
        head: { field: "Campo", bits: "Bits", value: "Valor", meaning: "Significado" },
        bitsCount: "{bits} bits",
        fields: {
            time_low: "Tiempo, parte baja",
            time_mid: "Tiempo, parte media",
            time_high: "Tiempo, parte alta",
            unix_ts_ms: "Tiempo Unix (milisegundos)",
            ver: "Versión",
            var: "Variante — 10: este estándar",
            clock_seq: "Secuencia de reloj",
            node: "Nodo",
            rand_a: "Aleatorio — un contador si se genera aquí",
            rand_b: "Aleatorio",
            random_a: "Aleatorio",
            random_b: "Aleatorio",
            random_c: "Aleatorio",
            md5_high: "Hash MD5",
            md5_mid: "Hash MD5",
            md5_low: "Hash MD5",
            sha1_high: "Hash SHA-1",
            sha1_mid: "Hash SHA-1",
            sha1_low: "Hash SHA-1",
            custom_a: "Lo elige quien lo genera",
            custom_b: "Lo elige quien lo genera",
            custom_c: "Lo elige quien lo genera",
        },
        timeRead: "Fecha y hora registradas",
        nodeRandom: "El bit multicast del nodo es 1: es un nodo generado al azar.",
        nodeMac: "El bit multicast del nodo es 0: puede ser la dirección MAC de un dispositivo.",
        how: "Cómo se genera",
        when: "Cuándo usarlo",
        cautions: "Precauciones",
        related: "Ver también",
        collision: {
            title: "La probabilidad de colisión",
            caption:
                "¿Cuántos UUID v4 se necesitan para que dos coincidan? La probabilidad, calculada a partir de 122 bits aleatorios. Se necesitan unos 2.7×10¹⁸ (mil millones por segundo durante unos 86 años) para llegar al 50%.",
            x: "UUID generados",
            y: "Probabilidad de que dos cualesquiera coincidan",
            count: "Generados",
            chance: "Probabilidad",
            half: "50%",
        },
        sorting: {
            title: "Ordenados",
            caption:
                "32 UUID v4 y 32 v7 generados ahora mismo en este dispositivo y luego ordenados. En horizontal, el orden de generación; en vertical, la posición después de ordenar. v7 queda en la diagonal: cada valor nuevo va justo al final. v4 queda disperso: cada valor nuevo cae en cualquier lugar.",
            made: "Orden de generación",
            rank: "Posición después de ordenar",
            again: "Generar de nuevo",
            appended: "Al final: {appended}/{count}",
            point: "{made}.º generado → {rank}.º al ordenar",
        },
        reorder: {
            title: "v1 y v6",
            caption:
                "Los ejemplos de v1 y v6 del estándar se forman con el mismo tiempo, la misma secuencia de reloj y el mismo nodo. v1 escribe primero la parte baja del tiempo; v6 lo escribe desde la parte alta hacia abajo. Por eso v6, ordenado como texto, queda en orden cronológico, y v1 no.",
            time: "Tiempo (60 bits)",
            high: "Parte alta",
            mid: "Parte media",
            low: "Parte baja",
        },
        hash: {
            title: "De un nombre a un UUID",
            caption: "El ejemplo del estándar (apéndice A). Los dos dígitos que cambian son la versión y la variante.",
            namespace: "Espacio de nombres (DNS)",
            name: "Nombre (UTF-8)",
            digest: "Hash {algorithm} — {bits} bits",
            dropped: "Los {bits} bits sobrantes se descartan",
            stamped: "El UUID, con la versión y la variante escritas",
        },
        stamp: {
            title: "Escribir la versión y la variante sobre tus dígitos",
            caption:
                "El ejemplo del apéndice B.2 del estándar: los primeros 32 dígitos del SHA-256 de un nombre. El dígito 13 pasa a ser 8; el 17, 9 (1001), ya empieza por 10, así que no cambia.",
            input: "32 dígitos de entrada",
            output: "v8",
        },
        order: {
            title: "Ordenados",
            caption:
                "Los ejemplos de estas páginas, de menor a mayor. Nil va siempre el primero y Max siempre el último.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "El UUID aleatorio. De sus 128 bits, los 122 que no son la versión (4 bits) ni la variante (2 bits) son aleatorios.",
                "El valor no significa nada: no revela cuándo ni dónde se generó.",
            ],
            facts: [
                { label: "Se genera con", value: "122 bits aleatorios" },
                { label: "Ordenamiento", value: "No mantiene el orden de generación" },
                { label: "Revela", value: "Nada" },
                { label: "50% de probabilidad de colisión", value: "Al generar unos 2.7×10¹⁸" },
                { label: "Estándar", value: "RFC 9562, sección 5.4" },
            ],
            how: [
                {
                    title: "Bits aleatorios",
                    text: "128 bits de una fuente aleatoria criptográficamente segura; aquí, crypto.getRandomValues del navegador.",
                },
                { title: "Versión", text: "El dígito 13 se establece en 4." },
                {
                    title: "Variante",
                    text: "Los dos primeros bits del dígito 17 se establecen en 10. El resto sigue siendo aleatorio.",
                },
            ],
            when: "Si no hay un motivo concreto: la mayoría de los identificadores. Sirve como clave de base de datos, pero cada valor nuevo cae en cualquier punto del índice, así que para tablas muy grandes es mejor v7 (estándar, sección 2.1).",
            cautions: [
                "Aleatorio no significa secreto. El estándar (sección 8) dice que no hay que asumir que un UUID es difícil de adivinar.",
                "La probabilidad de arriba aplica para bits uniformemente aleatorios. El estándar indica que se use una fuente aleatoria criptográficamente segura (sección 6.9).",
            ],
        },
        v7: {
            summary: [
                "Los primeros 48 bits contienen el tiempo Unix (milisegundos desde 1970); el resto, bits aleatorios. Por eso mantiene el orden de generación, y de él se puede leer cuándo se generó.",
                "Si se generan varios en el mismo milisegundo, el tiempo por sí solo no los ordena. Aquí, los 12 bits que siguen al tiempo (rand_a) son un contador que mantiene el orden de generación también dentro de un mismo milisegundo (el primer método de la sección 6.2).",
            ],
            facts: [
                {
                    label: "Se genera con",
                    value: "48 bits de tiempo Unix + un contador de 12 bits + 62 bits aleatorios (tal como se genera aquí)",
                },
                { label: "Ordenamiento", value: "Por orden de generación" },
                { label: "Revela", value: "Cuándo se generó (al milisegundo)" },
                { label: "Rango de tiempo", value: "De 1970 al año 10889" },
                { label: "Estándar", value: "RFC 9562, secciones 5.7 y 6.2" },
            ],
            how: [
                {
                    title: "Tiempo",
                    text: "La hora actual, en milisegundos desde 1970-01-01 00:00 UTC, va en los primeros 48 bits.",
                },
                { title: "Versión", text: "El dígito 13 se establece en 7." },
                {
                    title: "Contador",
                    text: "El primer valor de cada milisegundo nuevo empieza los 12 bits al azar (con el bit superior en 0, para que no se desborde); cada uno de los siguientes en el mismo milisegundo suma uno. Aunque el reloj retroceda, nunca se genera un valor menor que el anterior.",
                },
                {
                    title: "Variante y el resto",
                    text: "La variante se establece en 10; los 62 bits restantes son aleatorios.",
                },
            ],
            when: "Claves de bases de datos, y registros, eventos y logs que se acumulan en orden cronológico. El estándar también recomienda usar v7 en lugar de v1 y v6 siempre que sea posible (sección 5.7).",
            cautions: [
                "Revela cuándo se generó, al milisegundo. Si eso no debe saberse, usa v4.",
                "Si el reloj del dispositivo está mal, la hora registrada también lo estará.",
            ],
        },
        v1: {
            summary: [
                "Se forma con un tiempo de 60 bits (intervalos de 100 nanosegundos desde el 15 de octubre de 1582), una secuencia de reloj de 14 bits y un nodo de 48 bits.",
                "El tiempo se escribe empezando por la parte baja, así que al ordenar el texto no queda en orden cronológico; mira el dibujo de abajo.",
                "El nodo iba a ser la dirección MAC del dispositivo; aquí es aleatorio (estándar, sección 6.10, con el bit multicast en 1).",
            ],
            facts: [
                {
                    label: "Se genera con",
                    value: "60 bits de tiempo + secuencia de reloj de 14 bits + nodo de 48 bits",
                },
                {
                    label: "Ordenamiento",
                    value: "No mantiene el orden de generación: los 32 bits de tiempo del principio dan la vuelta cada 7 minutos, más o menos (429 segundos)",
                },
                { label: "Revela", value: "Cuándo se generó (con precisión de 100 nanosegundos), el nodo" },
                { label: "Rango de tiempo", value: "De 1582 al año 5236" },
                { label: "Estándar", value: "RFC 9562, sección 5.1" },
            ],
            how: [
                {
                    title: "Tiempo",
                    text: "La hora actual, en intervalos de 100 nanosegundos desde 1582-10-15 00:00 UTC. Si se generan varios en el mismo milisegundo, cada uno suma uno, así que ninguno se repite.",
                },
                {
                    title: "División",
                    text: "Los 60 bits se dividen en los 32 bajos (time_low), los 16 del medio (time_mid) y los 12 altos (time_high), que se escriben en ese orden, con la versión 1 delante de time_high.",
                },
                {
                    title: "Secuencia de reloj y nodo",
                    text: "Se eligen al azar una vez mientras esta página está abierta y luego se mantienen. El bit multicast del nodo se establece en 1.",
                },
            ],
            when: "Para ser compatible con un sistema que usa v1. Para algo nuevo, v7.",
            cautions: [
                "Revela cuándo se generó, con precisión de 100 nanosegundos.",
                "Un v1 generado por otro programa puede llevar en su nodo la dirección MAC del dispositivo, y con ella se puede identificar ese dispositivo. El estándar dice que no se pongan direcciones MAC en los UUID (sección 8).",
            ],
        },
        v6: {
            summary: [
                "El mismo tiempo, la misma secuencia de reloj y el mismo nodo que v1, con el tiempo escrito desde su parte alta hacia abajo. Por eso mantiene el orden de generación.",
                "Aquí, como recomienda el estándar, cada UUID recibe una secuencia de reloj y un nodo aleatorios nuevos (sección 5.6).",
            ],
            facts: [
                {
                    label: "Se genera con",
                    value: "Lo mismo que v1: 60 bits de tiempo + secuencia de reloj de 14 bits + nodo de 48 bits",
                },
                { label: "Ordenamiento", value: "Por orden de generación" },
                { label: "Revela", value: "Cuándo se generó (con precisión de 100 nanosegundos), el nodo" },
                { label: "Rango de tiempo", value: "De 1582 al año 5236" },
                { label: "Estándar", value: "RFC 9562, sección 5.6" },
            ],
            how: [
                { title: "Tiempo", text: "Como en v1, intervalos de 100 nanosegundos desde 1582-10-15 00:00 UTC." },
                {
                    title: "División",
                    text: "Los 60 bits se escriben desde la parte alta: 32 bits, 16 bits, la versión 6 y luego los últimos 12 bits.",
                },
                {
                    title: "Secuencia de reloj y nodo",
                    text: "Se eligen al azar para cada UUID. El bit multicast del nodo se establece en 1.",
                },
            ],
            when: "Cuando un sistema que usa v1 necesita ordenar. Los sistemas que no usan v1 deberían usar v7, dice el estándar (sección 5.6).",
            cautions: ["Como v1, revela cuándo se generó, con precisión de 100 nanosegundos."],
        },
        v5: {
            summary: [
                "Se genera aplicando SHA-1 a un UUID de espacio de nombres y un nombre. El mismo espacio de nombres y el mismo nombre dan el mismo UUID, se genere cuando se genere y donde se genere.",
                "El estándar define cuatro espacios de nombres (DNS para nombres de dominio, URL, OID y X.500 DN), y cualquier otro UUID puede servir como espacio de nombres. El estándar no dice cómo se convierte un nombre en bytes; aquí se usa UTF-8, incluidos los espacios del principio y del final.",
            ],
            facts: [
                {
                    label: "Se genera con",
                    value: "UUID del espacio de nombres + nombre → los primeros 128 bits de SHA-1 (160 bits)",
                },
                { label: "Ordenamiento", value: "No mantiene el orden de generación" },
                {
                    label: "Revela",
                    value: "Nada, pero quien adivine el nombre puede volver a generarlo y compararlo",
                },
                { label: "Misma entrada", value: "Siempre el mismo UUID" },
                { label: "Estándar", value: "RFC 9562, sección 5.5" },
            ],
            how: [
                {
                    title: "Unir",
                    text: "Los bytes del nombre van detrás de los 16 bytes del UUID del espacio de nombres.",
                },
                { title: "Hash", text: "SHA-1 da 160 bits; solo se usan los primeros 128." },
                {
                    title: "Versión y variante",
                    text: "El dígito 13 se establece en 5, y los dos primeros bits del 17, en 10.",
                },
            ],
            when: "Cuando un nombre debe dar siempre el mismo ID: un ID por URL, por ejemplo, o una clave que sale igual al volver a generarla.",
            cautions: [
                "Quien pueda adivinar el nombre puede averiguar el UUID.",
                "SHA-1 ya no se usa para seguridad. No uses v5 como secreto ni como firma.",
            ],
        },
        v3: {
            summary: [
                "Se genera igual que v5, pero el hash es MD5. MD5 da 128 bits, y se usan todos.",
                "El mismo espacio de nombres y el mismo nombre dan un UUID distinto en v3 y en v5.",
            ],
            facts: [
                { label: "Se genera con", value: "UUID del espacio de nombres + nombre → MD5 (128 bits)" },
                { label: "Ordenamiento", value: "No mantiene el orden de generación" },
                {
                    label: "Revela",
                    value: "Nada, pero quien adivine el nombre puede volver a generarlo y compararlo",
                },
                { label: "Misma entrada", value: "Siempre el mismo UUID" },
                { label: "Estándar", value: "RFC 9562, sección 5.3" },
            ],
            how: [
                {
                    title: "Unir",
                    text: "Los bytes del nombre van detrás de los 16 bytes del UUID del espacio de nombres.",
                },
                { title: "Hash", text: "MD5 da 128 bits." },
                {
                    title: "Versión y variante",
                    text: "El dígito 13 se establece en 3, y los dos primeros bits del 17, en 10.",
                },
            ],
            when: "Solo para ser compatible con un sistema que usa v3. Para algo nuevo, v5; el estándar también recomienda v5 en lugar de v3.",
            cautions: [
                "Quien pueda adivinar el nombre puede averiguar el UUID.",
                "MD5 ya no se usa para seguridad. No uses v3 como secreto ni como firma.",
            ],
        },
        v8: {
            summary: [
                "Solo se establecen la versión (8) y la variante; los otros 122 bits dependen de quien lo genera. Contiene lo que este decida: una estructura de tiempo que no tiene ninguna otra versión, otro hash, los números propios de un sistema.",
                "Según el estándar (sección 5.5), un UUID basado en un nombre y generado con un hash más reciente que SHA-1, como SHA-256, también debe ser v8, no v5; el dibujo de abajo es uno de ellos.",
                "Aquí, los bits de versión y variante se escriben sobre los 32 dígitos hexadecimales que ingresas.",
            ],
            facts: [
                { label: "Se genera con", value: "122 bits que elige quien lo genera" },
                { label: "Ordenamiento", value: "Depende de la estructura" },
                { label: "Revela", value: "Depende de la estructura" },
                { label: "Unicidad", value: "No garantizada: depende de quien lo genera" },
                { label: "Estándar", value: "RFC 9562, sección 5.8; ejemplos en el apéndice B" },
            ],
            layoutNote:
                "El ejemplo del apéndice B.1 (una estructura que contiene un tiempo). Solo quien lo genera sabe qué hay en cada lugar.",
            how: [
                { title: "Contenido", text: "Decide qué contienen los 122 bits; aquí escribes los 32 dígitos." },
                { title: "Versión", text: "El dígito 13 se establece en 8." },
                {
                    title: "Variante",
                    text: "Los dos primeros bits del dígito 17 se establecen en 10. El resto queda tal como se ingresó.",
                },
            ],
            when: "Cuando un sistema necesita una estructura propia. Nada garantiza que otros lo lean de la misma forma.",
            cautions: [
                "El estándar dice que no se asuma que un v8 es único (sección 5.8). Que los valores no se repitan depende de quien los genera.",
                "Leer un v8 no dice nada más que su versión y su variante; la pestaña Leer tampoco desglosa el resto.",
            ],
        },
        nil: {
            summary: [
                "El UUID cuyos 128 bits son todos 0.",
                "Sus bits de versión y variante también son 0, así que no es la variante de este estándar. La pestaña Leer lo muestra como Nil, no como una versión.",
            ],
            facts: [
                { label: "Valor", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Ordenamiento", value: "El UUID más pequeño" },
                { label: "Estándar", value: "RFC 9562, sección 5.9" },
            ],
            layoutNote: "Sin campos: los 128 bits son 0.",
            how: [],
            when: "Para indicar “sin valor” donde va un UUID.",
            cautions: ["Nil es igual para todos. No lo uses como ID de nada."],
        },
        max: {
            summary: [
                "El UUID cuyos 128 bits son todos 1.",
                "Sus bits de variante son 111, que no son los de este estándar (están reservados para el futuro). La pestaña Leer lo muestra como Max.",
            ],
            facts: [
                { label: "Valor", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Ordenamiento", value: "El UUID más grande" },
                { label: "Estándar", value: "RFC 9562, sección 5.10" },
            ],
            layoutNote: "Sin campos: los 128 bits son 1.",
            how: [],
            when: "Para ocupar un lugar que necesita el valor más grande, como el final de una lista.",
            cautions: ["Max es igual para todos. No lo uses como ID de nada."],
        },
    },
    privacy: "Los UUID generados y el texto que pegas no salen de este dispositivo.",
};
