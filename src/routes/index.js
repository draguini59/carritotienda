import {createRouter, createWebHistory} from 'vue-router';


const router = createRouter({
  history: createWebHistory(),
  routes : [
    {
      path: '/',
      redirect: { name: 'compras' }
    },
    {
  path : '/',
  name : 'compras',
  component : () => import('../components/compras.vue')
  },
    {
    path : '/home',
    name : 'home',
    component : () => import('../components/home.vue')
  },
  {
    path : '/login',
    name : 'login',
    component : () => import('../components/login.vue')
  },
  {
    path : '/Datos_Referenciados',
    name : 'Datos_Referenciados',
    component : () => import('../components/Datos_Referenciados.vue')
  },
  {
    path : '/Datos_Referenciados2',
    name : 'Datos_Referenciados2',
    component : () => import('../components/Datos_Referenciados2.vue')
  },
  {
    path : '/Datos_Referenciados3',
    name : 'Datos_Referenciados3',
    component : () => import('../components/Datos_Referenciados3.vue')
  },
  {
  path : '/Eventos',
  name : 'Eventos',
  component : () => import('../components/Eventos.vue')
  },
  {
  path : '/Tarjeta',
  name : 'Tarjeta',
  component : () => import('../components/Tarjeta.vue')
  },
  {
  path : '/Examen',
  name : 'Examen',
  component : () => import('../components/Examen.vue')
  },
  
  {
  path : '/RegistroSesion',
  name : 'RegistroSesion',
  component : () => import('../components/RegistroSesion.vue')
  },
{
  path : '/navbar',
  name : 'navbar',
  component : () => import('../components/navBar.vue')
},
{
  path : '/tienda',
  name : 'tienda',
  component : () => import('../components/tienda.vue')
}
]
});

export default router;
