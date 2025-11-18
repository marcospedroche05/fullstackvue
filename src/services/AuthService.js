import Global from "@/Global";
import axios from "axios";

export default class AuthService {
    login(email, password) {
        return new Promise(function(resolve) {
            let request = "api/Manage/Login";
            let url = Global.urlCubos + request;
            axios.post(url, {email: email, password: password}).then(response => {
                resolve(response.data.response);
            })
        })
    }

    getPerfil(){
        return new Promise(function(resolve, reject) {
            let request = "api/Manage/PerfilUsuario";
            let url = Global.urlCubos + request;
            let config = {
                headers: {
                    'Authorization': "bearer " + localStorage.getItem("token"),
                    'Content-type': "application/json"
                }
            }
            axios.get(url, config).then(response => {
                resolve(response.data);
            }).catch(error => {
                reject(error)
            })
        })
    }

    getCompras(){
        return new Promise(function(resolve, reject) {
            let request = "api/Compra/ComprasUsuario";
            let url = Global.urlCubos + request;
            let config = {
                headers: {
                    'Authorization': "bearer " + localStorage.getItem("token"),
                    'Content-type': "application/json"
                }
            }
            axios.get(url, config).then(response => {
                resolve(response.data);
            }).catch(error => {
                reject(error)
            })
        })
    }
}