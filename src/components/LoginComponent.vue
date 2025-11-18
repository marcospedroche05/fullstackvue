<template>
  <div class="d-flex justify-content-center w-100 h-100">
    <div class="bg-dark text-light d-flex flex-column p-3 w-50 mt-5">
        <h1>LOGIN</h1>
        <p class="text-secondary">¡Introduzca su email y contraseña!</p>
        <form v-on:submit.prevent="inicioSesion()">
            <label>Email</label><br/>
            <input class="form-control bg-dark" type="text" v-model="email"/><br/>
            <label>Contraseña</label><br/>
            <input class="form-control bg-dark" type="password" v-model="password"/><br/>
            <button class="btn btn-outline-light">Login</button>
        </form>
    </div>
  </div>
</template>

<script>
import AuthService from '@/services/AuthService';
const service = new AuthService();
export default {
    name: "LoginComponent",
    data(){
        return {
            email: "",
            password: ""
        }
    },
    methods: {
        inicioSesion(){
            service.login(this.email, this.password).then(result => {
                localStorage.setItem("token", result);
                this.$router.push("/").then(() => window.location.reload());
            })
        }
    }
}
</script>

<style>

</style>