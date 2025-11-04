import { createWebHistory, createRouter } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import SerieDetails from "./components/SerieDetails.vue";
import PersonajesSerie from "./components/PersonajesSerie.vue";
import CrearPersonaje from "./components/CrearPersonaje.vue";
import EditarSeriePersonaje from "./components/EditarSeriePersonaje.vue";

const myRoutes = [
    {path: "/", component: HomeComponent},
    {path: "/serie/:id", component: SerieDetails},
    {path: "/personajesserie/:id", component: PersonajesSerie},
    {path: "/crearpersonaje", component: CrearPersonaje},
    {path: "/editarpersonaje", component: EditarSeriePersonaje}
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router