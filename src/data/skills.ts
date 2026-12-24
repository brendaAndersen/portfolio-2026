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
  {
    id: 5,
    name: 'Astro',
    description:
      'É um framework web baseado em JavaScript e construído sobre o Vite, voltado principalmente para o desenvolvimento de sites rápidos e orientados a conteúdo, como blogs, portfólios, documentações e landing pages. O formato nativo .astro mistura HTML, CSS e frontmatter em TypeScript/JavaScript. Utiliza uma arquitetura server-first, renderizando as páginas em HTML no servidor e enviando o mínimo possível de JavaScript ao navegador. Também oferece suporte à Islands Architecture, permitindo adicionar interatividade apenas aos componentes que precisam dela, além de possibilitar a utilização de frameworks como React, Vue e Svelte.',
    link: 'https://astro.build/',
    descriptionLinks: [
      {
        word: 'Vite',
        url: 'https://vite.dev/',
      },
      {
        word: 'server-first',
        url: 'https://docs.astro.build/en/concepts/islands/',
      },
      {
        word: 'Islands Architecture',
        url: 'https://docs.astro.build/en/concepts/islands/',
      },
      {
        word: 'React',
        url: 'https://react.dev/',
      },
      {
        word: 'Vue',
        url: 'https://vuejs.org/',
      },
      {
        word: 'Svelte',
        url: 'https://svelte.dev/',
      },
    ],
    commands: [
      {
        command: 'npm create astro@latest',
        comment: [
          'Cria um novo projeto Astro por meio de um assistente interativo, permitindo escolher o nome do projeto, template, TypeScript e outras configurações.',
        ],
      },
      {
        command: 'cd nome-do-projeto',
      },
      {
        command: 'npm run dev',
        comment: [
          'Inicia o servidor de desenvolvimento do Astro, normalmente disponível em http://localhost:4321/.',
        ],
      },
    ],
  },
    {
    id: 6,
    name: 'Express',
    description:
      'Express é um framework minimalista para Node.js, usado para criar servidores web e APIs REST com rotas e middlewares. Instalação e um servidor básico:',
    link: 'https://expressjs.com/',
    descriptionLinks: [
      { word: 'Node.js', url: 'https://nodejs.org/' },
      { word: 'REST', url: 'https://developer.mozilla.org/pt-BR/docs/Glossary/REST' },
      { word: 'middlewares', url: 'https://expressjs.com/en/guide/using-middleware.html' },
    ],
    commands: [
      {
        command: 'mkdir meu-servidor && cd meu-servidor',
      },
      {
        command: 'npm init -y',
        comment: ['Cria o package.json com valores padrão'],
      },
      {
        command: 'npm install express',
      },
      {
        command: 'node index.js',
        comment: ['Servidor disponível em http://localhost:3000'],
        configFile: {
          label: 'index.js',
          content: `const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.json({ mensagem: 'Olá, Express!' })
})

app.listen(3000)`,
        },
      },
    ],
  },
  {
    id: 7,
    name: 'Python',
    description:
      'Python é uma linguagem de programação de alto nível e sintaxe clara, muito usada em automação, backend, ciência de dados e IA. Recomenda-se isolar cada projeto em um ambiente virtual:',
    link: 'https://www.python.org/',
    descriptionLinks: [
      { word: 'ambiente virtual', url: 'https://docs.python.org/pt-br/3/library/venv.html' },
    ],
    commands: [
      {
        command: 'python3 -m venv .venv',
        comment: ['Cria o ambiente virtual na pasta .venv'],
      },
      {
        command: 'source .venv/bin/activate',
        comment: ['No Windows: .venv\\Scripts\\activate'],
      },
      {
        command: 'pip install requests',
        comment: ['Instala uma biblioteca dentro do ambiente virtual'],
      },
      {
        command: 'python3 main.py',
        configFile: {
          label: 'main.py',
          content: `import requests

resposta = requests.get('https://api.github.com')
print(resposta.status_code)`,
        },
      },
    ],
  },
  {
    id: 8,
    name: 'Java',
    description:
      'Java é uma linguagem de programação orientada a objetos que roda na JVM, muito usada em sistemas corporativos e backend. Compilando e executando um programa com o JDK:',
    link: 'https://dev.java/',
    descriptionLinks: [{ word: 'JDK', url: 'https://openjdk.org/' }],
    commands: [
      {
        command: 'java --version',
        comment: ['Confirma que o JDK está instalado'],
      },
      {
        command: 'javac Main.java',
        comment: ['Compila e gera o arquivo Main.class'],
        configFile: {
          label: 'Main.java',
          content: `public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, Java!");
    }
}`,
        },
      },
      {
        command: 'java Main',
      },
    ],
  },
  {
    id: 9,
    name: 'SpringBoot',
    description:
      'Spring Boot é um framework Java que simplifica a criação de aplicações Spring, com configuração automática e servidor web embutido. O projeto pode ser gerado pelo Spring Initializr:',
    link: 'https://spring.io/projects/spring-boot',
    descriptionLinks: [{ word: 'Spring Initializr', url: 'https://start.spring.io/' }],
    commands: [
      {
        command:
          'curl https://start.spring.io/starter.zip -d dependencies=web -d name=demo -o demo.zip',
        comment: ['Baixa um projeto Maven com a dependência Spring Web'],
      },
      {
        command: 'unzip demo.zip -d demo && cd demo',
      },
      {
        command: './mvnw spring-boot:run',
        comment: ['Inicia a aplicação, por padrão em http://localhost:8080'],
      },
    ],
  },
  {
    id: 10,
    name: 'C',
    description:
      'C é uma linguagem de programação compilada de baixo nível, base de sistemas operacionais e de softwares embarcados. Para compilar, use um compilador como o GCC:',
    link: 'https://en.cppreference.com/w/c',
    descriptionLinks: [{ word: 'GCC', url: 'https://gcc.gnu.org/' }],
    commands: [
      {
        command: 'gcc main.c -o main',
        comment: ['Compila o código-fonte e gera o executável'],
        configFile: {
          label: 'main.c',
          content: `#include <stdio.h>

int main(void) {
    printf("Olá, C!\\n");
    return 0;
}`,
        },
      },
      {
        command: './main',
      },
    ],
  },
  {
    id: 11,
    name: 'C++',
    description:
      'C++ é uma extensão do C com orientação a objetos e programação genérica, usada em jogos, sistemas e aplicações de alto desempenho. Compilando com o g++:',
    link: 'https://isocpp.org/',
    descriptionLinks: [{ word: 'g++', url: 'https://gcc.gnu.org/' }],
    commands: [
      {
        command: 'g++ -std=c++20 main.cpp -o main',
        comment: ['Compila usando o padrão C++20'],
        configFile: {
          label: 'main.cpp',
          content: `#include <iostream>

int main() {
    std::cout << "Olá, C++!" << std::endl;
    return 0;
}`,
        },
      },
      {
        command: './main',
      },
    ],
  },
  {
    id: 12,
    name: 'C#',
    description:
      'C# é uma linguagem orientada a objetos da Microsoft, executada na plataforma .NET e usada em APIs, aplicações desktop e jogos com Unity. Criando um projeto de console com a CLI do .NET:',
    link: 'https://learn.microsoft.com/pt-br/dotnet/csharp/',
    descriptionLinks: [
      { word: '.NET', url: 'https://dotnet.microsoft.com/pt-br/' },
      { word: 'Unity', url: 'https://unity.com/' },
    ],
    commands: [
      {
        command: 'dotnet new console -n MeuProjeto',
        comment: ['Cria um projeto de console'],
      },
      {
        command: 'cd MeuProjeto',
      },
      {
        command: 'dotnet run',
        comment: ['Compila e executa o projeto'],
      },
    ],
  },
  {
    id: 13,
    name: 'PHP',
    description:
      'PHP é uma linguagem de script de uso geral muito usada no desenvolvimento web, base de frameworks como o Laravel. A própria linguagem traz um servidor embutido para testes locais:',
    link: 'https://www.php.net/',
    descriptionLinks: [
      { word: 'Laravel', url: 'https://laravel.com/' },
      {
        word: 'servidor embutido',
        url: 'https://www.php.net/manual/pt_BR/features.commandline.webserver.php',
      },
    ],
    commands: [
      {
        command: 'php -v',
        comment: ['Confirma a versão instalada'],
      },
      {
        command: 'php -S localhost:8000',
        comment: ['Serve os arquivos da pasta atual em http://localhost:8000'],
        configFile: {
          label: 'index.php',
          content: `<?php

$nome = 'Mundo';
echo "Olá, {$nome}!";`,
        },
      },
    ],
  },
  {
    id: 14,
    name: 'Prisma ORM',
    description:
      'Prisma ORM é um ORM para Node.js e TypeScript que usa um schema declarativo para modelar o banco de dados, gerar um cliente tipado e executar migrações. Configuração inicial com SQLite:',
    link: 'https://www.prisma.io/',
    descriptionLinks: [
      { word: 'ORM', url: 'https://pt.wikipedia.org/wiki/Mapeamento_objeto-relacional' },
      { word: 'migrações', url: 'https://www.prisma.io/docs/orm/prisma-migrate' },
    ],
    commands: [
      {
        command: 'npm install prisma --save-dev',
      },
      {
        command: 'npx prisma init --datasource-provider sqlite',
        comment: ['Cria a pasta prisma com o schema e configura o banco'],
      },
      {
        command: 'npx prisma migrate dev --name init',
        comment: [
          'Cria e aplica a primeira migração depois de você definir os models no schema.prisma',
        ],
      },
      {
        command: 'npx prisma studio',
        comment: ['Abre uma interface web para visualizar e editar os dados'],
      },
    ],
  },
  {
    id: 15,
    name: 'Fastify',
    description:
      'Fastify é um framework web para Node.js focado em alto desempenho e baixo overhead, com sistema de plugins e validação por JSON Schema. Um servidor básico:',
    link: 'https://fastify.dev/',
    descriptionLinks: [{ word: 'JSON Schema', url: 'https://json-schema.org/' }],
    commands: [
      {
        command: 'npm init -y',
      },
      {
        command: 'npm install fastify',
      },
      {
        command: 'node server.js',
        comment: ['Servidor disponível em http://localhost:3000'],
        configFile: {
          label: 'server.js',
          content: `const fastify = require('fastify')({ logger: true })

fastify.get('/', async () => {
  return { mensagem: 'Olá, Fastify!' }
})

fastify.listen({ port: 3000 })`,
        },
      },
    ],
  },
  {
    id: 16,
    name: 'Zabbix',
    description:
      'Zabbix é uma plataforma open source de monitoramento de redes, servidores e aplicações, com coleta de métricas, alertas e dashboards. Uma forma rápida de testar é usando o repositório oficial com Docker:',
    link: 'https://www.zabbix.com/',
    descriptionLinks: [{ word: 'Docker', url: 'https://www.docker.com/' }],
    commands: [
      {
        command: 'git clone https://github.com/zabbix/zabbix-docker.git',
      },
      {
        command: 'cd zabbix-docker',
      },
      {
        command: 'docker compose -f <arquivo-compose>.yaml up -d',
        comment: [
          'Escolha o arquivo compose conforme o banco de dados desejado (veja o README do repositório) e acesse a interface web pela porta publicada',
        ],
      },
    ],
  },
  {
    id: 17,
    name: 'Docker',
    description:
      'Docker é uma plataforma para empacotar aplicações e suas dependências em containers, garantindo o mesmo ambiente em desenvolvimento e produção. Um Dockerfile simples para uma aplicação Node.js:',
    link: 'https://www.docker.com/',
    descriptionLinks: [
      { word: 'containers', url: 'https://docs.docker.com/get-started/docker-overview/' },
      { word: 'Dockerfile', url: 'https://docs.docker.com/reference/dockerfile/' },
    ],
    commands: [
      {
        command: 'docker build -t minha-app .',
        comment: ['Constrói a imagem a partir do Dockerfile da pasta atual'],
        configFile: {
          label: 'Dockerfile',
          content: `FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
USER node
CMD ["node", "server.js"]`,
        },
      },
      {
        command: 'docker run -p 3000:3000 minha-app',
        comment: ['Executa o container publicando a porta 3000'],
      },
      {
        command: 'docker ps',
        comment: ['Lista os containers em execução'],
      },
    ],
  },
  {
    id: 18,
    name: 'Linux',
    description:
      'Linux é um kernel de sistema operacional de código aberto, base de distribuições como Ubuntu, Debian e Fedora, e predominante em servidores. Alguns comandos essenciais no terminal:',
    link: 'https://www.kernel.org/',
    descriptionLinks: [
      { word: 'kernel', url: 'https://www.kernel.org/' },
      { word: 'distribuições', url: 'https://distrowatch.com/' },
    ],
    commands: [
      {
        command: 'cat /etc/os-release',
        comment: ['Mostra qual distribuição e versão estão em uso'],
      },
      {
        command: 'ls -la',
        comment: ['Lista arquivos com permissões, dono e arquivos ocultos'],
      },
      {
        command: 'sudo apt update && sudo apt upgrade',
        comment: ['Atualiza os pacotes em distribuições baseadas em Debian/Ubuntu'],
      },
      {
        command: 'journalctl -u ssh -p err -b',
        comment: ['Mostra os erros do serviço ssh desde o último boot'],
      },
    ],
  },
  {
    id: 19,
    name: 'React',
    description:
      'React é uma biblioteca JavaScript para construir interfaces com componentes reutilizáveis. Para uma SPA, pode-se usar o Vite com o template de TypeScript:',
    link: 'https://react.dev/',
    descriptionLinks: [
      { word: 'SPA', url: 'https://www.iugu.com/blog/single-page-applications' },
      { word: 'Vite', url: 'https://vite.dev/' },
    ],
    commands: [
      {
        command: 'npm create vite@latest nome-do-projeto -- --template react-ts',
      },
      {
        command: 'cd nome-do-projeto',
      },
      {
        command: 'npm install',
        comment: ['Instala as dependências do projeto'],
      },
      {
        command: 'npm run dev',
        comment: ['Inicia o servidor de desenvolvimento do Vite'],
      },
    ],
  },
  {
    id: 20,
    name: 'Inertia.js',
    description:
      'Inertia.js permite criar SPAs modernas com Vue, React ou Svelte usando o roteamento e os controllers do backend, sem precisar de uma API separada. É muito usado com o Laravel, por meio dos starter kits:',
    link: 'https://inertiajs.com/',
    descriptionLinks: [
      { word: 'starter kits', url: 'https://laravel.com/docs/13.x/starter-kits' },
    ],
    commands: [
      {
        command: 'composer global require laravel/installer',
        comment: ['Instala o instalador do Laravel'],
      },
      {
        command: 'laravel new nome-do-projeto',
        comment: ['Escolha um starter kit com Vue ou React, que usam o Inertia'],
      },
      {
        command: 'cd nome-do-projeto',
      },
      {
        command: 'composer run dev',
        comment: ['Inicia o servidor do Laravel, a fila e o Vite ao mesmo tempo'],
      },
    ],
  },
  {
    id: 21,
    name: 'TypeScript',
    description:
      'TypeScript é um superset do JavaScript que adiciona tipagem estática, detectando erros antes da execução. O código é compilado para JavaScript:',
    link: 'https://www.typescriptlang.org/',
    descriptionLinks: [
      { word: 'JavaScript', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript' },
    ],
    commands: [
      {
        command: 'npm install -D typescript',
      },
      {
        command: 'npx tsc --init',
        comment: ['Gera o arquivo tsconfig.json'],
      },
      {
        command: 'npx tsc',
        comment: ['Compila os arquivos .ts para .js'],
        configFile: {
          label: 'index.ts',
          content: `function saudacao(nome: string): string {
  return 'Olá, ' + nome + '!'
}

console.log(saudacao('TypeScript'))`,
        },
      },
      {
        command: 'node index.js',
      },
    ],
  },
  {
    id: 22,
    name: 'MySQL',
    description:
      'MySQL é um sistema de gerenciamento de banco de dados relacional open source, muito usado em aplicações web. Rodando uma instância local com Docker:',
    link: 'https://www.mysql.com/',
    descriptionLinks: [
      { word: 'relacional', url: 'https://pt.wikipedia.org/wiki/Banco_de_dados_relacional' },
    ],
    commands: [
      {
        command:
          'docker run --name mysql -e MYSQL_ROOT_PASSWORD=senha -p 3306:3306 -d mysql:8.4',
        comment: ['Troque "senha" por uma senha forte'],
      },
      {
        command: 'docker exec -it mysql mysql -u root -p',
        comment: ['Abre o cliente de linha de comando do MySQL'],
      },
      {
        command: 'CREATE DATABASE app;',
        comment: ['Comando SQL executado dentro do cliente'],
      },
    ],
  },
  {
    id: 23,
    name: 'PostgreSQL',
    description:
      'PostgreSQL é um banco de dados relacional open source conhecido pela robustez, pela aderência ao padrão SQL e por recursos avançados como JSONB e extensões. Rodando uma instância local com Docker:',
    link: 'https://www.postgresql.org/',
    descriptionLinks: [
      { word: 'SQL', url: 'https://pt.wikipedia.org/wiki/SQL' },
      { word: 'JSONB', url: 'https://www.postgresql.org/docs/current/datatype-json.html' },
    ],
    commands: [
      {
        command:
          'docker run --name postgres -e POSTGRES_PASSWORD=senha -p 5432:5432 -d postgres:17',
        comment: ['Troque "senha" por uma senha forte'],
      },
      {
        command: 'docker exec -it postgres psql -U postgres',
        comment: ['Abre o cliente psql'],
      },
      {
        command: 'CREATE DATABASE app;',
        comment: ['Comando SQL executado dentro do psql'],
      },
    ],
  },
  {
    id: 24,
    name: 'SQLite',
    description:
      'SQLite é um banco de dados relacional embutido, que guarda tudo em um único arquivo e dispensa um servidor separado. Ótimo para protótipos, aplicativos locais e testes:',
    link: 'https://www.sqlite.org/',
    descriptionLinks: [],
    commands: [
      {
        command: 'sqlite3 app.db',
        comment: ['Abre (ou cria) o arquivo do banco de dados'],
      },
      {
        command: 'CREATE TABLE usuarios (id INTEGER PRIMARY KEY, nome TEXT);',
        comment: ['Comando SQL executado dentro do cliente'],
      },
      {
        command: '.tables',
        comment: ['Lista as tabelas do banco'],
      },
      {
        command: '.quit',
      },
    ],
  },
  {
    id: 25,
    name: 'Redis',
    description:
      'Redis é um banco de dados em memória do tipo chave-valor, usado para cache, filas, sessões e dados em tempo real. Rodando com Docker e acessando pelo redis-cli:',
    link: 'https://redis.io/',
    descriptionLinks: [
      { word: 'chave-valor', url: 'https://redis.io/docs/latest/develop/data-types/' },
    ],
    commands: [
      {
        command: 'docker run -d --name redis -p 6379:6379 redis',
      },
      {
        command: 'docker exec -it redis redis-cli',
        comment: ['Abre o cliente de linha de comando do Redis'],
      },
      {
        command: 'SET nome "Mundo"',
        comment: ['Comando executado dentro do redis-cli'],
      },
      {
        command: 'GET nome',
        comment: ['Retorna "Mundo"'],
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
