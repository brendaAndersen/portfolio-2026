import './../assets/main.css'
import { createRouter, createWebHistory } from 'vue-router'
import Earth from '@/views/Earth.vue'
import ProjectDetail from '@/views/ProjectDetail.vue'
import SkillDetail from '@/views/SkillDetail.vue'
import VarLog from '@/views/VarLog.vue'
import NotFound from '@/views/NotFound.vue'
import LogDetail from '@/views/LogDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        top: 96,
        behavior: 'smooth',
      }
    }

    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: () => import('@/views/Earth.vue'),
    },
    {
      path: '/projects/:slug',
      component: () => import('@/views/ProjectDetail.vue'),
    },
    {
      path: '/skills/:name',
      component: () => import('@/views/SkillDetail.vue'),
    },
    {
      path: '/var/log',
      name: 'var-log',
      component: () => import('@/views/VarLog.vue'),
    },
    {
      path: '/var/log/:slug',
      name: 'log-detail',
      component: () => import('@/views/LogDetail.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/views/NotFound.vue'),
    },
  ],
})

export default router
