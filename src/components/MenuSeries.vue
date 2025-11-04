<template>
    <div>
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
            <div class="container-fluid">
                <a class="navbar-brand" href="#">Navbar</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <router-link class="nav-link active" to="/">Home</router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link active" to="/crearpersonaje">Crear Personaje</router-link>
                        </li>
                        <li class="nav-item">
                             <router-link class="nav-link active" to="/editarpersonaje">Moficar Personaje</router-link>
                        </li>
                        <li v-if="series != null" class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle active" href="#" id="navbarDropdown" role="button"
                                data-bs-toggle="dropdown" aria-expanded="false">
                                Series
                            </a>
                            <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                                <router-link v-for="serie in series" class="dropdown-item"
                                    :to="'/serie/' + serie.idSerie" :key="serie">{{ serie.nombre }}</router-link>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </div>
</template>

<script>

import SeriesServices from '@/services/SeriesService';
const service = new SeriesServices()

export default {
    name: "MenuSeries",
    data() {
        return {
            series: null
        }
    },
    methods: {
        loadSeries() {
            service.getSeries().then(result => {
                this.series = result
            })
        }
    },
    mounted() {
        this.loadSeries()
    }
};
</script>