<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { posts, categoryLabels, postSources } from '@/data/posts'
import LogContent from '@/components/LogContent.vue'

const route = useRoute()

const post = computed(() => posts.find((item) => item.slug === route.params.slug))

const sources = computed(() => (post.value ? (postSources[post.value.slug] ?? []) : []))

const backQuery = computed<Record<string, string>>(() => {
  const query: Record<string, string> = {}

  if (typeof route.query.category === 'string' && route.query.category) {
    query.category = route.query.category
  }
  if (typeof route.query.page === 'string' && route.query.page) {
    query.page = route.query.page
  }

  return query
})

const backToListLocation = computed(() => ({
  path: '/var/log',
  query: backQuery.value,
}))

const relatedPosts = computed(() => {
  if (!post.value) return []
  const others = posts.filter((item) => item.slug !== post.value?.slug)
  const sameCategory = others.filter((item) => item.category === post.value?.category)
  const rest = others.filter((item) => item.category !== post.value?.category)
  return [...sameCategory, ...rest].slice(0, 2)
})
</script>

<template>
  <main class="min-h-screen bg-bg-darker pt-28 pb-20 text-white">
    <section class="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 animate-fade-in">
      <RouterLink
        :to="backToListLocation"
        class="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-purple-light hover:text-white transition-colors mb-8"
      >
        ← cd /var/log
      </RouterLink>

      <article
        v-if="post"
        class="rounded-2xl border border-purple-light/20 bg-white/[0.02] p-6 sm:p-10 backdrop-blur-sm"
      >
        <header class="pb-2 mb-6">
          <p class="font-mono text-xs text-purple-light/60 mb-3">
            CAT /var/log/{{ post.slug }}.md // {{ post.status }}
          </p>

          <h1
            class="text-2xl text-center sm:text-4xl font-bold font-orbitron mb-4 bg-linear-to-r from-white via-purple-light to-pink bg-clip-text text-transparent"
          >
            {{ post.title }}
          </h1>

          <div class="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
            <span class="rounded border border-purple-light/30 bg-purple/20 px-2.5 py-0.5 text-purple-light">
              #{{ categoryLabels[post.category] }}
            </span>

            <span class="text-slate-500">{{ post.status }}</span>
            <span>•</span>
            <span>{{ post.date }}</span>
          </div>
        </header>

        <div class="text-justify text-sm sm:text-base leading-relaxed">
          <LogContent :blocks="post.content" />
        </div>

        <section v-if="sources.length" class="mt-10 pt-6 border-t border-purple-light/15">
          <h2 class="font-mono text-xs uppercase tracking-widest text-purple-light/70 mb-4">
            &gt; cat /var/log/sources
          </h2>
          <ul class="space-y-2">
            <li v-for="source in sources" :key="source.url" class="font-mono text-xs sm:text-sm">
              <a
                :href="source.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-slate-400 hover:text-purple-light transition-colors break-words"
              >
                <span class="text-pink">→</span> {{ source.title }}
              </a>
            </li>
          </ul>
        </section>

        <footer v-if="post.tags.length" class="mt-10 pt-6 border-t border-purple-light/15 flex flex-wrap gap-2">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="font-mono text-xs rounded-md border border-purple-light/20 bg-white/[0.03] px-2.5 py-1 text-slate-400"
          >
            --tag={{ tag }}
          </span>
        </footer>
      </article>

      <div
        v-else
        class="rounded-2xl border border-purple-light/20 bg-white/[0.02] p-10 text-center"
      >
        <p class="font-mono text-xs text-pink mb-2">ENOENT // LOG_NAO_ENCONTRADO</p>
        <h1 class="text-2xl font-orbitron font-bold mb-4">Registro inexistente</h1>
        <RouterLink
          :to="backToListLocation"
          class="inline-flex items-center gap-2 rounded-lg border border-purple-light/40 bg-purple/20 px-5 py-2.5 font-mono text-xs text-purple-light hover:text-white"
        >
          Voltar para /var/log
        </RouterLink>
      </div>

      <section v-if="relatedPosts.length" class="mt-12">
        <h2 class="font-mono text-xs uppercase tracking-widest text-purple-light/70 mb-4">
          &gt; grep -r "{{ post?.category }}" /var/log
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <RouterLink
            v-for="item in relatedPosts"
            :key="item.slug"
            :to="{ name: 'log-detail', params: { slug: item.slug }, query: backQuery }"
            class="rounded-xl border border-purple-light/20 bg-white/[0.02] p-4 hover:border-purple-light/60 transition-all"
          >
            <p class="font-mono text-[11px] text-slate-500 mb-1">{{ item.date }}</p>
            <p class="font-orbitron text-sm font-semibold text-white">{{ item.title }}</p>
          </RouterLink>
        </div>
      </section>
    </section>
  </main>
</template>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}
</style>