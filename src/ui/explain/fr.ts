import type { Explanation } from "./table";

export const fr: Explanation = {
    overview: {
        title: "Qu’est-ce qu’un UUID",
        intro: [
            "Un UUID est un identifiant de 128 bits (16 octets), généralement écrit sous la forme de 32 chiffres hexadécimaux groupés en 8-4-4-4-12. Il est conçu pour que des valeurs créées séparément — sans rien demander ni rien enregistrer nulle part — n’entrent pas en collision : c’est pourquoi on l’utilise pour des identifiants créés à de nombreux endroits à la fois, comme les clés de base de données ou les identifiants de fichiers, de messages et de requêtes.",
            "La façon de créer et de lire les UUID est fixée par la norme RFC 9562. Un GUID est la même chose. Cet outil crée et lit toutes les versions de la norme.",
        ],
        anatomyTitle: "À quoi il ressemble",
        anatomyCaption:
            "L’exemple v4 de la norme (annexe A). Le 13ᵉ chiffre, 4, est la version ; les deux premiers bits, 10, du 17ᵉ chiffre, 9 (1001 en binaire), indiquent la variante de cette norme. Ce que contiennent les autres chiffres dépend de la version — choisissez-en une dans la liste.",
        versionDigit: "Version",
        variantDigit: "Variante",
        glanceTitle: "Les versions en un coup d’œil",
        glanceHead: {
            kind: "Version",
            made: "Composé de",
            sorted: "Trié dans l’ordre de création",
            shows: "Ce que révèle la valeur",
        },
        glance: {
            v4: { made: "Bits aléatoires", sorted: "Non", shows: "Rien" },
            v7: { made: "Heure Unix + bits aléatoires", sorted: "Oui", shows: "Le moment de sa création" },
            v1: {
                made: "Horodatage + séquence d’horloge + nœud",
                sorted: "Non",
                shows: "Le moment de sa création, le nœud",
            },
            v6: {
                made: "Comme v1 — l’horodatage en commençant par sa partie haute",
                sorted: "Oui",
                shows: "Le moment de sa création, le nœud",
            },
            v5: { made: "SHA-1 d’un espace de noms et d’un nom", sorted: "Non", shows: "Rien" },
            v3: { made: "MD5 d’un espace de noms et d’un nom", sorted: "Non", shows: "Rien" },
            v8: { made: "Ce que choisit son créateur", sorted: "Selon la disposition", shows: "Selon la disposition" },
            nil: { made: "Tous les bits à 0", sorted: "Le plus petit", shows: "—" },
            max: { made: "Tous les bits à 1", sorted: "Le plus grand", shows: "—" },
        },
        adviceTitle: "Laquelle choisir",
        advice: {
            default: {
                title: "Sans raison particulière",
                text: "Utilisez v4. Ses 122 bits aléatoires ne laissent aucune collision à craindre, et la valeur ne révèle rien.",
            },
            sorted: {
                title: "Pour des clés qui s’accumulent et se trient",
                text: "Utilisez v7. Les valeurs se trient dans l’ordre de création : chaque nouvelle valeur va donc à la fin d’un index. En revanche, elles révèlent le moment de leur création.",
            },
            named: {
                title: "Quand un même nom doit toujours donner le même identifiant",
                text: "Utilisez v5. v3 est l’ancienne méthode, avec MD5, et la norme recommande v5 plutôt que v3.",
            },
            legacy: {
                title: "Pour s’accorder à un système existant",
                text: "N’utilisez v1 ou v6 que pour s’accorder à un système qui les utilise. La norme recommande v7 lorsque c’est possible.",
            },
        },
        cautionsTitle: "Précautions",
        cautions: [
            "Un UUID n’est pas un secret. Ne l’utilisez pas comme mot de passe, jeton de session ou clé d’accès — rien qui laisse entrer quiconque le connaît. La norme (section 8) dit la même chose.",
            "v1, v6 et v7 contiennent le moment de leur création, lisible par tous (onglet Lire). Là où ce moment ne doit pas apparaître, utilisez v4.",
            "Certains programmes placent l’adresse MAC de l’appareil dans le nœud de v1 et v6. Un tel UUID peut identifier l’appareil qui l’a créé.",
            "v3 et v5 sont issus d’un nom. Qui peut deviner le nom peut retrouver l’UUID.",
        ],
    },
    labels: {
        list: "Pages du guide",
        groups: {
            random: "Aléatoire",
            time: "Horodatage",
            name: "Nom",
            custom: "Personnalisé",
            special: "Valeurs spéciales",
        },
        facts: "En bref",
        layout: "Ce que contiennent les chiffres",
        layoutCaption:
            "L’exemple de la norme. La couleur sous chaque chiffre correspond à son champ dans le tableau ci-dessous.",
        head: { field: "Champ", bits: "Bits", value: "Valeur", meaning: "Signification" },
        bitsCount: "{bits} bits",
        fields: {
            time_low: "Horodatage, partie basse",
            time_mid: "Horodatage, partie médiane",
            time_high: "Horodatage, partie haute",
            unix_ts_ms: "Heure Unix (millisecondes)",
            ver: "Version",
            var: "Variante — 10 : cette norme",
            clock_seq: "Séquence d’horloge",
            node: "Nœud",
            rand_a: "Aléatoire — un compteur lorsqu’il est généré ici",
            rand_b: "Aléatoire",
            random_a: "Aléatoire",
            random_b: "Aléatoire",
            random_c: "Aléatoire",
            md5_high: "Hachage MD5",
            md5_mid: "Hachage MD5",
            md5_low: "Hachage MD5",
            sha1_high: "Hachage SHA-1",
            sha1_mid: "Hachage SHA-1",
            sha1_low: "Hachage SHA-1",
            custom_a: "Choisi par son créateur",
            custom_b: "Choisi par son créateur",
            custom_c: "Choisi par son créateur",
        },
        timeRead: "Date et heure inscrites",
        nodeRandom: "Le bit multicast du nœud vaut 1 — un nœud généré aléatoirement.",
        nodeMac: "Le bit multicast du nœud vaut 0 — il peut s’agir de l’adresse MAC d’un appareil.",
        how: "Comment il est créé",
        when: "Quand l’utiliser",
        cautions: "Précautions",
        related: "Voir aussi",
        collision: {
            title: "La probabilité d’une collision",
            caption:
                "Combien d’UUID v4 avant que deux soient identiques ? La probabilité, calculée à partir de 122 bits aléatoires. Il en faut environ 2,7×10¹⁸ — un milliard par seconde pendant environ 86 ans — pour atteindre 50 %.",
            x: "UUID générés",
            y: "Probabilité que deux soient identiques",
            count: "Générés",
            chance: "Probabilité",
            half: "50 %",
        },
        sorting: {
            title: "Tri",
            caption:
                "32 UUID v4 et 32 UUID v7 générés à l’instant sur cet appareil, puis triés. En abscisse : l’ordre de création ; en ordonnée : la place après le tri. v7 suit la diagonale — chaque nouvelle valeur va tout à la fin. v4 est dispersé — chaque nouvelle valeur atterrit n’importe où.",
            made: "Ordre de création",
            rank: "Place après le tri",
            again: "Générer à nouveau",
            appended: "Placés à la fin : {appended}/{count}",
            point: "N° {made} à la création → n° {rank} après le tri",
        },
        reorder: {
            title: "v1 et v6",
            caption:
                "Les exemples v1 et v6 de la norme sont faits du même horodatage, de la même séquence d’horloge et du même nœud. v1 écrit d’abord la partie basse de l’horodatage ; v6 l’écrit en partant de la partie haute. Ainsi, v6 trié comme du texte est dans l’ordre chronologique, et v1 ne l’est pas.",
            time: "Horodatage (60 bits)",
            high: "Partie haute",
            mid: "Partie médiane",
            low: "Partie basse",
        },
        hash: {
            title: "D’un nom à un UUID",
            caption: "L’exemple de la norme (annexe A). Les deux chiffres qui changent sont la version et la variante.",
            namespace: "Espace de noms (DNS)",
            name: "Nom (UTF-8)",
            digest: "Hachage {algorithm} — {bits} bits",
            dropped: "Les {bits} bits restants sont abandonnés",
            stamped: "L’UUID, avec la version et la variante inscrites",
        },
        stamp: {
            title: "Inscrire la version et la variante sur vos chiffres",
            caption:
                "L’exemple de la norme en annexe B.2 — les 32 premiers chiffres du SHA-256 d’un nom. Le 13ᵉ chiffre devient 8 ; le 17ᵉ, 9 (1001), commence déjà par 10 et reste donc tel quel.",
            input: "32 chiffres en entrée",
            output: "v8",
        },
        order: {
            title: "Tri",
            caption:
                "Les exemples de ces pages, du plus petit au plus grand. Nil est toujours le premier et Max toujours le dernier.",
        },
    },
    kinds: {
        v4: {
            summary: [
                "L’UUID aléatoire. Sur ses 128 bits, les 122 autres que la version (4 bits) et la variante (2 bits) sont aléatoires.",
                "La valeur ne signifie rien : elle n’indique ni quand ni où elle a été créée.",
            ],
            facts: [
                { label: "Composé de", value: "122 bits aléatoires" },
                { label: "Tri", value: "Ne se trie pas" },
                { label: "Révèle", value: "Rien" },
                { label: "50 % de risque de collision", value: "À environ 2,7×10¹⁸ UUID générés" },
                { label: "Norme", value: "RFC 9562, section 5.4" },
            ],
            how: [
                {
                    title: "Bits aléatoires",
                    text: "128 bits issus d’une source aléatoire cryptographiquement sûre — ici, crypto.getRandomValues du navigateur.",
                },
                { title: "Version", text: "Le 13ᵉ chiffre est mis à 4." },
                {
                    title: "Variante",
                    text: "Les deux premiers bits du 17ᵉ chiffre sont mis à 10. Les autres restent aléatoires.",
                },
            ],
            when: "Sans raison particulière — la plupart des identifiants. Il convient comme clé de base de données, mais chaque nouvelle valeur atterrit n’importe où dans l’index : pour les très grandes tables, v7 est préférable (norme, section 2.1).",
            cautions: [
                "Aléatoire ne veut pas dire secret. La norme (section 8) recommande de ne pas supposer qu’un UUID est difficile à deviner.",
                "La probabilité ci-dessus vaut pour des bits uniformément aléatoires. La norme demande d’utiliser une source aléatoire cryptographiquement sûre (section 6.9).",
            ],
        },
        v7: {
            summary: [
                "Les 48 premiers bits contiennent l’heure Unix (millisecondes depuis 1970) ; le reste, des bits aléatoires. Il se trie donc dans l’ordre de création, et on peut y lire le moment de sa création.",
                "Plusieurs UUID créés dans la même milliseconde ne sont pas ordonnés par l’heure seule. Ici, les 12 bits qui suivent l’heure (rand_a) servent de compteur, ce qui garde l’ordre de création même au sein d’une milliseconde (la première méthode de la section 6.2).",
            ],
            facts: [
                {
                    label: "Composé de",
                    value: "48 bits d’heure Unix + un compteur de 12 bits + 62 bits aléatoires (tel que généré ici)",
                },
                { label: "Tri", value: "Dans l’ordre de création" },
                { label: "Révèle", value: "Le moment de sa création (à la milliseconde près)" },
                { label: "Plage de dates", value: "De 1970 à l’an 10889" },
                { label: "Norme", value: "RFC 9562, sections 5.7 et 6.2" },
            ],
            how: [
                {
                    title: "Heure",
                    text: "L’heure actuelle, en millisecondes depuis le 1970-01-01 00:00 UTC, va dans les 48 premiers bits.",
                },
                { title: "Version", text: "Le 13ᵉ chiffre est mis à 7." },
                {
                    title: "Compteur",
                    text: "La première valeur d’une nouvelle milliseconde fixe les 12 bits au hasard (avec le bit de poids fort à 0, pour qu’il ne déborde pas) ; chaque valeur suivante dans la même milliseconde ajoute un. Une horloge qui recule ne produit jamais une valeur plus petite que la précédente.",
                },
                {
                    title: "Variante et le reste",
                    text: "La variante est mise à 10 ; les 62 bits restants sont aléatoires.",
                },
            ],
            when: "Les clés de base de données, et les enregistrements, événements et journaux qui s’accumulent dans l’ordre chronologique. La norme aussi recommande v7 plutôt que v1 et v6 lorsque c’est possible (section 5.7).",
            cautions: [
                "Il révèle le moment de sa création, à la milliseconde près. Là où cela ne doit pas être connu, utilisez v4.",
                "Si l’horloge de l’appareil est fausse, l’heure inscrite l’est aussi.",
            ],
        },
        v1: {
            summary: [
                "Composé d’un horodatage de 60 bits (intervalles de 100 nanosecondes depuis le 15 octobre 1582), d’une séquence d’horloge de 14 bits et d’un nœud de 48 bits.",
                "L’horodatage est écrit en commençant par sa partie basse : trier le texte ne le met donc pas dans l’ordre chronologique — voir le schéma ci-dessous.",
                "Le nœud devait être l’adresse MAC de l’appareil ; ici, il est aléatoire (norme, section 6.10 — avec le bit multicast mis à 1).",
            ],
            facts: [
                {
                    label: "Composé de",
                    value: "60 bits d’horodatage + séquence d’horloge de 14 bits + nœud de 48 bits",
                },
                {
                    label: "Tri",
                    value: "Ne se trie pas — les 32 bits d’horodatage en tête repartent de zéro environ toutes les 7 minutes (429 secondes)",
                },
                { label: "Révèle", value: "Le moment de sa création (à 100 nanosecondes près), le nœud" },
                { label: "Plage de dates", value: "De 1582 à l’an 5236" },
                { label: "Norme", value: "RFC 9562, section 5.1" },
            ],
            how: [
                {
                    title: "Horodatage",
                    text: "L’heure actuelle, en intervalles de 100 nanosecondes depuis le 1582-10-15 00:00 UTC. Plusieurs UUID créés dans la même milliseconde ajoutent chacun un, si bien qu’aucun n’est identique.",
                },
                {
                    title: "Découpage",
                    text: "Les 60 bits sont découpés en 32 bits bas (time_low), 16 bits du milieu (time_mid) et 12 bits hauts (time_high), écrits dans cet ordre, avec la version 1 avant time_high.",
                },
                {
                    title: "Séquence d’horloge et nœud",
                    text: "Tirés au hasard une fois tant que cette page est ouverte, puis conservés. Le bit multicast du nœud est mis à 1.",
                },
            ],
            when: "Pour s’accorder à un système qui utilise v1. Pour un nouveau système, v7.",
            cautions: [
                "Il révèle le moment de sa création, à 100 nanosecondes près.",
                "Un v1 créé par un autre programme peut contenir l’adresse MAC de l’appareil dans son nœud, ce qui peut identifier cet appareil. La norme recommande de ne pas mettre d’adresses MAC dans les UUID (section 8).",
            ],
        },
        v6: {
            summary: [
                "Le même horodatage, la même séquence d’horloge et le même nœud que v1, mais l’horodatage est écrit en partant de sa partie haute. Il se trie donc dans l’ordre de création.",
                "Ici, comme le recommande la norme, chaque UUID reçoit une nouvelle séquence d’horloge et un nouveau nœud aléatoires (section 5.6).",
            ],
            facts: [
                {
                    label: "Composé de",
                    value: "Comme v1 — 60 bits d’horodatage + séquence d’horloge de 14 bits + nœud de 48 bits",
                },
                { label: "Tri", value: "Dans l’ordre de création" },
                { label: "Révèle", value: "Le moment de sa création (à 100 nanosecondes près), le nœud" },
                { label: "Plage de dates", value: "De 1582 à l’an 5236" },
                { label: "Norme", value: "RFC 9562, section 5.6" },
            ],
            how: [
                {
                    title: "Horodatage",
                    text: "Comme pour v1, des intervalles de 100 nanosecondes depuis le 1582-10-15 00:00 UTC.",
                },
                {
                    title: "Découpage",
                    text: "Les 60 bits sont écrits en partant de la partie haute : 32 bits, 16 bits, la version 6, puis les 12 derniers bits.",
                },
                {
                    title: "Séquence d’horloge et nœud",
                    text: "Tirés au hasard pour chaque UUID. Le bit multicast du nœud est mis à 1.",
                },
            ],
            when: "Quand un système qui utilise v1 a besoin du tri. Les systèmes qui n’utilisent pas v1 devraient utiliser v7, selon la norme (section 5.6).",
            cautions: ["Comme v1, il révèle le moment de sa création, à 100 nanosecondes près."],
        },
        v5: {
            summary: [
                "Généré en hachant avec SHA-1 un UUID d’espace de noms et un nom. Le même espace de noms et le même nom donnent le même UUID, quels que soient le moment et l’endroit où il est généré.",
                "La norme définit quatre espaces de noms — DNS (noms de domaine), URL, OID et X.500 DN — et tout autre UUID peut en servir. La norme ne dit pas comment un nom devient des octets ; ici, c’est UTF-8, espaces de début et de fin compris.",
            ],
            facts: [
                {
                    label: "Composé de",
                    value: "UUID d’espace de noms + nom → les 128 premiers bits de SHA-1 (160 bits)",
                },
                { label: "Tri", value: "Ne se trie pas" },
                { label: "Révèle", value: "Rien — mais qui devine le nom peut le recréer et comparer" },
                { label: "Même entrée", value: "Toujours le même UUID" },
                { label: "Norme", value: "RFC 9562, section 5.5" },
            ],
            how: [
                {
                    title: "Concaténation",
                    text: "Les octets du nom sont placés après les 16 octets de l’UUID d’espace de noms.",
                },
                { title: "Hachage", text: "SHA-1 donne 160 bits ; seuls les 128 premiers sont utilisés." },
                {
                    title: "Version et variante",
                    text: "Le 13ᵉ chiffre est mis à 5, et les deux premiers bits du 17ᵉ à 10.",
                },
            ],
            when: "Quand un nom doit toujours donner le même identifiant — un identifiant par URL, par exemple, ou une clé qui ressort identique quand on la recrée.",
            cautions: [
                "Qui peut deviner le nom peut retrouver l’UUID.",
                "SHA-1 n’est plus utilisé pour la sécurité. N’utilisez pas v5 comme secret ni comme signature.",
            ],
        },
        v3: {
            summary: [
                "Généré de la même façon que v5, mais avec le hachage MD5. MD5 donne 128 bits, tous utilisés.",
                "Le même espace de noms et le même nom donnent un UUID différent en v3 et en v5.",
            ],
            facts: [
                { label: "Composé de", value: "UUID d’espace de noms + nom → MD5 (128 bits)" },
                { label: "Tri", value: "Ne se trie pas" },
                { label: "Révèle", value: "Rien — mais qui devine le nom peut le recréer et comparer" },
                { label: "Même entrée", value: "Toujours le même UUID" },
                { label: "Norme", value: "RFC 9562, section 5.3" },
            ],
            how: [
                {
                    title: "Concaténation",
                    text: "Les octets du nom sont placés après les 16 octets de l’UUID d’espace de noms.",
                },
                { title: "Hachage", text: "MD5 donne 128 bits." },
                {
                    title: "Version et variante",
                    text: "Le 13ᵉ chiffre est mis à 3, et les deux premiers bits du 17ᵉ à 10.",
                },
            ],
            when: "Uniquement pour s’accorder à un système qui utilise v3. Pour un nouveau système, v5 — la norme aussi recommande v5 plutôt que v3.",
            cautions: [
                "Qui peut deviner le nom peut retrouver l’UUID.",
                "MD5 n’est plus utilisé pour la sécurité. N’utilisez pas v3 comme secret ni comme signature.",
            ],
        },
        v8: {
            summary: [
                "Seules la version (8) et la variante sont fixées ; les 122 autres bits sont laissés à son créateur. Il contient ce que son créateur décide — une disposition de l’heure qu’aucune autre version n’a, un autre hachage, les numéros propres à un système.",
                "Un UUID issu d’un nom avec un hachage plus récent que SHA-1, comme SHA-256, doit lui aussi être un v8 et non un v5, selon la norme (section 5.5) — le schéma ci-dessous en est un.",
                "Ici, les bits de version et de variante sont inscrits sur les 32 chiffres hexadécimaux que vous saisissez.",
            ],
            facts: [
                { label: "Composé de", value: "122 bits choisis par son créateur" },
                { label: "Tri", value: "Selon la disposition" },
                { label: "Révèle", value: "Selon la disposition" },
                { label: "Unicité", value: "Non garantie — elle dépend de son créateur" },
                { label: "Norme", value: "RFC 9562, section 5.8 ; exemples en annexe B" },
            ],
            layoutNote:
                "L’exemple de l’annexe B.1 (une disposition qui contient une heure). Seul son créateur sait ce qui se trouve où.",
            how: [
                {
                    title: "Contenu",
                    text: "Décider ce que contiennent les 122 bits — ici, vous saisissez les 32 chiffres.",
                },
                { title: "Version", text: "Le 13ᵉ chiffre est mis à 8." },
                {
                    title: "Variante",
                    text: "Les deux premiers bits du 17ᵉ chiffre sont mis à 10. Les autres restent tels que saisis.",
                },
            ],
            when: "Quand un système a besoin de sa propre disposition. Rien ne garantit que d’autres la lisent de la même façon.",
            cautions: [
                "La norme recommande de ne pas supposer qu’un v8 est unique (section 5.8). Il revient à son créateur d’éviter les doublons.",
                "Lire un v8 n’indique rien d’autre que sa version et sa variante — l’onglet Lire ne décompose pas le reste non plus.",
            ],
        },
        nil: {
            summary: [
                "L’UUID dont les 128 bits valent tous 0.",
                "Ses bits de version et de variante valent aussi 0 : ce n’est donc pas la variante de cette norme. L’onglet Lire l’affiche comme Nil, et non comme une version.",
            ],
            facts: [
                { label: "Valeur", value: "00000000-0000-0000-0000-000000000000" },
                { label: "Tri", value: "Le plus petit UUID" },
                { label: "Norme", value: "RFC 9562, section 5.9" },
            ],
            layoutNote: "Aucun champ — les 128 bits valent tous 0.",
            how: [],
            when: "Pour indiquer « aucune valeur » là où un UUID est attendu.",
            cautions: ["Nil est le même pour tout le monde. Ne l’utilisez pas comme identifiant de quoi que ce soit."],
        },
        max: {
            summary: [
                "L’UUID dont les 128 bits valent tous 1.",
                "Ses bits de variante valent 111, qui ne sont pas ceux de cette norme (ils sont réservés pour l’avenir). L’onglet Lire l’affiche comme Max.",
            ],
            facts: [
                { label: "Valeur", value: "ffffffff-ffff-ffff-ffff-ffffffffffff" },
                { label: "Tri", value: "Le plus grand UUID" },
                { label: "Norme", value: "RFC 9562, section 5.10" },
            ],
            layoutNote: "Aucun champ — les 128 bits valent tous 1.",
            how: [],
            when: "Pour occuper une place qui demande la plus grande valeur, comme la fin d’une liste.",
            cautions: ["Max est le même pour tout le monde. Ne l’utilisez pas comme identifiant de quoi que ce soit."],
        },
    },
    privacy: "Les UUID générés et le texte collé ne quittent jamais cet appareil.",
};
