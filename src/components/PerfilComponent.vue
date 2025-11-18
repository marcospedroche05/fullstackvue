<template>
  <div v-if="perfil" class="p-5">
    <br/>
    <h1 class="text-primary">Mi perfil</h1>
    <br/>
    <label>Nombre</label><br/>
    <input class="form-control" disabled v-model="perfil.nombre"/><br/>
    <label>Email</label><br/>
    <input class="form-control" disabled v-model="perfil.email"/><br/>
  </div>
</template>

<script>
import AuthService from '@/services/AuthService';
const service = new AuthService();
export default {
    name: "PerfilComponent",
    data(){
        return {
            perfil: null
        }
    }, mounted(){
        service.getPerfil().then(result => {
            this.perfil = result
        })
    }
}
</script>

<style>

</style>