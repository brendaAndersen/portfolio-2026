<script setup lang="ts">
import { ref } from 'vue'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

const props = defineProps<{
  label?: string
  content?: string
}>()

const open = ref(false)
</script>

<template>
  <Collapsible v-model:open="open" class="w-[min(90vw,420px)]">
    <CollapsibleTrigger as-child>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-md border border-purple-light/30 bg-purple/10 px-3 py-1 text-[11px] font-mono text-purple-light/80 transition-colors hover:border-purple-light/60 hover:bg-purple/20 hover:text-purple-light cursor-pointer"
      >
        <span>{{ label }}</span>
        <span
          class="text-[9px] transition-transform duration-200"
          :class="open ? 'rotate-180' : ''"
        >
          ▾
        </span>
      </button>
    </CollapsibleTrigger>

    <CollapsibleContent
      class="mt-2 w-full overflow-hidden rounded-lg border border-purple-light/30 bg-bg-secondary shadow-[0_10px_30px_rgba(125,72,201,0.2)] data-[state=closed]:animate-collapse-up data-[state=open]:animate-collapse-down"
    >
      <div class="flex items-center justify-between border-b border-purple-light/20 px-3 py-2">
        <span class="font-mono text-xs text-purple-light">{{ label }}</span>
      </div>
      <pre
        class="max-h-80 overflow-auto p-3 text-[11px] leading-5 text-slate-300"
      ><code>{{ content }}</code></pre>
    </CollapsibleContent>
  </Collapsible>
</template>
