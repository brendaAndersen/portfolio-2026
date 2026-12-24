<script setup lang="ts">
import ConfigEar from '@/components/ConfigEar.vue'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getSkillsByName, renderDescription } from '@/data/skills'
import InteractiveGrid from '@/components/InteractiveGrid.vue'

const route = useRoute()
const skill = computed(() => getSkillsByName(String(route.params.name)))
const descriptionHtml = computed(() => (skill.value ? renderDescription(skill.value) : ''))

const hasConfigFiles = computed(() => skill.value?.commands?.some((cmd) => cmd.configFile) ?? false)
</script>

<template>
  <main class="relative min-h-screen overflow-hidden bg-bg-darker pt-28 text-white">
    <InteractiveGrid class="absolute inset-0 z-0" />
    <section v-if="skill" class="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <RouterLink
        to="/#skills"
        class="mb-8 inline-flex items-center gap-2 text-sm font-medium text-purple-light/60 transition-all duration-300 hover:text-purple-light hover:gap-3"
      >
        <span class="text-base">←</span> ~/skills
      </RouterLink>

      <div
        class="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]"
      >
        <div>
          <a
            :href="skill.link"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-block transition-transform duration-300 hover:scale-[1.02]"
          >
            <h1
              class="text-4xl font-bold font-orbitron md:text-5xl bg-linear-to-r from-white via-purple-light to-pink bg-clip-text text-transparent"
            >
              {{ skill.name }}
            </h1>
          </a>

          <p
            class="mt-5 max-w-2xl text-base leading-7 text-slate-400 md:text-lg border-l-2 border-purple-light/30 pl-4 text-justify"
            v-html="descriptionHtml"
          />

          <div
            v-if="skill.commands?.length"
            class="mt-8 overflow-hidden rounded-t-xl border border-purple-light/20 bg-[#0b1020] shadow-[0_0_35px_rgba(125,72,201,0.15)] relative z-20"
            :class="hasConfigFiles ? 'rounded-b-none' : 'rounded-b-xl'"
          >
            <div class="flex items-center gap-2 border-b border-white/10 bg-black/40 px-4 py-3">
              <span class="h-2.5 w-2.5 rounded-full bg-red-500"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-yellow-500"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-green-500"></span>
            </div>

            <div class="space-y-4 p-4 font-mono text-sm text-slate-300">
              <div
                v-for="(cmd, index) in skill.commands"
                :key="`${cmd.command}-${index}`"
                class="space-y-1"
              >
                <div class="flex items-start gap-2">
                  <span class="text-purple-light">$</span>
                  <span class="break-all">{{ cmd.command }}</span>
                </div>
                <div v-if="cmd.comment?.length" class="ml-4 space-y-1">
                  <div
                    v-for="(line, lineIndex) in cmd.comment"
                    :key="`${cmd.command}-${lineIndex}`"
                  >
                    <span class="text-emerald-400">{{ line }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="hasConfigFiles" class="-mt-[1px] flex flex-wrap gap-2 items-start">
        <template v-for="(cmd, index) in skill.commands" :key="`ear-${index}`">
          <ConfigEar
            v-if="cmd.configFile"
            :label="cmd.configFile?.label"
            :content="cmd.configFile?.content"
          />
        </template>
      </div>
    </section>

    <section v-else class="relative z-10 min-h-screen flex items-center justify-center">
      <div class="mx-auto w-full max-w-2xl px-4 pb-20 sm:px-6 lg:px-8 text-center">
        <p class="font-mono text-purple-light/50 mb-4 text-sm">ERROR_404 // SKILL NÃO ENCONTRADA</p>
        <h1 class="text-3xl font-bold font-orbitron mb-4">Skill não encontrada</h1>
        <p class="text-slate-400 mb-8">Esta skill ainda está em desenvolvimento, volte depois!</p>
        <RouterLink
          to="/#skills"
          class="inline-flex items-center gap-2 rounded-lg border border-purple-light/40 bg-purple/20 px-6 py-3 text-sm font-semibold text-purple-light font-mono transition-all duration-300 hover:border-purple-light hover:text-white hover:shadow-[0_0_20px_rgba(125,72,201,0.3)]"
        >
          ← ~/skills
        </RouterLink>
      </div>
    </section>
  </main>
</template>
