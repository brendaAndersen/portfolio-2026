export type PostCategory =
  | 'astrofisica'
  | 'sistema'
  | 'telemetria'
  | 'frontend'
  | 'tecnologia'
  | 'cybersecurity'
  | 'ia'
  | 'redes'
  | 'algoritmos'

export type ContentBlock =
  | string
  | { type: 'code'; code: string; lang?: string; title?: string }
  | { type: 'list'; items: string[]; ordered?: boolean }

export interface Post {
  id: number
  slug: string
  title: string
  excerpt: string
  category: PostCategory
  readTime?: string
  status: string
  tags: string[]
  content: ContentBlock[]
  date?: string
}

export const categoryLabels: Record<PostCategory, string> = {
  astrofisica: 'Astrofísica',
  sistema: 'Sistema',
  telemetria: 'Telemetria',
  frontend: 'Frontend',
  tecnologia: 'Tecnologia',
  cybersecurity: 'Cybersecurity',
  ia: 'Inteligência Artificial',
  redes: 'Redes',
  algoritmos: 'Algoritmos',
}
export interface CategoryGroup {
  id: string
  label: string
  children: PostCategory[]
}

export const categoryGroups: CategoryGroup[] = [
  { id: 'programacao', label: 'Programação', children: ['frontend', 'algoritmos'] },
  { id: 'infraestrutura', label: 'Infraestrutura', children: ['sistema', 'redes', 'tecnologia'] },
]
export const posts: Post[] = [
  {
    id: 1,
    slug: 'kernel-linux-var-log-arquitetura',
    title: 'Anatomia de /var/log em Sistemas Linux Modernos',
    excerpt:
      'Entendendo o fluxo entre systemd-journald, rsyslog e como monitorar anomalias em tempo real via terminal.',
    content: [
      'Em distros atuais, o systemd-journald centraliza eventos estruturados em formato binário, enquanto daemons como rsyslog podem espelhar arquivos legíveis em /var/log. Os dois coexistem: o journald coleta de stdout/stderr dos serviços, do kernel (kmsg) e do syslog, e o rsyslog consome essa fila para gravar texto puro.',
      'Arquivos importantes: /var/log/syslog (ou messages no RHEL), auth.log (autenticação e sudo), kern.log (kernel), dpkg.log (pacotes) e /var/log/nginx/ ou /var/log/apache2/ para servidores web. Os binários wtmp e btmp registram logins e tentativas falhas, lidos com last e lastb.',
      {
        type: 'list',
        items: [
          '/var/log/syslog (ou messages no RHEL): eventos gerais do sistema',
          'auth.log: autenticação e sudo',
          'kern.log: mensagens do kernel',
          'dpkg.log: instalação e remoção de pacotes',
          '/var/log/nginx/ ou /var/log/apache2/: logs de servidores web',
          'wtmp e btmp: binários que registram logins e tentativas falhas, lidos com last e lastb',
        ],
      },
      'Para investigar falhas sem ruído, combine filtros por unidade e severidade: journalctl -u <servico> -p err -b mostra apenas erros do boot atual. Use --since "1 hour ago" para janelas de tempo e -o json-pretty para análise estruturada.',
      'Para acompanhar em tempo real, journalctl -f segue o fluxo do journal, e tail -F (maiúsculo) acompanha arquivos mesmo após rotação. Combine com grep -E --line-buffered para filtrar padrões sem perder saída.',
      'A rotação é feita pelo logrotate, configurado em /etc/logrotate.d/. Sem ela, um serviço verboso pode encher a partição e derrubar o sistema. Já o journal tem limites próprios em /etc/systemd/journald.conf, como SystemMaxUse e MaxRetentionSec.',
      'Em produção, o ideal é não depender de ler arquivos em cada servidor: encaminhe logs para uma stack centralizada (Loki, ELK, Graylog) e crie alertas sobre padrões como picos de 5xx, falhas de autenticação repetidas e OOM kills.',
    ],

    category: 'sistema',
    readTime: '9 min',
    status: '200_OK',
    tags: ['linux', 'journald', 'syslog', 'logrotate'],
  },
  {
    id: 2,
    slug: 'buracos-negros-e-entropia-de-dados',
    title: 'Buracos Negros e a Entropia da Informação',
    excerpt:
      'Como o paradoxo da informação quântica se conecta com arquitetura de sistemas distribuídos e armazenamento imutável.',
    content: [
      'No horizonte de eventos, a intuição clássica de que dados podem simplesmente desaparecer entra em choque com a mecânica quântica. A unitariedade exige que a informação total de um sistema seja preservada, mas a radiação Hawking, em sua formulação original, é puramente térmica e não carrega nenhum rastro do que caiu no buraco negro.',
      'Esse é o paradoxo da informação: se o buraco negro evapora completamente e a radiação não codifica o estado inicial, a evolução deixa de ser reversível. Propostas como o princípio holográfico e a correspondência AdS/CFT sugerem que a informação fica codificada na superfície do horizonte, e não no volume interno.',
      'Em sistemas distribuídos, o paralelo aparece quando réplicas divergem: sem consenso ou logs imutáveis, o estado histórico parece perdido, mesmo que vestígios permaneçam em snapshots, WALs e caches residuais.',
      'Event sourcing resolve parte do problema ao tratar o log como fonte da verdade: o estado atual é apenas uma projeção, e qualquer estado passado pode ser reconstruído reaplicando eventos. É o equivalente prático da reversibilidade que a física exige.',
      'Algoritmos de consenso como Raft e Paxos garantem que a ordem dos eventos seja a mesma em todas as réplicas, evitando o cenário em que dois nós discordam sobre o que aconteceu. Já estruturas como árvores de Merkle permitem verificar integridade de grandes volumes com provas compactas.',
      'Projetar auditoria e replicação com tolerância a falhas exige tratar cada transição de estado como um evento verificável, assinado e encadeado ao anterior. Quando a informação não pode ser destruída silenciosamente, o sistema deixa de depender de confiança e passa a depender de prova.',
    ],
    category: 'astrofisica',
    readTime: '8 min',
    status: '200_OK',
    tags: ['entropia', 'horizonte-de-eventos', 'consenso', 'event-sourcing'],
  },
  {
    id: 3,
    slug: 'islands-architecture-astro-performance',
    title: 'Islands Architecture: Zero JS por Padrão',
    excerpt:
      'Por que hidratar apenas componentes isolados reduz drasticamente o TTI em portais orientados a conteúdo.',
    content: [
      'A maior parte de um blog ou documentação é leitura pura. Enviar runtime de framework para blocos estáticos desperdiça banda e CPU no cliente, e o custo aparece em métricas como TTI, TBT e INP, principalmente em dispositivos modestos.',
      'Na hidratação tradicional de SPAs e SSR completo, o navegador baixa o HTML, depois baixa todo o bundle e reexecuta a árvore inteira de componentes para "religar" eventos. Boa parte desse trabalho é inútil para conteúdo que nunca muda.',
      'Com ilhas de hidratação, a página é HTML estático por padrão e apenas widgets interativos (busca, carrossel, formulário) recebem JavaScript, cada um de forma independente e isolada dos demais.',
      'No Astro, isso é controlado por diretivas: client:load hidrata imediatamente, client:idle espera o navegador ficar ocioso, client:visible só hidrata quando o componente entra na viewport e client:media depende de uma media query.',
      'Outra vantagem é a liberdade de framework: é possível ter uma ilha em React, outra em Vue e outra em Svelte na mesma página, cada uma carregando só seu runtime e só quando necessário.',
      'O trade-off é que estado compartilhado entre ilhas exige uma camada à parte (como nanostores ou eventos customizados), pois não existe uma árvore única de componentes. Para sites de conteúdo vale muito a pena; para aplicações altamente interativas, uma SPA ainda pode ser mais adequada.',
    ],
    category: 'frontend',
    readTime: '7 min',
    status: '200_OK',
    tags: ['astro', 'islands', 'performance', 'hidratacao'],
  },
  {
    id: 4,
    slug: 'docker-containers-do-zero-a-producao',
    title: 'Docker: Containers do Zero à Produção',
    excerpt:
      'Imagens, camadas, multi-stage builds e boas práticas para empacotar aplicações de forma reprodutível e enxuta.',
    content: [
      'Um container não é uma máquina virtual: é um processo isolado que compartilha o kernel do host. O isolamento vem de namespaces (pid, net, mnt, user), e o controle de recursos vem de cgroups, o que o torna muito mais leve que uma VM.',
      'Uma imagem é composta de camadas somente leitura, cada instrução do Dockerfile gerando uma nova camada. Como o cache é invalidado a partir da primeira camada alterada, a ordem importa: copie primeiro os arquivos de dependência (package.json, composer.json), instale, e só então copie o código-fonte.',
      'Multi-stage builds separam o ambiente de build do de runtime. Você compila em uma imagem com todas as ferramentas e copia apenas o artefato final para uma imagem mínima (alpine, distroless ou slim), reduzindo tamanho e superfície de ataque.',
      'Boas práticas essenciais: use tags fixas em vez de latest, rode o processo como usuário não-root (USER), mantenha um .dockerignore para não enviar node_modules e .git ao contexto de build, e prefira COPY a ADD.',
      'Dados persistentes não devem ficar na camada gravável do container. Use volumes nomeados ou bind mounts, e lembre que o filesystem do container some quando ele é removido.',
      'Para ambientes locais, o Docker Compose descreve aplicação, banco e cache em um único YAML, com redes internas e healthchecks. Em produção, o próximo passo natural é um orquestrador como Kubernetes, que cuida de escala, reinício e distribuição.',
    ],
    category: 'tecnologia',
    readTime: '8 min',
    status: '200_OK',
    tags: ['docker', 'containers', 'devops', 'dockerfile'],
  },
  {
    id: 5,
    slug: 'kubernetes-orquestracao-na-pratica',
    title: 'Kubernetes: Orquestração na Prática',
    excerpt:
      'Pods, Deployments, Services e Ingress: o modelo mental para entender como o Kubernetes mantém o estado desejado do cluster.',
    content: [
      'O Kubernetes funciona por reconciliação: você declara o estado desejado em YAML e controladores trabalham continuamente para aproximar o estado real dele. Se um Pod morre, o controlador percebe a diferença e cria outro.',
      'O Pod é a menor unidade implantável e agrupa um ou mais containers que compartilham rede e volumes. Raramente criamos Pods diretamente: usamos um Deployment, que gerencia um ReplicaSet e permite rolling updates e rollback com kubectl rollout undo.',
      'Pods são efêmeros e mudam de IP. O Service resolve isso oferecendo um endereço estável e balanceamento: ClusterIP para acesso interno, NodePort para expor em uma porta do nó e LoadBalancer para integrar com o balanceador do provedor de nuvem.',
      'O Ingress roteia tráfego HTTP/HTTPS externo para Services com base em host e path, e depende de um Ingress Controller (como NGINX ou Traefik) para funcionar. É nele que normalmente se configura TLS.',
      'Configuração e segredos ficam fora da imagem: ConfigMap para configurações comuns e Secret para dados sensíveis. Lembre que Secrets são apenas codificados em base64 por padrão; para proteção real, habilite criptografia em repouso ou use um gerenciador externo.',
      'Defina sempre requests e limits de CPU e memória, além de liveness e readiness probes. Sem isso, o scheduler não consegue alocar bem os Pods e o tráfego pode ser enviado a instâncias que ainda não estão prontas. Para começar, kind e minikube criam clusters locais.',
    ],
    category: 'tecnologia',
    readTime: '9 min',
    status: '200_OK',
    tags: ['kubernetes', 'k8s', 'orquestracao', 'devops'],
  },
  {
    id: 6,
    slug: 'aws-fundamentos-para-desenvolvedores',
    title: 'AWS: Fundamentos para Desenvolvedores',
    excerpt:
      'EC2, S3, RDS, IAM e VPC: os serviços centrais da nuvem da Amazon e como eles se encaixam em uma aplicação web.',
    content: [
      'A AWS organiza seus recursos em Regiões e Zonas de Disponibilidade. Distribuir a aplicação em mais de uma AZ dentro da mesma região é o primeiro passo para alta disponibilidade, pois isola falhas de um datacenter.',
      'O IAM é a base de tudo: usuários, grupos, roles e policies definem quem pode fazer o quê. Siga o princípio do menor privilégio, evite usar a conta root no dia a dia, ative MFA e prefira roles temporárias a chaves de acesso de longa duração.',
      'O EC2 fornece máquinas virtuais sob demanda, com Security Groups funcionando como firewall stateful por instância. Para cargas previsíveis, Reserved Instances e Savings Plans reduzem o custo; para tolerantes a interrupção, Spot Instances podem custar bem menos.',
      'O S3 é armazenamento de objetos com durabilidade altíssima, ideal para uploads, backups e sites estáticos. Mantenha buckets privados por padrão, use versionamento e políticas de ciclo de vida para mover dados antigos a classes mais baratas como Glacier.',
      'Para banco de dados, o RDS gerencia backups, patches e failover Multi-AZ para MySQL, PostgreSQL e outros engines. O ElastiCache (Redis) entra como camada de cache e fila de sessões.',
      'Tudo isso roda dentro de uma VPC, a rede virtual isolada com sub-redes públicas e privadas. Uma arquitetura comum coloca o load balancer em sub-rede pública e aplicação e banco em sub-redes privadas, acessando a internet via NAT Gateway.',
      'Monitore custos desde o início com AWS Budgets e Cost Explorer, e use o CloudWatch para métricas, logs e alarmes. Nuvem sem controle de custo é a causa mais comum de surpresas na fatura.',
    ],
    category: 'tecnologia',
    readTime: '10 min',
    status: '200_OK',
    tags: ['aws', 'cloud', 'ec2', 's3', 'iam'],
  },
  {
    id: 7,
    slug: 'linux-administracao-essencial',
    title: 'Linux: Administração Essencial para Devs',
    excerpt:
      'Permissões, processos, systemd, rede e SSH: o conjunto mínimo de conhecimento para administrar um servidor com confiança.',
    content: [
      'No Linux, tudo é arquivo, e o modelo de permissões é a primeira linha de defesa. Cada arquivo tem dono, grupo e três conjuntos de bits (leitura, escrita e execução) para dono, grupo e outros. Use chmod, chown e entenda notações como 640 e 755.',
      'Para processos, ps aux, top e htop mostram o que está rodando, e kill envia sinais: SIGTERM pede encerramento gracioso, enquanto SIGKILL força a parada sem chance de limpeza. Prefira sempre o primeiro.',
      'Serviços são gerenciados pelo systemd. Comandos como systemctl status, start, enable e restart controlam unidades, e é possível criar a sua própria em /etc/systemd/system/ com um arquivo .service definindo ExecStart, User e Restart=on-failure.',
      'Para diagnóstico de rede, ss -tulpn lista portas em escuta e os processos donos, ip a mostra interfaces, e curl -v e dig ajudam a depurar HTTP e DNS. Para disco, df -h e du -sh * localizam onde o espaço foi parar.',
      'No acesso remoto, use SSH com chaves em vez de senha: gere com ssh-keygen -t ed25519, desative PasswordAuthentication e PermitRootLogin em /etc/ssh/sshd_config e considere mudar a porta ou usar fail2ban.',
      'Mantenha o sistema atualizado (apt, dnf), configure um firewall simples com ufw ou nftables liberando só o necessário e automatize tarefas recorrentes com cron ou timers do systemd. Dominar essa base torna qualquer ferramenta de nuvem muito mais compreensível.',
    ],
    category: 'tecnologia',
    readTime: '9 min',
    status: '200_OK',
    tags: ['linux', 'systemd', 'ssh', 'sysadmin'],
  },
  {
    id: 8,
    slug: 'clean-architecture-na-pratica',
    title: 'Clean Architecture: Dependências Apontando para Dentro',
    excerpt:
      'Como separar regras de negócio de frameworks, banco e UI para criar sistemas testáveis e fáceis de evoluir.',
    content: [
      'A Clean Architecture, popularizada por Robert C. Martin, organiza o código em camadas concêntricas. A regra central é a regra da dependência: o código de uma camada interna nunca pode conhecer nada de uma camada externa.',
      'No centro ficam as Entities, que encapsulam regras de negócio da empresa. Ao redor, os Use Cases (ou Interactors) orquestram a lógica específica da aplicação, como "registrar pedido" ou "cancelar assinatura".',
      'Mais para fora ficam os Interface Adapters (controllers, presenters, repositórios concretos) e, na borda, os Frameworks & Drivers: banco de dados, framework web, filas e APIs externas. Tudo que é detalhe de tecnologia mora aqui.',
      'Como o caso de uso precisa de persistência sem depender do banco, aplicamos inversão de dependência: o Use Case define uma interface (por exemplo, PedidoRepository) e a camada externa fornece a implementação, seja Eloquent, Prisma ou um repositório em memória.',
      'O ganho mais visível é a testabilidade: regras de negócio podem ser testadas sem subir banco, servidor ou framework, apenas com implementações falsas das interfaces. Trocar o ORM ou o framework passa a ser um trabalho localizado na borda.',
      'O custo é mais arquivos, mais mapeamento entre camadas e uma curva de aprendizado. Em CRUDs simples pode ser excesso; em domínios com regras complexas e vida longa, o investimento se paga. Uma boa abordagem é começar simples e extrair camadas conforme a complexidade justificar.',
    ],
    category: 'tecnologia',
    readTime: '8 min',
    status: '200_OK',
    tags: ['clean-architecture', 'solid', 'arquitetura', 'ddd'],
  },
  {
    id: 9,
    slug: 'owasp-top-10-vulnerabilidades-web',
    title: 'OWASP Top 10: As Falhas Mais Comuns em Aplicações Web',
    excerpt:
      'Injeção, controle de acesso quebrado, falhas criptográficas e outras vulnerabilidades que todo desenvolvedor deveria saber evitar.',
    content: [
      'O OWASP Top 10 é uma lista periódica das categorias de risco mais críticas em aplicações web, baseada em dados reais. Serve como ponto de partida para um programa de desenvolvimento seguro, não como checklist completo.',
      'Controle de acesso quebrado lidera a lista: usuários acessando dados de outros por manipular um ID na URL (IDOR), ou rotas administrativas sem verificação de permissão. A defesa é negar por padrão e validar autorização no servidor em cada requisição.',
      'Injeção (SQL, NoSQL, comandos de SO) ocorre quando entrada do usuário é concatenada em uma consulta. Use sempre queries parametrizadas ou ORM com bindings e valide e normalize entradas na borda do sistema.',
      'Falhas criptográficas incluem trafegar dados sem TLS, armazenar senhas com hash fraco (MD5, SHA-1) ou sem salt. Use bcrypt, scrypt ou Argon2 para senhas e proteja dados sensíveis em repouso.',
      'Configuração insegura de segurança é muito comum: debug ligado em produção, credenciais padrão, listagem de diretórios e cabeçalhos ausentes. Adote Content-Security-Policy, HSTS, X-Content-Type-Options e remova mensagens de erro detalhadas para o usuário final.',
      'Componentes vulneráveis e desatualizados são outro vetor frequente: audite dependências com npm audit, composer audit ou ferramentas como Dependabot e Snyk, e mantenha um inventário do que roda em produção.',
      'Segurança funciona melhor quando incorporada ao ciclo de desenvolvimento: revisão de código, testes automatizados de segurança no CI, modelagem de ameaças no desenho e logs que permitam detectar e investigar incidentes.',
    ],
    category: 'cybersecurity',
    readTime: '10 min',
    status: '200_OK',
    tags: ['owasp', 'appsec', 'sql-injection', 'xss'],
  },
  {
    id: 10,
    slug: 'hardening-de-servidores-linux',
    title: 'Hardening de Servidores Linux: Reduzindo a Superfície de Ataque',
    excerpt:
      'SSH seguro, firewall, atualizações, princípio do menor privilégio e monitoramento para blindar um servidor exposto à internet.',
    content: [
      'Hardening é o processo de reduzir a superfície de ataque de um sistema, desativando o que não é necessário e protegendo o que precisa ficar exposto. Um servidor recém-criado na internet começa a receber tentativas de login automatizadas em minutos.',
      'O primeiro passo é o SSH: autenticação apenas por chave, PermitRootLogin no, PasswordAuthentication no e, se possível, restringir usuários com AllowUsers. Ferramentas como fail2ban bloqueiam IPs após tentativas repetidas de falha.',
      'Aplique firewall com política padrão de negar entrada (ufw default deny incoming) e abra apenas as portas necessárias. Revise com frequência o que está escutando usando ss -tulpn e desative serviços desnecessários com systemctl disable.',
      'Mantenha pacotes atualizados e habilite atualizações automáticas de segurança (unattended-upgrades no Debian/Ubuntu). A maior parte das invasões bem-sucedidas explora vulnerabilidades já corrigidas e conhecidas.',
      'Siga o princípio do menor privilégio: usuários comuns com sudo controlado, serviços rodando com contas dedicadas sem shell, permissões restritivas em arquivos sensíveis e módulos como AppArmor ou SELinux ativos para confinar processos.',
      'Por fim, monitore e audite: centralize logs, use auditd para registrar acessos a arquivos críticos, verifique integridade com AIDE e faça varreduras com Lynis para obter um relatório de pontos a melhorar. Segurança é um processo contínuo, não uma configuração única.',
    ],
    category: 'cybersecurity',
    readTime: '9 min',
    status: '200_OK',
    tags: ['hardening', 'linux', 'ssh', 'firewall'],
  },
  {
    id: 11,
    slug: 'autenticacao-segura-senhas-jwt-mfa',
    title: 'Autenticação Segura: Senhas, JWT e MFA',
    excerpt:
      'Como armazenar credenciais, emitir tokens e adicionar múltiplos fatores sem abrir brechas comuns de autenticação.',
    content: [
      'Autenticação responde "quem é você?", enquanto autorização responde "o que você pode fazer?". Confundir as duas é a origem de muitas falhas, então trate-as como etapas separadas no desenho do sistema.',
      'Senhas nunca devem ser armazenadas em texto puro nem com hashes rápidos. Use algoritmos lentos e com salt, como Argon2id ou bcrypt, com custo ajustado ao hardware, e jamais implemente criptografia própria.',
      'Tokens JWT são assinados, não criptografados: qualquer um pode ler o payload, então não coloque dados sensíveis nele. Valide sempre assinatura, expiração (exp), emissor (iss) e audiência (aud), fixe o algoritmo esperado e rejeite o valor "none".',
      'Use access tokens de vida curta (minutos) combinados com refresh tokens rotativos armazenados com segurança, de preferência em cookies HttpOnly, Secure e SameSite, que não ficam acessíveis a JavaScript e reduzem o impacto de XSS.',
      'O MFA adiciona um segundo fator: TOTP (apps autenticadores) é bom, chaves FIDO2/WebAuthn são ainda melhores por resistirem a phishing, e SMS deve ser a última opção por causa de ataques de SIM swap.',
      'Complete com limitação de tentativas (rate limiting), bloqueio progressivo, mensagens de erro genéricas que não revelam se o usuário existe, verificação de senhas vazadas (como a API Have I Been Pwned) e logs de eventos de login para detecção de abuso.',
    ],
    category: 'cybersecurity',
    readTime: '9 min',
    status: '200_OK',
    tags: ['autenticacao', 'jwt', 'mfa', 'argon2'],
  },
  // ---------- ASTROFÍSICA + TECH ----------
  {
    id: 12,
    slug: 'exoplanetas-curvas-de-luz-python',
    title: 'Caçando Exoplanetas: Curvas de Luz com Python',
    excerpt:
      'Como detectar trânsitos planetários em dados públicos do Kepler e do TESS usando Python e algumas dezenas de linhas de código.',
    readTime: '9 min',
    content: [
      'O método de trânsito é simples na ideia: quando um planeta passa na frente da sua estrela, o brilho observado cai um pouquinho. A profundidade da queda é aproximadamente (Rp/Rs)², a razão entre os raios ao quadrado. Um Júpiter diante de uma estrela como o Sol causa uma queda perto de 1%; um planeta do tamanho da Terra, algo na casa de 0,008%.',
      'Os dados já estão disponíveis de graça. As missões Kepler e TESS publicam suas séries temporais no arquivo MAST, e a biblioteca lightkurve baixa e organiza esses arquivos para você, enquanto o astropy cuida de tempo, unidades e análise de séries temporais.',
      'O fluxo típico começa com a limpeza: remover valores NaN e pontos com flags de qualidade ruim. Em seguida vem o achatamento (flatten), que remove tendências lentas causadas pela rotação da estrela e por efeitos instrumentais, preservando as quedas curtas e abruptas dos trânsitos.',
      'Para encontrar o período, usa-se o algoritmo BLS (Box Least Squares), disponível em astropy.timeseries.BoxLeastSquares. Ele testa vários períodos e durações ajustando uma "caixa" de queda de brilho, e o pico do periodograma indica o candidato mais provável.',
      'Com o período em mãos, dobra-se a curva (fold) para sobrepor todos os trânsitos em uma única janela de fase. Se o sinal é real, o ruído se cancela e o formato do trânsito aparece nítido, permitindo estimar a profundidade e, com isso, o tamanho do planeta.',
      'Cuidado com falsos positivos: binárias eclipsantes, manchas estelares e artefatos do instrumento podem imitar trânsitos. Verificar se os trânsitos pares e ímpares têm a mesma profundidade é um teste simples e eficaz antes de comemorar a descoberta.',
    ],
    category: 'astrofisica',
    status: '200_OK',
    tags: ['exoplanetas', 'python', 'kepler', 'tess', 'astropy'],
  },
  {
    id: 13,
    slug: 'engenharia-de-dados-observatorios-astronomicos',
    title: 'Do Telescópio ao Pipeline: Engenharia de Dados na Astronomia',
    readTime: '9 min',
    excerpt:
      'Formatos, ingestão, calibração e alertas em tempo real: como observatórios modernos transformam terabytes de pixels em ciência.',
    content: [
      'Observatórios modernos são, antes de tudo, fábricas de dados. Levantamentos de grande escala, como o do Observatório Vera C. Rubin, projetam volumes na casa de dezenas de terabytes por noite, o que torna impossível analisar tudo manualmente e exige automação de ponta a ponta.',
      'O formato clássico da área é o FITS, que guarda a imagem junto com um cabeçalho de metadados: instrumento, filtro, tempo de exposição e o sistema de coordenadas (WCS) que liga cada pixel a uma posição no céu. Para tabelas grandes, formatos colunares como Parquet, HDF5 e Zarr facilitam consultas e processamento paralelo.',
      'Um pipeline típico tem etapas bem definidas: ingestão da imagem bruta, calibração (subtrair bias e corrigir flat-field), detecção de fontes, medição de brilho e cruzamento com catálogos conhecidos. Cada etapa produz um artefato intermediário que pode ser auditado e reprocessado.',
      'Para eventos transitórios, como supernovas, o desafio é a latência. A imagem nova é comparada com uma imagem de referência (image differencing) e as diferenças viram alertas publicados em filas de mensagens, geralmente baseadas em Kafka, que "brokers" de alertas filtram e classificam para a comunidade científica.',
      'Reprodutibilidade é requisito, não luxo. Isso significa versionar o código, registrar a proveniência de cada dado (qual versão do pipeline gerou qual produto) e manter parâmetros de calibração rastreáveis, de modo que um resultado publicado possa ser refeito anos depois.',
      'Quem trabalha com backend reconhece os padrões: filas, processamento em lote e em streaming, idempotência, armazenamento em camadas e observabilidade. A astronomia moderna é um excelente estudo de caso de engenharia de dados em escala.',
    ],
    category: 'astrofisica',
    status: '200_OK',
    tags: ['astronomia', 'pipeline', 'big-data', 'fits', 'kafka'],
  },
  {
    id: 14,
    slug: 'simulacao-n-corpos-barnes-hut',
    title: 'Simulação de N-Corpos: Gravidade em O(n log n)',
    excerpt:
      'Como o algoritmo Barnes-Hut e integradores simpléticos permitem simular galáxias inteiras sem que o custo computacional exploda.',
    content: [
      'Simular a gravidade entre N corpos parece trivial: para cada par, calcule a força e some. O problema é que isso exige N² cálculos por passo. Com mil estrelas são um milhão de pares; com um milhão de estrelas, um trilhão, e a simulação se torna inviável.',
      'O algoritmo Barnes-Hut reduz o custo para cerca de O(n log n) usando uma árvore espacial (quadtree em 2D, octree em 3D). O espaço é dividido recursivamente em células, e cada célula guarda a massa total e o centro de massa dos corpos que contém.',
      'Ao calcular a força sobre um corpo, percorre-se a árvore: se uma célula está longe o suficiente, ela é tratada como um único ponto. O critério é a razão s/d (tamanho da célula pela distância) comparada com um parâmetro θ, tipicamente entre 0,5 e 1. Quanto menor o θ, mais preciso e mais lento.',
      'A integração no tempo também importa. O método de Euler, apesar de simples, acumula erro de energia e faz órbitas "espiralarem". Integradores simpléticos, como leapfrog e Verlet, conservam melhor a energia ao longo de simulações longas, sendo a escolha padrão em dinâmica gravitacional.',
      'Dois detalhes práticos evitam problemas numéricos: o softening, que adiciona um pequeno termo à distância para impedir forças infinitas em encontros próximos, e passos de tempo adaptativos para corpos em órbitas rápidas.',
      'Para ir além, há paralelização em GPU e métodos como o Fast Multipole Method, que chega perto de O(n). É um ótimo projeto de estudo: dá para começar com um simulador 2D em poucas centenas de linhas e evoluir para otimizações reais de computação de alto desempenho.',
    ],
    category: 'astrofisica',
    status: '200_OK',
    tags: ['n-corpos', 'barnes-hut', 'algoritmos', 'hpc', 'simulacao'],
  },

  // ---------- SISTEMA ----------
  {
    id: 15,
    slug: 'bash-scripting-robusto',
    title: 'Bash Scripting Robusto: Scripts que Não Quebram em Produção',
    excerpt:
      'set -euo pipefail, trap, aspas, ShellCheck e outros hábitos que separam um script descartável de uma automação confiável.',
    content: [
      'Scripts de shell crescem sem aviso: o que começou como três comandos vira o deploy da empresa. Por isso vale adotar bons hábitos desde a primeira linha, começando por #!/usr/bin/env bash e pelo cabeçalho de segurança set -Eeuo pipefail.',
      'Cada flag tem um papel: -e encerra o script ao primeiro erro, -u trata variável não definida como falha, -o pipefail faz um pipeline falhar se qualquer etapa falhar (e não só a última), e -E propaga o trap ERR para funções e subshells.',
      'Sempre coloque variáveis entre aspas: "$arquivo" em vez de $arquivo. Sem aspas, nomes com espaços são quebrados em vários argumentos, e um rm -rf $dir/ com variável vazia pode ter consequências desastrosas. Prefira [[ ]] a [ ] para testes e use ${var:-padrao} para valores default.',
      'Para limpeza segura, crie temporários com mktemp e registre um trap cleanup EXIT, garantindo que arquivos e processos auxiliares sejam removidos mesmo se o script falhar ou receber um sinal.',
      'Organize em funções pequenas, valide argumentos no início, escreva mensagens de erro em stderr (>&2) e retorne códigos de saída significativos. Procure tornar o script idempotente: rodar duas vezes deve produzir o mesmo resultado, sem efeitos colaterais indesejados.',
      'Use o ShellCheck no editor e no CI, pois ele aponta dezenas de armadilhas comuns. E conheça o limite: quando o script passa de cerca de cem linhas, precisa de estruturas de dados complexas ou parsing pesado, Python costuma ser a ferramenta mais segura.',
    ],
    category: 'sistema',
    status: '200_OK',
    tags: ['bash', 'shell', 'automacao', 'shellcheck'],
  },
  {
    id: 16,
    slug: 'observabilidade-logs-metricas-traces',
    title: 'Observabilidade: Logs, Métricas e Traces',
    excerpt:
      'Os três pilares da observabilidade, como Prometheus e Grafana se encaixam e quais métricas realmente importam em produção.',
    content: [
      'Monitoramento responde "o sistema está de pé?", enquanto observabilidade responde "por que ele está se comportando assim?". Para isso, a prática se apoia em três tipos de sinal: logs, métricas e traces, que se complementam.',
      'Logs são eventos detalhados e a melhor fonte para investigar um caso específico. Prefira logs estruturados em JSON, com campos como nível, serviço e identificador de requisição, e centralize-os em uma stack como Loki ou ELK em vez de acessar servidor por servidor.',
      'Métricas são números agregados ao longo do tempo, baratos de armazenar e ideais para alertas e dashboards. O Prometheus funciona no modelo pull: ele coleta periodicamente endpoints /metrics, como o do node_exporter para CPU, memória e disco, e permite consultas com PromQL. O Grafana entra para visualização.',
      'Traces seguem uma requisição por vários serviços, mostrando onde o tempo foi gasto. O padrão OpenTelemetry unifica a instrumentação de traces, métricas e logs, evitando ficar preso a um fornecedor específico.',
      'Para saber o que medir, use roteiros conhecidos: o método RED (taxa de requisições, erros e duração) para serviços e o método USE (utilização, saturação e erros) para recursos como CPU e disco. Alerte sobre sintomas que afetam o usuário, não sobre cada oscilação de infraestrutura.',
      'Atenção à cardinalidade: labels com valores quase únicos (como ID de usuário) multiplicam as séries temporais e podem derrubar o Prometheus. Defina SLOs, como "99,9% das requisições abaixo de 500 ms", para transformar métricas em metas objetivas.',
    ],
    category: 'sistema',
    status: '200_OK',
    tags: ['observabilidade', 'prometheus', 'grafana', 'opentelemetry', 'sre'],
  },
  {
    id: 17,
    slug: 'nginx-reverse-proxy-e-tls',
    title: 'Nginx como Reverse Proxy: Proxy, TLS e Boas Práticas',
    excerpt:
      'Como colocar o Nginx na frente da sua aplicação com HTTPS, cabeçalhos corretos, compressão, cache e limite de requisições.',
    content: [
      'Um reverse proxy recebe as requisições dos clientes e as encaminha para um ou mais servidores internos. Colocar o Nginx na frente da aplicação centraliza TLS, compressão, cache e limites, e deixa a aplicação (Node, PHP-FPM, Laravel, etc.) focada na lógica de negócio.',
      'A configuração básica usa um bloco upstream para listar os backends e proxy_pass dentro de location para encaminhar o tráfego. Sem cabeçalhos extras, a aplicação enxergaria sempre o IP do proxy, então configure proxy_set_header Host, X-Real-IP, X-Forwarded-For e X-Forwarded-Proto.',
      "Para HTTPS, o Let's Encrypt com certbot emite e renova certificados automaticamente. Redirecione todo o HTTP para HTTPS, habilite HTTP/2, aceite apenas TLS 1.2 e 1.3 e adicione o cabeçalho HSTS para que navegadores nunca tentem conexões inseguras.",
      'Para desempenho, ative compressão gzip (ou brotli), sirva arquivos estáticos diretamente pelo Nginx com cabeçalhos de cache longos e use proxy_cache para respostas que podem ser reaproveitadas. Isso alivia muito a aplicação em picos de tráfego.',
      'Para proteção, limit_req_zone e limit_req aplicam rate limiting por IP, útil contra abuso e força bruta em rotas de login. Esconda a versão com server_tokens off e adicione cabeçalhos como X-Content-Type-Options e Content-Security-Policy.',
      'Antes de aplicar qualquer mudança, rode nginx -t para validar a sintaxe e use systemctl reload nginx, que recarrega a configuração sem derrubar conexões ativas. Acompanhe access.log e error.log para detectar problemas cedo.',
    ],
    category: 'sistema',
    status: '200_OK',
    tags: ['nginx', 'reverse-proxy', 'tls', 'letsencrypt', 'devops'],
  },

  // ---------- FRONTEND ----------
  {
    id: 18,
    slug: 'acessibilidade-web-na-pratica',
    title: 'Acessibilidade Web na Prática',
    excerpt:
      'HTML semântico, foco, contraste, ARIA e movimento reduzido: o essencial para que sua interface funcione para todas as pessoas.',
    content: [
      'Acessibilidade não é um recurso extra: é a qualidade de a interface funcionar para quem usa teclado, leitor de tela, zoom ou tem baixa visão, daltonismo e outras necessidades. Muitas práticas também melhoram SEO e usabilidade para todos.',
      'O ponto de partida é o HTML semântico. Use button para ações e a para navegação, em vez de div com onclick, pois os elementos nativos já trazem foco, teclado e papel correto para tecnologias assistivas. Organize a página com header, nav, main, section e uma hierarquia de títulos coerente.',
      'Todo campo de formulário precisa de um label associado, toda imagem informativa precisa de alt descritivo (e decorativas, alt vazio), e o contraste entre texto e fundo deve seguir o WCAG: mínimo de 4,5:1 para texto normal. Atenção especial a temas escuros com texto cinza em fundo roxo.',
      'Garanta navegação completa por teclado, com ordem de foco lógica e indicador de foco sempre visível. Em Tailwind, use focus-visible: em vez de remover o outline, que é um erro comum e prejudica quem depende do teclado.',
      'Sobre ARIA, vale a primeira regra: se existe um elemento HTML nativo que resolve, use-o. ARIA serve para preencher lacunas em componentes complexos (modais, abas, menus), e usá-lo errado piora a experiência. Para modais, lembre de prender o foco e devolvê-lo ao fechar.',
      'Respeite preferências do usuário com @media (prefers-reduced-motion: reduce) para desligar animações, como fades e pulsos. Teste com ferramentas como axe e Lighthouse, mas complemente com testes manuais usando só o teclado e um leitor de tela.',
    ],
    category: 'frontend',
    status: '200_OK',
    tags: ['acessibilidade', 'a11y', 'wcag', 'aria', 'html-semantico'],
  },
  {
    id: 19,
    slug: 'core-web-vitals-performance-frontend',
    title: 'Core Web Vitals: Medindo e Melhorando a Performance',
    excerpt:
      'LCP, INP e CLS explicados, com técnicas práticas de imagens, fontes e code splitting para deixar o site rápido de verdade.',
    content: [
      'Performance é percepção: o usuário não se importa com o tamanho do bundle, e sim com a rapidez com que vê o conteúdo e consegue interagir. As Core Web Vitals do Google traduzem isso em três métricas principais.',
      'O LCP (Largest Contentful Paint) mede quando o maior elemento visível aparece, e o ideal é até 2,5 s. O INP (Interaction to Next Paint) mede a responsividade às interações, com meta de até 200 ms. O CLS (Cumulative Layout Shift) mede saltos inesperados de layout, com meta abaixo de 0,1.',
      'Imagens costumam ser o maior gargalo. Use formatos modernos como WebP e AVIF, defina width e height para reservar espaço (evitando CLS), aplique loading="lazy" nas imagens abaixo da dobra e fetchpriority="high" na imagem principal que define o LCP.',
      'Para fontes, use font-display: swap para mostrar texto imediatamente, carregue só os pesos e subconjuntos necessários e faça preload da fonte crítica. Fontes web mal configuradas causam texto invisível e deslocamentos de layout.',
      'No JavaScript, divida o código por rota. No Vue Router, isso é simples com importação dinâmica: component: () => import("./views/PostView.vue"). Evite bibliotecas pesadas para tarefas pequenas, remova código morto (tree shaking) e adie scripts não essenciais.',
      'Meça antes de otimizar: use Lighthouse e PageSpeed Insights para diagnóstico e a biblioteca web-vitals para coletar dados reais de usuários. Dados de laboratório mostram problemas; dados de campo mostram o que seus usuários realmente sentem.',
    ],
    category: 'frontend',
    status: '200_OK',
    tags: ['performance', 'core-web-vitals', 'lcp', 'inp', 'vue'],
  },
  {
    id: 20,
    slug: 'boas-praticas-componentes-vue-typescript',
    title: 'Boas Práticas em Componentes Vue 3 com TypeScript',
    excerpt:
      'Props tipadas, emits, composables, computed e organização: como manter componentes pequenos, previsíveis e fáceis de testar.',
    content: [
      'Componentes bons têm uma responsabilidade clara. Se um arquivo mistura busca de dados, filtros, paginação e muita marcação, é sinal de que vale extrair partes: um componente de card, um de filtro, outro de paginação e um composable para a lógica.',
      'Use <script setup lang="ts"> e tipe suas props e eventos: defineProps<{ titulo: string; destaque?: boolean }>() e defineEmits<{ (e: "selecionar", id: number): void }>(). Isso dá autocompletar, detecta erros em tempo de compilação e serve como documentação viva.',
      'Siga o fluxo de dados "props para baixo, eventos para cima". Nunca mute uma prop diretamente: o filho emite um evento e o pai decide como atualizar o estado. Esse padrão torna o fluxo previsível e simplifica a depuração.',
      'Dados derivados devem ser computed, não estado duplicado. Contagem por categoria, lista filtrada e total de páginas são cálculos a partir de uma fonte única, e o computed os mantém sempre sincronizados e em cache. Reserve watch para efeitos colaterais, como chamar uma API ou sincronizar com o localStorage.',
      'Extraia lógica reutilizável para composables, como useFiltroCategoria() ou usePaginacao(), que retornam refs e funções. Para estado verdadeiramente global (usuário logado, carrinho), use Pinia; estado local deve continuar local.',
      'Em listas, use :key com um identificador estável (id ou slug), nunca o índice quando a lista pode mudar de ordem. Escolha v-if quando o elemento raramente alterna e v-show quando alterna com frequência. E mantenha uma única fonte de verdade para os dados: duplicar listas em vários componentes é a origem de bugs de inconsistência.',
    ],
    category: 'frontend',
    status: '200_OK',
    tags: ['vue', 'typescript', 'composables', 'boas-praticas', 'componentes'],
  },
  {
    id: 21,
    slug: 'tailwind-css-escalavel',
    title: 'Tailwind CSS em Escala: Mantendo o Código Organizado',
    excerpt:
      'Tokens de design, extração de componentes, classes dinâmicas e ferramentas para evitar o caos em projetos grandes com utilitários.',
    content: [
      'Tailwind acelera o desenvolvimento, mas sem disciplina os templates viram uma sopa de classes. A boa notícia é que existem práticas simples para manter tudo legível e consistente em projetos que crescem.',
      'Centralize decisões visuais no tema: cores, fontes e espaçamentos da marca devem virar tokens (no Tailwind v4, via @theme no CSS), usados como bg-purple ou font-orbitron. Evite espalhar valores arbitrários como text-[#7d48c9] pelo código, pois eles dificultam mudanças futuras.',
      'Quando um mesmo conjunto de classes se repete, a solução ideal é extrair um componente (Vue, React, Blade), não abusar de @apply. Assim você reaproveita marcação e estilo juntos, e mantém a vantagem de ver o estilo no próprio componente.',
      'Cuidado com classes dinâmicas: a ferramenta gera apenas as classes que encontra escritas por completo no código. Algo como `bg-${cor}-500` não funciona. Em vez disso, mapeie os valores completos: const cores = { ok: "bg-emerald-500", erro: "bg-red-500" }.',
      'Trabalhe com mobile-first: escreva o estilo base para telas pequenas e use sm:, md:, lg: para ampliar. Use variantes como hover:, focus-visible: e dark: para estados, e considere container queries quando o componente precisa responder ao espaço disponível e não à tela.',
      'Padronize com ferramentas: o plugin prettier-plugin-tailwindcss ordena as classes automaticamente, e um linter ajuda a evitar conflitos. Combine com um guia curto de equipe sobre quando criar componente e quando usar utilitários direto, e o projeto continua sustentável.',
    ],
    category: 'frontend',
    status: '200_OK',
    tags: ['tailwind', 'css', 'design-tokens', 'boas-praticas', 'frontend'],
  },
  // ---------- INTELIGÊNCIA ARTIFICIAL ----------
  {
    id: 22,
    slug: 'o-demonio-de-laplace-determinismo-e-previsao',
    title: 'O Demônio de Laplace: Determinismo, Caos e os Limites da Previsão',
    excerpt:
      'A ideia de uma inteligência que preveria o universo inteiro, por que ela falhou na física e o que isso ensina sobre modelos de IA.',
    content: [
      'Em 1814, no Ensaio Filosófico sobre as Probabilidades, Pierre-Simon Laplace propôs um experimento mental: uma inteligência que, num dado instante, conhecesse todas as forças da natureza e a posição de todas as partículas, e fosse vasta o bastante para analisar esses dados. Para ela, nada seria incerto, e o futuro, assim como o passado, estaria diante de seus olhos. Essa figura ficou conhecida como o demônio de Laplace.',
      'A ideia é o ápice do determinismo newtoniano: se as leis do movimento são exatas, o estado atual do universo determina por completo todos os estados futuros. O acaso, nessa visão, não existe na natureza; é apenas o nome que damos à nossa ignorância. O próprio Laplace foi um dos fundadores da teoria das probabilidades justamente para lidar com essa ignorância.',
      'O primeiro golpe veio da matemática. Henri Poincaré mostrou, ao estudar o problema dos três corpos, que pequenas diferenças nas condições iniciais podem crescer de forma exponencial. Décadas depois, Edward Lorenz redescobriu o fenômeno na meteorologia, e o chamado efeito borboleta virou símbolo do caos determinístico: o sistema segue regras exatas, mas a previsão de longo prazo exige precisão infinita nos dados de entrada.',
      'O segundo golpe veio da mecânica quântica. Pelo princípio da incerteza de Heisenberg, não é possível conhecer ao mesmo tempo posição e momento de uma partícula com precisão arbitrária, e a regra de Born torna as previsões fundamentalmente probabilísticas. Nas interpretações usuais, a aleatoriedade não é falta de informação, e sim parte da natureza (vale lembrar que há interpretações determinísticas, como a de Bohm, ainda debatidas).',
      'Há também limites computacionais e lógicos. Um demônio que faz parte do universo precisaria guardar e simular um sistema que inclui a si mesmo, e trabalhos como o de David Wolpert mostram que um dispositivo de inferência dentro do universo não consegue prever completamente tudo, nem a si próprio. Além disso, a termodinâmica impõe custos de energia à manipulação e ao apagamento de informação.',
      'Para quem trabalha com IA, a lição é direta. Modelos de aprendizado de máquina são o oposto do demônio: aproximações estatísticas feitas com dados incompletos e ruidosos, que trocam certeza por probabilidade. Previsões de clima, de mercado ou de linguagem funcionam dentro de um horizonte e vêm com incerteza, e um bom sistema deve expressar essa incerteza em vez de fingir onisciência. É a herança bayesiana do próprio Laplace.',
    ],
    category: 'ia',
    status: '200_OK',
    tags: ['laplace', 'determinismo', 'caos', 'probabilidade', 'filosofia'],
  },
  {
    id: 23,
    slug: 'redes-neurais-gradiente-descendente-backpropagation',
    title: 'Redes Neurais: Gradiente Descendente e Backpropagation',
    excerpt:
      'Como uma rede neural aprende: função de perda, gradientes, a regra da cadeia e os cuidados para treinar sem decorar os dados.',
    content: [
      'Uma rede neural é uma função com milhões de parâmetros ajustáveis. Cada neurônio calcula uma soma ponderada das entradas e aplica uma função de ativação não linear, como ReLU. Empilhando camadas, a rede consegue aproximar funções muito complexas, algo que uma única camada linear não faz.',
      'Aprender significa encontrar parâmetros que minimizem uma função de perda, que mede o erro entre a saída da rede e o valor esperado. Para classificação, usa-se com frequência a entropia cruzada; para regressão, o erro quadrático médio. A perda transforma o aprendizado em um problema de otimização.',
      'O gradiente descendente resolve esse problema: calcula-se a derivada da perda em relação a cada parâmetro (o gradiente) e dá-se um pequeno passo na direção oposta. O tamanho do passo é a taxa de aprendizado, e escolhê-la mal faz o treino divergir ou ficar lento demais. Na prática, usa-se a versão em mini-lotes (SGD) e otimizadores como o Adam.',
      'O backpropagation é a forma eficiente de calcular esses gradientes. Ele aplica a regra da cadeia do cálculo da saída para a entrada, reaproveitando resultados intermediários, e é o que torna viável treinar redes profundas. Frameworks como PyTorch e TensorFlow automatizam isso com diferenciação automática.',
      'O principal risco é o overfitting: a rede decora os dados de treino e falha em dados novos. Para combatê-lo, separe os dados em treino, validação e teste, acompanhe a perda de validação, use regularização (weight decay, dropout), aumente os dados e pare o treino cedo (early stopping) quando a validação piorar.',
      'Outros cuidados práticos incluem normalizar as entradas, inicializar bem os pesos e monitorar gradientes que somem ou explodem em redes profundas. Entender esse ciclo (passo à frente, perda, passo atrás, atualização) é a base para compreender até os modelos de linguagem atuais.',
    ],
    category: 'ia',
    status: '200_OK',
    tags: ['redes-neurais', 'machine-learning', 'backpropagation', 'otimizacao'],
  },
  {
    id: 24,
    slug: 'transformers-atencao-e-llms',
    title: 'Transformers e LLMs: Como Funciona a Atenção',
    excerpt:
      'Tokens, embeddings, self-attention e geração de texto: o que acontece por dentro de um grande modelo de linguagem.',
    content: [
      'Os grandes modelos de linguagem (LLMs) são baseados na arquitetura Transformer, apresentada em 2017 no artigo "Attention Is All You Need". Antes dela, as redes recorrentes processavam o texto palavra por palavra, o que limitava o paralelismo e dificultava lidar com dependências longas.',
      'O texto primeiro é dividido em tokens, pedaços de palavras obtidos por algoritmos como o BPE. Cada token vira um vetor numérico (embedding) e recebe informação de posição, já que a atenção, sozinha, não sabe a ordem das palavras.',
      'O coração do modelo é a self-attention. Para cada token, o modelo calcula três vetores: consulta (query), chave (key) e valor (value). A similaridade entre a consulta de um token e as chaves dos demais gera pesos, via softmax, que indicam quanto cada palavra deve "olhar" para as outras. A saída é uma média ponderada dos valores.',
      'Em termos matemáticos, a operação é softmax(QKᵀ / √dₖ) · V. A divisão pela raiz da dimensão estabiliza os valores. Com várias cabeças de atenção (multi-head), o modelo aprende diferentes tipos de relação ao mesmo tempo, como sintaxe e referência entre termos.',
      'Cada bloco combina atenção, uma rede feed-forward, normalização e conexões residuais, e dezenas deles são empilhados. Modelos geradores usam atenção mascarada, de modo que cada token só enxerga os anteriores, e são treinados com uma tarefa simples: prever o próximo token em enormes volumes de texto.',
      'Na geração, o modelo produz uma distribuição de probabilidade sobre o próximo token e escolhe um deles. Parâmetros como temperature e top-p controlam o equilíbrio entre previsibilidade e variedade. O contexto é limitado pela janela de contexto, e o custo da atenção cresce com o tamanho dela, o que motiva várias otimizações.',
    ],
    category: 'ia',
    status: '200_OK',
    tags: ['transformers', 'llm', 'attention', 'nlp'],
  },
  {
    id: 25,
    slug: 'embeddings-busca-semantica-e-rag',
    title: 'Embeddings, Busca Semântica e RAG',
    excerpt:
      'Como transformar texto em vetores, buscar por significado e dar ao LLM acesso aos seus próprios documentos.',
    content: [
      'Um embedding é uma representação numérica de um texto em um espaço de muitas dimensões, na qual conteúdos com significado parecido ficam próximos. Assim, "carro" e "automóvel" têm vetores vizinhos, mesmo sem compartilhar letras, o que a busca por palavras-chave tradicional não consegue captar.',
      'Para comparar vetores, a medida mais usada é a similaridade de cosseno, que avalia o ângulo entre eles. A busca semântica consiste em gerar o embedding da pergunta e recuperar os documentos cujos vetores estão mais próximos, geralmente com índices aproximados (como HNSW) para ganhar velocidade.',
      'Os vetores são guardados em bancos especializados, como Qdrant, Pinecone ou Weaviate, ou em extensões de bancos conhecidos, como o pgvector do PostgreSQL. Para muitos projetos, usar o próprio Postgres já basta e simplifica a infraestrutura.',
      'O RAG (Retrieval-Augmented Generation) usa essa busca para melhorar as respostas de um LLM. O fluxo é: indexar os documentos, recuperar os trechos mais relevantes para a pergunta, inserir esses trechos no prompt e pedir que o modelo responda com base neles, idealmente citando as fontes.',
      'A qualidade depende dos detalhes. O chunking (como cortar os documentos) afeta muito: trechos grandes demais diluem o sentido, e pequenos demais perdem contexto. Combinar busca vetorial com busca por palavras-chave (busca híbrida) e reordenar os resultados (reranking) costuma melhorar bastante a precisão.',
      'O RAG reduz alucinações e permite atualizar o conhecimento sem retreinar o modelo, mas não as elimina. Avalie com um conjunto de perguntas de teste, meça se a resposta está de fato apoiada nos trechos recuperados e controle quem pode acessar quais documentos, para não vazar informação.',
    ],
    category: 'ia',
    status: '200_OK',
    tags: ['embeddings', 'rag', 'busca-semantica', 'pgvector', 'llm'],
  },
  {
    id: 26,
    slug: 'alucinacoes-vieses-e-uso-responsavel-de-ia',
    title: 'Alucinações, Vieses e Uso Responsável de IA',
    excerpt:
      'Por que modelos erram com confiança, de onde vêm os vieses e como integrar IA em produtos com verificação e segurança.',
    content: [
      'Um LLM é treinado para gerar o texto mais plausível, não para garantir que ele seja verdadeiro. Por isso pode produzir alucinações: respostas fluentes e confiantes, mas incorretas, como citar uma lei, uma biblioteca ou um artigo que não existem. Fluência não é evidência de precisão.',
      'Algumas medidas reduzem o problema: fornecer contexto confiável (como no RAG), pedir que o modelo cite as fontes e admita quando não sabe, diminuir a temperatura em tarefas factuais e verificar automaticamente o que for verificável, como rodar o código gerado ou validar a saída contra um esquema.',
      'Vieses surgem porque os modelos aprendem com dados produzidos por pessoas, que refletem desigualdades e estereótipos, além de lacunas de representação. Em sistemas que apoiam decisões sobre crédito, contratação ou saúde, isso pode causar dano real, e deve ser medido com testes por grupos e revisado de forma contínua.',
      'Há também riscos de segurança. A injeção de prompt (prompt injection) ocorre quando um texto externo, como uma página web ou um e-mail, contém instruções que o modelo obedece como se fossem do usuário. Trate toda entrada externa como não confiável, limite as permissões das ferramentas que o modelo pode acionar e exija confirmação humana para ações sensíveis.',
      'Privacidade exige atenção: evite enviar dados pessoais ou segredos (chaves, senhas) a serviços de terceiros sem necessidade, consulte as políticas de retenção do fornecedor e respeite leis como a LGPD. Para dados sensíveis, considere modelos hospedados em ambiente controlado.',
      'Na prática, trate a IA como um assistente que acelera o trabalho, não como autoridade. Mantenha uma pessoa responsável pela revisão, registre as interações para auditoria, tenha testes de avaliação que rodem a cada mudança de modelo ou de prompt e seja transparente com os usuários sobre quando há IA envolvida.',
    ],
    category: 'ia',
    status: '200_OK',
    tags: ['llm', 'alucinacao', 'vies', 'prompt-injection', 'etica'],
  },
  // ---------- CYBERSECURITY (colar ao final do array `posts`, antes do `]`) ----------
  {
    id: 27,
    slug: 'criptografia-na-pratica',
    title: 'Criptografia na Prática: Simétrica, Assimétrica, Hash e TLS',
    excerpt:
      'Quando usar AES, RSA, hash ou HMAC, como o handshake TLS estabelece uma conexão segura e os erros que mais quebram sistemas reais.',
    content: [
      'A criptografia entrega três garantias: confidencialidade (só quem deve lê), integridade (ninguém alterou) e autenticidade (quem enviou é quem diz ser). A regra de ouro é nunca inventar o próprio algoritmo: use bibliotecas consolidadas, como libsodium, a Web Crypto API ou o pacote cryptography do Python.',
      'Na criptografia simétrica, a mesma chave cifra e decifra. É rápida e ideal para volume de dados, com algoritmos como AES-GCM e ChaCha20-Poly1305. Prefira modos autenticados (AEAD), que detectam adulteração, e nunca reutilize o mesmo nonce com a mesma chave. Evite o modo ECB, que vaza padrões.',
      'Na assimétrica, há um par de chaves: a pública cifra ou verifica, a privada decifra ou assina. É mais lenta e serve principalmente para troca de chaves (X25519, ECDH) e assinaturas digitais (Ed25519, RSA). Na prática, combina-se as duas: a assimétrica negocia uma chave, e a simétrica protege o tráfego.',
      'Hash é uma função de mão única sem chave (SHA-256, SHA-3), usada para verificar integridade. Para autenticar uma mensagem, use HMAC, que mistura um segredo ao hash. Para senhas, hashes rápidos não servem: use Argon2id ou bcrypt. MD5 e SHA-1 estão quebrados para fins de segurança.',
      'No TLS 1.3, cliente e servidor negociam parâmetros e fazem uma troca de chaves efêmera (ECDHE). O servidor prova sua identidade com um certificado assinado por uma autoridade certificadora, e o restante da conexão passa a usar chaves simétricas derivadas dessa troca. Como as chaves são efêmeras, há forward secrecy: vazar a chave do servidor depois não decifra tráfego antigo.',
      'O ponto mais difícil é a gestão de chaves. Nunca versione segredos no Git, use um KMS ou Vault, separe chaves por finalidade e planeje rotação. Evite também erros clássicos: gerar valores com Math.random (use um gerador criptográfico, como crypto.randomBytes) e comparar MACs com == em vez de uma comparação em tempo constante.',
    ],
    category: 'cybersecurity',
    readTime: '9 min',
    status: '200_OK',
    tags: ['criptografia', 'aes', 'tls', 'hash', 'hmac'],
  },
  {
    id: 28,
    slug: 'pentest-metodologia-e-reconhecimento',
    title: 'Pentest: Metodologia, Reconhecimento e Ética',
    excerpt:
      'As fases de um teste de intrusão autorizado, do reconhecimento ao relatório, e como praticar com segurança em laboratórios legais.',
    content: [
      'Pentest (teste de intrusão) é uma avaliação de segurança autorizada que simula um atacante para encontrar falhas antes que outra pessoa as encontre. A palavra-chave é autorização: sem permissão por escrito e escopo definido (alvos, horários, técnicas permitidas), é invasão. No Brasil, o artigo 154-A do Código Penal, incluído pela Lei 12.737/2012, tipifica a invasão de dispositivo informático.',
      'Metodologias como o PTES e o OWASP Web Security Testing Guide organizam o trabalho em fases: planejamento e escopo, reconhecimento, enumeração, análise de vulnerabilidades, exploração, pós-exploração e relatório. Seguir um roteiro evita pular etapas e deixa o resultado reproduzível.',
      'O reconhecimento pode ser passivo, sem tocar o alvo (WHOIS, registros DNS, transparência de certificados, buscadores), ou ativo, com varreduras. Informações públicas já revelam subdomínios, tecnologias usadas e e-mails, que ajudam a mapear a superfície de ataque.',
      'Na enumeração ativa, o Nmap é a ferramenta clássica: nmap -sV -p- alvo descobre portas abertas e versões de serviços, e -sC roda scripts padrão de detecção. Em aplicações web, um proxy como Burp Suite ou OWASP ZAP intercepta requisições, e ferramentas como ffuf e gobuster descobrem rotas e diretórios. Use tudo isso apenas em alvos autorizados.',
      'Para praticar legalmente, existem laboratórios feitos para isso: OWASP Juice Shop, DVWA, TryHackMe, Hack The Box e máquinas virtuais locais. Montar um laboratório isolado em VirtualBox ou Docker permite errar sem consequências.',
      'O relatório é o principal produto do pentest. Cada achado deve ter descrição, severidade (por exemplo, pontuação CVSS), evidências, impacto, passos de reprodução e recomendação de correção. Se encontrar uma falha em um sistema sem contrato, siga a divulgação responsável: reporte ao responsável ou use programas de bug bounty, que definem regras claras.',
    ],
    category: 'cybersecurity',
    readTime: '8 min',
    status: '200_OK',
    tags: ['pentest', 'nmap', 'burp-suite', 'etica', 'reconhecimento'],
  },
  {
    id: 29,
    slug: 'seguranca-em-containers-e-kubernetes',
    title: 'Segurança em Containers e Kubernetes',
    excerpt:
      'Imagens mínimas, execução sem root, RBAC, NetworkPolicy e secrets: como reduzir o risco ao rodar containers em produção.',
    content: [
      'Containers compartilham o kernel do host, então o isolamento é mais fraco que o de uma VM: um escape de container pode afetar a máquina inteira. A segurança precisa ser pensada em três camadas: a imagem, o runtime e o orquestrador.',
      'Comece pela imagem: use bases mínimas (distroless, alpine ou slim), fixe versões por tag ou digest, use multi-stage builds para não levar compiladores ao runtime e escaneie vulnerabilidades no CI com ferramentas como Trivy ou Grype. Nunca coloque segredos em ARG ou ENV no build, pois eles ficam no histórico das camadas.',
      'No runtime, rode como usuário não-root, com sistema de arquivos somente leitura (--read-only) e capabilities reduzidas (--cap-drop=ALL, adicionando só o necessário). Evite --privileged e jamais monte /var/run/docker.sock dentro de um container, pois isso equivale a dar root no host.',
      'No Kubernetes, use o securityContext do Pod: runAsNonRoot, allowPrivilegeEscalation: false e readOnlyRootFilesystem: true. Os Pod Security Standards, aplicados por labels de namespace, permitem impor o perfil restricted e barrar Pods inseguros antes de rodarem.',
      'O RBAC deve seguir o menor privilégio: evite cluster-admin, crie ServiceAccounts dedicadas por aplicação e desative a montagem automática do token (automountServiceAccountToken: false) quando o Pod não precisa falar com a API. Por padrão, todos os Pods se comunicam entre si; use NetworkPolicy com política de negar tudo e libere só os fluxos necessários (exige um CNI com suporte).',
      'Secrets do Kubernetes são apenas base64: ative criptografia em repouso ou use um gerenciador externo, como Vault ou External Secrets. Para a cadeia de suprimentos, use registry privado, assine imagens (cosign) e gere um SBOM para saber exatamente o que roda em produção.',
    ],
    category: 'cybersecurity',
    readTime: '9 min',
    status: '200_OK',
    tags: ['docker', 'kubernetes', 'rbac', 'networkpolicy', 'devsecops'],
  },
  {
    id: 30,
    slug: 'xss-csrf-e-cors-sem-confusao',
    title: 'XSS, CSRF e CORS: Entendendo a Diferença',
    excerpt:
      'Três conceitos que vivem sendo confundidos: o que cada um é, como o ataque funciona e quais defesas realmente resolvem.',
    content: [
      'XSS, CSRF e CORS aparecem juntos em quase toda conversa sobre segurança web, mas são coisas diferentes. Resumindo: XSS executa código do atacante dentro da sua página, CSRF abusa da sessão do usuário para disparar ações, e CORS controla quais origens podem ler respostas do seu servidor.',
      'No XSS (Cross-Site Scripting), o atacante consegue injetar JavaScript em uma página vista por outras pessoas. Pode ser refletido (vem na URL), armazenado (salvo no banco, como em um comentário) ou baseado em DOM. A defesa principal é escapar a saída conforme o contexto: o Vue já escapa o conteúdo de {{ }}, mas v-html desativa essa proteção. Quando precisar renderizar HTML, sanitize com DOMPurify.',
      'Como camadas adicionais contra XSS, use uma Content-Security-Policy restritiva e marque cookies de sessão como HttpOnly, o que impede o JavaScript de lê-los. Assim, mesmo que um script malicioso rode, o estrago é menor.',
      'No CSRF (Cross-Site Request Forgery), um site malicioso faz o navegador da vítima enviar uma requisição para o seu sistema, e o navegador anexa os cookies automaticamente. As defesas são cookies com SameSite=Lax ou Strict, tokens anti-CSRF, verificação do cabeçalho Origin e nunca alterar estado em requisições GET. APIs que autenticam por token no cabeçalho Authorization, e não por cookie, não sofrem do CSRF clássico.',
      'O CORS não é uma proteção do servidor: é um relaxamento da Same-Origin Policy do navegador. O servidor declara, via Access-Control-Allow-Origin, quais origens podem ler suas respostas. Ele não impede que a requisição seja enviada (requisições simples chegam ao servidor), por isso CORS não substitui proteção contra CSRF. Requisições mais complexas passam antes por um preflight OPTIONS.',
      'Erros comuns de CORS: usar * junto com credenciais (o navegador recusa) e refletir o cabeçalho Origin sem validar enquanto permite credenciais, o que abre a porta para qualquer site ler dados autenticados. Use sempre uma lista explícita de origens permitidas.',
    ],
    category: 'cybersecurity',
    readTime: '9 min',
    status: '200_OK',
    tags: ['xss', 'csrf', 'cors', 'csp', 'appsec'],
  },
  {
    id: 31,
    slug: 'resposta-a-incidentes-e-analise-de-logs',
    title: 'Resposta a Incidentes e Análise de Logs em Linux',
    excerpt:
      'Do alerta à lição aprendida: como detectar um acesso suspeito pelos logs, conter o dano e preservar evidências.',
    content: [
      'Um incidente de segurança é inevitável em algum momento, e ter um processo faz toda a diferença. O guia NIST SP 800-61 divide a resposta em quatro etapas: preparação, detecção e análise, contenção, erradicação e recuperação, e atividades pós-incidente.',
      'Os logs são a principal fonte de evidência. Em sistemas Debian/Ubuntu, o /var/log/auth.log registra autenticações e uso de sudo, e o journalctl -u ssh mostra o serviço SSH (o nome da unidade é sshd em distros RHEL). Para ver as origens com mais falhas de senha: grep "Failed password" /var/log/auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c | sort -rn | head.',
      'Procure por padrões que indicam comprometimento: muitas falhas de um mesmo IP seguidas de um "Accepted password", logins em horários incomuns, usuários novos, uso inesperado de sudo e conexões de origens atípicas. Os comandos last e lastb mostram logins bem-sucedidos e falhos a partir dos arquivos wtmp e btmp.',
      'Na contenção, isole a máquina da rede em vez de simplesmente desligá-la, para preservar dados voláteis como memória e conexões ativas. Revogue credenciais e chaves possivelmente expostas e bloqueie os IPs envolvidos. Evite apagar ou "limpar" qualquer coisa antes de coletar evidências.',
      'Preserve evidências com método: copie os logs para um local seguro, calcule hashes dos arquivos, registre uma linha do tempo em UTC e respeite a ordem de volatilidade (memória e rede primeiro, disco depois). Isso garante que a análise seja confiável e, se necessário, utilizável em âmbito legal.',
      'Na erradicação, procure mecanismos de persistência (chaves em authorized_keys, entradas de cron, unidades systemd e usuários criados) e, na dúvida, reconstrua o servidor a partir de uma imagem confiável e rotacione todos os segredos. Depois, faça um post-mortem sem buscar culpados. Se houver dados pessoais envolvidos, lembre que a LGPD exige comunicar a ANPD e os titulares quando o incidente puder causar risco ou dano relevante.',
    ],
    category: 'cybersecurity',
    readTime: '9 min',
    status: '200_OK',
    tags: ['incidentes', 'logs', 'forense', 'auth-log', 'lgpd'],
  },
  {
    id: 32,
    slug: 'seguranca-de-apis-owasp-api-top-10',
    title: 'Segurança de APIs: BOLA, Mass Assignment e Rate Limiting',
    excerpt:
      'As falhas mais comuns em APIs REST, com base no OWASP API Security Top 10, e como evitá-las desde o desenho.',
    content: [
      'APIs expõem a lógica e os dados do sistema diretamente, e por isso têm uma lista própria: o OWASP API Security Top 10. Muitos problemas são de autorização, não de infraestrutura, e passam despercebidos porque a API "funciona" normalmente para usuários legítimos.',
      'A falha número um é a BOLA (Broken Object Level Authorization), parente do IDOR: o usuário autenticado troca o ID em /pedidos/123 por /pedidos/124 e acessa dados de outra pessoa. A defesa é verificar, em toda requisição, se o objeto pertence ao usuário (ou se ele tem permissão). Usar UUIDs dificulta adivinhar IDs, mas não substitui a checagem.',
      'Cuidado com mass assignment: ao vincular o corpo da requisição diretamente ao modelo, o cliente pode enviar campos como is_admin ou role. Defina uma lista explícita de campos aceitos ($fillable no Laravel, DTOs ou schemas) e faça o inverso na saída, devolvendo apenas o necessário em vez do objeto inteiro do banco.',
      'Valide toda entrada com um schema (FormRequest, Zod, Pydantic, JSON Schema): tipos, formatos, tamanhos máximos de payload e limites de paginação. Sem um limite máximo, uma requisição com per_page=1000000 pode derrubar o servidor.',
      'Aplique rate limiting por token e por IP, com respostas 429 e o cabeçalho Retry-After, protegendo especialmente login, recuperação de senha e rotas custosas. Prefira tokens de vida curta com OAuth2/OIDC e nunca aceite credenciais na query string, pois elas acabam em logs, históricos e proxies.',
      'Mantenha um inventário: versões antigas esquecidas (/v1), endpoints de debug e documentação interna expostos são portas abertas. Exija HTTPS, restrinja o CORS, devolva erros genéricos sem stack trace e escreva testes automatizados de autorização, nos quais o usuário A tenta acessar recursos do usuário B e o resultado esperado é 403 ou 404.',
    ],
    category: 'cybersecurity',
    readTime: '9 min',
    status: '200_OK',
    tags: ['api', 'owasp-api', 'bola', 'rate-limiting', 'autorizacao'],
  },
  // Leet Code
  {
    id: 33,
    slug: 'two-sum',
    title: 'Problema 1: Two Sum',
    excerpt:
      'Encontrar dois números que somam um alvo: da força bruta O(n²) à solução com hash map em O(n), e o trade-off entre tempo e memória.',
    content: [
      'O enunciado: dado um array de inteiros nums e um inteiro target, retorne os índices de dois elementos distintos cuja soma seja igual a target. Há exatamente uma solução por entrada, e o mesmo elemento não pode ser usado duas vezes. Exemplo: nums = [2, 7, 11, 15] e target = 9 resultam em [0, 1], pois 2 + 7 = 9.',
      'A abordagem ingênua testa todos os pares com dois laços aninhados. Funciona, mas custa O(n²) de tempo (O(1) de espaço) e fica lenta conforme o array cresce. É um bom ponto de partida para validar o entendimento e ter uma referência para comparar.',
      'O insight está em olhar do outro lado: para cada número x, o que procuramos é o complemento target - x. Em vez de varrer o resto do array atrás dele, guardamos num hash map o valor de cada número já visto e o seu índice. Consultar um hash map custa O(1) em média, então a busca deixa de ser um laço.',
      'O algoritmo percorre o array uma única vez: calcula o complemento do número atual, verifica se ele já está no mapa e, se estiver, retorna o índice guardado junto com o atual. Se não estiver, registra o número atual no mapa e segue. Consultar antes de inserir evita usar o mesmo elemento duas vezes.',
      // 'Em Python:\n\ndef two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i',
      'Em C++:',
      {
        type: 'code',
        lang: 'cpp',
        title: 'two_sum.cpp',
        code: `class Solution {
        public:
            vector<int> twoSum(vector<int>& nums, int target) {
                unordered_map<int, int> seen; // valor -> índice

                for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
                    auto it = seen.find(target - nums[i]);
                    if (it != seen.end()) {
                        return {it->second, i};
                    }
                    seen[nums[i]] = i;
                }

                return {}; // o enunciado garante que sempre há solução
            }
        };`,
      },
      'Simulando com [2, 7, 11, 15] e alvo 9: ...', // mantém como estava
      'Complexidade: O(n) de tempo e O(n) de espaço, o clássico trade-off de trocar memória por velocidade. Casos de borda para testar:',
      {
        type: 'list',
        items: [
          'Duplicados: [3, 3] com alvo 6',
          'Números negativos',
          'Zeros: [0, 4, 3, 0] com alvo 0',
        ],
      },
      'Se o array já viesse ordenado, dois ponteiros resolveriam em O(n) de tempo e O(1) de espaço (variação Two Sum II).',
      'Simulando com [2, 7, 11, 15] e alvo 9: em i = 0, n = 2 e o complemento 7 não está no mapa, então guardamos {2: 0}. Em i = 1, n = 7 e o complemento 2 está no mapa com índice 0, então retornamos [0, 1].',
      'Complexidade: O(n) de tempo e O(n) de espaço, o clássico trade-off de trocar memória por velocidade. Casos de borda para testar: duplicados ([3, 3] com alvo 6), números negativos e zeros ([0, 4, 3, 0] com alvo 0). Se o array já viesse ordenado, dois ponteiros resolveriam em O(n) de tempo e O(1) de espaço (variação Two Sum II).',
    ],
    category: 'algoritmos',
    date: '2026-12-19',
    readTime: '6 min',
    status: '200_OK',
    tags: ['leetcode', 'hash-map', 'array', 'algoritmos'],
  },
]
export interface PostSource {
  title: string
  url: string
}

export const postSources: Record<string, PostSource[]> = {
  'two-sum': [
    { title: 'LeetCode: Two Sum', url: 'https://leetcode.com/problems/two-sum/' },
    {
      title: 'Python Docs: Mapping Types (dict)',
      url: 'https://docs.python.org/3/library/stdtypes.html#mapping-types-dict',
    },
  ],
  // ---------- ASTROFÍSICA ----------
  'buracos-negros-e-entropia-de-dados': [
    {
      title: 'Hawking (1975): Particle creation by black holes',
      url: 'https://link.springer.com/article/10.1007/BF02345020',
    },
    { title: 'Susskind: The World as a Hologram', url: 'https://arxiv.org/abs/hep-th/9409089' },
    {
      title: 'Maldacena: The Large N Limit of Superconformal Field Theories (AdS/CFT)',
      url: 'https://arxiv.org/abs/hep-th/9711200',
    },
    {
      title: 'Raft: In Search of an Understandable Consensus Algorithm',
      url: 'https://raft.github.io/raft.pdf',
    },
    {
      title: 'Martin Fowler: Event Sourcing',
      url: 'https://martinfowler.com/eaaDev/EventSourcing.html',
    },
  ],
  'exoplanetas-curvas-de-luz-python': [
    { title: 'Lightkurve: documentação', url: 'https://lightkurve.github.io/lightkurve/' },
    {
      title: 'Astropy: Box Least Squares (BLS)',
      url: 'https://docs.astropy.org/en/stable/timeseries/bls.html',
    },
    { title: 'NASA Exoplanet Archive', url: 'https://exoplanetarchive.ipac.caltech.edu/' },
    { title: 'MAST: Mikulski Archive for Space Telescopes', url: 'https://archive.stsci.edu/' },
  ],
  'engenharia-de-dados-observatorios-astronomicos': [
    { title: 'Padrão FITS (NASA)', url: 'https://fits.gsfc.nasa.gov/fits_standard.html' },
    {
      title: 'Astropy: World Coordinate Systems (WCS)',
      url: 'https://docs.astropy.org/en/stable/wcs/',
    },
    { title: 'Vera C. Rubin Observatory', url: 'https://rubinobservatory.org/' },
    { title: 'Apache Kafka: documentação', url: 'https://kafka.apache.org/documentation/' },
    { title: 'Apache Parquet', url: 'https://parquet.apache.org/' },
  ],
  'simulacao-n-corpos-barnes-hut': [
    {
      title: 'Barnes & Hut (1986): A hierarchical O(N log N) force-calculation algorithm',
      url: 'https://www.nature.com/articles/324446a0',
    },
    {
      title: 'Greengard & Rokhlin (1987): A fast algorithm for particle simulations',
      url: 'https://doi.org/10.1016/0021-9991(87)90140-9',
    },
    {
      title: 'Wikipedia: Leapfrog integration',
      url: 'https://en.wikipedia.org/wiki/Leapfrog_integration',
    },
  ],

  // ---------- SISTEMA ----------
  'kernel-linux-var-log-arquitetura': [
    { title: 'rsyslog: documentação', url: 'https://docs.rsyslog.com/doc/' },
  ],
  'bash-scripting-robusto': [
    {
      title: 'Google Shell Style Guide',
      url: 'https://google.github.io/styleguide/shellguide.html',
    },
    { title: 'ShellCheck: wiki', url: 'https://github.com/koalaman/shellcheck/wiki' },
    {
      title: 'GNU Bash Reference Manual',
      url: 'https://www.gnu.org/software/bash/manual/bash.html',
    },
  ],
  'observabilidade-logs-metricas-traces': [
    {
      title: 'Google SRE Book: Monitoring Distributed Systems',
      url: 'https://sre.google/sre-book/monitoring-distributed-systems/',
    },
    { title: 'Prometheus: Overview', url: 'https://prometheus.io/docs/introduction/overview/' },
    { title: 'OpenTelemetry: documentação', url: 'https://opentelemetry.io/docs/' },
    { title: 'Grafana Loki: documentação', url: 'https://grafana.com/docs/loki/latest/' },
    { title: 'Brendan Gregg: The USE Method', url: 'https://www.brendangregg.com/usemethod.html' },
  ],
  'nginx-reverse-proxy-e-tls': [
    {
      title: 'NGINX: Reverse Proxy (admin guide)',
      url: 'https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/',
    },
    {
      title: 'NGINX: ngx_http_proxy_module',
      url: 'https://nginx.org/en/docs/http/ngx_http_proxy_module.html',
    },
    {
      title: 'NGINX: ngx_http_limit_req_module',
      url: 'https://nginx.org/en/docs/http/ngx_http_limit_req_module.html',
    },
    { title: 'Certbot (EFF)', url: 'https://certbot.eff.org/' },
    { title: 'Mozilla SSL Configuration Generator', url: 'https://configurator.tlsref.org/' },
  ],

  // ---------- FRONTEND ----------
  'islands-architecture-astro-performance': [
    { title: 'Astro: Islands architecture', url: 'https://docs.astro.build/en/concepts/islands/' },
    {
      title: 'Jason Miller: Islands Architecture',
      url: 'https://jasonformat.com/islands-architecture/',
    },
    { title: 'web.dev: Interaction to Next Paint (INP)', url: 'https://web.dev/articles/inp' },
  ],
  'acessibilidade-web-na-pratica': [
    { title: 'W3C: WCAG 2.2', url: 'https://www.w3.org/TR/WCAG22/' },
    { title: 'W3C: ARIA Authoring Practices Guide', url: 'https://www.w3.org/WAI/ARIA/apg/' },
    {
      title: 'MDN: Accessibility',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility',
    },
    { title: 'web.dev: Learn Accessibility', url: 'https://web.dev/learn/accessibility' },
  ],
  'core-web-vitals-performance-frontend': [
    { title: 'web.dev: Web Vitals', url: 'https://web.dev/articles/vitals' },
    { title: 'web.dev: Largest Contentful Paint (LCP)', url: 'https://web.dev/articles/lcp' },
    { title: 'web.dev: Cumulative Layout Shift (CLS)', url: 'https://web.dev/articles/cls' },
    { title: 'GitHub: biblioteca web-vitals', url: 'https://github.com/GoogleChrome/web-vitals' },
    {
      title: 'Vue Router: Lazy Loading Routes',
      url: 'https://router.vuejs.org/guide/advanced/lazy-loading.html',
    },
  ],
  'boas-praticas-componentes-vue-typescript': [
    {
      title: 'Vue: TypeScript com Composition API',
      url: 'https://vuejs.org/guide/typescript/composition-api.html',
    },
    { title: 'Vue: Props', url: 'https://vuejs.org/guide/components/props.html' },
    { title: 'Vue: Composables', url: 'https://vuejs.org/guide/reusability/composables.html' },
    { title: 'Vue: Style Guide', url: 'https://vuejs.org/style-guide/' },
    { title: 'Pinia: documentação', url: 'https://pinia.vuejs.org/' },
  ],
  'tailwind-css-escalavel': [
    { title: 'Tailwind: Theme variables', url: 'https://tailwindcss.com/docs/theme' },
    {
      title: 'Tailwind: Detecting classes in source files',
      url: 'https://tailwindcss.com/docs/detecting-classes-in-source-files',
    },
    {
      title: 'GitHub: prettier-plugin-tailwindcss',
      url: 'https://github.com/tailwindlabs/prettier-plugin-tailwindcss',
    },
  ],

  // ---------- TECNOLOGIA ----------
  'docker-containers-do-zero-a-producao': [
    { title: 'Docker: Overview', url: 'https://docs.docker.com/get-started/docker-overview/' },
    {
      title: 'Docker: Building best practices',
      url: 'https://docs.docker.com/build/building/best-practices/',
    },
    {
      title: 'Docker: Multi-stage builds',
      url: 'https://docs.docker.com/build/building/multi-stage/',
    },
    { title: 'Docker Compose: documentação', url: 'https://docs.docker.com/compose/' },
  ],
  'kubernetes-orquestracao-na-pratica': [
    { title: 'Kubernetes: Overview', url: 'https://kubernetes.io/docs/concepts/overview/' },
    {
      title: 'Kubernetes: Deployments',
      url: 'https://kubernetes.io/docs/concepts/workloads/controllers/deployment/',
    },
    {
      title: 'Kubernetes: Service',
      url: 'https://kubernetes.io/docs/concepts/services-networking/service/',
    },
    {
      title: 'Kubernetes: Ingress',
      url: 'https://kubernetes.io/docs/concepts/services-networking/ingress/',
    },
    {
      title: 'Kubernetes: Secrets',
      url: 'https://kubernetes.io/docs/concepts/configuration/secret/',
    },
    {
      title: 'Kubernetes: Liveness, readiness e startup probes',
      url: 'https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/',
    },
  ],
  'aws-fundamentos-para-desenvolvedores': [
    {
      title: 'AWS: Infraestrutura global (Regiões e AZs)',
      url: 'https://aws.amazon.com/about-aws/global-infrastructure/',
    },
    {
      title: 'AWS IAM: Security best practices',
      url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
    },
    {
      title: 'Amazon S3: User Guide',
      url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html',
    },
    {
      title: 'Amazon VPC: User Guide',
      url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html',
    },
    {
      title: 'AWS Well-Architected Framework',
      url: 'https://aws.amazon.com/architecture/well-architected/',
    },
  ],
  'linux-administracao-essencial': [
    { title: 'chmod(1): man page', url: 'https://man7.org/linux/man-pages/man1/chmod.1.html' },
    { title: 'ss(8): man page', url: 'https://man7.org/linux/man-pages/man8/ss.8.html' },
    { title: 'sshd_config(5): OpenBSD', url: 'https://man.openbsd.org/sshd_config' },
  ],
  'clean-architecture-na-pratica': [
    {
      title: 'Robert C. Martin: The Clean Architecture',
      url: 'https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html',
    },
    {
      title: 'Alistair Cockburn: Hexagonal Architecture',
      url: 'https://alistair.cockburn.us/hexagonal-architecture/',
    },
    {
      title: 'Martin Fowler: Repository',
      url: 'https://martinfowler.com/eaaCatalog/repository.html',
    },
  ],

  // ---------- SEGURANÇA ----------
  'owasp-top-10-vulnerabilidades-web': [
    { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
    {
      title: 'OWASP Cheat Sheet: SQL Injection Prevention',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
    },
    {
      title: 'OWASP Cheat Sheet: Password Storage',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
    },
    {
      title: 'MDN: Content Security Policy (CSP)',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP',
    },
  ],
  'hardening-de-servidores-linux': [
    { title: 'CIS Benchmarks', url: 'https://www.cisecurity.org/cis-benchmarks' },
    { title: 'Lynis: auditoria de segurança', url: 'https://cisofy.com/lynis/' },
    {
      title: 'Debian Wiki: UnattendedUpgrades',
      url: 'https://wiki.debian.org/action/show/PeriodicUpdates?action=show&redirect=UnattendedUpgrades',
    },
    { title: 'GitHub: fail2ban', url: 'https://github.com/fail2ban/fail2ban' },
    { title: 'auditd(8): man page', url: 'https://man7.org/linux/man-pages/man8/auditd.8.html' },
  ],
  'autenticacao-segura-senhas-jwt-mfa': [
    {
      title: 'RFC 7519: JSON Web Token (JWT)',
      url: 'https://datatracker.ietf.org/doc/html/rfc7519',
    },
    {
      title: 'RFC 8725: JWT Best Current Practices',
      url: 'https://datatracker.ietf.org/doc/html/rfc8725',
    },
    {
      title: 'OWASP Cheat Sheet: Authentication',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
    },
    {
      title: 'NIST SP 800-63B: Digital Identity Guidelines',
      url: 'https://pages.nist.gov/800-63-3/sp800-63b.html',
    },
    { title: 'Have I Been Pwned: API', url: 'https://haveibeenpwned.com/API/v3' },
  ],

  // ---------- IA ----------
  'o-demonio-de-laplace-determinismo-e-previsao': [
    { title: "Wikipedia: Laplace's demon", url: 'https://en.wikipedia.org/wiki/Laplace%27s_demon' },
    {
      title: 'Wikipedia: A Philosophical Essay on Probabilities',
      url: 'https://en.wikipedia.org/wiki/A_Philosophical_Essay_on_Probabilities',
    },
    {
      title: 'Stanford Encyclopedia of Philosophy: Causal Determinism',
      url: 'https://plato.stanford.edu/entries/determinism-causal/',
    },
    {
      title: 'Stanford Encyclopedia of Philosophy: Chaos',
      url: 'https://plato.stanford.edu/entries/chaos/',
    },
    { title: 'Wolpert: Physical limits of inference', url: 'https://arxiv.org/abs/0708.1362' },
  ],
  'redes-neurais-gradiente-descendente-backpropagation': [
    {
      title:
        'Rumelhart, Hinton & Williams (1986): Learning representations by back-propagating errors',
      url: 'https://www.nature.com/articles/323533a0',
    },
    {
      title: 'Goodfellow, Bengio & Courville: Deep Learning',
      url: 'https://www.deeplearningbook.org/',
    },
    { title: 'Kingma & Ba: Adam', url: 'https://arxiv.org/abs/1412.6980' },
    { title: 'Srivastava et al.: Dropout', url: 'https://jmlr.org/papers/v15/srivastava14a.html' },
    {
      title: 'PyTorch: Autograd mechanics',
      url: 'https://pytorch.org/docs/stable/notes/autograd.html',
    },
  ],
  'transformers-atencao-e-llms': [
    {
      title: 'Vaswani et al. (2017): Attention Is All You Need',
      url: 'https://arxiv.org/abs/1706.03762',
    },
    {
      title: 'Sennrich et al.: Neural Machine Translation of Rare Words with Subword Units (BPE)',
      url: 'https://arxiv.org/abs/1508.07909',
    },
    {
      title: 'Holtzman et al.: The Curious Case of Neural Text Degeneration (top-p)',
      url: 'https://arxiv.org/abs/1904.09751',
    },
    {
      title: 'Jay Alammar: The Illustrated Transformer',
      url: 'https://jalammar.github.io/illustrated-transformer/',
    },
  ],
  'embeddings-busca-semantica-e-rag': [
    {
      title: 'Lewis et al. (2020): Retrieval-Augmented Generation',
      url: 'https://arxiv.org/abs/2005.11401',
    },
    { title: 'Reimers & Gurevych: Sentence-BERT', url: 'https://arxiv.org/abs/1908.10084' },
    { title: 'Malkov & Yashunin: HNSW', url: 'https://arxiv.org/abs/1603.09320' },
    { title: 'GitHub: pgvector', url: 'https://github.com/pgvector/pgvector' },
    { title: 'Qdrant: documentação', url: 'https://qdrant.tech/documentation/' },
  ],
  'alucinacoes-vieses-e-uso-responsavel-de-ia': [
    {
      title: 'Ji et al.: Survey of Hallucination in Natural Language Generation',
      url: 'https://arxiv.org/abs/2202.03629',
    },
    {
      title: 'Greshake et al.: Indirect Prompt Injection',
      url: 'https://arxiv.org/abs/2302.12173',
    },
    {
      title: 'OWASP Top 10 for LLM Applications',
      url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/',
    },
    {
      title: 'NIST: AI Risk Management Framework',
      url: 'https://www.nist.gov/itl/ai-risk-management-framework',
    },
  ],
  // ---------- CYBERSECURITY (colar dentro de `postSources`, antes do `}` final) ----------
  'criptografia-na-pratica': [
    {
      title: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3',
      url: 'https://datatracker.ietf.org/doc/html/rfc8446',
    },
    {
      title: 'NIST SP 800-38D: Galois/Counter Mode (GCM) and GMAC',
      url: 'https://csrc.nist.gov/pubs/sp/800/38/d/final',
    },
    { title: 'libsodium: documentação', url: 'https://doc.libsodium.org/' },
    {
      title: 'OWASP: Cryptographic Storage Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html',
    },
    {
      title: 'OWASP: Password Storage Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
    },
  ],
  'pentest-metodologia-e-reconhecimento': [
    {
      title: 'Penetration Testing Execution Standard (PTES)',
      url: 'http://www.pentest-standard.org/index.php/Main_Page',
    },
    {
      title: 'OWASP Web Security Testing Guide',
      url: 'https://owasp.org/www-project-web-security-testing-guide/',
    },
    { title: 'Nmap Reference Guide', url: 'https://nmap.org/book/man.html' },
    {
      title: 'FIRST: Common Vulnerability Scoring System (CVSS)',
      url: 'https://www.first.org/cvss/',
    },
    { title: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/' },
    {
      title: 'Lei nº 12.737/2012 (Planalto)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm',
    },
  ],
  'seguranca-em-containers-e-kubernetes': [
    {
      title: 'Kubernetes: Pod Security Standards',
      url: 'https://kubernetes.io/docs/concepts/security/pod-security-standards/',
    },
    {
      title: 'Kubernetes: Role Based Access Control Good Practices',
      url: 'https://kubernetes.io/docs/concepts/security/rbac-good-practices/',
    },
    {
      title: 'Kubernetes: Network Policies',
      url: 'https://kubernetes.io/docs/concepts/services-networking/network-policies/',
    },
    {
      title: 'Kubernetes: Good practices for Kubernetes Secrets',
      url: 'https://kubernetes.io/docs/concepts/security/secrets-good-practices/',
    },
    {
      title: 'OWASP: Docker Security Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html',
    },
    { title: 'Trivy: scanner de vulnerabilidades', url: 'https://github.com/aquasecurity/trivy' },
    { title: 'Sigstore cosign: assinatura de imagens', url: 'https://github.com/sigstore/cosign' },
  ],
  'xss-csrf-e-cors-sem-confusao': [
    {
      title: 'OWASP: Cross Site Scripting Prevention Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
    },
    {
      title: 'OWASP: Cross-Site Request Forgery Prevention Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html',
    },
    {
      title: 'MDN: Cross-Origin Resource Sharing (CORS)',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS',
    },
    {
      title: 'MDN: Content Security Policy (CSP)',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP',
    },
    { title: 'Vue.js: Security', url: 'https://vuejs.org/guide/best-practices/security.html' },
    { title: 'DOMPurify', url: 'https://github.com/cure53/DOMPurify' },
  ],
  'resposta-a-incidentes-e-analise-de-logs': [
    {
      title: 'NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide',
      url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final',
    },
    {
      title: 'NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations',
      url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
    },
  ],
  'seguranca-de-apis-owasp-api-top-10': [
    {
      title: 'OWASP API Security Project (Top 10 2023)',
      url: 'https://owasp.org/www-project-api-security/',
    },
    {
      title: 'OWASP: REST Security Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html',
    },
    {
      title: 'OWASP: Mass Assignment Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html',
    },
    {
      title: 'RFC 6585: Additional HTTP Status Codes (429 Too Many Requests)',
      url: 'https://datatracker.ietf.org/doc/html/rfc6585',
    },
    { title: 'Laravel: Mass Assignment', url: 'https://laravel.com/docs/eloquent#mass-assignment' },
  ],
}
