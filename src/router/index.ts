import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

// Lazy load components
const HomePage = () => import('../components/HomePage.vue');
const Login = () => import('../components/Login.vue');
const Signup = () => import('../components/Signup.vue');
const TodoDetails = () => import('../components/TodoDetails.vue');
const Profile = () => import('../components/Profile.vue');
const NotFound = () => import('../components/NotFound.vue');
const TestErrorBoundary = () => import('../components/TestErrorBoundary.vue');

// mapped routes
const routes: Array<RouteRecordRaw> = [
  { path: '/login', component: Login },
  { path: '/signup', component: Signup },
  { path: '/test-error', component: TestErrorBoundary },
  
  // added "meta" tag to routes that need securing
  { path: '/', component: HomePage, meta: { requiresAuth: true } },
  { path: '/tasks/:id', component: TodoDetails, meta: { requiresAuth: true } },
  { path: '/profile', component: Profile, meta: { requiresAuth: true } },
  
  // syntax for a catch-all 404 page
  { path: '/:pathMatch(.*)*', component: NotFound }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem('token');

  if (to.meta.requiresAuth && !token) {
    next('/login'); 
  } else {
    next();
  }
});

export default router;