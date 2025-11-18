<template>
  <div class="p-5">
    <label>Cubo</label><br/>
    <form v-on:submit.prevent="comprarCubo()">
        <select class="form-control" v-if="cubos" v-model="cuboSeleccionado">
            <option v-for="cubo in cubos" :key="cubo" :value="cubo.idCubo">
                {{ cubo.nombre }}
            </option>
        </select>
        <br/>
        <button class="btn btn-primary">Comprar cubo</button>
    </form>
  </div>
</template>

<script>
import CubosService from '@/services/cubosService';
const service = new CubosService();
export default {
    name: "RealizarPedidoComponent",
    data(){
        return {
            cubos: [],
            cuboSeleccionado: 0
        }
    }, mounted(){
        if(localStorage.getItem("token") == null)
            this.$router.push("/login")

        service.getCubos().then(result => {
            this.cubos = result
        })
    }, methods: {
        comprarCubo(){
            service.insertCompra(this.cuboSeleccionado).then(result => {
                console.log(result)
                this.$router.push("/compras")
            })
        }
    }
}
</script>

<style>

</style>