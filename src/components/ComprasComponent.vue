<template>
  <div class="p-5">
    <br />
    <h1>Tus compras</h1>
    <br />
    <table v-if="compras" class="table table-striped">
      <thead>
        <tr>
          <th># Pedido</th>
          <th>ID Cubo</th>
          <th>Fecha del Pedido</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="compra in compras" :key="compra">
          <td>{{ compra.idPedido }}</td>
          <td>{{ compra.idCubo }}</td>
          <td>{{ compra.fechaPedido }}</td>
        </tr>
      </tbody>
    </table>
    <div class="d-flex justify-content-around">
      <router-link class="btn btn-primary" to="/perfil"
        >Volver al perfil</router-link
      >
      <router-link class="btn btn-primary" to="/realizarcompra"
        >Realizar pedido</router-link
      >
    </div>
  </div>
</template>

<script>
import AuthService from "@/services/AuthService";
const service = new AuthService();
export default {
  name: "ComprasComponent",
  data() {
    return {
      compras: [],
    };
  },
  mounted() {
    if (localStorage.getItem("token") == null) {
      this.$router.push("/login");
    } else {
      service.getCompras().then((result) => {
        this.compras = result;
      });
    }
  },
};
</script>

<style>
</style>