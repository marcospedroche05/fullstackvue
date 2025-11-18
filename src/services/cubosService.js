import Global from "@/Global";
import axios from "axios";

export default class CubosService {
    getCubos() {
        return new Promise(function(resolve) {
            let request = "api/Cubos";
            let url = Global.urlCubos + request;
            axios.get(url).then(response => {
                resolve(response.data)
            })
        })
    }
    getMarcas(){
        return new Promise(function(resolve) {
            let request = "api/Cubos/Marcas"
            let url = Global.urlCubos + request;
            axios.get(url).then(response => {
                resolve(response.data)
            })
        })
    }
    getCubosMarca(marca) {
        return new Promise(function(resolve) {
            let request = "api/Cubos/CubosMarca/" + marca
            let url = Global.urlCubos + request;
            axios.get(url).then(response => {
                resolve(response.data)
            })
        })
    }
    insertCompra(idCubo) {
        return new Promise(function(resolve, reject) {
            let request = "api/Compra/InsertarPedido/" + parseInt(idCubo)
            let url = Global.urlCubos + request;
            let compra = {
                idPedido: 0,
                idCubo: idCubo,
                fechaPedido: ""
            }
            let config = {
                headers: {
                    'Authorization': "bearer " + localStorage.getItem("token"),
                    'Content-type': "application/json"
                }
            }
            axios.post(url, compra, config).then(response => {
                resolve(response.data)
            }).catch(error => {
                reject(error)
            })
        })
    }
}