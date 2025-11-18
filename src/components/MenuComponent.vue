<template>
  <div>
    <nav class="navbar navbar-expand-sm bg-dark navbar-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Practica fullstack</a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapsibleNavbar"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="collapsibleNavbar">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Cubos</router-link>
            </li>
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                >Marcas</a
              >
              <ul class="dropdown-menu" v-if="marcas">
                
                <li v-for="marca in marcas" :key="marca">
                    <router-link class="dropdown-item" :to="'/cubosmarca/' + marca">{{marca}}</router-link>
                </li>

              </ul>
            </li>
            <li class="nav-item" v-if="sesion == false">
              <router-link class="nav-link" to="/login">Login</router-link>
            </li>
            <li class="nav-item" v-else>
              <router-link class="nav-link" to="/" v-on:click="cerrarSesion()">Cerrar sesion</router-link>
            </li>
            <li class="nav-item" v-if="sesion">
              <router-link class="nav-link" to="/perfil">Perfil</router-link>
            </li>
            <li class="nav-item" v-if="sesion">
              <router-link class="nav-link" to="/compras">Compras</router-link>
            </li>
            <li class="nav-item" v-if="sesion">
              <router-link class="nav-link" to="/realizarcompra">Realizar compra</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </div>
  <router-view></router-view>
</template>

<script>
import CubosService from '@/services/cubosService';
const service = new CubosService();
export default {
  name: "MenuComponent",
  data(){
    return {
        marcas: [],
        sesion: false
    }
  },
  mounted(){
    if(localStorage.getItem("token") != null)
        this.sesion = true;

    service.getMarcas().then(result => {
        this.marcas = result;
    })
  }, methods: {
    cerrarSesion(){
        localStorage.removeItem("token");
        this.$router.push("/").then(() => window.location.reload());
    }
  }
};
</script>

<style>
</style>