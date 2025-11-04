<template>
    <div class="p-2">
        <h2 class="text-center text-danger" style="font-family: Verdana, Geneva, Tahoma, sans-serif;">CREA TU PERSONAJE
        </h2>

        <form v-on:submit.prevent="insertPer()" class="mx-auto w-50">
            <label><strong>Nombre: </strong></label>
            <input type="text" class="form-control" v-model="newPer.nombre">
            <label><strong>Imagen: </strong></label>
            <input type="text" class="form-control" v-model="newPer.imagen">
            <label><strong>Series: </strong></label>
            <select class="form-select" v-model="newPer.idSerie">
                <option v-for="serie in series" :value="serie.idSerie" :key="serie">{{ serie.nombre }}</option>
            </select>
            <div class="d-grid p-1">
                <input type="submit" value="Crear" class="btn btn-danger">
            </div>
        </form>

    </div>
</template>

<script>
import SeriesServices from '@/services/SeriesService';
const service = new SeriesServices()
import Swal from 'sweetalert2';

export default {
    name: "CrearPersonaje",
    data(){
        return{
            series: [],
            newPer: {
                "idPersonaje": 0,
                "nombre": "",
                "imagen": "",
                "idSerie": 0
            }
        }
    },
    methods: {
        loadSeries() {
            service.getSeries().then(result => {
                this.series = result
            })
        },
        insertPer(){
         service.insertNewCharacter(this.newPer).then(response=>{
                console.log(response)
                Swal.fire({
                    icon: "success",
                    iconColor: "green",
                    title: "Personaje insertado correctamente!",
                    text: "Serás redirigido a la vista de personajes de la serie donde lo has insertado",
                    timer: 4000,
                    timerProgressBar: true
                }).then(()=>{
                    this.$router.push("/personajesserie/"+this.newPer.idSerie)
                })
            })
        }
    },
    mounted() {
        this.loadSeries()
    }
}
</script>