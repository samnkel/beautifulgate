import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../components/HomePage.vue'
import AboutPage from '../components/AboutPage.vue'
import ProgramsPage from '../components/ProgramsPage.vue'
import BlogPage from '../components/BlogPage.vue'
import ContactPage from '../components/ContactPage.vue'
import DonatePage from '../components/DonatePage.vue'
import CheckoutPage from '../components/CheckoutPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutPage,
    },
    {
      path: '/programs',
      name: 'programs',
      component: ProgramsPage,
    },
    {
      path: '/blog',
      name: 'blog',
      component: BlogPage,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactPage,
    },
    {
      path: '/donate',
      name: 'donate',
      component: DonatePage,
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: CheckoutPage,
    },
  ],
})

export default router
