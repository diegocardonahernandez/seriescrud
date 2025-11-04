<template>
    <div class="p-3">
        <h2 class="text-center"><strong>PERSONAJES</strong></h2>
        <div v-if="personajes.length != 0" class="p-2">
            <table class="table table-bordered table-danger mx-auto w-50">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>NOMBRE</td>
                        <td>APARIENCIA</td>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="per in personajes" :key="per">
                        <td>{{ per.idPersonaje }}</td>
                        <td>{{ per.nombre }}</td>
                        <td><img :src="per.imagen" width="10%"></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script>
import SeriesServices from '@/services/SeriesService';
const service = new SeriesServices()

    export default{
        name: "PersonajesSeries",
        data(){
            return{
                personajes: []
            }
        },
        methods: {
            loadCharacters(){
                service.getCharacters(this.$route.params.id).then(result=>{
                    this.personajes = result
                })
            }
        },
        mounted(){
            this.loadCharacters()
        }
    }
</script>