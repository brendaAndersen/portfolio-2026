import growlympics from '@/assets/projects/growlympics_01.png'
import growlympics2 from '@/assets/projects/growlympics_02.png'
import time from '@/assets/projects/time_01.png'
import time2 from '@/assets/projects/time_02.png'
import portfolio from '@/assets/projects/portfolio_01.png'
import devlife from '@/assets/projects/devlife_01.png'
import physics from '@/assets/projects/fisica-em-foco.png'
import nexus1 from '@/assets/projects/nexus1.png'
import nexus from '@/assets/projects/nexus.png'

interface Tech {
  name: string
  description: string
}

export type Project = {
  id: number
  slug: string
  title: string
  description: string
  secondDescription?: string
  image: string
  images?: string[]
  techs: Tech[]
  link: string
}

export const projects: Project[] = [
  {
    id: 1,
    slug: 'growlympics',
    title: 'Growlympics',
    description:
      'Uma plataforma com o intuito de promover o plantio de plantas: registra-se o local e tipo de planta.',
    image: growlympics2,
    images: [growlympics],
    techs: [
      { name: 'Next.js', description: 'Framework React com SSR e rotas otimizadas' },
      { name: 'Typescript', description: 'Superset de JavaScript com tipagem estática' },
      {
        name: 'Radix UI',
        description: 'Biblioteca de componentes acessíveis e sem estilos pré-definidos',
      },
      {
        name: 'Tailwind',
        description: 'Estilização utilitária com tema baseado em CSS variables',
      },
    ],
    link: 'https://github.com/brendaAndersen/growlympics',
  },
  {
    id: 2,
    slug: 'dev-life',
    title: 'Dev Life',
    description:
      'Painel administrativo para gerenciar sua vida dev. Pode-se cadastrar seus atuais estudos e questões de saúde.',
    image: devlife,
    techs: [
      { name: 'CSS', description: 'Estilização nativa de páginas web' },
      { name: 'Vite', description: 'Build tool rápida com hot reload instantâneo' },
      {
        name: 'Tailwind',
        description: 'Estilização utilitária com tema baseado em CSS variables',
      },
    ],
    link: 'https://github.com/brendaAndersen/dev-life',
  },
  {
    id: 3,
    slug: 'bot-de-automacao',
    title: 'Bot de Automação',
    description:
      'Sistema inteligente de bots focado em extração de dados do sistema. Sendo possível comunicar-se com ele através do WhatsApp.',
    secondDescription:
      ' A integração foi feita através do Twilio, validando casos de uso do sistema e regras de usuário. Dependendo da opção escolhida e regra do usuário, a consulta é feita no banco e enviada para a integração com o Gemini. Após processamento da API, o retorno é dado para o usuário.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200',
    techs: [
      {
        name: 'Laravel',
        description: 'Framework PHP para desenvolvimento web robusto e produtivo',
      },
      {
        name: 'API WhatsApp',
        description: 'Integração com a API do WhatsApp para envio e recebimento de mensagens',
      },
    ],
    link: '#',
  },
  {
    id: 4,
    slug: 'tasks-manager',
    title: 'Tasks Manager',
    description: 'Um sistema de gerenciamento tarefas com roles de usuário.',
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=1200',
    techs: [
      { name: 'Next.js', description: 'Framework React com SSR e rotas otimizadas' },
      { name: 'FastAPI', description: 'Framework Python para APIs rápidas e assíncronas' },
      {
        name: 'Tailwind',
        description: 'Estilização utilitária com tema baseado em CSS variables',
      },
      {
        name: 'SQLite',
        description: 'Banco de dados leve baseado em arquivo, ideal para projetos menores',
      },
      {
        name: 'Autenticação JWT',
        description: 'Autenticação stateless baseada em tokens assinados',
      },
    ],
    link: 'https://github.com/brendaAndersen/afl-tasks',
  },
  {
    id: 5,
    slug: 'sistema-de-ponto',
    title: 'Sistema de Ponto',
    description:
      'Um sistema de gerenciamento de ponto. Com Next como Front e Backend: CRUD de usuários e pontos, download dos pontos com Excel e PDF.',
    image: time,
    images: [time2],
    techs: [
      { name: 'Next.js', description: 'Framework React com SSR e rotas otimizadas' },
      { name: 'PostgreSQL', description: 'Banco relacional usado para persistência de dados' },
      {
        name: 'Tailwind',
        description: 'Estilização utilitária com tema baseado em CSS variables',
      },
    ],
    link: 'https://github.com/brendaAndersen/time-tracking-system',
  },
  {
    id: 6,
    slug: 'portfolio',
    title: 'Portfolio',
    description: 'Este portfólio utilizando conceitos modernos de design e estilização avançada.',
    image: portfolio,
    techs: [
      {
        name: 'Vue 3',
        description: 'Framework progressivo para construção de interfaces reativas',
      },
      {
        name: 'Tailwind',
        description: 'Estilização utilitária com tema baseado em CSS variables',
      },
    ],
    link: 'https://github.com/brendaAndersen/portfolio-2026',
  },
  {
    id: 7,
    slug: 'fisica-em-foco',
    title: 'Física em foco',
    description: 'Plataforma de aprendizagem com exercícios sobre o conteúdo',
    image: physics,
    techs: [
      {
        name: 'Astro',
        description:
          'Framework web JavaScript otimizado para a criação de sites rápidos e focados em conteúdo.',
      },
      {
        name: 'Tailwind',
        description: 'Estilização utilitária com tema baseado em CSS variables',
      },
    ],
    link: 'https://github.com/brendaAndersen/new_galaxy',
  },
  {
    id: 8,
    slug: 'nexus',
    title: 'Nexus',
    description:
      'O Nexus centraliza o atendimento da sua equipe. Clientes abrem chamados com anexos e prioridade, agentes assumem, respondem e acompanham cada etapa, e administradores enxergam tudo em um painel simples e responsivo. Notas internas mantêm o contexto da equipe sem expor nada ao cliente.',
    image: nexus1,
    images: [nexus],
    techs: [
      {
        name: 'Ruby on Rails 8',
        description:
          'Framework principal do projeto: rotas, models, controllers e views, seguindo MVC e convenção sobre configuração.',
      },
      {
        name: 'Ruby',
        description: 'Linguagem do backend, usada na lógica de negócio, nos seeds e nos testes.',
      },
      {
        name: 'SQLite',
        description:
          'Banco de dados relacional do ambiente de desenvolvimento, com migrations e chaves estrangeiras.',
      },
      {
        name: 'Tailwind CSS',
        description:
          'Estilização com classes utilitárias, layout responsivo (tabela no desktop, cartões no mobile) e badges de status e prioridade.',
      },
      {
        name: 'Hotwire (Turbo e Stimulus)',
        description:
          'Navegação rápida sem recarregar a página e interações leves em JavaScript, como o upload com lista de arquivos.',
      },
      {
        name: 'Active Storage',
        description: 'Upload e gerenciamento de anexos nos chamados.',
      },
      {
        name: 'Autenticação do Rails',
        description:
          'Login com sessões e senhas criptografadas (has_secure_password), com perfis de cliente, agente e administrador.',
      },
      {
        name: 'Minitest e Capybara',
        description: 'Testes automatizados da aplicação e testes de sistema da interface.',
      },
      {
        name: 'GitHub Actions',
        description:
          'Integração contínua que executa lint, testes e verificações de segurança a cada push.',
      },
      {
        name: 'RuboCop, Brakeman e bundler-audit',
        description:
          'Padronização de código e análise de vulnerabilidades no código e nas dependências.',
      },
    ],
    link: 'https://github.com/brendaAndersen/nexus',
  },
]

export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug)
