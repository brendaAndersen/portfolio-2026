<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { posts, categoryLabels, categoryGroups, type PostCategory } from '@/data/posts'

type CategoryFilter = string // 'all' | id de grupo | PostCategory

interface NavNode { id: string; label: string; count: number; children: NavNode[] }
interface NavRow extends NavNode { depth: 0 | 1; open: boolean }

const route = useRoute()
const router = useRouter()

const validFilters = new Set<string>([
  'all',
  ...Object.keys(categoryLabels),
  ...categoryGroups.map((g) => g.id),
])

function parseCategory(value: unknown): CategoryFilter {
  return typeof value === 'string' && validFilters.has(value) ? value : 'all'
}

function parsePage(value: unknown): number {
  return Math.max(1, Number.parseInt(String(value ?? '1'), 10) || 1)
}

const selectedCategory = ref<CategoryFilter>(parseCategory(route.query.category))
const currentPage = ref(parsePage(route.query.page))
const postsPerPage = 4

const nav = computed<NavNode[]>(() => {
  const counts: Record<string, number> = {}
  for (const p of posts) counts[p.category] = (counts[p.category] ?? 0) + 1

  const leaf = (id: PostCategory): NavNode => ({
    id,
    label: categoryLabels[id] ?? id,
    count: counts[id] ?? 0,
    children: [],
  })

  const grouped = new Set<PostCategory>(categoryGroups.flatMap((g) => g.children))

  const groups = categoryGroups
    .map((g) => {
      const children = g.children
        .filter((id) => id in categoryLabels && counts[id])
        .map(leaf)
      return {
        id: g.id,
        label: g.label,
        count: children.reduce((sum, c) => sum + c.count, 0),
        children,
      }
    })
    .filter((g) => g.count > 0)

  const loose = (Object.keys(categoryLabels) as PostCategory[])
    .filter((id) => counts[id] && !grouped.has(id))
    .map(leaf)

  return [{ id: 'all', label: 'all_logs', count: posts.length, children: [] }, ...groups, ...loose]
})



// lista achatada: filhos só aparecem quando o grupo está aberto/selecionado
const navRows = computed<NavRow[]>(() =>
  nav.value.flatMap((node) => {
    const open =
      selectedCategory.value === node.id ||
      node.children.some((c) => c.id === selectedCategory.value)
    const kids = open ? node.children.map((c): NavRow => ({ ...c, depth: 1, open: false })) : []
    return [{ ...node, depth: 0, open } as NavRow, ...kids]
  }),
)

function prefix(row: NavRow) {
  if (row.children.length) return row.open ? '▾' : '▸'
  return row.depth ? '└' : './'
}

const filteredPosts = computed(() => {
  const sel = selectedCategory.value
  if (sel === 'all') return posts
  const group = categoryGroups.find((g) => g.id === sel)
  const allowed: string[] = group ? group.children : [sel]
  return posts.filter((post) => allowed.includes(post.category))
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredPosts.value.length / postsPerPage)))

const visiblePages = computed<(number | '…')[]>(() => {
  const total = totalPages.value
  const current = Math.min(currentPage.value, total)

  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  if (current <= 4) return [1, 2, 3, 4, 5, '…', total]
  if (current >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total]
  return [1, '…', current - 1, current, current + 1, '…', total]
})
const paginatedPosts = computed(() => {
  const safePage = Math.min(currentPage.value, totalPages.value)
  const start = (safePage - 1) * postsPerPage
  return filteredPosts.value.slice(start, start + postsPerPage)
})

// postQuery, syncQuery, selectCategory, goToPage e o watch ficam iguais,
// só trocando o tipo do parâmetro: selectCategory(categoryId: CategoryFilter)

const postQuery = computed<Record<string, string>>(() => {
  const q: Record<string, string> = {}
  if (selectedCategory.value !== 'all') {
    q.category = selectedCategory.value
  }
  if (currentPage.value > 1) {
    q.page = String(currentPage.value)
  }
  return q
})

function syncQuery() {
  router.replace({ path: '/var/log', query: postQuery.value })
}

function selectCategory(categoryId: CategoryFilter) {
  selectedCategory.value = categoryId
  currentPage.value = 1
  syncQuery()
}

function goToPage(page: number) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    syncQuery()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

watch(
  () => route.query,
  (q) => {
    selectedCategory.value = parseCategory(q.category)
    currentPage.value = Math.min(parsePage(q.page), totalPages.value)
  },
)
</script>

<template>
  <main class="min-h-screen bg-bg-darker pt-24 sm:pt-28 pb-20 text-white overflow-x-clip">
    <section class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 animate-fade-in">
      <header class="border-b border-purple-light/20 pb-6 sm:pb-8 mb-8">
        <p class="font-mono text-purple-light/60 mb-2 sm:mb-3 text-[11px] sm:text-sm tracking-wider break-all">
          ROOT@SYSTEM // /var/log/transmissoes
        </p>
        <h1
          class="text-4xl sm:text-5xl font-bold font-orbitron leading-[1.15] pb-1 mb-3 sm:mb-4 bg-linear-to-r from-white via-purple-light to-pink bg-clip-text text-transparent"
        >
          Syslog
        </h1>
        <p class="text-slate-400 max-w-2xl text-sm sm:text-base leading-relaxed">
          Registros de bordo, experimentos em código, observações do cosmos e arquitetura de sistemas.
        </p>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">
        <aside class="lg:col-span-4 xl:col-span-3">

          <div
            class="lg:sticky lg:top-28 rounded-xl border border-purple-light/20 bg-white/[0.02] p-4 sm:p-5 backdrop-blur-sm"
          >
            <div class="flex items-center justify-between gap-2 mb-3 sm:mb-4">
              <p class="font-mono text-xs text-purple-light/60 uppercase tracking-widest">
                <span class="text-pink/80 mr-1">&gt;</span>ls /categorias
              </p>
              <span class="font-mono text-[11px] text-slate-500 lg:hidden">
                {{ filteredPosts.length }} {{ filteredPosts.length === 1 ? 'log' : 'logs' }}
              </span>
            </div>

            <nav
              class="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-2"
              aria-label="Categorias do blog"
            >
              <button
                v-for="row in navRows"
                :key="row.id"
                type="button"
                :aria-pressed="selectedCategory === row.id"
                @click="selectCategory(row.id)"
                class="group flex items-start justify-between gap-2 rounded-lg border px-3 py-2.5 text-left font-mono text-xs sm:text-sm transition-all duration-300 cursor-pointer min-w-0"
                :class="[
                  row.label.length > 16 ? 'col-span-2 sm:col-span-1' : '',
                  row.depth ? 'lg:ml-4' : '',
                  selectedCategory === row.id
                    ? 'border-purple-light bg-purple/25 text-white shadow-[0_0_15px_rgba(125,72,201,0.25)]'
                    : 'border-white/[0.06] bg-white/[0.02] text-slate-400 hover:border-purple-light/40 hover:text-purple-light',
                ]"
              >
                <span class="flex items-start gap-1.5 min-w-0">
                  <span
                    class="shrink-0 transition-opacity"
                    :class="selectedCategory === row.id || row.open ? 'opacity-100 text-pink' : 'opacity-40 group-hover:opacity-100'"
                  >
                    {{ prefix(row) }}
                  </span>
                  <span class="break-words leading-snug">{{ row.label }}</span>
                </span>
                <span
                  class="shrink-0 rounded px-1.5 py-0.5 text-[11px]"
                  :class="selectedCategory === row.id ? 'bg-purple-light/20 text-purple-light' : 'bg-white/5 text-slate-500'"
                >
                  {{ row.count }}
                </span>
              </button>
            </nav>

            <div class="mt-6 pt-5 border-t border-purple-light/10 hidden lg:block">
              <p class="font-mono text-[11px] text-slate-500 flex items-center gap-2">
                <span class="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse"></span>
                <span class="whitespace-nowrap">
                  {{ filteredPosts.length }}
                  {{ filteredPosts.length === 1 ? 'registro encontrado' : 'registros encontrados' }}
                </span>
              </p>
            </div>
          </div>
        </aside>

        <div class="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
          <article
            v-for="post in paginatedPosts"
            :key="post.id"
            class="group relative rounded-xl border border-purple-light/20 bg-white/[0.02] p-6 transition-all duration-300 hover:border-purple-light/60 hover:bg-purple/5 hover:shadow-[0_0_25px_rgba(125,72,201,0.18)] focus-within:border-purple-light/60 focus-within:bg-purple/5"
          >
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-xs">
              <div class="flex items-center gap-3">
                <span class="rounded border border-purple-light/30 bg-purple/20 px-2.5 py-0.5 text-purple-light">
                  #{{ categoryLabels[post.category] }}
                </span>
                <span class="text-slate-500">{{ post.date }}</span>
              </div>
              <span class="text-slate-500">{{ post.status }}</span>
            </div>

            <h2 class="text-xl sm:text-2xl font-bold font-orbitron mb-2 text-white group-hover:text-purple-light transition-colors">
              <RouterLink
                :to="{ name: 'log-detail', params: { slug: post.slug }, query: postQuery }"
                class="outline-none after:absolute after:inset-0 after:content-['']"
              >
                {{ post.title }}
              </RouterLink>
            </h2>

            <p class="text-slate-400 text-sm sm:text-base leading-relaxed mb-5">
              {{ post.excerpt }}
            </p>

            <span
              class="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-purple-light transition-all duration-300 group-hover:text-white group-hover:translate-x-1"
              aria-hidden="true"
            >
              cat {{ post.slug }}.md
              <span class="text-pink">→</span>
            </span>
          </article>

          <nav
            v-if="totalPages > 1"
            class="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-purple-light/20 pt-6 font-mono text-sm"
            aria-label="Paginação"
          >
            <div class="flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2">
              <button
                type="button"
                :disabled="currentPage === 1"
                @click="goToPage(currentPage - 1)"
                class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-purple-light/40 bg-purple/20 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-purple-light transition-all duration-300 enabled:hover:border-purple-light enabled:hover:text-white enabled:hover:shadow-[0_0_20px_rgba(125,72,201,0.3)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                ← <span class="hidden xs:inline sm:inline">Prev</span>
              </button>

              <span class="text-xs text-slate-400 sm:hidden">
                {{ currentPage }} / {{ totalPages }}
              </span>

              <button
                type="button"
                :disabled="currentPage === totalPages"
                @click="goToPage(currentPage + 1)"
                class="sm:hidden inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-purple-light/40 bg-purple/20 px-3 py-2 text-xs font-semibold text-purple-light transition-all duration-300 enabled:hover:border-purple-light enabled:hover:text-white enabled:hover:shadow-[0_0_20px_rgba(125,72,201,0.3)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                Next →
              </button>
            </div>

            <div class="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-full">
              <template v-for="(page, i) in visiblePages" :key="`${page}-${i}`">
                <span
                  v-if="page === '…'"
                  class="flex h-9 w-6 shrink-0 select-none items-center justify-center text-slate-500"
                  aria-hidden="true"
                >
                  …
                </span>

                <button
                  v-else
                  type="button"
                  :aria-current="currentPage === page ? 'page' : undefined"
                  @click="goToPage(page)"
                  class="h-9 w-9 shrink-0 rounded-lg border text-xs sm:text-sm transition-all duration-300 cursor-pointer"
                  :class="
                    currentPage === page
                      ? 'border-purple-light bg-purple/30 text-white shadow-[0_0_15px_rgba(125,72,201,0.35)]'
                      : 'border-purple-light/20 bg-white/[0.02] text-slate-400 hover:border-purple-light/60 hover:text-white'
                  "
                >
                  {{ page }}
                </button>
              </template>
            </div>

            <button
              type="button"
              :disabled="currentPage === totalPages"
              @click="goToPage(currentPage + 1)"
              class="hidden sm:inline-flex shrink-0 items-center gap-2 rounded-lg border border-purple-light/40 bg-purple/20 px-4 py-2 text-sm font-semibold text-purple-light transition-all duration-300 enabled:hover:border-purple-light enabled:hover:text-white enabled:hover:shadow-[0_0_20px_rgba(125,72,201,0.3)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              Next →
            </button>
          </nav>
        </div>
      </div>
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