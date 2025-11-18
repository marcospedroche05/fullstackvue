<template>
  <div>
    <h1>Bienvenido</h1>
    <br/>
    <div v-if="cubos" class="d-flex flex-wrap justify-content-around">
        <div class="d-flex justify-content-center flex-column p-5 border border-4 border-secondary rounded rounded-5 m-2" v-for="cubo in cubos" :key="cubo">
            <img :src="cubo.imagen" width="150" height="150"/>
            <br/>
            <h5 class="text-primary">{{ cubo.nombre }}</h5>
            <br/>
            <p class="text-primary">{{ cubo.precio }} €</p>
        </div>
    </div>
  </div>
</template>

<script>
import CubosService from '@/services/cubosService';
const service = new CubosService();
export default {
    name: "HomeComponent",
    data() {
        return {
            cubos: []
        }
    },
    mounted(){
        service.getCubos().then(result => {
            this.cubos = result;
        })
    }
}
</script>

<style>

</style>