import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import HomePage from '../views/HomePage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/estudiantes',
    name: 'Estudiantes',
    component: () => import('../views/registros/Estudiantes.vue'),
  },
  {
    path: '/usuarios',
    name: 'Usuarios',
    component: () => import('../views/registros/Usuarios.vue'),
  },
  {
    path: '/mensajes',
    name: 'Mensajes',
    component: () => import('../views/registros/Mensajes.vue'),
  },
  {
    path: '/libros',
    name: 'Libros',
    component: () => import('../views/registros/Libros.vue'),
  },
  {
    path: '/horarios',
    name: 'Horarios',
    component: () => import('../views/registros/Horarios.vue'),
  },
  {
    path: '/cursos',
    name: 'Cursos',
    component: () => import('../views/registros/Cursos.vue'),
  },
  {
    path: '/configuracion',
    name: 'Configuración',
    component: () => import('../views/registros/Configuración.vue'),
  },
  

];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
