export interface SkillLink {
  word: string
  url: string
  external?: boolean
}

export interface ConfigFile {
  label?: string
  content?: string
}

export interface SkillCommand {
  command: string
  comment?: string[]
  configFile?: ConfigFile
}

export interface Skill {
  id: number
  name: string
  description: string
  link: string
  descriptionLinks?: SkillLink[]
  commands?: SkillCommand[]
}

export const skills: Skill[] = [
  {
    id: 1,
    name: 'Laravel',
    description:
      'Laravel é um framework para desenvolvimento web que pode atuar tanto como API (application programming interface) quanto full-stack (back-end e front-end). Podemos iniciar um projeto como abaixo, de acordo com a documentação.',
    link: 'https://laravel.com/',
    descriptionLinks: [
      { word: 'API', url: 'https://www.ibm.com/br-pt/think/topics/api' },
      { word: 'documentação', url: 'https://laravel.com/docs/13.x' },
    ],
    commands: [
      {
        command: 'composer create-project laravel/laravel nome-do-projeto',
        comment: [],
      },
      {
        command: 'cd nome-do-projeto',
      },
      {
        command: 'php artisan serve',
        comment: ['Laravel development server started: http://127.0.0.1:8000'],
      },
    ],
  },
  {
    id: 2,
    name: 'Next.js',
    description:
      'É um framework do React para desenvolvimento web que pode ser usado para criar um SPA (single page application, que se pode criar com vite), rodando no cliente, ou ainda um SSR (server-side rendering), podendo criar dessa forma:',
    link: 'https://nextjs.org/',
    descriptionLinks: [
      { word: 'SPA', url: 'https://www.iugu.com/blog/single-page-applications' },
      {
        word: 'SSR',
        url: 'https://www.dio.me/articles/construindo-aplicacoes-performaticas-com-server-side-rendering-no-nextjs',
      },
    ],
    commands: [
      {
        command: 'npx create-next-app@latest nome-do-projeto',
        comment: [
          'Faz perguntas interativas sobre TypeScript, Tailwind, App Router e já instala tudo',
        ],
      },
      {
        command: 'cd nome-do-projeto',
      },
      {
        command: 'npm run dev',
        comment: ['Inicia o servidor de desenvolvimento do Next.js'],
      },
    ],
  },
  {
    id: 3,
    name: 'Vue.js',
    description: 'É um Framework JavaScript',
    link: 'https://br.vuejs.org/index.html',
    descriptionLinks: [
      { word: 'SPA', url: 'https://www.iugu.com/blog/single-page-applications' },
      {
        word: 'SSR',
        url: 'https://www.dio.me/articles/construindo-aplicacoes-performaticas-com-server-side-rendering-no-nextjs',
      },
    ],
    commands: [
      {
        command: 'npm create vue@latest nome-do-projeto',
        comment: ['Comando oficial do Vue que usa o Vite. Ele fará perguntas interativas.'],
      },
      {
        command: 'cd nome-do-projeto',
      },
      {
        command: 'npm install',
        comment: ['Instala as dependências escolhidas'],
      },
      {
        command: 'npm run dev',
        comment: ['Inicia o servidor de desenvolvimento ultra-rápido do Vite'],
      },
    ],
  },
  {
    id: 4,
    name: 'Tailwind',
    description:
      'Um framework CSS focado em utilitários que é composto por diversas classes. Uso com o Vite:',
    link: 'https://tailwindcss.com',
    descriptionLinks: [{ word: 'CSS', url: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS' }],
    commands: [
      {
        command: 'npm create vite@latest my-project',
      },
      {
        command: 'cd my-project',
      },
      {
        command: 'npm install tailwindcss @tailwindcss/vite',
      },
      {
        command: 'npm run dev',
        comment: ['(após configurar o vite.config.ts)'],
        configFile: {
          label: 'vite.config.ts',
          content: `  import path from 'node:path'
  import { defineConfig } from 'vite'
  import tailwindcss from '@tailwindcss/vite'
  import vue from '@vitejs/plugin-vue'
  
  export default defineConfig({
    plugins: [vue(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  })`,
        },
      },
    ],
  },
]

export function getSkillsByName(name: string) {
  return skills.find((s) => s.name.toLowerCase() === name.toLowerCase())
}

export function renderDescription(skill: Skill): string {
  let text = skill.description
  for (const { word, url, external = true } of skill.descriptionLinks ?? []) {
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : ''
    const anchor = `<a href="${url}"${attrs} class="text-purple-light underline underline-offset-2 hover:text-pink transition-colors">${word}</a>`
    text = text.replace(word, anchor)
  }
  return text
}
