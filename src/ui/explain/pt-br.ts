import type { Explanation } from "./table";

export const ptBr: Explanation = {
    overview: {
        title: "O que é um UUID",
        intro: [
            "Um UUID é um identificador de 128 bits (16 bytes), normalmente escrito como 32 dígitos hexadecimais em grupos de 8-4-4-4-12. Ele foi pensado para que valores criados separadamente, sem consultar nem registrar nada em lugar nenhum, não colidam, e por isso é usado para IDs criados em muitos lugares ao mesmo tempo: chaves de banco de dados e IDs de arquivos, mensagens e requisições.",
            "A forma de gerar e ler UUIDs é definida pelo padrão RFC 9562. Um GUID é a mesma coisa. Esta ferramenta gera e lê todas as versões do padrão.",
        ],
        anatomyTitle: "Como ele é",
        anatomyCaption:
            "O exemplo de v4 do padrão (apêndice A). O 13º dígito, 4, é a versão; os dois primeiros bits, 10, do 17º dígito, 9 (1001 em binário), são a variante deste padrão. O que os outros dígitos guardam depende da versão — escolha uma na lista.",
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
            v5: { made: "SHA-1 de um namespace e um nome", sorted: "Não", shows: "Nada" },
            v3: { made: "MD5 de um namespace e um nome", sorted: "Não", shows: "Nada" },
            v8: {
                made: "O que quem gera decidir",
                sorted: "Depende da estrutura",
                shows: "Depende da estrutura",
            },
            nil: { made: "Todos os bits em 0", sorted: "O menor", shows: "—" },
            max: { made: "Todos os bits em 1", sorted: "O maior", shows: "—" },
        },
        adviceTitle: "Qual escolher",
        advice: {
            default: {
                title: "Sem nenhum motivo especial",
                text: "Use o v4. Com seus 122 bits aleatórios, não há com que se preocupar quanto a colisões, e o valor não revela nada.",
            },
            sorted: {
                title: "Para chaves que se acumulam e são ordenadas",
                text: "Use o v7. Ele mantém a ordem de geração, então os valores novos vão para o final do índice. Mas ele revela quando foi gerado.",
            },
            named: {
                title: "Quando o mesmo nome precisa gerar sempre o mesmo ID",
                text: "Use o v5. O v3 é a forma mais antiga, com MD5, e o padrão recomenda o v5 no lugar dele.",
            },
            legacy: {
                title: "Para manter a compatibilidade com um sistema em uso",
                text: "Use o v1 ou o v6 só para manter a compatibilidade com um sistema que os usa. O padrão diz para usar o v7 sempre que possível.",
            },
        },
        cautionsTitle: "Cuidados",
        cautions: [
            "Um UUID não é um segredo. Não use um UUID como senha, token de sessão ou chave de acesso — nada que deixe entrar quem o conhece. O padrão (seção 8) diz o mesmo.",
            "O v1, o v6 e o v7 guardam o momento em que foram gerados, e qualquer pessoa pode lê-lo (aba Ler). Quando esse momento não pode aparecer, use o v4.",
            "Alguns programas colocam o endereço MAC do dispositivo no nó do v1 e do v6. Um UUID assim pode identificar o dispositivo que o gerou.",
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
        layout: "O que cada dígito guarda",
        layoutCaption: "O exemplo do padrão. A cor embaixo de cada dígito é o campo dele na tabela abaixo.",
        head: { field: "Campo", bits: "Bits", value: "Valor", meaning: "Significado" },
        bitsCount: "{bits} bits",
        fields: {
            time_low: "Tempo, parte baixa",
            time_mid: "Tempo, parte do meio",
            time_high: "Tempo, parte alta",
            unix_ts_ms: "Tempo Unix (milissegundos)",
            ver: "Versão",
            var: "Variante — 10: este padrão",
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
            custom_a: "Escolhido por quem gera",
            custom_b: "Escolhido por quem gera",
            custom_c: "Escolhido por quem gera",
        },
        timeRead: "Data e hora registradas",
        nodeRandom: "O bit multicast do nó é 1 — um nó gerado de forma aleatória.",
        nodeMac: "O bit multicast do nó é 0 — pode ser o endereço MAC de um dispositivo.",
        how: "Como é gerado",
        when: "Quando usar",
        cautions: "Cuidados",
        related: "Veja também",
        collision: {
            title: "A probabilidade de colisão",
            caption:
                "Quantos UUIDs v4 até que dois sejam iguais? A probabilidade, calculada a partir de 122 bits aleatórios. São necessários cerca de 2,7×10¹⁸ — 1 bilhão por segundo durante cerca de 86 anos — para chegar a 50%.",
            x: "UUIDs gerados",
            y: "Probabilidade de quaisquer dois serem iguais",
            count: "Gerados",
            chance: "Probabilidade",
            half: "50%",
        },
        sorting: {
            title: "Ordenados",
            caption:
                "32 UUIDs v4 e 32 v7 gerados agora mesmo neste dispositivo e depois ordenados. Na horizontal, a ordem de geração; na vertical, a posição depois de ordenar. O v7 fica na diagonal — cada valor novo vai direto para o final. O v4 fica espalhado — cada valor novo cai em qualquer lugar.",
            made: "Ordem de geração",
            rank: "Posição depois de ordenar",
            again: "Gerar de novo",
            appended: "Foram para o final: {appended}/{count}",
            point: "{made}º gerado → {rank}º depois de ordenar",
        },
        reorder: {
            title: "v1 e v6",
            caption:
                "Os exemplos de v1 e v6 do padrão são feitos do mesmo tempo, da mesma sequência de relógio e do mesmo nó. O v1 escreve primeiro a parte baixa do tempo; o v6 o escreve da parte alta para baixo. Por isso, o v6 ordenado como texto fica em ordem cronológica, e o v1 não.",
            time: "Tempo (60 bits)",
            high: "Parte alta",
            mid: "Parte do meio",
            low: "Parte baixa",
        },
        hash: {
            title: "De um nome a um UUID",
            caption: "O exemplo do padrão (apêndice A). Os dois dígitos que mudam são a versão e a variante.",
            namespace: "Namespace (DNS)",
            name: "Nome (UTF-8)",
            digest: "Hash {algorithm} — {bits} bits",
            dropped: "Os {bits} bits que sobram são descartados",
            stamped: "O UUID, com a versão e a variante gravadas",
        },
        stamp: {
            title: "Gravar a versão e a variante sobre seus dígitos",
            caption:
                "O exemplo do apêndice B.2 do padrão — os primeiros 32 dígitos do SHA-256 de um nome. O 13º dígito passa a ser 8; o 17º, 9 (1001), já começa com 10, então continua igual.",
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
                "O valor não significa nada: ele não revela quando nem onde foi gerado.",
            ],
            facts: [
                { label: "Gerado a partir de", value: "122 bits aleatórios" },
                { label: "Ordenação", value: "Não mantém a ordem de geração" },
                { label: "Revela", value: "Nada" },
                { label: "50% de probabilidade de colisão", value: "Com cerca de 2,7×10¹⁸ gerados" },
                { label: "Padrão", value: "RFC 9562, seção 5.4" },
            ],
            how: [
                {
                    title: "Bits aleatórios",
                    text: "128 bits de uma fonte aleatória criptograficamente segura — aqui, o crypto.getRandomValues do navegador.",
                },
                { title: "Versão", text: "O 13º dígito passa a ser 4." },
                {
                    title: "Variante",
                    text: "Os dois primeiros bits do 17º dígito passam a ser 10. O resto continua aleatório.",
                },
            ],
            when: "Sem nenhum motivo especial — a maioria dos identificadores. Serve como chave de banco de dados, mas cada valor novo cai em qualquer ponto do índice, então, para tabelas muito grandes, o v7 é melhor (padrão, seção 2.1).",
            cautions: [
                "Aleatório não quer dizer secreto. O padrão (seção 8) diz para não presumir que um UUID é difícil de adivinhar.",
                "A probabilidade acima vale para bits uniformemente aleatórios. O padrão diz para usar uma fonte aleatória criptograficamente segura (seção 6.9).",
            ],
        },
        v7: {
            summary: [
                "Os primeiros 48 bits guardam o tempo Unix (milissegundos desde 1970); o resto, bits aleatórios. Por isso ele mantém a ordem de geração, e dá para ler nele quando foi gerado.",
                "Vários gerados no mesmo milissegundo não ficam ordenados só pelo tempo. Aqui, os 12 bits logo depois do tempo (rand_a) são um contador, que mantém a ordem de geração também dentro de um milissegundo (o primeiro método da seção 6.2).",
            ],
            facts: [
                {
                    label: "Gerado a partir de",
                    value: "48 bits de tempo Unix + um contador de 12 bits + 62 bits aleatórios (como é gerado aqui)",
                },
                { label: "Ordenação", value: "Na ordem de geração" },
                { label: "Revela", value: "Quando foi gerado (com precisão de milissegundos)" },
                { label: "Intervalo de tempo", value: "De 1970 até o ano 10889" },
                { label: "Padrão", value: "RFC 9562, seções 5.7 e 6.2" },
            ],
            how: [
                {
                    title: "Tempo",
                    text: "A hora atual, em milissegundos desde 1970-01-01 00:00 UTC, vai para os primeiros 48 bits.",
                },
                { title: "Versão", text: "O 13º dígito passa a ser 7." },
                {
                    title: "Contador",
                    text: "O primeiro valor de um novo milissegundo começa os 12 bits de forma aleatória (com o bit mais alto em 0, para não estourar); cada um dos seguintes no mesmo milissegundo soma um. Mesmo que o relógio volte para trás, nunca é gerado um valor menor que o anterior.",
                },
                {
                    title: "Variante e o resto",
                    text: "A variante passa a ser 10; os 62 bits restantes são aleatórios.",
                },
            ],
            when: "Chaves de banco de dados, e registros, eventos e logs que se acumulam em ordem cronológica. O padrão também diz para usar o v7 no lugar do v1 e do v6 sempre que possível (seção 5.7).",
            cautions: [
                "Revela quando foi gerado, com precisão de milissegundos. Quando isso não pode ser conhecido, use o v4.",
                "Se o relógio do dispositivo estiver errado, a hora registrada também estará.",
            ],
        },
        v1: {
            summary: [
                "Feito de um tempo de 60 bits (intervalos de 100 nanossegundos desde 15 de outubro de 1582), uma sequência de relógio de 14 bits e um nó de 48 bits.",
                "O tempo é escrito começando pela parte baixa, então ordenar o texto não o coloca em ordem cronológica — veja o desenho abaixo.",
                "O nó deveria ser o endereço MAC do dispositivo; aqui ele é aleatório (padrão, seção 6.10 — com o bit multicast em 1).",
            ],
            facts: [
                {
                    label: "Gerado a partir de",
                    value: "60 bits de tempo + sequência de relógio de 14 bits + nó de 48 bits",
                },
                {
                    label: "Ordenação",
                    value: "Não mantém a ordem de geração — os 32 bits de tempo da frente recomeçam a cada 7 minutos, mais ou menos (429 segundos)",
                },
                { label: "Revela", value: "Quando foi gerado (com precisão de 100 nanossegundos), o nó" },
                { label: "Intervalo de tempo", value: "De 1582 até o ano 5236" },
                { label: "Padrão", value: "RFC 9562, seção 5.1" },
            ],
            how: [
                {
                    title: "Tempo",
                    text: "A hora atual, em intervalos de 100 nanossegundos desde 1582-10-15 00:00 UTC. Se vários forem gerados no mesmo milissegundo, cada um soma um, então nenhum se repete.",
                },
                {
                    title: "Divisão",
                    text: "Os 60 bits são divididos nos 32 baixos (time_low), nos 16 do meio (time_mid) e nos 12 altos (time_high), escritos nessa ordem, com a versão 1 antes de time_high.",
                },
                {
                    title: "Sequência de relógio e nó",
                    text: "Escolhidos de forma aleatória uma vez enquanto esta página está aberta e depois mantidos. O bit multicast do nó passa a ser 1.",
                },
            ],
            when: "Para manter a compatibilidade com um sistema que usa o v1. Para algo novo, o v7.",
            cautions: [
                "Revela quando foi gerado, com precisão de 100 nanossegundos.",
                "Um v1 gerado por outro programa pode guardar no nó o endereço MAC do dispositivo, o que pode identificar esse dispositivo. O padrão diz para não colocar endereços MAC em UUIDs (seção 8).",
            ],
        },
        v6: {
            summary: [
                "O mesmo tempo, a mesma sequência de relógio e o mesmo nó do v1, com o tempo escrito da parte alta para baixo. Por isso ele mantém a ordem de geração.",
                "Aqui, como o padrão recomenda, cada UUID recebe uma sequência de relógio e um nó aleatórios novos (seção 5.6).",
            ],
            facts: [
                {
                    label: "Gerado a partir de",
                    value: "O mesmo que o v1 — 60 bits de tempo + sequência de relógio de 14 bits + nó de 48 bits",
                },
                { label: "Ordenação", value: "Na ordem de geração" },
                { label: "Revela", value: "Quando foi gerado (com precisão de 100 nanossegundos), o nó" },
                { label: "Intervalo de tempo", value: "De 1582 até o ano 5236" },
                { label: "Padrão", value: "RFC 9562, seção 5.6" },
            ],
            how: [
                { title: "Tempo", text: "Como no v1, intervalos de 100 nanossegundos desde 1582-10-15 00:00 UTC." },
                {
                    title: "Divisão",
                    text: "Os 60 bits são escritos a partir da parte alta: 32 bits, 16 bits, a versão 6 e depois os últimos 12 bits.",
                },
                {
                    title: "Sequência de relógio e nó",
                    text: "Escolhidos de forma aleatória para cada UUID. O bit multicast do nó passa a ser 1.",
                },
            ],
            when: "Quando um sistema que usa o v1 precisa de ordenação. Sistemas que não usam o v1 devem usar o v7, diz o padrão (seção 5.6).",
            cautions: ["Assim como o v1, revela quando foi gerado, com precisão de 100 nanossegundos."],
        },
        v5: {
            summary: [
                "Gerado aplicando SHA-1 a um UUID de namespace e a um nome. O mesmo namespace e o mesmo nome geram o mesmo UUID, não importa quando nem onde seja gerado.",
                "O padrão define quatro namespaces — DNS (nomes de domínio), URL, OID e X.500 DN — e qualquer outro UUID pode servir de namespace. O padrão não diz como um nome vira bytes; aqui é UTF-8, incluindo os espaços no começo e no final.",
            ],
            facts: [
                {
                    label: "Gerado a partir de",
                    value: "UUID do namespace + nome → os primeiros 128 bits do SHA-1 (160 bits)",
                },
                { label: "Ordenação", value: "Não mantém a ordem de geração" },
                {
                    label: "Revela",
                    value: "Nada — mas quem adivinhar o nome pode gerá-lo de novo e comparar",
                },
                { label: "Mesma entrada", value: "Sempre o mesmo UUID" },
                { label: "Padrão", value: "RFC 9562, seção 5.5" },
            ],
            how: [
                { title: "Juntar", text: "Os bytes do nome vêm depois dos 16 bytes do UUID do namespace." },
                { title: "Hash", text: "O SHA-1 gera 160 bits; só os primeiros 128 são usados." },
                {
                    title: "Versão e variante",
                    text: "O 13º dígito passa a ser 5, e os dois primeiros bits do 17º passam a ser 10.",
                },
            ],
            when: "Quando um nome precisa gerar sempre o mesmo ID — um ID por URL, por exemplo, ou uma chave que sai igual quando é gerada de novo.",
            cautions: [
                "Quem conseguir adivinhar o nome consegue descobrir o UUID.",
                "O SHA-1 não é mais usado para segurança. Não use o v5 como segredo nem como assinatura.",
            ],
        },
        v3: {
            summary: [
                "Gerado do mesmo jeito que o v5, mas o hash é MD5. O MD5 gera 128 bits, e todos são usados.",
                "O mesmo namespace e o mesmo nome geram UUIDs diferentes no v3 e no v5.",
            ],
            facts: [
                { label: "Gerado a partir de", value: "UUID do namespace + nome → MD5 (128 bits)" },
                { label: "Ordenação", value: "Não mantém a ordem de geração" },
                {
                    label: "Revela",
                    value: "Nada — mas quem adivinhar o nome pode gerá-lo de novo e comparar",
                },
                { label: "Mesma entrada", value: "Sempre o mesmo UUID" },
                { label: "Padrão", value: "RFC 9562, seção 5.3" },
            ],
            how: [
                { title: "Juntar", text: "Os bytes do nome vêm depois dos 16 bytes do UUID do namespace." },
                { title: "Hash", text: "O MD5 gera 128 bits." },
                {
                    title: "Versão e variante",
                    text: "O 13º dígito passa a ser 3, e os dois primeiros bits do 17º passam a ser 10.",
                },
            ],
            when: "Só para manter a compatibilidade com um sistema que usa o v3. Para algo novo, o v5 — o padrão também recomenda o v5 no lugar do v3.",
            cautions: [
                "Quem conseguir adivinhar o nome consegue descobrir o UUID.",
                "O MD5 não é mais usado para segurança. Não use o v3 como segredo nem como assinatura.",
            ],
        },
        v8: {
            summary: [
                "Só a versão (8) e a variante são definidas; os outros 122 bits ficam por conta de quem gera. Ele guarda o que quem gera decidir — uma estrutura de tempo que nenhuma outra versão tem, outro hash, os números próprios de um sistema.",
                "Um UUID baseado em nome e gerado com um hash mais recente que o SHA-1, como o SHA-256, também deve ser v8, e não v5, diz o padrão (seção 5.5) — o desenho abaixo é um deles.",
                "Aqui, os bits de versão e variante são gravados sobre os 32 dígitos hexadecimais que você digitar.",
            ],
            facts: [
                { label: "Gerado a partir de", value: "122 bits escolhidos por quem gera" },
                { label: "Ordenação", value: "Depende da estrutura" },
                { label: "Revela", value: "Depende da estrutura" },
                { label: "Unicidade", value: "Não garantida — fica por conta de quem gera" },
                { label: "Padrão", value: "RFC 9562, seção 5.8; exemplos no apêndice B" },
            ],
            layoutNote:
                "O exemplo do apêndice B.1 (uma estrutura que guarda um tempo). Só quem gera sabe o que está em cada lugar.",
            how: [
                { title: "Conteúdo", text: "Decida o que os 122 bits guardam — aqui, você digita os 32 dígitos." },
                { title: "Versão", text: "O 13º dígito passa a ser 8." },
                {
                    title: "Variante",
                    text: "Os dois primeiros bits do 17º dígito passam a ser 10. O resto fica como foi digitado.",
                },
            ],
            when: "Quando um sistema precisa de uma estrutura própria. Nada garante que outros vão ler da mesma forma.",
            cautions: [
                "O padrão diz para não presumir que um v8 é único (seção 5.8). Manter os valores distintos fica por conta de quem gera.",
                "Ler um v8 não diz nada além da versão e da variante — a aba Ler também não detalha o resto.",
            ],
        },
        nil: {
            summary: [
                "O UUID cujos 128 bits são todos 0.",
                "Seus bits de versão e variante também são 0, então ele não é a variante deste padrão. A aba Ler o mostra como Nil, e não como uma versão.",
            ],
            facts: [
                { label: "Valor", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Ordenação", value: "O menor UUID" },
                { label: "Padrão", value: "RFC 9562, seção 5.9" },
            ],
            layoutNote: "Sem campos — os 128 bits são todos 0.",
            how: [],
            when: "Para indicar “sem valor” onde vai um UUID.",
            cautions: ["O Nil é igual para todo mundo. Não use como ID de nada."],
        },
        max: {
            summary: [
                "O UUID cujos 128 bits são todos 1.",
                "Seus bits de variante são 111, que não são os deste padrão (são reservados para o futuro). A aba Ler o mostra como Max.",
            ],
            facts: [
                { label: "Valor", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Ordenação", value: "O maior UUID" },
                { label: "Padrão", value: "RFC 9562, seção 5.10" },
            ],
            layoutNote: "Sem campos — os 128 bits são todos 1.",
            how: [],
            when: "Para ocupar um lugar que precisa do maior valor, como o final de uma lista.",
            cautions: ["O Max é igual para todo mundo. Não use como ID de nada."],
        },
    },
    privacy: "Os UUIDs gerados e o texto colado nunca saem deste dispositivo.",
};
