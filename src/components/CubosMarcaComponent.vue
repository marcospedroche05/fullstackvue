<template>
  <div>
    <br />
    <h1>
      Cubos marca <span class="text-primary">{{ marca }}</span>
    </h1>
    <br />
    <div v-if="cubosMarca" class="d-flex flex-wrap justify-content-around">
      <div
        class="d-flex justify-content-center flex-column p-5 border border-4 border-secondary rounded rounded-5 m-2"
        v-for="cubo in cubosMarca"
        :key="cubo"
      >
        <img :src="cubo.imagen" width="150" height="150" />
        <br />
        <h5 class="text-primary">{{ cubo.nombre }}</h5>
        <br />
        <p class="text-primary">{{ cubo.precio }} €</p>
      </div>
    </div>
  </div>
</template>

<script>
import CubosService from "@/services/cubosService";
const service = new CubosService();
export default {
  name: "CubosMarcaComponent",
  data() {
    return {
      cubosMarca: [],
      marca: "",
    };
  },
  mounted() {
    var param = this.$route.params.marca;
    this.marca = param;
    service.getCubosMarca(this.marca).then((result) => {
      this.cubosMarca = result;
    });
  },
  watch: {
    "$route.params.marca"(nextVal, oldVal) {
      if (nextVal != oldVal) {
        this.marca = this.$route.params.marca;
        service.getCubosMarca(this.marca).then((result) => {
          this.cubosMarca = result;
        });
      }
    },
  },
};
</script>

<style>
</style>