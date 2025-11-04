<template>
    <div class="p-3">
        <div v-if="serie != null" class="card mx-auto" style="width: 40rem;">
            <img :src="serie.imagen" class="card-img-top" alt="...">
            <div class="card-body">
                <h3 class="card-title">{{serie.nombre}}</h3>
                <p class="card-text"><strong>Puntuación: </strong>{{ serie.puntuacion }}</p>
                <p class="card-text"><strong>Año: </strong>{{ serie.anyo }}</p>
                <router-link class="btn btn-danger" :to="'/personajesserie/'+serie.idSerie">PERSONAJES</router-link>
            </div>
        </div>
    </div>
</template>
<script>
import SeriesServices from '@/services/SeriesService';
const service = new SeriesServices()

export default {
    name: "SerieDetails",
    data(){
        return{
            serie: null
        }
    },
    methods:{
        loadSerieData(){
            service.getSerieData(this.$route.params.id).then(result=>{
                this.serie = result
            })
        }
    },
    mounted(){
        this.loadSerieData()
    },
    watch:{
        "$route.params.id" (nextVal,oldVal){
            if(nextVal != oldVal){
                this.loadSerieData()
            }
        }
    }
}
</script>