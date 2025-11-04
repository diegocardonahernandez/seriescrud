<template>
    <div class="p-2">
        <h2 class="text-center text-danger" style="font-family: Verdana, Geneva, Tahoma, sans-serif;">CAMBIA TU
            PERSONAJE DE SERIE</h2>
        <form  v-on:submit.prevent="cambiarPersonaje()" class="w-50 mx-auto">
            <label><strong>Seleccione una serie</strong></label>
            <select class="form-select" v-model="idSerie">
                <option v-for="serie in series" :value="serie.idSerie" :key="serie">{{ serie.nombre }}</option>
            </select>
            <label><strong>Seleccione un personaje</strong></label>
            <select class="form-select" v-model="idPersonaje">
                <option v-for="per in personajes" :value="per.idPersonaje" :key="per">{{ per.nombre }}</option>
            </select>
            <div class="d-grid p-2">
                <input type="submit" value="Modificar" class="btn btn-danger">
            </div>
        </form>
    </div>
</template>

<script>

import SeriesServices from '@/services/SeriesService';
import Swal from 'sweetalert2';
const service = new SeriesServices()

export default {
    name: "EditarSeriePersonaje",
    data() {
        return {
            series: [],
            personajes: [],
            idSerie: 0,
            idPersonaje: 0
        }
    },
    methods: {
        loadSeries() {
            service.getSeries().then(result => {
                this.series = result
            })
        },
        loadCharacters() {
            service.getAllCharacters().then(result => {
                this.personajes = result
            })
        },
        cambiarPersonaje() {
            Swal.fire({
                icon: "warning",
                iconColor: "red",
                title: "Estás seguro que quieres cambia el personaje de serie?",
                showCancelButton: true,
                showConfirmButton: true
            }).then((result) => {
                if (result.isConfirmed) {
                    service.modifyCharacter(this.idPersonaje, this.idSerie).then(Response => {
                        console.log(Response)
                        this.$router.push("/personajesserie/" + this.idSerie)
                    })
                }
            })
        }
    },
    mounted() {
        this.loadSeries()
        this.loadCharacters()
    }
}
</script>