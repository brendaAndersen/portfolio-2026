<script setup lang="ts">
import { ref } from 'vue'
import type { ContentBlock } from '@/data/posts'

defineProps<{ blocks: ContentBlock[] }>()

const copied = ref<number | null>(null)

async function copy(code: string, index: number) {
  try {
    await navigator.clipboard.writeText(code)
    copied.value = index
    setTimeout(() => {
      if (copied.value === index) copied.value = null
    }, 1500)
  } catch {
    /* clipboard indisponível */
  }
}
</script>

<template>
  <div class="space-y-5">
    <template v-for="(block, i) in blocks" :key="i">
      <p v-if="typeof block === 'string'" class="text-slate-300 leading-relaxed">
        {{ block }}
      </p>

      <div
        v-else-if="block.type === 'code'"
        class="overflow-hidden rounded-xl border border-purple-light/20 bg-[#0b1020] shadow-[0_0_35px_rgba(125,72,201,0.15)]"
      >
        <div class="flex items-center gap-2 border-b border-white/10 bg-black/40 px-4 py-3">
          <span class="h-2.5 w-2.5 rounded-full bg-red-500"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-yellow-500"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-green-500"></span>
          <span v-if="block.title || block.lang" class="ml-2 font-mono text-xs text-slate-500">
            {{ block.title ?? block.lang }}
          </span>
          <button
            type="button"
            class="ml-auto cursor-pointer font-mono text-xs text-slate-400 transition-colors hover:text-white"
            @click="copy(block.code, i)"
          >
            {{ copied === i ? 'copiado!' : 'copiar' }}
          </button>
        </div>
        <pre
          class="overflow-x-auto p-4 text-left font-mono text-sm leading-relaxed text-slate-300"
        ><code>{{ block.code }}</code></pre>
      </div>

      <component
        :is="block.ordered ? 'ol' : 'ul'"
        v-else-if="block.type === 'list'"
        class="space-y-2 pl-6 text-slate-300 leading-relaxed marker:text-pink"
        :class="block.ordered ? 'list-decimal' : 'list-disc'"
      >
        <li v-for="(item, j) in block.items" :key="j">{{ item }}</li>
      </component>
    </template>
  </div>
</template>