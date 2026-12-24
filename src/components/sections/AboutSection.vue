<template>
  <section class="relative w-full pt-18 bg-bg-darker overflow-hidden" id="hero">
    <span id="about" class="absolute top-0" aria-hidden="true" />

    <img
      src="@/assets/background.png"
      alt=""
      class="absolute inset-0 w-full h-full object-cover object-center"
    />

    <div class="absolute inset-0 bg-bg-darker/40" />
    <div
      class="relative z-10 container min-h-200 grid grid-cols-1 lg:grid-cols-[1fr_1fr] items-center gap-10 lg:gap-14 py-20"
    >
      <div class="flex flex-col items-center md:items-start gap-5 text-center md:text-left">
        <p
          class="-mt-6 md:mt-0 font-mono text-xs sm:text-sm text-purple-light/70 tracking-wider animate-slideRight"
        >
          root@portfolio:~$ <span class="text-pink">whoami</span>
        </p>

        <h1
          class="bg-gradient-to-r from-purple via-pink-400 to-fuchsia-900 bg-clip-text text-transparent text-4xl md:text-5xl font-bold font-orbitron animate-typewriter overflow-hidden whitespace-nowrap border-r-2 border-purple-light w-fit max-w-full"
        >
          {{ text }}
        </h1>

        <small class="text-slate-300 text-[20px] font-bold font-mono block animate-slideRight">
          Fullstack Developer
        </small>

        <p
          class="max-w-xl text-justify text-sm sm:text-base leading-relaxed text-slate-300 animate-slideRight"
        >
          Construo aplicações completas, do banco de dados à interface, com foco em código limpo,
          performance e boa experiência de uso. Aqui também compartilho o que estudo sobre Linux,
          segurança da informação, inteligência artificial e astrofísica.
        </p>

        <ul
          class="flex flex-wrap justify-center md:justify-start gap-2 animate-slideRight"
          aria-label="Tecnologias"
        >
          <li
            v-for="tech in techs"
            :key="tech"
            class="rounded-md border border-purple-light/30 bg-purple/15 px-3 py-1 font-mono text-xs text-purple-light backdrop-blur-sm"
          >
            {{ tech }}
          </li>
        </ul>

        <div class="mt-2 flex flex-wrap justify-center md:justify-start gap-3 animate-slideRight">
          <button
            @click="modalOpen = true"
            class="px-6 py-2 bg-transparent text-pink border border-pink/50 rounded-lg transition-all duration-300 hover:border-pink hover:shadow-[0_0_15px_rgba(213,74,213,0.5)] hover:text-white cursor-pointer"
          >
            ~$ ping dev
          </button>

          <RouterLink
            to="/var/log"
            class="px-6 py-2 rounded-lg border border-purple-light/40 bg-purple/20 font-mono text-purple-light transition-all duration-300 hover:border-purple-light hover:text-white hover:shadow-[0_0_15px_rgba(125,72,201,0.4)]"
          >
            cat /var/log
          </RouterLink>
        </div>
      </div>

      <div class="flex justify-center">
        <img
          src="@/assets/gif.gif"
          alt=""
          class="w-full max-w-xl rounded-lg object-cover shadow-2xl shadow-purple-dark/20 animate-click-start transition-all duration-500 ease-out hover:scale-105 hover:cursor-pointer active:animate-click-combo active:duration-100"
        />
      </div>
    </div>

    <ContactModal
      :is-open="modalOpen"
      phone="51984981330"
      message="Olá! Vim pelo seu portfolio"
      @close="modalOpen = false"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ContactModal from './ContactSection.vue'
const techs = ['']
const modalOpen = ref(false)
const text = 'Brenda Andersen'
</script>
