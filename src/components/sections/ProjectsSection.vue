<template>
  <section
    v-scroll-animate
    id="projects"
    class="relative py-12 sm:py-16 bg-bg-darker text-white overflow-hidden"
  >
    <img
      :src="background"
      alt=""
      aria-hidden="true"
      class="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
    />

    <div class="container mx-auto px-4 sm:px-6">
      <div class="text-center mb-8 sm:mb-12">
        <h2 class="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent accent-gradient">
          {{ title }}
        </h2>
        <p class="text-gray-400 text-sm sm:text-base mt-2">Arraste para o lado para ver mais</p>
      </div>

      <swiper
      :modules="modules"
      :slides-per-view="1"
      :space-between="16"
      :loop="projects.length > 3"
      :autoplay="{ delay: 4000, disableOnInteraction: false }"
      :pagination="{ clickable: true }"
      :breakpoints="{
        '640': { slidesPerView: 2, spaceBetween: 20 },
        '1024': { slidesPerView: 3, spaceBetween: 24 },
      }"
      class="projects-swiper pb-16"
    >
      <swiper-slide v-for="project in projects" :key="project.id" class="h-auto">
        <RouterLink
          :to="`/projects/${project.slug}`"
          class="block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-light"
        >
          <div
            class="bg-bg-darker rounded-xl overflow-hidden hover:border-green-400/50 transition-all duration-300 h-full flex flex-col hover:shadow-lg hover:shadow-green-500/5 accent-border"
          >
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full aspect-16/10 object-cover shrink-0"
            />

            <div class="p-5 sm:p-6 flex flex-col grow">
              <h3 class="text-lg sm:text-xl font-bold text-white mb-2 line-clamp-1">
                {{ project.title }}
              </h3>

              <p class="text-gray-400 text-sm mb-4 line-clamp-3 min-h-[4.125rem]">
                {{ project.description }}
              </p>

              <div class="flex flex-wrap content-start gap-2 mb-4 h-14 overflow-hidden">
                <span
                  v-for="tech in project.techs.slice(0, 4)"
                  :key="tech.name"
                  class="text-xs px-2 py-1 rounded accent-tag"
                >
                  {{ tech.name }}
                </span>
                <span
                  v-if="project.techs.length > 4"
                  class="text-xs px-2 py-1 rounded text-gray-400 border border-white/10"
                >
                  +{{ project.techs.length - 4 }}
                </span>
              </div>

              <span
                class="hover:text-green-300 font-medium text-sm transition-colors mt-auto mb-4 inline-flex items-center gap-1 group accent-text"
              >
                <span
                  class="group-hover:animate-[flicker_1s_ease-in-out_infinite] hover:underline-offset-4 hover:underline"
                >
                  Ver detalhes
                </span>
                <font-awesome-icon
                  icon="fa-solid fa-angles-right"
                  class="group-hover:animate-[nudgeLeft_0.8s_ease-in-out_infinite] ms-2"
                />
              </span>
            </div>
          </div>
        </RouterLink>
      </swiper-slide>
    </swiper>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination } from 'swiper/modules'
import { projects } from '@/data/projects'
import { computed } from 'vue'

import 'swiper/css'
import 'swiper/css/pagination'

const modules = [Autoplay, Pagination]

const props = defineProps<{
  title?: string
  background?: string
  color?: string
  secondColor?: string
}>()

const title = computed(() => props.title ?? 'Meus Projetos')
const color = computed(() => props.color ?? '#10b981')
const secondColor = computed(() => props.color ?? '#34d399')
const thirdColor = props.color ? '#1b0e42' : '#34d399'

const background = computed(
  () => props.background ?? 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200',
)

const vScrollAnimate = {
  mounted: (el: HTMLElement) => {
    el.style.opacity = '0'

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('animate-slide-right')
            observer.unobserve(el)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      },
    )

    observer.observe(el)
  },
}
</script>

<style>
.projects-swiper {
  --swiper-pagination-bottom: 0.25rem;
}

:deep(.projects-swiper .swiper-pagination) {
  margin-top: 1.5rem;
}
.accent-gradient {
  background-image: linear-gradient(to right, v-bind(color), v-bind(thirdColor));
}

.accent-border {
  border: 1px solid color-mix(in srgb, v-bind(color) 20%, transparent);
}

.accent-tag {
  background-color: color-mix(in srgb, v-bind(thirdColor) 60%, transparent);
  color: v-bind(secondColor);
  border: 1px solid color-mix(in srgb, v-bind(color) 30%, transparent);
}

.accent-text {
  color: v-bind(color);
}

.swiper-pagination-bullet {
  background: v-bind(color) !important;
  opacity: 0.3;
}
.swiper-pagination-bullet-active {
  background: v-bind(secondColor) !important;
  opacity: 1;
  width: 20px !important;
  border-radius: 4px !important;
  transition: all 0.3s ease;
  box-shadow: 0 0 8px color-mix(in srgb, v-bind(secondColor) 50%, transparent);
}
</style>
