import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import PopularView from '@/views/PopularView.vue'
import SearchView from '@/views/SearchView.vue'
import WishlistView from '@/views/WishlistView.vue'
import SigninView from '@/views/SigninView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/popular', name: 'popular', component: PopularView },
    { path: '/search', name: 'search', component: SearchView },
    { path: '/wishlist', name: 'wishlist', component: WishlistView },
    { path: '/signin', name: 'signin', component: SigninView }
  ]
})

export default router
