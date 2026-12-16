import type { Explanation } from "./table";

export const pt: Explanation = {
    overview: {
        title: "O que é um UUID",
        intro: [
            "Um UUID é um identificador de 128 bits (16 bytes), normalmente escrito como 32 dígitos hexadecimais em grupos de 8-4-4-4-12. Foi pensado para que valores criados separadamente, sem consultar nem registar nada em lado nenhum, não colidam, e é por isso que se usa para IDs criados em muitos sítios ao mesmo tempo: chaves de bases de dados e IDs de ficheiros, mensagens e pedidos.",
            "A forma de gerar e ler UUIDs é definida pela norma RFC 9562. Um GUID é a mesma coisa. Esta ferramenta gera e lê todas as versões da norma.",
        ],
        anatomyTitle: "Aspeto",
        anatomyCaption:
            "O exemplo de v4 da norma (apêndice A). O 13.º dígito, 4, é a versão; os dois primeiros bits, 10, do 17.º dígito, 9 (1001 em binário), são a variante desta norma. O que os outros dígitos contêm depende da versão — escolha uma na lista.",
        versionDigit: "Versão",
        variantDigit: "Variante",
        glanceTitle: "As versões em resumo",
        glanceHead: {
            kind: "Versão",
            made: "Gerado a partir de",
            sorted: "Mantém a ordem de geração",
            shows: "O que o valor revela",
        },
        glance: {
            v4: { made: "Bits aleatórios", sorted: "Não", shows: "Nada" },
            v7: { made: "Tempo Unix + bits aleatórios", sorted: "Sim", shows: "Quando foi gerado" },
            v1: { made: "Tempo + sequência de relógio + nó", sorted: "Não", shows: "Quando foi gerado, o nó" },
            v6: {
                made: "O mesmo que o v1 — o tempo a partir da parte alta",
                sorted: "Sim",
                shows: "Quando foi gerado, o nó",
            },
            v5: { made: "SHA-1 de um espaço de nomes e de um nome", sorted: "Não", shows: "Nada" },
            v3: { made: "MD5 de um espaço de nomes e de um nome", sorted: "Não", shows: "Nada" },
            v8: {
                made: "O que quem o gera decidir",
                sorted: "Depende da estrutura",
                shows: "Depende da estrutura",
            },
            nil: { made: "Todos os bits a 0", sorted: "O menor", shows: "—" },
            max: { made: "Todos os bits a 1", sorted: "O maior", shows: "—" },
        },
        adviceTitle: "Qual escolher",
        advice: {
            default: {
                title: "Sem nenhuma razão especial",
                text: "Use o v4. Com os seus 122 bits aleatórios, não há que temer colisões, e o valor não revela nada.",
            },
            sorted: {
                title: "Para chaves que se acumulam e são ordenadas",
                text: "Use o v7. Mantém a ordem de geração, por isso os valores novos vão para o fim do índice. Revela, no entanto, quando foi gerado.",
            },
            named: {
                title: "Quando o mesmo nome tem de dar sempre o mesmo ID",
                text: "Use o v5. O v3 é a forma mais antiga, com MD5, e a norma recomenda o v5 em vez dele.",
            },
            legacy: {
                title: "Por compatibilidade com um sistema já em uso",
                text: "Use o v1 ou o v6 apenas por compatibilidade com um sistema que os usa. A norma diz para usar o v7 sempre que possível.",
            },
        },
        cautionsTitle: "Cuidados",
        cautions: [
            "Um UUID não é um segredo. Não o use como palavra-passe, token de sessão ou chave de acesso, nem para nada que deixe entrar quem o conhece. A norma (secção 8) diz o mesmo.",
            "O v1, o v6 e o v7 contêm o momento em que foram gerados, e qualquer pessoa o pode ler (secção Ler). Quando esse momento não deve ficar visível, use o v4.",
            "Alguns programas põem o endereço MAC do dispositivo no nó do v1 e do v6. Um UUID assim pode identificar o dispositivo que o gerou.",
            "O v3 e o v5 vêm de um nome. Quem conseguir adivinhar o nome consegue descobrir o UUID.",
        ],
    },
    labels: {
        list: "Páginas do guia",
        groups: {
            random: "Aleatório",
            time: "Tempo",
            name: "Nome",
            custom: "Personalizado",
            special: "Valores especiais",
        },
        facts: "Resumo",
        layout: "O que contém cada dígito",
        layoutCaption: "O exemplo da norma. A cor por baixo de cada dígito é o seu campo na tabela abaixo.",
        head: { field: "Campo", bits: "Bits", value: "Valor", meaning: "Significado" },
        bitsCount: "{bits} bits",
        fields: {
            time_low: "Tempo, parte baixa",
            time_mid: "Tempo, parte do meio",
            time_high: "Tempo, parte alta",
            unix_ts_ms: "Tempo Unix (milissegundos)",
            ver: "Versão",
            var: "Variante — 10: esta norma",
            clock_seq: "Sequência de relógio",
            node: "Nó",
            rand_a: "Aleatório — um contador quando gerado aqui",
            rand_b: "Aleatório",
            random_a: "Aleatório",
            random_b: "Aleatório",
            random_c: "Aleatório",
            md5_high: "Hash MD5",
            md5_mid: "Hash MD5",
            md5_low: "Hash MD5",
            sha1_high: "Hash SHA-1",
            sha1_mid: "Hash SHA-1",
            sha1_low: "Hash SHA-1",
            custom_a: "Escolhido por quem o gera",
            custom_b: "Escolhido por quem o gera",
            custom_c: "Escolhido por quem o gera",
        },
        timeRead: "Data e hora registadas",
        nodeRandom: "O bit multicast do nó é 1 — um nó gerado aleatoriamente.",
        nodeMac: "O bit multicast do nó é 0 — pode ser o endereço MAC de um dispositivo.",
        how: "Como é gerado",
        when: "Quando usar",
        cautions: "Cuidados",
        related: "Ver também",
        collision: {
            title: "A probabilidade de colisão",
            caption:
                "Quantos UUIDs v4 até dois serem iguais? A probabilidade, calculada a partir de 122 bits aleatórios. São precisos cerca de 2,7×10¹⁸ — mil milhões por segundo durante cerca de 86 anos — para chegar a 50%.",
            x: "UUIDs gerados",
            y: "Probabilidade de dois quaisquer serem iguais",
            count: "Gerados",
            chance: "Probabilidade",
            half: "50%",
        },
        sorting: {
            title: "Ordenados",
            caption:
                "32 UUIDs v4 e 32 v7 gerados agora mesmo neste dispositivo e depois ordenados. Na horizontal, a ordem de geração; na vertical, a posição depois de ordenar. O v7 fica na diagonal — cada valor novo vai mesmo para o fim. O v4 fica disperso — cada valor novo cai em qualquer sítio.",
            made: "Ordem de geração",
            rank: "Posição depois de ordenar",
            again: "Gerar novamente",
            appended: "Foram para o fim: {appended}/{count}",
            point: "{made}.º gerado → {rank}.º depois de ordenar",
        },
        reorder: {
            title: "v1 e v6",
            caption:
                "Os exemplos de v1 e v6 da norma são feitos do mesmo tempo, da mesma sequência de relógio e do mesmo nó. O v1 escreve primeiro a parte baixa do tempo; o v6 escreve-o da parte alta para baixo. Por isso, o v6 ordenado como texto fica por ordem cronológica, e o v1 não.",
            time: "Tempo (60 bits)",
            high: "Parte alta",
            mid: "Parte do meio",
            low: "Parte baixa",
        },
        hash: {
            title: "De um nome a um UUID",
            caption: "O exemplo da norma (apêndice A). Os dois dígitos que mudam são a versão e a variante.",
            namespace: "Espaço de nomes (DNS)",
            name: "Nome (UTF-8)",
            digest: "Hash {algorithm} — {bits} bits",
            dropped: "Os {bits} bits que sobram são descartados",
            stamped: "O UUID, com a versão e a variante escritas",
        },
        stamp: {
            title: "Escrever a versão e a variante sobre os seus dígitos",
            caption:
                "O exemplo do apêndice B.2 da norma — os primeiros 32 dígitos do SHA-256 de um nome. O 13.º dígito passa a 8; o 17.º, 9 (1001), já começa por 10, por isso fica igual.",
            input: "32 dígitos de entrada",
            output: "v8",
        },
        order: {
            title: "Ordenados",
            caption:
                "Os exemplos destas páginas, do menor para o maior. O Nil fica sempre em primeiro e o Max sempre em último.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "O UUID aleatório. Dos seus 128 bits, todos os 122 que não são a versão (4 bits) nem a variante (2 bits) são aleatórios.",
                "O valor não significa nada: não revela quando nem onde foi gerado.",
            ],
            facts: [
                { label: "Gerado a partir de", value: "122 bits aleatórios" },
                { label: "Ordenação", value: "Não mantém a ordem de geração" },
                { label: "Revela", value: "Nada" },
                { label: "50% de probabilidade de colisão", value: "Com cerca de 2,7×10¹⁸ gerados" },
                { label: "Norma", value: "RFC 9562, secção 5.4" },
            ],
            how: [
                {
                    title: "Bits aleatórios",
                    text: "128 bits de uma fonte aleatória criptograficamente segura — aqui, o crypto.getRandomValues do browser.",
                },
                { title: "Versão", text: "O 13.º dígito passa a 4." },
                {
                    title: "Variante",
                    text: "Os dois primeiros bits do 17.º dígito passam a 10. O resto continua aleatório.",
                },
            ],
            when: "Sem nenhuma razão especial — a maioria dos identificadores. Serve como chave de base de dados, mas cada valor novo cai em qualquer ponto do índice, por isso, para tabelas muito grandes, o v7 é melhor (norma, secção 2.1).",
            cautions: [
                "Aleatório não quer dizer secreto. A norma (secção 8) diz para não assumir que um UUID é difícil de adivinhar.",
                "A probabilidade acima vale para bits uniformemente aleatórios. A norma diz para usar uma fonte aleatória criptograficamente segura (secção 6.9).",
            ],
        },
        v7: {
            summary: [
                "Os primeiros 48 bits contêm o tempo Unix (milissegundos desde 1970); o resto, bits aleatórios. Por isso mantém a ordem de geração, e é possível ler nele quando foi gerado.",
                "Vários gerados no mesmo milissegundo não ficam ordenados só pelo tempo. Aqui, os 12 bits logo a seguir ao tempo (rand_a) são um contador, que mantém a ordem de geração também dentro de um milissegundo (o primeiro método da secção 6.2).",
            ],
            facts: [
                {
                    label: "Gerado a partir de",
                    value: "48 bits de tempo Unix + um contador de 12 bits + 62 bits aleatórios (tal como é gerado aqui)",
                },
                { label: "Ordenação", value: "Pela ordem de geração" },
                { label: "Revela", value: "Quando foi gerado (ao milissegundo)" },
                { label: "Intervalo de tempo", value: "De 1970 ao ano 10889" },
                { label: "Norma", value: "RFC 9562, secções 5.7 e 6.2" },
            ],
            how: [
                {
                    title: "Tempo",
                    text: "A hora atual, em milissegundos desde 1970-01-01 00:00 UTC, vai para os primeiros 48 bits.",
                },
                { title: "Versão", text: "O 13.º dígito passa a 7." },
                {
                    title: "Contador",
                    text: "O primeiro valor de um novo milissegundo começa os 12 bits ao acaso (com o bit mais alto a 0, para não transbordar); cada um dos seguintes no mesmo milissegundo soma um. Mesmo que o relógio recue, nunca é gerado um valor menor do que o anterior.",
                },
                {
                    title: "Variante e o resto",
                    text: "A variante passa a 10; os 62 bits restantes são aleatórios.",
                },
            ],
            when: "Chaves de bases de dados, e registos, eventos e logs que se acumulam por ordem cronológica. A norma também diz para usar o v7 em vez do v1 e do v6 sempre que possível (secção 5.7).",
            cautions: [
                "Revela quando foi gerado, ao milissegundo. Quando isso não pode ser conhecido, use o v4.",
                "Se o relógio do dispositivo estiver errado, a hora registada também estará.",
            ],
        },
        v1: {
            summary: [
                "Feito de um tempo de 60 bits (intervalos de 100 nanossegundos desde 15 de outubro de 1582), uma sequência de relógio de 14 bits e um nó de 48 bits.",
                "O tempo é escrito a começar pela parte baixa, por isso ordenar o texto não o põe por ordem cronológica — veja o desenho abaixo.",
                "O nó devia ser o endereço MAC do dispositivo; aqui é aleatório (norma, secção 6.10 — com o bit multicast a 1).",
            ],
            facts: [
                {
                    label: "Gerado a partir de",
                    value: "60 bits de tempo + sequência de relógio de 14 bits + nó de 48 bits",
                },
                {
                    label: "Ordenação",
                    value: "Não mantém a ordem de geração — os 32 bits de tempo da frente dão a volta a cada 7 minutos, mais ou menos (429 segundos)",
                },
                { label: "Revela", value: "Quando foi gerado (com precisão de 100 nanossegundos), o nó" },
                { label: "Intervalo de tempo", value: "De 1582 ao ano 5236" },
                { label: "Norma", value: "RFC 9562, secção 5.1" },
            ],
            how: [
                {
                    title: "Tempo",
                    text: "A hora atual, em intervalos de 100 nanossegundos desde 1582-10-15 00:00 UTC. Se forem gerados vários no mesmo milissegundo, cada um soma um, por isso nenhum se repete.",
                },
                {
                    title: "Divisão",
                    text: "Os 60 bits são divididos nos 32 baixos (time_low), nos 16 do meio (time_mid) e nos 12 altos (time_high), escritos por essa ordem, com a versão 1 antes de time_high.",
                },
                {
                    title: "Sequência de relógio e nó",
                    text: "Escolhidos ao acaso uma vez enquanto esta página está aberta e depois mantidos. O bit multicast do nó passa a 1.",
                },
            ],
            when: "Por compatibilidade com um sistema que usa o v1. Para algo novo, o v7.",
            cautions: [
                "Revela quando foi gerado, com precisão de 100 nanossegundos.",
                "Um v1 gerado por outro programa pode conter no nó o endereço MAC do dispositivo, o que pode identificar esse dispositivo. A norma diz para não pôr endereços MAC em UUIDs (secção 8).",
            ],
        },
        v6: {
            summary: [
                "O mesmo tempo, a mesma sequência de relógio e o mesmo nó do v1, com o tempo escrito da parte alta para baixo. Por isso mantém a ordem de geração.",
                "Aqui, como a norma recomenda, cada UUID recebe uma sequência de relógio e um nó aleatórios novos (secção 5.6).",
            ],
            facts: [
                {
                    label: "Gerado a partir de",
                    value: "O mesmo que o v1 — 60 bits de tempo + sequência de relógio de 14 bits + nó de 48 bits",
                },
                { label: "Ordenação", value: "Pela ordem de geração" },
                { label: "Revela", value: "Quando foi gerado (com precisão de 100 nanossegundos), o nó" },
                { label: "Intervalo de tempo", value: "De 1582 ao ano 5236" },
                { label: "Norma", value: "RFC 9562, secção 5.6" },
            ],
            how: [
                { title: "Tempo", text: "Como no v1, intervalos de 100 nanossegundos desde 1582-10-15 00:00 UTC." },
                {
                    title: "Divisão",
                    text: "Os 60 bits são escritos a partir da parte alta: 32 bits, 16 bits, a versão 6 e depois os últimos 12 bits.",
                },
                {
                    title: "Sequência de relógio e nó",
                    text: "Escolhidos ao acaso para cada UUID. O bit multicast do nó passa a 1.",
                },
            ],
            when: "Quando um sistema que usa o v1 precisa de ordenação. Os sistemas que não usam o v1 devem usar o v7, diz a norma (secção 5.6).",
            cautions: ["Tal como o v1, revela quando foi gerado, com precisão de 100 nanossegundos."],
        },
        v5: {
            summary: [
                "Gerado aplicando SHA-1 a um UUID de espaço de nomes e a um nome. O mesmo espaço de nomes e o mesmo nome dão o mesmo UUID, seja quando for e onde for gerado.",
                "A norma define quatro espaços de nomes — DNS (nomes de domínio), URL, OID e X.500 DN — e qualquer outro UUID pode servir de espaço de nomes. A norma não diz como um nome passa a bytes; aqui é UTF-8, incluindo os espaços no início e no fim.",
            ],
            facts: [
                {
                    label: "Gerado a partir de",
                    value: "UUID do espaço de nomes + nome → os primeiros 128 bits do SHA-1 (160 bits)",
                },
                { label: "Ordenação", value: "Não mantém a ordem de geração" },
                {
                    label: "Revela",
                    value: "Nada — mas quem adivinhar o nome pode gerá-lo novamente e comparar",
                },
                { label: "Mesma entrada", value: "Sempre o mesmo UUID" },
                { label: "Norma", value: "RFC 9562, secção 5.5" },
            ],
            how: [
                { title: "Juntar", text: "Os bytes do nome vão a seguir aos 16 bytes do UUID do espaço de nomes." },
                { title: "Hash", text: "O SHA-1 dá 160 bits; só os primeiros 128 são usados." },
                {
                    title: "Versão e variante",
                    text: "O 13.º dígito passa a 5, e os dois primeiros bits do 17.º passam a 10.",
                },
            ],
            when: "Quando um nome tem de dar sempre o mesmo ID — um ID por URL, por exemplo, ou uma chave que sai igual quando é gerada novamente.",
            cautions: [
                "Quem conseguir adivinhar o nome consegue descobrir o UUID.",
                "O SHA-1 já não é usado para segurança. Não use o v5 como segredo nem como assinatura.",
            ],
        },
        v3: {
            summary: [
                "Gerado da mesma forma que o v5, mas o hash é MD5. O MD5 dá 128 bits, e são todos usados.",
                "O mesmo espaço de nomes e o mesmo nome dão UUIDs diferentes no v3 e no v5.",
            ],
            facts: [
                { label: "Gerado a partir de", value: "UUID do espaço de nomes + nome → MD5 (128 bits)" },
                { label: "Ordenação", value: "Não mantém a ordem de geração" },
                {
                    label: "Revela",
                    value: "Nada — mas quem adivinhar o nome pode gerá-lo novamente e comparar",
                },
                { label: "Mesma entrada", value: "Sempre o mesmo UUID" },
                { label: "Norma", value: "RFC 9562, secção 5.3" },
            ],
            how: [
                { title: "Juntar", text: "Os bytes do nome vão a seguir aos 16 bytes do UUID do espaço de nomes." },
                { title: "Hash", text: "O MD5 dá 128 bits." },
                {
                    title: "Versão e variante",
                    text: "O 13.º dígito passa a 3, e os dois primeiros bits do 17.º passam a 10.",
                },
            ],
            when: "Apenas por compatibilidade com um sistema que usa o v3. Para algo novo, o v5 — a norma também recomenda o v5 em vez do v3.",
            cautions: [
                "Quem conseguir adivinhar o nome consegue descobrir o UUID.",
                "O MD5 já não é usado para segurança. Não use o v3 como segredo nem como assinatura.",
            ],
        },
        v8: {
            summary: [
                "Só a versão (8) e a variante são definidas; os outros 122 bits ficam a cargo de quem o gera. Contém o que quem o gera decidir — uma estrutura de tempo que nenhuma outra versão tem, outro hash, os números próprios de um sistema.",
                "Um UUID baseado num nome e gerado com um hash mais recente do que o SHA-1, como o SHA-256, também deve ser v8, e não v5, diz a norma (secção 5.5) — o desenho abaixo é um deles.",
                "Aqui, os bits de versão e variante são escritos sobre os 32 dígitos hexadecimais que introduzir.",
            ],
            facts: [
                { label: "Gerado a partir de", value: "122 bits escolhidos por quem o gera" },
                { label: "Ordenação", value: "Depende da estrutura" },
                { label: "Revela", value: "Depende da estrutura" },
                { label: "Unicidade", value: "Não garantida — fica a cargo de quem o gera" },
                { label: "Norma", value: "RFC 9562, secção 5.8; exemplos no apêndice B" },
            ],
            layoutNote:
                "O exemplo do apêndice B.1 (uma estrutura que contém um tempo). Só quem o gera sabe o que está em cada sítio.",
            how: [
                { title: "Conteúdo", text: "Decida o que os 122 bits contêm — aqui, introduzindo os 32 dígitos." },
                { title: "Versão", text: "O 13.º dígito passa a 8." },
                {
                    title: "Variante",
                    text: "Os dois primeiros bits do 17.º dígito passam a 10. O resto fica tal como foi introduzido.",
                },
            ],
            when: "Quando um sistema precisa de uma estrutura própria. Nada garante que outros o leiam da mesma forma.",
            cautions: [
                "A norma diz para não assumir que um v8 é único (secção 5.8). Manter os valores distintos fica a cargo de quem os gera.",
                "Ler um v8 não diz nada além da versão e da variante — a secção Ler também não decompõe o resto.",
            ],
        },
        nil: {
            summary: [
                "O UUID cujos 128 bits são todos 0.",
                "Os seus bits de versão e variante também são 0, por isso não é a variante desta norma. A secção Ler mostra-o como Nil, e não como uma versão.",
            ],
            facts: [
                { label: "Valor", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Ordenação", value: "O menor UUID" },
                { label: "Norma", value: "RFC 9562, secção 5.9" },
            ],
            layoutNote: "Sem campos — os 128 bits são todos 0.",
            how: [],
            when: "Para dizer «sem valor» onde vai um UUID.",
            cautions: ["O Nil é igual para todos. Não o use como ID de nada."],
        },
        max: {
            summary: [
                "O UUID cujos 128 bits são todos 1.",
                "Os seus bits de variante são 111, que não são os desta norma (estão reservados para o futuro). A secção Ler mostra-o como Max.",
            ],
            facts: [
                { label: "Valor", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Ordenação", value: "O maior UUID" },
                { label: "Norma", value: "RFC 9562, secção 5.10" },
            ],
            layoutNote: "Sem campos — os 128 bits são todos 1.",
            how: [],
            when: "Para ocupar um lugar que precisa do maior valor, como o fim de uma lista.",
            cautions: ["O Max é igual para todos. Não o use como ID de nada."],
        },
    },
    privacy: "Os UUIDs gerados e o texto colado nunca saem deste dispositivo.",
};
