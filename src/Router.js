import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import CubosMarcaComponent from "./components/CubosMarcaComponent.vue";
import LoginComponent from "./components/LoginComponent.vue";
import PerfilComponent from "./components/PerfilComponent.vue";
import ComprasComponent from "./components/ComprasComponent.vue";
import RealizarPedidoComponent from "./components/RealizarPedidoComponent.vue";

const myRoutes = [
    {path: "/", component: HomeComponent},
    {path: "/cubosmarca/:marca", component: CubosMarcaComponent},
    {path: "/login", component: LoginComponent},
    {path: "/perfil", component: PerfilComponent},
    {path: "/compras", component: ComprasComponent},
    {path: "/realizarcompra", component: RealizarPedidoComponent}
]

const router = createRouter({
    routes: myRoutes,
    history: createWebHistory()
})

export default router;