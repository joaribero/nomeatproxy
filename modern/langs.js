/* Extra languages for No Meat Proxy (EN lives in the HTML, ES inline in each page). */
(function () {
  var ABBR = {
    'ETL': 'Extract, Transform, Load', 'DWH': 'Data warehouse', 'SOR': 'System of record',
    'CDC': 'Change data capture', 'PK': 'Primary key', 'ADR-14': 'Architecture Decision Record #14',
    'SLA': 'Service level agreement'
  };
  var NOHELLO = '<a href="https://nohello.net" target="_blank" rel="noopener">nohello.net</a>';
  function ab(s) { return s.replace(/\[(ETL|DWH|SOR|CDC|PK|ADR-14|SLA)\]/g, function (m, k) { return '<abbr title="' + ABBR[k] + '">' + k + '</abbr>'; }); }
  function bot(b) {
    return '<p>' + b.hi + '</p><p><strong>' + b.ctxL + '</strong> ' + ab(b.ctx) + '</p><p><strong>' + b.qL + '</strong></p><ol>' +
      b.qs.map(function (q, i) { return '<li>' + (i === 5 ? '<mark>' + ab(q) + '</mark>' : ab(q)) + '</li>'; }).join('') +
      '</ol><p>' + b.bye + '</p>';
  }
  function notes(L) {
    return '<li><span class="key k-abbr">SOR</span>' + L.notes[0] + '</li><li><span class="key">1–5, 7</span>' + L.notes[1] + '</li><li><span class="key k-mark">6</span>' + L.notes[2] + '</li>';
  }
  function pipe(L, arrowClass) {
    var a = '<span' + (arrowClass ? ' class="arrow"' : '') + '>→</span>';
    var n = function (t, you) { return '<span class="node' + (you ? ' you' : '') + '">' + t + '</span>'; };
    return n(L.pipe[0]) + a + n(L.pipe[1], 1) + a + n(L.pipe[2]) + a + n(L.pipe[1], 1) + a + n(L.pipe[0]);
  }
  function faq(L, dict) {
    return L.faq.map(function (f, i) { return '<div><dt>' + f[0] + '</dt><dd>' + (dict && i === 2 ? L.faqDict : f[1]) + '</dd></div>'; }).join('');
  }

  var LANGS = {
    pt: {
      name: 'Português', locale: 'pt-BR',
      eyebrow: `Coloque isso no seu perfil do Slack. Ou do Teams. A gente não julga.`,
      h1: `Não seja um <mark>meat proxy</mark>.`,
      lead: `Se o seu agente de IA tem perguntas para mim, leia-as primeiro. Depois me pergunte o que você ainda não sabe, com as suas próprias palavras.`,
      heroLead: `Não seja um. Se o seu agente de IA tem perguntas para mim, leia-as primeiro. Depois me pergunte o que você ainda não sabe, com as suas próprias palavras.`,
      defAria: `Definição`, pos: `substantivo, do inglês`,
      def: `Pessoa cuja única contribuição para uma conversa é copiar as mensagens de um agente de IA para outras pessoas e colar as respostas de volta. Adiciona atraso. Remove contexto. Ainda espera um obrigado.`,
      ex: `"Perguntei ao Dwight do que ele precisava e ele colou as mesmas 40 linhas de novo. Um meat proxy completo."`,
      pipe: [`Agente`, `Você (Ctrl+C, Ctrl+V)`, `Eu`], pipeAria: `Como funciona um meat proxy`,
      badLabel: `Assim não`,
      bot: {
        hi: `Olá! 👋 Estou entrando em contato sobre a integração do módulo de conciliação. Identifiquei algumas perguntas que me ajudariam a avançar de forma eficiente.`,
        ctxL: `Contexto:`,
        ctx: `o fluxo de [ETL] atual para o [DWH] ingere registros do [SOR] via [CDC], mas detectei possíveis inconsistências no mapeamento das [PK] compostas em relação ao modelo canônico definido no [ADR-14].`,
        qL: `Perguntas:`,
        qs: [
          `Qual é a estratégia de idempotência esperada para os retries do consumer?`,
          `Existe um [SLA] definido para a latência end-to-end do pipeline?`,
          `O esquema de particionamento atual comporta o crescimento projetado?`,
          `Precisamos manter retrocompatibilidade com a v1 do contrato?`,
          `Quem é o owner do tópico de eventos de faturamento?`,
          `Devo usar a tabela de clientes nova ou a antiga?`,
          `Existe documentação sobre as convenções de nomenclatura?`
        ],
        bye: `Fico no aguardo da sua resposta para dar continuidade. Muito obrigado! 🙌`
      },
      badM2: `Desculpa, o que exatamente você está tentando fazer?`,
      badM3: `Ótima pergunta! Obrigado por esclarecer. Com base na sua resposta, tenho mais algumas perguntas: …`,
      notes: [
        `Siglas que o agente tirou do seu código. Ninguém fora da sua sessão sabe o que significam.`,
        `Perguntas que o agente fez porque você nunca contou o que estava fazendo. Você poderia ter respondido a maioria.`,
        `A única pergunta que importava, enterrada no meio.`
      ],
      goodLabel: `Assim sim`,
      goodM1: `Oi Oscar, estou adicionando a conciliação ao relatório de faturas. Uso a tabela de clientes nova ou a antiga? Na nova não encontro os clientes desativados.`,
      goodM2: `A nova. Os desativados têm status = inativo 👍`,
      goodLead: `Mesmo problema. Uma pergunta, dois minutos. Ninguém precisou bancar o detetive.`,
      whyH2: `Por que isso irrita tanto?`,
      why: [
        [`Você se poupou do trabalho de entender. Eu não.`, `Copiar e colar levou dez segundos. Decifrar me leva dez minutos. Ótimo negócio, para você.`],
        [`Seu agente fala o próprio dialeto.`, `Siglas, nomes de arquivos, decisões que ele leu no seu repositório. Fora da sua sessão, ninguém entende nada.`],
        [`A maioria das perguntas dele é falta de contexto.`, `Quando um agente não sabe o que você quer, ele pergunta sobre tudo. Esse contexto está com você, não comigo.`],
        [`Se você não entende a pergunta, também não vai entender a resposta.`, `Aí você cola minha resposta no agente e a gente começa tudo de novo. E de novo.`]
      ],
      howH2: `Antes de me escrever`,
      steps: [
        [`Leia as perguntas do seu agente.`, `Todas. Sim, inteiras. É a parte que não dá para pular.`],
        [`Responda as que você souber.`, `A maioria some quando você conta ao agente o que está tentando fazer.`],
        [`Encontre o que realmente te trava.`, `Quase sempre é uma pergunta só. Às vezes duas.`],
        [`Escreva você mesmo.`, `O que você está fazendo, o que precisa saber e o que já tentou. Três linhas bastam.`],
        [`Anexe o que o agente escreveu, se ajudar.`, `Abaixo da sua pergunta, como referência. Nunca no lugar dela.`]
      ],
      faqH2: `"Mas…"`,
      faq: [
        [`"É mais rápido."`, `Para você.`],
        [`"Meu agente escreve melhor do que eu."`, `Então ele pode responder as próprias perguntas.`],
        [`"Vou passar a sua resposta para o meu agente."`, `Essa é, literalmente, a definição no começo desta página.`],
        [`"Então não posso usar IA?"`, `Claro que pode. Use para pensar, planejar ou corrigir o que escreveu. Só entenda o que você envia.`]
      ],
      faqDict: `Essa é, literalmente, a definição do dicionário.`,
      test: `Se você não consegue explicar a pergunta em voz alta sem ler, ela ainda não está pronta para enviar.`,
      profileH2: `Coloque no seu perfil`, profileLabel: `Texto para o seu status ou bio`,
      profileText: `Por favor, nada de meat proxy comigo 🥩 Se a sua IA tem perguntas para mim, leia e me pergunte com as suas próprias palavras: joaribero.github.io/nomeatproxy`,
      copy: `Copiar texto`, copied: `Copiado`, selected: `Selecionado. Pressione Ctrl+C para copiar.`,
      disclaimer: `Esta página é meio de brincadeira. Não é direcionada a ninguém em particular e não é contra a IA (afinal, a IA ajudou a fazê-la). Se alguém te mandou este link, não está bravo com você. Só quer te ajudar mais rápido.`,
      inspired: `Inspirado em {link}.`,
      madeWithAI: `Ironicamente, esta página foi feita com IA. Mas uma pessoa leu cada palavra antes de publicar.`,
      // desktop-only
      file: `Arquivo`, view: `Exibir`, iCtx: `contexto<br>(vazio)`, iQ: `perguntas_v7_FINAL.md`, iOwn: `minhas_palavras.txt<br>0 KB`,
      heroH2: `Sobre`, heroPh: `Status atual`,
      heroList: [`Recebendo mensagens de 214 palavras escritas por agentes.`, `Decifrando siglas que ninguém explicou.`, `Esperando uma pergunta escrita por um humano.`],
      warnH2: `Mensagem recebida`, warn1: `Dwight S. te enviou 214 palavras.`, warn2: `Perguntas: 7. Siglas sem explicação: 8. Palavras escritas pelo Dwight: 0.`,
      warnAsk: `Perguntar ao Dwight`, warnRead: `Ler mesmo assim`,
      badDesc: `Uma conversa com cara de real, reconstruída para fins científicos. Passe o mouse nas siglas sublinhadas, se tiver coragem.`,
      badPh: `Conversa · 3 mensagens`, badPh2: `O que deu errado`,
      wizTitle: `Checklist`, wizDesc: `Enviar é liberado quando você terminar. Confiamos na sua palavra.`, wizReset: `Recomeçar`, wizSend: `Enviar`,
      dictH2: `Dicionário`, goodPh: `Conversa · resolvida em 2 minutos`,
      whyFile: `por_que.txt`, whyTitle: `Por que irrita`, whyPh: `Motivos · 4`,
      helpH2: `Ajuda`, faqPh: `Desculpas comuns`,
      stH2: `Status do perfil`, stLabel: `Cole isso no Slack, Teams ou onde quiser`,
      aboutFile: `sobre_esta_pagina.txt`, dockAria: `Janelas`,
      nope: `Boa tentativa. Esta não dá para fechar. Os colegas do Dwight também não conseguem.`,
      wait: `O Dwight perguntou ao agente dele. Aguarde…`,
      count: `{n} de 5 concluídos`, ready: `Pronto. Feche o seu agente e comece a escrever.`,
      min: `Minimizar`, max: `Maximizar`, cls: `Fechar`, show: `Mostrar`
    },

    fr: {
      name: 'Français', locale: 'fr-FR',
      eyebrow: `À mettre dans ton profil Slack. Ou Teams. On ne juge pas.`,
      h1: `Ne sois pas un <mark>meat proxy</mark>.`,
      lead: `Si ton agent IA a des questions pour moi, lis-les d'abord. Ensuite, demande-moi ce que tu ne sais toujours pas, avec tes propres mots.`,
      heroLead: `N'en sois pas un. Si ton agent IA a des questions pour moi, lis-les d'abord. Ensuite, demande-moi ce que tu ne sais toujours pas, avec tes propres mots.`,
      defAria: `Définition`, pos: `nom, de l'anglais`,
      def: `Personne dont la seule contribution à une conversation consiste à copier les messages d'un agent IA vers d'autres humains, puis à recoller les réponses. Ajoute de la latence. Retire le contexte. Attend quand même un merci.`,
      ex: `« J'ai demandé à Dwight ce dont il avait besoin, et il m'a recollé les mêmes 40 lignes. Un vrai meat proxy. »`,
      pipe: [`Agent`, `Toi (Ctrl+C, Ctrl+V)`, `Moi`], pipeAria: `Comment fonctionne un meat proxy`,
      badLabel: `À éviter`,
      bot: {
        hi: `Bonjour ! 👋 Je te contacte au sujet de l'intégration du module de rapprochement. J'ai identifié quelques questions qui m'aideraient à avancer efficacement.`,
        ctxL: `Contexte :`,
        ctx: `le flux [ETL] actuel vers le [DWH] ingère les enregistrements du [SOR] via [CDC], mais j'ai détecté de possibles incohérences dans le mapping des [PK] composites par rapport au modèle canonique défini dans l'[ADR-14].`,
        qL: `Questions :`,
        qs: [
          `Quelle est la stratégie d'idempotence attendue pour les retries du consumer ?`,
          `Existe-t-il un [SLA] défini pour la latence end-to-end du pipeline ?`,
          `Le schéma de partitionnement actuel tient-il compte de la croissance prévue ?`,
          `Faut-il maintenir la rétrocompatibilité avec la v1 du contrat ?`,
          `Qui est l'owner du topic des événements de facturation ?`,
          `Dois-je utiliser la nouvelle table clients ou l'ancienne ?`,
          `Existe-t-il une documentation sur les conventions de nommage ?`
        ],
        bye: `Dans l'attente de ta réponse pour pouvoir avancer. Merci beaucoup ! 🙌`
      },
      badM2: `Pardon, tu essaies de faire quoi, exactement ?`,
      badM3: `Excellente question ! Merci pour la précision. Sur la base de ta réponse, j'ai quelques questions complémentaires : …`,
      notes: [
        `Des sigles que l'agent a trouvés dans ton code. Personne en dehors de ta session ne sait ce qu'ils veulent dire.`,
        `Des questions que l'agent a posées parce que tu ne lui as jamais dit ce que tu faisais. Tu aurais pu répondre à la plupart.`,
        `La seule question qui comptait, enterrée au milieu.`
      ],
      goodLabel: `À faire`,
      goodM1: `Salut Oscar, j'ajoute le rapprochement au rapport des factures. J'utilise la nouvelle table clients ou l'ancienne ? Dans la nouvelle, je ne trouve pas les clients désactivés.`,
      goodM2: `La nouvelle. Les clients désactivés ont status = inactive 👍`,
      goodLead: `Même problème. Une question, deux minutes. Personne n'a eu besoin de jouer les détectives.`,
      whyH2: `Pourquoi c'est si agaçant ?`,
      why: [
        [`Tu t'es épargné l'effort de comprendre. Pas moi.`, `Copier-coller t'a pris dix secondes. Le déchiffrer me prend dix minutes. Bonne affaire, pour toi.`],
        [`Ton agent parle son propre dialecte.`, `Des sigles, des noms de fichiers, des décisions lues dans ton dépôt. Hors de ta session, c'est du charabia.`],
        [`La plupart de ses questions viennent d'un manque de contexte.`, `Quand un agent ne sait pas ce que tu veux, il pose des questions sur tout. Ce contexte, c'est toi qui l'as. Pas moi.`],
        [`Si tu ne comprends pas la question, tu ne comprendras pas la réponse.`, `Alors tu vas recoller ma réponse à l'agent, et on recommence. Encore et encore.`]
      ],
      howH2: `Avant de m'écrire`,
      steps: [
        [`Lis les questions de ton agent.`, `Toutes. Oui, en entier. C'est l'étape qu'on ne peut pas sauter.`],
        [`Réponds à celles que tu peux.`, `La plupart disparaissent quand tu expliques à l'agent ce que tu essaies vraiment de faire.`],
        [`Trouve ce qui te bloque vraiment.`, `C'est presque toujours une seule question. Parfois deux.`],
        [`Écris-la toi-même.`, `Ce que tu fais, ce que tu as besoin de savoir, ce que tu as déjà essayé. Trois lignes suffisent.`],
        [`Joins la réponse de l'agent si ça aide.`, `Sous ta question, comme référence. Jamais à sa place.`]
      ],
      faqH2: `« Mais… »`,
      faq: [
        [`« C'est plus rapide. »`, `Pour toi.`],
        [`« Mon agent écrit mieux que moi. »`, `Alors il peut répondre à ses propres questions.`],
        [`« Je vais juste passer ta réponse à mon agent. »`, `C'est littéralement la définition en haut de cette page.`],
        [`« Donc je n'ai pas le droit d'utiliser l'IA ? »`, `Bien sûr que si. Utilise-la pour réfléchir, planifier ou corriger ton texte. Comprends juste ce que tu envoies.`]
      ],
      faqDict: `C'est littéralement la définition du dictionnaire.`,
      test: `Si tu ne peux pas expliquer la question à voix haute sans la lire, elle n'est pas prête à être envoyée.`,
      profileH2: `Mets-le dans ton profil`, profileLabel: `Texte pour ton statut ou ta bio`,
      profileText: `Pas de meat proxy avec moi, merci 🥩 Si ton IA a des questions pour moi, lis-les et pose-les avec tes propres mots : joaribero.github.io/nomeatproxy`,
      copy: `Copier le texte`, copied: `Copié`, selected: `Sélectionné. Appuie sur Ctrl+C pour copier.`,
      disclaimer: `Cette page est à prendre au second degré. Elle ne vise personne en particulier et n'est pas contre l'IA (c'est d'ailleurs l'IA qui a aidé à la faire). Si quelqu'un t'a envoyé ce lien, il ne t'en veut pas. Il veut juste t'aider plus vite.`,
      inspired: `Inspiré de {link}.`,
      madeWithAI: `Ironiquement, cette page a été faite avec l'IA. Mais un humain a relu chaque mot avant de la publier.`,
      file: `Fichier`, view: `Affichage`, iCtx: `contexte<br>(vide)`, iQ: `questions_v7_FINAL.md`, iOwn: `mes_propres_mots.txt<br>0 Ko`,
      heroH2: `À propos`, heroPh: `Statut actuel`,
      heroList: [`Reçoit des messages de 214 mots écrits par des agents.`, `Déchiffre des sigles que personne n'a expliqués.`, `Attend une question écrite par un humain.`],
      warnH2: `Message entrant`, warn1: `Dwight S. t'a envoyé 214 mots.`, warn2: `Questions : 7. Sigles non expliqués : 8. Mots écrits par Dwight : 0.`,
      warnAsk: `Demander à Dwight`, warnRead: `Lire quand même`,
      badDesc: `Un fil plus vrai que nature, reconstitué pour la science. Survole les sigles soulignés, si tu l'oses.`,
      badPh: `Fil · 3 messages`, badPh2: `Ce qui n'a pas marché`,
      wizTitle: `Checklist`, wizDesc: `Le bouton Envoyer se débloque quand tu as fini. On te fait confiance.`, wizReset: `Recommencer`, wizSend: `Envoyer`,
      dictH2: `Dictionnaire`, goodPh: `Fil · résolu en 2 minutes`,
      whyFile: `pourquoi.txt`, whyTitle: `Pourquoi c'est agaçant`, whyPh: `Raisons · 4`,
      helpH2: `Aide`, faqPh: `Excuses fréquentes`,
      stH2: `Statut du profil`, stLabel: `Colle ça dans Slack, Teams ou ailleurs`,
      aboutFile: `a_propos_de_cette_page.txt`, dockAria: `Fenêtres`,
      nope: `Bien essayé. Celle-ci ne se ferme pas. Les collègues de Dwight n'y arrivent pas non plus.`,
      wait: `Dwight a demandé à son agent. Patiente…`,
      count: `{n} sur 5 terminées`, ready: `C'est prêt. Ferme ton agent et commence à écrire.`,
      min: `Réduire`, max: `Agrandir`, cls: `Fermer`, show: `Afficher`
    },

    de: {
      name: 'Deutsch', locale: 'de-DE',
      eyebrow: `Für dein Slack-Profil. Oder Teams. Wir urteilen nicht.`,
      h1: `Sei kein <mark>Meat Proxy</mark>.`,
      lead: `Wenn dein KI-Agent Fragen an mich hat, lies sie zuerst selbst. Dann frag mich, was du immer noch nicht weißt, in deinen eigenen Worten.`,
      heroLead: `Sei keiner. Wenn dein KI-Agent Fragen an mich hat, lies sie zuerst selbst. Dann frag mich, was du immer noch nicht weißt, in deinen eigenen Worten.`,
      defAria: `Definition`, pos: `Substantiv, aus dem Englischen`,
      def: `Ein Mensch, dessen einziger Beitrag zu einem Gespräch darin besteht, Nachrichten eines KI-Agenten an andere Menschen weiterzukopieren und die Antworten zurückzukopieren. Erhöht die Latenz. Entfernt den Kontext. Erwartet trotzdem ein Dankeschön.`,
      ex: `„Ich habe Dwight gefragt, was er braucht, und er hat mir dieselben 40 Zeilen nochmal reinkopiert. Ein echter Meat Proxy.“`,
      pipe: [`Agent`, `Du (Strg+C, Strg+V)`, `Ich`], pipeAria: `So funktioniert ein Meat Proxy`,
      badLabel: `Bitte nicht`,
      bot: {
        hi: `Hallo! 👋 Ich melde mich wegen der Integration des Abgleichsmoduls. Ich habe einige Fragen identifiziert, die mir helfen würden, effizient voranzukommen.`,
        ctxL: `Kontext:`,
        ctx: `Der aktuelle [ETL]-Flow ins [DWH] übernimmt Datensätze aus dem [SOR] per [CDC], allerdings habe ich mögliche Inkonsistenzen beim Mapping der zusammengesetzten [PK]s im Vergleich zum in [ADR-14] definierten kanonischen Modell festgestellt.`,
        qL: `Fragen:`,
        qs: [
          `Welche Idempotenz-Strategie wird für Consumer-Retries erwartet?`,
          `Gibt es ein definiertes [SLA] für die End-to-End-Latenz der Pipeline?`,
          `Berücksichtigt das aktuelle Partitionierungsschema das prognostizierte Wachstum?`,
          `Müssen wir die Abwärtskompatibilität mit Vertrag v1 beibehalten?`,
          `Wer ist Owner des Topics für Abrechnungsevents?`,
          `Soll ich die neue oder die alte Kundentabelle verwenden?`,
          `Gibt es eine Dokumentation zu Namenskonventionen?`
        ],
        bye: `Ich freue mich auf deine Rückmeldung, damit ich weitermachen kann. Vielen Dank! 🙌`
      },
      badM2: `Sorry, was genau versuchst du eigentlich zu machen?`,
      badM3: `Gute Frage! Danke für die Klarstellung. Basierend auf deiner Antwort habe ich noch ein paar Folgefragen: …`,
      notes: [
        `Abkürzungen, die der Agent aus deinem Code aufgeschnappt hat. Außerhalb deiner Session weiß niemand, was sie bedeuten.`,
        `Fragen, die der Agent gestellt hat, weil du ihm nie gesagt hast, was du vorhast. Die meisten hättest du selbst beantworten können.`,
        `Die einzige Frage, die zählte, irgendwo in der Mitte vergraben.`
      ],
      goodLabel: `Bitte so`,
      goodM1: `Hi Oscar, ich baue den Abgleich in den Rechnungsbericht ein. Soll ich die neue oder die alte Kundentabelle nehmen? In der neuen finde ich die deaktivierten Kunden nicht.`,
      goodM2: `Die neue. Deaktivierte Kunden haben status = inactive 👍`,
      goodLead: `Gleiches Problem. Eine Frage, zwei Minuten. Niemand musste Detektiv spielen.`,
      whyH2: `Warum nervt das so?`,
      why: [
        [`Du hast dir die Arbeit des Verstehens gespart. Ich nicht.`, `Copy-Paste hat dich zehn Sekunden gekostet. Das Entschlüsseln kostet mich zehn Minuten. Toller Deal, für dich.`],
        [`Dein Agent spricht seinen eigenen Dialekt.`, `Abkürzungen, Dateinamen, Entscheidungen aus deinem Repo. Außerhalb deiner Session ist das alles Kauderwelsch.`],
        [`Die meisten seiner Fragen sind fehlender Kontext.`, `Wenn ein Agent nicht weiß, was du willst, fragt er nach allem. Den Kontext hast du. Ich nicht.`],
        [`Wenn du die Frage nicht verstehst, verstehst du auch die Antwort nicht.`, `Also kopierst du meine Antwort zurück in den Agenten, und alles geht von vorne los. Und wieder.`]
      ],
      howH2: `Bevor du mir schreibst`,
      steps: [
        [`Lies die Fragen deines Agenten.`, `Alle. Ja, komplett. Diesen Schritt kannst du nicht überspringen.`],
        [`Beantworte die, die du kannst.`, `Die meisten erledigen sich, sobald du dem Agenten sagst, was du eigentlich vorhast.`],
        [`Finde heraus, was dich wirklich blockiert.`, `Fast immer ist es eine einzige Frage. Manchmal zwei.`],
        [`Schreib sie selbst.`, `Was du machst, was du wissen musst, was du schon probiert hast. Drei Zeilen reichen.`],
        [`Häng die Ausgabe des Agenten an, wenn es hilft.`, `Unter deiner Frage, als Referenz. Nie statt ihr.`]
      ],
      faqH2: `„Aber…“`,
      faq: [
        [`„Das geht schneller.“`, `Für dich.`],
        [`„Mein Agent schreibt besser als ich.“`, `Dann kann er auch seine eigenen Fragen beantworten.`],
        [`„Ich geb deine Antwort einfach meinem Agenten.“`, `Das ist wortwörtlich die Definition oben auf dieser Seite.`],
        [`„Also darf ich gar keine KI benutzen?“`, `Natürlich darfst du. Nutz sie zum Nachdenken, Planen oder Korrigieren. Versteh nur, was du abschickst.`]
      ],
      faqDict: `Das ist wortwörtlich die Definition im Wörterbuch.`,
      test: `Wenn du die Frage nicht laut erklären kannst, ohne sie abzulesen, ist sie noch nicht bereit zum Abschicken.`,
      profileH2: `Pack es in dein Profil`, profileLabel: `Text für deinen Status oder deine Bio`,
      profileText: `Bitte keine Meat-Proxy-Nachrichten an mich 🥩 Wenn deine KI Fragen an mich hat, lies sie und frag mich in deinen eigenen Worten: joaribero.github.io/nomeatproxy`,
      copy: `Text kopieren`, copied: `Kopiert`, selected: `Markiert. Drück Strg+C zum Kopieren.`,
      disclaimer: `Diese Seite ist mit einem Augenzwinkern gemeint. Sie richtet sich gegen niemanden persönlich und ist auch nicht gegen KI (die hat schließlich beim Bauen geholfen). Wenn dir jemand diesen Link geschickt hat, ist er nicht sauer auf dich. Er will dir nur schneller helfen können.`,
      inspired: `Inspiriert von {link}.`,
      madeWithAI: `Ironischerweise wurde diese Seite mit KI erstellt. Aber ein Mensch hat jedes Wort gelesen, bevor sie veröffentlicht wurde.`,
      file: `Datei`, view: `Ansicht`, iCtx: `kontext<br>(leer)`, iQ: `fragen_v7_FINAL.md`, iOwn: `meine_eigenen_worte.txt<br>0 KB`,
      heroH2: `Über`, heroPh: `Aktueller Status`,
      heroList: [`Empfange 214-Wörter-Nachrichten von Agenten.`, `Entschlüssle Abkürzungen, die niemand erklärt hat.`, `Warte auf eine Frage, die ein Mensch geschrieben hat.`],
      warnH2: `Eingehende Nachricht`, warn1: `Dwight S. hat dir 214 Wörter geschickt.`, warn2: `Fragen: 7. Unerklärte Abkürzungen: 8. Von Dwight geschriebene Wörter: 0.`,
      warnAsk: `Dwight fragen`, warnRead: `Trotzdem lesen`,
      badDesc: `Ein täuschend echter Thread, rekonstruiert im Dienste der Wissenschaft. Fahr über die unterstrichenen Abkürzungen, wenn du dich traust.`,
      badPh: `Thread · 3 Nachrichten`, badPh2: `Was schiefging`,
      wizTitle: `Checkliste`, wizDesc: `Senden wird freigeschaltet, wenn du fertig bist. Wir vertrauen dir.`, wizReset: `Neu anfangen`, wizSend: `Senden`,
      dictH2: `Wörterbuch`, goodPh: `Thread · in 2 Minuten gelöst`,
      whyFile: `warum.txt`, whyTitle: `Warum das nervt`, whyPh: `Gründe · 4`,
      helpH2: `Hilfe`, faqPh: `Häufige Ausreden`,
      stH2: `Profilstatus`, stLabel: `Füg das in Slack, Teams oder sonst wo ein`,
      aboutFile: `ueber_diese_seite.txt`, dockAria: `Fenster`,
      nope: `Netter Versuch. Das hier lässt sich nicht schließen. Dwights Kollegen schaffen es auch nicht.`,
      wait: `Dwight hat seinen Agenten gefragt. Bitte warten…`,
      count: `{n} von 5 erledigt`, ready: `Fertig. Schließ deinen Agenten und fang an zu tippen.`,
      min: `Minimieren`, max: `Maximieren`, cls: `Schließen`, show: `Anzeigen`
    },

    it: {
      name: 'Italiano', locale: 'it-IT',
      eyebrow: `Mettilo nel tuo profilo Slack. O Teams. Non giudichiamo.`,
      h1: `Non fare il <mark>meat proxy</mark>.`,
      lead: `Se il tuo agente IA ha domande per me, leggile prima tu. Poi chiedimi quello che ancora non sai, con parole tue.`,
      heroLead: `Non esserlo. Se il tuo agente IA ha domande per me, leggile prima tu. Poi chiedimi quello che ancora non sai, con parole tue.`,
      defAria: `Definizione`, pos: `sostantivo, dall'inglese`,
      def: `Persona il cui unico contributo a una conversazione è copiare i messaggi di un agente IA ad altre persone e incollare indietro le risposte. Aggiunge latenza. Toglie contesto. Si aspetta comunque un grazie.`,
      ex: `"Ho chiesto a Dwight di cosa avesse bisogno e mi ha incollato di nuovo le stesse 40 righe. Un meat proxy fatto e finito."`,
      pipe: [`Agente`, `Tu (Ctrl+C, Ctrl+V)`, `Io`], pipeAria: `Come funziona un meat proxy`,
      badLabel: `Così no`,
      bot: {
        hi: `Ciao! 👋 Ti scrivo in merito all'integrazione del modulo di riconciliazione. Ho individuato alcune domande che mi aiuterebbero a procedere in modo efficiente.`,
        ctxL: `Contesto:`,
        ctx: `l'attuale flusso [ETL] verso il [DWH] acquisisce i record dal [SOR] tramite [CDC], ma ho rilevato possibili incongruenze nella mappatura delle [PK] composite rispetto al modello canonico definito nell'[ADR-14].`,
        qL: `Domande:`,
        qs: [
          `Qual è la strategia di idempotenza prevista per i retry del consumer?`,
          `Esiste uno [SLA] definito per la latenza end-to-end della pipeline?`,
          `L'attuale schema di partizionamento tiene conto della crescita prevista?`,
          `Dobbiamo mantenere la retrocompatibilità con la v1 del contratto?`,
          `Chi è l'owner del topic degli eventi di fatturazione?`,
          `Devo usare la tabella clienti nuova o quella vecchia?`,
          `Esiste documentazione sulle convenzioni di naming?`
        ],
        bye: `Resto in attesa di un tuo riscontro per poter proseguire. Grazie mille! 🙌`
      },
      badM2: `Scusa, ma cosa stai cercando di fare, esattamente?`,
      badM3: `Ottima domanda! Grazie per il chiarimento. In base alla tua risposta, ho alcune domande di approfondimento: …`,
      notes: [
        `Sigle che l'agente ha preso dal tuo codice. Nessuno fuori dalla tua sessione sa cosa significano.`,
        `Domande che l'agente ha fatto perché non gli hai mai detto cosa stavi facendo. Alla maggior parte potevi rispondere tu.`,
        `L'unica domanda che contava, sepolta nel mezzo.`
      ],
      goodLabel: `Così sì`,
      goodM1: `Ciao Oscar, sto aggiungendo la riconciliazione al report delle fatture. Uso la tabella clienti nuova o quella vecchia? In quella nuova non trovo i clienti disattivati.`,
      goodM2: `Quella nuova. I clienti disattivati hanno status = inactive 👍`,
      goodLead: `Stesso problema. Una domanda, due minuti. Nessuno ha dovuto fare il detective.`,
      whyH2: `Perché dà così fastidio?`,
      why: [
        [`Ti sei risparmiato la fatica di capire. Io no.`, `Il copia e incolla ti ha preso dieci secondi. Decifrarlo a me ne prende dieci minuti. Ottimo affare, per te.`],
        [`Il tuo agente parla un suo dialetto.`, `Sigle, nomi di file, decisioni lette nel tuo repo. Fuori dalla tua sessione, è arabo.`],
        [`La maggior parte delle sue domande è mancanza di contesto.`, `Quando un agente non sa cosa vuoi, chiede di tutto. Quel contesto ce l'hai tu, non io.`],
        [`Se non capisci la domanda, non capirai nemmeno la risposta.`, `Quindi incollerai la mia risposta all'agente e si ricomincia da capo. E ancora.`]
      ],
      howH2: `Prima di scrivermi`,
      steps: [
        [`Leggi le domande del tuo agente.`, `Tutte. Sì, per intero. È il passaggio che non puoi saltare.`],
        [`Rispondi a quelle che sai.`, `La maggior parte sparisce quando spieghi all'agente cosa stai cercando di fare.`],
        [`Trova cosa ti blocca davvero.`, `Quasi sempre è una sola domanda. A volte due.`],
        [`Scrivila tu.`, `Cosa stai facendo, cosa ti serve sapere, cosa hai già provato. Bastano tre righe.`],
        [`Allega l'output dell'agente se serve.`, `Sotto la tua domanda, come riferimento. Mai al suo posto.`]
      ],
      faqH2: `"Ma…"`,
      faq: [
        [`"È più veloce."`, `Per te.`],
        [`"Il mio agente scrive meglio di me."`, `Allora può rispondere alle sue domande da solo.`],
        [`"Passo la tua risposta al mio agente."`, `È letteralmente la definizione in cima a questa pagina.`],
        [`"Quindi non posso usare l'IA?"`, `Certo che puoi. Usala per pensare, pianificare o correggere quello che scrivi. Basta che capisci cosa mandi.`]
      ],
      faqDict: `È letteralmente la definizione nel dizionario.`,
      test: `Se non riesci a spiegare la domanda ad alta voce senza leggerla, non è ancora pronta da inviare.`,
      profileH2: `Mettilo nel tuo profilo`, profileLabel: `Testo per il tuo stato o la tua bio`,
      profileText: `Per favore, niente meat proxy con me 🥩 Se la tua IA ha domande per me, leggile e chiedimelo con parole tue: joaribero.github.io/nomeatproxy`,
      copy: `Copia testo`, copied: `Copiato`, selected: `Selezionato. Premi Ctrl+C per copiare.`,
      disclaimer: `Questa pagina è scritta con ironia. Non ce l'ha con nessuno in particolare e non è contro l'IA (che, del resto, ha aiutato a crearla). Se qualcuno ti ha mandato questo link, non è arrabbiato con te. Vuole solo aiutarti più in fretta.`,
      inspired: `Ispirato a {link}.`,
      madeWithAI: `Per ironia della sorte, questa pagina è stata fatta con l'IA. Però un essere umano ha letto ogni parola prima di pubblicarla.`,
      file: `File`, view: `Visualizza`, iCtx: `contesto<br>(vuoto)`, iQ: `domande_v7_FINAL.md`, iOwn: `parole_mie.txt<br>0 KB`,
      heroH2: `Info`, heroPh: `Stato attuale`,
      heroList: [`Ricevo messaggi da 214 parole scritti da agenti.`, `Decifro sigle che nessuno ha spiegato.`, `Aspetto una domanda scritta da un essere umano.`],
      warnH2: `Messaggio in arrivo`, warn1: `Dwight S. ti ha mandato 214 parole.`, warn2: `Domande: 7. Sigle non spiegate: 8. Parole scritte da Dwight: 0.`,
      warnAsk: `Chiedi a Dwight`, warnRead: `Leggi comunque`,
      badDesc: `Una conversazione verosimile, ricostruita a fini scientifici. Passa il mouse sulle sigle sottolineate, se hai coraggio.`,
      badPh: `Thread · 3 messaggi`, badPh2: `Cosa è andato storto`,
      wizTitle: `Checklist`, wizDesc: `Invia si sblocca quando hai finito. Ci fidiamo di te.`, wizReset: `Ricomincia`, wizSend: `Invia`,
      dictH2: `Dizionario`, goodPh: `Thread · risolto in 2 minuti`,
      whyFile: `perche.txt`, whyTitle: `Perché dà fastidio`, whyPh: `Motivi · 4`,
      helpH2: `Aiuto`, faqPh: `Scuse comuni`,
      stH2: `Stato del profilo`, stLabel: `Incollalo su Slack, Teams o dove vuoi`,
      aboutFile: `info_su_questa_pagina.txt`, dockAria: `Finestre`,
      nope: `Bel tentativo. Questa non si chiude. Nemmeno i colleghi di Dwight ci riescono.`,
      wait: `Dwight ha chiesto al suo agente. Attendi…`,
      count: `{n} di 5 completati`, ready: `Fatto. Chiudi il tuo agente e inizia a scrivere.`,
      min: `Riduci a icona`, max: `Ingrandisci`, cls: `Chiudi`, show: `Mostra`
    }
  };

  function modern(L) {
    return {
      'eyebrow': L.eyebrow, 'h1': L.h1, 'lead': L.lead, 'def-aria': L.defAria, 'pos': L.pos, 'def': L.def, 'ex': L.ex,
      'pipe': pipe(L, true), 'pipe-aria': L.pipeAria,
      'bad-label': L.badLabel, 'bad-m1': bot(L.bot), 'bad-m2': L.badM2, 'bad-m3': L.badM3, 'notes': notes(L),
      'good-label': L.goodLabel, 'good-m1': L.goodM1, 'good-m2': L.goodM2, 'good-lead': L.goodLead,
      'why-h2': L.whyH2, 'why-list': L.why.map(function (w) { return '<li><strong>' + w[0] + '</strong><span>' + w[1] + '</span></li>'; }).join(''),
      'how-h2': L.howH2, 'steps': L.steps.map(function (s) { return '<li><div><strong>' + s[0] + '</strong><span>' + s[1] + '</span></div></li>'; }).join(''),
      'faq-h2': L.faqH2, 'faq': faq(L, false), 'test': L.test,
      'profile-h2': L.profileH2, 'profile-label': L.profileLabel, 'profile-text': L.profileText, 'copy': L.copy,
      'disclaimer': L.disclaimer, 'f-inspired': L.inspired.replace('{link}', NOHELLO), 'f-ai': L.madeWithAI
    };
  }
  function desktop(L) {
    var t = {
      'm-file': L.file, 'm-view': L.view, 'i-ctx': L.iCtx, 'i-q': L.iQ, 'i-own': L.iOwn,
      'hero-h2': L.heroH2, 'hero-lead': L.heroLead, 'hero-ph': L.heroPh,
      'hero-list': L.heroList.map(function (x) { return '<li><div>' + x + '</div></li>'; }).join(''),
      'warn-h2': L.warnH2, 'warn-1': L.warn1, 'warn-2': L.warn2, 'warn-ask': L.warnAsk, 'warn-read': L.warnRead,
      'bad-title': L.badLabel, 'bad-desc': L.badDesc, 'bad-ph': L.badPh, 'bad-m1': bot(L.bot), 'bad-m2': L.badM2, 'bad-m3': L.badM3,
      'bad-ph2': L.badPh2, 'bad-legend': notes(L),
      'wiz-h2': L.howH2, 'wiz-title': L.wizTitle, 'wiz-desc': L.wizDesc, 'wiz-reset': L.wizReset, 'wiz-send': L.wizSend,
      'dict-h2': L.dictH2, 'dict-pos': '/miːt ˈprɒk.si/ · ' + L.pos, 'dict-def': L.def, 'dict-ex': L.ex,
      'pipe': pipe(L, false), 'pipe-aria': L.pipeAria,
      'good-title': L.goodLabel, 'good-ph': L.goodPh, 'good-m1': L.goodM1, 'good-m2': L.goodM2, 'good-small': L.goodLead,
      'why-h2': L.whyFile, 'why-title': L.whyTitle, 'why-ph': L.whyPh,
      'why-list': L.why.map(function (w) { return '<li><div><strong>' + w[0] + '</strong><span>' + w[1] + '</span></div></li>'; }).join(''),
      'faq-h2': L.helpH2, 'faq-title': L.faqH2, 'faq-ph': L.faqPh, 'faq-list': faq(L, true), 'tip': L.test,
      'st-h2': L.stH2, 'st-label': L.stLabel, 'st-text': L.profileText, 'copy': L.copy,
      'about-h2': L.aboutFile, 'disclaimer': L.disclaimer, 'f-inspired': L.inspired.replace('{link}', NOHELLO), 'f-ai': L.madeWithAI,
      'dock-aria': L.dockAria
    };
    L.steps.forEach(function (s, i) { t['s' + (i + 1)] = '<strong>' + s[0] + '</strong><span>' + s[1] + '</span>'; });
    return t;
  }
  function desktopUI(L) {
    return {
      nope: L.nope, wait: L.wait, count: function (n) { return L.count.replace('{n}', n); }, ready: L.ready,
      copied: L.copied, selected: L.selected, min: L.min, max: L.max, cls: L.cls, show: L.show, locale: L.locale
    };
  }

  window.NMP = { langs: LANGS, modern: modern, desktop: desktop, desktopUI: desktopUI };
})();
