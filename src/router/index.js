import { createRouter, createWebHistory } from 'vue-router';
import Login from '../pages/Login.vue';
import EmployeeList from '../pages/EmployeeList.vue';
import DepartmentList from '../pages/DepartmentList.vue';
import RoleList from '../pages/RoleList.vue';
import BoardList from '../pages/BoardList.vue';
import LogList from '../pages/LogList.vue';
import { useAuthStore } from '../store/auth';

const routes = [
  { path: '/login', name: 'Login', component: Login },
  { path: '/', redirect: '/employees' },
  { path: '/employees', name: 'EmployeeList', component: EmployeeList, meta: { requiresAuth: true } },
  { path: '/departments', name: 'DepartmentList', component: DepartmentList, meta: { requiresAuth: true } },
  { path: '/roles', name: 'RoleList', component: RoleList, meta: { requiresAuth: true } },
  { path: '/board', name: 'BoardList', component: BoardList, meta: { requiresAuth: true } },
  { path: '/logs', name: 'LogList', component: LogList, meta: { requiresAuth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  auth.checkAuth(); // Check if user is authenticated from localStorage

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next('/login');
  } else {
    next();
  }
});

export default router;
